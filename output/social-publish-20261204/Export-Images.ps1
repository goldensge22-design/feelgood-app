param([string]$Root=$PSScriptRoot)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$records=@()
foreach($part in Get-ChildItem -LiteralPath $Root -Filter '*.b64'){
  $base=$part.BaseName -replace '\.png$',''
  $native=Join-Path $Root ($base+'-native.png')
  if(!(Test-Path -LiteralPath $native)){
    [IO.File]::WriteAllBytes($native,[Convert]::FromBase64String([IO.File]::ReadAllText($part.FullName)))
  }
  $im=[System.Drawing.Image]::FromFile($native)
  $wide=$base -match 'blog'
  $tw=1080; $th=1350
  if($wide){$tw=1280;$th=720}
  $bmp=[System.Drawing.Bitmap]::new($tw,$th)
  $g=[System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode=[System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $ratio=[Math]::Max($tw/$im.Width,$th/$im.Height)
  $w=[int][Math]::Round($im.Width*$ratio);$h=[int][Math]::Round($im.Height*$ratio)
  $x=[int][Math]::Floor(($tw-$w)/2);$y=[int][Math]::Floor(($th-$h)/2)
  if(!$wide -and ($im.Width/$im.Height) -lt 0.78 -and $base -notmatch 'a-play-choice-ko-03-v2'){$y-=20}
  # Uniform scale to cover and centered crop. No padding/edge smearing or content stretch.
  $g.DrawImage($im,$x,$y,$w,$h)
  $final=Join-Path $Root ($base+'.png')
  $bmp.Save($final,[Drawing.Imaging.ImageFormat]::Png)
  $records+=@{file=($base+'.png');width=$tw;height=$th;native_width=$im.Width;native_height=$im.Height;sha256=(Get-FileHash -LiteralPath $final -Algorithm SHA256).Hash;crop_top=[Math]::Max(0,-$y);crop_side=[Math]::Max(0,-$x);export='Uniform scale and centered crop; no edge padding, no text redraw, no face stretch. Post-export visual review required.'}
  $g.Dispose();$bmp.Dispose();$im.Dispose()
}
$records|ConvertTo-Json -Depth 6|Set-Content -LiteralPath (Join-Path $Root 'EXPORT_MANIFEST.json') -Encoding utf8
Write-Output ('Exported '+$records.Count+' images')
