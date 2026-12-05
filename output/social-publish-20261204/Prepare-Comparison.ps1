Add-Type -AssemblyName System.Drawing
$sets=@(
 @{key='previous-parent-ko';root='output/social-benchmark-20261201/digital-production-v2';files=@('parent-ko-01.png','parent-ko-02.png','parent-ko-03.png','parent-ko-04.png','parent-ko-05.png','parent-ko-06.png');post='DgbN5pYEkaL'},
 @{key='previous-career-ko';root='output/social-benchmark-20261201/digital-production-v2';files=@('career-ko-01-ratio-v3.png','career-ko-02.png','career-ko-03.png','career-ko-04.png','career-ko-05.png','career-ko-06.png');post='DgcLs-OkjyX'},
 @{key='previous-parent-en';root='output/social-english-ui-fix-20261203';files=@('parent-en-01.png','parent-en-02.png','parent-en-03.png','parent-en-04-export.png','parent-en-05.png','parent-en-06.png');post='DgdxO-ZEszn'},
 @{key='previous-career-en';root='output/social-english-ui-fix-20261203';files=@('career-en-01-ratio-v3.png','career-en-02.png','career-en-03.png','career-en-04.png','career-en-05.png','career-en-06.png');post='DgdxXa5EjCc'}
)
$records=@()
foreach($s in $sets){$bmp=[Drawing.Bitmap]::new(1620,1350);$g=[Drawing.Graphics]::FromImage($bmp);$i=0;foreach($f in $s.files){$im=[Drawing.Image]::FromFile((Join-Path (Get-Location) ($s.root+'/'+$f)));$g.DrawImage($im,([int]($i%3)*540),([int][Math]::Floor($i/3)*675),540,675);$im.Dispose();$i++};$f=$s.key+'-contact.jpg';$bmp.Save((Join-Path $PSScriptRoot $f),[Drawing.Imaging.ImageFormat]::Jpeg);$g.Dispose();$bmp.Dispose();$records+=@{post_id=$s.post;source=$s.root;contact=$f;scope='Archived upload assets and existing public posting ledger; not a fresh live-platform inspection'}}
foreach($s in @(@{id='DgYm3L_EvcS';file='essay-en-contact.png'},@{id='DgYnC9XEvYF';file='parent-en-contact.png'})){$new='previous-dec1-'+$s.file;Copy-Item -LiteralPath ('output/social-simple-20261201/contactsheet/'+$s.file) -Destination (Join-Path $PSScriptRoot $new);$records+=@{post_id=$s.id;source='output/social-simple-20261201/PUBLICATION_LEDGER.json';contact=$new;scope='Archived published December1 assets; not a fresh live-platform inspection'}}
$records|ConvertTo-Json -Depth 6|Set-Content -LiteralPath (Join-Path $PSScriptRoot 'PREVIOUS_SIX_COMPARISON_SOURCES.json') -Encoding utf8
