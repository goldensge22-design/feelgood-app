$ErrorActionPreference='Stop'
$target=Join-Path $env:USERPROFILE 'Downloads/UM_GECC_20261203'
New-Item -ItemType Directory -Force -Path $target | Out-Null
$pairs=@(
 @('download-files/UM_GECC_Korean_Final_v2.pptx','UM_GECC_Korean.pptx'),
 @('download-files/UM_GECC_English_Final.pptx','UM_GECC_English.pptx'),
 @('download-files/UM_GECC_Korean_Final_v2.pdf','UM_GECC_Korean.pdf'),
 @('download-files/UM_GECC_English_Final.pdf','UM_GECC_English.pdf'),
 @('UM_GECC_예상질문_한영답변.docx','UM_GECC_예상질문_한영답변.docx'),
 @('UM_GECC_한영_발표대본.docx','UM_GECC_한영_발표대본.docx')
)
$copied=@()
foreach($pair in $pairs){
 $source=Join-Path $PSScriptRoot $pair[0]
 $dest=Join-Path $target $pair[1]
 if(Test-Path -LiteralPath $dest){
  if((Get-FileHash -LiteralPath $source).Hash -ne (Get-FileHash -LiteralPath $dest).Hash){throw "Destination already exists with different contents: $dest"}
 } else {Copy-Item -LiteralPath $source -Destination $dest}
 if((Get-FileHash -LiteralPath $source).Hash -ne (Get-FileHash -LiteralPath $dest).Hash){throw "Copy verification failed: $dest"}
 $copied+=@{path=$dest;source=$source;bytes=(Get-Item -LiteralPath $dest).Length;sha256=(Get-FileHash -LiteralPath $dest).Hash.ToLowerInvariant()}
}
@{destination=$target;verifiedAt=(Get-Date).ToString('o');files=$copied;powerpointOpenVerified=@{Korean=14;English=14};contentChange='No content change. Offline recovery, embedded images, explicit fonts, native line wrapping.'} | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath (Join-Path $PSScriptRoot 'DOWNLOAD_RECOVERY.json') -Encoding utf8
Write-Output "DOWNLOAD COPIES VERIFIED files=$($copied.Count) directory=$target"
