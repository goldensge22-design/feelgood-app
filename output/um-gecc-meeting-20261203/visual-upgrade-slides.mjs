import fs from 'node:fs/promises';
import {makeSpeakerNotesParagraphs} from 'file:///C:/Users/golde/.codex/plugins/cache/openai-primary-runtime/presentations/26.1130.10127/skills/presentations/container_tools/artifact_tool_utils.mjs';
const root='C:/Users/golde/GitHub/feelgood-app/output/um-gecc-meeting-20261203';
const img=root+'/assets/';
 const assetBytes=new Map(await Promise.all((await fs.readdir(img)).filter(n=>/\.(png|jpg)$/i.test(n)).map(async n=>[img+n,new Uint8Array(await fs.readFile(img+n))])));
export async function revise({presentation,input}) {
 const data=JSON.parse(await fs.readFile(root+'/reframe-story.json','utf8'));
 const lang=input.lang, ko=lang==='ko', font=ko?'Malgun Gothic':'Arial';
 const N='#14263F',B='#315C88',O='#B45309',G='#536273',P='#EEF3F8',T='#D7E3ED';
 const TEAL='#0F766E',AMBER='#B45309',PURPLE='#6D28D9';let currentIndex=0;
 const accents=[TEAL,AMBER,TEAL,TEAL,TEAL,AMBER,PURPLE,AMBER,PURPLE,PURPLE,AMBER,PURPLE,TEAL,PURPLE,AMBER,TEAL,AMBER];
 const highlights=ko?[['자기이해','커리어 근거'],['40년'],['한국 대학 현장'],['인지 처리 특성'],['인지 프로파일','실제 경험'],[],[],['직무 비교'],['한 과업'],['다음 행동'],['두 직무','나의 경험'],['근거 문장'],['GECC의 강점'],['학생 기록'],['전후 활동'],['한 그룹, 한 활동'],['가장 유용한']]:[['self-understanding','career evidence'],['40 years'],['Korean universities'],['cognitive processing'],['cognitive profile','real experience'],[],[],['role comparison'],['one task'],['next action'],['two roles','experience'],['evidence statement'],['GECC’s strengths'],['student records'],['activities around'],['one group and one activity'],['most useful']];
 const picture=(s,file,x,y,w,h,alt,crop)=>s.images.add({blob:assetBytes.get(img+file),contentType:file.endsWith('.png')?'image/png':'image/jpeg',position:{left:x,top:y,width:w,height:h},fit:crop?'cover':'contain',alt,...(crop?{crop}:{})});
 const motif='<svg xmlns="http://www.w3.org/2000/svg" width="300" height="180" viewBox="0 0 300 180"><g fill="none" stroke="#DFE5EE" stroke-width="2"><path d="M0 0H300V180H0Z M100 0V30 C75 20 75 60 100 50V90H130 C120 65 160 65 150 90H200V120 C175 110 175 150 200 140V180 M200 0V30 C225 20 225 60 200 50V90H230 C220 115 260 115 250 90H300 M0 90H30 C20 65 60 65 50 90H100V120 C125 110 125 150 100 140V180"/></g></svg>';
 function background(s){s.background.fill='#FFFEFB';s.images.add({svg:motif,position:{left:1090,top:0,width:190,height:114},alt:'Decorative puzzle outline'});}

 const tx=(s,t,x,y,w,h,size=19,color=N,bold=false)=>{
  const a=s.shapes.add({geometry:'textbox',name:t.slice(0,50),position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});
  if(!ko)t=t.replace('한국심리표준화연구소','Korea Psychological Standardization Institute');a.text=t;a.text.style={fontFamily:font,fontSize:`${size}pt`,color,bold};a.text.insets=0;
  if(t===data[currentIndex][lang].title){(highlights[currentIndex]||[]).forEach((word,j)=>{if(t.includes(word))a.text.get(word).color=currentIndex===0?(j?'#C4B5FD':'#5EEAD4'):(j?PURPLE:accents[currentIndex]);});}
  if(t==='D-CAS')a.text.get(t).color=TEAL;if(t==='CAREER LAB')a.text.get(t).color=AMBER;if(t==='PLANNER')a.text.get(t).color=PURPLE;
  return a;
 };
 const rect=(s,x,y,w,h,fill,geometry='rect')=>s.shapes.add({geometry,position:{left:x,top:y,width:w,height:h},fill,line:{fill:'none',width:0}});
 const arrow=(s,x,y,w=38)=>rect(s,x,y,w,18,O,'rightArrow');
 function item(s,a,x,y,w,h=170,index=null){
  if(index!==null){tx(s,String(index).padStart(2,'0'),x,y,w,46,26,O,true);y+=56;h-=56;}
  tx(s,a[0],x,y,w,62,22,N,true);rect(s,x,y+70,w,2,T);tx(s,a[1],x,y+88,w,h-86,18,G);
 }
 function screen(s,path,x,y,w,h,caption){
  rect(s,x-9,y-9,w+18,h+18,N);s.images.add({blob:assetBytes.get(path),contentType:path.endsWith('.png')?'image/png':'image/jpeg',position:{left:x,top:y,width:w,height:h},fit:'contain',alt:caption});
  tx(s,caption,x,y+h+21,w,42,10,G);
 }
 for(let i=input.start;i<input.end;i++){
  currentIndex=i; const r=data[i],v=r[lang],a=r.cards.map(c=>c[lang]);
  const s=presentation.slides.getItem(i);
  for(const x of [...s.shapes.items])x.delete();for(const x of [...s.images.items])x.delete();
  background(s);
  if(i===0){
   for(const im of [...s.images.items])im.delete();
   s.background.fill=N;
   if(input.campusCover){
    picture(s,'um-campus-building-angys.jpg',0,0,1280,720,'Dewan Tunku Canselor, Universiti Malaya campus exterior');
    rect(s,0,0,1280,720,'#14263F/78');
    s.images.add({blob:assetBytes.get(img+'brain-puzzle-cover.png'),contentType:'image/png',position:{left:752,top:210,width:500,height:480},fit:'cover',geometry:'ellipse',alt:'AI illustration of a brain jigsaw fitting together',crop:{left:0.07,top:0,right:0,bottom:0}});
   }else{
    picture(s,'brain-puzzle-cover.png',640,0,640,720,'AI illustration of a brain jigsaw fitting together',{left:0.07,top:0,right:0,bottom:0});
    rect(s,0,0,640,720,N);
   }
   tx(s,'FeelGood / NUVIA',62,62,560,40,19,'#FFFFFF',true);
   tx(s,v.title,62,183,565,235,ko?38:34,'#FFFFFF',true).name='Title';
   tx(s,v.subtitle,64,462,560,100,19,'#CCD9E6');
   a.forEach((c,j)=>{rect(s,65+j*182,590,10,10,['#5EEAD4','#FBBF24','#C4B5FD'][j]);tx(s,c[0],82+j*182,579,164,43,14,'#FFFFFF',true);});
   tx(s,'3 December 2026',64,654,560,30,14,'#CCD9E6');
   rect(s,1072,680,198,33,N);tx(s,'AI-assisted image',1081,687,185,26,11,'#FFFFFF');
  }else{
   tx(s,v.title,64,42,1152,88,ko?30:28,N,true).name='Title';
   tx(s,v.subtitle,65,145,1150,65,17,G).name='Subtitle';
   if(r.kind==='heritage'){
    tx(s,'40',68,230,380,170,100,O,true);
    tx(s,ko?'년의 운영·연구 경험':'years of institute experience',76,405,460,65,ko?26:22,N,true);
    tx(s,a[0][1],77,496,400,110,21,G);
    a.slice(1).forEach((c,j)=>item(s,c,620,252+j*204,580,186));
   } else if(r.kind==='gallery'){
    const photo=(name,x,y,w,h,alt)=>s.images.add({blob:assetBytes.get(img+name),contentType:name.endsWith('.png')?'image/png':'image/jpeg',position:{left:x,top:y,width:w,height:h},fit:'contain',alt});
    photo('hanseo-career-camp-blurred.png',65,233,548,345,a[0][0]);
    tx(s,a[0][0],68,590,545,62,ko?20:17,N,true);tx(s,a[0][1].replace('\n','  '),68,654,545,27,ko?12:10.5,G);
    photo('img-03.jpg',654,236,266,200,a[1][0]);photo('img-07.jpg',944,236,266,200,a[2][0]);
    tx(s,a[1][0],654,454,266,54,ko?19:18,N,true);tx(s,a[1][1],654,517,266,68,16,G);
    tx(s,a[2][0],944,454,266,54,ko?19:16,N,true);tx(s,a[2][1],944,517,266,68,16,G);
    rect(s,652,604,562,2,T);tx(s,a[3][0],654,618,560,32,ko?17:16,N,true);tx(s,a[3][1],654,652,560,28,ko?12:11,G);
   } else if(r.kind==='assessmentIntro'){
    a.forEach((c,j)=>{const x=68+(j%2)*375,y=245+Math.floor(j/2)*185;tx(s,c[0],x,y,348,50,ko?23:21,TEAL,true);rect(s,x,y+59,336,2,'#B8DED8');tx(s,c[1],x,y+80,336,90,19,G);});
    picture(s,'img-03.jpg',838,255,373,280,ko?'동서대학교 D-CAS 강의 활동 사진':'Dongseo University D-CAS lecture photo');
    tx(s,ko?'동서대학교 D-CAS 강의':'Dongseo University D-CAS lecture',839,554,371,50,15,TEAL,true);
    tx(s,ko?'기존 회사 제안서의 실제 활동 사진':'Actual activity photo from company materials',839,607,371,42,11,G);
    tx(s,ko?'K-PASS: 어린 학습자용 검사':'K-PASS: assessment for younger learners',68,642,730,36,15,TEAL);
   } else if(r.kind==='journey'){
    a.forEach((c,j)=>{const x=65+j*235;rect(s,x,277,210,76,['#D7F0E9','#FFF0CE','#EEE4FF','#EEE4FF','#DFE8F7'][j]);tx(s,c[0],x+12,295,188,50,ko?21:17,[TEAL,AMBER,PURPLE,PURPLE,N][j],true);if(j<4)arrow(s,x+215,307,18);tx(s,c[1],x+4,393,205,152,19,G);});
    tx(s,ko?'수업·진로 워크숍·캠프·프로젝트·인턴십에 맞춰 활동을 선택합니다':'Select an activity for a class, career workshop, camp, project or internship',68,594,1140,70,22,B,true);
   } else if(r.kind==='strengths'){

    a.forEach((c,j)=>item(s,c,68+j*405,261,350,300,j+1));
    tx(s,ko?'이 기반 위에서 학생 경험의 활용 가치를 함께 넓히고 싶습니다.':'We would like to explore how student records could extend the value of this foundation.',68,604,1140,50,18,B,true);
   } else if(r.kind==='question'){
    a.slice(0,3).forEach((c,j)=>{rect(s,68,251+j*106,425,79,P);tx(s,c[0],89,269+j*106,380,48,22,N,true);});
    arrow(s,535,385,90);rect(s,679,252,520,306,N);
    tx(s,'?',714,276,90,80,46,O,true);tx(s,a[3][0],714,376,442,140,28,'#FFFFFF',true);
    tx(s,ko?'추가 유용성과 중복은 GECC의 현재 흐름에서 확인합니다.':'GECC’s current workflow is the reference for usefulness and duplication.',68,600,1140,52,18,B);
   } else if(r.kind==='map'){
    const widths=[254,280,294,324],heads=ko?['확인한 UM 강점','탐색할 기회','제안 NUVIA 활동','학생·상담 산출물']:['UM strength','Opportunity to explore','Proposed NUVIA activity','Student / adviser output'];
    let xx=64;heads.forEach((t,j)=>{rect(s,xx,242,widths[j],58,N);tx(s,t,xx+13,256,widths[j]-26,45,15,'#FFFFFF',true);xx+=widths[j];});
    a.forEach((c,j)=>{const lines=c[1].split('\n');const row=[c[0],...lines];let x=64;row.forEach((t,k)=>{rect(s,x,300+j*108,widths[k],108,j%2?'#FFFFFF':P);tx(s,t,x+13,319+j*108,widths[k]-26,82,16,N,k===0);x+=widths[k];});});
   } else if(r.kind==='advising'){
    picture(s,'social-career-en-04.png',65,239,260,370,ko?'기존 홍보용 나의 공간 가상 이미지':'Existing promotional My Space fictional image',{left:0,top:0.32,right:0,bottom:0.08});
    tx(s,'AI-assisted image',65,627,260,28,11,G);
    screen(s,img+'walkthrough-adult-lab-en.png',358,285,331,220,ko?'기존 기업 탐색 화면 예시':'Existing employer-search preview');
    a.forEach((c,j)=>item(s,c,752,246+j*201,460,178));
   } else if(r.kind==='event'){
    screen(s,img+'walkthrough-adult-planner-en.png',65,245,572,322,ko?'기존 영어 플래너 프리뷰. 행사 활동안과 구분합니다.':'Existing English planner preview, separate from the proposed event activity.');
    a.forEach((c,j)=>{tx(s,String(j+1),699,243+j*122,45,53,25,O,true);tx(s,c[0],756,243+j*122,453,46,21,N,true);tx(s,c[1],756,290+j*122,453,70,18,G);});
   } else if(r.kind==='internship'){
    picture(s,'social-career-en-02.png',66,236,525,345,ko?'기존 홍보용 가상 사용 장면':'Existing promotional fictional-use illustration',{left:0,top:0.47,right:0,bottom:0.105});
    tx(s,ko?'활용 장면 예시  /  AI-assisted image':'Illustrative use scene  /  AI-assisted image',68,597,525,45,12,G);
    a.forEach((c,j)=>{tx(s,String(j+1).padStart(2,'0'),646,241+j*120,48,50,25,PURPLE,true);tx(s,c[0],714,241+j*120,490,43,21,PURPLE,true);tx(s,c[1],714,287+j*120,490,68,17,G);});
    tx(s,ko?'학생 산출물: 한 과업의 기록과 CV 검토용 근거 문장':'Student output: one task record and evidence for CV review',68,636,1130,36,18,PURPLE,true);
   } else if(r.kind==='modules'){
    screen(s,root+'/assets/university-overview-en.jpg',65,237,622,350,ko?'기존 대학 영상 프레임. 적용 모듈·언어 범위는 협의합니다.':'Existing university video frame. Modules and language scope to agree.');
    a.forEach((c,j)=>{tx(s,c[0],746,242+j*112,463,42,23,N,true);tx(s,c[1],746,287+j*112,463,70,17,G);});
    tx(s,ko?'확장 구성: 자기소개서, MY NUVIA, HISTORY    어린 학습자: K-PASS, KIDS':'Additional modules: personal statement, MY NUVIA, HISTORY    Younger learners: K-PASS, KIDS',65,636,1150,35,11,G);
   } else if(r.kind==='assessment'){
    screen(s,img+'walkthrough-adult-report-en.png',65,240,755,380,ko?'기존 D-CAS 합성 샘플. 실제 학생 결과가 아닙니다.':'Existing synthetic D-CAS sample. Not a student result.');
    item(s,a[0],867,284,345,290);
   } else if(r.kind==='planner'){
    picture(s,'social-career-en-03.png',65,235,344,390,ko?'기존 인스타그램 프로그램 활용 가상 이미지':'Existing Instagram fictional programme-use image',{left:0,top:0.35,right:0,bottom:0.08});
    tx(s,'AI-assisted image',65,639,344,27,11,G);
    const cap=ko?'공개 데모 화면 캡처, 빈 예시 기록':'Public demo screenshot, empty sample records';
    const f='public-records-en.jpg';
    const cr={left:0,top:0.2,right:0,bottom:0.5};
    picture(s,f,439,235,476,365,cap,cr);tx(s,cap,439,616,476,50,11,G);
    tx(s,a[0][0],948,252,266,80,21,PURPLE,true);rect(s,948,342,266,2,'#D7C6F2');tx(s,a[0][1],948,369,266,220,18,G);
   } else if(r.kind==='comparison'){
    tx(s,ko?'가상 예시':'Fictional example',66,223,1100,35,14,O,true);
    a.slice(0,2).forEach((c,j)=>{const x=66+j*595;rect(s,x,274,550,268,P);tx(s,c[0],x+23,295,506,50,24,N,true);tx(s,c[1],x+23,367,505,160,19,N);});
    tx(s,a[2][0]+': '+a[2][1],68,592,1138,72,21,B,true);
   } else if(r.kind==='statement'){
    tx(s,ko?'가상 예시':'Fictional example',65,223,1100,35,14,O,true);
    rect(s,65,279,493,326,P);rect(s,695,279,518,326,N);arrow(s,594,426,62);
    tx(s,a[0][0],91,305,440,60,22,N,true);tx(s,a[0][1],91,385,438,200,19,N);
    tx(s,a[1][0],721,305,465,60,22,'#FFFFFF',true);tx(s,a[1][1],721,385,465,200,21,'#FFFFFF');
   } else if(r.kind==='pilot'){
    const loop=ko?['학생 기록','상담 검토','다음 행동','다시 기록']:['Student record','Adviser review','Next action','Record again'];
    loop.forEach((t,j)=>{rect(s,66+j*298,244,249,74,P);tx(s,t,79+j*298,264,225,50,19,N,true);if(j<3)arrow(s,325+j*298,273,32);});
    a.forEach((c,j)=>item(s,c,68+j*405,386,348,235,j+1));
   } else if(r.kind==='close'){
    a.forEach((c,j)=>{const x=68+(j%2)*615,y=248+Math.floor(j/2)*185;tx(s,String(j+1).padStart(2,'0'),x,y,70,53,29,O,true);tx(s,c[0],x+83,y,470,70,23,N,true);tx(s,c[1],x+83,y+78,470,82,18,G);});
   }
   tx(s,'FEELGOOD / NUVIA',65,689,300,22,9,B,true);tx(s,String(i+1).padStart(2,'0'),1171,689,42,22,9,G);
   const source=['heritage','gallery','assessmentIntro'].includes(r.kind)?(ko?'출처: FeelGood 기존 링크 제안서, 2026.12.3 확인':'Source: FeelGood company proposal, accessed 3 Dec 2026'):r.sources.length?(ko?'출처: UM·GECC 공식 자료, 2026.12.2 확인':'Sources: UM and GECC public pages, accessed 2 Dec 2026'):(ko?'FeelGood 프로그램 자료 및 제안 활동안':'FeelGood programme materials and proposed activities');
   tx(s,source,354,689,790,22,8,G);
  }
  s.speakerNotes.text=makeSpeakerNotesParagraphs({cues:[],sources:r.sources.length?r.sources:['FeelGood university programme materials, December 2026. Previews and fictional activities are labelled on the slides.']});
 }
 return {language:lang,updated:[input.start,input.end],slideCount:presentation.slides.items.length};
}
