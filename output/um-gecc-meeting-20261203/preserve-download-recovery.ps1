$ErrorActionPreference='Stop'
$branch='codex/um-gecc-meeting-20261203'
$base=(git rev-parse "refs/heads/$branch").Trim()
$before=(git rev-parse HEAD).Trim()
$normalIndex=(git rev-parse --git-path index).Trim()
$indexHash=(Get-FileHash -LiteralPath $normalIndex).Hash
$rootRelative='output/um-gecc-meeting-20261203'
$index=Join-Path $PSScriptRoot '.git-recovery-index'
New-Item -ItemType Directory -Force -Path (Split-Path -Parent $index) | Out-Null
if(Test-Path -LiteralPath $index){throw 'Recovery index already exists.'}
$old=$env:GIT_INDEX_FILE
try {
 $remote=(git ls-remote origin "refs/heads/$branch")
 if($LASTEXITCODE -ne 0 -or -not $remote.StartsWith($base)){throw 'Remote changed; inspect first.'}
 $env:GIT_INDEX_FILE=$index
 git read-tree $base
 if($LASTEXITCODE -ne 0){throw 'Cannot read preserved base.'}
 $files=@('recover-pptx.mjs','repair-pptx-fonts.py','finalize-korean-recovery.mjs','verify-pptx-open.ps1','save-download-copies.ps1','preserve-download-recovery.ps1','DOWNLOAD_RECOVERY.json','DOWNLOAD_RECOVERY.md','download-files/UM_GECC_Korean_Final_v2.pptx','download-files/UM_GECC_Korean_Final_v2.pdf','download-files/UM_GECC_English_Final.pptx','download-files/UM_GECC_English_Final.pdf','.pptx-recovery/ko-final-v2-validation.json','.pptx-recovery/en-final-validation.json','.pptx-recovery/native-powerpoint') | ForEach-Object {"$rootRelative/$_"}
 git -c core.autocrlf=false add -f -- $files
 if($LASTEXITCODE -ne 0){throw 'Cannot stage offline recovery.'}
 git -c core.whitespace=blank-at-eol,blank-at-eof,space-before-tab,cr-at-eol diff --cached --check
 if($LASTEXITCODE -ne 0){throw 'Whitespace check failed.'}
 $tree=(git write-tree).Trim()
 $commit=('docs: preserve verified offline PPTX and PDF meeting downloads' | git commit-tree $tree -p $base).Trim()
 if($LASTEXITCODE -ne 0){throw 'Cannot create recovery commit.'}
 git update-ref "refs/heads/$branch" $commit $base
 if($LASTEXITCODE -ne 0){throw 'Local ref changed.'}
 git push origin "${commit}:refs/heads/$branch"
 if($LASTEXITCODE -ne 0){throw 'Push failed.'}
 $remote=(git ls-remote origin "refs/heads/$branch")
 if($LASTEXITCODE -ne 0 -or -not $remote.StartsWith($commit)){throw 'Remote SHA mismatch.'}
 foreach($name in @('UM_GECC_Korean_Final_v2.pptx','UM_GECC_Korean_Final_v2.pdf','UM_GECC_English_Final.pptx','UM_GECC_English_Final.pdf')){
  $path="$rootRelative/download-files/$name"
  if((git rev-parse "${commit}:$path").Trim() -ne (git -c core.autocrlf=false hash-object -- $path).Trim()){throw 'Remote content blob mismatch.'}
 }
 Write-Output "OFFLINE RECOVERY REMOTE VERIFIED commit=$commit"
} finally {
 $env:GIT_INDEX_FILE=$old
 if(Test-Path -LiteralPath $index){Remove-Item -LiteralPath $index}
 if((git rev-parse HEAD).Trim() -ne $before){throw 'Checkout changed.'}
 if((Get-FileHash -LiteralPath $normalIndex).Hash -ne $indexHash){throw 'Normal index changed.'}
}
