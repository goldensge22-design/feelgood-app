import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
const digest=(data,algorithm='sha256')=>createHash(algorithm).update(data).digest('hex');
export function validateConsolidation(root) {
  const errors=[],checked=[];
  try {
    const record=JSON.parse(readFileSync(resolve(root,'docs/rules/consolidation-20261206.json'),'utf8'));
    const before=readFileSync(resolve(root,record.baseline.path));
    if(digest(before)!==record.baseline.sha256)throw Error('original MASTER SHA256 differs');
    if(digest(Buffer.concat([Buffer.from(`blob ${before.length}\0`),before]),'sha1')!==record.baseline.gitBlob)throw Error('original MASTER Git blob differs');
    for(const piece of record.pieces) {
      let text=readFileSync(resolve(root,piece.path),'utf8');
      const marker=piece.path.endsWith('DOMAIN_RULES.md')?'SNS의 구체적인 분야':'## ';
      const start=text.indexOf(marker);if(start<0)throw Error(`source section missing: ${piece.path}`);
      text=text.slice(start).replace(/\]\(\.\.\//g,'](docs/');
      for(const change of (record.supersededClauses??[]).filter(x=>x.path===piece.path))text=text.replace(change.replacement,change.old);
      if(digest(text)!==piece.sourceTextSha256||!before.toString('utf8').includes(text))throw Error(`preserved section differs: ${piece.path}`);
      checked.push(piece.path);
    }
    for(const change of record.supersededClauses??[]) {
      const text=readFileSync(resolve(root,change.path),'utf8');
      if(!text.includes(change.replacement)||text.includes(change.old))throw Error(`superseded clause reintroduced: ${change.path}`);
      checked.push(`${change.path}:superseded-clause`);
    }
  } catch(e) {errors.push(e.message);}
  return {ok:errors.length===0,errors,checked};
}
