import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
const base=path.dirname(fileURLToPath(import.meta.url));
const target=path.resolve(base,'../social-benchmark-20261130/content');
const review=JSON.parse(fs.readFileSync(path.join(base,'ADOPTED_EDITS.json'),'utf8'));
const allowed=new Set(['blog-1.md','blog-2.md','blog-3.md','instagram-1.md','instagram-2.md','instagram-3.md']);
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const planned=new Map(),audit=[];
for(const change of review.changes){
 if(!allowed.has(change.file)||typeof change.before!=='string'||!change.before||typeof change.after!=='string'||!change.after)throw Error('Invalid edit');
 let current=planned.get(change.file)?.after??fs.readFileSync(path.join(target,change.file),'utf8');
 const occurrences=current.split(change.before).length-1;
 if(occurrences!==1)throw Error(`${change.file}: expected one occurrence; got ${occurrences}: ${change.before.slice(0,70)}`);
 const original=planned.get(change.file)?.before??current;
 current=current.replace(change.before,change.after);
 planned.set(change.file,{before:original,after:current});
 audit.push({...change,applied:true});
}
if(planned.size!==6)throw Error('Must apply to all six manuscripts');
for(const [file,{after}] of planned){
 if(!after.includes('AI활용 이미지'))throw Error('Missing disclosure '+file);
 if(!after.includes('창작'))throw Error('Missing fictional-example label '+file);
}
// Validate the entire selected edit set before writing any manuscript.
for(const [file,{after}] of planned)fs.writeFileSync(path.join(target,file),after);
const metrics=[...planned].map(([file,{before,after}])=>({file,beforeSha256:sha(before),afterSha256:sha(after),imageReady:false,published:false}));
fs.writeFileSync(path.join(base,'APPLICATION_AUDIT.json'),JSON.stringify({appliedAt:new Date().toISOString(),baseRemoteCommit:'2a6024e3b0ea209ea28cafb97e8fc5d54728ae17',scope:'Six unpublished manuscripts only',changes:audit,files:metrics},null,2));
console.log(JSON.stringify({filesApplied:planned.size,editsApplied:audit.length}));
