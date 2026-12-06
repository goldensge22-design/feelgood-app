import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
const dest=resolve(process.argv[2]);
const staged = path => execFileSync('git',['show',`:${path}`],{maxBuffer:16*1024*1024});
const registry=JSON.parse(staged('docs/rules/registry.json'));
const files=new Set(['AGENTS.md','docs/rules/registry.json','scripts/run-rule-checks.mjs','scripts/check-rule-execution.mjs','scripts/check-rule-consolidation.mjs','scripts/test-rule-execution.mjs','docs/rules/consolidation-20261206.json']);
for(const x of registry.entries) if(x.status!=='retired') { files.add(x.path); for(const p of x.dependencies??[])files.add(p); }
for(const x of registry.externalActiveSources??[])files.add(x.path);
const taskPaths=execFileSync('git',['ls-files','--cached','-z','--','docs/rules/tasks'],{encoding:'utf8'}).split('\0').filter(x=>x.endsWith('.json'));
for(const p of taskPaths) {
  files.add(p); const l=JSON.parse(staged(p));
  for(const x of l.rules??[])files.add(x.path);
  for(const c of l.checks??[]) { for(const e of c.evidence??[])files.add(e.path); for(const e of c.assertion?.subjects??[])files.add(e.path); }
}
for(const p of files) {
  if(p.startsWith('/')||/^[A-Za-z]:/.test(p)||p.split('/').includes('..')||p.includes('\\')) throw Error(`unsafe staged path: ${p}`);
}
mkdirSync(dest,{recursive:true});
execFileSync('git',['checkout-index','--stdin',`--prefix=${dest.replaceAll('\\','/')}/`],{input:[...files].join('\n')+'\n'});
// Force a registry's retired-file reintroduction into the snapshot so it cannot evade detection.
for(const e of registry.entries.filter(x=>x.status==='retired')) {
  const present=execFileSync('git',['ls-files','--cached','--',e.path],{encoding:'utf8'}).trim();
  if(present)execFileSync('git',['checkout-index',`--prefix=${dest.replaceAll('\\','/')}/`,'--',e.path]);
}
const gitDir=execFileSync('git',['rev-parse','--absolute-git-dir'],{encoding:'utf8'}).trim();
execFileSync(process.execPath,[resolve(dest,'scripts/run-rule-checks.mjs')],{stdio:'inherit',env:{...process.env,FEELGOOD_RULE_GIT_DIR:gitDir}});
