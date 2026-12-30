/* One classroom narrative for the 16 proposal locales. Product sign-in and storage are external. */
(function () {
  const base='proposal/school-20261219/';
  const sectionFor=id=>document.getElementById('sec-'+id);
  let current=null;
  window.fgJourney=(lang,id,university)=>{
    current?.querySelector('video')?.pause();
    current?.querySelector('dialog')?.close();
    current?.remove();
    document.querySelectorAll('.fc-active').forEach(el=>el.classList.remove('fc-active','fc-expand'));
    const t=window.LANG[lang],x=k=>t['fc_'+k],ko=lang==='ko',media=ko?'ko':'en';
    document.title=t.title;
    if(university||!['home','school','brainmap'].includes(id))return;
    const future=!!t.institution, it=i=>t.institution[i];
    const section=sectionFor(id);
    const article=document.createElement('div');
    current=article;
    article.lang=lang;article.dir=document.documentElement.dir;article.className='fg-class'+(future?' fm-career':'');
    const v=base+'lesson-'+media+'.mp4',day=ko?'map-ko':'day-en';
    const pair=n=>'<article><small>'+x('p'+n)+'</small><h3>'+x('q'+n)+'</h3><p>'+x('b'+n)+'</p><b>'+x('first')+'</b><p>'+x('z'+n)+'</p></article>';
    const galleries=['lobby','reading','strategy'];
    const gallery=k=>'<button type="button" data-room="'+k+'"><img loading="lazy" src="'+base+k+'.webp" width="552" height="580" alt="'+x(k)+'"><span>'+x(k)+' ＋</span></button>';
    const block=(n,key)=>'<p class="fc-label">'+n+'　'+x(key)+'</p>';
    const steps=Array.from({length:ko?4:5},(_,n)=>n);
    article.innerHTML=`
${future?FG_FUTURE.hero(`<div class="fc-buttons"><button type="button" class="fc-watch">${it('watch')}</button><a href="#school" class="fu-go">${it('apply')}</a><button type="button" class="fc-next">${it('start')}</button></div>`,lang):id==='brainmap'?`<header class="fc-intro">
  <div class="fc-copy">
    <p class="fc-label" dir="ltr">K-PASS / D-CAS　×　NUVIA PLANNER</p>
    <h1>${x('s1')} <strong>${x('s2')}</strong></h1>
    <p class="fc-pitch">${x('pitch')}</p>
    <div class="fc-buttons"><button type="button" class="fc-watch">▶　${x('watch')}</button>
      <button type="button" class="fc-next">${x(id==='school'?'next':'more')}</button></div>
    ${ko||lang==='en'?'':'<small class="fc-sub">'+x('eng')+'</small>'}
  </div>
  <figure class="fc-shot"><img src="${base+day}.png" width="${ko?444:494}" height="560" alt="${x('i1')}"><figcaption>${x('shot')}</figcaption></figure>
</header>`:`<header class="fc-intro fu-hero">
  <p class="fc-label" dir="ltr">${ko?'미래의 나 · 직업체험':'K-PASS / D-CAS　×　NUVIA PLANNER'}</p>
  <h1>${ko?'직업체험은 많습니다. <strong>학생이 어떤 방식으로 문제를 푸는지 아는 직업체험은 다릅니다.</strong>':x('s1')+' <strong>'+x('s2')+'</strong>'}</h1>
  ${ko?'<p class="fc-pitch" style="max-width:50em">‘미래의 나’는 직업 미션을 통해 학생이 어떤 방식으로 문제를 푸는지 살펴보는 직업체험입니다.</p><p class="fc-pitch" style="max-width:50em;margin-top:16px">결과지의 전체 직업군: <b>학과 81개·직업 362개</b></p><p class="fc-pitch" style="max-width:50em;margin-top:16px">모든 직업 미션은 <b>분해하기→관계 찾기→한 요소 바꾸기→다른 형태로 표현하기→이름 붙이기</b> 순서로 진행합니다.</p>':FU.flow(lang)}
  <div class="fc-buttons"><button type="button" class="fc-watch">▶　${x('watch')}</button><a href="#school" class="fu-go">${FU.applyLabel(lang)} →</a>
    <button type="button" class="fc-next">${x(id==='school'?'next':'more')}</button></div>
  ${ko||lang==='en'?'':'<small class="fc-sub">'+x('eng')+'</small>'}
</header>`}
<div class="fc-body">
${future?FG_FUTURE.body(lang):`
${id==='school'?'':FU.features(lang)}
<section class="fc-same">${block('01','a')}<h2>${x('same')}</h2><p>${x('samep')}</p>
  <div class="fc-pair">${pair(1)+pair(2)}</div><p class="fc-note">${x('fict')}</p>
</section>
<section>${block('02','e')}<h2>${x('eval')}</h2><p>${x('evalp')}</p>
  <dl class="fc-pass">${['n','a','s','q'].map(k=>'<div><dt>'+x('p'+k)+'</dt><dd>'+x('q'+k)+'</dd></div>').join('')}</dl>
  <div class="fc-research"><h3>${x('evi')}</h3><p>${x('ev1')}</p><p>${x('ev2')}</p>
  <a href="https://kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART001076443" target="_blank" rel="noopener noreferrer">${x('cite')}</a></div>
</section>
<section class="fc-route">
  <p class="fc-label">03　NUVIA PLANNER</p><h2>${x('route')}</h2><p>${x('routep')}</p>
  <div class="fc-steps" role="group" aria-label="${x('route')}"></div>
  <div class="fc-demo"><div aria-live="polite"><small id="fc-number"></small><h3 id="fc-step"></h3><p id="fc-detail"></p><button class="fc-more" type="button"></button></div>
    <button type="button" class="fc-picture"><img id="fc-screen" alt=""><span>${x('zoom')}</span></button></div>
  <p class="fc-note">${x('note')}</p>
  <div class="fc-museum"><p class="fc-label">NUVIA　/　${x('museum')}</p>
   <h2>${x('museumh')}</h2><p>${x('museump')}</p><div class="fc-rooms">${galleries.map(gallery).join('')}</div></div>
</section>
${id==='school'?FU.features(lang):''}
<section class="fc-school" tabindex="-1">${block('04','school')}<h2>${x('schoolh')}</h2>
  <ol class="fc-days">${[1,2,3].map(n=>'<li><b>'+x('c'+n)+'</b><div><h3>'+x('cq'+n)+'</h3><p>'+x('cb'+n)+'</p></div></li>').join('')}</ol>
  <aside class="fc-coming"><small>${x('coming')}</small><h3>${x('up')}</h3><p>${x('upp')}</p></aside>
</section>
`}
${id==='school'?FU.form(lang):''}
<section class="fc-offer"><p class="fc-label">${x('offer')}</p><h2>${x('offerh')}</h2><p>${x('offerp')}</p>
<div class="fc-buttons"><a class="fc-contact" target="_blank" rel="noopener noreferrer">${x('contact')}</a><button type="button" class="fc-again">${x('again')}</button></div></section>
<div class="fc-library">${id==='school'?'<button type="button" class="fc-extra" aria-expanded="false" aria-controls="generalSchoolProposal">'+x('open')+'</button>':''}
<a href="#assessment" data-sec="test">${x('assessment')}</a><button type="button" class="fc-library-film">${x('video')}</button>
<a href="proposal/user-guide-20261217/guide-${media}.html?v=1219c" target="_blank" rel="noopener noreferrer">${x('manual')}${ko||lang==='en'?'':' (EN)'}</a>${ko?'<a href="proposal/update-20261224/FeelGood_NUVIA_Overview_KO.pdf" target="_blank" rel="noopener noreferrer">한눈에 보기 PDF ↗</a>':''}</div>
</div>
<dialog class="fc-dialog" aria-label="NUVIA"><div class="fc-bar"><b>NUVIA PLANNER</b><button type="button">${x('close')}</button></div>
${future ? FG_FUTURE.film(lang) : `<video controls playsinline preload="none" aria-label="${x('watch')}" src="${v}"></video>`}<img alt="" hidden></dialog>`;
    const find=s=>article.querySelector(s),dialog=find('dialog'),movie=find('video'),zoom=find('dialog img'),buttons=find('.fc-steps');
    find('.fc-contact').href=document.querySelector('a[href^="mailto:"]').href.split('?')[0]+'?subject='+encodeURIComponent('NUVIA · '+x('offer'));
    const photos=ko?['report-ko','map-ko','hw-ko','tip-ko']:['report-en','day-en','hw-en','number-en','tip-en'];
    let index=0;
    const choose=i=>{
      index=i;
      const k=Math.min(i,3);
      [...buttons.children].forEach((el,n)=>el.setAttribute('aria-pressed',String(n===i)));
      find('#fc-number').textContent=(i+1)+' / '+photos.length+'　'+(ko||i!==3?x('i'+k):x('num'));
      find('#fc-step').textContent=(!ko&&i===3)?x('num')+' · 6':x('t'+k);
      find('#fc-detail').textContent=(!ko&&i===3)?x('guide5'):x('d'+k);
      find('#fc-screen').src=base+photos[i]+'.png';
      find('#fc-screen').alt=(!ko&&i===3)?x('num')+' · 6':x('t'+k);
      find('.fc-more').textContent=x(i===photos.length-1?'restart':'advance');
    };
    if(!future){
    steps.forEach(i=>{const btn=document.createElement('button');btn.type='button';btn.textContent=!ko&&i===3?x('num'):x('i'+Math.min(i,3));btn.onclick=()=>choose(i);buttons.append(btn)});
    buttons.style.setProperty('--n',String(steps.length));choose(id==='brainmap'?1:0);
    find('.fc-more').onclick=()=>choose((index+1)%photos.length);
    }
    if(future)FG_FUTURE.bind(article);
    const close=()=>{movie.pause();dialog.close()};
    find('.fc-bar button').onclick=close;
    dialog.onclose=()=>movie.pause();dialog.onclick=e=>{if(e.target===dialog)close()};
    for(const btn of article.querySelectorAll('.fc-picture,[data-room]'))btn.onclick=()=>{const img=btn.querySelector('img');movie.hidden=true;zoom.hidden=false;zoom.src=img.src;zoom.alt=img.alt;dialog.showModal();dialog.scrollTop=0};
    find('.fc-library-film').onclick=find('.fc-watch').onclick=find('.fc-again').onclick=()=>{find('.fc-bar b').textContent='NUVIA PLANNER';movie.hidden=false;zoom.hidden=true;dialog.showModal();if(movie.textTracks.length)movie.textTracks[0].mode='showing';movie.currentTime=0;movie.play().catch(()=>{})};
    find('.fc-next').onclick=()=>{if(future){const target=find('[data-fm-section="assessment"]');target.focus({preventScroll:true});target.scrollIntoView({block:'start'});return}if(id!=='school'){show('school');return}find('.fc-school').focus({preventScroll:true});find('.fc-school').scrollIntoView({block:'start'})};
    FU.bind(article,lang);
    const go=find('.fu-go');if(go)go.onclick=e=>{e.preventDefault();if(id!=='school')show('school',{scroll:false});const f=document.getElementById('school-apply');f.focus({preventScroll:true});f.scrollIntoView({block:'start'})};
    find('[data-sec]').onclick=e=>{e.preventDefault();show('test')};
    const extra=find('.fc-extra');if(extra)extra.onclick=()=>{const open=section.classList.toggle('fc-expand');extra.setAttribute('aria-expanded',String(open));extra.textContent=x(open?'hide':'open');if(open)document.getElementById('generalSchoolProposal').scrollIntoView({block:'start'})};
    document.getElementById('heroPromoVideo').pause();
    section.prepend(article);section.classList.add('fc-active');document.title=future?it('title'):x('s1')+' '+x('s2')+' | NUVIA';
  };
})();
