// NODE_PATH=$(npm root -g) node qa_overlap.mjs <from> <to> <step>   Lists the moments where two visible texts lie on top of each other, or the dot lies on a text.
// A new world that opens over the old one is listed too, and is no fault. Run several stretches at the same time.
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';
const require=createRequire(process.env.NODE_PATH+'/');const {chromium}=require('playwright');
const types={'.html':'text/html','.json':'application/json','.woff2':'font/woff2','.jpg':'image/jpeg','.png':'image/png','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{const f=path.join(process.cwd(),path.normalize(decodeURIComponent(q.url.split('?')[0])));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);
const [a,b,st]=process.argv.slice(2).map(Number);
const br=await chromium.launch(),p=await br.newPage({viewport:{width:1920,height:1080}});await p.goto(`http://localhost:${srv.address().port}/film.html`);await p.evaluate(()=>window.ready);
const out=await p.evaluate(async([a,b,st])=>{
  const leaf=[...document.querySelectorAll('body *')].filter(e=>[...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim())&&!['SCRIPT','STYLE'].includes(e.tagName)),res={};
  const op=e=>{let o=1;for(let x=e;x&&x!==document.body;x=x.parentElement){const s=getComputedStyle(x);if(s.display=='none'||s.visibility=='hidden')return 0;o*=+s.opacity;if(o<.12)return 0}return o};
  const box=e=>{const r=document.createRange();r.selectNodeContents(e);const q=r.getBoundingClientRect();return{x:q.left,y:q.top+q.height*.2,r:q.right,b:q.bottom-q.height*.2,w:q.width,h:q.height*.6}};
  const D=document.getElementById('dot');
  for(let t=a;t<b;t+=st){await seek(t);const v=[],q0=D.getBoundingClientRect(),dr=q0.width/2,dx=q0.left+dr,dy=q0.top+dr,dv=op(D)>.5&&dr>17;for(const e of leaf){const o=op(e);if(o<.15)continue;const q=box(e);if(q.w<4||q.r<0||q.x>1920||q.b<0||q.y>1080)continue;v.push({e,o,q,s:e.textContent.trim().slice(0,28)});
      if(dv&&o>.5&&dx+dr*.5>q.x&&dx-dr*.5<q.r&&dy+dr*.5>q.y&&dy-dr*.5<q.b){const k='DOT on '+e.textContent.trim().slice(0,28);(res[k]??={a:t,n:0,m:1}).n++;res[k].z=t}}
    for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++){const A=v[i],B=v[j];if(A.e.contains(B.e)||B.e.contains(A.e))continue;const w=Math.min(A.q.r,B.q.r)-Math.max(A.q.x,B.q.x),h=Math.min(A.q.b,B.q.b)-Math.max(A.q.y,B.q.y);if(w>6&&h>6&&w*h>.06*Math.min(A.q.w*A.q.h,B.q.w*B.q.h)){const k=A.s+' × '+B.s;(res[k]??={a:t,n:0,m:0}).n++;res[k].z=t;res[k].m=Math.max(res[k].m,Math.min(A.o,B.o))}}
  }return res},[a,b,st]);
for(const[k,v]of Object.entries(out))console.log(v.a.toFixed(2),v.z.toFixed(2),'n'+v.n,'o'+v.m.toFixed(2),k);
await br.close();srv.close();
