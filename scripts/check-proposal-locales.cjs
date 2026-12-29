// Run from the repository root: node scripts/check-proposal-locales.cjs
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const expected = ['ko','en','zh','mn','th','vi','ja','ar','ru','km','zh-TW','es','fr','it','az','ms'];
const context = vm.createContext({window: {}, document: {currentScript: {src: 'https://example.test/proposal-v2/i18n/manifest.js', dataset: {}}, write() {}}, URL});
vm.runInContext(fs.readFileSync('proposal-v2/i18n/manifest.js','utf8'), context);
assert.deepEqual(Array.from(context.window.PROPOSAL_I18N_CONFIG.languages, l => l.code), expected);
let keys;
for (const directory of ['proposal/i18n','proposal-v2/i18n']) {
  context.window.LANG = {};
  for (const code of expected) {
    vm.runInContext(fs.readFileSync(`${directory}/${code}.js`, 'utf8'), context);
    vm.runInContext(fs.readFileSync(`proposal/future-me/i18n/${code}.js`, 'utf8'), context);
    const strings = context.window.LANG[code].institution;
    keys ||= Object.keys(strings).sort();
    assert.deepEqual(Object.keys(strings).sort(), keys, `${code}: missing institutional keys`);
    for (const [key,value] of Object.entries(strings)) {
      assert.equal(typeof value, 'string', `${code}.${key}`);
      assert(value.trim(), `${code}.${key}: empty`);
      if (code !== 'ko') assert(!/[가-힣]/.test(value), `${code}.${key}: Korean copy`);
    }
    for (const key of ['counts','world_what']) {
      assert(/\b81\b/.test(strings[key]) && /\b362\b/.test(strings[key]), `${code}.${key}: career counts`);
    }
    const steps = Array.from({length:5},(_,i)=>strings[`step${i+1}`]);
    assert.equal(new Set(steps).size, 5, `${code}: distinct steps`);
    let previous = -1;
    for (const step of steps) {
      const position = strings.world_difference.toLocaleLowerCase(code).indexOf(step.toLocaleLowerCase(code));
      assert(position > previous, `${code}: mission step order`);
      previous = position;
    }
  }
}
console.log(`PASS: ${expected.length} languages, ${keys.length} institutional strings each, both locale directories, career counts and five-step order.`);
