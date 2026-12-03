$ErrorActionPreference='Stop'
$dest='C:/Users/golde/Downloads/UM_GECC_20261203'
New-Item -ItemType Directory -Force -Path $dest | Out-Null
$pairs=@(
 @('download-files/UM_GECC_Korean_Meeting_Ready2.pptx','UM_GECC_Korean.pptx'),
 @('download-files/UM_GECC_English_Meeting_Ready2.pptx','UM_GECC_English.pptx'),
 @('download-files/UM_GECC_Korean_Meeting_Ready2.pdf','UM_GECC_Korean.pdf'),
 @('download-files/UM_GECC_English_Meeting_Ready2.pdf','UM_GECC_English.pdf'),
 @('UM_GECC_예상질문_한영답변_수정본.docx','UM_GECC_예상질문_한영답변.docx'),
 @('UM_GECC_한영_발표대본_수정본.docx','UM_GECC_한영_발표대본.docx')
)
$records=@(foreach($pair in $pairs){
 $source=Join-Path $PSScriptRoot $pair[0]
 $target=Join-Path $dest $pair[1]
 Copy-Item -LiteralPath $source -Destination $target -Force
 $hash=(Get-FileHash -LiteralPath $source).Hash
 if($hash -ne (Get-FileHash -LiteralPath $target).Hash){throw 'Copy hash mismatch'}
 [pscustomobject]@{source=$source;destination=$target;sha256=$hash;bytes=(Get-Item -LiteralPath $target).Length}
})
$records | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath (Join-Path $PSScriptRoot 'REFRAME_DOWNLOADS.json') -Encoding utf8
$records | Select-Object destination,bytes
