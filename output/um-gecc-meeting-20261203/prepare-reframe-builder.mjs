import fs from 'node:fs/promises';
const root='C:/Users/golde/GitHub/feelgood-app/output/um-gecc-meeting-20261203';
let s=await fs.readFile(root+'/revise-visual-slides.mjs','utf8');
s=s.replace("from 'C:/Users/","from 'file:///C:/Users/").replace("root+'/visual-story.json'","root+'/reframe-story.json'");
s=s.replace("const img=root+'/assets/';","const img=root+'/assets/';\n const assetBytes=new Map(await Promise.all((await fs.readdir(img)).filter(n=>/\\.(png|jpg)$/i.test(n)).map(async n=>[img+n,new Uint8Array(await fs.readFile(img+n))])));");
s=s.replace("s.images.add({path,position:","s.images.add({blob:assetBytes.get(path),contentType:path.endsWith('.png')?'image/png':'image/jpeg',position:");
s=s.replace("tx(s,v.title,64,42,1152,103,ko?31:29,N,true);","tx(s,v.title,64,42,1152,88,ko?30:28,N,true).name='Title';");
s=s.replace("tx(s,v.subtitle,65,151,1150,59,17,G);","tx(s,v.subtitle,65,145,1150,65,17,G).name='Subtitle';");
s=s.replace("if(r.kind==='strengths'){",`if(r.kind==='heritage'){
    tx(s,'40',68,230,380,170,100,O,true);
    tx(s,ko?'년의 운영·연구 경험':'years of institute experience',76,405,460,65,ko?26:22,N,true);
    tx(s,a[0][1],77,496,400,110,21,G);
    a.slice(1).forEach((c,j)=>item(s,c,620,252+j*204,580,186));
   } else if(r.kind==='gallery'){
    const photo=(name,x,y,w,h,alt)=>s.images.add({blob:assetBytes.get(img+name),contentType:name.endsWith('.png')?'image/png':'image/jpeg',position:{left:x,top:y,width:w,height:h},fit:'contain',alt});
    photo('hanseo-career-camp-blurred.png',65,233,548,345,a[0][0]);
    tx(s,a[0][0],68,590,545,62,ko?20:17,N,true);tx(s,a[0][1].replace('\\n','  '),68,654,545,27,ko?12:10.5,G);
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
`);
s=s.replace("screen(s,root+`/assets/university-keywords-${lang}.jpg`,65,245,572,322,ko?'기존 대학 소개 영상의 기업 조사 프리뷰 프레임':'Existing university video frame: employer-research preview');","screen(s,img+'walkthrough-adult-planner-en.png',65,245,572,322,ko?'기존 영어 플래너 프리뷰. 행사 활동안과 구분합니다.':'Existing English planner preview, separate from the proposed event activity.');");
s=s.replace("const source=r.sources.length?(ko?'출처: UM·GECC 공식 자료, 2026.12.2 확인':'Sources: UM and GECC public pages, accessed 2 Dec 2026'):(ko?'FeelGood 프로그램 자료 및 제안 활동안':'FeelGood programme materials and proposed activities');","const source=['heritage','gallery','assessmentIntro'].includes(r.kind)?(ko?'출처: FeelGood 기존 링크 제안서, 2026.12.3 확인':'Source: FeelGood company proposal, accessed 3 Dec 2026'):r.sources.length?(ko?'출처: UM·GECC 공식 자료, 2026.12.2 확인':'Sources: UM and GECC public pages, accessed 2 Dec 2026'):(ko?'FeelGood 프로그램 자료 및 제안 활동안':'FeelGood programme materials and proposed activities');");
// The displayed cards retain the original synthetic report and preview boundaries.
s=s.replace("Developed by 한국심리표준화연구소","Specialist assessment research");
await fs.writeFile(root+'/reframe-slides.mjs',s);
let runner=await fs.readFile(root+'/recover-pptx.mjs','utf8');
const begin=runner.indexOf("const builder=");const end=runner.indexOf("for(const lang",begin);
runner=runner.slice(0,begin)+"const {revise}=await import(pathToFileURL(path.join(root,'reframe-slides.mjs')).href);\n"+runner.slice(end);
runner=runner.replace("'.pptx-recovery'","'.reframe-build'").replace('i<14','i<17').replace('end:14','end:17').replace('explicitTotalSlideCount:14','explicitTotalSlideCount:17').replace("_candidate.pptx","_reframe_candidate.pptx").replace('_Final.pptx','_Meeting_Updated.pptx');
await fs.writeFile(root+'/build-reframe-pptx.mjs',runner);
console.log('Prepared local reframe builder and finalizer.');
