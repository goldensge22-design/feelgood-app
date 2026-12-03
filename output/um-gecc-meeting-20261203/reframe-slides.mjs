import fs from 'node:fs/promises';
import {makeSpeakerNotesParagraphs} from 'file:///C:/Users/golde/.codex/plugins/cache/openai-primary-runtime/presentations/26.1130.10127/skills/presentations/container_tools/artifact_tool_utils.mjs';
const root='C:/Users/golde/GitHub/feelgood-app/output/um-gecc-meeting-20261203';
const img=root+'/assets/';
 const assetBytes=new Map(await Promise.all((await fs.readdir(img)).filter(n=>/\.(png|jpg)$/i.test(n)).map(async n=>[img+n,new Uint8Array(await fs.readFile(img+n))])));
export async function revise({presentation,input}) {
 const data=JSON.parse(await fs.readFile(root+'/reframe-story.json','utf8'));
 const lang=input.lang, ko=lang==='ko', font=ko?'Malgun Gothic':'Arial';
 const N='#14263F',B='#315C88',O='#EC8748',G='#536273',P='#EEF3F8',T='#D7E3ED';
 const tx=(s,t,x,y,w,h,size=19,color=N,bold=false)=>{
  const a=s.shapes.add({geometry:'textbox',name:t.slice(0,50),position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});
  a.text=t;a.text.style={fontFamily:font,fontSize:`${size}pt`,color,bold};a.text.insets=0;return a;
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
  const r=data[i],v=r[lang],a=r.cards.map(c=>c[lang]);
  const s=presentation.slides.getItem(i);
  for(const x of [...s.shapes.items])x.delete();for(const x of [...s.images.items])x.delete();
  s.background.fill='#FFFFFF';
  if(i===0){
   s.background.fill=N;rect(s,738,0,542,720,P);
   tx(s,'FeelGood / NUVIA',62,63,600,40,19,'#FFFFFF',true);
   tx(s,v.title,62,183,675,235,ko?38:36,'#FFFFFF',true);
   tx(s,v.subtitle,64,463,610,100,20,'#CCD9E6');
   tx(s,'3 December 2026',64,643,610,32,14,'#CCD9E6');
   // A native paper motif depicts the student's own evidence.
   rect(s,826,155,336,392,'#D5E0EB');rect(s,809,137,336,392,'#FFFFFF');
   tx(s,ko?'나의 커리어 기록':'My career evidence',839,174,274,80,26,N,true);
   a.forEach((c,j)=>{rect(s,841,289+j*68,12,12,O);tx(s,c[0],867,279+j*68,248,46,20,N);rect(s,867,321+j*68,225,2,T);});
   tx(s,ko?'함께 논의할 활동안':'An activity to explore together',809,582,350,56,17,B);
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
    a.forEach((c,j)=>{const x=68+(j%2)*600,y=245+Math.floor(j/2)*192;tx(s,c[0],x,y,530,52,25,N,true);rect(s,x,y+61,526,2,T);tx(s,c[1],x,y+82,520,97,21,G);});
    tx(s,ko?'K-PASS: 어린 학습자용 검사':'K-PASS: the assessment for younger learners',68,642,1130,36,15,B);
   } else if(r.kind==='journey'){
    a.forEach((c,j)=>{const x=65+j*235;rect(s,x,277,210,76,j===0?N:P);tx(s,c[0],x+12,295,188,50,ko?21:17,j===0?'#FFFFFF':N,true);if(j<4)arrow(s,x+215,307,18);tx(s,c[1],x+4,393,205,152,19,G);});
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
    screen(s,img+(ko?'walkthrough-adult-lab.png':'walkthrough-adult-lab-en.png'),66,245,622,350,ko?'기존 기업 탐색 화면 예시. 아래 활동안과 구분합니다.':'Existing employer-search preview, separate from the proposed activity.');
    a.forEach((c,j)=>item(s,c,752,246+j*201,460,178));
   } else if(r.kind==='event'){
    screen(s,img+'walkthrough-adult-planner-en.png',65,245,572,322,ko?'기존 영어 플래너 프리뷰. 행사 활동안과 구분합니다.':'Existing English planner preview, separate from the proposed event activity.');
    a.forEach((c,j)=>{tx(s,String(j+1),699,243+j*122,45,53,25,O,true);tx(s,c[0],756,243+j*122,453,46,21,N,true);tx(s,c[1],756,290+j*122,453,70,18,G);});
   } else if(r.kind==='internship'){
    a.forEach((c,j)=>item(s,c,68+j*405,250,344,279,j+1));
    tx(s,ko?'학생 산출물: 한 과업의 기록과 CV 검토용 근거 문장':'Student output: one task record and a factual statement for CV review',68,594,1130,60,22,B,true);
   } else if(r.kind==='modules'){
    screen(s,root+`/assets/university-overview-${lang}.jpg`,65,237,622,350,ko?'기존 대학 영상 프레임. 적용 모듈·언어 범위는 협의합니다.':'Existing university video frame. Modules and language scope to agree.');
    a.forEach((c,j)=>{tx(s,c[0],746,242+j*112,463,42,23,N,true);tx(s,c[1],746,287+j*112,463,70,17,G);});
    tx(s,ko?'확장 구성: 자기소개서, MY NUVIA, HISTORY    어린 학습자: K-PASS, KIDS':'Additional modules: personal statement, MY NUVIA, HISTORY    Younger learners: K-PASS, KIDS',65,636,1150,35,11,G);
   } else if(r.kind==='assessment'){
    screen(s,img+`walkthrough-adult-report-${lang}.png`,65,240,755,380,ko?'기존 D-CAS 합성 샘플. 실제 학생 결과가 아닙니다.':'Existing synthetic D-CAS sample. Not a student result.');
    item(s,a[0],867,284,345,290);
   } else if(r.kind==='planner'){
    screen(s,img+'walkthrough-adult-planner-en.png',65,245,696,370,ko?'기존 영어 화면 예시. 실제 적용 흐름은 시범 전에 확인합니다.':'Existing English preview. Delivery workflow to be confirmed before a pilot.');
    item(s,a[0],810,274,397,300);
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
