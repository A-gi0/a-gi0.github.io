chapters.push(()=>{
  /* ── who types in the number? ─────────── */
  const a0=S('plan'), A=(w,n)=>W('plan',w,n), bk=A('mostly')-.3, pl=A('baker')-.5, k0=S('key');
  open('teal',a0,1082,560,30,{arc:0}); label(a0+.3,'Debt',WHITE);
  scene('who',a0-.05,pl+.3,s=>{const w=quest(s,'Who types it in?',960,120,150,WHITE),b=sp(s,'bank',700),n=sp(s,'banker',480),fi=mid(s,'paper','<div class="abs" style="left:60px;top:40px;font:600 150px Mono;letter-spacing:-.06em">$</div>',1000,250,'border-radius:36px'),ca=add('abs','',`left:190px;top:50px;width:12px;height:150px;background:${INK}`,fi);go(a0+.1,.5,...w.pt,60);ev(bk+.2,'pop');go(bk,.5,960,150,40,60);
    return t=>{const z=pl-.05;show(w,t,a0+.05,bk);put(fi,fade(t,a0+.2,bk),960,560,mix(.94,1,P(t,a0+.2,.5)));ca.style.opacity=Math.floor((t-a0)*2.2)%2?0:1;live(b,t,bk+.05,z,900,920);live(n,t,A('bank')-.2,z,1500,940)}});
  scene('plan',pl-.05,k0+.25,s=>{
    const b=sp(s,'baker',560),o=sp(s,'oven',430),d=sp(s,'ovenw',444,{flat:1}),o2=A('second')-.2,tw=A('twice')-.1,co=A('costs')-.3,sm=A('small')-.5,no=A('hasnt')-.2,L=[...Array(10)].map(()=>sp(s,'loaf',64,{flat:1})),D=[...Array(10)].map(()=>sp(s,'loafw',68,{flat:1})),tg=tag(s,240,146,104);tg.set('$10');
    const pk=mid(s,'paper mid big','$0',210,120,'border-radius:60px;font-size:76px');ev(o2+.1,'pop');for(let i=0;i<5;i++)ev(tw+i*.09,'tick');ev(co+.3,'pop');ev(no+.1,'wrong');go(pl-.05,.5,1200,200,34,100);go(o2-.1,.5,1563,240,30,90);go(co+.05,.45,1563,332,15,60);
    return t=>{const z=k0-.35;live(b,t,pl+.1,z,265,950,{up:hop(t,o2-.1,.4,1,30),r:-4*fade(t,no,z)});live(o,t,pl+.2,z,833,950);at(d,1563,956,{o:.9*fade(t,o2,z),s:mix(.9,1,P(t,o2,.4,back))});
      L.forEach((e,i)=>live(e,t,pl+.35+i*.03,z,565+(i%5)*134,470-Math.floor(i/5)*84));D.forEach((e,i)=>{at(e,1295+(i%5)*134,472-Math.floor(i/5)*84,{o:.9*P(t,tw+i*.045,.25)*(1-P(t,co-.05,.3)),calm:1})});
      pop(tg,t,co+.1,z,{x:1563,y:330,r:3*Math.sin(t*2)});pop(pk,t,no,z,{x:265,y:310})}});
  /* ── it types them in ─────────────────── */
  const K=(w,n)=>W('key',w,n), nt=K('it')-.2, ty=K('types')-.62, nw=K('new')-.3, v0=S('vanish'), V=(w,n)=>W('vanish',w,n), mo=V('so')-.35, pr0=S('promise');
  ground('teal',k0,0,0,0);PART.debt();
  // the people stand around it: the baker, the bank, and somebody whose money is left alone
  scene('loan',k0-.05,mo+.3,s=>{
    const b=sp(s,'baker',540),bq=sp(s,'bank',560),n=sp(s,'banker',470),g=sp(s,'granny',440),j=jar(s,190,240),C=[...Array(5)].map(()=>coin(s,70,'')),ok=mid(s,'',tick(OK,70),70,70),q=SH.debt,out_=nt-.1;ev(nt+.9,'tick');go(k0-.05,.5,820,300,46,100);
    return t=>{const z=mo;live(b,t,k0+.05,z,230,950,{up:hop(t,q.roll+.5,.4,1,30)});live(bq,t,k0+.05,z,1690,905);live(n,t,k0+.12,z,1420,950,{up:hop(t,q.hit-.12,.3,1,16)});
      live(g,t,nt,ty,710,950);put(j,fade(t,nt+.1,ty),960,830);C.forEach((e,i)=>put(e,fade(t,nt+.15,ty),928+(i%2)*62,890-Math.floor(i/2)*54,1,i*9));pop(ok,t,nt+.85,ty,{x:1050,y:715})}});
  /* ── a promise about tomorrow's bread ─── */
  const Q=(w,n)=>W('promise',w,n), nv=Q('if')-.25, so=Q('so')-.3, c0=S('circle');
  ground('teal',pr0,0,0,0);
  scene('today',pr0-.05,so+.3,s=>{
    const ov=Q('oven')-.25,br=Q('bread')-.3,b=sp(s,'baker',560),o=sp(s,'oven',440),n=sp(s,'banker',560),D=[...Array(10)].map(()=>sp(s,'loafw',76,{flat:1})),h1=tx(s,'Today',500,110,92,WHITE),h2=tx(s,'Tomorrow',1410,110,92,WHITE),v=svg(s,`<path d="M960 120V960" stroke="#fff" stroke-width=5 stroke-dasharray="4 20" stroke-linecap=round opacity=.5 />`),lo=Q('loss')-.15;
    const wb=Q('with')-.3;go(pr0-.05,.5,960,250,40,60);go(ov-.2,.5,...h1.stop,90);ev(ov+.2,'pop');go(br-.15,.5,...h2.stop,120);for(let i=0;i<5;i++)ev(br+i*.11,'tick');go(nv,.5,1740,420,44,80);ev(nv+.4,'whoosh2');ev(lo,'wrong');
    return t=>{const z=so-.05,f=P(t,nv+.25,.5,x=>x*x);live(b,t,pr0+.05,z,240,950,{up:hop(t,ov,.4,1,34)});live(o,t,ov-.1,z,690,950);show(h1,t,ov-.2,z);show(h2,t,br-.2,z);v.style.opacity=fade(t,ov-.2,z);
      D.forEach((e,i)=>at(e,1115+(i%5)*152,560+Math.floor(i/5)*130+f*(300+60*(i%3)),{o:.95*P(t,br+i*.055,.25)*(1-f),r:f*(i%2?30:-30),calm:1}));live(n,t,nv+.1,z,1410,950,{r:-5*P(t,lo,.3),up:hop(t,lo,.4,1,26)})}});
  scene('prom',so-.05,c0+.25,s=>{
    const w=tx(s,'A promise about tomorrow’s bread',960,250,116,WHITE),l=sp(s,'loafw',330,{flat:1}),a=tx(s,'New money',960,120,70,WHITE,'opacity:.7'),pm=Q('promise')-.2,to=Q('tomorrows')-.3;
    go(so,.5,960,660,84,60);ev(to+.15,'done');ev(pm,'pop');
    return t=>{const z=c0-.35;show(a,t,so+.05,z);a.style.opacity*=.7;show(w,t,pm,z);const k=P(t,to,.5,back);at(l,960,830,{o:fade(t,to,z),s:mix(.8,1,k),r:1.5*Math.sin(t*1.5),calm:1})}});
});
