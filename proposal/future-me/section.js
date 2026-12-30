/* Institution proposal: assessment → planner → career world. */
(function () {
  const base = new URL('../', document.currentScript.src).href;
  let locale, currentLang;
  const t = i => locale[i];
  const shot = (path, title, caption, cls = '') => {
    if (currentLang !== 'ko') path = path.replace('report-ko', 'report-en').replace('map-ko', 'day-en').replace('hw-ko', 'hw-en').replace('tip-ko', 'tip-en');
    return `<figure class="fm-shot ${cls}"><button type="button" class="fm-zoom" aria-label="${title} · ${t('zoom')}"><img src="${base + path}" alt="${title}" loading="lazy" decoding="async"><span aria-hidden="true">${t('zoom')}</span></button><figcaption><strong>${title}</strong><span>${caption}</span></figcaption></figure>`;
  };
  const facts = (what, why, difference) => `<dl class="fm-facts"><div><dt>${t('what')}</dt><dd>${what}</dd></div><div><dt>${t('why')}</dt><dd>${why}</dd></div><div><dt>${t('difference')}</dt><dd>${difference}</dd></div></dl>`;
  const steps = () => [
    [t('step1'), t('step1_detail')],
    [t('step2'), t('step2_detail')],
    [t('step3'), t('step3_detail')],
    [t('step4'), t('step4_detail')],
    [t('step5'), t('step5_detail')]
  ];
  window.FG_FUTURE = {
    film(lang) {
      const language = window.PROPOSAL_I18N_CONFIG.languages.find(entry => entry.code === lang);
      const captions = lang === 'zh' ? 'zh-CN' : lang;
      const voice = lang === 'ko' ? 'ko' : 'en';
      const files = base + 'planner-film/';
      return `<video class="planner-film" controls playsinline preload="none" aria-label="NUVIA AI Teacher" src="${files}assessment/${voice}.mp4" poster="${files}${voice}.jpg"><track kind="subtitles" srclang="${captions}" label="${language.label}" src="${files}assessment/${captions}.vtt" default></video>`;
    },
    hero(actions = '', lang = 'ko') {
      locale = window.LANG[lang].institution;
      currentLang = lang;
      document.querySelector('meta[name="description"]')?.setAttribute('content', t('lead'));
      return `<header class="fm-hero"><p class="fm-eyebrow">${t('eyebrow')}</p><h1>${t('hero1')}<br>${t('hero2')}<br>${t('hero3')}</h1><p class="fm-lead">${t('lead')}</p><p class="fm-hero-note">${t('hero_note')}</p>${actions}<div class="fm-overview" role="navigation" aria-label="${t('highlights')}"><button type="button" data-fm-target="assessment"><span>${t('assessment_label')}</span><strong>${t('assessment_short')}</strong><small>${t('assessment_hint')}</small></button><button type="button" data-fm-target="planner"><span>${t('planner_label')}</span><strong>${t('planner_short')}</strong><small>${t('planner_hint')}</small></button><button type="button" data-fm-target="world"><span>${t('world_label')}</span><strong>${t('world_short')}</strong><small>${t('counts')}</small></button></div></header>`;
    },
    body(lang = 'ko') {
      locale = window.LANG[lang].institution;
      currentLang = lang;
      return `<section class="fm-insight fm-stage" data-fm-section="assessment" tabindex="-1"><div><p class="fm-eyebrow">${t('assessment_eyebrow')}</p><h2>${t('assessment_heading1')}<br>${t('assessment_heading2')}</h2>${facts(t('assessment_what'), t('assessment_why'), t('assessment_difference'))}<aside class="fm-teacher"><strong>${t('teacher_label')}</strong><p>${t('assessment_teacher')}</p></aside></div>${shot('school-20261219/report-ko.png', t('report_title'), t('report_caption'))}</section>
<section class="fm-planner fm-stage" data-fm-section="planner" tabindex="-1"><p class="fm-eyebrow">${t('planner_eyebrow')}</p><h2>${t('planner_heading1')}<br>${t('planner_heading2')}</h2>${facts(t('planner_what'), t('planner_why'), t('planner_difference'))}<div class="fm-planner-grid">${shot('school-20261219/map-ko.png', t('day_title'), t('day_caption'))}${shot('school-20261219/hw-ko.png', t('homework_title'), t('homework_caption'))}${shot('school-20261219/tip-ko.png', t('support_title'), t('support_caption'))}</div><aside class="fm-teacher"><strong>${t('teacher_label')}</strong><p>${t('planner_teacher')}</p></aside></section>
<section class="fm-world fm-stage" data-fm-section="world" tabindex="-1"><p class="fm-eyebrow">${t('world_eyebrow')}</p><h2>${t('world_heading1')}<br>${t('world_heading2')}</h2><p class="fm-count">${t('scope')}<strong>${t('counts')}</strong></p>${facts(t('world_what'), t('world_why'), t('world_difference'))}<div class="fm-world-main">${shot('world-20261229/world-village.png', t('village_title'), t('village_caption'), 'fm-village')}<div class="fm-rooms"><h3>${t('buildings')}</h3><div class="fm-room-grid">${shot('world-20261229/field-2.png', t('health_title'), t('health_caption'))}${shot('world-20261229/field-4.png', t('science_title'), t('science_caption'))}${shot('world-20261229/field-5.png', t('tech_title'), t('tech_caption'))}</div></div></div><aside class="fm-teacher"><strong>${t('teacher_label')}</strong><p>${t('world_teacher')}</p></aside></section>
<section class="fm-process" tabindex="-1"><p class="fm-eyebrow">${t('process_eyebrow')}</p><h2>${t('process_heading')}</h2><ol>${steps().map(([title, detail], i) => `<li><span class="fm-step-no">0${i + 1}</span><h3>${title}</h3><p>${detail}</p></li>`).join('')}</ol><p class="fm-example"><strong>${t('example_title')}</strong>${t('example')}</p></section>
<section class="fm-handoff"><p class="fm-eyebrow">${t('handoff_eyebrow')}</p><h2>${t('handoff_heading')}</h2><p>${t('handoff')}</p><div class="fm-resource-links"><a href="https://group-member.feel-good.io/login" target="_blank" rel="noopener noreferrer">${t('login')}</a><a href="https://www.feel-good.io/${lang === 'ko' ? '' : (lang === 'zh' ? 'zh-CN' : lang) + '/'}download/" target="_blank" rel="noopener noreferrer">${t('download')}</a></div></section>`;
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
