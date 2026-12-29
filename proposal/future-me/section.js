/* Shared Korean introduction. All program images are existing repository assets. */
(function () {
  const asset = new URL('../school-20261219/', document.currentScript.src).href;
  const shot = (name, title, caption, cls = '') => `<figure class="fm-shot ${cls}"><button type="button" class="fm-zoom" aria-label="${title} 크게 보기"><img src="${asset + name}" alt="${title}" loading="lazy" decoding="async"><span aria-hidden="true">크게 보기 ↗</span></button><figcaption><strong>${title}</strong><span>${caption}</span></figcaption></figure>`;
  const steps = [
    ['분해하기', '문제를 작게 나눠요'],
    ['관계 찾기', '서로의 관계를 찾아요'],
    ['한 요소 바꾸기', '한 가지만 바꿔 봐요'],
    ['다른 형태로 표현하기', '그림이나 말로 나타내요'],
    ['이름 붙이기', '내 방법에 이름을 지어요']
  ];
  window.FG_FUTURE = {
    hero(actions = '') {
      return `<header class="fm-hero"><p class="fm-eyebrow">인지검사 × 직업체험</p><h1>미래의 나, 강점으로 찾는 진로</h1><p class="fm-lead">인지검사로 찾은 강점을 직업체험에 연결해요.<br>아이가 문제를 푸는 방식을 살펴보고, 상대적 약점은 훈련해요.</p><p class="fm-count">진로 탐색 범위 <strong>학과 81개·직업 362개</strong></p>${actions}</header>`;
    },
    body() {
      return `<section class="fm-world" aria-label="실제 프로그램 공간"><p class="fm-eyebrow">실제 프로그램 이미지</p><h2>마을에서 고르고, 분야별 공간에서 체험해요</h2><div class="fm-world-main">${shot('lobby.webp', '마을에서 시작해요', '관심 있는 분야의 건물을 살펴봐요.', 'fm-village')}<div class="fm-rooms"><h3>관심 분야로 들어가요</h3><div class="fm-room-grid">${shot('reading.webp', '읽기 공간', '읽고 생각해요.')}${shot('study.webp', '탐구 공간', '살펴보고 질문해요.')}${shot('strategy.webp', '전략 공간', '방법을 비교해요.')}</div></div></div></section>
<section class="fm-insight"><div><p class="fm-eyebrow">인지특성 × 진로 탐색</p><h2>무엇을 골랐는지보다,<br>어떻게 풀었는지 살펴봐요</h2><p>계획하고, 집중하고, 관계를 찾고, 순서대로 풀어 가는 나만의 방법을 알아봐요. 검사에서 발견한 강점을 직업 미션에 써 보며 관심 있는 진로와 연결해요.</p><p class="fm-example"><strong>예를 들어</strong> 그림으로 관계를 찾는 데 강점이 있다면, 미션을 그림으로 정리해 봐요. 순서를 정하는 일이 어렵다면, 할 일을 나눠 플래너로 연습해요.</p></div>${shot('report-ko.png', '인지검사 결과 예시', '내 강점과 상대적으로 연습할 부분을 살펴봐요.')}</section>
<section class="fm-goals" aria-label="강점 연결과 약점 훈련"><article><small>01 · 강점 연결</small><h2>잘하는 방법으로 진로를 찾아요</h2><p>검사에서 찾은 강점을 직업 미션에 써 보고,<br>관심 있는 학과와 직업을 탐색해요.</p></article><article><small>02 · 약점 훈련</small><h2>상대적으로 어려운 부분은 연습해요</h2><p>막히는 부분은 힌트를 보고 다시 시도해요.<br>플래너에 할 일을 정해 조금씩 훈련해요.</p></article></section>
<section class="fm-process" tabindex="-1"><p class="fm-eyebrow">직업 미션 · 생각하는 다섯 단계</p><h2>이렇게 문제를 풀어요</h2><p>모든 직업 미션은 같은 다섯 단계로 진행해요.</p><ol>${steps.map(([title, detail], i) => `<li><span class="fm-step-no">0${i + 1}</span><h3>${title}</h3><p>${detail}</p></li>`).join('')}</ol></section>
<section class="fm-planner"><div><p class="fm-eyebrow">NUVIA PLANNER · 실제 화면</p><h2>오늘 할 일을 정하고, 다시 해 봐요</h2><p>내게 맞는 방법을 계획하고 실천해요.</p></div><div class="fm-planner-grid">${shot('map-ko.png', '오늘의 계획', '언제, 무엇을 할지 정해요.')}${shot('hw-ko.png', '작은 행동부터', '할 일을 나누고 하나씩 시작해요.')}${shot('tip-ko.png', '내게 맞는 힌트', '어려우면 다른 방법으로 다시 시도해요.')}</div></section>`;
    },
    bind(root) {
      const dialog = root.querySelector('dialog');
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
