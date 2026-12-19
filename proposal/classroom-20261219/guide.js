/* Korean school journey. Reuse the existing section router, including language and audience changes. */
(function () {
  const dir = 'proposal/classroom-20261219/';
  const article = document.createElement('div');
  article.className = 'fg-class';
  article.lang = 'ko';
  article.innerHTML = `
<header class="fc-intro">
  <div class="fc-copy">
    <p class="fc-label">K-PASS / D-CAS <span>×</span> NUVIA PLANNER</p>
    <h1>내 재능을 찾아, <strong>스스로 해내는 사람으로</strong></h1>
    <p class="fc-pitch">시험 점수가 같아도 <b>생각하는 방법과 막히는 지점</b>은 다릅니다. 검사로 아이의 강점을 찾아보고, 플래너에서 그 강점을 살려 오늘 숙제를 어떻게 시작할지 아이가 직접 정합니다.</p>
    <div class="fc-buttons">
      <button type="button" class="fc-watch"><span aria-hidden="true">▶</span> 검사부터 플래너까지 · 60초</button>
      <button type="button" class="fc-next">학교 활용 예시 ↓</button>
    </div>
  </div>
  <figure class="fc-shot"><img src="${dir}current-map.png" width="444" height="560" alt="오늘 하루 지도에서 오후 4시 영어학원 뒤에 4시 30분 영어 숙제가 놓인 예시">
    <figcaption>누비아 플래너 · 가상 학생의 하루</figcaption>
  </figure>
</header>
<div class="fc-body">
<section class="fc-same">
  <p class="fc-label">01　학습 과정</p>
  <h2>같은 80점, 어디서 막혔을까요?</h2>
  <p>교사가 두 학생에게 영어 과제를 어떻게 풀었는지 물었습니다.</p>
  <div class="fc-pair">
    <article><small>지우 · 첫 순서 정하기</small><h3>“뭐부터 할지 몰라서 늦게 시작했어요.”</h3><p>그림으로 정리하는 걸 좋아하는 지우는 할 일을 세 칸에 나눠 그리고, 먼저 할 한 칸에 별표를 합니다.</p><b>학생이 정한 첫 행동</b><p>“영어학원 끝나고 4시 반에 6번부터 펼칠래요.”</p></article>
    <article><small>하늘 · 중요한 조건 찾기</small><h3>“다 풀었는데 조건 하나를 빠뜨렸어요.”</h3><p>말로 설명하는 걸 좋아하는 하늘은 문제에서 요구하는 두 가지를 자기 말로 바꾸고, 답을 쓴 뒤 하나씩 확인합니다.</p><b>학생이 정한 첫 행동</b><p>“풀기 전에 해야 할 일 두 가지를 소리 내어 말할래요.”</p></article>
  </div>
  <p class="fc-note">가상의 수업 예시입니다. 한 번의 실수로 학생의 특성을 판단하지 않습니다.</p>
</section>
<section>
  <p class="fc-label">02　검사와 근거</p>
  <h2>학생이 문제를 푸는 네 가지 과정을 봅니다.</h2>
  <p><b>초등학생은 K-PASS, 만 13세 이상은 D-CAS</b>로 그림과 도형의 관계를 찾거나 순서를 기억하는 디지털 과제를 수행합니다. 결과지에서 또래 기준과 학생 자신의 네 영역을 함께 살펴보고, 수업 중 관찰한 모습과 맞는지 확인합니다.</p>
  <dl class="fc-pass">
    <div><dt>계획력</dt><dd>어떤 방법으로 시작할까?</dd></div>
    <div><dt>주의력</dt><dd>어떤 단서에 집중할까?</dd></div>
    <div><dt>동시처리</dt><dd>부분과 전체가 어떻게 연결될까?</dd></div>
    <div><dt>순차처리</dt><dd>어떤 순서로 기억하고 따라갈까?</dd></div>
  </dl>
  <div class="fc-research"><h3>검사 결과를 어디까지 믿고 활용할 수 있나요?</h3>
    <p>K-PASS와 D-CAS는 네 인지 과정을 설명하는 PASS 이론에 기반합니다. 같은 이론을 적용한 한국판 CAS 연구에서는 1,600명의 표준화 자료를 분석했습니다. 연구진은 12개 하위검사와 종합척도의 신뢰도가 심리측정 기준을 충족했다고 보고했습니다.</p>
    <p><b>이 연구는 한국판 CAS를 검증했습니다.</b> 디지털 K-PASS와 D-CAS의 신뢰도는 제품별 자료로 따로 확인해야 합니다. 학교에서는 대상 연령과 언어에 맞는 비교 기준을 확인하고, 결과를 학생 면담과 수업 관찰에 함께 사용하세요. 검사만으로 진로나 재능을 확정하지 않습니다.</p>
    <a href="https://kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART001076443" target="_blank" rel="noopener noreferrer">문수백(2007), 한국판 CAS의 신뢰도 및 타당도 분석 ↗</a>
  </div>
</section>
<section class="fc-route">
  <p class="fc-label">03　누비아 플래너</p>
  <h2>검사 결과가 오늘의 숙제로 이어지는 과정</h2>
  <p>누비아 플래너는 검사에서 살펴본 인지 특성과 학생의 생활시간을 참고해 학습 방법과 일정을 제안합니다. 학생이 직접 시간을 조정하고, 막힐 때 시도할 방법을 고릅니다.</p>
  <div class="fc-steps" role="group" aria-label="단계별 플래너 예시"></div>
  <div class="fc-demo">
    <div aria-live="polite"><small id="fc-number"></small><h3 id="fc-step"></h3><p id="fc-detail"></p><button class="fc-more" type="button"></button></div>
    <button type="button" class="fc-picture" aria-label="현재 예시 화면 확대"><img id="fc-screen" alt=""><span>＋ 크게 보기</span></button>
  </div>
  <p class="fc-note">검사 결과지에서 ‘플래너 열기’를 누르면 일정을 정할 수 있습니다. 화면은 초등 K-PASS 가상 결과와 예시 일정입니다. AI 티처의 번호 입력은 과목별 공부 방법을 보는 기능입니다. 사진으로 문제를 질문하는 기능은 개발 중입니다.</p>
</section>
<section class="fc-school" tabindex="-1">
  <p class="fc-label">04　교실과 상담</p>
  <h2>숙제를 냈을 때와 다시 만났을 때, 질문이 달라집니다.</h2>
  <ol class="fc-days">
    <li><b>수업 마지막 1분</b><div><h3>“집에 가면 무엇부터 할래?”</h3><p>학생이 시작 시간과 첫 행동을 고릅니다. 교사는 시작이 막막한 학생에게 한 가지만 정하도록 도와줍니다.</p></div></li>
    <li><b>다음 수업</b><div><h3>“어떤 방법이 도움이 됐니?”</h3><p>학생이 직접 고른 기록을 보며 시작, 조건 확인, 마무리 중 어디에서 도움이 필요했는지 짚습니다. 교사는 다음 과제에 맞는 힌트를 고릅니다.</p></div></li>
    <li><b>진로 상담</b><div><h3>“그 방법을 어디에 더 써 보고 싶니?”</h3><p>그림으로 정리할 때 재미를 느낀 학생에게 다음 발표의 시각 자료를 맡아 볼지 묻습니다. 좋아하는 방법을 새 활동에 쓰면서 재능을 탐색합니다.</p></div></li>
  </ol>
  <aside class="fc-coming"><small>플래너 보강 중 · 개발 및 검토 단계</small><h3>아이의 기록에서 다음 질문을 찾습니다</h3><p>교사가 학생의 활동을 돌아보고 다음에 무엇을 물어볼지 짚어 주는 지도 요약을 준비하고 있습니다. 막힌 부분을 다시 연습하는 기능과 인지 특성을 실제 학습 행동과 함께 보는 리포트는 설계 중입니다.</p></aside>
</section>
<section class="fc-offer">
  <p class="fc-label">국제학교 협력 제안</p>
  <h2>MOU 체결 시 체험 검사권 10개와 <br>플래너 1개월 이용을 지원합니다.</h2>
  <p>학년과 수업 언어, 검사 종류, 플래너 이용 인원과 시작일은 협약 체결 전에 학교와 협의합니다.</p>
  <div class="fc-buttons"><a class="fc-contact" target="_blank" rel="noopener noreferrer">학교 도입 메일 문의 ↗</a><button type="button" class="fc-again">60초 영상 다시 보기</button></div>
</section>
<div class="fc-library"><button type="button" class="fc-extra" aria-expanded="false" aria-controls="generalSchoolProposal">수업 자료와 도입 구성 보기 ＋</button><a href="#assessment" data-sec="test">검사 소개와 예시 결과지 →</a><a href="${dir}lesson-ko.mp4" target="_blank" rel="noopener noreferrer">영상 별도 재생 ↗</a><a href="proposal/user-guide-20261217/guide-ko.html" target="_blank" rel="noopener noreferrer">초등 사용자 가이드 ↗</a></div>
</div>
<dialog class="fc-dialog" aria-label="검사부터 플래너까지"><div class="fc-bar"><b>누비아 플래너</b><button type="button" aria-label="닫기">닫기 ×</button></div>
<video controls playsinline preload="none" aria-label="검사부터 영어 숙제까지 60초 화면 안내, 한글 자막과 배경음악" src="${dir}lesson-ko.mp4"></video><img alt="" hidden></dialog>`;
  const find = s => article.querySelector(s);
  find('.fc-contact').href=document.querySelector('a[href^="mailto:"]').href+'?subject='+encodeURIComponent('국제학교 K-PASS · D-CAS 및 누비아 플래너 도입 문의');
  const screens=[
    ['결과지','관계를 그림으로 정리해 볼까?','가상 결과에서 동시처리가 상대적으로 높습니다. 여러 정보를 한눈에 볼 수 있게 과제를 그려 보고 첫 단계에 표시해 봅니다.','summary','가상 K-PASS 결과의 네 영역을 비교한 막대그래프'],
    ['하루 지도','영어학원 뒤에 숙제를 놓아요.','지우가 정한 오후 4시 30분입니다. 지도에서 영어 숙제를 열면 추천 방법을 읽거나 시간을 바꿀 수 있습니다.','current-map','독서와 영어학원, 영어 숙제의 시간과 순서'],
    ['숙제','6번에서 멈췄다면?','지금 할 부분만 책상에 놓고 지시문을 읽습니다. 혼자 시작하기 어려우면 ‘AI 티처에게 도움받기’를 선택합니다.','current-homework','영어 숙제 화면에 제시된 학습 순서와 시간 조정 버튼'],
    ['공부 방법','“첫 단계에만 표시해요.”','6번을 입력하고 ‘공부 방법 보기’를 누릅니다. 지우는 해야 할 일을 적고 첫 단계에 표시합니다. 다른 방법도 살펴본 뒤 내일 혼자 해 볼 것을 정합니다.','tip6','6번 문제를 예로 든 첫 단계 표시 방법과 다음 방법 보기 버튼']
  ];
  const steps=find('.fc-steps'),dialog=find('dialog'),movie=find('video'),zoom=find('dialog img');
  const close=()=>{movie.pause();if(dialog.open)dialog.close()};
  let selected=0;
  const choose=i=>{
    selected=i;
    const [short,title,detail,img,alt]=screens[i];
    [...steps.children].forEach((el,n)=>el.setAttribute('aria-pressed',String(n===i)));
    find('#fc-number').textContent=(i+1)+' / 4　'+short;
    find('#fc-step').textContent=title;
    find('#fc-detail').textContent=detail;
    find('#fc-screen').src=dir+img+'.png';
    find('#fc-screen').alt=alt;
    find('.fc-more').textContent=(i===3?'처음으로':'다음 단계')+' →';
  };
  screens.forEach(([short],i)=>{const btn=document.createElement('button');btn.type='button';btn.textContent=short;btn.onclick=()=>choose(i);steps.append(btn)});
  choose(0);
  find('.fc-more').onclick=()=>choose((selected+1)%screens.length);
  find('.fc-bar button').onclick=close;
  dialog.onclose=()=>movie.pause();
  dialog.onclick=e=>{if(e.target===dialog)close()};
  find('.fc-picture').onclick=()=>{movie.hidden=true;zoom.hidden=false;zoom.src=find('#fc-screen').src;zoom.alt=find('#fc-screen').alt;dialog.showModal()};
  find('.fc-watch').onclick=find('.fc-again').onclick=()=>{movie.hidden=false;zoom.hidden=true;dialog.showModal();movie.currentTime=0;movie.play().catch(()=>{})};
  find('[data-sec]').onclick=e=>{e.preventDefault();show('test')};
  const extra=find('.fc-extra'),next=find('.fc-next');
  extra.onclick=()=>{
    const open=article.parentElement.classList.toggle('fc-expand');
    extra.setAttribute('aria-expanded',String(open));
    extra.textContent=open?'수업 자료와 도입 구성 접기 −':'수업 자료와 도입 구성 보기 ＋';
    if(open)document.getElementById('generalSchoolProposal').scrollIntoView({block:'start'});
  };
  let previousTitle;
  window.fgJourney = (lang,id,university) => {
    const section=document.getElementById('sec-'+id);
    const use=lang==='ko'&&!university&&['home','school','brainmap'].includes(id);
    close();
    document.querySelectorAll('.fc-active').forEach(el=>el.classList.remove('fc-active','fc-expand'));
    if(!use){
      if(document.title===previousTitle)document.title=LANG[lang].title;
      article.remove();return
    }
    document.getElementById('heroPromoVideo').pause();
    section.prepend(article);
    section.classList.add('fc-active');
    extra.style.display=id==='school'?'inline-flex':'none';
    extra.setAttribute('aria-expanded','false');
    extra.textContent='수업 자료와 도입 구성 보기 ＋';
    next.textContent=id==='school'?'학교 활용 예시 ↓':'학교 제안 자세히 보기 →';
    if(id!=='school')next.onclick=()=>show('school');
    else next.onclick=()=>{find('.fc-school').focus({preventScroll:true});find('.fc-school').scrollIntoView({block:'start'})};
    choose(id==='brainmap'?1:0);
    previousTitle=document.title='내 재능을 찾아, 스스로 해내는 사람으로 | K-PASS · D-CAS · 누비아 플래너';
  };
})();
