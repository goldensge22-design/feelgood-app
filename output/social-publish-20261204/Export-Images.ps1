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
  $ratio=[Math]::Min($tw/$im.Width,$th/$im.Height)
  $w=[int][Math]::Round($im.Width*$ratio);$h=[int][Math]::Round($im.Height*$ratio)
  $x=[int][Math]::Floor(($tw-$w)/2);$y=[int][Math]::Floor(($th-$h)/2)
  # Extend only edge pixels into tiny ratio-rounding gutters. Preserve subject aspect and all text.
  if($x -gt 0){
    $g.DrawImage($im,[Drawing.Rectangle]::new(0,$y,$x+1,$h),[Drawing.Rectangle]::new(0,0,1,$im.Height),[Drawing.GraphicsUnit]::Pixel)
    $g.DrawImage($im,[Drawing.Rectangle]::new($x+$w-1,$y,$tw-$x-$w+1,$h),[Drawing.Rectangle]::new($im.Width-1,0,1,$im.Height),[Drawing.GraphicsUnit]::Pixel)
  }
  if($y -gt 0){
    $g.DrawImage($im,[Drawing.Rectangle]::new(0,0,$tw,$y+1),[Drawing.Rectangle]::new(0,0,$im.Width,1),[Drawing.GraphicsUnit]::Pixel)
    $g.DrawImage($im,[Drawing.Rectangle]::new(0,$y+$h-1,$tw,$th-$y-$h+1),[Drawing.Rectangle]::new(0,$im.Height-1,$im.Width,1),[Drawing.GraphicsUnit]::Pixel)
  }
  $g.DrawImage($im,$x,$y,$w,$h)
  $final=Join-Path $Root ($base+'.png')
  $bmp.Save($final,[Drawing.Imaging.ImageFormat]::Png)
  $records+=@{file=($base+'.png');width=$tw;height=$th;native_width=$im.Width;native_height=$im.Height;sha256=(Get-FileHash -LiteralPath $final -Algorithm SHA256).Hash;export='Aspect-preserving scale; edge extension only, no crop/text redraw/face stretch'}
  $g.Dispose();$bmp.Dispose();$im.Dispose()
}
$records|ConvertTo-Json -Depth 6|Set-Content -LiteralPath (Join-Path $Root 'EXPORT_MANIFEST.json') -Encoding utf8
Write-Output ('Exported '+$records.Count+' images')
