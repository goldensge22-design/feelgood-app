$ErrorActionPreference='Stop'
$taskDir=$PSScriptRoot
$renderDir=Join-Path $taskDir '.reframe-build/word'
New-Item -ItemType Directory -Force -Path $renderDir | Out-Null
$word=New-Object -ComObject Word.Application
$word.Visible=$false
$word.DisplayAlerts=0
try {
 foreach($name in @('UM_GECC_예상질문_한영답변_수정본','UM_GECC_한영_발표대본_수정본')) {
  $source=Join-Path $taskDir ($name+'.docx')
  $doc=$word.Documents.Open($source,$false,$true)
  try {
   $doc.Repaginate()
   $count=$doc.ComputeStatistics(2)
   $dest=Join-Path $renderDir ($name+'.pdf')
   $doc.ExportAsFixedFormat($dest,17)
   Write-Output "$name pages=$count exported=$dest"
  } finally {$doc.Close(0)}
 }
} finally {$word.Quit()}
