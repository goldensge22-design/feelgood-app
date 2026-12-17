(function () {
  const mount = document.getElementById('planner-result-flow');
  if (!mount) return;
  function render() {
    const locale = document.documentElement.lang;
    const strings = window.LANG && window.LANG[locale];
    if (!strings) return;
    const el = (tag, className, key) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (key) node.textContent = strings[key];
      return node;
    };
    mount.replaceChildren();
    mount.lang = locale;
    mount.dir = document.documentElement.dir || 'ltr';
    mount.append(el('p', 'pfs-kicker', 'pfs_kicker'), el('h2', 'pfs-title', 'pl20_motto'), el('p', 'pfs-lead', 'pl20_intro'));
    const steps = el('ol', 'pfs-steps');
    for (let n = 1; n <= 4; n++) {
      const card = el('li', 'pfs-step');
      const number = el('span', 'pfs-number');
      number.textContent = new Intl.NumberFormat(locale, {minimumIntegerDigits: 2, useGrouping: false}).format(n);
      card.append(number, el('h3', '', 'pfs_s' + n), el('p', '', 'pfs_b' + n));
      steps.append(card);
    }
    mount.append(steps);
    const example = el('div', 'pfs-example');
    const text = el('div', 'pfs-example-copy');
    text.append(el('p', 'pfs-example-label', 'pfs_example'), el('blockquote', '', 'pl20_example'), el('p', 'pfs-context', 'pfs_context'));
    if (locale === 'ko') {
      const figure = el('figure', 'pfs-report');
      const image = el('img');
      image.src = 'proposal/planner-flow-20261217/report-example.png';
      image.alt = strings.pfs_example;
      image.width = 665;
      image.height = 352;
      image.loading = 'lazy';
      figure.append(image);
      example.append(figure);
    }
    example.append(text);
    mount.append(example);
    const benefits = el('ul', 'pfs-benefits');
    for (let n = 1; n <= 3; n++) benefits.append(el('li', '', 'pfs_v' + n));
    mount.append(benefits);
    const uses = el('div', 'pfs-uses');
    for (const key of ['pl20_school', 'pl20_univ', 'pl20_biz']) uses.append(el('p', '', key));
    mount.append(uses, el('p', 'pfs-goal', 'pl20_goal'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render, {once: true});
  else render();
  new MutationObserver(render).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
})();
