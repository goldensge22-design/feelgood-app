const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createRequire}=require('node:module');
const {chromium}=createRequire(path.join(process.env.PROPOSAL_QA_NODE_MODULES,'_qa.cjs'))('playwright');
const root=path.resolve(__dirname,'..');
const candidate=!process.argv.includes('--production');
(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome'});
 const page=await browser.newPage({viewport:{width:1440,height:900}});const results=[];
 try{
  if(candidate){
   await page.route('**/proposal-v2%20%281%29.html*',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync(path.join(root,'proposal-v2 (1).html'))}));
   await page.route('**/proposal-v2/i18n/manifest.js*',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync(path.join(root,'proposal-v2/i18n/manifest.js'))}));
  }
  const base='https://goldensge22-design.github.io/feelgood-app/proposal-v2%20%281%29.html';
  for(const lang of ['ko','en']){
   await page.goto(base+`?lang=${lang}&audience=university&upkeep=20261207#school`,{waitUntil:'domcontentloaded'});
   assert.ok(await page.locator('#sec-school').evaluate(el=>el.classList.contains('active')));
   assert.equal(await page.locator('#heroPromoVideo').evaluate(v=>v.paused),true);
   await page.evaluate(()=>show('biz',{instant:true}));
   const video=page.locator('#enterpriseAdultGuide video');
   await video.evaluate(async v=>{v.muted=true;await v.play();});
   await page.waitForFunction(()=>document.querySelector('#enterpriseAdultGuide video').currentTime>1,{},{timeout:60000});
   const result=await video.evaluate(v=>({src:v.getAttribute('src'),currentTime:v.currentTime,duration:v.duration,width:v.videoWidth,height:v.videoHeight,error:v.error?.code||null}));
   assert.ok(result.width>0 && result.currentTime>1 && !result.error);
   await video.evaluate(v=>v.pause());await video.scrollIntoViewIfNeeded();
   await page.screenshot({path:path.join(root,`docs/proposal-playback-${candidate?'candidate':'production'}-${lang}.png`)});
   results.push({lang,...result});
   await page.selectOption('#langSelect',lang==='ko'?'en':'ko');
   await page.selectOption('#langSelect',lang);
   await page.reload({waitUntil:'domcontentloaded'});
   assert.ok(await page.locator('#sec-biz').evaluate(el=>el.classList.contains('active')));
  }
  fs.writeFileSync(path.join(root,`docs/proposal-playback-${candidate?'candidate':'production'}.json`),JSON.stringify({testedAt:new Date().toISOString(),candidate,results,limits:'Playback progression/decoded dimensions verified; this is not a full auditory approval of unchanged films.'},null,2));
  console.log('PASS actual Korean/English university enterprise playback; section, query, refresh and paused hidden hero.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
