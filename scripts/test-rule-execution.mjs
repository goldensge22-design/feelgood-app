import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync, rmSync, mkdirSync, copyFileSync, symlinkSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';
import { validateLedger, validateRegistry, validateArchivedLedger, sha256, imageSize } from './check-rule-execution.mjs';
const basis = {ruleId:'r',anchor:'v1 approved rule: 2 files; ko en; image 1080 1350'};

function fixture(fn) {
  const root = mkdtempSync(join(tmpdir(), 'feelgood-rule-test-'));
  // A pre-commit hook inherits the caller's index and Git directory. Never reuse them in a throwaway test repo.
  const keys=['GIT_INDEX_FILE','GIT_DIR','GIT_WORK_TREE','GIT_COMMON_DIR','GIT_OBJECT_DIRECTORY','GIT_ALTERNATE_OBJECT_DIRECTORIES','GIT_PREFIX','FEELGOOD_RULE_GIT_DIR'];
  const saved=Object.fromEntries(keys.map(k=>[k,process.env[k]]));for(const k of keys)delete process.env[k];
  try {
    writeFileSync(join(root,'rule.md'), 'v1 approved rule: 2 files; ko en; image 1080 1350');
    writeFileSync(join(root,'proof.txt'), 'checked AI활용 이미지');
    const pin = path => ({ path, sha256: sha256(readFileSync(join(root,path))) });
    const ledger = { schemaVersion:1, taskId:'fixture', scope:'synthetic', owner:'test', rules:[{ id:'r',version:'v1',anchor:'v1',...pin('rule.md') }], checks:[{id:'c',owner:'test',stage:'review',method:'text',ruleIds:['r'],status:'pass',evidence:[pin('proof.txt')],assertion:{type:'required-text',path:'proof.txt',required:['AI활용 이미지']}}] };
    fn(root,ledger,pin);
  } finally { rmSync(root,{recursive:true,force:true});for(const k of keys)if(saved[k]===undefined)delete process.env[k];else process.env[k]=saved[k]; }
}
test('valid evidence passes', () => fixture((root,l) => assert.equal(validateLedger(root,l,{complete:true}).ok,true)));
test('missing evidence blocks pass', () => fixture((root,l) => { l.checks[0].evidence=[]; assert.equal(validateLedger(root,l,{complete:true}).ok,false); }));
test('stale evidence blocks pass', () => fixture((root,l) => { writeFileSync(join(root,'proof.txt'),'changed'); assert.equal(validateLedger(root,l).ok,false); }));
test('changed rule invalidates prior result', () => fixture((root,l) => { writeFileSync(join(root,'rule.md'),'v2'); assert.equal(validateLedger(root,l).ok,false); }));
test('unverified blocks completion but draft remains usable', () => fixture((root,l) => { l.checks[0].status='unverified'; assert.equal(validateLedger(root,l).ok,true); assert.equal(validateLedger(root,l,{complete:true}).ok,false); }));
test('uncovered rules and duplicate checks fail', () => fixture((root,l) => { l.rules[0].id='other'; assert.equal(validateLedger(root,l).ok,false); l.checks.push(l.checks[0]); assert.equal(validateLedger(root,l).ok,false); }));
test('required and forbidden text enforced', () => fixture((root,l) => { l.checks[0].assertion.forbidden=['AI활용 이미지']; assert.equal(validateLedger(root,l).ok,false); l.checks[0].assertion={type:'required-text',path:'proof.txt',required:['absent']}; assert.equal(validateLedger(root,l).ok,false); }));
test('count cannot count same file twice', () => fixture((root,l) => { l.checks[0].assertion={type:'file-count',files:['proof.txt','proof.txt'],expected:2}; assert.equal(validateLedger(root,l).ok,false); }));
test('exact locale set rejects missing or duplicate locales', () => fixture((root,l,pin) => { writeFileSync(join(root,'locales.json'),'["ko","en"]'); l.checks[0].evidence.push(pin('locales.json')); l.checks[0].assertion={type:'locales',path:'locales.json',expected:['ko','en'],expectedBasis:basis}; assert.equal(validateLedger(root,l).ok,true); l.checks[0].assertion.expected=['ko','en','ja']; assert.equal(validateLedger(root,l).ok,false); writeFileSync(join(root,'locales.json'),'["ko","ko"]'); l.checks[0].evidence[1]=pin('locales.json'); assert.equal(validateLedger(root,l).ok,false); }));
test('PNG dimensions and unsupported formats', () => fixture((root,l,pin) => {
  const b=Buffer.alloc(24); Buffer.from([137,80,78,71,13,10,26,10]).copy(b); b.write('IHDR',12); b.writeUInt32BE(1080,16); b.writeUInt32BE(1350,20);
  writeFileSync(join(root,'image.png'),b); l.checks[0].evidence.push(pin('image.png')); l.checks[0].assertion={type:'image-dimensions',path:'image.png',width:1080,height:1350,expectedBasis:basis}; assert.equal(validateLedger(root,l).ok,true);
  l.checks[0].assertion.width=100; assert.equal(validateLedger(root,l).ok,false); assert.throws(()=>imageSize(Buffer.from('not image')));
}));
test('JPEG dimensions', () => {
  const b=Buffer.from([255,216,255,192,0,8,8,5,70,4,56,0,255,217]); assert.deepEqual(imageSize(b),[1080,1350]);
});
test('manual review requires reviewer time and pinned final asset', () => fixture((root,l,pin) => {
  l.checks[0].assertion={type:'manual',reviewer:'Codex',reviewedAt:'2026-12-06T12:00:00+09:00',result:'Synthetic review',subjects:[pin('proof.txt')]}; assert.equal(validateLedger(root,l).ok,true);
  l.checks[0].assertion.subjects=[]; assert.equal(validateLedger(root,l).ok,false);
}));
test('path traversal rejected', () => fixture((root,l) => { l.checks[0].evidence[0].path='../outside'; assert.equal(validateLedger(root,l).ok,false); }));
test('retired rule cannot be reintroduced', () => fixture((root,l) => {
  const registry={entries:[{path:'old.md',status:'retired',reason:'replaced',replacements:['rule.md']}]}; assert.equal(validateRegistry(root,registry).ok,true); writeFileSync(join(root,'old.md'),'old'); assert.equal(validateRegistry(root,registry).ok,false);
}));
test('all-excluded applied rules cannot complete without evidence', () => fixture((root,l) => {
  l.checks[0].status='excluded'; assert.equal(validateLedger(root,l,{complete:true}).ok,false);
  l.checks[0].reason='not applicable'; assert.equal(validateLedger(root,l,{complete:true}).ok,false);
}));
test('uncovered rule fails independently from unknown rule ID', () => fixture((root,l) => {
  l.rules.push({...l.rules[0],id:'uncovered'}); const r=validateLedger(root,l);
  assert.equal(r.ok,false); assert.ok(r.errors.some(x=>x.includes('no checks cover')));
}));
test('mandatory rule omission blocks draft and completion', () => fixture((root,l) => {
  const registry={entries:[{path:'reporting.md',mandatoryForAllTasks:true}]};
  assert.equal(validateLedger(root,l,{registry}).ok,false);
}));
test('version must be present in pinned rule source', () => fixture((root,l) => { l.rules[0].version='v9'; assert.equal(validateLedger(root,l).ok,false); }));
test('expected count must come from linked rule anchor', () => fixture((root,l,pin) => {
  l.checks[0].evidence.push(pin('rule.md')); l.checks[0].assertion={type:'file-count',files:['proof.txt','rule.md'],expected:2,expectedBasis:basis};
  assert.equal(validateLedger(root,l).ok,true); l.checks[0].assertion.expectedBasis={ruleId:'r',anchor:'v1 approved rule'}; assert.equal(validateLedger(root,l).ok,false);
}));
test('registry active version, anchor, dependencies and retired references', () => fixture((root,l,pin) => {
  const e={status:'active',reason:'approved',version:'v1',anchor:'v1',...pin('rule.md')}; const r={entries:[e]};
  assert.equal(validateRegistry(root,r).ok,true); e.version='v9'; assert.equal(validateRegistry(root,r).ok,false); e.version='v1';
  e.anchor='absent'; assert.equal(validateRegistry(root,r).ok,false); e.anchor='v1';
  e.dependencies=['absent.md']; assert.equal(validateRegistry(root,r).ok,false); e.dependencies=[];
  e.retiredReferences=['approved rule']; assert.equal(validateRegistry(root,r).ok,false);
}));
test('absolute paths and backslashes fail', () => fixture((root,l) => {
  for(const path of ['/etc/passwd','C:/outside.txt','..\\outside.txt']){l.checks[0].evidence[0].path=path; assert.equal(validateLedger(root,l).ok,false);}
}));
test('symlink cannot escape root', t => fixture((root,l) => {
  const outside=join(tmpdir(),'feelgood-outside-'+Date.now()+'.txt');writeFileSync(outside,'outside');
  try { try { symlinkSync(outside,join(root,'link.txt')); } catch { t.skip('symlink creation unavailable'); return; }
    l.checks[0].evidence=[{path:'link.txt',sha256:sha256('outside')}];assert.equal(validateLedger(root,l).ok,false);
  } finally { rmSync(outside,{force:true}); }
}));

function gitFixture(fn) { fixture((root,l,pin) => {
  const write=(p,text)=>{mkdirSync(join(root,p,'..'),{recursive:true});writeFileSync(join(root,p),text);};
  mkdirSync(join(root,'scripts'));mkdirSync(join(root,'docs/rules/tasks'),{recursive:true});
  for(const p of ['check-rule-execution.mjs','check-staged-rules.mjs','check-rule-consolidation.mjs'])copyFileSync(fileURLToPath(new URL(p,import.meta.url)),join(root,'scripts',p));
  write('docs/rules/consolidation-20261206.json','{}');
  write('scripts/test-rule-execution.mjs','// staged fixture');
  write('scripts/run-rule-checks.mjs',"import fs from 'node:fs'; import {validateLedger,validateRegistry} from './check-rule-execution.mjs'; const root=new URL('../',import.meta.url).pathname; const r=JSON.parse(fs.readFileSync(new URL('../docs/rules/registry.json',import.meta.url))); const l=JSON.parse(fs.readFileSync(new URL('../docs/rules/tasks/test.json',import.meta.url))); const base=process.platform==='win32'?decodeURIComponent(root.slice(1)):decodeURIComponent(root); process.exitCode=validateRegistry(base,r).ok&&validateLedger(base,l,{complete:true,registry:r}).ok?0:1;");
  const registry={entries:[{status:'active',version:'v1',anchor:'v1',reason:'fixture',...pin('rule.md')},{path:'old.md',status:'retired',reason:'retired',replacements:['rule.md']}]};
  write('docs/rules/registry.json',JSON.stringify(registry)); l.completionRequested=true; write('docs/rules/tasks/test.json',JSON.stringify(l));
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',stdio:['pipe','pipe','pipe']}).trim();
  git('init','-q');git('config','core.autocrlf','false');git('add','.');
  fn(root,l,git,write);
}); }
test('CLI returns nonzero on missing evidence and pending completion', () => gitFixture((root,l,git,write) => {
  const cli=()=>spawnSync(process.execPath,['scripts/check-rule-execution.mjs','--ledger','docs/rules/tasks/test.json','--complete'],{cwd:root,encoding:'utf8'}).status;
  assert.equal(cli(),0); l.checks[0].status='unverified';write('docs/rules/tasks/test.json',JSON.stringify(l));assert.equal(cli(),1);
  l.checks[0].status='pass';l.checks[0].evidence=[];write('docs/rules/tasks/test.json',JSON.stringify(l));assert.equal(cli(),1);
}));
test('archived completed ledger uses historical Git blobs', () => gitFixture((root,l,git,write) => {
  git('-c','user.name=Rule Test','-c','user.email=rule-test@example.invalid','commit','-qm','fixture'); const commit=git('rev-parse','HEAD');
  write('rule.md','v2 updated'); const archived={...l,lifecycle:'archived',sourceCommit:commit};
  assert.equal(validateArchivedLedger(root,'docs/rules/tasks/test.json',archived).ok,true);
  archived.scope='tampered';assert.equal(validateArchivedLedger(root,'docs/rules/tasks/test.json',archived).ok,false);
}));
test('staged snapshot rejects stale sources and retired file reintroduction', () => gitFixture((root,l,git,write) => {
  // check-staged requires this filename; fixture content is immaterial to its validator stub.
  write('AGENTS.md','fixture');git('add','.');
  const dest=join(root,'snapshot');const run=()=>spawnSync(process.execPath,['scripts/check-staged-rules.mjs',dest],{cwd:root,encoding:'utf8'}).status;
  assert.equal(run(),0);rmSync(dest,{recursive:true,force:true});
  write('rule.md','v2 staged stale');git('add','rule.md');write('rule.md','v1 approved rule: 2 files; ko en; image 1080 1350');
  assert.notEqual(run(),0);rmSync(dest,{recursive:true,force:true});git('add','rule.md');
  write('old.md','old');git('add','old.md');assert.notEqual(run(),0);
}));
test('fixture Git operations preserve an inherited caller index', () => {
  const previous=process.env.GIT_INDEX_FILE;const hostile=join(tmpdir(),'feelgood-caller-'+Date.now()+'.index');process.env.GIT_INDEX_FILE=hostile;
  try {gitFixture((root,l,git)=>{git('status','--porcelain');});assert.equal(existsSync(hostile),false);}
  finally {if(previous===undefined)delete process.env.GIT_INDEX_FILE;else process.env.GIT_INDEX_FILE=previous;}
});
test('absolute caller Git directory, index, config and HEAD are preserved', () => gitFixture((root,l,git) => {
  git('-c','user.name=Rule Test','-c','user.email=rule-test@example.invalid','commit','-qm','outer fixture');
  const state=()=>({head:git('rev-parse','HEAD'),index:sha256(readFileSync(join(root,'.git/index'))),config:sha256(readFileSync(join(root,'.git/config')))});
  const before=state();const keys=['GIT_DIR','GIT_WORK_TREE','GIT_INDEX_FILE'];const saved=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
  process.env.GIT_DIR=join(root,'.git');process.env.GIT_WORK_TREE=root;process.env.GIT_INDEX_FILE=join(root,'.git/index');
  try {gitFixture((inner,ledger,innerGit)=>{innerGit('-c','user.name=Rule Test','-c','user.email=rule-test@example.invalid','commit','-qm','inner fixture');});assert.deepEqual(state(),before);}
  finally {for(const k of keys)if(saved[k]===undefined)delete process.env[k];else process.env[k]=saved[k];}
}));
