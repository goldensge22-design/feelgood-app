// No packages or network access. Checks evidence, never grants publication/deployment approval.
import { readFileSync, realpathSync, existsSync } from 'node:fs';
import { resolve, relative, isAbsolute, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

export const sha256 = data => createHash('sha256').update(data).digest('hex');
const requireValue = (ok, message) => { if (!ok) throw new Error(message); };
const list = (x, name) => { requireValue(Array.isArray(x) && x.length > 0, `${name}: nonempty array required`); return x; };
const string = (x, name) => { requireValue(typeof x === 'string' && x.trim().length > 0, `${name}: text required`); return x; };
const unique = (xs, name) => requireValue(new Set(xs).size === xs.length, `${name}: duplicates`);
const inside = (root, path) => {
  safeRelative(path);
  requireValue(!isAbsolute(path) && !path.includes('\\'), `relative POSIX path required: ${path}`);
  const full = resolve(root, path), rel = relative(root, full);
  requireValue(rel && rel !== '..' && !rel.startsWith(`..${process.platform === 'win32' ? '\\' : '/'}`) && !isAbsolute(rel), `path escapes root: ${path}`);
  requireValue(existsSync(full), `missing file: ${path}`);
  const actual = relative(realpathSync(root), realpathSync(full));
  requireValue(actual !== '..' && !actual.startsWith('../') && !actual.startsWith('..\\') && !isAbsolute(actual), `symlink escapes root: ${path}`);
  return full;
};
const safeRelative = path => {
  string(path, 'path');
  requireValue(!isAbsolute(path) && !/^[A-Za-z]:/.test(path) && !path.includes('\\') && !path.split('/').includes('..') && !path.startsWith('/'), `unsafe path: ${path}`);
  return path;
};
const read = (root, path) => typeof root === 'object' ? root.readFile(safeRelative(path)) : readFileSync(inside(root, path));
const pinned = (root, x) => {
  requireValue(/^[a-f0-9]{64}$/.test(x.sha256), `SHA256 required: ${x.path}`);
  const bytes = read(root, x.path);
  requireValue(sha256(bytes) === x.sha256, `stale evidence/source: ${x.path}`);
  return bytes;
};

export function imageSize(bytes) {
  // PNG and JPEG only: unsupported formats fail, never silently pass.
  if (bytes.length >= 24 && bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])) && bytes.toString('ascii',12,16) === 'IHDR')
    return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
  if (bytes[0] === 255 && bytes[1] === 216) {
    let pos = 2;
    while (pos + 4 <= bytes.length) {
      requireValue(bytes[pos++] === 255, 'invalid JPEG marker');
      while (bytes[pos] === 255) pos++;
      const marker = bytes[pos++];
      if (marker === 217 || marker === 218) break;
      if (marker === 1 || (marker >= 208 && marker <= 215)) continue;
      const length = bytes.readUInt16BE(pos);
      requireValue(length >= 2 && pos + length <= bytes.length, 'invalid JPEG segment');
      if ([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker)) {
        requireValue(length >= 8, 'invalid JPEG SOF');
        return [bytes.readUInt16BE(pos + 5), bytes.readUInt16BE(pos + 3)];
      }
      pos += length;
    }
  }
  throw new Error('unsupported or invalid image; use PNG/JPEG or an explicit manual check');
}

export function validateLedger(root, ledger, { complete = false, registry } = {}) {
  const errors = [], pending = [], checked = [];
  const check = (id, fn) => { try { fn(); checked.push(id); } catch (e) { errors.push(`${id}: ${e.message}`); } };
  check('schema', () => {
    requireValue(ledger.schemaVersion === 1, 'schemaVersion must be 1');
    string(ledger.taskId, 'taskId'); string(ledger.scope, 'scope'); string(ledger.owner, 'owner');
    list(ledger.rules, 'rules'); list(ledger.checks, 'checks');
    unique(ledger.rules.map(x => x.id), 'rule IDs'); unique(ledger.checks.map(x => x.id), 'check IDs');
    requireValue(ledger.completionRequested === undefined || typeof ledger.completionRequested === 'boolean', 'completionRequested must be boolean');
    requireValue(ledger.lifecycle === undefined || ['active','archived'].includes(ledger.lifecycle), 'invalid lifecycle');
    if (registry) for (const entry of registry.entries.filter(x=>x.mandatoryForAllTasks))
      requireValue(ledger.rules.some(x=>x.path===entry.path), `mandatory rule missing: ${entry.path}`);
  });
  if (errors.length) return { ok: false, errors, pending, checked };
  for (const rule of ledger.rules) check(`rule:${rule.id}`, () => {
    string(rule.id, 'id'); string(rule.version, 'version');
    const source = pinned(root, rule).toString('utf8');
    string(rule.anchor, 'anchor'); requireValue(source.includes(rule.anchor), 'source does not contain version/anchor');
    requireValue(source.includes(rule.version), 'version is not in source');
    requireValue(ledger.checks.some(x => x.ruleIds?.includes(rule.id)), 'no checks cover this rule');
  });
  for (const rule of ledger.excludedRules ?? []) check(`excluded-rule:${rule.path}`, () => {
    string(rule.reason, 'exclusion reason'); string(rule.decidedBy, 'exclusion decision owner');
    pinned(root, rule);
    requireValue(!ledger.rules.some(x=>x.path===rule.path), 'rule is both applied and excluded');
    requireValue(!registry?.entries.some(x=>x.path===rule.path&&x.mandatoryForAllTasks), 'mandatory common rule cannot be excluded');
  });
  for (const item of ledger.checks) check(`check:${item.id}`, () => {
    string(item.id, 'id'); string(item.owner, 'owner'); string(item.stage, 'stage'); string(item.method, 'method');
    list(item.ruleIds, 'ruleIds').forEach(id => requireValue(ledger.rules.some(x => x.id === id), `unknown rule ${id}`));
    requireValue(['pending','pass','fail','unverified','approval-pending','excluded'].includes(item.status), 'unknown status');
    if (item.status === 'excluded') { string(item.reason, 'exclusion reason'); return; }
    if (item.status !== 'pass') { pending.push(`${item.id}:${item.status}`); return; }
    list(item.evidence, 'pass evidence').forEach(x => pinned(root, x));
    const a = item.assertion;
    requireValue(a && typeof a === 'object', 'assertion required');
    const input = path => {
      const evidence = item.evidence.find(x => x.path === path);
      requireValue(evidence, `assertion input is not pinned as evidence: ${path}`);
      return pinned(root, evidence);
    };
    const expectedBasis = values => {
      const basis = a.expectedBasis;
      requireValue(basis && typeof basis === 'object', 'expectedBasis required');
      const rule = ledger.rules.find(x=>x.id===basis.ruleId);
      requireValue(rule && item.ruleIds.includes(rule.id), 'expectation must reference a covered rule');
      const text = pinned(root,rule).toString('utf8'); string(basis.anchor, 'expectation anchor');
      requireValue(text.includes(basis.anchor), 'expectation anchor not found in rule');
      const tokens = basis.anchor.match(/[A-Za-z]+(?:-[A-Za-z]+)?|\d+/g) ?? [];
      for (const value of values) requireValue(tokens.includes(String(value)), `expected value ${value} not present in rule anchor`);
    };
    switch (a.type) {
      case 'manual':
        string(a.reviewer, 'reviewer'); string(a.reviewedAt, 'reviewedAt');
        requireValue(Number.isFinite(Date.parse(a.reviewedAt)), 'invalid review time');
        string(a.result, 'manual result');
        // Manual evidence only attests the recorded review, not its truth or independence.
        list(a.subjects, 'reviewed subjects').forEach(x => pinned(root, x));
        break;
      case 'file-count': {
        list(a.files, 'files'); unique(a.files, 'files');
        requireValue(Number.isInteger(a.expected) && a.expected >= 0, 'expected count required');
        expectedBasis([a.expected]);
        a.files.forEach(x => input(x));
        requireValue(a.files.length === a.expected, `count ${a.files.length} != ${a.expected}`); break;
      }
      case 'required-text': {
        const text = input(a.path).toString('utf8');
        list(a.required, 'required text').forEach(x => { string(x, 'required text'); requireValue(text.includes(x), `missing required text: ${x}`); });
        requireValue(a.forbidden === undefined || Array.isArray(a.forbidden), 'forbidden must be an array');
        for (const x of a.forbidden ?? []) { string(x, 'forbidden text'); requireValue(!text.includes(x), `obsolete text remains: ${x}`); }
        break;
      }
      case 'locales': {
        const actual = JSON.parse(input(a.path).toString('utf8'));
        const keys = Array.isArray(actual) ? actual : Object.keys(actual);
        list(a.expected, 'expected locales'); unique(a.expected, 'expected locales');
        expectedBasis(a.expected);
        requireValue(keys.every(x => typeof x === 'string'), 'locale list must contain strings'); unique(keys, 'actual locales');
        requireValue(JSON.stringify([...keys].sort()) === JSON.stringify([...a.expected].sort()), 'locale set differs'); break;
      }
      case 'image-dimensions': {
        requireValue(Number.isInteger(a.width) && a.width > 0 && Number.isInteger(a.height) && a.height > 0, 'positive dimensions required');
        expectedBasis([a.width,a.height]);
        const [w,h] = imageSize(input(a.path));
        requireValue(w === a.width && h === a.height, `image ${w}x${h} != ${a.width}x${a.height}`); break;
      }
      default: throw new Error(`unsupported assertion: ${a.type}`);
    }
  });
  if (complete && pending.length) errors.push(`completion blocked: ${pending.join(', ')}`);
  if (complete) for (const rule of ledger.rules) if (!ledger.checks.some(x=>x.status==='pass'&&x.ruleIds.includes(rule.id)))
    errors.push(`no evidence-bearing pass for applied rule: ${rule.id}; use excludedRules for inapplicable rules`);
  return { ok: errors.length === 0, complete: errors.length === 0 && pending.length === 0, errors, pending, checked };
}

export function validateRegistry(root, registry) {
  const errors = [], checked = [];
  if (new Set(registry.entries?.map(x=>x.path)).size !== registry.entries?.length) errors.push('duplicate registry paths');
  for (const entry of registry.entries ?? []) {
    try {
      requireValue(['active','reference','uncertain','retired'].includes(entry.status), 'invalid classification');
      string(entry.reason, 'classification reason');
      safeRelative(entry.path);
      if (entry.status === 'retired') {
        requireValue(!existsSync(resolve(root, entry.path)), 'retired source still exists');
        list(entry.replacements, 'replacements').forEach(p => read(root, p));
      } else {
        const body = pinned(root, entry).toString('utf8');
        if (entry.status === 'active') {
          string(entry.version, 'version'); string(entry.anchor, 'anchor');
          requireValue(body.includes(entry.anchor), 'missing active anchor');
          requireValue(entry.version === 'unversioned' || body.includes(entry.version), 'registered version is not in source');
          for (const p of entry.dependencies ?? []) read(root, p);
          for (const p of entry.retiredReferences ?? []) requireValue(!body.includes(p), `active reference to retired file: ${p}`);
        }
      }
      checked.push(entry.path);
    } catch(e) { errors.push(`${entry.path}: ${e.message}`); }
  }
  if (!registry.entries?.length) errors.push('empty registry');
  for(const entry of registry.externalActiveSources ?? []) {
    try { string(entry.reason,'external active scope reason'); read(root,entry.path); checked.push(entry.path); }
    catch(e) { errors.push(`${entry.path}: ${e.message}`); }
  }
  return { ok: errors.length === 0, errors, checked };
}

export function validateArchivedLedger(root, path, ledger) {
  try {
    requireValue(/^[a-f0-9]{40}$/.test(ledger.sourceCommit), 'archive requires an exact sourceCommit');
    const gitDir=existsSync(resolve(root,'.git')) ? undefined : process.env.FEELGOOD_RULE_GIT_DIR;
    const reader={readFile:p=>execFileSync('git',[...(gitDir?[`--git-dir=${gitDir}`]:[]),'show',`${ledger.sourceCommit}:${safeRelative(p)}`],{cwd:root,maxBuffer:16*1024*1024})};
    const original=JSON.parse(read(reader,path).toString('utf8'));
    const current={...ledger}; delete current.sourceCommit; delete current.lifecycle;
    const recorded={...original}; delete recorded.sourceCommit; delete recorded.lifecycle;
    requireValue(JSON.stringify(current)===JSON.stringify(recorded), 'archived ledger differs from its recorded commit');
    const registry=JSON.parse(read(reader,'docs/rules/registry.json').toString('utf8'));
    return validateLedger(reader,original,{complete:original.completionRequested===true,registry});
  } catch(e) { return {ok:false,errors:[e.message],pending:[],checked:[]}; }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const args = process.argv.slice(2), root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
    const flag = args.includes('--registry') ? '--registry' : '--ledger';
    const path = args[args.indexOf(flag) + 1];
    requireValue(args.includes(flag) && path, 'usage: --registry file | --ledger file [--complete]');
    const value = JSON.parse(read(root, path).toString('utf8'));
    const registry=JSON.parse(read(root,'docs/rules/registry.json').toString('utf8'));
    const result = flag === '--registry' ? validateRegistry(root, value) : value.lifecycle==='archived' ? validateArchivedLedger(root,path,value) : validateLedger(root, value, { complete: args.includes('--complete'), registry });
    console.log(JSON.stringify(result, null, 2)); process.exitCode = result.ok ? 0 : 1;
  } catch(e) { console.error(e.message); process.exitCode = 2; }
}
