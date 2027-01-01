// The paper village: cut-outs that stand on the ground, hop, walk, carry and trade. Everything is a function of time, as in engine.js.
const PH={you:330,baker:410,shoemaker:322,banker:412,granny:345,builder:345,teacher:345,farmer:350,minister:345,woman:345,kid:262,hired:425,robot:410};
const WHITE='#fff',OK='#2f9e6b';
// a cut-out of height h; x,y is the point between its feet
// small dashed outlines use a picture with a thicker line (…s), so that they can be read on a phone
function sp(s,n,h,o={}){h=h||PH[n]||300;if(ART[n+'s']&&(n=='loafo'||n=='loafw'?h<130:/^oven[ow]$/.test(n)&&h<230))n+='s';const[w0,h0]=ART[n]||[600,800],w=h*w0/h0,sw=w*(o.sw??.9),sh=Math.max(16,w*.15),e=add('abs','','left:0;top:0;width:0;height:0',s);
  e.sh=add('abs',`<div style="width:100%;height:100%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,${o.shade??.3}),rgba(0,0,0,.1) 62%,transparent)"></div>`,`width:${sw}px;height:${sh}px;left:${-sw/2+w*.05}px;top:${-sh*.56}px${o.flat?';display:none':''}`,e);
  e.b=add('abs',`<img src="art/${n}.png" style="display:block;width:${w}px;height:${h}px">`,`left:${-w/2}px;top:${-h}px;width:${w}px;height:${h}px;transform-origin:50% ${o.mid?50:100}%`,e);e.w=w;e.h=h;e.seed=rnd(w+h+(o.seed||0)+n.length*7)*6;return e}
const at=(e,x,y,{o=1,s=1,r=0,up=0,fx=1,sy=1,calm}={})=>{const q=ROCK*(calm?0:1);e.style.opacity=o;e.style.transform=`translate(${x}px,${y}px)`;e.b.style.transform=`translateY(${-up}px) rotate(${r+.55*Math.sin(NOW*1.15+e.seed)*q}deg) scale(${s*fx*(2-sy)},${s*sy})`;
  const k=1-cl(up/300)*.5;e.sh.style.transform=`scale(${k*s})`;e.sh.style.opacity=1-cl(up/380)*.7};
let NOW=0;const ROCK=1;draws.push(t=>{NOW=t});
// comes in at a (drops on its feet), leaves at b
const live=(e,t,a,b,x,y,o={})=>{const i=cl((t-a)/.42),f=i<1?1-i*i:0,sq=Math.max(0,1-Math.abs((t-a-.47)/.13)),q=P(t,b,.34,io);at(e,x,y,{...o,o:cl((t-a)/.12)*(1-q)*(o.o??1),up:(o.up||0)+f*150+q*26,sy:1-.07*sq})};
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
// the $20 note of the opening; the dot is its seal
function note(s,o={}){const w=o.w||820,h=w*.44,e=mid(s,'paper','',w,h,`border-radius:${w*.018}px;${o.css||''}`);const z=w/820;e.innerHTML=`<div class=abs style="inset:${20*z}px;border:${4*z}px solid #17191c55;border-radius:${8*z}px"></div><div class=abs style="inset:${32*z}px;border:${2*z}px solid #17191c33;border-radius:${4*z}px"></div><div class="abs big" style="left:${62*z}px;top:${54*z}px;font-size:${76*z}px">${o.n||20}</div><div class="abs big" style="right:${62*z}px;bottom:${52*z}px;font-size:${76*z}px">${o.n||20}</div><div class="abs big" style="left:0;right:0;top:${122*z}px;text-align:center;font-size:${(o.size||118)*z}px">${o.txt||'$20'}</div>${o.sub?`<div class="abs" style="left:0;right:0;top:${(o.suby||250)*z}px;text-align:center;font-size:${34*z}px;font-weight:460;white-space:nowrap">${o.sub}</div>`:''}`;return e}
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
