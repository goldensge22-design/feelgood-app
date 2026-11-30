$ErrorActionPreference='Stop'
. (Join-Path $PSScriptRoot 'render-varied.ps1') -DefinitionsOnly
$items=@(
 @{id='my-path';accent='#7755A4';photo='parent-journal';title=@('제도가 바뀌어도,','나만의 강점을 찾는다면');sub='길을 잃지 않습니다.';toolTitle='나의 길을 찾는 질문 3가지';rows=@('최근 몰입한 일과 내가 한 행동은?','막혔을 때 어떤 방법으로 풀었나?','다음에 더 해보고 싶은 일은?')},
 @{id='institution-cover-letter';accent='#A65D19';photo='application-discussion';title=@('자소서 지도,','첨삭 전에 질문부터');sub='학생의 경험에서 강점과 지원 이유 찾기';toolTitle='면담에서 바로 쓰는 질문';rows=@('그 일에서 직접 한 행동 하나는?','하기 전과 후에 무엇이 달라졌나?','공식 지원 요건과 어디가 이어지나?')},
 @{id='international-strengths-en';accent='#166B80';photo='application-desk';title=@('AI can polish the words.','Students tell their story.');sub='Strengths, experience and reflection';toolTitle='From a strength to an evidence-based story';rows=@('Name one action the student took','Describe the result and what they learned','Connect with the actual application prompt')}
)
foreach($item in $items){
 $dir=Join-Path $PSScriptRoot ($item.id+'-blog');New-Item -ItemType Directory -Path $dir -Force|Out-Null
 foreach($kind in @('cover','worksheet')){
  $bmp=[Drawing.Bitmap]::new(1280,720);$script:g=[Drawing.Graphics]::FromImage($bmp);$g.TextRenderingHint=[Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  Photo (Join-Path $PSScriptRoot ('photos/'+$item.photo+'-complete.png')) 1280 720
  if($kind -eq 'cover'){
   $alpha=if($item.id -eq 'my-path'){170}else{205}
   Panel 0 0 1280 720 $item.accent $alpha
   if($item.id -eq 'institution-cover-letter'){Panel 0 90 1280 455 '#FFFAED' 240;$fg='#382B20'}else{$fg='#FFFFFF'}
   $end=Text $item.title 60 160 1160 76 $fg $true
   $end=Text @($item.sub) 70 ($end+30) 1140 36 $fg
  }else{
   Panel 0 0 1280 720 '#F7F6F2' 230
   $end=Text @($item.toolTitle) 60 32 1160 52 '#16213E' $true
   if($item.id -eq 'my-path'){
    for($n=0;$n -lt 3;$n++){
     $x=50+$n*400;Panel $x 180 380 390 '#FFFFFF';Panel $x 180 380 12 $item.accent
     $null=Text @([string]($n+1)) ($x+20) 215 340 64 $item.accent $true
     $end=Text @($item.rows[$n]) ($x+25) 325 330 36 '#16213E'
     if($end -gt 620){throw 'Question panel overflow'}
    }
   }elseif($item.id -eq 'institution-cover-letter'){
    for($n=0;$n -lt 3;$n++){
     $x=if($n%2 -eq 0){70}else{170};$y=155+$n*155;Panel $x $y 1040 130 '#FFFAED';Panel $x $y 12 130 $item.accent
     $null=Text @($item.rows[$n]) ($x+30) ($y+32) 980 36 '#382B20'
    }
   }else{
    for($n=0;$n -lt 3;$n++){
     $y=165+$n*150;Panel 190 $y 1010 115 '#FFFFFF';$b=Brush $item.accent;$g.FillEllipse($b,65,($y+12),90,90);$b.Dispose()
     $null=Text @([string]($n+1)) 65 ($y+20) 90 44 '#FFFFFF' $true
     $end=Text @($item.rows[$n]) 220 ($y+25) 950 36 '#16213E'
    }
   }
  }
  Panel 0 660 1280 60 $item.accent 255;$null=Text @('AI활용 이미지') 70 673 1140 28 '#FFFFFF'
  $bmp.Save((Join-Path $dir ('blog-'+$kind+'.png')));$g.Dispose();$bmp.Dispose()
 }
}
Write-Output 'Prepared unique covers and body tools for the remaining 3 blog posts.'
