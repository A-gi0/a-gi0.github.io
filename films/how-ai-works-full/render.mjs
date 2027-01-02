// node render.mjs [stills t1 t2 …] | [tween] | [from to outDir]   Renders film.html frame by frame with headless Chromium.
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';
const require=createRequire(process.env.NODE_PATH?process.env.NODE_PATH+'/':import.meta.url);const {chromium}=require('playwright');
const types={'.html':'text/html','.json':'application/json','.woff2':'font/woff2','.jpg':'image/jpeg','.png':'image/png','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{const f=path.join(process.cwd(),path.normalize(decodeURIComponent(q.url.split('?')[0])));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);
const port=srv.address().port,args=process.argv.slice(2);
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});
let lost=0;p.on('console',m=>{if(m.type()!=='error'||m.text().includes('404'))return;console.error(m.text());if(m.text().startsWith('missing'))lost++});p.on('pageerror',e=>{console.error('PAGE',e.message);process.exitCode=1});
await p.goto(`http://localhost:${port}/film.html`);const info=await p.evaluate(()=>window.ready);
fs.writeFileSync('events.json',JSON.stringify(info));fs.mkdirSync('out',{recursive:true});
if(args[0]==='tween'){const u=await p.evaluate(T=>{const q=new Set;for(let k=0;k<T*30;k++)for(const r of reels){const f=at8(r.idx(k/30));if(f>=0){const x=pic(r.name,f);x.startsWith('tween/')&&q.add(x)}}return[...q]},info.total);fs.writeFileSync('tween.json',JSON.stringify(u));console.log(u.length,'pictures in between are needed')}
else if(args[0]==='stills'){for(const t of args.slice(1)){await p.evaluate(t=>seek(t),+t);await p.screenshot({path:`out/s_${(+t).toFixed(2).padStart(5,'0')}.jpg`,quality:80,type:'jpeg'})}}
else{const a=+args[0]||0,z=Math.min(+args[1]||1e9,Math.ceil(info.total*30)),d=args[2]||'out/f';fs.mkdirSync(d,{recursive:true});
  for(let i=a;i<z;i++){const f=`${d}/${String(i).padStart(5,'0')}.jpg`;if(fs.existsSync(f))continue;await p.evaluate(t=>seek(t),i/30);await p.screenshot({path:f+'.t',quality:94,type:'jpeg'});
    if(lost){console.error('NOT DRAWN',i,'- a clip picture is missing: run `node render.mjs tween` and tween.py first');fs.unlinkSync(f+'.t');lost=0;process.exitCode=1;continue}fs.renameSync(f+'.t',f)}}
await b.close();srv.close();
