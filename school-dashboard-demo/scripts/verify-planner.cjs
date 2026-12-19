const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const page=await browser.newPage();
 page.setDefaultTimeout(4500);
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const base=process.env.DASHBOARD_URL||'http://127.0.0.1:8319/';
 const panel=page.locator('#monthly-plan');
 for(const name of ['homeroom','school','track']){
  await page.goto(base+name+'.html?lang=ko');
  await panel.locator('summary').click();
  for(const width of [1280,768,360]){
   await page.setViewportSize({width,height:900});
   for(const [type,label] of [['kpass','성장 활동'],['teen','진로 탐색'],['adult','목표 달성']]){
    await panel.getByLabel('검사 유형').selectOption(type);
    await panel.getByLabel('보고 월').selectOption({index:1});
    await panel.getByLabel('대상자').selectOption({index:1});
    assert((await panel.innerText()).includes(label));
    assert.equal(await panel.locator('progress').count(),5);
    assert(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth && el.getBoundingClientRect().right<=innerWidth));
   }
  }
  await panel.getByLabel('반 · 그룹').selectOption({index:1});
  assert(await page.locator('#main .sec').count()>0);
  console.log(name,'sample PASS');
  await page.goto(base+name+'.html?lang=en');
  await page.waitForSelector('html[lang=en] #main .sec');
  assert.equal(await panel.count(),0);
 }
 if(!process.env.DASHBOARD_URL){
 await page.addInitScript(()=>{
   window.KPASSDashboardTransport={load(){
    const student={id:'A1',resultId:'R',s:{PLAN:100,ATT:110,SIM:90,SUC:99}};
    const grant={allowed:true,studentId:'A1',classId:'c',organizationId:'org',type:'teen',resultId:'R',months:[{month:'2026-09',planned:10,completed:7,secondary:2}]};
    const key=location.hash.slice(1);
    if(key)grant[key]=key==='allowed'?false:'wrong';
    return {meta:{organizationId:'org',assessmentType:'D-CAS',band:'teen'},classes:[{id:'c',label:'테스트',students:[{...student,planner:grant}]}]};
   }};
 });
 for(const key of ['','allowed','organizationId','resultId','studentId','classId','type']){
  await page.goto(base+'homeroom.html?lang=ko&data=live&case='+key+'#'+key);
  await panel.locator('summary').click();
  assert.equal(await panel.locator('progress').count(),key?0:1);
  assert((await panel.innerText()).includes(key?'조회 가능한 공유 기록이 없습니다':'70%'));
 }
 console.log('synthetic live PASS');
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
