const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert/strict'),cp=require('child_process');
const {createRequire}=require('module');
const {chromium}=createRequire(path.join(process.env.PROPOSAL_QA_NODE_MODULES,'_qa.cjs'))('playwright');
const root=path.resolve(__dirname,'..'),out=process.env.PROPOSAL_QA_OUTPUT_DIR;
if(!out)throw Error('Set PROPOSAL_QA_OUTPUT_DIR to an isolated evidence directory');
const baseHtml=cp.execFileSync('git',['show','4601d65a:proposal-v2 (1).html'],{cwd:root,encoding:'utf8'});
const html=fs.readFileSync(path.join(root,'proposal-v2 (1).html'),'utf8');
assert.equal((html.match(/<a\b[^>]*data-enterprise-planner-demo/g)||[]).length,0);
assert.equal((html.match(/<img\b[^>]*src="[^"]*qr-[^"]*planner/g)||[]).length,0);
for(const marker of ['data-program-locale','data-enterprise-result-demo','data-enterprise-dashboard-example','data-ai-personal-statement-demo']){
 const re=new RegExp('<a\\b[^>]*'+marker,'g');assert.equal((html.match(re)||[]).length,(baseHtml.match(re)||[]).length,marker);
}
const server=http.createServer((req,res)=>{const p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://local').pathname));if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||!fs.statSync(p).isFile()){res.writeHead(404).end();return;}res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'})[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(res);});
(async()=>{fs.mkdirSync(out,{recursive:true});await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=process.argv[2]||`http://127.0.0.1:${server.address().port}/`;const browser=await chromium.launch({headless:true,channel:'chrome'});const errors=[],results=[];
try{const context=await browser.newContext();await context.route('**/*',r=>/\.mp4(?:\?|$)|youtube|google-analytics|fonts\.google/.test(r.request().url())?r.abort():r.continue());const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 for(const width of [1440,768,360])for(const audience of ['','university']){
  await page.setViewportSize({width,height:900});await page.goto(base+'proposal-v2%20%281%29.html?lang=ko&keep=planner%20qa'+(audience?'&audience=university':'')+'#school',{waitUntil:'domcontentloaded'});
  assert.equal(await page.locator('#sec-school').evaluate(x=>x.classList.contains('active')),true);
  assert.equal(await page.locator('#heroPromoVideo').evaluate(v=>v.paused),true);
  const langs=await page.locator('#langSelect option').evaluateAll(xs=>xs.map(x=>x.value));assert.equal(langs.length,15);
  for(const lang of langs){await page.selectOption('#langSelect',lang);
   const languageBox=await page.locator('#langSelect').boundingBox();
   assert.ok(languageBox&&languageBox.height>=44&&languageBox.width>=44&&languageBox.x>=0&&languageBox.x+languageBox.width<=width+1,lang+' language selector touch area '+width);
   for(const section of ['home','school','brainmap','biz']){await page.evaluate(s=>show(s,{instant:true}),section);const state=await page.evaluate(()=>{
    const visible=x=>!!x.getClientRects().length;
    const qa=runI18nQA(document.documentElement.lang);
    return {lang:document.documentElement.lang,dir:document.documentElement.dir,url:location.href,trial:document.querySelectorAll('a[data-enterprise-planner-demo],img[src*="qr-"][src*="planner"]').length,overflow:[...document.querySelectorAll('.pl20-story *')].filter(x=>visible(x)&&x.scrollWidth>x.clientWidth+2&&x.clientWidth>0).map(x=>x.tagName+'.'+x.className),missing:qa.missingByLanguage[document.documentElement.lang],mismatch:qa.renderMismatch.filter(x=>/^pl(?:20|26)_/.test(String(x.key||''))),videos:[...document.querySelectorAll('video[src]')].map(v=>v.getAttribute('src')),studentScreens:[...document.querySelectorAll('.pl26-screen-grid img')].filter(visible).map(x=>({loaded:x.complete&&x.naturalWidth>0,alt:x.alt})),guardian:document.querySelectorAll('.pl26-guardian').length,bodyOverflow:document.documentElement.scrollWidth>innerWidth+2};});
    assert.equal(state.lang,lang);assert.equal(state.dir,lang==='ar'?'rtl':'ltr');assert.equal(state.trial,0);assert.equal(new URL(state.url).searchParams.get('keep'),'planner qa');assert.equal(new URL(state.url).searchParams.get('audience'),audience||null);assert.deepEqual(state.missing,[]);assert.deepEqual(state.mismatch,[]);assert.deepEqual(state.overflow,[],lang+' '+width+' '+section);assert.equal(state.bodyOverflow,false,lang+' body '+width+' '+section);assert.equal(state.guardian,2);assert.equal(state.studentScreens.length,lang==='ko'&&['school','brainmap'].includes(section)?5:0,lang+' capture locale '+section);for(const x of state.studentScreens)assert.ok(x.alt.length>0);
    for(const src of state.videos)assert.match(src,lang==='ko'?/(?:-ko(?:-|\.)|_KO_)/:/(?:-en(?:-|\.)|_EN_)/);
    if(section==='biz'){
     const geometry=await page.locator('.ep-try-grid').evaluate(g=>({columns:getComputedStyle(g).gridTemplateColumns.trim().split(/\s+/).length,cards:[...g.children].map(c=>({width:c.getBoundingClientRect().width,top:c.getBoundingClientRect().top,start:getComputedStyle(c).gridColumnStart,end:getComputedStyle(c).gridColumnEnd}))}));
     assert.equal(geometry.columns,width<=760?1:2,lang+' enterprise columns '+width);
     assert.equal(geometry.cards.length,2);assert.ok(Math.abs(geometry.cards[0].width-geometry.cards[1].width)<2,lang+' unequal enterprise cards '+width);
     if(width>760)assert.ok(Math.abs(geometry.cards[0].top-geometry.cards[1].top)<2,lang+' misaligned enterprise cards '+width);
     for(const card of geometry.cards){assert.equal(card.start,'auto');assert.equal(card.end,'auto');}
    }
   }
   await page.reload({waitUntil:'domcontentloaded'});assert.equal(await page.locator('#sec-biz').evaluate(x=>x.classList.contains('active')),true);assert.equal(await page.locator('#langSelect').inputValue(),lang);
   results.push({width,audience:audience||'general',lang,sections:4,reload:true});
  }
 }
 await page.goto(base+'proposal-v2%20%281%29.html?lang=ko#training',{waitUntil:'domcontentloaded'});await page.locator('[data-planner-story="planner"]').scrollIntoViewIfNeeded();await page.waitForFunction(()=>[...document.querySelectorAll('[data-planner-story="planner"] img')].filter(x=>x.getClientRects().length).every(x=>x.complete&&x.naturalWidth>0));await page.locator('[data-planner-story="planner"]').screenshot({path:path.join(out,'planner-ko-360.png')});
 await page.setViewportSize({width:1440,height:1000});await page.selectOption('#langSelect','en');await page.locator('[data-planner-story="planner"]').screenshot({path:path.join(out,'planner-en-1440.png')});
 assert.deepEqual(errors,[]);fs.writeFileSync(path.join(out,'BROWSER_QA.json'),JSON.stringify({checkedAt:new Date().toISOString(),results,pageErrors:errors,trialAnchors:0,plannerQR:0,unrelatedDemoCountsPreserved:true,limits:'Chromium local/production source and layout checks; synthetic static proposal only. No product account/DB tests or native translation certification.'},null,2));console.log('PASS: '+results.length+' combinations; 360 sections; planner trials/QR absent; layout/i18n/query/refresh/video selection preserved.');
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
