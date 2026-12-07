// Usage: node scripts/check-proposal-video-language.cjs [base URL]
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const {createRequire} = require('node:module');
const runtime = process.env.PROPOSAL_QA_NODE_MODULES;
const {chromium} = runtime ? createRequire(path.join(runtime, '_qa.cjs'))('playwright') : require('playwright');
const root = path.resolve(__dirname, '..');
const output = process.env.PROPOSAL_QA_OUTPUT || path.join(root, 'docs/proposal-video-qa-20261207.json');
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg'};
const server = http.createServer((req,res)=>{
 const file = path.resolve(root, '.' + decodeURIComponent(new URL(req.url,'http://local').pathname));
 if (!file.startsWith(root + path.sep)) {res.writeHead(403).end();return;}
 if (!fs.existsSync(file)||!fs.statSync(file).isFile()) {res.writeHead(404).end();return;}
 res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');
 fs.createReadStream(file).pipe(res);
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base = process.argv[2] || `http://127.0.0.1:${server.address().port}/`;
 const browser = await chromium.launch({headless:true,channel:'chrome'});
 const results=[];const errors=[];
 try {
  const context = await browser.newContext();
  // Matrix tests inspect actual DOM and media selection without re-downloading each large film.
  await context.route('**/*',route=> /\.mp4(?:\?|$)|youtube|google-analytics|fonts\.google/.test(route.request().url()) ? route.abort() : route.continue());
  const page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  for(const width of [1440,768,360]) for(const audience of ['', 'university']) {
   await page.setViewportSize({width,height:900});
   await page.goto(base+'proposal-v2%20%281%29.html?lang=ko&keep=qa'+(audience?'&audience='+audience:'')+'#school',{waitUntil:'domcontentloaded'});
   const locales=await page.locator('#langSelect option').evaluateAll(xs=>xs.map(x=>x.value));
   assert.equal(locales.length,15);
   for(const lang of locales) {
    await page.selectOption('#langSelect',lang);
    for(const section of ['home','test','school','biz']) {
     await page.evaluate(id=>show(id,{instant:true}),section);
     const state=await page.evaluate(()=>({lang:document.documentElement.lang,dir:document.documentElement.dir,url:location.href,srcs:[...document.querySelectorAll('video[src]')].map(v=>v.getAttribute('src')),englishLink:!![...document.querySelectorAll('#dcasResultGuides a')].find(a=>/admin-en\.mp4/.test(a.href)),selected:document.querySelector('#langSelect').value}));
     assert.equal(state.lang,lang);assert.equal(state.selected,lang);
     assert.equal(state.dir,lang==='ar'?'rtl':'ltr');
     assert.equal(new URL(state.url).searchParams.get('keep'),'qa');
     for(const src of state.srcs) assert.match(src, lang==='ko'?/(?:-ko(?:-|\.)|_KO_)/:/(?:-en(?:-|\.)|_EN_)/,`${lang} ${section}: ${src}`);
     if(lang==='ko') assert.equal(state.englishLink,false);
    }
    const selector=await page.locator('#langSelect').boundingBox();
    assert.ok(selector && selector.x>=0 && selector.x+selector.width<=width+1);
    results.push({width,audience:audience||'general',lang,status:'PASS'});
   }
   await page.selectOption('#langSelect','ko');
   await page.evaluate(()=>{show('school',{instant:true});setLang('en');setLang('ko');setLang('ar');setLang('ko');});
   await page.reload({waitUntil:'domcontentloaded'});
   assert.ok(await page.locator('#sec-school').evaluate(el=>el.classList.contains('active')));
   assert.equal(await page.locator('html').getAttribute('lang'),'ko');
   await page.locator('#dcasResultGuides').scrollIntoViewIfNeeded();
   await page.screenshot({path:path.join(path.dirname(output),`proposal-video-ko-${width}-${audience||'general'}.png`)});
  }
  assert.deepEqual(errors,[]);
  fs.writeFileSync(output,JSON.stringify({base,testedAt:new Date().toISOString(),scope:'15 locales × 2 audiences × 3 viewports; four sections per combination; URL, rapid switch and refresh; media selection only',results,errors},null,2));
  console.log(`PASS: ${results.length} combinations, 360 section checks; URL/refresh/rapid switching preserved.`);
 } finally {await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;server.close();});
