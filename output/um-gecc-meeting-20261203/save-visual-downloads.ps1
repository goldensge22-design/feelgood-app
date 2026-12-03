$ErrorActionPreference='Stop'
$dest='C:/Users/golde/Downloads/UM_GECC_20261203'
$records=@(foreach($language in @('Korean','English')){
 foreach($ext in @('pptx','pdf')){
  $source=Join-Path $PSScriptRoot "download-files/UM_GECC_${language}_Visual_Final.$ext"
  $target=Join-Path $dest "UM_GECC_${language}.$ext"
  Copy-Item -LiteralPath $source -Destination $target -Force
  $hash=(Get-FileHash -LiteralPath $source).Hash
  if($hash -ne (Get-FileHash -LiteralPath $target).Hash){throw 'Copy hash mismatch'}
  [pscustomobject]@{source=$source;destination=$target;bytes=(Get-Item -LiteralPath $target).Length;sha256=$hash}
 }
})
$records | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath (Join-Path $PSScriptRoot 'VISUAL_DOWNLOADS.json') -Encoding utf8
$records | Select-Object destination,bytes
