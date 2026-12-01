import fs from 'node:fs/promises';
import {makeSpeakerNotesParagraphs} from 'C:/Users/golde/.codex/plugins/cache/openai-primary-runtime/presentations/26.1130.10127/skills/presentations/container_tools/artifact_tool_utils.mjs';
const root='C:/Users/golde/GitHub/feelgood-app/output/um-gecc-meeting-20261203';
export async function batch({presentation,input}) {
 const data=JSON.parse(await fs.readFile(root+'/content.json','utf8'));
 const lang=input.lang, font=lang==='ko'?'Malgun Gothic':'Arial';
 const navy='#14263F', blue='#315C88', orange='#F08A43', grey='#536273';
 function box(s,name,text,x,y,w,h,size=20,color=navy,bold=false){
  const v=s.shapes.add({geometry:'textbox',name,position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});
  v.text=text;v.text.style={fontFamily:font,fontSize:`${size}pt`,color,bold};return v;
 }
 function shape(s,x,y,w,h,color){return s.shapes.add({geometry:'rect',position:{left:x,top:y,width:w,height:h},fill:color,line:{fill:'none',width:0}});}
 for(let i=input.start;i<input.end;i++){
  const r=data.slides[i],v={...r[lang],...(lang==='ko'?r.koExtra:{})};
  const s=presentation.slides.add({width:1280,height:720});s.background.fill='#FFFFFF';
  box(s,'Title',v.title,64,47,1152,64,32,navy,true);
  box(s,'Subtitle',v.subtitle,66,119,1145,62,18,grey);
  if(v.rows){
   const cols=v.headers.length, widths=cols===3?[240,500,412]:[335,817];
   let x=64;v.headers.forEach((t,j)=>{shape(s,x,215,widths[j],54,navy);box(s,'Panel heading',t,x+15,224,widths[j]-30,40,18,'#FFFFFF',true);x+=widths[j];});
   const h=v.rows.length===4?78:102;
   v.rows.forEach((row,k)=>{let xx=64;row.forEach((t,j)=>{shape(s,xx,269+k*h,widths[j],h,k%2?'#FFFFFF':'#EEF3F8');box(s,'Table cell',t,xx+15,281+k*h,widths[j]-30,h-12,18,navy,j===0);xx+=widths[j];});});
  }else{
   [0,1].forEach(side=>{const x=side===0?66:686,w=side===0?534:526;const title=side===0?v.leftTitle:v.rightTitle,items=side===0?v.left:v.right;
    box(s,'Panel heading',title,x,220,w,55,22,blue,true);shape(s,x,280,w,2,'#CDD9E5');
    const gap=items.length===4?76:97;
    items.forEach((t,j)=>{shape(s,x,310+j*gap+8,7,7,orange);box(s,'Body',t,x+23,307+j*gap,w-23,gap-7,20,navy);});
   });
  }
  box(s,'Footer','FEELGOOD / NUVIA',65,668,300,26,10,blue,true);
  box(s,'Page number',String(i+2),1165,668,50,26,10,grey);
  const publicSources=r.sources.filter(x=>x.startsWith('http')&&!x.includes('github.io'));
  if(publicSources.length)box(s,'Source',lang==='ko'?'출처: GECC·MyNext 공식 안내, 2026-12-02 확인':'Source: GECC and MyNext public pages, checked 2 Dec 2026',360,669,780,25,9,grey);
  s.speakerNotes.text=makeSpeakerNotesParagraphs({cues:[r.cueKo,r.cueEn],sources:r.sources});
 }
 const cover=presentation.slides.getItem(0);
 cover.speakerNotes.text=makeSpeakerNotesParagraphs({cues:['Thank you for meeting with us. We would like to show how a student could connect self-understanding with a concrete career exploration activity, then hear where this could be useful alongside GECC’s current work.','오늘은 GECC의 실제 필요를 듣고 작은 활동 하나의 적용 가능성을 함께 검토합니다.'],sources:['Existing UM GECC meeting preparation, 27 November 2026', 'Source and verification record: output/um-gecc-meeting-20261203/STATUS.md']});
 return {slides:presentation.slides.items.length,range:[input.start,input.end],language:lang};
}
