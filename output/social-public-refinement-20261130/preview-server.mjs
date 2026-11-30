import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/,'$1')));
http.createServer((req,res)=>{
 const target=path.resolve(root,'.'+decodeURIComponent((req.url||'/').split('?')[0]));
 if(!target.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
 try{const ext=path.extname(target);res.setHeader('Content-Type',ext==='.html'?'text/html; charset=utf-8':ext==='.png'?'image/png':'text/plain; charset=utf-8');res.end(fs.readFileSync(target));}catch{res.writeHead(404);res.end('Not found');}
}).listen(8766,'127.0.0.1',()=>console.log('Public draft preview on http://127.0.0.1:8766'));
