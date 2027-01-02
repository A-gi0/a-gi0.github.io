// The film's toolkit. Everything is a pure function of time: seek(t) draws the frame at second t.
const stage=document.getElementById('stage');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,p)=>a+(b-a)*p, lin=x=>x;
const out=x=>1-(1-x)**3, io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2, back=x=>1+2.2*(x-1)**3+1.2*(x-1)**2;
const P=(t,a,d,e=out)=>e(cl((t-a)/d));
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const INK='#17191c',RED='#e4311f',TEAL='#12393b',SUN='#e9bd59';
const add=(cls,html='',css='',par=stage)=>{const e=document.createElement('div');e.className=cls;e.innerHTML=html;e.style.cssText+=css;par.append(e);return e};
const put=(e,o,x=0,y=0,s=1,r=0)=>{e.style.opacity=o;e.style.transform=`translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`};
// rise in at a, leave at b
const show=(e,t,a,b=1e9,{dy=36,dx=0,s=.97,d=.55,od=.35,oy=-20,r=0}={})=>{const i=P(t,a,d),o=P(t,b,od,io);put(e,cl((t-a)/(d*.6))*(1-o),dx*(1-i),dy*(1-i)+oy*o,mix(s,1,i),r)};
// pop in at a, leave at b
const pop=(e,t,a,b=1e9,{s=.7,r=0,dy=0,x=0,y=0,end=1}={})=>{const k=P(t,a,.5,back),o=P(t,b,.32,io);put(e,cl((t-a)/.15)*(1-o),x,y+dy*(1-P(t,a,.5))-16*o,mix(s,1,k)*end,r)};
let F,T,ENV=[],draws=[],moves=[],hidden=[],grounds=[],reels=[],EVENTS=[],CH=[],EXITS=[];
const norm=w=>w.toLowerCase().replace(/[^a-z0-9]/g,'');
const sc=id=>{const s=F.scenes.find(s=>s.id===id);if(!s)throw Error('no scene '+id);return s};
// when the pictures may move: a scene, or a word after a rest, lets them start a little before the voice does
const S=id=>sc(id).start-(sc(id).leads?.[0]||0), E=id=>sc(id).end;
const W=(id,w,n=1)=>{const s=sc(id),q=s.words.map((x,i)=>x[0]===norm(w)?i:-1).filter(i=>i>=0)[n-1];if(q===undefined)throw Error(`no word ${w} #${n} in ${id}`);return s.words[q][1]-(s.leads?.[q]||0)};
const ev=(t,type)=>EVENTS.push({t:+t.toFixed(3),type});
const go=(t,d,x,y,r,arc=0,e=io)=>moves.push({t,d,x,y,r,arc,e});
const path=(t,d,fn)=>moves.push({t,d,fn});                       // fn(0..1) -> {x,y,r}
// where the last move leaves the dot: [x,y,r], so that the next world can open from there
const here=()=>{const m=moves.reduce((a,b)=>b.t>=a.t?b:a),s=m.fn?m.fn(1):m;return[s.x,s.y,s.r]};
const hide=(a,b)=>hidden.push([a,b]);
const endOf=(e,gap)=>{const q=e.querySelector('b.e').getBoundingClientRect();return[q.left+gap,q.bottom]};
const wide=e=>e.getBoundingClientRect().width;
function dotAt(t){let s={x:942,y:851,r:62};for(const m of moves){if(t<m.t)break;const p=cl((t-m.t)/m.d);if(m.fn){s=m.fn(p);continue}const k=m.e(p);s={x:mix(m.f.x,m.x,k),y:mix(m.f.y,m.y,k)-m.arc*Math.sin(Math.PI*p),r:mix(m.f.r,m.r,k)}}return s}
// a resting dot breathes a little, and is still again when it sets off
function rest(t){let a=-1e9,b=1e9;for(const m of moves){if(m.t<=t)a=Math.max(a,m.t+m.d);else{b=m.t;break}}return t<a+.5||a<0?0:Math.sin((t-a-.5)*2.9)*cl((t-a-.5)/.6)*cl((b-t)/.35)}
const scene=(id,a,b,fn)=>{const e=add('scene');e.id='s_'+id;const d=fn(e)||(()=>{});let g;draws.push(t=>{const on=t>=a&&t<b;e.style.visibility=on?'visible':'hidden';e.style.display=on?'':'none';if(!on)return;
  // a scene that starts with a new world is seen only inside the circle that opens it
  g??=grounds.find(q=>q.d&&Math.abs(q.t-a)<.12)||0;if(g){const k=P(t,g.t,g.d,io);e.style.clipPath=k<1?`circle(${k*2250}px at ${g.x}px ${g.y}px)`:'none'}d(t)})};
// moving pictures: name = folder under frames/, idx(t) = picture number (0-based) or -1 when not showing. A number between two
// pictures uses a picture made in between them (tween.py), so a clip that is stretched to fit the voice never stutters.
const reel=(img,name,idx)=>reels.push({img,name,idx});
let ROUND=8;const at8=f=>Math.round(f*ROUND)/ROUND;                  // stills use whole pictures only
const pic=(n,f)=>{const i=Math.floor(f+1e-6),k=Math.round((f-i)*8),q=String(i+1).padStart(4,'0');return k?`tween/${n}/${q}_${k}.jpg`:`frames/${n}/${q}.jpg`};
// a coloured world that opens as a circle at (x,y); clip = filmed scene playing in it until clip.out
function ground(kind,t,d,x,y,clip){if(clip)clip={at:[960,540],zoom:0,...clip};const e=add('g '+kind);let im,flat;const g={t,d,e,kind,x,y};
  if(clip){im=add('','<img>','',e).firstChild;flat=add('g '+kind,'','opacity:0',e);if(clip.filter)im.style.filter=clip.filter;im.style.transformOrigin=`${clip.at[0]}px ${clip.at[1]}px`;
    const map=clip.map||(now=>Math.floor((now-clip.t)*30+1e-6));reel(im,clip.name,now=>now>=t&&now<clip.out+.5?cl(map(now),0,clip.max??120):-1)}
  const prev=grounds.at(-1);if(prev)prev.end=t+d+.05;grounds.push(g);
  draws.push(now=>{const on=now>=t&&now<(g.end??1e9),p=d?P(now,t,d,io):1;e.style.visibility=on?'visible':'hidden';e.style.clipPath=p<1?`circle(${p*2250}px at ${x}px ${y}px)`:'none';if(clip){flat.style.opacity=P(now,clip.out-(clip.early||0),.22,io);im.style.transform=`scale(${1+clip.zoom*cl((now-clip.t)/(clip.out-clip.t))})`}});
  return e}
// the dot lands where the ball lies in a clip, the world opens around it, and the ball takes over until `out`
// while it plays, the camera moves in slowly around the ball; at the end the dot first covers the filmed ball, then the clip fades,
// and only then does the dot move on, so that there are never two
function enter(kind,clip,t,at,end,outT,o={}){const z=o.zoom??.06,f=end||at;const d=o.dur??.46;go(t-d,d,at[0],at[1],at[2],o.arc??130);
  ground(kind,t,1,at[0],at[1],{name:clip,t:t+.28,out:outT,early:.26,at:f,zoom:z,...o});hide(t+.3,outT-.4);EXITS.push([clip,outT]);go(outT-.42,.01,f[0],f[1],f[2]*(1+z));ev(t,'whoosh')}
// a plain world opening from the dot
function open(kind,t,x,y,r=50,o={}){go(t-.4,.42,x,y,r,o.arc??90);ground(kind,t,.95,x,y);ev(t,'whoosh')}
// big centred word with the dot as its full stop
function word(s,txt,{size=230,y=400,color=INK,t,b=1e9,arc=150,dx=0,lead=.25,pd=.55,css=''}){
  const e=add('abs big',txt+'<b class=e></b>',`left:0;top:${y}px;font-size:${size}px;color:${color};${css}`,s),r=Math.max(12,size*.092);e.style.left=(1920-wide(e)-r*3)/2+dx+'px';
  const[x,yy]=endOf(e,r*1.72);go(t-lead,pd,x,yy-r,r,arc);ev(t-lead+pd-.03,'pop');return[e,now=>show(e,now,t-.1,b),[x,yy-r,r]]}
// small chapter label, bottom left
function label(t,txt,color=INK,len=3.6){CH.push([t,txt]);const e=add('abs lb',txt,`color:${color}`);const d=now=>show(e,now,t,t+len,{dy:14,oy:0});draws.push(now=>{const on=now>=t&&now<t+len+.6;e.style.visibility=on?'visible':'hidden';if(on)d(now)});return e}
const tick=(c='#12393b',s=50)=>`<svg width=${s} height=${s} viewBox="0 0 50 50"><circle cx=25 cy=25 r=23 fill="${c}"/><path d="M14 26l8 8 15-17" fill=none stroke="#fff" stroke-width=5 stroke-linecap=round stroke-linejoin=round /></svg>`;
const cross=(c=RED,s=50)=>`<svg width=${s} height=${s} viewBox="0 0 50 50"><circle cx=25 cy=25 r=23 fill="${c}"/><path d="M17 17l16 16M33 17l-16 16" fill=none stroke="#fff" stroke-width=5 stroke-linecap=round /></svg>`;
// the same four columns for every company
const TW=396,COLS=[['App','paper'],['Model','paper'],['Coding agent','tl'],['Pictures','ik']];
const table=(s,y,h=330)=>COLS.map(([n,c],i)=>{const x=126+i*424,e=add('abs card '+c,'',`left:${x}px;top:${y}px;width:${TW}px;height:${h}px`,s);add('abs',n,'left:36px;top:32px;font-size:44px;font-weight:560;opacity:.7;white-space:nowrap',e);return{e,x}});
const fit=(e,w)=>{const k=wide(e)/w;if(k>1)e.style.fontSize=parseFloat(e.style.fontSize)/k+'px';return e};
const BANANA='<svg width=220 height=220 viewBox="0 0 220 220"><path d="M34 48C40 130 96 186 184 176c10-1 14-12 5-17C132 142 88 104 62 42c-5-12-29-8-28 6Z" fill="#f2c94c"/><path d="M34 48C40 130 96 186 184 176c4 0 7-2 8-5-80 4-130-46-140-133-9-3-19 1-18 10Z" fill="#dca92c"/><path d="M36 50l-6-22 16-6 14 20Z" fill="#7a5a1e"/></svg>';
// spoken moments -> clip frames: a smooth curve through the points that never overshoots
const track=p=>{const n=p.length,h=[],m=[],g=[];for(let i=0;i<n-1;i++){h[i]=p[i+1][0]-p[i][0];m[i]=(p[i+1][1]-p[i][1])/h[i]}
  for(let i=0;i<n;i++)g[i]=!i?m[0]:i==n-1?m[n-2]:m[i-1]*m[i]<=0?0:(2*h[i]+h[i-1]+h[i]+2*h[i-1])/((2*h[i]+h[i-1])/m[i-1]+(h[i]+2*h[i-1])/m[i]);
  return t=>{if(t<=p[0][0])return p[0][1];if(t>=p[n-1][0])return p[n-1][1];let i=0;while(t>=p[i+1][0])i++;const u=(t-p[i][0])/h[i],v=1-u;return(1+2*u)*v*v*p[i][1]+u*v*v*h[i]*g[i]+u*u*(3-2*u)*p[i+1][1]-u*u*v*h[i]*g[i+1]}};
const FOLDER='<svg width=100% height=100% viewBox="0 0 560 440"><path d="M20 60a28 28 0 0 1 28-28h150l50 52h264a28 28 0 0 1 28 28v280a28 28 0 0 1-28 28H48a28 28 0 0 1-28-28Z" fill="#e9bd59"/><path d="M20 150h520v242a28 28 0 0 1-28 28H48a28 28 0 0 1-28-28Z" fill="#f2cd72"/></svg>';
// where are we? three words, top left, from a to b; starts = when each part begins
const quiet=[],nights=[];                                                  // times when a light world is dark
function header(names,starts,b){const h=add('abs hd'),q=names.map((n,i)=>add('hi',`<i>${i+1}</i>${n}`,'',h));
  draws.push(t=>{const on=t>=starts[0]&&t<b+.4;h.style.visibility=on?'visible':'hidden';if(!on)return;h.style.opacity=quiet.reduce((o,[x,y])=>o*(1-P(t,x,.3)+P(t,y,.3)),P(t,starts[0],.5)*(1-P(t,b,.35,io)));const g=grounds.findLast(g=>t>=g.t+.25),dark=g&&(g.kind=='ink'||g.kind=='teal')||nights.some(([a,z])=>t>a&&t<z);h.style.color=dark?'#fff':INK;
    const k=starts.findLastIndex(a=>t>=a);q.forEach((e,i)=>{e.style.opacity=i==k?1:.36;e.firstChild.style.background=i==k?RED:'transparent';e.firstChild.style.borderColor=i==k?RED:'currentColor';e.firstChild.style.color=i==k?'#fff':'currentColor'})})}
// the one picture to keep: three compartments, empty at first, filled as the film goes on
const LOCK='<path d="M44 74V50a36 36 0 0 1 72 0v24" fill=none stroke="#fff" stroke-width=14 /><rect x=26 y=72 width=108 height=78 rx=14 fill="#fff"/><circle cx=80 cy=106 r=11 fill="#17191c"/><rect x=75 y=108 width=10 height=22 rx=5 fill="#17191c"/>';
const CAB=[['App','where you work',[['Chat','for an answer'],['Agent','give it a folder,<br>and it does the work']]],['Settings','how it behaves',[['Memory','by itself'],['Rules','from you'],['Skills','per job'],['Permissions',`<svg width=56 height=56 viewBox="0 0 160 160" style="display:block">${LOCK}</svg>`]]],['Tools','what it can reach',[['Built in','search, code, sheets'],['Access','email, calendar, files'],['Specialists','pictures, film, voices']]]];
function cabinet(s,y=132){return CAB.map(([n,d,rows],i)=>{const x=110+i*580,k=i==1,e=add('abs paper card',`<div class="abs big" style="left:42px;top:40px;font-size:58px;color:${RED}">${i+1}</div><div class="abs big" style="left:92px;top:32px;font-size:84px">${n}</div>`,`left:${x}px;top:${y}px;width:540px;height:700px`,s),l=add('abs',d,'left:44px;top:124px;font-size:48px;font-weight:440;white-space:nowrap;opacity:0',e);
  const lb=k?[['What it knows',210],['What it may do',542]].map(([w,v])=>add('abs',w,`left:44px;top:${v}px;font-size:37px;font-weight:560;white-space:nowrap;opacity:0`,e)):[];
  const r=rows.map(([a,b],j)=>{const p=k&&j==3,B=!i,q=add('abs','',`left:28px;top:${k?j<3?262+j*90:594:206+j*(B?240:160)}px;width:484px;height:${k?80:B?226:146}px;border-radius:22px;background:#17191c0c`,e);
    return add('abs',k?`<div class=abs style="left:24px;top:11px;font-size:46px;font-weight:560">${a}</div><div class=abs style="right:26px;top:${p?12:16}px;font-size:40px;font-weight:440;opacity:${p?1:.62}">${b}</div>`:`<div class=abs style="left:26px;top:${B?24:14}px;font-size:${B?70:56}px;font-weight:560">${a}</div><div class=abs style="left:28px;top:${B?112:82}px;font-size:${B?46:42}px;line-height:1.2;font-weight:440;opacity:.62">${b}</div>`,`inset:0;border-radius:22px;white-space:nowrap;opacity:0;${p?'background:linear-gradient(150deg,#2f343b,#15171a);color:#fff':''}`,q)});
  return{e,l,lb,r,x,y}})}
const filled=(c,n)=>c.slice(0,n).forEach(q=>[q.l,...q.lb,...q.r].forEach(e=>e.style.opacity=e==q.l?.7:q.lb.includes(e)?.6:1));
// all three come in at a and leave at b; from `at` on, compartment k is the one we open
const focus=(c,t,a,b,k,at)=>c.forEach((q,j)=>{const i=P(t,a+j*.07,.5,back),o=P(t,b,.35,io),f=P(t,at,.4,io);put(q.e,cl((t-a-j*.07)/.15)*(1-o)*(j==k?1:mix(1,.34,f)),0,-16*o,mix(.92,1,i)*(j==k?1+.03*f:1-.02*f))});
const env=t=>{let a=0,n=0;for(let j=-4;j<=4;j++){const w=5-Math.abs(j),x=t*50+j,i=Math.floor(x);a+=w*mix(ENV[i]||0,ENV[i+1]||0,x-i);n+=w}return a/n};                     // the loudness of the voice, smoothed
const chapters=[];
const dot=document.createElement('div');dot.id='dot';
async function seek(t){
  for(const d of draws)d(t);
  const s=dotAt(t),z=rest(t);s.r*=1+.06*z;let o=1;for(const[a,b,now]of hidden)o=now?t>=a&&t<b?0:o:Math.min(o,Math.max(1-cl((t-a)/.2),cl((t-b)/.12)));
  dot.style.transform=`translate(${s.x}px,${s.y}px) scale(${s.r/100})`;dot.style.opacity=o;
  const w=[];for(const r of reels){const f=at8(r.idx(t));if(f<0)continue;const u=pic(r.name,f);if(r.img._u!==u){r.img._u=u;r.img.src=u;w.push(r.img.decode().catch(()=>{console.error('missing',u)}))}}
  await Promise.all(w);
}
function start(){window.seek=seek;window.ready=(async()=>{
  F=await(await fetch('timing.json')).json();T=F.total;try{ENV=await(await fetch('env.json')).json()}catch{}
  await Promise.all([document.fonts.load('500 40px Outfit'),document.fonts.load('500 40px Mono')]);
  for(const c of chapters)c();
  moves.sort((a,b)=>a.t-b.t);const all=moves;moves=[];for(const m of all){m.f=dotAt(m.t);
    // a hop never leaves the top of the picture
    if(!m.fn)for(let q=0;q<40&&m.arc>0&&[.2,.3,.4,.5,.6,.7,.8,.9].some(p=>{const k=m.e(p);return mix(m.f.y,m.y,k)-m.arc*Math.sin(Math.PI*p)-mix(m.f.r,m.r,k)<14});q++)m.arc*=.88;
    moves.push(m)}
  stage.append(dot);await Promise.all([...document.images].filter(i=>i.getAttribute('src')).map(i=>i.decode().catch(()=>console.error('missing',i.src))));return{total:T,chapters:CH,exits:EXITS,deep:typeof SH=='undefined'?[]:Object.entries(SH).map(([n,q])=>[n,q.a,q.b]),events:EVENTS.sort((a,b)=>a.t-b.t)}})();
  // film.html#play in a browser, through a local web server, plays it with sound
  ready.then(()=>{if(location.hash==='#play'){const a=new Audio('out/mix.wav');addEventListener('click',()=>a.play(),{once:true});(function f(){seek(a.currentTime).then(()=>requestAnimationFrame(f))})()}})}
