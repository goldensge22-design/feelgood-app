$ErrorActionPreference='Stop'
$repoRoot=(Resolve-Path (Join-Path $PSScriptRoot '../..')).Path
$taskRelative='output/um-gecc-meeting-20261203'
$targetBranch='codex/um-gecc-meeting-20261203'
$base='b4b6776cde0c9dc3eb5777e0bf1097f778b73c6e'
$beforeHead=(git rev-parse HEAD).Trim()
$beforeBranch=(git branch --show-current).Trim()
$normalIndex=(git rev-parse --git-path index).Trim()
$beforeIndex=(Get-FileHash -LiteralPath $normalIndex -Algorithm SHA256).Hash
$isolatedIndex=Join-Path $repoRoot 'tmp/um-gecc-meeting-preservation.index'
if(Test-Path -LiteralPath $isolatedIndex){throw 'The isolated index path already exists.'}
$oldIndex=$env:GIT_INDEX_FILE
try {
 $remoteExisting=@(git ls-remote origin "refs/heads/$targetBranch")
 if($LASTEXITCODE -ne 0){throw 'Cannot check destination branch.'}
 if($remoteExisting.Count -gt 0){throw 'Destination branch already exists; inspect before updating.'}
 $env:GIT_INDEX_FILE=$isolatedIndex
 git read-tree $base
 if($LASTEXITCODE -ne 0){throw 'Cannot load preservation base.'}
 git -c core.autocrlf=false add -f -- $taskRelative
 if($LASTEXITCODE -ne 0){throw 'Cannot stage the task folder.'}
 $changed=@(git -c core.quotePath=false diff --cached --name-only $base)
 if($changed.Count -eq 0){throw 'No task changes staged.'}
 foreach($path in $changed){if(-not $path.StartsWith($taskRelative+'/')){throw "Out-of-scope staged path: $path"}}
 git -c core.whitespace=blank-at-eol,blank-at-eof,space-before-tab,cr-at-eol diff --cached --check
 if($LASTEXITCODE -ne 0){throw 'Whitespace errors in staged files.'}
 $tree=(git write-tree).Trim()
 if($LASTEXITCODE -ne 0){throw 'Cannot write preservation tree.'}
 $taskCommit=('docs: preserve Claude-planned UM GECC meeting materials and QA' | git commit-tree $tree -p $base).Trim()
 if($LASTEXITCODE -ne 0){throw 'Cannot create preservation commit.'}
 git update-ref "refs/heads/$targetBranch" $taskCommit
 if($LASTEXITCODE -ne 0){throw 'Cannot create scoped preservation ref.'}
 git push origin "${taskCommit}:refs/heads/$targetBranch"
 if($LASTEXITCODE -ne 0){throw 'Remote push failed.'}
 $remoteLine=(git ls-remote origin "refs/heads/$targetBranch")
 if($LASTEXITCODE -ne 0 -or -not $remoteLine.StartsWith($taskCommit)){throw 'Remote SHA verification failed.'}
 $verified=@()
 foreach($path in $changed){
  $blob=(git rev-parse "${taskCommit}:$path").Trim()
  $local=(git -c core.autocrlf=false hash-object -- $path).Trim()
  if($blob -ne $local){throw "Blob mismatch: $path"}
  $verified+=@{path=$path;gitBlob=$blob;sha256=(Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash.ToLowerInvariant()}
 }
 $receipt=@{repository='https://github.com/goldensge22-design/feelgood-app';branch=$targetBranch;commit=$taskCommit;base=$base;remoteVerified=$true;verifiedAt=(Get-Date).ToString('o');scope=$taskRelative;verifiedFiles=$verified;deployment=$false;checkoutHead=$beforeHead;checkoutBranch=$beforeBranch;normalIndexUnchanged=$true}
 $receipt | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath (Join-Path $PSScriptRoot 'GITHUB_PRESERVATION.json') -Encoding utf8
 Write-Output "REMOTE VERIFIED commit=$taskCommit files=$($verified.Count) branch=$targetBranch"
} finally {
 $env:GIT_INDEX_FILE=$oldIndex
 if(Test-Path -LiteralPath $isolatedIndex){Remove-Item -LiteralPath $isolatedIndex}
 if((git rev-parse HEAD).Trim() -ne $beforeHead){throw 'Checkout HEAD changed unexpectedly.'}
 if((git branch --show-current).Trim() -ne $beforeBranch){throw 'Checkout branch changed unexpectedly.'}
 if((Get-FileHash -LiteralPath $normalIndex -Algorithm SHA256).Hash -ne $beforeIndex){throw 'Normal index changed unexpectedly.'}
}
