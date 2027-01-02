// which pictures were drawn before the clip pictures they show existed (or had their present content)?  node qa/stale.mjs > list
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';
const {chromium}=createRequire(process.env.NODE_PATH+'/')('playwright');const types={'.html':'text/html','.json':'application/json','.js':'text/javascript','.woff2':'font/woff2','.jpg':'image/jpeg'};
const srv=http.createServer((q,r)=>{const f=path.join(process.cwd(),decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);
const b=await chromium.launch(),p=await b.newPage();await p.goto(`http://localhost:${srv.address().port}/film.html`);const info=await p.evaluate(()=>window.ready);
const U=await p.evaluate(T=>{const o=[];for(let i=0;i<Math.ceil(T*30);i++){const s=[];for(const r of reels){const f=at8(r.idx(i/30));if(f>=0)s.push(pic(r.name,f))}o.push(s)}return o},info.total);
const M={},mt=f=>M[f]??=(fs.existsSync(f)?fs.statSync(f).mtimeMs:1e15);let R=[];U.forEach((s,i)=>{const f=`out/f/${String(i).padStart(5,'0')}.jpg`;if(!fs.existsSync(f))return;const t=fs.statSync(f).mtimeMs,x=s.filter(u=>mt(u)>t);if(x.length)R.push([i,x[0]])});
fs.writeFileSync('out/stale.json',JSON.stringify(R));const g=[];for(const[i,x]of R){const l=g.at(-1),n=x.split('/')[1];if(l&&i-l[1]<3&&l[2]==n){l[1]=i;l[3]++}else g.push([i,i,n,1])}
console.log(R.length,'pictures');g.forEach(x=>console.log((x[0]/30).toFixed(2),'-',(x[1]/30).toFixed(2),x[2],x[3]));await b.close();srv.close();
