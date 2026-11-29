$ErrorActionPreference = 'Stop'
$recordRoot = 'C:\Users\golde\GitHub\feelgood-app\output\c-restore-nuvia-planner-20261129'
New-Item -ItemType Directory -Path $recordRoot -Force | Out-Null
function Copy-Tree($source, $destination, $excludes = @(), $fileExcludes = @()) {
    $arguments = @($source, $destination, '/E', '/XJ', '/R:1', '/W:1', '/COPY:DAT', '/DCOPY:DAT', '/NFL', '/NDL', '/NP', '/NJH')
    if ($excludes.Count) { $arguments += '/XD'; $arguments += $excludes }
    if ($fileExcludes.Count) { $arguments += '/XF'; $arguments += $fileExcludes }
    & robocopy @arguments | Out-File "$recordRoot\copy.log" -Append -Encoding utf8
    if ($LASTEXITCODE -ge 8) { throw "Copy failed: $source ($LASTEXITCODE)" }
}
function Restore-Junction($path, $expectedTarget) {
    $item = Get-Item -LiteralPath $path -Force
    if ($item.LinkType -ne 'Junction' -or $item.Target -ne $expectedTarget) { throw "Unexpected link: $path" }
    if (-not $item.FullName.StartsWith('C:\Users\golde\', [StringComparison]::OrdinalIgnoreCase)) { throw 'Outside authorized C user path' }
    $backup = "$path.external-link-20261129"
    if (Test-Path -LiteralPath $backup) { throw "Backup exists: $backup" }
    Rename-Item -LiteralPath $path -NewName ([IO.Path]::GetFileName($backup))
    New-Item -ItemType Directory -Path $path | Out-Null
}
$jobs = @(
    @{Name='NUVIA';Source='G:\C_Archive_20261128\IdleDevelopment\nuvia-monthly-growth-qa\nuvia';Parent='C:\Users\golde\.codex\worktrees\nuvia-monthly-growth-qa';OldTarget='G:\C_Archive_20261128\IdleDevelopment\nuvia-monthly-growth-qa';Leaf='nuvia'},
    @{Name='NUVIA PLANNER';Source='G:\C_Archive_20261128\IdleDevelopment\planner-activity-writing-fix\nuvia-top5';Parent='C:\Users\golde\.codex\worktrees\planner-activity-writing-fix';OldTarget='G:\C_Archive_20261128\IdleDevelopment\planner-activity-writing-fix';Leaf='nuvia-top5'}
)
$records = @()
foreach ($job in $jobs) {
    $source = $job.Source
    $destination = Join-Path $job.Parent $job.Leaf
    $common = (& git -C $source rev-parse --path-format=absolute --git-common-dir).Trim()
    if ($LASTEXITCODE) { throw "Cannot read common git dir: $source" }
    $workGit = (& git -C $source rev-parse --absolute-git-dir).Trim()
    $head = (& git -C $source rev-parse HEAD).Trim()
    $status = @(& git -C $source status --porcelain=v1 -uno)
    $status | Set-Content "$recordRoot\$($job.Leaf)-before-status.txt" -Encoding utf8
    Restore-Junction $job.Parent $job.OldTarget
    Copy-Tree $source $destination @('node_modules','.qa','qa-results','.next') @('.git')
    $localGit = Join-Path $destination '.git'
    Copy-Tree $common $localGit @('worktrees')
    Copy-Item -LiteralPath "$workGit\HEAD" -Destination "$localGit\HEAD" -Force
    Copy-Item -LiteralPath "$workGit\index" -Destination "$localGit\index" -Force
    if (Test-Path -LiteralPath "$workGit\config.worktree") { Copy-Item -LiteralPath "$workGit\config.worktree" -Destination "$localGit\config.worktree" -Force }
    if (Test-Path -LiteralPath "$workGit\logs\HEAD") { Copy-Item -LiteralPath "$workGit\logs\HEAD" -Destination "$localGit\logs\HEAD" -Force }
    if (Test-Path -LiteralPath "$localGit\objects\info\alternates") { throw 'Git alternates need explicit restoration' }
    $afterHead = (& git -C $destination rev-parse HEAD).Trim()
    $afterStatus = @(& git -C $destination status --porcelain=v1 -uno)
    $afterStatus | Set-Content "$recordRoot\$($job.Leaf)-after-status.txt" -Encoding utf8
    if ($head -ne $afterHead -or (@(Compare-Object ($status -join "`n") ($afterStatus -join "`n")).Count -gt 0)) { throw "Git state mismatch: $destination" }
    $records += @{Name=$job.Name;Source=$source;Destination=$destination;Head=$head;CommonGitBefore=$common;StandaloneGitAfter=$localGit;TrackedStatusPreserved=$true;ExternalOriginalPreserved=$true;Excluded=@('node_modules','.qa','qa-results','.next');State='SOURCE_AND_GIT_RESTORED'}
    $records | ConvertTo-Json -Depth 8 | Set-Content "$recordRoot\restoration.json" -Encoding utf8
    Write-Output "RESTORED $($job.Name): $destination HEAD $head"
}
$objects = 'C:\Users\golde\GitHub\feelgood-app\.git\objects'
Restore-Junction $objects 'G:\C_Archive_20261128\GitObjectStorage\objects'
Copy-Tree 'G:\C_Archive_20261128\GitObjectStorage\objects' $objects
& git -C 'C:\Users\golde\GitHub\feelgood-app' cat-file -t HEAD
if ($LASTEXITCODE) { throw 'Root repository objects not restored' }
Write-Output 'ROOT_GIT_OBJECTS_RESTORED'
