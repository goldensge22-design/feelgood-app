<#
Sends one read-only review prompt to Claude Code and keeps a receipt that separates
"request sent", "response received" and "response is current for the reviewed sources".

  ./scripts/invoke-claude-review.ps1 -CheckOnly            inventory + auth check, no request, no files
  ./scripts/invoke-claude-review.ps1 [-PromptFile <md>]    one paid Claude request

Exit codes (also written to the receipt as status):
  0  response-current    response received; sources, prompt and manifest unchanged during the review
  10 precheck-blocked    rule inventory differs from the manifest; request NOT sent (no receipt)
  11 auth-failed         Claude authentication not confirmed; request NOT sent (no receipt)
  12 duplicate-blocked   same prompt+manifest already has a current or in-flight receipt; request NOT sent (-AllowRepeat overrides)
  13 prompt-missing      prompt file not found; request NOT sent
  20 launch-failed       CLI could not be started; request NOT sent (receipt kept)
  21 cli-failed          CLI exited non-zero (raw output preserved)
  22 no-response / response-unparseable
  23 response-error      CLI returned is_error=true
  24 session-mismatch    response session_id differs from the requested session
  25 timeout             CLI killed after -TimeoutMinutes
  30 response-stale      response received, but sources/prompt/manifest changed during the review; not a current QA PASS
  40 interrupted         runner stopped after sending; receipt marks the response unconfirmed
Every outcome after a request is sent keeps the raw response and stderr. A received response is never product QA.
Authentication output is parsed only; credentials and the account e-mail are never printed or stored.
Limitation: a source edited and restored to identical bytes during the review cannot be detected.
#>
param(
    [switch]$CheckOnly,
    [string]$PromptFile = 'docs/ai-collaboration/INITIAL_REVIEW.md',
    [switch]$AllowRepeat,
    [int]$TimeoutMinutes = 60,
    # Test seams: a fake CLI and an isolated inventory. Real runs leave these empty.
    [string]$ClaudeExe,
    [string[]]$ClaudePrefixArgs = @(),
    [string]$SyncConfig,
    [string]$OutputDir
)
$ErrorActionPreference = 'Stop'
$taskRoot = Split-Path -Parent $PSScriptRoot
$syncScript = Join-Path $PSScriptRoot 'sync-ai-rules.mjs'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$script:receipt = $null
$script:receiptPath = $null

function Get-Sha256([string]$path) {
    if (-not (Test-Path -LiteralPath $path)) { return $null }
    $sha = [System.Security.Cryptography.SHA256]::Create(); try { $bytes = [System.IO.File]::ReadAllBytes($path); return ([System.BitConverter]::ToString($sha.ComputeHash($bytes))).Replace('-', '').ToLowerInvariant() } finally { $sha.Dispose() }
}

function ConvertTo-ArgString([string[]]$arguments) {
    $quoted = foreach ($a in $arguments) {
        if ($a -eq '' -or $a -match '[\s"]') { '"' + (($a -replace '(\\*)"', '$1$1\"') -replace '(\\+)$', '$1$1') + '"' } else { $a }
    }
    return ($quoted -join ' ')
}

# Runs a process with UTF-8 stdin/stdout/stderr. $OnStarted runs only after the process really started.
function Invoke-Native([string]$Exe, [string[]]$Arguments, [byte[]]$StdinBytes, [int]$TimeoutMs, [scriptblock]$OnStarted) {
    $psi = New-Object System.Diagnostics.ProcessStartInfo
    $psi.FileName = $Exe
    $psi.Arguments = ConvertTo-ArgString $Arguments
    $psi.WorkingDirectory = $taskRoot
    $psi.UseShellExecute = $false
    $psi.RedirectStandardInput = $true
    $psi.RedirectStandardOutput = $true
    $psi.RedirectStandardError = $true
    $psi.StandardOutputEncoding = $utf8
    $psi.StandardErrorEncoding = $utf8
    $p = New-Object System.Diagnostics.Process
    $p.StartInfo = $psi
    [void]$p.Start()
    if ($OnStarted) { & $OnStarted }
    $outTask = $p.StandardOutput.ReadToEndAsync()
    $errTask = $p.StandardError.ReadToEndAsync()
    try {
        if ($StdinBytes) { $p.StandardInput.BaseStream.Write($StdinBytes, 0, $StdinBytes.Length) }
        $p.StandardInput.Close()
    } catch { } # the child may exit without reading stdin; its exit code decides the outcome
    $timedOut = -not $p.WaitForExit($TimeoutMs)
    if ($timedOut) { try { $p.Kill() } catch { }; [void]$p.WaitForExit(5000) } else { $p.WaitForExit() }
    $code = $null
    if (-not $timedOut) { $code = $p.ExitCode }
    return [pscustomobject]@{ ExitCode = $code; TimedOut = $timedOut; Stdout = $outTask.Result; Stderr = $errTask.Result }
}

function Invoke-Sync {
    $syncArgs = @($syncScript, '--check')
    if ($SyncConfig) { $syncArgs += @('--config', $SyncConfig) }
    $r = Invoke-Native -Exe 'node' -Arguments $syncArgs -TimeoutMs 600000
    $parsed = $null
    try { $parsed = $r.Stdout | ConvertFrom-Json } catch { }
    return [pscustomobject]@{ ExitCode = $r.ExitCode; Result = $parsed }
}

function Test-InventoryOk($sync) { return [bool]($sync.ExitCode -eq 0 -and $sync.Result -and $sync.Result.ok -eq $true) }

function Format-Drift($result) {
    if (-not $result) { return 'inventory check produced no result' }
    $parts = @()
    foreach ($name in 'changed', 'added', 'removed', 'statusChanged', 'requiredMissing', 'sourceExistenceChanged') {
        $items = @($result.$name | Where-Object { $null -ne $_ })
        if ($items.Count -gt 0) { $parts += "$name=$($items.Count) [$(($items | Select-Object -First 5) -join '; ')]" }
    }
    if ($result.schemaMismatch) { $parts += 'schemaMismatch' }
    if (-not $parts) { return 'none' }
    return ($parts -join ' | ')
}

function Save-Receipt {
    if ($script:receiptPath) {
        [System.IO.File]::WriteAllText($script:receiptPath, ($script:receipt | ConvertTo-Json -Depth 6), $utf8)
    }
}

function Invoke-Main {
    if (-not $ClaudeExe) {
        $script:ClaudeExe = Join-Path $env:USERPROFILE '.local/bin/claude.exe'
        if (-not (Test-Path -LiteralPath $script:ClaudeExe)) { $script:ClaudeExe = (Get-Command claude -ErrorAction Stop).Source }
    }
    $outDir = $OutputDir
    if (-not $outDir) { $outDir = Join-Path $taskRoot 'output/claude-collaboration' }
    $promptPath = $PromptFile
    if (-not [System.IO.Path]::IsPathRooted($promptPath)) { $promptPath = Join-Path $taskRoot $PromptFile }

    # 1. Rule inventory must match the manifest before anything is sent.
    $pre = Invoke-Sync
    if (-not (Test-InventoryOk $pre)) {
        Write-Host "Rule inventory differs from the manifest: $(Format-Drift $pre.Result)"
        Write-Host 'Request NOT sent. Inspect the originals, regenerate with node scripts/sync-ai-rules.mjs, then retry.'
        return 10
    }
    $manifestPath = $pre.Result.manifest
    Write-Host "Rule inventory matches manifest ($($pre.Result.documents) documents)."

    # 2. Authentication. Output is parsed, never echoed or stored (it can contain the account e-mail).
    $authInfo = $null
    $authExit = $null
    try {
        $auth = Invoke-Native -Exe $script:ClaudeExe -Arguments (@($ClaudePrefixArgs) + @('auth', 'status')) -TimeoutMs 60000
        $authExit = $auth.ExitCode
        $authInfo = $auth.Stdout | ConvertFrom-Json
    } catch { }
    $loggedIn = $authExit -eq 0 -and $authInfo -and ($null -eq $authInfo.PSObject.Properties['loggedIn'] -or $authInfo.loggedIn -eq $true)
    if (-not $loggedIn) {
        Write-Host 'Claude authentication is not confirmed. Run claude auth login in a user terminal. Request NOT sent.'
        return 11
    }
    Write-Host "Claude authentication verified ($($authInfo.authMethod))."
    if ($CheckOnly) { return 0 }

    if (-not (Test-Path -LiteralPath $promptPath)) { Write-Host "Prompt file not found: $PromptFile. Request NOT sent."; return 13 }
    $promptBytes = [System.IO.File]::ReadAllBytes($promptPath)
    $promptSha = Get-Sha256 $promptPath
    $manifestSha = Get-Sha256 $manifestPath
    $manifest = [System.IO.File]::ReadAllText($manifestPath, $utf8) | ConvertFrom-Json

    $promptFull = [System.IO.Path]::GetFullPath($promptPath).Replace('\', '/')
    $promptTracked = $false
    foreach ($s in $manifest.sources) {
        $srcBase = ([System.IO.Path]::GetFullPath($s.path).Replace('\', '/')).TrimEnd('/') + '/'
        if ($promptFull.StartsWith($srcBase, [System.StringComparison]::OrdinalIgnoreCase)) {
            $rel = $promptFull.Substring($srcBase.Length)
            if (@($manifest.documents | Where-Object { $_.source -eq $s.id -and $_.path -eq $rel }).Count -gt 0) { $promptTracked = $true }
        }
    }

    # 3. Avoid accidental duplicate paid requests for the same prompt and manifest.
    New-Item -ItemType Directory -Force -Path $outDir | Out-Null
    if (-not $AllowRepeat) {
        foreach ($f in @(Get-ChildItem -LiteralPath $outDir -Filter '*.receipt.json' -File)) {
            $old = $null
            try { $old = [System.IO.File]::ReadAllText($f.FullName, $utf8) | ConvertFrom-Json } catch { continue }
            if ($old.promptSha256 -eq $promptSha -and $old.manifestSha256 -eq $manifestSha -and @('response-current', 'request-sent') -contains $old.status) {
                Write-Host "A $($old.status) receipt already exists for this prompt and manifest: $($f.Name). Request NOT sent (use -AllowRepeat to send again)."
                return 12
            }
        }
    }

    # 4. Receipt first, with a collision-free name (timestamp with ms + session prefix, CreateNew never overwrites).
    $session = [guid]::NewGuid().ToString()
    $stem = (Get-Date -Format 'yyyyMMdd-HHmmss-fff') + '-' + $session.Substring(0, 8)
    $script:receiptPath = Join-Path $outDir "$stem.receipt.json"
    $responsePath = Join-Path $outDir "$stem.response.json"
    $stderrPath = Join-Path $outDir "$stem.stderr.txt"
    foreach ($path in $script:receiptPath, $responsePath, $stderrPath) {
        $fs = [System.IO.File]::Open($path, [System.IO.FileMode]::CreateNew); $fs.Close()
    }
    $addDirs = @()
    $rootFull = ([System.IO.Path]::GetFullPath($taskRoot)).TrimEnd('\', '/')
    foreach ($s in $manifest.sources) {
        if ($s.exists -and ([System.IO.Path]::GetFullPath($s.path)).TrimEnd('\', '/') -ne $rootFull) { $addDirs += @('--add-dir', $s.path) }
    }
    $cliArgs = @($ClaudePrefixArgs) + @('-p', '--output-format', 'json', '--session-id', $session, '--tools', 'Read,Glob,Grep', '--disallowedTools', 'mcp__*', '--no-session-persistence') + $addDirs
    $script:receipt = [ordered]@{
        receiptSchema = 1
        sessionId = $session
        status = 'prepared'
        requestSent = $false
        responseReceived = $false
        currentForSources = $false
        preparedAt = [DateTimeOffset]::Now.ToString('o')
        requestedAt = $null
        completedAt = $null
        workingDirectory = $taskRoot
        promptFile = $PromptFile
        promptSha256 = $promptSha
        promptTrackedInManifest = $promptTracked
        manifestPath = $manifestPath
        manifestSha256 = $manifestSha
        inventoryDocuments = $pre.Result.documents
        authMethod = $authInfo.authMethod
        responseFile = (Split-Path -Leaf $responsePath)
        stderrFile = (Split-Path -Leaf $stderrPath)
        exitCode = $null
        responseSessionId = $null
        error = $null
        after = $null
        note = 'Submitted review only; not product, language, age or production QA.'
    }
    $r = $script:receipt
    Save-Receipt

    # 5. Send. requestSent becomes true only once the CLI process has started.
    $onStarted = {
        $script:receipt.status = 'request-sent'
        $script:receipt.requestSent = $true
        $script:receipt.requestedAt = [DateTimeOffset]::Now.ToString('o')
        Save-Receipt
    }
    try {
        $run = Invoke-Native -Exe $script:ClaudeExe -Arguments $cliArgs -StdinBytes $promptBytes -TimeoutMs ($TimeoutMinutes * 60000) -OnStarted $onStarted
    } catch {
        if (-not $r.requestSent) {
            $r.status = 'launch-failed'
            $r.error = $_.Exception.Message
            $r.completedAt = [DateTimeOffset]::Now.ToString('o')
            Save-Receipt
            Write-Host "Claude CLI could not be started; request NOT sent. Receipt: $script:receiptPath"
            return 20
        }
        throw
    }
    Write-Host "Claude request sent: session $session"
    $r.completedAt = [DateTimeOffset]::Now.ToString('o')
    $r.exitCode = $run.ExitCode
    [System.IO.File]::WriteAllText($responsePath, [string]$run.Stdout, $utf8)
    [System.IO.File]::WriteAllText($stderrPath, [string]$run.Stderr, $utf8)
    $r.responseReceived = -not [string]::IsNullOrWhiteSpace($run.Stdout)

    $response = $null
    if ($r.responseReceived) { try { $response = $run.Stdout | ConvertFrom-Json } catch { } }
    if ($response -and $response.PSObject.Properties['session_id']) { $r.responseSessionId = $response.session_id }

    # 6. Did anything the review depended on change while it ran?
    $post = Invoke-Sync
    $after = [ordered]@{
        inventoryOk = (Test-InventoryOk $post)
        inventoryDrift = (Format-Drift $post.Result)
        promptSha256 = (Get-Sha256 $promptPath)
        manifestSha256 = (Get-Sha256 $manifestPath)
        promptChanged = $false
        manifestChanged = $false
    }
    $after.promptChanged = $after.promptSha256 -ne $promptSha
    $after.manifestChanged = $after.manifestSha256 -ne $manifestSha
    $r.after = $after
    $stale = (-not $after.inventoryOk) -or $after.promptChanged -or $after.manifestChanged

    $code = 0
    if ($run.TimedOut) { $r.status = 'timeout'; $code = 25 }
    elseif ($run.ExitCode -ne 0) { $r.status = 'cli-failed'; $code = 21 }
    elseif (-not $r.responseReceived) { $r.status = 'no-response'; $code = 22 }
    elseif (-not $response) { $r.status = 'response-unparseable'; $code = 22 }
    elseif ($response.is_error -eq $true) { $r.status = 'response-error'; $code = 23 }
    elseif ($r.responseSessionId -ne $session) { $r.status = 'session-mismatch'; $code = 24 }
    elseif ($stale) { $r.status = 'response-stale'; $code = 30 }
    else { $r.status = 'response-current'; $r.currentForSources = $true }
    Save-Receipt

    Write-Host "Claude result: $($r.status). Receipt: $script:receiptPath"
    if ($stale) { Write-Host "Sources/prompt/manifest changed during the review (inventory: $($after.inventoryDrift); promptChanged=$($after.promptChanged); manifestChanged=$($after.manifestChanged)). Response kept; not a current QA PASS." }
    if ($code -eq 0) { Write-Host "Session $session. This is a submitted review, not completed product QA." }
    return $code
}

$exitCode = 1
Push-Location $taskRoot
try {
    # Messages go to the host as they happen; the exit code is the last pipeline value.
    $out = @(Invoke-Main)
    $exitCode = [int]$out[-1]
} finally {
    if ($script:receipt -and $script:receipt.status -eq 'request-sent') {
        $script:receipt.status = 'interrupted'
        $script:receipt.completedAt = [DateTimeOffset]::Now.ToString('o')
        Save-Receipt
        if ($exitCode -eq 0 -or $exitCode -eq 1) { $exitCode = 40 }
    }
    Pop-Location
}
exit $exitCode
