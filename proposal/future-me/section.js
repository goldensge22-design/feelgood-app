/* Institution proposal: assessment → planner → career world. */
(function () {
  const base = new URL('../', document.currentScript.src).href;
  const shot = (path, title, caption, cls = '') => `<figure class="fm-shot ${cls}"><button type="button" class="fm-zoom" aria-label="${title} 크게 보기"><img src="${base + path}" alt="${title}" loading="lazy" decoding="async"><span aria-hidden="true">크게 보기 ↗</span></button><figcaption><strong>${title}</strong><span>${caption}</span></figcaption></figure>`;
  const facts = (what, why, difference) => `<dl class="fm-facts"><div><dt>무엇인가요</dt><dd>${what}</dd></div><div><dt>왜 필요한가요</dt><dd>${why}</dd></div><div><dt>무엇이 다른가요</dt><dd>${difference}</dd></div></dl>`;
  const steps = [
    ['분해하기', '미션을 작은 문제와 요소로 나눕니다.'],
    ['관계 찾기', '요소가 서로 어떻게 연결되는지 살펴봅니다.'],
    ['한 요소 바꾸기', '조건 하나를 바꾸고 달라지는 결과를 비교합니다.'],
    ['다른 형태로 표현하기', '생각한 관계를 그림·말·도식 등으로 옮깁니다.'],
    ['이름 붙이기', '발견한 원리와 자신의 방법에 이름을 붙입니다.']
  ];
  window.FG_FUTURE = {
    hero(actions = '') {
      return `<header class="fm-hero"><p class="fm-eyebrow">학교·교육기관 담당자를 위한 FeelGood 제안</p><h1>학생의 강점을 발견하고,<br>스스로 만드는 하루와<br>미래 직업체험으로 잇습니다.</h1><p class="fm-lead">인지검사로 문제를 푸는 방식을 발견하고, 강점 방식 지원 카드로 숙제와 일상을 스스로 계획하며, 직업월드에서 미래의 나를 탐색하는 하나의 흐름입니다.</p><p class="fm-hero-note">학생을 이해하는 단서부터 다음에 건넬 도움까지, 선생님의 관찰과 상담을 돕습니다.</p>${actions}<div class="fm-overview" role="navigation" aria-label="제안 핵심 내용"><button type="button" data-fm-target="assessment"><span>01 · 검사</span><strong>문제를 푸는 나의 방식</strong><small>인지특성 발견</small></button><button type="button" data-fm-target="planner"><span>02 · 플래너</span><strong>내가 만드는 오늘</strong><small>숙제·일상 스스로 해내기</small></button><button type="button" data-fm-target="world"><span>03 · 직업월드</span><strong>미래의 나를 체험</strong><small>학과 81개·직업 362개</small></button></div></header>`;
    },
    body() {
      return `<section class="fm-insight fm-stage" data-fm-section="assessment" tabindex="-1"><div><p class="fm-eyebrow">01 / 검사 · K-PASS &amp; D-CAS</p><h2>점수 너머,<br>학생이 문제를 푸는 방식을 발견합니다.</h2>${facts('계획하고, 집중하고, 관계를 찾고, 순서대로 처리하는 인지특성을 살펴보는 검사입니다.', '같은 과제에서도 학생마다 시작하고 해결하는 방식이 다릅니다. 행동만으로 설명하기 어려웠던 지점을 이해하고, 필요한 도움을 찾는 출발점이 됩니다.', '점수만으로 학생을 판단하지 않고, 문제 해결 방식과 강점을 살펴 다음 계획과 직업체험에 연결합니다.')}<aside class="fm-teacher"><strong>선생님이 확인할 내용</strong><p>어떤 설명과 접근이 학생에게 맞을지 살펴보고, 학생·보호자 상담에서 다음에 시도할 방법을 함께 정합니다.</p></aside></div>${shot('school-20261219/report-ko.png', '인지특성 결과 리포트', '강점과 상대적으로 연습이 필요한 부분을 이해하는 단서입니다.')}</section>
<section class="fm-planner fm-stage" data-fm-section="planner" tabindex="-1"><p class="fm-eyebrow">02 / 플래너 · NUVIA PLANNER</p><h2>주어진 하루에서,<br>내가 만든 하루로.</h2>${facts('검사에서 발견한 나의 방식을 바탕으로, 오늘 할 일을 정하고 작은 행동부터 실천하는 플래너입니다.', '숙제와 일상을 혼자 시작하기 어려울 때, 무엇을 언제 어떻게 할지 나누어 정하고 스스로 해내는 과정을 연습합니다.', '할 일 목록에 강점 방식 지원 카드를 더합니다. 전체 관계를 그림으로 보거나, 한 단계씩 나누는 등 자신에게 맞는 방법으로 시작하고 막힌 지점에서 다시 시도합니다.')}<div class="fm-planner-grid">${shot('school-20261219/map-ko.png', '오늘을 직접 설계', '언제, 무엇을 할지 학생이 정합니다.')}${shot('school-20261219/hw-ko.png', '숙제를 작은 행동으로', '큰 과제를 시작할 수 있는 단위로 나눕니다.')}${shot('school-20261219/tip-ko.png', '강점 방식 지원 카드', '나에게 맞는 도움을 선택하고 다시 시도합니다.')}</div><aside class="fm-teacher"><strong>선생님이 확인할 내용</strong><p>“숙제를 했나요?”에 더해 “어디서 막혔고 어떤 도움이 필요했나요?”를 물을 수 있습니다. 학생의 계획과 시도한 방법을 상담의 실마리로 삼습니다.</p></aside></section>
<section class="fm-world fm-stage" data-fm-section="world" tabindex="-1"><p class="fm-eyebrow">03 / 직업월드 · 미래의 나</p><h2>오늘 발견한 강점을,<br>미래의 일에서 써 봅니다.</h2><p class="fm-count">전체 체험 범위 <strong>학과 81개·직업 362개</strong></p>${facts('마을에서 관심 분야의 건물을 고르고, 학과 81개·직업 362개 전체를 탐색하며 직업 미션을 체험하는 월드입니다.', '검사에서 발견한 강점이 어떤 일과 연결되는지 직접 살펴보고, 상대적 약점은 미션 속에서 다른 방법을 시도하며 훈련합니다.', '모든 직업 미션을 분해하기 → 관계 찾기 → 한 요소 바꾸기 → 다른 형태로 표현하기 → 이름 붙이기의 다섯 단계로 진행합니다. 직업 선택과 함께 문제를 해결한 과정도 돌아봅니다.')}<div class="fm-world-main">${shot('world-20261229/world-village.png', '직업월드 · 마을 전경', '관심 분야를 살펴보고 체험할 곳을 고르는 출발점입니다.', 'fm-village')}<div class="fm-rooms"><h3>관심 분야의 건물로 이어집니다</h3><div class="fm-room-grid">${shot('world-20261229/field-2.png', '몸과 건강 분야 건물', '건강과 돌봄의 일을 탐색합니다.')}${shot('world-20261229/field-4.png', '우주와 과학 분야 건물', '관찰하고 조건을 비교하는 일을 탐색합니다.')}${shot('world-20261229/field-5.png', '기술과 컴퓨터 분야 건물', '도구와 기술로 문제를 해결하는 일을 탐색합니다.')}</div></div></div><aside class="fm-teacher"><strong>선생님이 확인할 내용</strong><p>어떤 직업에 관심을 보였는지와 함께, 어떤 방법으로 풀었고 어디서 도움을 찾았는지 살펴봅니다. 다음 진로 상담과 탐색할 분야를 정하는 데 참고할 수 있습니다.</p></aside></section>
<section class="fm-process" tabindex="-1"><p class="fm-eyebrow">직업월드의 공통 체험 방식</p><h2>모든 미션을 관통하는 다섯 단계</h2><ol>${steps.map(([title, detail], i) => `<li><span class="fm-step-no">0${i + 1}</span><h3>${title}</h3><p>${detail}</p></li>`).join('')}</ol><p class="fm-example"><strong>체험 흐름 예시 · 다리 설계 문제</strong>재료·길이·지지점을 나누고 → 지지점과 흔들림의 관계를 찾고 → 지지점 간격 하나를 바꾸고 → 비교한 결과를 그림으로 표현하고 → 발견한 원리에 이름을 붙입니다.</p></section>
<section class="fm-handoff"><p class="fm-eyebrow">기관에서 살펴볼 하나의 흐름</p><h2>학생을 이해하고, 다음 도움을 정하는 데까지.</h2><p>검사로 인지특성을 이해하고, 플래너로 하루의 실천을 살피며, 직업월드에서 관심과 해결 방식을 돌아봅니다. 세 과정에서 얻은 단서를 바탕으로 학생·보호자와 다음 행동을 구체적으로 이야기할 수 있습니다.</p><div class="fm-resource-links"><a href="https://group-member.feel-good.io/login" target="_blank" rel="noopener noreferrer">결과지·플래너 로그인 ↗</a><a href="https://www.feel-good.io/download/" target="_blank" rel="noopener noreferrer">검사 프로그램 다운로드 ↗</a></div></section>`;
    },
    bind(root) {
      const dialog = root.querySelector('dialog');
      root.querySelectorAll('[data-fm-target]').forEach(button => button.onclick = () => {
        const target = root.querySelector('[data-fm-section="' + button.dataset.fmTarget + '"]');
        target.focus({preventScroll:true}); target.scrollIntoView({block:'start'});
      });
      root.querySelectorAll('.fm-zoom').forEach(button => {
        button.onclick = () => {
          const source = button.querySelector('img'), image = dialog.querySelector('img'), video = dialog.querySelector('video');
          if (video) { video.pause(); video.hidden = true; }
          dialog.querySelector('.fc-bar b').textContent = source.alt;
          image.src = source.src; image.alt = source.alt; image.hidden = false;
          dialog.showModal(); dialog.scrollTop = 0;
        };
      });
    }
  };
})();
