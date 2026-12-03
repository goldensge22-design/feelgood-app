$ErrorActionPreference='Stop'
$branch='codex/um-gecc-meeting-20261203'
$base=(git rev-parse "refs/heads/$branch").Trim()
$before=(git rev-parse HEAD).Trim()
$normalIndex=(git rev-parse --git-path index).Trim()
$indexHash=(Get-FileHash -LiteralPath $normalIndex).Hash
$prefix='output/um-gecc-meeting-20261203'
$index=Join-Path $PSScriptRoot '.git-reframe-index'
if(Test-Path -LiteralPath $index){throw 'Task index already exists'}
$old=$env:GIT_INDEX_FILE
try {
 $remote=(git ls-remote origin "refs/heads/$branch")
 if($LASTEXITCODE -ne 0 -or -not $remote.StartsWith($base)){throw 'Remote changed'}
 $env:GIT_INDEX_FILE=$index
 git read-tree $base
 if($LASTEXITCODE -ne 0){throw 'Read-tree failed'}
 $files=@('REFRAME_EVIDENCE.md','REFRAME_COMPLETE.md','REFRAME_DOWNLOADS.json','reframe-story.json','reframe-content.json','reframe-slides.mjs','reframe-content.py','apply-reframe-fixes.py','prepare-reframe-builder.mjs','build-reframe-pptx.mjs','build-reframe-final.mjs','build-reframe-documents.py','verify-reframe-office.ps1','verify-reframe-final.ps1','render-reframe-word.ps1','render-reframe-checks.py','save-reframe-downloads.ps1','preserve-reframe.ps1','CLAUDE_REFRAME_REQUEST.md','CLAUDE_REFRAME_REVIEW.md','CLAUDE_REFRAME_RECHECK.md','claude-reframe-sync.json','claude-reframe-review-sync.json','claude-reframe-recheck-sync.json','claude-reframe','claude-reframe-review','claude-reframe-recheck','claude-reframe-inventory','claude-reframe-review-inventory','claude-reframe-recheck-inventory','assets/img-03.jpg','assets/img-07.jpg','assets/hanseo-career-camp-blurred.png','UM_GECC_예상질문_한영답변_수정본.docx','UM_GECC_한영_발표대본_수정본.docx','download-files/UM_GECC_Korean_Meeting_Ready2.pptx','download-files/UM_GECC_English_Meeting_Ready2.pptx','download-files/UM_GECC_Korean_Meeting_Ready2.pdf','download-files/UM_GECC_English_Meeting_Ready2.pdf','.reframe-build/ko-meeting-ready2-validation.json','.reframe-build/en-meeting-ready2-validation.json','.reframe-build/native-final','.reframe-build/word') | ForEach-Object {"$prefix/$_"}
 git -c core.autocrlf=false add -f -- $files
 if($LASTEXITCODE -ne 0){throw 'Stage failed'}
 git -c core.whitespace=blank-at-eol,blank-at-eof,space-before-tab,cr-at-eol diff --cached --check
 if($LASTEXITCODE -ne 0){throw 'Whitespace check failed'}
 $tree=(git write-tree).Trim()
 $commit=('docs: reframe UM meeting proposal with assessment heritage and Hanseo activities' | git commit-tree $tree -p $base).Trim()
 if($LASTEXITCODE -ne 0){throw 'Commit failed'}
 git update-ref "refs/heads/$branch" $commit $base
 if($LASTEXITCODE -ne 0){throw 'Ref changed'}
 git push origin "${commit}:refs/heads/$branch"
 if($LASTEXITCODE -ne 0){throw 'Push failed'}
 $remote=(git ls-remote origin "refs/heads/$branch")
 if($LASTEXITCODE -ne 0 -or -not $remote.StartsWith($commit)){throw 'Remote mismatch'}
 $checks=@(foreach($f in @('download-files/UM_GECC_Korean_Meeting_Ready2.pptx','download-files/UM_GECC_English_Meeting_Ready2.pptx','download-files/UM_GECC_Korean_Meeting_Ready2.pdf','download-files/UM_GECC_English_Meeting_Ready2.pdf','UM_GECC_예상질문_한영답변_수정본.docx','UM_GECC_한영_발표대본_수정본.docx')){
  $path="$prefix/$f";$blob=(git rev-parse "${commit}:$path").Trim()
  if($blob -ne (git -c core.autocrlf=false hash-object -- $path).Trim()){throw 'Blob mismatch'}
  [pscustomobject]@{path=$path;blob=$blob;sha256=(Get-FileHash -LiteralPath $path).Hash}
 })
 $receipt=[ordered]@{branch=$branch;commit=$commit;remoteVerified=$true;checks=$checks;checkoutPreserved=$before;cleanup='Current meeting files retained for active use and user review; no raw HTML or unused private-record photo committed.'}
 $receipt | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath (Join-Path $PSScriptRoot 'REFRAME_GITHUB.json') -Encoding utf8
 git -c core.autocrlf=false add -f -- "$prefix/REFRAME_GITHUB.json"
 $tree2=(git write-tree).Trim()
 $receiptCommit=('docs: record remote verification of revised meeting materials' | git commit-tree $tree2 -p $commit).Trim()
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
