$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$root=$PSScriptRoot
$j=Get-Content -Raw -LiteralPath (Join-Path $root 'FINAL_EDITORIAL_PACKAGE.json')|ConvertFrom-Json
foreach($t in $j.topics){foreach($lang in @('ko','en')){
 $bmp=[Drawing.Bitmap]::new(1620,1350);$g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.Color]::White)
 $cards=$t.('cards_'+$lang);$i=0
 foreach($c in $cards){$im=[Drawing.Image]::FromFile((Join-Path $root $c.filename));$g.DrawImage($im,([int]($i%3)*540),([int][Math]::Floor($i/3)*675),540,675);$im.Dispose();$i++}
 $bmp.Save((Join-Path $root ($t.id+'-'+$lang+'-contact.jpg')),[Drawing.Imaging.ImageFormat]::Jpeg);$g.Dispose();$bmp.Dispose()
}}
$bmp=[Drawing.Bitmap]::new(1600,900);$g=[Drawing.Graphics]::FromImage($bmp);$i=0
foreach($c in $j.blog_images){$im=[Drawing.Image]::FromFile((Join-Path $root $c.filename));$g.DrawImage($im,([int]($i%2)*800),([int][Math]::Floor($i/2)*450),800,450);$im.Dispose();$i++}
$bmp.Save((Join-Path $root 'blogs-contact.jpg'),[Drawing.Imaging.ImageFormat]::Jpeg);$g.Dispose();$bmp.Dispose()
