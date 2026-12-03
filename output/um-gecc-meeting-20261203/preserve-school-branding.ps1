$ErrorActionPreference='Stop'
$branch='codex/um-gecc-meeting-20261203'
$base=(git rev-parse "refs/heads/$branch").Trim()
$before=(git rev-parse HEAD).Trim()
$normalIndex=(git rev-parse --git-path index).Trim()
$indexHash=(Get-FileHash -LiteralPath $normalIndex).Hash
$prefix='output/um-gecc-meeting-20261203'
$index=Join-Path $PSScriptRoot '.git-school-branding-index'
if(Test-Path -LiteralPath $index){throw 'Task index already exists'}
$old=$env:GIT_INDEX_FILE
try {
 $remote=git ls-remote origin "refs/heads/$branch"
 if($LASTEXITCODE -ne 0 -or -not $remote.StartsWith($base)){throw 'Remote changed'}
 $env:GIT_INDEX_FILE=$index
 git read-tree $base
 if($LASTEXITCODE -ne 0){throw 'Read-tree failed'}
 $files=@('build-school-branding.mjs','visual-upgrade-slides.mjs','verify-school-branding.ps1','preserve-school-branding.ps1','SCHOOL_BRANDING_DOWNLOADS.json','SCHOOL_BRANDING_QA.json','CAMPUS_PHOTO_SOURCE.json','assets/um-campus-building-angys.jpg','assets/um-official-logo-hires.png','assets/um-official-logo-reference.pdf','download-files/UM_GECC_English_Campus_Final.pptx','download-files/UM_GECC_English_Campus_Final.pdf','.school-branding-build/SOURCE.json','.school-branding-build/validation-campus-final.json','.school-branding-build/body-comparison-final.json','.school-branding-build/native-campus-final/슬라이드1.PNG') | ForEach-Object {"$prefix/$_"}
 git -c core.autocrlf=false add -f -- $files
 if($LASTEXITCODE -ne 0){throw 'Stage failed'}
 git -c core.whitespace=blank-at-eol,blank-at-eof,space-before-tab,cr-at-eol diff --cached --check -- '*.mjs' '*.ps1' '*.json'
 if($LASTEXITCODE -ne 0){throw 'Whitespace check failed'}
 $tree=(git write-tree).Trim()
 $commit=('docs: add Universiti Malaya recipient branding to English proposal' | git commit-tree $tree -p $base).Trim()
 if($LASTEXITCODE -ne 0){throw 'Commit failed'}
 git update-ref "refs/heads/$branch" $commit $base
 git push origin "${commit}:refs/heads/$branch"
 if($LASTEXITCODE -ne 0){throw 'Push failed'}
 $remote=git ls-remote origin "refs/heads/$branch"
 if($LASTEXITCODE -ne 0 -or -not $remote.StartsWith($commit)){throw 'Remote mismatch'}
 foreach($file in @('download-files/UM_GECC_English_Campus_Final.pptx','download-files/UM_GECC_English_Campus_Final.pdf')){
  if((git rev-parse "${commit}:$prefix/$file").Trim() -ne (git -c core.autocrlf=false hash-object -- "$prefix/$file").Trim()){throw 'Blob mismatch'}
 }
 [ordered]@{branch=$branch;commit=$commit;remote_verified=$true;checkout_preserved=$before;cleanup='Current meeting deliverables and prior unapproved cover variants retained for user review; no deletion'} | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $PSScriptRoot 'SCHOOL_BRANDING_GITHUB.json') -Encoding UTF8
 Write-Output "REMOTE VERIFIED $commit"
} finally {
 $env:GIT_INDEX_FILE=$old
 if(Test-Path -LiteralPath $index){Remove-Item -LiteralPath $index}
 if((git rev-parse HEAD).Trim() -ne $before){throw 'Checkout changed'}
 if((Get-FileHash -LiteralPath $normalIndex).Hash -ne $indexHash){throw 'Normal index changed'}
}
