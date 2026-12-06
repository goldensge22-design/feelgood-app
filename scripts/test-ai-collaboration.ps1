<#
Regression and simulation tests for scripts/sync-ai-rules.mjs and scripts/invoke-claude-review.ps1.
Everything runs against a throw-away fixture in %TEMP% and a fake Claude CLI (node script).
No real Claude request, no real authentication, no change to repository sources.

  ./scripts/test-ai-collaboration.ps1 [-RunnerHost powershell|pwsh] [-KeepFixture]

Writes a log to output/claude-collaboration/test-ai-collaboration-<stamp>-<host>.log. Exit 0 only if every check passed.
#>
param(
    [string]$RunnerHost,
    [switch]$KeepFixture
)
$ErrorActionPreference = 'Stop'
$repo = Split-Path -Parent $PSScriptRoot
$sync = Join-Path $PSScriptRoot 'sync-ai-rules.mjs'
$runner = Join-Path $PSScriptRoot 'invoke-claude-review.ps1'
$utf8 = New-Object System.Text.UTF8Encoding($false)
if (-not $RunnerHost) { $RunnerHost = (Get-Process -Id $PID).Path }
$hostName = [System.IO.Path]::GetFileNameWithoutExtension($RunnerHost)
$logDir = Join-Path $repo 'output/claude-collaboration'
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
$logPath = Join-Path $logDir ('test-ai-collaboration-' + (Get-Date -Format 'yyyyMMdd-HHmmss-fff') + "-$hostName.log")
$results = New-Object System.Collections.Generic.List[string]
$failures = 0

function Log([string]$line) { $results.Add($line); Write-Host $line }
function Check([string]$name, [bool]$cond, [string]$detail = '') {
    if ($cond) { Log "PASS  $name" } else { $script:failures++; Log "FAIL  $name  $detail" }
}
function W([string]$path, [string]$text) {
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $path) | Out-Null
    [System.IO.File]::WriteAllText($path, $text, $utf8)
}
function Sha([string]$path) { $sha = [System.Security.Cryptography.SHA256]::Create(); try { $bytes = [System.IO.File]::ReadAllBytes($path); return ([System.BitConverter]::ToString($sha.ComputeHash($bytes))).Replace('-', '').ToLowerInvariant() } finally { $sha.Dispose() } }

function Run-Sync([string[]]$extra) {
    $out = & node $sync @extra --config $cfgPath | Out-String
    $code = $LASTEXITCODE
    $json = $null
    $start = $out.IndexOf('{')
    if ($start -ge 0) { try { $json = $out.Substring($start) | ConvertFrom-Json } catch { } }
    return [pscustomobject]@{ Code = $code; Json = $json; Text = $out }
}

function Run-Runner([string]$mode, [string]$outDir, [string[]]$extra = @()) {
    $env:FAKE_CLAUDE_MODE = $mode
    $runnerArgs = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', $runner,
        '-ClaudeExe', $nodeExe, '-ClaudePrefixArgs', $fakeCli, '-SyncConfig', $cfgPath,
        '-OutputDir', $outDir, '-PromptFile', $promptPath) + $extra
    $out = & $RunnerHost @runnerArgs | Out-String
    $code = $LASTEXITCODE
    $receiptFiles = @(Get-ChildItem -LiteralPath $outDir -Filter '*.receipt.json' -File -ErrorAction SilentlyContinue | Sort-Object Name)
    $receipt = $null
    if ($receiptFiles.Count) { $receipt = [System.IO.File]::ReadAllText($receiptFiles[-1].FullName, $utf8) | ConvertFrom-Json }
    return [pscustomobject]@{ Code = $code; Text = $out; Receipt = $receipt; ReceiptFile = $(if ($receiptFiles.Count) { $receiptFiles[-1] } else { $null }); Receipts = $receiptFiles.Count }
}
function Sends() {
    if (-not (Test-Path -LiteralPath $fakeLog)) { return 0 }
    return @(Get-Content -LiteralPath $fakeLog | Where-Object { $_ -like 'PRINT*' }).Count
}

$fixture = Join-Path ([System.IO.Path]::GetTempPath()) ('ai-collab-test-' + [guid]::NewGuid().ToString('N').Substring(0, 12))
$nodeExe = (Get-Command node -ErrorAction Stop).Source
Log "test-ai-collaboration host=$hostName fixture=$fixture"
Log "repo sync-ai-rules.mjs sha256=$(Sha $sync)"
Log "repo invoke-claude-review.ps1 sha256=$(Sha $runner)"
try {
    # ---------- static checks ----------
    & node --check $sync | Out-Null
    Check 'node --check sync-ai-rules.mjs' ($LASTEXITCODE -eq 0)
    foreach ($ps in $runner, $PSCommandPath) {
        $tokens = $null; $errors = $null
        [void][System.Management.Automation.Language.Parser]::ParseFile($ps, [ref]$tokens, [ref]$errors)
        Check "PowerShell Parser $(Split-Path -Leaf $ps)" ($errors.Count -eq 0) (($errors | ForEach-Object { $_.Message }) -join '; ')
    }
    foreach ($ps in $runner, $PSCommandPath) {
        $nonAscii = [System.IO.File]::ReadAllBytes($ps) | Where-Object { $_ -gt 127 } | Select-Object -First 1
        Check "ASCII-only (Windows PowerShell 5.1 safe) $(Split-Path -Leaf $ps)" ($null -eq $nonAscii)
    }

    # ---------- fixture ----------
    $a = Join-Path $fixture 'srcA'; $b = Join-Path $fixture 'srcB'
    W "$a/AGENTS.md" "# A`nRead ``docs/designated.md`` and ``CLAUDE.md``.`nShared workflow: ``docs/ai-collaboration/WORKFLOW.md``.`nNot a path mention: mydocs/plain.md.`n"
    W "$a/CLAUDE.md" "@AGENTS.md`n@docs/ai-collaboration/WORKFLOW.md`n"
    W "$a/docs/ai-collaboration/WORKFLOW.md" "workflow v1`n"
    W "$a/docs/ai-collaboration/PROMPT.md" "fixture review prompt`n"
    W "$a/docs/ai-collaboration/STATUS.md" "status 1`n"
    W "$a/docs/ai-collaboration/CLAUDE_REVIEW_01.md" "review log`n"
    W "$a/docs/designated.md" "designated doc`n"
    W "$a/docs/plain.md" "plain A`n"
    W "$a/docs/SOME_RULES.md" "pattern rule`n"
    W "$a/tools/tool.mjs" "// tool`n"
    W "$b/docs/plain.md" "plain B differs`n"
    W "$b/docs/evidence.md" "Current routing: see ``ROUTING.md``.`n"
    W "$b/docs/ROUTING_PLAN.md" "routing`n"
    $cfgPath = Join-Path $fixture 'config.json'
    $cfg = [ordered]@{
        dest = 'out'
        roots = @(
            [ordered]@{ id = 'a'; path = 'srcA'; scans = @('AGENTS.md', 'CLAUDE.md', 'docs'); tooling = @('tools/tool.mjs')
                exclude = @(@{ path = 'docs/ai-collaboration/STATUS.md'; reason = 'status record' }, @{ pattern = '^docs/ai-collaboration/CLAUDE_REVIEW_[^/]*\.md$'; reason = 'review log' }) },
            [ordered]@{ id = 'b'; path = 'srcB'; scans = @('.') },
            [ordered]@{ id = 'gone'; path = 'srcMissing'; scans = @('.') }
        )
        required = @(@{ source = 'a'; path = 'CLAUDE.md' }, @{ source = 'a'; path = 'docs/ai-collaboration/WORKFLOW.md' }, @{ source = 'a'; path = 'tools/tool.mjs' })
        designations = @(@{ sources = @('b'); path = 'docs/ROUTING_PLAN.md'; evidence = @{ file = 'docs/evidence.md'; needle = 'ROUTING' } })
    }
    W $cfgPath ($cfg | ConvertTo-Json -Depth 8)
    $manifestPath = Join-Path $fixture 'out/rules-manifest.json'
    $promptPath = "$a/docs/ai-collaboration/PROMPT.md"

    # ---------- sync-ai-rules: generation and classification ----------
    $g = Run-Sync @()
    Check 'generate exit 0' ($g.Code -eq 0) $g.Text
    $m = [System.IO.File]::ReadAllText($manifestPath, $utf8) | ConvertFrom-Json
    $doc = { param($s, $p) $m.documents | Where-Object { $_.source -eq $s -and $_.path -eq $p } }
    Check 'AGENTS-designated path -> candidate with basis' (((& $doc 'a' 'docs/designated.md').status -eq 'candidate') -and ((& $doc 'a' 'docs/designated.md').basis -contains 'designated-by:AGENTS.md'))
    Check 'WORKFLOW named by AGENTS/CLAUDE -> candidate' ((& $doc 'a' 'docs/ai-collaboration/WORKFLOW.md').status -eq 'candidate')
    Check 'CLAUDE.md named by AGENTS -> candidate' ((& $doc 'a' 'CLAUDE.md').status -eq 'candidate')
    Check 'unnamed doc stays reference (no substring promotion)' ((& $doc 'a' 'docs/plain.md').status -eq 'reference')
    Check 'filename pattern still candidate' ((& $doc 'a' 'docs/SOME_RULES.md').status -eq 'candidate')
    Check 'explicit designation with verified evidence -> candidate' ((& $doc 'b' 'docs/ROUTING_PLAN.md').status -eq 'candidate')
    Check 'tooling file hashed as tooling' ((& $doc 'a' 'tools/tool.mjs').status -eq 'tooling')
    Check 'status record excluded from hashes' ($null -eq (& $doc 'a' 'docs/ai-collaboration/STATUS.md'))
    Check 'review log excluded from hashes' ($null -eq (& $doc 'a' 'docs/ai-collaboration/CLAUDE_REVIEW_01.md'))
    Check 'excluded files listed with reason' (@($m.excluded).Count -eq 2)
    Check 'divergent same-path copies reported' (@($m.copies | Where-Object { $_.path -eq 'docs/plain.md' -and -not $_.identical }).Count -eq 1)
    Check 'missing source recorded exists=false' ((@($m.sources | Where-Object { $_.id -eq 'gone' })[0]).exists -eq $false)
    Check 'manifest note says candidate is not approval' ($m.note -match 'not approved')

    $h1 = Sha $manifestPath
    $g2 = Run-Sync @()
    Check 'regenerate without changes is idempotent (written=false, same hash)' (($g2.Code -eq 0) -and ($g2.Json.written -eq $false) -and ((Sha $manifestPath) -eq $h1))

    $c = Run-Sync @('--check')
    Check '--check in sync -> exit 0, ok=true' (($c.Code -eq 0) -and ($c.Json.ok -eq $true)) $c.Text

    # ---------- sync-ai-rules: drift detection ----------
    W "$a/docs/plain.md" "plain A edited`n"
    $c = Run-Sync @('--check')
    Check 'changed file -> exit 1, listed in changed' (($c.Code -eq 1) -and ($c.Json.ok -eq $false) -and (@($c.Json.changed) -contains 'a:docs/plain.md'))
    W "$a/docs/plain.md" "plain A`n"
    Check 'restored file -> ok again' ((Run-Sync @('--check')).Code -eq 0)

    W "$a/docs/new-doc.md" "new`n"
    $c = Run-Sync @('--check')
    Check 'new file -> exit 1, listed in added' (($c.Code -eq 1) -and (@($c.Json.added) -contains 'a:docs/new-doc.md'))
    Remove-Item -LiteralPath "$a/docs/new-doc.md"

    Move-Item -LiteralPath "$b/docs/plain.md" -Destination "$fixture/plain.bak"
    $c = Run-Sync @('--check')
    Check 'deleted file -> exit 1, listed in removed' (($c.Code -eq 1) -and (@($c.Json.removed) -contains 'b:docs/plain.md'))
    Move-Item -LiteralPath "$fixture/plain.bak" -Destination "$b/docs/plain.md"

    W "$a/docs/ai-collaboration/STATUS.md" "status 2 records manifest hash $h1`n"
    W "$a/docs/ai-collaboration/CLAUDE_REVIEW_02.md" "new review log`n"
    $c = Run-Sync @('--check')
    Check 'writing status/review logs causes no drift (no self-reference)' ($c.Code -eq 0) $c.Text

    W "$a/tools/tool.mjs" "// tool edited`n"
    $c = Run-Sync @('--check')
    Check 'tooling change -> drift' (($c.Code -eq 1) -and (@($c.Json.changed) -contains 'a:tools/tool.mjs'))
    W "$a/tools/tool.mjs" "// tool`n"

    $agents = [System.IO.File]::ReadAllText("$a/AGENTS.md", $utf8)
    W "$a/AGENTS.md" ($agents.Replace("``docs/designated.md`` and ", ""))
    $c = Run-Sync @('--check')
    Check 'classification change -> statusChanged reported' (($c.Code -eq 1) -and (@($c.Json.statusChanged) -match 'a:docs/designated.md candidate->reference').Count -eq 1) $c.Text
    W "$a/AGENTS.md" $agents

    $ev = [System.IO.File]::ReadAllText("$b/docs/evidence.md", $utf8)
    W "$b/docs/evidence.md" "No routing reference.`n"
    $c = Run-Sync @('--check')
    Check 'explicit designation without evidence -> demoted + warning' (($c.Code -eq 1) -and (@($c.Json.statusChanged) -match 'b:docs/ROUTING_PLAN.md candidate->reference').Count -eq 1 -and (@($c.Json.warnings).Count -ge 1))
    W "$b/docs/evidence.md" $ev

    Move-Item -LiteralPath "$a/docs/ai-collaboration/WORKFLOW.md" -Destination "$fixture/wf.bak"
    $c = Run-Sync @('--check')
    Check 'required file missing -> --check exit 1, requiredMissing' (($c.Code -eq 1) -and (@($c.Json.requiredMissing) -contains 'a:docs/ai-collaboration/WORKFLOW.md'))
    $before = Sha $manifestPath
    $g = Run-Sync @()
    Check 'required file missing -> generate refuses (exit 1, manifest untouched)' (($g.Code -eq 1) -and ((Sha $manifestPath) -eq $before))
    Move-Item -LiteralPath "$fixture/wf.bak" -Destination "$a/docs/ai-collaboration/WORKFLOW.md"

    $mtext = [System.IO.File]::ReadAllText($manifestPath, $utf8)
    W $manifestPath '{ broken'
    Check 'corrupt manifest -> exit 2' ((Run-Sync @('--check')).Code -eq 2)
    Remove-Item -LiteralPath $manifestPath
    Check 'missing manifest -> exit 2' ((Run-Sync @('--check')).Code -eq 2)
    W $manifestPath $mtext
    Check 'fixture restored -> --check ok' ((Run-Sync @('--check')).Code -eq 0)

    # ---------- invoke-claude-review: fake CLI simulations ----------
    $fakeCli = Join-Path $fixture 'fake-claude.mjs'
    $fakeLog = Join-Path $fixture 'fake-claude.log'
    $env:FAKE_CLAUDE_LOG = $fakeLog
    $env:FAKE_CLAUDE_MUTATE = "$a/docs/plain.md"
    $env:FAKE_CLAUDE_PROMPT = $promptPath
    W $fakeCli @'
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
const args = process.argv.slice(2);
const mode = process.env.FAKE_CLAUDE_MODE || 'ok';
const log = l => appendFileSync(process.env.FAKE_CLAUDE_LOG, l + '\n');
if (args[0] === 'auth') {
  log('AUTH ' + mode);
  if (mode === 'auth-fail') { console.log(JSON.stringify({ loggedIn: false })); process.exit(1); }
  console.log(JSON.stringify({ loggedIn: true, authMethod: 'fixture', email: 'fixture-account@example.invalid' }));
  process.exit(0);
}
const sid = args[args.indexOf('--session-id') + 1];
const stdin = readFileSync(0, 'utf8');
log('PRINT ' + mode + ' stdinBytes=' + Buffer.byteLength(stdin) + ' addDirs=' + args.filter(a => a === '--add-dir').length);
const ok = extra => console.log(JSON.stringify({ type: 'result', is_error: false, session_id: sid, result: 'fixture review', ...extra }));
switch (mode) {
  case 'cli-fail': console.log('{"partial":'); console.error('fixture failure'); process.exit(3);
  case 'is-error': console.log(JSON.stringify({ type: 'result', is_error: true, session_id: sid, result: 'error' })); break;
  case 'mismatch': ok({ session_id: '00000000-0000-0000-0000-000000000000' }); break;
  case 'garbage': console.log('not json at all'); break;
  case 'empty': break;
  case 'mutate-source': writeFileSync(process.env.FAKE_CLAUDE_MUTATE, 'edited during review\n'); ok(); break;
  case 'mutate-prompt': appendFileSync(process.env.FAKE_CLAUDE_PROMPT, 'edited during review\n'); ok(); break;
  case 'slow': setTimeout(() => ok(), 8000); break;
  default: ok();
}
'@
    $runs = Join-Path $fixture 'runs'
    $email = 'fixture-account@example.invalid'

    $d = Join-Path $runs 'checkonly'
    $r = Run-Runner 'ok' $d @('-CheckOnly')
    Check 'runner -CheckOnly -> exit 0, no request, no receipt' (($r.Code -eq 0) -and ((Sends) -eq 0) -and ($r.Receipts -eq 0)) $r.Text
    Check 'auth output e-mail never printed' (-not $r.Text.Contains($email))

    W "$a/docs/plain.md" "drift before review`n"
    $r = Run-Runner 'ok' (Join-Path $runs 'precheck')
    Check 'runner inventory drift -> exit 10, request NOT sent' (($r.Code -eq 10) -and ((Sends) -eq 0) -and ($r.Receipts -eq 0)) $r.Text
    W "$a/docs/plain.md" "plain A`n"

    $r = Run-Runner 'auth-fail' (Join-Path $runs 'auth')
    Check 'runner auth failure -> exit 11, request NOT sent' (($r.Code -eq 11) -and ((Sends) -eq 0)) $r.Text

    $d = Join-Path $runs 'ok'
    $r = Run-Runner 'ok' $d
    $rc = $r.Receipt
    Check 'runner success -> exit 0, response-current' (($r.Code -eq 0) -and ($rc.status -eq 'response-current') -and $rc.currentForSources) $r.Text
    Check 'receipt: sent+received, session ids match' ($rc.requestSent -and $rc.responseReceived -and ($rc.responseSessionId -eq $rc.sessionId))
    Check 'receipt: requestedAt, prompt/manifest hashes recorded' ($rc.requestedAt -and ($rc.promptSha256 -eq (Sha $promptPath)) -and ($rc.manifestSha256 -eq (Sha $manifestPath)))
    Check 'receipt: prompt tracked in manifest' ($rc.promptTrackedInManifest -eq $true)
    Check 'receipt: response file preserved' ((Get-Item -LiteralPath (Join-Path $d $rc.responseFile)).Length -gt 0)
    $receiptText = [System.IO.File]::ReadAllText($r.ReceiptFile.FullName, $utf8)
    Check 'no account e-mail in output or receipt' ((-not $r.Text.Contains($email)) -and (-not $receiptText.Contains($email)))
    Check 'prompt delivered on stdin, other sources passed as --add-dir' ((Get-Content -LiteralPath $fakeLog | Select-Object -Last 1) -match 'stdinBytes=2[0-9] addDirs=2')

    $sendsBefore = Sends
    $r = Run-Runner 'ok' $d
    Check 'duplicate prompt+manifest -> exit 12, request NOT sent' (($r.Code -eq 12) -and ((Sends) -eq $sendsBefore)) $r.Text
    $r = Run-Runner 'ok' $d @('-AllowRepeat')
    Check '-AllowRepeat sends again; distinct log files (no name collision)' (($r.Code -eq 0) -and ($r.Receipts -eq 2) -and (@(Get-ChildItem -LiteralPath $d -Filter '*.response.json').Count -eq 2))

    $cases = @(
        @{ mode = 'cli-fail'; code = 21; status = 'cli-failed' },
        @{ mode = 'is-error'; code = 23; status = 'response-error' },
        @{ mode = 'mismatch'; code = 24; status = 'session-mismatch' },
        @{ mode = 'garbage'; code = 22; status = 'response-unparseable' },
        @{ mode = 'empty'; code = 22; status = 'no-response' }
    )
    foreach ($case in $cases) {
        $d = Join-Path $runs $case.mode
        $r = Run-Runner $case.mode $d
        $rc = $r.Receipt
        Check "runner $($case.mode) -> exit $($case.code), status $($case.status), not current" (($r.Code -eq $case.code) -and ($rc.status -eq $case.status) -and ($rc.requestSent -eq $true) -and ($rc.currentForSources -eq $false)) ("exit=$($r.Code) status=$($rc.status) " + $r.Text)
    }
    $failDir = Join-Path $runs 'cli-fail'
    $failOut = [System.IO.File]::ReadAllText(@(Get-ChildItem -LiteralPath $failDir -Filter '*.response.json')[0].FullName, $utf8)
    $failErr = [System.IO.File]::ReadAllText(@(Get-ChildItem -LiteralPath $failDir -Filter '*.stderr.txt')[0].FullName, $utf8)
    Check 'cli-fail keeps raw stdout and stderr' (($failOut -match 'partial') -and ($failErr -match 'fixture failure'))

    $d = Join-Path $runs 'mutate-source'
    $r = Run-Runner 'mutate-source' $d
    $rc = $r.Receipt
    Check 'source changed during review -> exit 30, response-stale, response kept' (($r.Code -eq 30) -and ($rc.status -eq 'response-stale') -and (-not $rc.currentForSources) -and (-not $rc.after.inventoryOk) -and ((Get-Item -LiteralPath (Join-Path $d $rc.responseFile)).Length -gt 0)) $r.Text
    W "$a/docs/plain.md" "plain A`n"

    $promptOrig = [System.IO.File]::ReadAllText($promptPath, $utf8)
    $d = Join-Path $runs 'mutate-prompt'
    $r = Run-Runner 'mutate-prompt' $d
    $rc = $r.Receipt
    Check 'prompt changed during review -> exit 30, promptChanged recorded' (($r.Code -eq 30) -and ($rc.status -eq 'response-stale') -and $rc.after.promptChanged) $r.Text
    W $promptPath $promptOrig
    # The prompt is a tracked document, so the edit also shows as inventory drift; restoring it returns to sync.
    Check 'fixture back in sync after prompt restore' ((Run-Sync @('--check')).Code -eq 0)

    $d = Join-Path $runs 'timeout'
    $r = Run-Runner 'slow' $d @('-TimeoutMinutes', '0')
    Check 'CLI timeout -> exit 25, status timeout' (($r.Code -eq 25) -and ($r.Receipt.status -eq 'timeout') -and (-not $r.Receipt.currentForSources)) $r.Text

    Log "NOT-RUN launch-failed path (CLI binary disappearing between auth and request) is not simulated."
    Log "NOT-RUN real Claude CLI / real authentication (intentionally excluded: paid request, credentials)."
} catch {
    $failures++
    Log "FAIL  unexpected error: $($_.Exception.Message) at $($_.InvocationInfo.PositionMessage)"
} finally {
    Remove-Item Env:FAKE_CLAUDE_MODE, Env:FAKE_CLAUDE_LOG, Env:FAKE_CLAUDE_MUTATE, Env:FAKE_CLAUDE_PROMPT -ErrorAction SilentlyContinue
    if (-not $KeepFixture -and (Test-Path -LiteralPath $fixture)) { Remove-Item -LiteralPath $fixture -Recurse -Force }
    $passed = @($results | Where-Object { $_ -like 'PASS*' }).Count
    Log "SUMMARY host=$hostName passed=$passed failed=$failures"
    [System.IO.File]::WriteAllLines($logPath, $results, $utf8)
    Write-Host "Log: $logPath"
}
if ($failures -gt 0) { exit 1 } else { exit 0 }
