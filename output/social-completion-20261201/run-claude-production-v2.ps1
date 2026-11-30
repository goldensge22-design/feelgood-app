$ErrorActionPreference='Stop'
$root=$PSScriptRoot
$utf8=[Text.UTF8Encoding]::new($false)
$promptPath=Join-Path $root 'CLAUDE_PRODUCTION_REQUEST_V2.md'
$exe=Join-Path $env:USERPROFILE '.local/bin/claude.exe'
$session=[guid]::NewGuid().ToString()
$receiptPath=Join-Path $root 'CLAUDE_PRODUCTION_V2_RECEIPT.json'
if(Test-Path -LiteralPath $receiptPath){throw 'Existing production request; inspect before any repeat'}
$receipt=[ordered]@{sessionId=$session;status='prepared';requestedAt=$null;completedAt=$null;requestSha256=(Get-FileHash -LiteralPath $promptPath -Algorithm SHA256).Hash.ToLower();scope=$root;tools='Read Write Glob Grep + exact PowerShell render command';publicPosting=$false;responseReceived=$false;exitCode=$null}
function Save-Receipt {[IO.File]::WriteAllText($receiptPath,($receipt|ConvertTo-Json -Depth 8)+"`n",$utf8)}
function Quote-Arg([string]$s){if($s -eq '' -or $s -match '[\s"]'){'"'+(($s -replace '(\\*)"','$1$1\"') -replace '(\\+)$','$1$1')+'"'}else{$s}}
$argsList=@('-p','--output-format','json','--session-id',$session,'--tools','Read,Write,Glob,Grep,Bash','--allowedTools','Read','Write','Glob','Grep','Bash(powershell.exe -NoProfile -File render-final.ps1*)','--permission-mode','acceptEdits','--disallowedTools','mcp__*,WebFetch,WebSearch','--no-session-persistence','--add-dir',(Join-Path $root '../../docs/marketing'),(Join-Path $root '../social-design-preview-20261201'),(Join-Path $root '../social-public-refinement-20261130'),(Join-Path $root '../social-live-revision-20261130'),(Join-Path $root '../social-editorial-audit-20261130'))
Save-Receipt
$psi=[Diagnostics.ProcessStartInfo]::new()
$psi.FileName=$exe;$psi.Arguments=($argsList|ForEach-Object {Quote-Arg $_}) -join ' '
$psi.WorkingDirectory=$root;$psi.UseShellExecute=$false
$psi.RedirectStandardInput=$true;$psi.RedirectStandardOutput=$true;$psi.RedirectStandardError=$true
$psi.StandardOutputEncoding=$utf8;$psi.StandardErrorEncoding=$utf8
$p=[Diagnostics.Process]::new();$p.StartInfo=$psi
[void]$p.Start()
$receipt.status='request-sent';$receipt.requestedAt=[DateTimeOffset]::Now.ToString('o');Save-Receipt
$outTask=$p.StandardOutput.ReadToEndAsync();$errTask=$p.StandardError.ReadToEndAsync()
$bytes=[IO.File]::ReadAllBytes($promptPath);$p.StandardInput.BaseStream.Write($bytes,0,$bytes.Length);$p.StandardInput.Close()
Write-Output ('Claude production request sent: '+$session)
$done=$p.WaitForExit(1800000)
if(-not $done){$p.Kill();$p.WaitForExit();$receipt.status='timeout'}else{$p.WaitForExit();$receipt.exitCode=$p.ExitCode;$receipt.status=if($p.ExitCode -eq 0){'response-received-needs-file-validation'}else{'cli-failed'}}
[IO.File]::WriteAllText((Join-Path $root 'CLAUDE_PRODUCTION_V2_RESPONSE.json'),$outTask.Result,$utf8)
[IO.File]::WriteAllText((Join-Path $root 'CLAUDE_PRODUCTION_V2_STDERR.txt'),$errTask.Result,$utf8)
$receipt.completedAt=[DateTimeOffset]::Now.ToString('o');$receipt.responseReceived=($outTask.Result.Length -gt 0);Save-Receipt
Write-Output ('Claude production status: '+$receipt.status)
exit $(if($receipt.exitCode -eq 0){0}else{1})
