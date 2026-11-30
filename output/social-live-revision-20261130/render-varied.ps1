param([string]$Root=$PSScriptRoot,[switch]$DefinitionsOnly)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$copy=Get-Content (Join-Path $Root 'CLAUDE_COPY.json') -Raw|ConvertFrom-Json
$script:audit=@()
function Brush($hex,$alpha=255){[Drawing.SolidBrush]::new([Drawing.Color]::FromArgb($alpha,[Drawing.ColorTranslator]::FromHtml($hex)))}
function Panel($x,$y,$w,$h,$hex,$alpha=235){$b=Brush $hex $alpha;$script:g.FillRectangle($b,$x,$y,$w,$h);$b.Dispose()}
function Text($text,$x,$y,$w,$size,$color,$bold=$false,$center=$true){
 $family=if($bold){'Noto Sans KR Black'}else{'Noto Sans KR'}
 $font=[Drawing.Font]::new($family,$size,[Drawing.FontStyle]::Regular,[Drawing.GraphicsUnit]::Pixel)
 $sf=[Drawing.StringFormat]::new();if($center){$sf.Alignment=[Drawing.StringAlignment]::Center}
 $lines=@();foreach($source in @($text)){
  $line='';foreach($word in ([string]$source -split ' ')){
   if($g.MeasureString($word,$font).Width -gt $w){throw "Unbreakable text exceeds width: $word"}
   $candidate=if($line){$line+' '+$word}else{$word}
   if($line -and $g.MeasureString($candidate,$font).Width -gt $w-10){$lines+=,$line;$line=$word}else{$line=$candidate}
  };if($line){$lines+=,$line}
 }
 $step=[int]($size*1.27);$b=Brush $color
 foreach($line in $lines){$g.DrawString($line,$font,$b,[Drawing.RectangleF]::new($x,$y,$w,$step+8),$sf);$y+=$step}
 $b.Dispose();$sf.Dispose();$font.Dispose();return $y
}
function Photo($file,$w,$h){
 $im=[Drawing.Image]::FromFile($file);$scale=[Math]::Max($w/$im.Width,$h/$im.Height)
 $script:g.DrawImage($im,[Drawing.RectangleF]::new(-($im.Width*$scale-$w)/2,-($im.Height*$scale-$h)/2,$im.Width*$scale,$im.Height*$scale));$im.Dispose()
}
if($DefinitionsOnly){return}
foreach($theme in @('early-talent-ai','ai-cover-letter')){
 $parent=$theme -eq 'early-talent-ai';$accent=if($parent){'#2F6E5F'}else{'#2F5BD3'};$light=if($parent){'#FFF4E6'}else{'#F3F6FB'};$ink='#16213E'
 $types=if($parent){@('photo-question','qa','checklist','compare','journal','process')}else{@('photo-question','compare','checklist','journal','process','photo-question')}
 $old=Join-Path $Root "../b2c-marketing-20261130/$theme/hero.png"
 $new1=Join-Path $Root ('photos/'+$(if($parent){'parent-activity'}else{'application-discussion'})+'-complete.png')
 $new2=Join-Path $Root ('photos/'+$(if($parent){'parent-journal'}else{'application-desk'})+'-complete.png')
 $photos=@($new1,$old,$new2,$new1,$new2,$old)
 foreach($lang in @('ko','en')){
  $data=if($lang -eq 'ko'){Get-Content (Join-Path $Root "../b2c-marketing-20261130/$theme/cards.json") -Raw|ConvertFrom-Json}else{($copy.englishPairs|Where-Object id -eq "$theme-en").cards}
  $dir=Join-Path $Root "$theme-$lang";New-Item -ItemType Directory -Path $dir -Force|Out-Null
  $data|ConvertTo-Json -Depth 12|Set-Content (Join-Path $dir 'cards.json') -Encoding utf8
  for($i=0;$i -lt 6;$i++){
   $card=$data.cards[$i];$type=$types[$i];$bmp=[Drawing.Bitmap]::new(1080,1350);$script:g=[Drawing.Graphics]::FromImage($bmp)
   $g.TextRenderingHint=[Drawing.Text.TextRenderingHint]::AntiAliasGridFit;$g.InterpolationMode=[Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
   Photo $photos[$i] 1080 1350
   if($type -eq 'photo-question'){
    Panel 0 0 1080 1350 $ink 130
    $titleY=if($i -eq 0){300}else{420}
    $end=Text $card.title 70 $titleY 940 96 '#FFFFFF' $true
    $end=Text $card.body 85 ($end+45) 910 36 '#FFFFFF'
   }else{
    Panel 0 0 1080 1350 $light 150
    Panel 42 180 996 950 $light 240
    Panel 42 180 12 950 $accent
    $end=Text $card.title 78 212 924 96 $ink $true
    $bodyTop=$end+35
    $available=1100-$bodyTop
    $items=@($card.body)
    if($lang -eq 'en'){
     if($parent -and $i -eq 2){$items=@('Making, stories, sport, play with friends.','Notice the moments they love and how they get things done.')}
     if($parent -and $i -eq 3){$items=@('Fixing a path early','Time to try new things, choose again and explore more.')}
     if($parent -and $i -eq 4){$items=@('What I enjoyed','What I did',"What I will try next")}
     if($parent -and $i -eq 5){$items=@('Discover strengths','Try many things','Record activities and reflections')}
     if(!$parent -and $i -eq 1){$items=@('I communicate well','Who was involved? What problem did you solve? What did you do?')}
     if(!$parent -and $i -eq 2){$items=@('Employers: role, tasks and skills in the official job posting','Programmes: aims, curriculum and actual prompts','Connect the keywords that fit your real experience.')}
     if(!$parent -and $i -eq 3){$items=@('Keyword: collaboration','Strength: listening and mediating','Experience: sorting different views and agreeing on team roles')}
     if(!$parent -and $i -eq 4){$items=@('Situation and my role','My actions and actual result','What I learned; check the facts and AI-use rules')}
    }else{
     if($parent -and $i -eq 3){$items=@('일찍 진로를 정하기','새 활동을 시도하고 다시 골라보며 탐색 기회 넓히기')}
     if($parent -and $i -eq 4){$items=@('오늘 즐긴 일','내가 한 행동','다음에 해볼 일')}
     if($parent -and $i -eq 5){$items=@('강점 발견','다양한 경험','활동·성찰 기록')}
     if(!$parent -and $i -eq 1){$items=@('소통을 잘합니다','누구와 어떤 문제를 어떻게 풀었는지 구체적으로 적기')}
     if(!$parent -and $i -eq 3){$items=@('키워드: 협업','강점: 경청·조율','경험: 팀 과제에서 다른 의견을 정리하고 역할을 합의한 장면')}
     if(!$parent -and $i -eq 4){$items=@('상황과 나의 역할','실제 행동과 결과','배운 점 · 사실과 지원처 AI 기준 확인')}
    }
    if($type -eq 'compare'){
     $mid=[int][Math]::Ceiling($items.Count/2)
     Panel 70 $bodyTop 445 $available '#E1E6EC'
     Panel 565 $bodyTop 445 $available '#FFFFFF'
     $a=Text $items[0..($mid-1)] 94 ($bodyTop+28) 397 36 $ink
     $b=Text $items[$mid..($items.Count-1)] 589 ($bodyTop+28) 397 36 $accent
     $end=[Math]::Max($a,$b)
     $null=Text @('→') 500 ($bodyTop+$available/2-25) 80 40 $accent $true
    }elseif($type -in @('qa','checklist','journal','process')){
     $rowH=[Math]::Floor(($available-($items.Count-1)*13)/$items.Count)
     $maxEnd=0
     for($n=0;$n -lt $items.Count;$n++){
      $top=$bodyTop+$n*($rowH+13)
      $fill=if($n%2 -eq 0){'#FFFFFF'}else{$light}
      if($type -eq 'qa'){
       $qx=if($n%2 -eq 0){74}else{140};Panel $qx $top 866 $rowH $fill 250
      }elseif($type -eq 'journal'){
       Panel 74 $top 932 $rowH '#FFFFFF' 250
       $pen=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml($accent),2);$g.DrawLine($pen,104,($top+$rowH-8),976,($top+$rowH-8));$pen.Dispose()
      }elseif($type -eq 'process'){
       Panel 120 $top 886 $rowH $fill 250
       $b=Brush $accent;$g.FillEllipse($b,65,($top+14),55,55);$b.Dispose()
      }else{Panel 74 $top 932 $rowH $fill 250;Panel 74 $top 8 $rowH $accent}
      $label=if($type -eq 'process'){([string]($n+1))+'  '}elseif($type -eq 'checklist'){'•  '}else{''}
      $textX=if($type -eq 'qa'){160}elseif($type -eq 'process'){145}else{104}
      $textW=if($type -eq 'qa'){800}elseif($type -eq 'process'){820}else{872}
      $lineEnd=Text @($label+[string]$items[$n]) $textX ($top+14) $textW 36 $ink
      if($lineEnd -gt $top+$rowH+2){throw "Body row overflow $theme $lang $i $n"}
      $maxEnd=[Math]::Max($maxEnd,$lineEnd)
     };$end=$maxEnd
    }
   }
   if($end -gt 1135){throw "Content overflow $theme $lang $i : $end"}
   Panel 0 0 1080 123 $accent 238
   $null=Text @('FeelGood / NUVIA') 55 37 750 28 '#FFFFFF' $true $false
   $null=Text @((($i+1).ToString('D2'))+' / 06') 850 37 175 28 '#FFFFFF'
   Panel 0 1160 1080 190 $accent 250
   $tagEnd=Text @($card.tag) 55 1180 970 27 '#FFFFFF'
   if($tagEnd -gt 1250){throw 'Tag overflow'}
   $null=Text @('AI활용 이미지') 70 1286 940 24 '#FFFFFF'
   $file=Join-Path $dir ('card-{0:D2}.jpg' -f ($i+1));$bmp.Save($file,[Drawing.Imaging.ImageFormat]::Jpeg)
   $audit+=@{theme=$theme;language=$lang;card=$i+1;template=$type;photo=[IO.Path]::GetFileName($photos[$i]);contentBottom=$end;path=$file}
   $g.Dispose();$bmp.Dispose()
  }
  $sheet=[Drawing.Bitmap]::new(972,810);$script:g=[Drawing.Graphics]::FromImage($sheet)
  for($i=0;$i -lt 6;$i++){$im=[Drawing.Image]::FromFile((Join-Path $dir ('card-{0:D2}.jpg' -f ($i+1))));$g.DrawImage($im,[Drawing.Rectangle]::new(($i%3)*324,[Math]::Floor($i/3)*405,324,405));$im.Dispose()}
  $sheet.Save((Join-Path $dir 'contact-sheet.png'));$g.Dispose();$sheet.Dispose()
 }
 # Blog images are independent landscape assets, never six Instagram cards.
 $dir=Join-Path $Root "$theme-blog";New-Item -ItemType Directory $dir -Force|Out-Null
 foreach($kind in @('cover','worksheet')){
  $bmp=[Drawing.Bitmap]::new(1280,720);$script:g=[Drawing.Graphics]::FromImage($bmp);$g.TextRenderingHint=[Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  Photo $(if($kind -eq 'cover'){$new1}else{$new2}) 1280 720
  if($kind -eq 'cover'){
   Panel 0 0 1280 720 $ink 140
   $title=if($parent){@('아이의 강점,','놀이 속에서 발견하는 법')}else{@('AI 자소서에','나만의 경험을 담는 법')}
   $null=Text $title 70 195 1140 76 '#FFFFFF' $true
   $null=Text @($(if($parent){'관찰 질문과 세 줄 기록'}else{'공식 키워드 × 나의 강점 × 실제 경험'})) 80 425 1120 36 '#FFFFFF'
  }else{
   Panel 0 0 1280 720 $light 210
   $title=if($parent){'오늘의 세 줄 기록'}else{'자소서를 쓰기 전, 경험 근거 정리'}
   $null=Text @($title) 70 35 1140 60 $ink $true
   $items=if($parent){@('오늘 즐긴 일','내가 한 행동','다음에 해볼 일')}else{@('상황과 내가 맡은 역할','실제로 한 행동과 결과','배운 점과 연결할 공식 키워드')}
   for($n=0;$n -lt 3;$n++){Panel 80 (150+$n*145) 1120 125 '#FFFFFF';$null=Text @($items[$n]+'  ____________________') 110 (180+$n*145) 1060 36 $ink $false $false}
  }
  Panel 0 660 1280 60 $accent 255;$null=Text @('AI활용 이미지') 70 673 1140 28 '#FFFFFF'
  $bmp.Save((Join-Path $dir "blog-$kind.png"));$g.Dispose();$bmp.Dispose()
 }
}
$audit|ConvertTo-Json -Depth 8|Set-Content (Join-Path $Root 'RENDER_AUDIT.json') -Encoding utf8
Write-Output 'Rendered 24 Instagram cards and 4 independent blog images.'
