chapters.push(()=>{
  /* ── who types in the number? ─────────── */
  const a0=S('plan'), A=(w,n)=>W('plan',w,n), bk=A('mostly')-.3, pl=A('baker')-.5, k0=S('key');
  open('teal',a0,1082,560,30,{arc:0}); label(a0+.3,'Debt',WHITE);
  scene('who',a0-.05,pl+.3,s=>{const w=tx(s,'Who types it in?',960,120,140,WHITE),b=sp(s,'bank',560),n=sp(s,'banker',400);go(a0+.1,.5,w.getBoundingClientRect().right+50,120+140*.8,24,60);ev(bk+.2,'pop');go(bk,.5,960,990,40,60);
    return t=>{const z=pl-.05;show(w,t,a0+.05,bk);live(b,t,bk+.05,z,960,900);live(n,t,A('bank')-.2,z,1420,920)}});
  scene('plan',pl-.05,k0+.25,s=>{
    const b=sp(s,'baker',450),o=sp(s,'oven',360),d=sp(s,'ovenw',372,{flat:1}),o2=A('second')-.2,tw=A('twice')-.1,co=A('costs')-.3,sm=A('small')-.5,no=A('hasnt')-.2,L=[...Array(10)].map(()=>sp(s,'loaf',78,{flat:1})),D=[...Array(10)].map(()=>sp(s,'loafw',82,{flat:1})),tg=tag(s,240,146,104);tg.set('$10');
    const pk=mid(s,'paper mid big','$0',210,120,'border-radius:60px;font-size:76px');ev(o2+.1,'pop');for(let i=0;i<5;i++)ev(tw+i*.09,'tick');ev(co+.3,'pop');ev(no+.1,'wrong');go(pl-.05,.5,1610,270,26,100);go(co+.05,.45,1560,392,15,60);
    return t=>{const z=k0-.35;live(b,t,pl+.1,z,300,930,{up:hop(t,o2-.1,.4,1,30),r:-4*fade(t,no,z)});live(o,t,pl+.2,z,840,930);at(d,1560,936,{o:.9*fade(t,o2,z),s:mix(.9,1,P(t,o2,.4,back))});
      L.forEach((e,i)=>live(e,t,pl+.35+i*.03,z,655+(i%5)*92,530-Math.floor(i/5)*80));D.forEach((e,i)=>{at(e,1375+(i%5)*92,533-Math.floor(i/5)*80,{o:.9*P(t,tw+i*.045,.25)*(1-P(t,co-.05,.3)),calm:1})});
      pop(tg,t,co+.1,z,{x:1560,y:392,r:3*Math.sin(t*2)});pop(pk,t,no,z,{x:300,y:400})}});
  /* ── it types them in ─────────────────── */
  const K=(w,n)=>W('key',w,n), nt=K('it')-.2, ty=K('types')-.35, nw=K('new')-.3, v0=S('vanish'), V=(w,n)=>W('vanish',w,n), mo=V('so')-.35, pr0=S('promise');
  const DX=960,DY=430,DR=96;
  ground('teal',k0,0,0,0);
  // money and its debt: the red dot and a dark one that is stuck to it
  scene('loan',k0-.05,mo+.3,s=>{
    const b=sp(s,'baker',400),n=sp(s,'banker',392),g=sp(s,'granny',330),j=jar(s,150,190),C=[...Array(5)].map(()=>coin(s,56,'')),kb=keys(s,['+ $10'],420,170),q=mid(s,'','',2*DR,2*DR,'border-radius:50%;background:radial-gradient(circle at 36% 28%,#3a4047,#15171a 60%,#08090a);box-shadow:0 20px 50px #0005'),hit=K('them')-.05,sp_=K('second')-.25,l1=tx(s,'$10 of money',DX,0,64,WHITE),l2=tx(s,'$10 of debt',DX,0,64,WHITE),ok=mid(s,'',tick(OK,70),70,70);
    const KX=1420,KY=850;go(k0-.05,.5,DX,300,40,100);go(ty,.4,KX,KY-150,40,80);go(hit-.16,.15,KX,KY-88,40,0,x=>x*x);ev(hit,'key');ev(hit,'pop');go(hit+.04,.6,DX,DY,DR,160,back);ev(sp_+.15,'whoosh2');ev(nt+.9,'tick');
    const SX=430,pay=V('pays')-.25,va=V('disappear')-.35;go(sp_,.55,DX-SX/2-20,DY,DR,0);path(va,.42,k=>({x:mix(DX-SX/2-20,DX,k*k),y:DY,r:mix(DR,k>.9?0:DR,cl((k-.8)/.2))}));hide(va+.4,mo+.35);ev(va+.4,'pop');
    return t=>{const z=mo,s2=P(t,sp_,.55,io),c=P(t,va,.42,x=>x*x),gone=P(t,va+.36,.1);live(b,t,k0+.05,z,260,930,{up:hop(t,hit+.5,.4,1,30)+hop(t,pay,.45,1,30)});live(n,t,k0+.12,ty+20,1750,930,{up:hop(t,hit-.12,.3,1,16),o:1-P(t,z,.3)});
      live(g,t,nt,ty,800,930);put(j,fade(t,nt+.1,ty),1010,835);C.forEach((e,i)=>put(e,fade(t,nt+.15,ty),985+(i%2)*50,880-Math.floor(i/2)*42,1,i*9));pop(ok,t,nt+.85,ty,{x:1085,y:740});
      const kk=P(t,ty-.1,.45);put(kb,cl((t-ty+.1)/.15)*(1-P(t,sp_+.2,.35)),KX,KY+60*(1-kk));kb.k[0].press(t,hit);
      put(q,t>sp_-.02?1-gone:0,mix(mix(DX,DX+SX/2+20,s2),DX,c),DY,1);l1.style.left=mix(DX-l1.w/2,DX-SX/2-20-l1.w/2,s2)+'px';l1.style.top=l2.style.top=DY+DR+34+'px';l2.style.left=DX+SX/2+20-l2.w/2+'px';show(l1,t,hit+.5,va);show(l2,t,sp_+.25,va)}});
  // most money is somebody's debt
  scene('most',mo-.05,pr0+.25,s=>{
    const NX=12,NY=5,G=[],ev_=V('everybody')-.2,hd=V('hardly')-.55;for(let y=0;y<NY;y++)for(let x=0;x<NX;x++){const X=300+x*120,Y=270+y*120,i=y*NX+x,cash=[17,31,44,8].includes(i);G.push({X,Y,i,cash,d:cash?0:mid(s,'','',74,74,'border-radius:50%;background:#08090acc'),c:coin(s,80,'')})}
    const a=lab(s,'money',640,905,48,WHITE),b=lab(s,'the debt behind it',1180,905,48,WHITE),ka=coin(s,56,''),kb=mid(s,'','',56,56,'border-radius:50%;background:#08090acc');go(mo,.5,960,130,44,40);ev(mo+.3,'whoosh2');ev(hd+.4,'whoosh');for(let i=0;i<8;i++)ev(hd+i*.1,'pop');
    return t=>{const z=pr0-.35,o=1-P(t,z,.3);G.forEach(({X,Y,i,cash,d,c})=>{const q=mo+.1+rnd(i)*.5,g=hd+rnd(i+.5)*.8,l=cash?0:P(t,g,.3,io),k=P(t,q,.35,back);put(c,cl((t-q)/.1)*o*(1-l),X,Y,mix(.5,1,k)*(1-.6*l));if(d)put(d,cl((t-q-.1)/.15)*o*(1-l),X+24*k*(1-l),Y+20*k*(1-l),mix(.5,1,k)*(1-.6*l))});
      const u=fade(t,V('debt')-.5,ev_+.6);put(ka,u,530,932);put(kb,u,925,932);a.style.opacity=b.style.opacity=u*.85}});
  /* ── a promise about tomorrow's bread ─── */
  const Q=(w,n)=>W('promise',w,n), nv=Q('if')-.25, so=Q('so')-.3, c0=S('circle');
  ground('teal',pr0,0,0,0);
  scene('today',pr0-.05,so+.3,s=>{
    const ov=Q('oven')-.25,br=Q('bread')-.3,b=sp(s,'baker',430),o=sp(s,'oven',380),n=sp(s,'banker',410),D=[...Array(10)].map(()=>sp(s,'loafw',100,{flat:1})),h1=tx(s,'Today',500,110,92,WHITE),h2=tx(s,'Tomorrow',1410,110,92,WHITE),v=svg(s,`<path d="M960 120V960" stroke="#fff" stroke-width=5 stroke-dasharray="4 20" stroke-linecap=round opacity=.5 />`),lo=Q('loss')-.15;
    const wb=Q('with')-.3;go(pr0-.05,.5,960,250,40,60);go(ov-.2,.5,660,215,30,90);ev(ov+.2,'pop');go(br-.15,.5,1410,300,40,120);for(let i=0;i<5;i++)ev(br+i*.11,'tick');go(nv,.5,1740,380,40,80);ev(nv+.4,'whoosh2');ev(lo,'wrong');
    return t=>{const z=so-.05,f=P(t,nv+.25,.5,x=>x*x);live(b,t,pr0+.05,z,310,930,{up:hop(t,ov,.4,1,34)});live(o,t,ov-.1,z,690,930);show(h1,t,ov-.2,z);show(h2,t,br-.2,z);v.style.opacity=fade(t,ov-.2,z);
      D.forEach((e,i)=>at(e,1180+(i%5)*130-20,590+Math.floor(i/5)*130+f*(300+60*(i%3)),{o:.95*P(t,br+i*.055,.25)*(1-f),r:f*(i%2?30:-30),calm:1}));live(n,t,nv+.1,z,1410,930,{r:-5*P(t,lo,.3),up:hop(t,lo,.4,1,26)})}});
  scene('prom',so-.05,c0+.25,s=>{
    const w=tx(s,'A promise about tomorrow’s bread',960,250,116,WHITE),l=sp(s,'loafw',330,{flat:1}),a=tx(s,'New money',960,120,70,WHITE,'opacity:.7'),pm=Q('promise')-.2,to=Q('tomorrows')-.3;
    go(so,.5,960,660,84,60);ev(to+.15,'done');ev(pm,'pop');
    return t=>{const z=c0-.35;show(a,t,so+.05,z);a.style.opacity*=.7;show(w,t,pm,z);const k=P(t,to,.5,back);at(l,960,830,{o:fade(t,to,z),s:mix(.8,1,k),r:1.5*Math.sin(t*1.5),calm:1})}});
});
