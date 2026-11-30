$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$root=$PSScriptRoot
$copy=Get-Content (Join-Path $root 'cards.json') -Raw | ConvertFrom-Json
$photo=[Drawing.Image]::FromFile((Join-Path $root 'hero.png'))
function Paint-Text($graphics,$lines,$x,$y,$size,$color,$bold,$step){
 $style=if($bold){[Drawing.FontStyle]::Bold}else{[Drawing.FontStyle]::Regular}
 $font=[Drawing.Font]::new('Malgun Gothic',$size,$style,[Drawing.GraphicsUnit]::Pixel)
 $brush=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 foreach($line in $lines){$graphics.DrawString([string]$line,$font,$brush,[single]$x,[single]$y);$y+=$step}
 $font.Dispose();$brush.Dispose()
}
for($i=0;$i -lt 6;$i++){
 $card=$copy.cards[$i];$dark=($i -eq 0 -or $i -eq 5)
 $bg=if($dark){'#142B43'}else{'#FBF9F4'};$fg=if($dark){'#FFFFFF'}else{'#172D46'};$muted=if($dark){'#D7E2EC'}else{'#465D71'}
 $bmp=[Drawing.Bitmap]::new(1080,1350);$g=[Drawing.Graphics]::FromImage($bmp)
 $g.Clear([Drawing.ColorTranslator]::FromHtml($bg));$g.TextRenderingHint=[Drawing.Text.TextRenderingHint]::AntiAliasGridFit;$g.InterpolationMode=[Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
 Paint-Text $g @('FeelGood / NUVIA') 60 49 28 $fg $true 40
 Paint-Text $g @(('{0:D2} / 06' -f ($i+1))) 890 51 24 $muted $false 35
 $accent=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#E8A35B'));$g.FillRectangle($accent,64,115,60,6);$accent.Dispose()
 Paint-Text $g $card.title 60 169 62 $fg $true 85
 $bodyY=if($card.title.Count -eq 3){454}else{389}
 Paint-Text $g $card.body 60 $bodyY 34 $muted $false 59
 $g.DrawImage($photo,[Drawing.Rectangle]::new(64,740,952,430))
 Paint-Text $g @('AI활용 이미지') 64 1182 22 $muted $false 32
 Paint-Text $g @($card.tag) 60 1231 26 $fg $false 40
 Paint-Text $g @('나를 이해하고, 나의 이야기를 쓰다') 60 1290 22 $muted $false 32
 $n='card-{0:D2}.png' -f ($i+1);$bmp.Save((Join-Path $root $n),[Drawing.Imaging.ImageFormat]::Png);$g.Dispose();$bmp.Dispose()
}
$photo.Dispose()
$tiles=(1..6 | ForEach-Object {'<img src="card-{0:D2}.png" alt="카드 {0}">' -f $_}) -join ''
$html='<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AI 자소서에 나만의 강점을</title><style>body{background:#e9eef3;font:18px/1.7 system-ui;margin:24px}main{max-width:1140px;margin:auto}.cards{display:grid;grid-template-columns:1fr 1fr;gap:24px}img{width:100%}a{color:#17446a}@media(max-width:650px){.cards{grid-template-columns:1fr}}</style><main><h1>AI 자소서, 나만의 강점과 경험을 담는 법</h1><p>국문 카드뉴스 6장 · AI활용 이미지 · 공개 게시 전</p><p><a href="BLOG_POST.txt">블로그 원고</a> · <a href="CAPTION.txt">SNS 캡션</a></p><div class="cards">'+$tiles+'</div></main></html>'
$html | Set-Content (Join-Path $root 'preview.html') -Encoding UTF8
Write-Output 'Rendered 6 cards at1080x1350 and preview.html'
