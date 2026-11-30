$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$root=$PSScriptRoot
$handoff=Get-Content -LiteralPath (Join-Path $root 'PUBLISH_HANDOFF.json') -Raw|ConvertFrom-Json
$audit=@()
foreach($item in $handoff.exports){
 $source=Join-Path $root ('images/'+$item.id+'.png')
 if((Get-FileHash -LiteralPath $source -Algorithm SHA256).Hash.ToLower() -ne $item.sourceSha256){throw 'Approved source hash mismatch'}
 $img=[Drawing.Bitmap]::FromFile($source)
 $dir=Join-Path $root ('publish-cards/'+$item.id)
 New-Item -ItemType Directory -Force -Path $dir|Out-Null
 for($i=0;$i -lt $item.rectangles.Count;$i++){
  $r=$item.rectangles[$i]
  $bmp=[Drawing.Bitmap]::new([int]$item.targetWidth,[int]$item.targetHeight)
  $g=[Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode=[Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode=[Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.DrawImage($img,[Drawing.Rectangle]::new(0,0,$bmp.Width,$bmp.Height),[Drawing.Rectangle]::new($r.x,$r.y,$r.width,$r.height),[Drawing.GraphicsUnit]::Pixel)
  $file=Join-Path $dir ('card-'+($i+1).ToString('00')+'.png')
  $bmp.Save($file,[Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose();$bmp.Dispose()
  $audit+=,[ordered]@{set=$item.id;card=$i+1;file=$file;sourceRectangle=$r;width=$item.targetWidth;height=$item.targetHeight;sha256=(Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash.ToLower();action='Claude-specified crop and uniform bicubic export only; no creative alteration'}
 }
 $img.Dispose()
}
[IO.File]::WriteAllText((Join-Path $root 'EXPORT_AUDIT.json'),($audit|ConvertTo-Json -Depth 10)+"`n",[Text.UTF8Encoding]::new($false))
Write-Output ('Exported '+$audit.Count+' approved panels')
