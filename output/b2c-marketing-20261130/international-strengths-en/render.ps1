param([string]$ContentDir=$PSScriptRoot)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$root=[IO.Path]::GetFullPath($ContentDir)
$copy=Get-Content (Join-Path $root 'cards.json') -Raw | ConvertFrom-Json
$photo=[Drawing.Image]::FromFile((Join-Path $root 'hero.png'))
function Center-Lines($g,$lines,$y,$size,$bold,$color,$step){
 $style=if($bold -and $size -lt 60){[Drawing.FontStyle]::Bold}else{[Drawing.FontStyle]::Regular}
 $family=if($bold -and $size -ge 60){'Noto Sans KR Black'}else{'Noto Sans KR'}
 do { $font=[Drawing.Font]::new($family,$size,$style,[Drawing.GraphicsUnit]::Pixel); $max=0; foreach($line in $lines){$max=[Math]::Max($max,$g.MeasureString([string]$line,$font).Width)}; if($max -gt 914){$font.Dispose();$size-=1} } while($max -gt 914)
 $brush=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color));$sf=[Drawing.StringFormat]::new();$sf.Alignment=[Drawing.StringAlignment]::Center
 foreach($line in $lines){$g.DrawString([string]$line,$font,$brush,[Drawing.RectangleF]::new(65,$y,950,$step+12),$sf);$y+=$step}
 $font.Dispose();$brush.Dispose();$sf.Dispose()
}
for($i=0;$i -lt 6;$i++){
 $bmp=[Drawing.Bitmap]::new(1080,1350);$g=[Drawing.Graphics]::FromImage($bmp);$g.TextRenderingHint=[Drawing.Text.TextRenderingHint]::AntiAliasGridFit;$g.InterpolationMode=[Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
 $scale=[Math]::Max(1080/$photo.Width,1350/$photo.Height);$w=$photo.Width*$scale;$h=$photo.Height*$scale;$focus=@(0.50,0.72,0.27,0.62,0.35,0.50)[$i]
 $x=-($w-1080)*$focus;$g.DrawImage($photo,[Drawing.RectangleF]::new($x,0,$w,$h))
 $shade=[Drawing.SolidBrush]::new([Drawing.Color]::FromArgb(80,8,20,33));$g.FillRectangle($shade,0,0,1080,1350);$shade.Dispose()
 $variant=$i%3
 if($variant -eq 0){$grad=[Drawing.Drawing2D.LinearGradientBrush]::new([Drawing.Rectangle]::new(0,0,1080,1350),[Drawing.Color]::FromArgb(185,7,22,40),[Drawing.Color]::FromArgb(75,7,22,40),[Drawing.Drawing2D.LinearGradientMode]::Vertical);$g.FillRectangle($grad,0,0,1080,1350);$grad.Dispose()}
 elseif($variant -eq 1){$shade=[Drawing.SolidBrush]::new([Drawing.Color]::FromArgb(125,10,27,46));$g.FillRectangle($shade,42,250,996,850);$shade.Dispose();$pen=[Drawing.Pen]::new([Drawing.Color]::FromArgb(170,255,255,255),2);$g.DrawRectangle($pen,42,250,996,850);$pen.Dispose()}
 else{$shade=[Drawing.SolidBrush]::new([Drawing.Color]::FromArgb(222,250,246,237));$g.FillRectangle($shade,0,250,1080,850);$shade.Dispose()}
 $fg=if($variant -eq 2){'#172D46'}else{'#FFFFFF'};$sub=if($variant -eq 2){'#2C455C'}else{'#F6F2E9'}
 Center-Lines $g @('FeelGood / NUVIA') 58 28 $true '#FFFFFF' 40
 $card=$copy.cards[$i];$titleLines=@();$measureFont=[Drawing.Font]::new('Noto Sans KR Black',96,[Drawing.FontStyle]::Regular,[Drawing.GraphicsUnit]::Pixel)
 foreach($sourceLine in $card.title){$line='';foreach($word in ($sourceLine -split ' ')){ $candidate=if($line){$line+' '+$word}else{$word};if($line -and $g.MeasureString($candidate,$measureFont).Width -gt 910){$titleLines+=,$line;$line=$word}else{$line=$candidate}};if($line){$titleLines+=,$line}};$measureFont.Dispose();$titleHeight=$titleLines.Count*122;$titleY=500-$titleHeight/2
 Center-Lines $g $titleLines $titleY 96 $true $fg 122
 $bodyY=$titleY+$titleHeight+48
 Center-Lines $g $card.body $bodyY 36 $false $sub 57
 $bottom=[Drawing.SolidBrush]::new([Drawing.Color]::FromArgb(180,8,24,41));$g.FillRectangle($bottom,0,1160,1080,190);$bottom.Dispose()
 Center-Lines $g @($card.tag) 1188 27 $true '#FFFFFF' 40
 Center-Lines $g @('AI-assisted image') 1247 22 $false '#FFFFFF' 30
 Center-Lines $g @('AI활용 이미지') 1286 24 $false '#FFFFFF' 34
 $bmp.Save((Join-Path $root ('card-full-{0:D2}.png' -f ($i+1))),[Drawing.Imaging.ImageFormat]::Png);$g.Dispose();$bmp.Dispose()
}
$photo.Dispose()
$sheet=[Drawing.Bitmap]::new(972,810);$g=[Drawing.Graphics]::FromImage($sheet)
for($i=0;$i -lt 6;$i++){ $im=[Drawing.Image]::FromFile((Join-Path $root ('card-full-{0:D2}.png' -f ($i+1)))); $g.DrawImage($im,[Drawing.Rectangle]::new(($i%3)*324,[Math]::Floor($i/3)*405,324,405));$im.Dispose() }
$sheet.Save((Join-Path $root 'contact-sheet-full.png'));$g.Dispose();$sheet.Dispose()
$tiles=(1..6|ForEach-Object{'<img src="card-full-{0:D2}.png" alt="카드 {0}">' -f $_})-join ''
('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+ $copy.title +'</title><style>body{margin:24px;background:#e9eef3;font-family:system-ui}main{max-width:1140px;margin:auto}.cards{display:grid;grid-template-columns:1fr 1fr;gap:20px}img{width:100%}@media(max-width:650px){.cards{grid-template-columns:1fr}}</style><main><h1>'+ $copy.title +'</h1><p>사진 전체 배경 · 중앙 문구 · AI활용 이미지</p><div class="cards">'+$tiles+'</div></main>') | Set-Content (Join-Path $root 'preview-full.html') -Encoding utf8
Write-Output "Rendered full-photo centered template set: $root"

