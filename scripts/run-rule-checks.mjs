import { readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { validateRegistry, validateLedger, validateArchivedLedger } from './check-rule-execution.mjs';
import { validateConsolidation } from './check-rule-consolidation.mjs';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const registry = JSON.parse(readFileSync(resolve(root,'docs/rules/registry.json'),'utf8'));
const results = [{ subject:'registry', ...validateRegistry(root,registry) },{subject:'consolidation-originals',...validateConsolidation(root)}];
for (const name of readdirSync(resolve(root,'docs/rules/tasks')).filter(x=>x.endsWith('.json'))) {
  const ledger = JSON.parse(readFileSync(resolve(root,'docs/rules/tasks',name),'utf8'));
  // Archived ledgers are checked against their exact historical Git blobs, not today's rules.
  results.push({ subject:name, ...(ledger.lifecycle==='archived'
    ? validateArchivedLedger(root,`docs/rules/tasks/${name}`,ledger)
    : validateLedger(root,ledger,{complete:ledger.completionRequested === true,registry})) });
}
const testEnv={...process.env};
for(const key of Object.keys(testEnv))if(key.startsWith('GIT_')||key==='FEELGOOD_RULE_GIT_DIR')delete testEnv[key];
const tests = spawnSync(process.execPath,['--test','scripts/test-rule-execution.mjs'],{cwd:root,encoding:'utf8',env:testEnv});
results.push({ subject:'regression-tests',ok:tests.status===0,output:tests.stdout,errors:tests.status===0?[]:[tests.stderr || 'regression failed'] });
console.log(JSON.stringify({ok:results.every(x=>x.ok),results},null,2));
process.exitCode=results.every(x=>x.ok)?0:1;
