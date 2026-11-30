param([string]$Root=$PSScriptRoot)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$plan=Get-Content (Join-Path $Root 'FINAL_COPY.json') -Raw|ConvertFrom-Json
$photoRoot=Join-Path $Root '../social-live-revision-20261130/photos'
$script:audit=@()
function B($hex){[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($hex))}
function Rect($x,$y,$w,$h,$hex){$br=B $hex;$script:g.FillRectangle($br,$x,$y,$w,$h);$br.Dispose()}
function Txt($s,$x,$y,$w,$size,$hex,$bold=$false,$center=$false){
 $font=[Drawing.Font]::new($(if($bold){'Noto Sans KR Black'}else{'Noto Sans KR'}),$size,[Drawing.FontStyle]::Regular,[Drawing.GraphicsUnit]::Pixel)
 $sf=[Drawing.StringFormat]::new();if($center){$sf.Alignment=[Drawing.StringAlignment]::Center}
 $lines=@();foreach($part in ([string]$s -split "`n")){$line='';foreach($word in ($part -split ' ')){$candidate=if($line){$line+' '+$word}else{$word};if($g.MeasureString($candidate,$font).Width -gt $w-12 -and $line){$lines+=,$line;$line=$word}else{$line=$candidate}};$lines+=,$line}
 $brush=B $hex;$step=[int]($size*1.3);foreach($line in $lines){$g.DrawString($line,$font,$brush,[Drawing.RectangleF]::new($x,$y,$w,$step+8),$sf);$y+=$step};$brush.Dispose();$font.Dispose();$sf.Dispose();return $y
}
function PhotoRect($photo,$x,$y,$w,$h){
 $im=[Drawing.Image]::FromFile((Join-Path $photoRoot ($photo+'-complete.png')))
 $ratio=$w/$h;$sw=$im.Width;$sh=$sw/$ratio;if($sh -gt $im.Height){$sh=$im.Height;$sw=$sh*$ratio}
 $sx=($im.Width-$sw)/2;$sy=$im.Height-$sh
 $script:g.DrawImage($im,[Drawing.RectangleF]::new($x,$y,$w,$h),[Drawing.RectangleF]::new($sx,$sy,$sw,$sh),[Drawing.GraphicsUnit]::Pixel);$im.Dispose()
}
function Footer($accent){Rect 0 664 1280 56 $accent;$null=Txt 'AI활용 이미지' 30 675 1220 28 '#FFFFFF' $false $true}
$styles=@{
 'my-path'=@{accent='#69469C';light='#F3EDF9';short="나만의 강점에서`n다음 경험을 찾는 법";photo='parent-journal'}
 'early-talent-ai'=@{accent='#24684F';light='#EEF6EC';short="아이의 강점,`n놀이 속에서 살펴보세요";photo='parent-activity'}
 'ai-cover-letter'=@{accent='#2456A4';light='#ECF3FB';short="AI가 다듬은 자소서,`n나의 이야기도 담겼나요?";photo='application-desk'}
 'institution-cover-letter'=@{accent='#9B551B';light='#FFF1DF';short="자소서 지도,`n첨삭 전에 질문부터";photo='application-discussion'}
 'international-strengths-en'=@{accent='#126B75';light='#EAF6F3';short="AI polishes the words.`nStudents tell the story.";photo='application-discussion'}
}
$i=0
foreach($blog in $plan.blogs){
 $s=$styles[$blog.id];$p=$blog.imagePlan;$dir=Join-Path $Root ('assets/'+$blog.id);New-Item -ItemType Directory -Path $dir -Force|Out-Null
 foreach($kind in @('cover','body')){
  $bmp=[Drawing.Bitmap]::new(1280,720);$script:g=[Drawing.Graphics]::FromImage($bmp);$g.TextRenderingHint=[Drawing.Text.TextRenderingHint]::AntiAliasGridFit;$g.InterpolationMode=[Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.Clear([Drawing.ColorTranslator]::FromHtml($s.light))
  if($kind -eq 'cover'){
   PhotoRect $s.photo 0 0 1280 664
   $veil=[Drawing.SolidBrush]::new([Drawing.Color]::FromArgb(105,12,24,36));$g.FillRectangle($veil,0,0,1280,664);$veil.Dispose()
   if($i%2 -eq 0){Rect 155 158 970 330 $s.light;$fg=$s.accent}else{$fg='#FFFFFF';Rect 518 140 244 9 $s.accent}
   $end=Txt $s.short 120 205 1040 76 $fg $true $true
   if($end -gt 605){throw ('Cover overflow '+$blog.id)}
   $null=Txt 'FeelGood / NUVIA' 40 35 1200 26 '#FFFFFF'
  }else{
   $headline=[string]$p.headline
   if($headline.Length -gt 48){$headline=$s.short.Replace("`n",' ')}
   $end=Txt $headline 42 24 1196 44 $s.accent $true
   if($end -gt 155){throw ('Headline overflow '+$blog.id)}
   if($p.layout -eq 'dialogue'){
    PhotoRect $p.photo 0 158 1280 506
    Rect 35 175 550 138 '#FFFFFF';$a=Txt $p.bubble 58 190 504 30 $s.accent $true
    Rect 698 380 545 235 $s.light;$b=Txt $p.example 721 396 499 29 '#172B36'
    if($a -gt 305 -or $b -gt 634){throw ('Dialogue overflow '+$blog.id)}
   }elseif($p.layout -eq 'scene-bubbles'){
    PhotoRect $p.photo 0 158 790 506
    Rect 28 180 520 130 '#FFFFFF';$a=Txt $p.bubble 47 196 482 30 $s.accent $true
    $a=Txt $p.example 822 185 421 31 '#172B36'
    $null=Txt '창작 관찰 예시' 822 585 420 25 $s.accent $true
    if($a -gt 560){throw ('Example overflow '+$blog.id)}
   }elseif($p.layout -eq 'before-after'){
    PhotoRect $p.photo 0 158 690 506
    Rect 25 180 630 130 '#FFFFFF';$null=Txt $p.bubble 46 196 586 30 '#172B36'
    $null=Txt $(if($blog.id -like '*-en'){'A stronger example'}else{'이렇게 구체화해 보세요'}) 725 174 515 32 $s.accent $true
    $a=Txt $p.example 725 238 515 31 '#172B36'
    if($a -gt 620){throw ('BeforeAfter overflow '+$blog.id)}
   }elseif($p.layout -eq 'evidence-path'){
    PhotoRect $p.photo 0 158 750 506
    $y=170;$n=1;foreach($label in @($p.labels|Select-Object -First 3)){
     Rect 778 $y 468 92 '#FFFFFF';$end=Txt ($n.ToString()+'. '+$label) 798 ($y+13) 428 28 $s.accent $true
     if($end -gt $y+87){throw ('Label overflow '+$blog.id)};$y+=108;$n++
    }
    $a=Txt $p.example 792 505 450 28 '#172B36';if($a -gt 650){throw ('Evidence overflow '+$blog.id)}
   }else{
    PhotoRect $p.photo 0 158 800 506
    Rect 30 177 710 103 '#FFFFFF';$null=Txt $p.bubble 48 187 670 30 $s.accent $true
    $a=Txt $p.example 828 182 410 30 '#172B36';if($a -gt 630){throw ('Desk overflow '+$blog.id)}
   }
  }
  Footer $s.accent
  $path=Join-Path $dir ($kind+'.png');$bmp.Save($path,[Drawing.Imaging.ImageFormat]::Png);$g.Dispose();$bmp.Dispose()
  $script:audit+=@{id=$blog.id;kind=$kind;path=$path;width=1280;height=720;photo=$s.photo;layout=$p.layout}
 }
 $i++
}
$script:audit|ConvertTo-Json -Depth 6|Set-Content (Join-Path $Root 'RENDER_AUDIT.json') -Encoding utf8
Write-Output ('Rendered '+$script:audit.Count+' separate blog assets.')
