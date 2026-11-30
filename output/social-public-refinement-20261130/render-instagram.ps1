param([string]$Root=$PSScriptRoot)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$data=Get-Content (Join-Path $Root 'INSTAGRAM_COPY.json') -Raw|ConvertFrom-Json
$photos=Join-Path $Root '../social-live-revision-20261130/photos'
$script:audit=@()
function Brush($hex,$a=255){[Drawing.SolidBrush]::new([Drawing.Color]::FromArgb($a,[Drawing.ColorTranslator]::FromHtml($hex)))}
function Box($x,$y,$w,$h,$c,$a=255){$b=Brush $c $a;$script:g.FillRectangle($b,$x,$y,$w,$h);$b.Dispose()}
function Words($s,$x,$y,$w,$size,$c,$bold=$false,$center=$false){
 $font=[Drawing.Font]::new($(if($bold){'Noto Sans KR Black'}else{'Noto Sans KR'}),$size,[Drawing.FontStyle]::Regular,[Drawing.GraphicsUnit]::Pixel)
 $sf=[Drawing.StringFormat]::new();if($center){$sf.Alignment=[Drawing.StringAlignment]::Center}
 $lines=@();foreach($part in ([string]$s -split "`n")){$line='';foreach($word in ($part -split ' ')){$next=if($line){$line+' '+$word}else{$word};if($line -and $g.MeasureString($next,$font).Width -gt $w-12){$lines+=,$line;$line=$word}else{$line=$next}};$lines+=,$line}
 $step=[int]($size*1.27);$b=Brush $c;foreach($line in $lines){if($g.MeasureString($line,$font).Width -gt $w+2){throw "Word overflow: $line"};$g.DrawString($line,$font,$b,[Drawing.RectangleF]::new($x,$y,$w,$step+9),$sf);$y+=$step};$font.Dispose();$sf.Dispose();$b.Dispose();return $y
}
function Photo($name,$x,$y,$w,$h){$im=[Drawing.Image]::FromFile((Join-Path $photos ($name+'-complete.png')));$sw=$im.Width;$sh=$sw*$h/$w;if($sh -gt $im.Height){$sh=$im.Height;$sw=$sh*$w/$h};$sx=($im.Width-$sw)/2;$sy=$im.Height-$sh;$g.DrawImage($im,[Drawing.RectangleF]::new($x,$y,$w,$h),[Drawing.RectangleF]::new($sx,$sy,$sw,$sh),[Drawing.GraphicsUnit]::Pixel);$im.Dispose()}
foreach($set in $data.sets){
 $accent=if($set.theme -eq 'early-talent-ai'){'#24684F'}elseif($set.theme -eq 'institution-cover-letter'){'#9B551B'}elseif($set.theme -eq 'my-path'){'#69469C'}else{'#2456A4'}
 $light=if($set.theme -eq 'early-talent-ai'){'#F1F7EB'}elseif($set.theme -eq 'institution-cover-letter'){'#FFF1E0'}else{'#EDF4FB'}
 $dir=Join-Path $Root ('instagram/'+$set.id);New-Item -ItemType Directory -Path $dir -Force|Out-Null
 for($i=0;$i -lt $set.cards.Count;$i++){
  $card=$set.cards[$i];$bmp=[Drawing.Bitmap]::new(1080,1350);$script:g=[Drawing.Graphics]::FromImage($bmp);$g.TextRenderingHint=[Drawing.Text.TextRenderingHint]::AntiAliasGridFit;$g.InterpolationMode=[Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic;$g.Clear([Drawing.ColorTranslator]::FromHtml($light))
  $end=0;$layout=$card.layout
  if($layout -in @('cover','close')){
   Photo $card.photo 0 0 1080 1350;Box 0 0 1080 1350 '#122238' 135
   $end=Words $card.title 60 255 960 96 '#FFFFFF' $true $true
   if($end -gt 950){throw ('Cover title overflow '+$set.id)}
   $end=Words $card.body 85 ([Math]::Max(875,$end+38)) 910 36 '#FFFFFF' $false $true
  }elseif($layout -eq 'comparison'){
   Photo $card.photo 0 0 1080 760;Box 0 0 1080 700 '#10263D' 95
   $end=Words $card.title 60 110 960 96 '#FFFFFF' $true
   $parts=@($card.body -split "`n");$y=805
   for($j=0;$j -lt $parts.Count;$j++){$color=if($j -eq 0){'#59616B'}else{$accent};$end=Words $parts[$j] 65 $y 950 36 $color ($j -gt 0);$y=$end+35}
  }elseif($layout -eq 'path'){
   Photo $card.photo 0 0 630 1290;Box 0 0 1080 365 $light 238
   $end=Words $card.title 60 68 960 96 $accent $true
   $parts=@($card.body -split "`n");$y=445;$j=1
   foreach($part in $parts){$null=Words ([string]$j) 655 $y 65 48 $accent $true;$end=Words $part 735 ($y+7) 290 35 '#1B3040';$y=$end+55;$j++}
  }elseif($layout -eq 'filled-example'){
   Photo $card.photo 0 360 1080 930
   $end=Words $card.title 60 55 960 96 $accent $true
   Box 50 445 930 360 '#FFFFFF' 243
   $null=Words $(if($set.language -eq 'en'){'FICTIONAL EXAMPLE'}else{'창작 기록 예시'}) 85 475 860 27 $accent $true
   $end=Words $card.body 85 535 860 36 '#1B3040'
  }elseif($layout -eq 'scene-bubble'){
   Photo $card.photo 0 310 1080 980
   $end=Words $card.title 60 40 960 96 $accent $true
   Box 55 385 865 320 '#FFFFFF' 243
   $end=Words $card.body 90 425 795 36 $accent $true
  }else{
   Photo $card.photo 0 410 1080 880
   $end=Words $card.title 60 50 960 96 $accent $true
   Box 50 430 860 290 '#FFFFFF' 244
   $end=Words $card.body 85 470 790 36 '#1B3040'
  }
  if($end -gt 1215){throw ('Body overflow '+$set.id+' card '+($i+1)+' end '+$end)}
  $null=Words 'FeelGood / NUVIA' 45 14 980 27 $(if($layout -in @('cover','close','comparison')){'#FFFFFF'}else{$accent})
  Box 0 1215 1080 80 $accent 235
  $tagEnd=Words $card.tag 45 1228 990 27 '#FFFFFF' $false $true
  if($tagEnd -gt 1295){throw ('Tag overflow '+$set.id)}
  Box 0 1295 1080 55 $accent
  $null=Words 'AI활용 이미지' 45 1306 990 24 '#FFFFFF' $false $true
  $target=Join-Path $dir ('card-'+($i+1).ToString('00')+'.png');$bmp.Save($target,[Drawing.Imaging.ImageFormat]::Png);$g.Dispose();$bmp.Dispose()
  $script:audit+=@{set=$set.id;card=$i+1;layout=$layout;photo=$card.photo;end=$end;tagEnd=$tagEnd;path=$target}
 }
 $set.caption|Set-Content (Join-Path $dir 'caption.txt') -Encoding utf8
}
$script:audit|ConvertTo-Json -Depth 8|Set-Content (Join-Path $Root 'INSTAGRAM_RENDER_AUDIT.json') -Encoding utf8
Write-Output ('Rendered '+$script:audit.Count+' cards.')
