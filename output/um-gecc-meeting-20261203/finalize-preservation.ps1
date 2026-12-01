$ErrorActionPreference='Stop'
$receipt=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'GITHUB_PRESERVATION.json') -Raw | ConvertFrom-Json
if(-not $receipt.remoteVerified){throw 'Preservation must already be verified.'}
$taskRelative='output/um-gecc-meeting-20261203'
$branch=$receipt.branch
$base=$receipt.commit
$headBefore=(git rev-parse HEAD).Trim()
$indexPath=(git rev-parse --git-path index).Trim()
$indexHash=(Get-FileHash -LiteralPath $indexPath).Hash
$isolatedIndex=Join-Path (Resolve-Path (Join-Path $PSScriptRoot '../..')).Path 'tmp/um-gecc-final-record.index'
if(Test-Path -LiteralPath $isolatedIndex){throw 'Temporary index already exists.'}
$oldIndex=$env:GIT_INDEX_FILE
try {
 $remote=(git ls-remote origin "refs/heads/$branch")
 if($LASTEXITCODE -ne 0 -or -not $remote.StartsWith($base)){throw 'Remote branch changed; inspect before updating.'}
 $env:GIT_INDEX_FILE=$isolatedIndex
 git read-tree $base
 if($LASTEXITCODE -ne 0){throw 'Cannot read preserved tree.'}
 $files=@('GITHUB_PRESERVATION.json','CLEANUP_RECEIPT.json','FINAL_DELIVERABLE_MANIFEST.json','cleanup-artifacts.py','finalize-preservation.ps1') | ForEach-Object {"$taskRelative/$_"}
 git -c core.autocrlf=false add -f -- $files
 if($LASTEXITCODE -ne 0){throw 'Cannot stage final records.'}
 git -c core.whitespace=blank-at-eol,blank-at-eof,space-before-tab,cr-at-eol diff --cached --check
 if($LASTEXITCODE -ne 0){throw 'Final record whitespace check failed.'}
 $tree=(git write-tree).Trim()
 $commit=('docs: record verified preservation and scoped C-drive cleanup' | git commit-tree $tree -p $base).Trim()
 if($LASTEXITCODE -ne 0){throw 'Cannot create final record commit.'}
 git update-ref "refs/heads/$branch" $commit $base
 if($LASTEXITCODE -ne 0){throw 'Local ref changed unexpectedly.'}
 git push origin "${commit}:refs/heads/$branch"
 if($LASTEXITCODE -ne 0){throw 'Final record push failed.'}
 $after=(git ls-remote origin "refs/heads/$branch")
 if($LASTEXITCODE -ne 0 -or -not $after.StartsWith($commit)){throw 'Final remote verification failed.'}
 foreach($path in $files){
  if((git rev-parse "${commit}:$path").Trim() -ne (git -c core.autocrlf=false hash-object -- $path).Trim()){throw "Record blob mismatch: $path"}
 }
 Write-Output "FINAL REMOTE VERIFIED commit=$commit branch=$branch records=$($files.Count)"
} finally {
 $env:GIT_INDEX_FILE=$oldIndex
 if(Test-Path -LiteralPath $isolatedIndex){Remove-Item -LiteralPath $isolatedIndex}
 if((git rev-parse HEAD).Trim() -ne $headBefore){throw 'Current checkout HEAD changed.'}
 if((Get-FileHash -LiteralPath $indexPath).Hash -ne $indexHash){throw 'Normal index changed.'}
}
