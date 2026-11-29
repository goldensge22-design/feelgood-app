const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const out = path.resolve(__dirname, '../output/c-restore-nuvia-planner-20261129');
const records = JSON.parse(fs.readFileSync(path.join(out, 'restoration.json'), 'utf8').replace(/^\uFEFF/, ''));
const excluded = new Set(['.git', 'node_modules', '.qa', 'qa-results', '.next']);
function walk(root, relative = '', result = []) {
  for (const item of fs.readdirSync(path.join(root, relative), { withFileTypes: true })) {
    if (excluded.has(item.name)) continue;
    const rel = path.join(relative, item.name);
    if (item.isSymbolicLink()) throw new Error(`Unexpected source link: ${rel}`);
    if (item.isDirectory()) walk(root, rel, result);
    else if (item.isFile()) result.push(rel);
  }
  return result;
}
function hash(file) { return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'); }
const results = [];
for (const record of records) {
  const files = walk(record.Source);
  const failures = [];
  for (const relative of files) {
    const dest = path.join(record.Destination, relative);
    if (!fs.existsSync(dest) || hash(path.join(record.Source, relative)) !== hash(dest)) failures.push(relative);
  }
  results.push({ name: record.Name, source: record.Source, destination: record.Destination, files: files.length, sha256Mismatches: failures });
  console.log(`${record.Name}: ${files.length} files, ${failures.length} SHA256 mismatches`);
}
fs.writeFileSync(path.join(out, 'source-sha256-verification.json'), JSON.stringify(results, null, 2));
if (results.some(r => r.sha256Mismatches.length)) process.exitCode = 1;
