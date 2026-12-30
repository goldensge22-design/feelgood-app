/* Keep the original proposal URL and its existing navigation and contact paths. */
(function () {
  window.fgFutureLegacy = lang => {
    const t = i => window.LANG[lang].institution[i];
    document.title = t('title');
    for (const id of ['home', 'school']) {
      const section = document.getElementById('sec-' + id);
      let intro = section.querySelector('.fm-legacy');
      intro?.querySelector('video')?.pause();
      if (intro) intro.remove();
      intro = document.createElement('div');
      intro.className = 'fg-class fm-legacy';
      const actions = `<div class="fc-buttons"><a class="fc-contact" href="${id === 'home' ? '#school' : 'mailto:yhim@feel-good.io?subject=%EA%B8%B0%EA%B4%80%20%EB%AC%B8%EC%9D%98'}" ${id === 'home' ? 'onclick="show(\'school\');return false;"' : ''}>${id === 'home' ? t('school_proposal') : t('school_contact')}</a><button type="button" class="fc-next">${t('start')}</button></div>`;
      intro.innerHTML = FG_FUTURE.hero(actions, lang) + '<div class="fc-body">' + FG_FUTURE.film(lang) + FG_FUTURE.body(lang) + `</div><dialog class="fc-dialog" aria-label="${t('image_dialog')}"><div class="fc-bar"><b>${t('image_dialog')}</b><button type="button">${t('close')}</button></div><img alt=""></dialog>`;
      if (id === 'school' && !section.querySelector('.fm-original-school')) {
        const details = document.createElement('details');
        details.className = 'fm-original-school';
        const summary = document.createElement('summary');
        summary.textContent = t('school_more');
        details.append(summary);
        while (section.firstChild) details.append(section.firstChild);
        section.append(details);
      }
      section.prepend(intro);
      intro.querySelector('video').textTracks[0].mode = 'showing';
      FG_FUTURE.bind(intro);
      const dialog = intro.querySelector('dialog');
      intro.querySelector('.fc-bar button').onclick = () => dialog.close();
      dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
      intro.querySelector('.fc-next').onclick = () => { const process = intro.querySelector('[data-fm-section="assessment"]'); process.focus({preventScroll:true}); process.scrollIntoView({block:'start'}); };
      intro.lang = lang;
      intro.dir = document.documentElement.dir;
      section.classList.add('fm-modern');
      const original = section.querySelector('.fm-original-school');
      if (original) original.querySelector('summary').textContent = t('school_more');
    }
  };
})();
