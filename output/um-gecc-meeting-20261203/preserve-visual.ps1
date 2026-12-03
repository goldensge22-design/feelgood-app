$ErrorActionPreference='Stop'
$branch='codex/um-gecc-meeting-20261203'
$base=(git rev-parse "refs/heads/$branch").Trim()
$before=(git rev-parse HEAD).Trim()
$normalIndex=(git rev-parse --git-path index).Trim()
$indexHash=(Get-FileHash -LiteralPath $normalIndex).Hash
$prefix='output/um-gecc-meeting-20261203'
$index=Join-Path $PSScriptRoot '.git-visual-index'
if(Test-Path -LiteralPath $index){throw 'Task index already exists'}
$old=$env:GIT_INDEX_FILE
try {
 $remote=(git ls-remote origin "refs/heads/$branch")
 if($LASTEXITCODE -ne 0 -or -not $remote.StartsWith($base)){throw 'Remote changed'}
 $env:GIT_INDEX_FILE=$index
 git read-tree $base
 if($LASTEXITCODE -ne 0){throw 'Read-tree failed'}
 $files=@('CLAUDE_VISUAL_UPGRADE.md','CLAUDE_VISUAL_FINAL_REVIEW.md','CLAUDE_VISUAL_RECHECK.md','claude-visual-sync.json','claude-visual-final-sync.json','claude-visual-recheck-sync.json','claude-visual','claude-visual-final','claude-visual-recheck','claude-visual-inventory','claude-visual-final-inventory','claude-visual-recheck-inventory','prepare-visual-upgrade.mjs','visual-upgrade-slides.mjs','build-visual-upgrade.mjs','build-visual-english-images.mjs','build-visual-final.mjs','verify-visual-office.ps1','verify-visual-final.ps1','save-visual-downloads.ps1','preserve-visual.ps1','VISUAL_ASSET_PROVENANCE.json','VISUAL_IMAGE_GENERATION.json','VISUAL_QA.md','VISUAL_QA_HASHES.json','VISUAL_DOWNLOADS.json','VISUAL_COMPLETE.md','assets/brain-puzzle-cover.png','assets/social-career-en-02.png','assets/social-career-en-03.png','assets/social-career-en-04.png','assets/public-records-en.jpg','download-files/UM_GECC_Korean_Visual_Final.pptx','download-files/UM_GECC_English_Visual_Final.pptx','download-files/UM_GECC_Korean_Visual_Final.pdf','download-files/UM_GECC_English_Visual_Final.pdf','.visual-build/ko-visual-final-validation.json','.visual-build/en-visual-final-validation.json','.visual-build/native-final') | ForEach-Object {"$prefix/$_"}
 git -c core.autocrlf=false add -f -- $files
 if($LASTEXITCODE -ne 0){throw 'Stage failed'}
 git -c core.whitespace=blank-at-eol,blank-at-eof,space-before-tab,cr-at-eol diff --cached --check
 if($LASTEXITCODE -ne 0){throw 'Whitespace check failed'}
 $tree=(git write-tree).Trim()
 $commit=('docs: upgrade university deck visuals and English programme imagery' | git commit-tree $tree -p $base).Trim()
 if($LASTEXITCODE -ne 0){throw 'Commit failed'}
 git update-ref "refs/heads/$branch" $commit $base
 if($LASTEXITCODE -ne 0){throw 'Ref changed'}
 git push origin "${commit}:refs/heads/$branch"
 if($LASTEXITCODE -ne 0){throw 'Push failed'}
 $remote=(git ls-remote origin "refs/heads/$branch")
 if($LASTEXITCODE -ne 0 -or -not $remote.StartsWith($commit)){throw 'Remote mismatch'}
 $checks=@(foreach($f in @('download-files/UM_GECC_Korean_Visual_Final.pptx','download-files/UM_GECC_English_Visual_Final.pptx','download-files/UM_GECC_Korean_Visual_Final.pdf','download-files/UM_GECC_English_Visual_Final.pdf')){
  $path="$prefix/$f";$blob=(git rev-parse "${commit}:$path").Trim()
  if($blob -ne (git -c core.autocrlf=false hash-object -- $path).Trim()){throw 'Blob mismatch'}
  [pscustomobject]@{path=$path;blob=$blob;sha256=(Get-FileHash -LiteralPath $path).Hash}
 })
 $receipt=[ordered]@{branch=$branch;commit=$commit;remoteVerified=$true;checks=$checks;checkoutPreserved=$before;cleanup='Current meeting files retained for active use and user review; no raw HTML or unused private-record photo committed.'}
 $receipt | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath (Join-Path $PSScriptRoot 'VISUAL_GITHUB.json') -Encoding utf8
 git -c core.autocrlf=false add -f -- "$prefix/VISUAL_GITHUB.json"
 $tree2=(git write-tree).Trim()
 $receiptCommit=('docs: record remote verification of visual meeting materials' | git commit-tree $tree2 -p $commit).Trim()
 git update-ref "refs/heads/$branch" $receiptCommit $commit
 git push origin "${receiptCommit}:refs/heads/$branch"
 if($LASTEXITCODE -ne 0){throw 'Receipt push failed'}
 $remote=(git ls-remote origin "refs/heads/$branch")
 if($LASTEXITCODE -ne 0 -or -not $remote.StartsWith($receiptCommit)){throw 'Receipt remote mismatch'}
 Write-Output "REMOTE VERIFIED artifacts=$commit receipt=$receiptCommit"
} finally {
 $env:GIT_INDEX_FILE=$old
 if(Test-Path -LiteralPath $index){Remove-Item -LiteralPath $index}
 if((git rev-parse HEAD).Trim() -ne $before){throw 'Checkout changed'}
 if((Get-FileHash -LiteralPath $normalIndex).Hash -ne $indexHash){throw 'Normal index changed'}
}
