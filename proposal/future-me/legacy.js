/* Keep the original proposal URL and its existing navigation and contact paths. */
(function () {
  window.fgFutureLegacy = lang => {
    if (lang === 'ko') document.title = '기관 제안 · 검사·플래너·직업월드 | FeelGood';
    for (const id of ['home', 'school']) {
      const section = document.getElementById('sec-' + id);
      let intro = section.querySelector('.fm-legacy');
      if (!intro) {
        intro = document.createElement('div');
        intro.className = 'fg-class fm-legacy';
        const actions = `<div class="fc-buttons"><a class="fc-contact" href="${id === 'home' ? '#school' : 'mailto:yhim@feel-good.io?subject=%EA%B8%B0%EA%B4%80%20%EB%AC%B8%EC%9D%98'}" ${id === 'home' ? 'onclick="show(\'school\');return false;"' : ''}>${id === 'home' ? '학교 제안 보기 →' : '학교 도입 문의하기 →'}</a><button type="button" class="fc-next">검사부터 순서대로 보기 ↓</button></div>`;
        intro.innerHTML = FG_FUTURE.hero(actions) + '<div class="fc-body">' + FG_FUTURE.body() + '</div><dialog class="fc-dialog" aria-label="프로그램 이미지 크게 보기"><div class="fc-bar"><b>실제 프로그램 이미지</b><button type="button">닫기 ✕</button></div><img alt=""></dialog>';
        if (id === 'school') {
          const details = document.createElement('details');
          details.className = 'fm-original-school';
          const summary = document.createElement('summary');
          summary.textContent = '학교 제안·기존 신청 안내 더 보기';
          details.append(summary);
          while (section.firstChild) details.append(section.firstChild);
          section.append(details);
        }
        section.prepend(intro);
        FG_FUTURE.bind(intro);
        const dialog = intro.querySelector('dialog');
        intro.querySelector('.fc-bar button').onclick = () => dialog.close();
        dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
        intro.querySelector('.fc-next').onclick = () => { const process = intro.querySelector('[data-fm-section="assessment"]'); process.focus({preventScroll:true}); process.scrollIntoView({block:'start'}); };
      }
      intro.hidden = lang !== 'ko';
      section.classList.toggle('fm-modern', lang === 'ko');
      const original = section.querySelector('.fm-original-school');
      if (original) original.open = lang !== 'ko';
    }
  };
})();
