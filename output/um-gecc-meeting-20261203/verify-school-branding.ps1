$ErrorActionPreference='Stop'
$brandTaskRoot=$PSScriptRoot
$brandFile=Join-Path $brandTaskRoot 'download-files/UM_GECC_English_Campus_Final.pptx'
$brandRender=Join-Path $brandTaskRoot '.school-branding-build/native-campus-final'
New-Item -ItemType Directory -Force -Path $brandRender | Out-Null
$brandApp=New-Object -ComObject PowerPoint.Application
$brandExisting=$brandApp.Presentations.Count
try {
 $brandPres=$brandApp.Presentations.Open($brandFile,-1,0,0)
 try {
  if($brandPres.Slides.Count -ne 17){throw 'Slide count changed'}
  $brandPres.SaveAs((Join-Path $brandTaskRoot 'download-files/UM_GECC_English_Campus_Final.pdf'),32)
  $brandPres.Export($brandRender,'PNG',1280,720)
  Write-Output "POWERPOINT OPENED slides=$($brandPres.Slides.Count)"
 } finally {$brandPres.Close()}
} finally {if($brandExisting -eq 0){$brandApp.Quit()}}
$brandComparison=foreach($brandN in 2..17){
 $brandName="슬라이드$brandN.PNG"
 $same=(Get-FileHash -LiteralPath (Join-Path $brandRender $brandName)).Hash -eq (Get-FileHash -LiteralPath (Join-Path $brandTaskRoot ".visual-build/native-final/English/$brandName")).Hash
 if(-not $same){throw "Unexpected body slide change: $brandN"}
 [pscustomobject]@{slide=$brandN;unchanged=$same}
}
$brandComparison | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $brandTaskRoot '.school-branding-build/body-comparison-final.json') -Encoding UTF8
Write-Output 'All 16 body slide renders are SHA256-identical to the visually reviewed prior version.'
