$ErrorActionPreference='Stop'
$filesRoot=Join-Path $PSScriptRoot 'download-files'
$qaRoot=Join-Path $PSScriptRoot '.visual-build/native-powerpoint'
New-Item -ItemType Directory -Force -Path $qaRoot | Out-Null
$app=New-Object -ComObject PowerPoint.Application
$existing=$app.Presentations.Count
$app.DisplayAlerts=1
try {
 foreach($language in @('Korean','English')){
  $stem="UM_GECC_${language}_Visual_EnglishImages"
  $p=$app.Presentations.Open((Join-Path $filesRoot ($stem+'.pptx')),-1,0,0)
  try {
   if($p.Slides.Count -ne 17){throw 'Unexpected slide count.'}
   $p.SaveAs((Join-Path $filesRoot ($stem+'.pdf')),32)
   $p.Export((Join-Path $qaRoot $language),'PNG',1280,720)
   Write-Output "POWERPOINT OPENED language=$language slides=$($p.Slides.Count)"
  } finally {$p.Close()}
 }
} finally {if($existing -eq 0){$app.Quit()}}
