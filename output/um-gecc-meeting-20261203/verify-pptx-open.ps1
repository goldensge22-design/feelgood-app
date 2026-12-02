$ErrorActionPreference='Stop'
$filesRoot=Join-Path $PSScriptRoot 'download-files'
$qaRoot=Join-Path $PSScriptRoot '.pptx-recovery/native-powerpoint'
New-Item -ItemType Directory -Force -Path $qaRoot | Out-Null
$app=New-Object -ComObject PowerPoint.Application
$existing=$app.Presentations.Count
$app.DisplayAlerts=1
try {
 foreach($language in @('Korean','English')){
  $stem=if($language -eq 'Korean'){'UM_GECC_Korean_Final_v2'}else{'UM_GECC_English_Final'}
  $source=Join-Path $filesRoot ($stem+'.pptx')
  $p=$app.Presentations.Open($source,-1,0,0)
  try {
   if($p.Slides.Count -ne 14){throw 'Unexpected slide count.'}
   $pdf=Join-Path $filesRoot ($stem+'.pdf')
   $p.SaveAs($pdf,32)
   $slidesDir=Join-Path $qaRoot $language
   $p.Export($slidesDir,'PNG',1280,720)
   Write-Output "POWERPOINT OPENED language=$language slides=$($p.Slides.Count) pdf=$pdf"
  } finally {$p.Close()}
 }
} finally {if($existing -eq 0){$app.Quit()}}
