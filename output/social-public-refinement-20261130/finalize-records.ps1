$ErrorActionPreference='Stop'
$root=$PSScriptRoot
$utf8=[Text.UTF8Encoding]::new($false)
$ledger=Get-Content -LiteralPath (Join-Path $root 'PUBLICATION_LEDGER.json') -Raw|ConvertFrom-Json
$ids=@('my-path','early-talent-ai','ai-cover-letter','institution-cover-letter','international-strengths-en')
$postIds=@('224497832657','224498051034','224498067056','224498134336','224498215576')
$counts=@(39,23,18,17,19)
$chars=@(1968,1687,1782,1396,2667)
$ledger.naver=@(for($i=0;$i -lt 5;$i++){
 [ordered]@{id=$ids[$i];postId=$postIds[$i];url=('https://blog.naver.com/feelgood9933/'+$postIds[$i]);status='revised-public-verified';images=2;boldElements=$counts[$i];publicTextCharsIncludingWhitespace=$chars[$i];normalLeadAndSelectiveColorVerified=$true;originalUrlPreserved=$true;functionalLinkVerified=$true}
})
$igIds=@('ai-cover-letter-ko','ai-cover-letter-en','early-talent-ai-ko','early-talent-ai-en','institution-cover-letter-ko','institution-cover-letter-en','my-path-ko')
$igPosts=@('DgXsCSXksof','DgXtEYVEuzY','DgXtOWvkkpO','DgXtVISknay','DgXtbyMEsiU','DgXtjevEq1c','DgXtq-nkumA')
$ledger.instagram=@(for($i=0;$i -lt 7;$i++){
 [ordered]@{id=$igIds[$i];postId=$igPosts[$i];url=('https://www.instagram.com/d_cas.official/p/'+$igPosts[$i]+'/');status='shared-success-public-caption-verified';cards=6;crop='4:5';aiLabel=$true;lastCardPreviewVerified=$true;publicCaptionOpeningVerified=$true;publicAiLabelVerified=$true;originalRetained=$true}
})
$ledger.remaining='No remaining publication work in this authorized existing-content refinement; 48-hour/7-day performance is not yet measured.'
$ledger|Add-Member -Force NoteProperty lastPublicVerificationAt '2026-12-01T00:21:00+09:00'
$ledger|Add-Member -Force NoteProperty verificationTimePrecision 'End-of-batch observation time, not individual publish timestamp. Instagram UI displays Nov 30 in its own rendered date; do not substitute it for actual KST execution date.'
$ledger|Add-Member -Force NoteProperty publishedCopySource 'Public URLs are authoritative. FINAL_COPY.json, INSTAGRAM_COPY.json and preview HTML are working plans; final UI copy received additional Codex edits and must not overwrite the public version without review.'
$ledger|Add-Member -Force NoteProperty scope 'Existing-content refinement exception only. Not a new daily quota or approval for future posts.'
$ledger|Add-Member -Force NoteProperty performance ([ordered]@{status='not-yet-measured';notZero=$true;compareAfterHours=@(48,168)})
[IO.File]::WriteAllText((Join-Path $root 'PUBLICATION_LEDGER.json'),($ledger|ConvertTo-Json -Depth 20)+"`n",$utf8)
$rulePath=Join-Path $root '../../docs/marketing/SOCIAL_CONTENT_RULES.md'
$rule=[IO.File]::ReadAllText($rulePath)
$rule=$rule.Replace('기존5편은 새 강조·본문 이미지 기준 재적용 **미완료**이며 이전 공개 성공을 새 기준 통과로 세지 않는다.','기존5편은 2026-12-01 KST에 새 본문·선택 강조·전용 이미지2개씩을 적용하고 공개 URL에서 검증했다. 세부 게시 대장은 `output/social-public-refinement-20261130/PUBLICATION_LEDGER.json`을 따른다. 디자인 적용과 성과 검증은 별개다.')
$rule=$rule.Replace('새 승인 규칙 수신 전에 저장한 첫 블로그1편과 이후 미게시 준비분을 구분한다.','최초 저장과 이후 실제 수정·게시를 게시 대장에서 구분한다. 당일 수정 예외로 블로그5편 수정과 Instagram 수정판7개(국문4·영문3, 각6장)가 공개 확인됐으며, 원본 Instagram 게시물은 유지한다.')
[IO.File]::WriteAllText($rulePath,$rule,$utf8)
$autoPath='C:/Users/golde/.codex/automations/automation-3/automation.toml'
$autoRaw=[IO.File]::ReadAllText($autoPath)
$promptLine=($autoRaw -split "`n"|Where-Object {$_ -match '^prompt = '})
$prompt=ConvertFrom-Json ($promptLine.Substring(9).Trim())
[IO.File]::WriteAllText((Join-Path $root 'AUTOMATION_APPROVAL_PROMPT.md'),$prompt+"`n",$utf8)
$audit=[ordered]@{
 checkedAt=(Get-Date).ToString('o');automationId='automation-3';status='ACTIVE';previousDayWholePackageApprovalPresent=$prompt.Contains('전날 사용자에게 제시');noFutureBlanketApprovalPresent=$prompt.Contains('이후 새 소재의 승인');publishedIdsMustBeChecked=$prompt.Contains('수정판7개');promptSha256=(Get-FileHash -LiteralPath (Join-Path $root 'AUTOMATION_APPROVAL_PROMPT.md') -Algorithm SHA256).Hash.ToLower();promptFileTrailingNewline=$true
 publication=@{blogRevised=5;instagramNewRevisions=7;instagramKo=4;instagramEn=3;instagramCards=42;blogImages=10;publicUrlsVerified=12;originalsDeleted=0}
 claude=@{sessions=@('3b48e3f3-2737-4e94-9461-c446c9683ac5','c00e4639-658a-45bb-9982-81e6c02b479c');reviewScope='Provided public observations and local plans; not independent web/pixel QA';codexChanges='Emotional essay hook, final public copy, normal body weight, selective topic colors, native link verification and channel-specific images'}
 limitations=@('Public performance is not yet measured','Local copy plans and older contact sheets are preparation artifacts, not an exact public snapshot','Naver high-view individual post benchmark remains unverified; application of editorial rules is not proof of traffic improvement')
}
[IO.File]::WriteAllText((Join-Path $root 'COMPLETION_AUDIT.json'),($audit|ConvertTo-Json -Depth 15)+"`n",$utf8)
$manifest=@(Get-ChildItem -LiteralPath (Join-Path $root 'assets'),(Join-Path $root 'instagram') -Recurse -File -Filter '*.png'|ForEach-Object {[ordered]@{path=$_.FullName.Substring($root.Length+1).Replace('\','/');bytes=$_.Length;sha256=(Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256).Hash.ToLower()}})
[IO.File]::WriteAllText((Join-Path $root 'PUBLISHED_ASSET_HASHES.json'),($manifest|ConvertTo-Json -Depth 6)+"`n",$utf8)
$audit|ConvertTo-Json -Depth 8
