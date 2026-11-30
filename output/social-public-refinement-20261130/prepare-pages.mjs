import fs from 'node:fs';
import path from 'node:path';
const root=path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/,'$1'));
const file=path.join(root,'FINAL_COPY.json');
const plan=JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
for(const blog of plan.blogs){
 if(blog.id==='my-path')blog.imagePlan.photo='parent-journal';
 if(blog.id==='early-talent-ai')blog.imagePlan.example='아이: 종이를 바꿔 다시 붙였어요\n\n관찰: 방법을 바꿔 다시 시도함\n다음: 더 큰 종이집 만들기\n(별도의 창작 관찰 예시)';
 if(blog.id==='international-strengths-en')blog.imagePlan.headline='From a scene to a story';
 for(const block of blog.blocks){if(block.text)block.text=block.text.replace('학생이 성실·소통 같은 단어로 답하면, 추상어가 나오면 장면으로 되묻습니다.','학생은 성실·소통 같은 단어로 답할 수 있습니다. 추상어가 나오면 장면으로 되묻습니다.');}
}
fs.writeFileSync(file,JSON.stringify(plan,null,2)+'\n');
const escape=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const audit=[];
for(const blog of plan.blogs){
 const inline=text=>{
  let value=escape(text).replaceAll('\n','<br>');
  for(const em of blog.emphasis){const needle=escape(em.exactText);if(value.includes(needle))value=value.replaceAll(needle,`<strong style="color:${em.color}">${needle}</strong>`);}
  return value;
 };
 let imageNumber=0;
 const html=blog.blocks.map(block=>{
  if(block.type==='image'){const role=imageNumber++===0?'cover':'body';return `<p><img src="assets/${blog.id}/${role}.png" width="886" alt="${role==='cover'?'주제 안내':'창작 활용 예시'} — AI활용 이미지"></p>`;}
  if(block.type==='heading')return `<h2 style="font-size:24px;line-height:1.6;color:#233F58;margin:34px 0 14px"><strong>${inline(block.text)}</strong></h2>`;
  if(block.type==='quote')return `<blockquote style="border-left:5px solid #497665;margin:22px 0;padding:14px 20px;background:#f1f6f3;font-size:18px;line-height:1.9">${inline(block.text)}</blockquote>`;
  if(block.type==='list')return `<p style="font-size:19px;line-height:1.8"><strong>${inline(block.text)}</strong></p>`+(block.items||[]).map(s=>`<p style="font-size:18px;line-height:1.9;margin:10px 0 12px">• ${inline(s)}</p>`).join('');
  if(block.type==='link')return `<p style="font-size:17px;line-height:1.8">${inline(block.text)}<br><a href="${escape(block.href)}">${escape(block.href)}</a></p>`;
  return `<p style="font-size:18px;line-height:1.9;margin:16px 0 22px;color:#242D36">${inline(block.text)}</p>`;
 }).join('\n');
 const bodyText=blog.blocks.filter(b=>b.type!=='image').map(b=>[b.text,...b.items||[]].join('\n')).join('\n\n');
 const emphasis=blog.emphasis.map(e=>({text:e.exactText,found:bodyText.includes(e.exactText),color:e.color}));
 if(emphasis.some(e=>!e.found))throw Error('Missing emphasis in '+blog.id);
 fs.writeFileSync(path.join(root,blog.id+'.html'),`<!doctype html><html lang="${blog.id.endsWith('-en')?'en':'ko'}"><meta charset="utf-8"><title>${escape(blog.title)}</title><body style="font-family:Arial,'Malgun Gothic',sans-serif;max-width:886px;margin:30px auto;background:white"><h1>${escape(blog.title)}</h1><main>${html}</main></body></html>`);
 audit.push({id:blog.id,title:blog.title,blocks:blog.blocks.length,charsNoWhitespace:bodyText.replace(/\s/g,'').length,emphasis,images:imageNumber});
}
fs.writeFileSync(path.join(root,'EDITORIAL_AUDIT.json'),JSON.stringify(audit,null,2)+'\n');
console.log(JSON.stringify(audit.map(a=>({id:a.id,chars:a.charsNoWhitespace,emphasis:a.emphasis.length,images:a.images}))));
