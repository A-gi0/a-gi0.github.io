// The paper village: cut-outs that stand on the ground, hop, walk, carry and trade. Everything is a function of time, as in engine.js.
const PH={you:330,baker:410,shoemaker:322,banker:412,granny:345,builder:345,teacher:345,farmer:350,minister:345,woman:345,kid:262,hired:425,robot:410};
const WHITE='#fff',OK='#2f9e6b';
// a cut-out of height h; x,y is the point between its feet
// small dashed outlines use a picture with a thicker line (…s), so that they can be read on a phone
function sp(s,n,h,o={}){h=h||PH[n]||300;if(ART[n+'s']&&(n=='loafo'||n=='loafw'?h<130:/^(oven|house)[ow]$/.test(n)&&h<230))n+='s';const[w0,h0]=ART[n]||[600,800],w=h*w0/h0,sw=w*(o.sw??.9),sh=Math.max(16,w*.15),e=add('abs','','left:0;top:0;width:0;height:0',s);
  e.sh=add('abs',`<div style="width:100%;height:100%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,${o.shade??.3}),rgba(0,0,0,.1) 62%,transparent)"></div>`,`width:${sw}px;height:${sh}px;left:${-sw/2+w*.05}px;top:${-sh*.56}px${o.flat?';display:none':''}`,e);
  e.b=add('abs',`<img src="art/${n}.png" style="display:block;width:${w}px;height:${h}px">`,`left:${-w/2}px;top:${-h}px;width:${w}px;height:${h}px;transform-origin:50% ${o.mid?50:100}%`,e);e.w=w;e.h=h;e.seed=rnd(w+h+(o.seed||0)+n.length*7)*6;return e}
const at=(e,x,y,{o=1,s=1,r=0,up=0,fx=1,sy=1,calm}={})=>{const q=ROCK*(calm?0:1);e.style.opacity=o;e.style.transform=`translate(${x}px,${y}px)`;e.b.style.transform=`translateY(${-up}px) rotate(${r+.55*Math.sin(NOW*1.15+e.seed)*q}deg) scale(${s*fx*(2-sy)},${s*sy})`;
  const k=1-cl(up/300)*.5;e.sh.style.transform=`scale(${k*s})`;e.sh.style.opacity=1-cl(up/380)*.7};
let NOW=0;const ROCK=1;draws.push(t=>{NOW=t});
// comes in at a (drops on its feet), leaves at b
const live=(e,t,a,b,x,y,o={})=>{const i=cl((t-a)/.6),q=P(t,b,.34,io);at(e,x,y,{...o,o:cl((t-a)/.22)*(1-q)*(o.o??1),up:(o.up||0)*.6+(1-i)**3*64+q*18})};
// hops: how high, n of them between a and a+d
const hop=(t,a,d,n=1,h=46)=>{const p=(t-a)/d;return p<=0||p>=1?0:h*Math.abs(Math.sin(Math.PI*n*p))};
const sway=(t,a,d,n=1,g=5)=>{const p=(t-a)/d;return p<=0||p>=1?0:g*Math.sin(Math.PI*n*p)};
const walk=(t,a,d,x0,x1,n=4,h=34)=>({x:mix(x0,x1,P(t,a,d,x=>x<.5?2*x*x:1-2*(1-x)*(1-x))),up:hop(t,a,d,n,h),r:sway(t,a,d,n,4)});
// something whose middle is placed
const mid=(s,cls,html,w,h,css='')=>{const e=add('abs '+cls,html,`width:${w}px;height:${h}px;left:${-w/2}px;top:${-h/2}px;${css}`,s);e.w=w;e.h=h;return e};
const fly=(t,a,d,x0,y0,x1,y1,arc=120,e=io)=>{const p=e(cl((t-a)/d));return[mix(x0,x1,p),mix(y0,y1,p)-arc*Math.sin(Math.PI*p),p]};
const coin=(s,d=84,txt='$1',bg='linear-gradient(150deg,#fff,#eeebe5)',col=INK)=>mid(s,'mid big',`<div class="abs" style="inset:${d*.07}px;border-radius:50%;border:${Math.max(2,d*.03)}px solid ${col}33"></div><span style="position:relative">${txt}</span>`,d,d,`border-radius:50%;background:${bg};color:${col};font-size:${d*(txt.length>2?.34:.42)}px;box-shadow:0 2px 3px #0002,0 10px 18px #0003`);
// a metal coin lying down, seen from the side; many of them make a stack. i = its place in the stack
const GOLD=['#f8e3a0','#e0b036','#a87716'],SILV=['#ffffff','#cfd4d8','#8d949b'],PAPER=['#ffffff','#eeebe5','#bdb7ac'];let _g=0;
function disc(s,d,c=GOLD){const h=d*.38,k=d*.13,id='d'+_g++;const e=mid(s,'',`<svg width=${d} height=${h+k} viewBox="0 0 ${d} ${h+k}" style="display:block;overflow:visible"><defs><linearGradient id=${id} x1=0 x2=1><stop offset=0 stop-color="${c[1]}"/><stop offset=.25 stop-color="${c[0]}"/><stop offset=1 stop-color="${c[2]}"/></linearGradient><linearGradient id=${id}t x1=0 x2=1 y1=0 y2=1><stop offset=0 stop-color="${c[0]}"/><stop offset=1 stop-color="${c[1]}"/></linearGradient></defs><path d="M1 ${h/2}v${k}a${d/2-1} ${h/2-1} 0 0 0 ${d-2} 0v${-k}Z" fill="url(#${id})"/><ellipse cx=${d/2} cy=${h/2} rx=${d/2-1} ry=${h/2-1} fill="url(#${id}t)"/><ellipse cx=${d/2} cy=${h/2} rx=${d*.39} ry=${h*.37} fill=none stroke="${c[2]}" stroke-width=${d*.014} opacity=.55 /></svg>`,d,h+k);e.k=k*1.06;return e}
// centred text at x; y is its top
// e.stop = where the dot goes when it is the full stop
function tx(s,str,x,y,size,color=INK,css=''){const e=add('abs big',str+'<b class=e></b>',`left:0;top:${y}px;font-size:${size}px;color:${color};${css}`,s);e.w=wide(e);e.style.left=x-e.w/2+'px';const b=e.querySelector('b.e').getBoundingClientRect(),r=Math.max(9,size*.085);e.stop=[b.left+r*1.55,b.bottom-r,r];return e}
const lab=(s,str,x,y,size=42,color=INK,css='')=>tx(s,str,x,y,size,color,`font-weight:460;letter-spacing:0;${css}`);
// a price tag on a string, hole at the top; x,y is the hole
function tag(s,w=250,h=150,size=100){const e=add('abs paper mid big','<span></span>',`width:${w}px;height:${h}px;left:${-w/2}px;top:0;border-radius:26px;font-size:${size}px;transform-origin:50% 0;padding-top:${h*.1}px`,s);e.n=e.firstChild;e.set=x=>{if(e._x!==x){e._x=x;e.n.textContent=x}};return e}
// a thought: paper bubble with a picture in it; x,y is the tip
function think(s,n,h,o={}){const w=o.w||h*2.05,H=o.h||h*1.55,e=add('abs','','left:0;top:0;width:0;height:0;transform-origin:0 0',s);[[9,0,-14],[15,10,-44]].forEach(([r,x,y])=>add('abs paper','',`width:${2*r}px;height:${2*r}px;left:${x-r}px;top:${y-r}px;border-radius:50%`,e));
  const b=add('abs paper','',`width:${w}px;height:${H}px;left:${-w/2+14}px;top:${-H-62}px;border-radius:${H/2}px`,e);if(n){e.i=sp(b,n,h,{flat:1});e.i.style.left=w/2+'px';e.i.style.top=H/2+h/2+'px';e.i.style.transform=''}e.box=b;return e}
const think_=(e,t,a,b,x,y)=>{const k=P(t,a,.45,back),o=P(t,b,.3,io);e.style.opacity=cl((t-a)/.12)*(1-o);e.style.transform=`translate(${x}px,${y}px) scale(${mix(.6,1,k)})`};
// lines and shapes drawn in svg over the whole picture
const svg=(s,html,css='')=>add('abs',`<svg width=1920 height=1080 viewBox="0 0 1920 1080" style="display:block;overflow:visible">${html}</svg>`,'left:0;top:0;'+css,s);
const draw=(p,k)=>{p._L??=p.getTotalLength();p.style.strokeDasharray=p._L;p.style.strokeDashoffset=p._L*(1-k)};
// a filmed scene fills the picture from t until out
const film=(kind,name,t,out,map,o={})=>ground(kind,t,o.d??.9,o.x??960,o.y??560,{name,t,out,map,max:o.max??110,zoom:o.zoom??.035,at:o.at||[960,540],early:o.early??0,filter:o.filter});
const fade=(t,a,b,d=.35)=>P(t,a,d)*(1-P(t,b,d,io));
// a banknote, engraved like a real one: bill20, bill10, pound10 or billiou. Its rosette is in the middle (on the ten-pound note: on the left)
function note(s,o={}){const w=o.w||820,h=w*.4286;return mid(s,'',`<img src="art/${o.art||'bill20'}.jpg" style="width:100%;height:100%;display:block;border-radius:${w*.006}px">`,w,h,`border-radius:${w*.006}px;box-shadow:0 1px 2px #0003,0 ${w*.018}px ${w*.045}px #0003,0 ${w*.05}px ${w*.1}px #0000001f;${o.css||''}`)}
// a glass jar; what is in it is drawn by the scene
// (c, l = its line and its lid: darker on the white ground)
const jar=(s,w=260,h=330,c='#fff',l='#fff')=>mid(s,'',`<svg width=${w} height=${h} viewBox="0 0 260 330" style="overflow:visible"><ellipse cx=130 cy=322 rx=112 ry=14 fill="#0003"/><path d="M44 44h172v22c26 12 34 30 34 58v150c0 32-16 48-48 48H58c-32 0-48-16-48-48V124c0-28 8-46 34-58Z" fill="#ffffff38" stroke="${c}" stroke-width=7 /><rect x=34 y=14 width=192 height=36 rx=12 fill="${l}"/><path d="M34 130c-4 40-4 90 0 140" stroke="#fff" stroke-width=9 stroke-linecap=round fill=none opacity=.75 /></svg>`,w,h);
// the keyboard with the two keys that make promises
function keys(s,names,w=620,h=300){const W=names.length*w+(names.length+1)*44,H=h+96,e=mid(s,'paper','',W,H,'border-radius:52px;background:linear-gradient(160deg,#f6f4f0,#d9d5cd)');e.k=names.map((n,i)=>{const q=add('abs',`<div class="abs paper mid big" style="inset:0 0 26px;border-radius:34px;font-size:${h*.25}px;box-shadow:inset 0 -3px 0 #0001">${n}</div>`,`left:${44+i*(w+44)}px;top:36px;width:${w}px;height:${h+26}px;border-radius:36px;background:#b9b4aa;box-shadow:0 10px 16px #0003`,e);q.cap=q.firstChild;q.x=44+i*(w+44)+w/2-W/2;q.y=36+h/2-H/2;q.press=(t,...a)=>{const d=Math.max(0,...a.map(a=>P(t,a-.09,.09,lin)*(1-P(t,a+.06,.16,lin))));q.cap.style.transform=`translateY(${20*d}px)`};return q});return e}
// a question: the dot is the point of its question mark. e.pt = where the dot belongs
let QM;function quest(s,str,x,y,size,color=INK,css=''){const e=add('abs big',str.replace('?','')+'<u style="text-decoration:none">?</u><b class=e></b>',`left:0;top:${y}px;font-size:${size}px;color:${color};${css}`,s);e.w=wide(e);e.style.left=x-e.w/2+'px';
  if(!QM){const c=document.createElement('canvas');c.width=c.height=400;const g=c.getContext('2d');g.font='560 300px Outfit';g.fillText('?',40,300);const d=g.getImageData(0,0,400,400).data;let n=0,sx=0,y0=1e9,y1=0;for(let j=300;j>240;j--){let m=0;for(let i=0;i<400;i++)if(d[(j*400+i)*4+3]>120){m++;n++;sx+=i;y0=Math.min(y0,j);y1=Math.max(y1,j)}if(n&&!m)break}QM=[(sx/n-40)/300,(300-(y0+y1)/2)/300,(y1-y0)/600]}
  const u=e.querySelector('u').getBoundingClientRect(),b=e.querySelector('b.e').getBoundingClientRect();e.pt=[u.left+QM[0]*size,b.bottom-QM[1]*size,QM[2]*size*1.22];return e}
// the loop that money runs along; U = how far along each stop is (0..1)
const LOOP='M330 190H1690Q1850 190 1850 350V866Q1850 1026 1690 1026H230Q70 1026 70 866V350Q70 190 230 190Z';
function loop(s,col=INK,o=.3){const v=svg(s,`<path d="${LOOP}" fill=none stroke="${col}" stroke-width=7 stroke-linecap=round stroke-dasharray="2 22" opacity=${o} />`),p=v.querySelector('path'),L=p.getTotalLength();v.at=k=>{const q=p.getPointAtLength(((k%1)+1)%1*L);return[q.x,q.y]};v.stop=x=>(x-330)/L;v.L=L;return v}
// loaves in a row; solid = baked, dashed = only promised
const loaves=(s,n,h,kind='loaf',o={flat:1})=>[...Array(n)].map((_,i)=>sp(s,kind,h,{...o,seed:i}));
const ten=(i,x0=285,dx=150)=>x0+i*dx;
const dark=(s,d)=>mid(s,'','',d,d,'border-radius:50%;background:radial-gradient(circle at 36% 28%,#3a4047,#15171a 60%,#08090a);box-shadow:0 20px 50px #0004');
// a slice of bread, cut out of two layers of paper; x,y is the middle of its lower edge
function slice(s,h=118){const w=h*1.04,id='sl'+_g++,p='M14 96V58C2 54 0 42 2 32 5 12 28 3 52 3s47 9 50 29c2 10 0 22-12 26v38c0 4-2 5-6 5H20c-4 0-6-1-6-5Z',e=add('abs','','left:0;top:0;width:0;height:0',s);e.sh=add('abs','','',e);
  e.b=add('abs',`<svg width=${w} height=${h} viewBox="0 0 104 104" style="display:block;overflow:visible;filter:drop-shadow(0 3px 3px #0003)"><defs><linearGradient id=${id} x1=0 y1=0 x2=1 y2=1><stop offset=0 stop-color="#fffefb"/><stop offset=1 stop-color="#e9e6df"/></linearGradient><linearGradient id=${id}c x1=0 y1=0 x2=1 y2=1><stop offset=0 stop-color="#d9d4ca"/><stop offset=1 stop-color="#b3ada1"/></linearGradient></defs><path d="${p}" fill="url(#${id}c)"/><path d="${p}" fill="url(#${id})" transform="translate(52 53) scale(.86 .87) translate(-52 -52)"/>${[[34,34,3],[62,28,2.4],[74,44,3],[44,54,2.2],[60,66,3],[32,74,2.4],[72,82,2.2],[48,86,2]].map(([x,y,r])=>`<ellipse cx=${x} cy=${y} rx=${r*1.3} ry=${r} fill="#cfcabf"/>`).join('')}</svg>`,`left:${-w/2}px;top:${-h}px;width:${w}px;height:${h}px;transform-origin:50% 100%`,e);e.w=w;e.h=h;e.seed=rnd(_g*3)*6;return e}
// a phone with somebody's balance on it; the dot is its button (e.by = how far below the middle). e.set(number)
function phone(s,name,h=620){const w=h*.56,e=mid(s,'',`<div class=abs style="inset:${h*.035}px ${h*.03}px ${h*.16}px;border-radius:${h*.045}px;background:linear-gradient(160deg,#2b3036,#121417);color:#fff"><div class=abs style="left:0;right:0;top:${h*.14}px;text-align:center;font-size:${h*.056}px;font-weight:460;opacity:.72;white-space:nowrap">${name}</div><div class="abs n" style="left:0;right:0;top:${h*.27}px;text-align:center;font:600 ${h*.084}px Mono;letter-spacing:-.06em;white-space:nowrap"></div>${[0,1,2].map(i=>`<div class=abs style="left:14%;right:${24+i*9}%;top:${h*(.48+i*.085)}px;height:${h*.022}px;border-radius:9px;background:#ffffff2e"></div><div class=abs style="right:12%;width:${7+i%2*3}%;top:${h*(.48+i*.085)}px;height:${h*.022}px;border-radius:9px;background:#ffffff2e"></div>`).join('')}</div>`,w,h,`border-radius:${h*.085}px;background:linear-gradient(150deg,#fff,#e6e2db);box-shadow:0 2px 3px #0002,0 24px 50px #0004`);
  e.n=e.querySelector('.n');e.by=h*.42;e.br=h*.042;e.set=x=>{if(e._x!==x)e.n.textContent=e._x=x};return e}
const usd=(x,c=2)=>'$'+x.toLocaleString('en-US',{minimumFractionDigits:c,maximumFractionDigits:c});
// a day's work: a clock. dashed = not done yet
const clock=(s,d,col=INK,dash=1)=>mid(s,'',`<svg width=${d} height=${d} viewBox="0 0 120 120" style="display:block;overflow:visible"><circle cx=60 cy=60 r=53 fill="${dash?'none':'#fff'}" stroke="${col}" stroke-width=8 ${dash?'stroke-dasharray="15.5 12.25"':''} stroke-linecap=butt /><path d="M60 30V61L80 74" fill=none stroke="${col}" stroke-width=8 stroke-linecap=round stroke-linejoin=round /></svg>`,d,d);
// a ticket for one loaf
function ticket(s,w=170){const h=w*.56,e=mid(s,'',`<svg width=${w} height=${h} viewBox="0 0 170 95" style="display:block;overflow:visible;filter:drop-shadow(0 5px 7px #0005)"><path d="M10 0H160a10 10 0 0 1 10 10V33a15 15 0 0 0 0 29V85a10 10 0 0 1-10 10H10A10 10 0 0 1 0 85V62a15 15 0 0 0 0-29V10A10 10 0 0 1 10 0Z" fill="#fffdf8"/><path d="M122 9V86" stroke="#17191c" stroke-width=3 stroke-dasharray="3 7" opacity=.5 /></svg>`,w,h);const t=add('abs big','1 loaf',`left:${w*.1}px;top:${h*.29}px;font-size:${w*.19}px`,e);return e}
/* ── what is under the number? ─────────── a cut through the ground: the number on top, then a debt, no gold, a promise, and tomorrow's bread */
// the picture is 3000 high; look(t) = [height we look at, size]; e.px(t,x,y) = where a point of it is on the screen
function strata(s,look,dig){const L=[['#f3cf7c','#dcaa48',700],['#1d5052','#0f3638',1500],['#2b2f35','#0e1013',2200]],w=add('abs','','left:0;top:0;width:0;height:0;transform-origin:0 0',s),edge=(y,k)=>{let d=`M-2000 ${y}`;for(let x=-2000,i=0;x<4000;x+=120,i++)d+=`l60 ${(rnd(i*3+k)-.5)*26+(i%2?9:-9)}l60 ${(rnd(i*5+k)-.5)*20+(i%2?-9:9)}`;return d};
  const v=add('abs',`<svg width=1 height=1 style="overflow:visible;display:block"><defs>${L.map(([a,b],i)=>`<linearGradient id=st${_g}_${i} x1=0 x2=0 y1=0 y2=1><stop offset=0 stop-color="${a}"/><stop offset=1 stop-color="${b}"/></linearGradient>`).join('')}</defs>${L.map(([,,y],i)=>`<path d="${edge(y,i*7)}V3900H-2000Z" fill="url(#st${_g}_${i})" style="filter:drop-shadow(0 -7px 12px #0004)"/>`).join('')}<path class=sh fill="#000" opacity=.34 /></svg>`,'left:0;top:0',w);_g++;
  const sh=v.querySelector('.sh'),e={w};e.T=(str,y,size,col=WHITE,k='big')=>add('abs '+k,str,`left:1090px;top:${y}px;font-size:${size}px;color:${col};white-space:nowrap`,w);
  e.px=(t,x,y)=>{const[c,k]=look(t);return{x:960+(x-960)*k,y:540+(y-c)*k}};
  e.draw=t=>{const[c,k]=look(t);w.style.transform=`translate(${960-960*k}px,${540-c*k}px) scale(${k})`;const d=dig(t);sh.setAttribute('d',d>705?`M888 690H1032V${Math.max(700,d-10)}a72 72 0 0 1-144 0Z`:'M0 0')};return e}
// one number that moves from value to value: [when, how long, to, how]
const kf=(v0,M)=>t=>{let v=v0;for(const[a,d,to,e=io]of M){if(t<a)break;v=mix(v,to,e(cl((t-a)/d)))}return v};
// what is in each layer: the same picture at the start of the film and after the loan
function layers(s,look,dig,o={}){const e=strata(s,look,dig),w=e.w;e.ph=phone(w,'Your account',420);put(e.ph,1,960,490);e.ph.set('$2,418.07');
  e.bank=sp(w,'bank',430);e.d1=e.T('A debt',960,190,INK);e.d2=e.T('what the bank owes you',1175,66,INK,'lab');e.gold=[...Array(6)].map(()=>disc(w,300));e.no=mid(w,'',cross(RED,150),150,150);e.g1=e.T('No gold',1760,190);e.g2=e.T('nothing you can hold',1975,66,WHITE,'lab');
  e.p1=e.T('A promise',2400,172);e.p2=e.T('somebody bakes tomorrow',2600,62,WHITE,'lab');e.bk=sp(w,'baker',470);e.ck=clock(w,150,WHITE);e.lo=[0,1,2].map(i=>sp(w,'loafw',88,{flat:1,seed:i}));
  e.X=[0,1,2].map(i=>1366+i*186);return e}
// a month as a bar: as long as the pay, cut into the mortgage, food and the rest. e.draw(t,pay,mortgage,food,o)
function month(s,x0=136,y=560,h=190,px=.34){const B=[['#0a2022','#fff'],['#e9bd59',INK],['#f6f3ee',INK]].map(([b,c])=>add('abs','',`left:0;top:${y}px;height:${h}px;border-radius:22px;background:${b};color:${c};box-shadow:0 14px 30px #0004;overflow:hidden`,s)),T=B.map(b=>add('abs big','','left:30px;top:0;white-space:nowrap;font-size:52px;line-height:1.12;font-weight:520',b)),I=[sp(s,'house',185),sp(s,'loaf',96),sp(s,'shoes',100)];
  const pay=add('abs big','',`left:${x0}px;top:${y+h+44}px;font-size:76px;color:#fff;white-space:nowrap`,s),ln=svg(s,'<path fill=none stroke="#fff" stroke-width=6 stroke-linecap=round />'),p=ln.querySelector('path'),e={B,T,I,pay,ln,x0,y,h,px};
  e.draw=(t,P_,M,F,o=1,w={})=>{const q=[M,F,Math.max(0,P_-M-F)],n=['Mortgage','Food','The rest'];let x=x0;q.forEach((v,i)=>{const W=v*px-8;B[i].style.left=x+'px';B[i].style.width=Math.max(0,W)+'px';B[i].style.opacity=o*(W>8?1:0);const s_='$'+(Math.round(v/10)*10).toLocaleString('en-US');T[i].innerHTML=W>150?`${n[i]}<br><span style="font:600 50px Mono;letter-spacing:-.05em">${s_}</span>`:'';T[i].style.top='34px';T[i].style.fontSize=W<185?'32px':W<225?'38px':'52px';T[i].style.left=W<185?'20px':'30px';
      at(I[i],x+W/2+(w.dx?.[i]||0),y+(w.dy?.[i]||0),{o:o*(w.o?.[i]??1)*(W>60?1:0),up:w.up?.[i]||0,r:w.r?.[i]||0});x+=v*px});e.end=x0+P_*px-8;p.setAttribute('d',`M${x0} ${y+h+14}V${y+h+30}H${e.end}V${y+h+14}`);ln.style.opacity=o*.8;const z='Your pay: $'+(Math.round(P_/10)*10).toLocaleString('en-US');if(pay._x!==z)pay.textContent=pay._x=z;pay.style.opacity=o;e.mx=x0+M*px/2-4};
  return e}
// a scene that fills the whole picture opens together with its ground, as the same circle
const iris=(s,t,a,d,x,y)=>{const p=d?P(t,a,d,io):1;s.style.clipPath=p<1?`circle(${p*2250}px at ${x}px ${y}px)`:'none'};
// the central bank's lever, bolted to the wall on the left; the dot is its handle. Up = loans cost more, down = less.
// e.ball(a) = where the handle is when the lever stands at angle a (degrees, up = +); e.set(a,o) draws it
function lever(s,x=206,y=540,k=.95){const e=add('abs','','left:0;top:0;width:0;height:0',s),R=500*k;
  add('abs',`<img src="art/leverbase.png" style="display:block;width:${780*k}px;height:${520*k}px">`,`left:${-390*k}px;top:${-300*k}px;transform-origin:${390*k}px ${300*k}px;transform:rotate(90deg);filter:drop-shadow(${-10*k}px 0 14px #0003)`,e);
  const arm=add('abs','',`left:0;top:${-25*k}px;width:${R}px;height:${50*k}px;transform-origin:0 50%`,e);
  add('abs','',`left:${222*k}px;top:0;width:${(500-222)*k}px;height:${50*k}px;border-radius:${10*k}px ${25*k}px ${25*k}px ${10*k}px;background:linear-gradient(#fffefb,#eae6de 55%,#c9c3b7);box-shadow:0 10px 16px #0003`,arm);
  add('abs','',`left:${214*k}px;top:${-9*k}px;width:${40*k}px;height:${68*k}px;border-radius:9px;background:linear-gradient(#f4f1ea,#bdb6a9);box-shadow:0 3px 6px #0004`,arm);
  e.R=R;e.ball=a=>[x+R*Math.cos(a*Math.PI/180),y-R*Math.sin(a*Math.PI/180)];
  e.set=(a,o=1,dx=0)=>{e.style.opacity=o;e.style.transform=`translate(${x+dx}px,${y}px)`;arm.style.transform=`rotate(${-a}deg)`};return e}
// the dot holds the handle while the lever goes from a0 to a1
const pull=(l,t,d,a0,a1,r=52)=>path(t,d,k=>{const[x,y]=l.ball(mix(a0,a1,io(k)));return{x,y,r}});
// words on a page of the paper calendar
const page_=(s,h,txt,size,o)=>{const e=sp(s,'calendar',h,o);e.t=add('abs big',txt,`left:0;width:${e.w}px;top:${h*.25}px;height:${h*.56}px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${size}px;line-height:1.08`,e.b);return e};

// the village street with what everybody owes written above the houses. It is the same street by night and by day.
// e.draw(t,a,b,gone): in at a, out at b; the numbers leave from `gone`
const STREET=[['house',270,190],['shop',320,545],['house',290,905],['bakery',350,1290],['bank',330,1690]],OWED=['$210,000','$40,000','$185,000','$90,000','$2,000,000'];
function street(s,y=930){const B=STREET.map(([n,h],i)=>sp(s,n,h,{seed:i})),N=OWED.map(x=>mid(s,'paper mid big',x,x.length>9?300:270,92,'border-radius:20px;font-size:54px')),e={B,N,y};
  e.top=i=>y-STREET[i][1]-90;
  e.draw=(t,a,b,gone=1e9,{still=0,up=()=>0}={})=>{B.forEach((q,i)=>still?at(q,STREET[i][2],y,{o:1-P(t,b,.3),up:up(i)}):live(q,t,a+i*.08,b,STREET[i][2],y,{up:up(i)}));N.forEach((q,i)=>{const k=P(t,gone+i*.16,.9,x=>x*x),j=a+.35+i*.1;put(q,cl((t-j)/.2)*(1-k)*(1-P(t,b,.3)),STREET[i][2],e.top(i)-110*k+3*Math.sin(t*1.3+i*2),mix(.8,1,P(t,j,.45,back))*(1+.12*k),(i%2?1:-1)*1.5+(i%2?7:-7)*k)})};return e}
// a night sky: small stars, never red
const stars=(s,n=46)=>{const v=svg(s,[...Array(n)].map((_,i)=>`<circle cx=${60+rnd(i*3)*1800} cy=${40+rnd(i*5+1)*400} r=${1.6+rnd(i*7)*2.6} fill="#fff"/>`).join('')),c=[...v.querySelectorAll('circle')];v.draw=(t,o)=>{v.style.opacity=o;c.forEach((q,i)=>q.setAttribute('opacity',.45+.35*Math.sin(t*1.4+i*1.9)))};return v};
// what somebody says: a paper bubble whose tail points down at (tx,ty)
function says(s,str,w,h,size,tx_,ty){const e=add('abs','','left:0;top:0;width:0;height:0;transform-origin:0 0',s);add('abs',`<svg width=90 height=90 viewBox="0 0 90 90" style="display:block"><path d="M0 0H70L${45+tx_} ${ty}Z" fill="#f4f2ee"/></svg>`,`left:-45px;top:-96px;overflow:visible`,e).firstChild.style.overflow='visible';e.b=add('abs paper mid big',str,`left:${-w/2}px;top:${-h-90}px;width:${w}px;height:${h}px;border-radius:${Math.min(70,h*.42)}px;font-size:${size}px;line-height:1.08`,e);return e}
