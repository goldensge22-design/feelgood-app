import fs from 'node:fs/promises';
const R='C:/Users/golde/GitHub/feelgood-app/output/um-gecc-meeting-20261203';
let s=await fs.readFile(R+'/reframe-slides.mjs','utf8');
s=s.replace("const N='#14263F',B='#315C88',O='#EC8748',G='#536273',P='#EEF3F8',T='#D7E3ED';",`const N='#14263F',B='#315C88',O='#B45309',G='#536273',P='#EEF3F8',T='#D7E3ED';
 const TEAL='#0F766E',AMBER='#B45309',PURPLE='#6D28D9';let currentIndex=0;
 const accents=[TEAL,AMBER,TEAL,TEAL,TEAL,AMBER,PURPLE,AMBER,PURPLE,PURPLE,AMBER,PURPLE,TEAL,PURPLE,AMBER,TEAL,AMBER];
 const highlights=ko?[['자기이해','커리어 근거'],['40년'],['한국 대학 현장'],['인지 처리 특성'],['인지 프로파일','실제 경험'],[],[],['직무 비교'],['한 과업'],['다음 행동'],['두 직무','나의 경험'],['근거 문장'],['GECC의 강점'],['학생 기록'],['전후 활동'],['한 그룹, 한 활동'],['가장 유용한']]:[['self-understanding','career evidence'],['40 years'],['Korean universities'],['cognitive processing'],['cognitive profile','real experience'],[],[],['role comparison'],['one task'],['next action'],['two roles','experience'],['evidence statement'],['GECC’s strengths'],['student records'],['activities around'],['one group and one activity'],['most useful']];
 const picture=(s,file,x,y,w,h,alt,crop)=>s.images.add({blob:assetBytes.get(img+file),contentType:file.endsWith('.png')?'image/png':'image/jpeg',position:{left:x,top:y,width:w,height:h},fit:crop?'cover':'contain',alt,...(crop?{crop}:{})});
 const motif='<svg xmlns="http://www.w3.org/2000/svg" width="300" height="180" viewBox="0 0 300 180"><g fill="none" stroke="#DFE5EE" stroke-width="2"><path d="M0 0H300V180H0Z M100 0V30 C75 20 75 60 100 50V90H130 C120 65 160 65 150 90H200V120 C175 110 175 150 200 140V180 M200 0V30 C225 20 225 60 200 50V90H230 C220 115 260 115 250 90H300 M0 90H30 C20 65 60 65 50 90H100V120 C125 110 125 150 100 140V180"/></g></svg>';
 function background(s){s.background.fill='#FFFEFB';s.images.add({svg:motif,position:{left:1090,top:0,width:190,height:114},alt:'Decorative puzzle outline'});}
`);
s=s.replace("a.text=t;a.text.style={fontFamily:font,fontSize:","a.text=t;a.text.style={fontFamily:font,fontSize:");
s=s.replace("a.text.insets=0;return a;",`a.text.insets=0;
  if(t===data[currentIndex][lang].title){(highlights[currentIndex]||[]).forEach((word,j)=>{if(t.includes(word))a.text.get(word).color=currentIndex===0?(j?'#C4B5FD':'#5EEAD4'):(j?PURPLE:accents[currentIndex]);});}
  if(t==='D-CAS')a.text.get(t).color=TEAL;if(t==='CAREER LAB')a.text.get(t).color=AMBER;if(t==='PLANNER')a.text.get(t).color=PURPLE;
  return a;`);
s=s.replace("const r=data[i],v=r[lang],a=r.cards.map(c=>c[lang]);","currentIndex=i; const r=data[i],v=r[lang],a=r.cards.map(c=>c[lang]);");
s=s.replace("s.background.fill='#FFFFFF';","background(s);");
const cStart=s.indexOf("   s.background.fill=N;rect(s,738,0,542,720,P);");
const cEnd=s.indexOf("  }else{",cStart);
s=s.slice(0,cStart)+`   s.background.fill=N;
   picture(s,'brain-puzzle-cover.png',640,0,640,720,'AI illustration of a brain jigsaw fitting together');
   rect(s,0,0,640,720,N);
   tx(s,'FeelGood / NUVIA',62,62,560,40,19,'#FFFFFF',true);
   tx(s,v.title,62,183,565,235,ko?38:34,'#FFFFFF',true).name='Title';
   tx(s,v.subtitle,64,462,560,100,19,'#CCD9E6');
   a.forEach((c,j)=>{rect(s,65+j*182,590,10,10,['#5EEAD4','#FBBF24','#C4B5FD'][j]);tx(s,c[0],82+j*182,579,164,43,14,'#FFFFFF',true);});
   tx(s,'3 December 2026',64,654,560,30,14,'#CCD9E6');
   rect(s,1094,680,176,33,N);tx(s,'AI활용 이미지',1113,687,151,26,11,'#FFFFFF');
`+s.slice(cEnd);
const aStart=s.indexOf("   } else if(r.kind==='assessmentIntro'){");
const aEnd=s.indexOf("   } else if(r.kind==='journey')",aStart);
s=s.slice(0,aStart)+`   } else if(r.kind==='assessmentIntro'){
    a.forEach((c,j)=>{const x=68+(j%2)*375,y=245+Math.floor(j/2)*185;tx(s,c[0],x,y,348,50,ko?23:21,TEAL,true);rect(s,x,y+59,336,2,'#B8DED8');tx(s,c[1],x,y+80,336,90,19,G);});
    picture(s,'img-03.jpg',838,255,373,280,ko?'동서대학교 D-CAS 강의 활동 사진':'Dongseo University D-CAS lecture photo');
    tx(s,ko?'동서대학교 D-CAS 강의':'Dongseo University D-CAS lecture',839,554,371,50,15,TEAL,true);
    tx(s,ko?'기존 회사 제안서의 실제 활동 사진':'Actual activity photo from company materials',839,607,371,42,11,G);
    tx(s,ko?'K-PASS: 어린 학습자용 검사':'K-PASS: assessment for younger learners',68,642,730,36,15,TEAL);
`+s.slice(aEnd);
// Colour coded stage labels, with bright arrows kept separate from safe text colours.
s=s.replace("rect(s,x,277,210,76,j===0?N:P);tx(s,c[0],x+12,295,188,50,ko?21:17,j===0?'#FFFFFF':N,true);","rect(s,x,277,210,76,['#D7F0E9','#FFF0CE','#EEE4FF','#EEE4FF','#DFE8F7'][j]);tx(s,c[0],x+12,295,188,50,ko?21:17,[TEAL,AMBER,PURPLE,PURPLE,N][j],true);");
const iStart=s.indexOf("   } else if(r.kind==='internship'){");
const iEnd=s.indexOf("   } else if(r.kind==='modules')",iStart);
s=s.slice(0,iStart)+`   } else if(r.kind==='internship'){
    picture(s,'social-career-'+lang+'-02.png',66,236,525,345,ko?'기존 홍보용 가상 사용 장면':'Existing promotional fictional-use illustration',{left:0,top:0.47,right:0,bottom:0.105});
    tx(s,ko?'활용 장면 예시  /  AI활용 이미지':'Illustrative use scene  /  AI활용 이미지',68,597,525,45,12,G);
    a.forEach((c,j)=>{tx(s,String(j+1).padStart(2,'0'),646,241+j*120,48,50,25,PURPLE,true);tx(s,c[0],714,241+j*120,490,43,21,PURPLE,true);tx(s,c[1],714,287+j*120,490,68,17,G);});
    tx(s,ko?'학생 산출물: 한 과업의 기록과 CV 검토용 근거 문장':'Student output: one task record and evidence for CV review',68,648,1130,36,18,PURPLE,true);
`+s.slice(iEnd);
const pStart=s.indexOf("   } else if(r.kind==='planner'){");
const pEnd=s.indexOf("   } else if(r.kind==='comparison')",pStart);
s=s.slice(0,pStart)+`   } else if(r.kind==='planner'){
    picture(s,'social-career-'+lang+'-03.png',65,235,344,390,ko?'기존 인스타그램 프로그램 활용 가상 이미지':'Existing Instagram fictional programme-use image',{left:0,top:0.35,right:0,bottom:0.08});
    tx(s,'AI활용 이미지',65,639,344,27,11,G);
    const cap=ko?'실제 공개 데모 캡처, 가상·빈 기록 예시':'Actual public demo capture, fictional empty example';
    const f=ko?'public-records-ko.png':'public-records-en.jpg';
    const cr=ko?{left:0,top:0.18,right:0,bottom:0}:{left:0,top:0.2,right:0,bottom:0.5};
    picture(s,f,439,235,476,365,cap,cr);tx(s,cap,439,616,476,50,11,G);
    tx(s,a[0][0],948,252,266,80,21,PURPLE,true);rect(s,948,342,266,2,'#D7C6F2');tx(s,a[0][1],948,369,266,220,18,G);
`+s.slice(pEnd);
// Add a photographic device-use scene alongside the existing employer-search preview.
s=s.replace("screen(s,img+(ko?'walkthrough-adult-lab.png':'walkthrough-adult-lab-en.png'),66,245,622,350,ko?'기존 기업 탐색 화면 예시. 아래 활동안과 구분합니다.':'Existing employer-search preview, separate from the proposed activity.');",`picture(s,'social-career-'+lang+'-04.png',65,239,260,370,ko?'기존 홍보용 나의 공간 가상 이미지':'Existing promotional My Space fictional image',{left:0,top:0.32,right:0,bottom:0.08});
    tx(s,'AI활용 이미지',65,627,260,28,11,G);
    screen(s,img+(ko?'walkthrough-adult-lab.png':'walkthrough-adult-lab-en.png'),358,245,331,350,ko?'기존 기업 탐색 화면 예시':'Existing employer-search preview');`);
// 3 December user correction: programme imagery is English in BOTH decks.
s=s.replaceAll("'social-career-'+lang+","'social-career-en'+");
s=s.replaceAll("'social-career-en'+'-02.png'","'social-career-en-02.png'").replaceAll("'social-career-en'+'-03.png'","'social-career-en-03.png'").replaceAll("'social-career-en'+'-04.png'","'social-career-en-04.png'");
s=s.replace("(ko?'walkthrough-adult-lab.png':'walkthrough-adult-lab-en.png')","'walkthrough-adult-lab-en.png'");
s=s.replace('`/assets/university-overview-${lang}.jpg`',"'/assets/university-overview-en.jpg'");
s=s.replace('`walkthrough-adult-report-${lang}.png`',"'walkthrough-adult-report-en.png'");
s=s.replace("const f=ko?'public-records-ko.png':'public-records-en.jpg';","const f='public-records-en.jpg';");
s=s.replace("const cr=ko?{left:0,top:0.18,right:0,bottom:0}:{left:0,top:0.2,right:0,bottom:0.5};","const cr={left:0,top:0.2,right:0,bottom:0.5};");
s=s.replaceAll('AI활용 이미지','AI-assisted image');
s=s.replace("rect(s,1094,680,176,33,N);tx(s,'AI-assisted image',1113,687,151,26,11,'#FFFFFF');","rect(s,1072,680,198,33,N);tx(s,'AI-assisted image',1081,687,185,26,11,'#FFFFFF');");
// Final visual review: full-height cover, precise demo caption and spacing.
s=s.replace("if(i===0){","if(i===0){\n   for(const im of [...s.images.items])im.delete();");
s=s.replace("picture(s,'brain-puzzle-cover.png',640,0,640,720,'AI illustration of a brain jigsaw fitting together');","picture(s,'brain-puzzle-cover.png',640,0,640,720,'AI illustration of a brain jigsaw fitting together',{left:0.07,top:0,right:0,bottom:0});");
s=s.replace('실제 공개 데모 캡처, 가상·빈 기록 예시','공개 데모 화면 캡처, 빈 예시 기록').replace('Actual public demo capture, fictional empty example','Public demo screenshot, empty sample records');
s=s.replace('68,648,1130,36,18,PURPLE','68,636,1130,36,18,PURPLE');
s=s.replace("358,245,331,350","358,285,331,220");
s=s.replace("a.text=t;a.text.style=", "if(!ko)t=t.replace('한국심리표준화연구소','Korea Psychological Standardization Institute');a.text=t;a.text.style=");
await fs.writeFile(R+'/visual-upgrade-slides.mjs',s);
let run=await fs.readFile(R+'/build-reframe-final.mjs','utf8');
run=run.replace("'.reframe-build'","'.visual-build'").replace("'reframe-slides.mjs'","'visual-upgrade-slides.mjs'").replace('_Meeting_Ready2.pptx','_Visual_20261203.pptx').replace('-meeting-ready2-validation.json','-visual-validation.json');
await fs.writeFile(R+'/build-visual-upgrade.mjs',run);
console.log('Visual upgrade prepared.');
