chapters.push(()=>{
  // ten people, ten loaves and ten new dollars: the whole of it is one long shot, see three/paths.js
  const a0=S('ten'), fa=S('fast'), Q=(w,n)=>W('fast',w,n), l0=S('lever'), L=(w,n)=>W('lever',w,n), e0=S('spare'), K=(w,n)=>W('spare',w,n), f0=S('fall');
  open('sun',a0,1270,710,95,{arc:0}); label(a0+.3,'Inflation');PART.bread();nights.push([SH.bread.dusk+.2,SH.bread.dawn+.4]);
  /* ── when it goes really fast ─────────── */
  const sd=Q('so')-.35, le=Q('and',3)-.35, ov=Q('so',2)-.35, nt=Q('notes')-.35;
  label(fa+.4,'When it goes too fast');
  scene('climb',fa+.1,sd+.3,s=>{
    const q=quest(s,'What if it goes really fast?',960,420,130),X=[400,960,1520],A=[Q('loaf')-.3,Q('two')-.35,Q('four')-.35],D=[Q('one')-.2,Q('two')-.1,Q('four')-.1],C=[['Today',64],['Next<br>month',56],['The month<br>after',40]].map(([x,z],i)=>page_(s,340,x,z,{seed:i})),Lo=X.map((_,i)=>sp(s,'loaf',150,{seed:i})),T_=[1,2,4].map((n,i)=>tx(s,'$'+n,X[i],[740,720,700][i],[150,200,260][i]));
    go(fa+.12,.5,...q.pt,80);T_.forEach((e,i)=>{go(D[i]-.1,.5,...e.stop,110);ev(A[i]+.1,'pop');ev(D[i]+.35,'tick')});
    return t=>{const z=sd;show(q,t,fa+.35,Q('a')-.3);C.forEach((e,i)=>{live(e,t,A[i],z-.14,X[i],450);live(Lo[i],t,A[i]+.1,z-.1,X[i],650);show(T_[i],t,D[i],z-.12)})}});
  scene('payday',sd-.05,le+.3,s=>{
    const me=sp(s,'you',440),b=sp(s,'baker',540),c=sp(s,'counter',250),cal=page_(s,330,'Pay<br>day',78),rn=Q('spend')-.15,bu=Q('day')-.25,sv=Q('nobody')-.3,no=Q('saves')-.05,j=jar(s,300,380,'#fff','#fff'),x_=mid(s,'',cross(RED,130),130,130),N_=[...Array(5)].map((_,i)=>note(s,{w:190})),L_=loaves(s,5,92);
    go(sd,.5,960,150,46,60);go(no-.35,.5,640,330,46,120);ev(rn,'whoosh2');ev(bu+.5,'done');ev(no+.05,'wrong');for(let i=0;i<5;i++){ev(bu+i*.09,'tick');ev(bu+.55+i*.09,'pop')}
    return t=>{const z=le,w=walk(t,rn,.85,620,1080,4,34),e=P(t,sv-.05,.3);live(cal,t,sd+.22,z,300,520);live(me,t,sd+.05,z,w.x,960,{up:w.up+hop(t,bu+.9,.4,1,24),r:w.r});live(b,t,sd+.2,z,1610,940);live(c,t,sd+.25,z,1560,985);
      // the whole pay flies over the counter at once, and the bread comes back
      N_.forEach((n,i)=>{const[x,y,p]=fly(t,bu+i*.09,.5,w.x-40+i*16,960-me.h-50-i*13,1560,700,170);put(n,cl((t-sd-.3)/.15)*(1-P(t,bu+i*.09+.4,.14)),x,y,mix(1,.7,p),-7+i*4)});
      L_.forEach((l,i)=>{const a=bu+.55+i*.09,[x,y]=fly(t,a,.5,1540,720,1010+(i%3)*145-(i>2?-72:0),i>2?400:484,150);at(l,x,y,{o:cl((t-a)/.1)*(1-P(t,z,.3)),calm:1})});
      put(j,fade(t,sv,z),640,770,mix(.9,1,P(t,sv,.45,back)));me.style.opacity*=1;pop(x_,t,no,z,{x:640,y:780});cal.style.opacity*=1}});
  scene('lent',le-.05,ov+.3,s=>{
    const h1=tx(s,'You lend this',490,90,92),h2=tx(s,'You get this back',1430,90,92),n1=note(s,{w:540,art:'bill10'}),n2=note(s,{w:540,art:'bill10'}),gb=Q('what',2)-.3,al=Q('almost')-.4,L_=loaves(s,10,92),c=slice(s,92),v=svg(s,`<path d="M960 90V1000" stroke="${INK}" stroke-width=4 stroke-dasharray="4 18" stroke-linecap=round opacity=.45 />`),l1=lab(s,'enough for ten loaves',490,900,54),l2=lab(s,'enough for a slice',1430,900,54);
    go(le,.5,...h1.stop,80);go(gb,.5,...h2.stop,120);for(let i=0;i<10;i++)ev(le+.45+i*.05,'tick');ev(gb+.35,'pop');ev(al+.15,'wrong');
    return t=>{const z=ov;show(h1,t,le,z);show(h2,t,gb,z);v.style.opacity=fade(t,gb,z);put(n1,fade(t,le+.1,z),490,370,1,-1.5);put(n2,fade(t,gb+.1,z),1430,370,1,1.5);L_.forEach((e,i)=>live(e,t,le+.4+i*.05,z,190+(i%5)*150,i>4?850:745));live(c,t,al,z,1430,800);show(l1,t,le+.7,z);show(l2,t,al+.1,z)}});
  scene('nobuild',ov-.05,nt+.3,s=>{
    const b=sp(s,'baker',540),o=sp(s,'oveno',470,{flat:1}),ge=Q('gets')-.3,ei=Q('either')-.3,fx=1240,fy=945-.325*470;go(ov,.5,fx,fy,46,100);go(ei+.15,.42,fx,945-46,46,0,x=>x*x);ev(ei+.55,'wrong');
    return t=>{const z=nt;live(b,t,ov+.05,z,620,945,{r:-5*fade(t,ei+.2,z)});at(o,fx,950,{o:fade(t,ov+.1,ei+.1,.3),calm:1})}});
  scene('belief',nt-.05,l0+.25,s=>{
    const n=note(s,{w:820}),N=['farmer','granny','builder','you','teacher','shoemaker','woman'],X=i=>210+i*250,e=N.map(n=>sp(s,n,PH[n]*.98)),nb=Q('nobody',4)-.1,Y=i=>1010-e[i].h-62,O=e.map(()=>mid(s,'',tick(OK,92),92,92)),C=e.map(()=>mid(s,'',cross(RED,92),92,92)),f=i=>nb+.15+((i*3)%7)*.17;
    go(nt,.5,960,86,44,80);N.forEach((_,i)=>{ev(nt+.25+i*.05,'tick');ev(f(i),'wrong')});go(nb+1.3,.6,1640,200,44,100);
    return t=>{const z=l0-.35;put(n,fade(t,nt+.05,z),960,320,mix(.94,1,P(t,nt+.05,.5)),.6*Math.sin(t));e.forEach((p,i)=>{live(p,t,nt+.1+i*.04,z,X(i),1010,{r:-5*fade(t,f(i),z)});pop(O[i],t,nt+.25+i*.05,f(i)-.05,{x:X(i),y:Y(i)});pop(C[i],t,f(i),z,{x:X(i),y:Y(i)})})}});
  /* ── the central bank ─────────────────── */
  const lv=L('but')-.35, cb=L('central')-.35, fb=L('for')-.45, ck=L('it')-.3;
  label(l0+.3,'The central bank');
  scene('cbank',l0-.05,lv+.3,s=>{
    const c=sp(s,'cbank',500),tg=tag(s,420,240,170),w=tx(s,'The central bank',960,76,124),l=lab(s,'the bank for the banks',960,214,62),B_=[0,1].map(i=>sp(s,'bank',290,{seed:i})),lo=sp(s,'loafo',190,{flat:1}),no=mid(s,'',cross(RED,120),120,120),n=t=>1+Math.floor(8*cl((t-l0-.35)/(cb-l0-.3))**1.6);
    go(l0+.02,.5,960,222,18,90);go(cb,.55,...w.stop,120);for(let i=0;i<8;i++)ev(l0+.5+i*.22,'tick');ev(cb+.3,'done');ev(fb+.3,'pop');ev(ck+.75,'wrong');
    return t=>{const z=lv;tg.set('$'+n(t));pop(tg,t,l0+.1,cb,{x:960,y:200,r:4*Math.sin(t*5)});live(c,t,cb,z,960,950);show(w,t,cb+.05,z);show(l,t,fb,z);B_.forEach((b,i)=>live(b,t,fb+.05+i*.1,ck,[240,1680][i],950));at(lo,1680,700,{o:fade(t,ck,z),calm:1});pop(no,t,ck+.65,z,{x:1680,y:610})}});
  /* ── the lever: down, and up ──────────── */
  const dn=L('down')-.1, up=L('up')-.1, mp=L('more')-.35, mt=L('more',2)-.25, fw=L('fewer')-.35, ca=L('calm')-.5;
  scene('lever',lv-.05,e0+.3,s=>{
    const l=lever(s),in_=L('and')-.1,LO=-36,HI=36,w=tx(s,'Interest',1290,420,200),A=kf(0,[[dn,.8,LO],[up,.9,HI]]),c1=tx(s,'Cheap loans',0,915,74),c2=tx(s,'Expensive loans',0,196,74),N=['you','teacher','farmer','woman','builder'],X=i=>1075+i*185,e=N.map(n=>sp(s,n,PH[n]*.82)),Y=i=>1000-e[i].h-56,yes=i=>mp+.25+i*.16,nay=i=>fw+.1+(i-1)*.16,K_=N.map(()=>[0,1,2].map(()=>coin(s,76,'$1'))),C=N.map(()=>mid(s,'',cross(INK,64),64,64));
    c1.style.left='560px';c2.style.left='740px';C[0].style.opacity=0;const[x0,y0]=l.ball(0);go(lv,.5,x0,y0,52,90);go(up-.35,.3,...l.ball(LO),52,0);pull(l,dn,.8,0,LO);pull(l,up,.9,LO,HI);ev(dn+.05,'whoosh2');ev(dn+.75,'pop');ev(up+.05,'whoosh2');ev(up+.85,'pop');for(let i=0;i<4;i++){ev(yes(i),'tick');ev(mt+.1+i*.14,'pop');ev(nay(i+1),'tick')}ev(ca+.4,'done');
    // the price climbs while loans are cheap, and calms down when they are not
    const v=svg(s,`<path fill=none stroke="${INK}" stroke-width=11 stroke-linecap=round stroke-linejoin=round />`),p=v.querySelector('path'),t1=mp+.2,t2=ca+1.1,px=t=>1090+620*cl((t-t1)/(t2-t1)),d1=up+.9-t1,rise=kf(0,[[t1,d1,210,x=>x*x],[up+.9,1.9,210+210*1.9/d1,x=>1-(1-x)**2]]),py=t=>430-rise(t),pl=lab(s,'Prices',0,0,60,INK,'font-weight:560');
    return t=>{const z=e0-.38,o=fade(t,lv,z);l.set(A(t),o);show(w,t,in_,dn-.05);show(c1,t,dn+.45,up);show(c2,t,up+.55,z);
      e.forEach((q,i)=>{const d=i?P(t,nay(i),.35):0;live(q,t,mp-.1+i*.06,z,X(i),1000,{o:1-.55*d,up:i<4?hop(t,yes(i),.38,1,22):0});K_[i].forEach((k,j)=>pop(k,t,i<4?mt+.05+i*.14+j*.08:1e8,i?nay(i):z,{x:X(i)+(j-1)*38,y:Y(i)-8-(j==1?30:0),r:j*14-12}));if(i)pop(C[i],t,i<4?nay(i)+.15:yes(3)+.3,z,{x:X(i),y:Y(i)+8})});
      if(t>t1){let d='';for(let u=t1,T_=Math.min(t,t2);;u=Math.min(T_,u+.08)){d+=`${d?'L':'M'}${px(u).toFixed(1)} ${py(u).toFixed(1)}`;if(u>=T_)break}p.setAttribute('d',d)}v.style.opacity=t>t1?o:0;show(pl,t,t1+.2,z,{dy:0,oy:0});pl.style.left=px(Math.min(t,t2))+22+'px';pl.style.top=py(t)-38+'px'}});
  /* ── a keyboard behind glass ──────────── */
  scene('spare',e0-.05,f0+1,s=>{
    const c=sp(s,'cbank',430),bx=1300,by=540,f=mid(s,'paper','',780,700,'border-radius:38px'),h=add('abs big','Only in an emergency','left:0;right:0;top:44px;text-align:center;font-size:62px',f),h2=add('abs lab','break the glass','left:0;right:0;top:122px;text-align:center;font-size:46px;opacity:.66',f),in_=add('abs','',`left:50px;top:206px;width:680px;height:444px;border-radius:24px;background:linear-gradient(160deg,#22292e,#111417);box-shadow:inset 0 10px 26px #000a`,f),kb=keys(s,['+ $'],400,190),G=mid(s,'',`<svg width=680 height=444 viewBox="0 0 680 444" style="display:block;overflow:visible">${[[0,0,250,0,300,190,0,150],[250,0,680,0,680,120,300,190],[680,120,680,330,300,190],[680,330,680,444,420,444,300,190],[420,444,160,444,300,190],[160,444,0,444,0,290,300,190],[0,290,0,150,300,190]].map(q=>`<polygon points="${q.join(' ')}" fill="#dff1f433" stroke="#ffffff" stroke-opacity=0 stroke-width=3 />`).join('')}<path class=sh d="M70 400L330 40M140 420L400 60" stroke="#fff" stroke-width=14 stroke-linecap=round opacity=.28 /></svg>`,680,444),PG=[...G.querySelectorAll('polygon')],sh=G.querySelector('.sh'),gy=by-350+206+222,br=K('types')-.55,ty=K('types')+.02,C=[...Array(16)].map((_,i)=>coin(s,92,'$1'));
    kb.k[0].cap.style.fontSize='92px';go(e0,.5,960,140,48,40);go(br-.28,.28,bx-50,gy-30,50,40,x=>x*x);go(br+.06,.3,bx,gy-170,50,10,x=>1-(1-x)**2);go(ty-.16,.14,bx,gy-62,50,0,x=>x*x);go(ty+.1,.4,bx,gy-175,50,0);ev(br,'wrong');ev(br+.06,'whoosh2');ev(ty,'key');for(let i=0;i<16;i+=2)ev(ty+.2+i*.05,'pop');
    return t=>{const b=P(t,br,.75,x=>x),o=cl((t-e0)/.25);live(c,t,e0+.05,1e9,430,950,{up:hop(t,ty+.2,.4,1,18)});const k=P(t,e0+.1,.5);put(f,o,bx,by+40*(1-k));put(kb,o,bx,gy+10+40*(1-k),.94);kb.k[0].press(t,ty);put(G,o,bx,gy+40*(1-k));sh.style.opacity=.28*(1-cl(b*6));PG.forEach((p,i)=>{const a=[-2.3,-1.0,-.1,.9,1.7,2.6,3.14][i],r=b*260;p.style.transformOrigin='300px 190px';p.style.transform=`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+620*b*b}px) rotate(${(i%2?1:-1)*80*b}deg)`;p.style.strokeOpacity=b>0?.8:0;p.style.opacity=1-cl((b-.55)/.45)});
      C.forEach((e,i)=>{const a=ty+.15+i*.055,X=[700,810,760,880,650,840,720,800,690,770,860,740,830,680,790,755][i],Y=[1010,1016,1000,1012,1004,930,924,936,850,842,852,770,778,1020,690,1018][i],[x,y,q]=fly(t,a,.6,bx,gy-40,X-60,Y-20,330);put(e,cl((t-a)/.08),x,y,mix(.6,1,q),(i*53)%40-20+200*(1-q))})}});
});
