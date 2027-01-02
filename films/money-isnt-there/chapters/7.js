chapters.push(()=>{
  /* ── an asset keeps earning ───────────── */
  const a0=S('asset'), A=(w,n)=>W('asset',w,n), c0=S('cost'), C=(w,n)=>W('cost',w,n), pa=C('and',2)-.35, bw=S('between'), B=(w,n)=>W('between',w,n), m0=S('ask'), M=(w,n)=>W('ask',w,n), co=A('a',2)-.35;
  let YS;
  open('sun',a0,960,660,84,{arc:0});label(a0+.3,'Asset or cost?');
  scene('asset',a0-.05,c0+.95,s=>{
    const w=add('abs','','left:0;top:0;width:0;height:0;transform-origin:0 0',s),o=sp(w,'oven',560),lo=mid(w,'paper','<div class="abs" style="left:38px;top:34px;font-size:46px;font-weight:460;opacity:.7">The loan</div><div class="abs" style="left:34px;bottom:30px;font:600 96px Mono;letter-spacing:-.07em">$11</div>',400,250,'border-radius:20px'),ok=mid(w,'',tick(OK,120),120,120),G=[...Array(14)].map(()=>coin(w,92,'$')),ke=A('keeps')-.35,go_=A('gone')-.35,as=A('asset')-.35,D_=(co-.1-ke)/14,gx=i=>980+(i%5)*96+(Math.floor(i/5)%2)*40,gy=i=>905-Math.floor(i/5)*80,
      h1=tx(s,'It keeps earning',960,62,120),h2=tx(s,'An asset',960,50,150),v=svg(s,`<path d="M960 250V1000" stroke="${INK}" stroke-width=4 stroke-dasharray="4 18" stroke-linecap=round opacity=.35 />`),p1=sp(s,'you',400,{seed:2}),cp=sp(s,'book',150,{flat:1}),p2=sp(s,'doctor',500),gc=sp(s,'gradcap',150,{flat:1}),jb=A('better')-.4,l0=lab(s,'a good oven',470,975,56),l1=lab(s,'a course',1180,975,56),l2=lab(s,'a better job',1620,975,56),ar=svg(s,`<path d="M1330 640Q1400 570 1470 640" fill=none stroke="${INK}" stroke-width=8 stroke-linecap=round stroke-dasharray="2 22"/>`);
    go(a0+.2,.5,960,330,46,60);go(ke,.5,...h1.stop,90);go(as,.5,...h2.stop,90);for(let i=0;i<14;i++)ev(ke+.5+i*D_,'tick');ev(go_+.15,'done');ev(as+.3,'pop');ev(co+.15,'pop');ev(jb+.2,'done');ev(A('one')-.1,'pop');
    return t=>{const z=1e9,k=P(t,co-.05,.7,io),S_=mix(1,.66,k);w.style.transform=`translate(${-130*k}px,${930*(1-S_)-10*k}px) scale(${S_})`;
      live(o,t,a0+.15,z,560,930,{up:hop(t,ke,co-ke,Math.round((co-ke)/.42),9)});G.forEach((g,i)=>{const u=ke+.1+i*D_,[x,y,p]=fly(t,u,.5,600,760,gx(i),gy(i),190);put(g,cl((t-u)/.08),x,y,mix(.5,1,p),(i*41)%30-15)});
      const q=P(t,go_+.35,.5,io);put(lo,cl((t-a0-.35)/.15)*(1-q),1560,420-40*q,mix(.9,1,P(t,a0+.35,.45,back)),2);pop(ok,t,go_,go_+.5,{x:1730,y:330});
      show(h1,t,ke+.1,as-.2);show(h2,t,as+.12,z);v.style.opacity=P(t,co,.4);show(l0,t,co+.2,z);live(p1,t,co+.1,z,1150,930);live(cp,t,co+.25,z,1270,820);ar.style.opacity=P(t,jb,.35)*.7;live(p2,t,jb+.1,z,1620,930,{up:hop(t,A('one')-.2,.4,1,30)});live(gc,t,jb+.35,z,1628,490,{up:hop(t,A('one')-.2,.4,1,30)});show(l1,t,co+.2,z);show(l2,t,jb+.15,z)}});
  /* ── a cost is over, and the bill stays ── */
  open('white',c0,960,300,46,{arc:60});
  scene('holiday',c0-.05,pa+.3,s=>{
    const ju=C('just')-.35,lo=C('its')-.3,ov=C('over')-.45,ne=C('it')-.35,bi=C('but')-.3,st=C('still')-.25,z=pa,be=sp(s,'beach',600),me=sp(s,'you',470),cd=mid(s,'',`<svg width=360 height=226 viewBox="0 0 360 226" style="display:block;overflow:visible;filter:drop-shadow(0 12px 16px #0004)"><defs><linearGradient id=cdg x1=0 y1=0 x2=1 y2=1><stop offset=0 stop-color="#1d5052"/><stop offset=1 stop-color="#0c2628"/></linearGradient></defs><rect width=360 height=226 rx=22 fill="url(#cdg)"/><rect x=32 y=70 width=58 height=44 rx=8 fill="#e9bd59"/><path d="M32 92H90M61 70V114" stroke="#b58a2c" stroke-width=3 /><g fill="#fff" font-family="Mono" font-size=27 font-weight=600 letter-spacing=-1><text x=32 y=158>4000 1234 5678 9010</text></g><text x=32 y=198 fill="#fff" opacity=.75 font-family="Outfit" font-size=22>CREDIT CARD</text><path d="M300 74a30 30 0 0 1 0 40M312 66a46 46 0 0 1 0 56" stroke="#fff" stroke-width=5 fill=none opacity=.8 stroke-linecap=round /></svg>`,360,226),h1=tx(s,'Just a cost',960,50,150),h2=tx(s,'The bill is still there',960,62,120),bl=mid(s,'paper','<div class="abs" style="left:44px;top:38px;font-size:48px;font-weight:460;opacity:.7">Your bill</div><div class="abs" style="left:40px;bottom:36px;font:600 128px Mono;letter-spacing:-.07em">$1,000</div>',560,330,'border-radius:22px'),z0=tag(s,300,150,104),XB=640,YB=950;z0.set('$0');
    go(ju,.5,...h1.stop,80);go(bi,.5,...h2.stop,80);ev(c0+.3,'pop');ev(C('credit')-.2,'key');ev(lo+.1,'done');ev(ov+.1,'whoosh2');ev(ne+.5,'wrong');ev(bi+.3,'pop');ev(st+.1,'tick');
    return t=>{const g=P(t,ov,.8,io);live(be,t,c0+.2,z,XB,YB,{up:hop(t,lo,.9,3,18)});be.b.style.opacity=1-.88*g;be.sh.style.opacity=1-g;live(me,t,ov+.35,z,XB,YB+30,{r:-6*fade(t,ne+.4,z)});show(h1,t,ju,bi-.2);show(h2,t,bi+.12,z);
      const k=P(t,bi,.5,io);put(cd,cl((t-C('credit')+.3)/.15)*(1-P(t,z,.3)),1400,mix(640,470,k),mix(.8,1.35,P(t,C('credit')-.3,.45,back))*mix(1,.8,k),mix(-5,-8,k));put(bl,cl((t-bi)/.12)*(1-P(t,z,.3)),1440,780,mix(.86,1,P(t,bi,.45,back))*(1+.06*hop(t,st,.45,1,1)),2);pop(z0,t,ne+.35,z,{x:XB+10,y:345,r:3*Math.sin(t*2)})}});
  // and the bill that nobody pays
  scene('doubling',pa-.05,bw+.95,s=>{
    const V_=[1000,1200,1440,1728,2074],X=i=>400+i*280,KH=.262,Y=900,an_=C('a',5)-.3,fo=C('years')-.1,h=tx(s,'Pay nothing back, at 20%',960,64,104),B_=V_.map((v,i)=>add('abs','',`left:${X(i)-105}px;width:210px;bottom:${1080-Y}px;border-radius:20px 20px 0 0;background:linear-gradient(150deg,${i?'#3a4047,#15171a':'#f4d487,#d9a63f'});box-shadow:0 14px 30px #0003`,s)),n=V_.map((v,i)=>tx(s,'$'+v.toLocaleString('en-US'),X(i),Y-v*KH+22,60,i?WHITE:INK)),l=V_.map((_,i)=>lab(s,i?'Year '+i:'Today',X(i),Y+20,50)),T_=V_.map((_,i)=>i?an_+.1+(i-1)*(fo-an_-.1)/3.1:pa+.25),D=svg(s,`<path d="M${X(0)+120} ${Y-2000*KH}H1700" fill=none stroke="${RED}" stroke-width=6 stroke-dasharray="4 20" stroke-linecap=round />`),dl=lab(s,'double',1770,Y-2000*KH-34,58,RED);YS=[X(4),Y-2074*KH-62,44];
    go(pa,.5,...h.stop,90);go(T_[1]-.45,.4,X(0),Y-1000*KH-62,44,70);V_.forEach((v,i)=>{if(i)go(T_[i],.42,X(i),Y-v*KH-62,44,90);ev(T_[i]+.3,i==4?'wrong':'tick')});
    return t=>{const z=1e9;show(h,t,pa+.25,z);V_.forEach((v,i)=>{const k=P(t,T_[i],.5),v0=i?V_[i-1]:0;B_[i].style.height=mix(v0,v,k)*KH+'px';B_[i].style.opacity=cl((t-T_[i])/.1);show(n[i],t,T_[i]+.1,z);show(l[i],t,T_[i]-.1,z)});D.style.opacity=.8*P(t,an_+.2,.4);show(dl,t,C('doubles')-.3,z)}});
  /* ── somewhere in between ─────────────── */
  open('teal',bw,...YS,44,{arc:0});
  scene('inbetween',bw-.05,m0+.95,s=>{
    const so=B('somewhere')-.35,nt=B('it')-.35,bu=B('but')-.35,rn=B('rent')-.3,Y=850,o=sp(s,'oven',380),be=sp(s,'beach',380),h=sp(s,'house',400),h1=tx(s,'Somewhere in between',960,60,120,WHITE),l1=tx(s,'Asset',300,Y+56,84,WHITE),l2=tx(s,'Cost',1620,Y+56,84,WHITE),ln=svg(s,`<path d="M300 ${Y+22}H1620" stroke="#fff" stroke-width=8 stroke-linecap=round opacity=.55 /><circle cx=300 cy=${Y+22} r=15 fill="#fff"/><circle cx=1620 cy=${Y+22} r=15 fill="#fff"/>`),z0=tag(s,250,130,88),rc=mid(s,'paper','<div class="abs" style="left:0;right:0;top:34px;text-align:center;font-size:44px;font-weight:460;opacity:.7">Rent due</div><div class="abs big" style="left:0;right:0;top:92px;text-align:center;font-size:92px">$1,500</div><svg class=abs width=360 height=220 viewBox="0 0 360 220" style="left:0;top:0"><path d="M30 190L330 34" stroke="#e4311f" stroke-width=13 stroke-linecap=round fill=none /></svg>',360,220,'border-radius:16px'),pt_=rc.querySelector('path');z0.set('$0');
    go(so-.2,.55,...h1.stop,60);ev(bw+.3,'pop');ev(bw+.45,'tick');ev(bw+.55,'tick');ev(nt+.3,'tick');ev(bu+.2,'pop');ev(rn+.25,'done');
    return t=>{const z=1e9,x=960;live(o,t,bw+.3,z,300,Y);live(be,t,bw+.4,z,1620,Y);ln.style.opacity=P(t,bw+.2,.4);show(l1,t,bw+.35,z);show(l2,t,bw+.45,z);live(h,t,bw+.12,z,x,Y+6,{up:hop(t,so+.1,.45,1,26)+hop(t,rn+.3,.45,1,26)});show(h1,t,so,z);pop(z0,t,nt+.15,bu-.1,{x:1235,y:280,r:3*Math.sin(t*2)});
      put(rc,cl((t-bu-.05)/.12),1300,318+5*Math.sin(t*1.3),mix(.85,1,P(t,bu+.05,.45,back)),-3);draw(pt_,P(t,rn+.15,.4,io))}});
  /* ── one question before you borrow ───── */
  const bu=M('but')-.35, as=M('so',2)-.4, q1=M('will')-.4, q2=M('or')-.35, r0=S('real');
  open('white',m0,960,340,42,{arc:60});label(m0+.3,'Before you borrow',INK,2.5);
  // a debt looks dangerous, until you look closer
  scene('notafraid',m0-.05,bu+.3,s=>{
    const y=sp(s,'you',620),d=dark(s,620),h=tx(s,'Nothing to be afraid of',960,62,120),af=M('afraid')-.75;go(af+.15,.5,...h.stop,70);ev(af+.1,'whoosh2');ev(af+.9,'done');
    return t=>{iris(s,t,m0,.95,960,340);const z=bu,k=P(t,af,1,io),S_=mix(1,.36,k);show(h,t,af+.1,z);put(d,P(t,m0+.05,.4)*(1-P(t,z,.3)),1380,945-310*S_+6*Math.sin(t*1.5),S_);live(y,t,m0+.1,z,mix(430,720,P(t,af+.3,.8,io)),945,{r:-7*(1-k),up:hop(t,af+.3,.8,3,18)})}});
  // somebody has to keep the promise: you, later
  scene('later',bu-.05,q1+.3,s=>{
    const a=sp(s,'you',520),b=sp(s,'you',520,{seed:5}),pr=M('promise')-.35,fu=M('future')-.35,ke=M('keep')-.35,ak=M('ask')-.35,p=mid(s,'paper mid big','I’ll pay it back',520,190,'border-radius:20px;font-size:70px'),h1=tx(s,'A promise',960,62,120),h2=tx(s,'Your future self has to keep it',960,62,104),h3=tx(s,'So ask one question',960,62,120),l1=lab(s,'you, today',360,975,58),l2=lab(s,'you, later',1560,975,58),v=svg(s,`<path d="M590 700H1330" stroke="${INK}" stroke-width=8 stroke-linecap=round stroke-dasharray="2 24" opacity=.45 />`);
    go(bu,.5,...h1.stop,60);go(fu,.5,...h2.stop,80);go(as,.5,...h3.stop,80);ev(pr+.1,'pop');ev(fu+.15,'whoosh2');ev(ke+.1,'tick');ev(ak+.1,'pop');
    return t=>{const z=q1;show(h1,t,bu,fu-.2);show(h2,t,fu+.12,as-.2);show(h3,t,as+.12,z);live(a,t,bu+.1,z,360,950,{up:hop(t,pr,.4,1,26)});live(b,t,fu,z,1560,950,{up:hop(t,ke,.4,1,26)+hop(t,ke+.45,.35,1,14)});show(l1,t,bu+.25,z);show(l2,t,fu+.1,z);v.style.opacity=fade(t,fu,z);v.style.clipPath=`inset(0 ${1920-mix(580,1350,P(t,fu,.8,io))}px 0 0)`;
      const k=P(t,fu+.1,.9,io),m=P(t,ak-.1,.6,io),x=mix(mix(500,1430,k),960,m),y=mix(330,560,m)-120*Math.sin(Math.PI*k);put(p,cl((t-pr)/.12)*(1-P(t,z,.3)),x,y,mix(.9,1.3,m),2*Math.sin(t*1.3)-3*(1-m))}});
  // the question: which way do the coins go?
  let QP;
  scene('question',q1-.05,r0+.95,s=>{
    const me=sp(s,'you',620),h1=quest(s,'Will this pay me back?',1130,190,126),h2=quest(s,'Or will I be paying it back?',1130,600,104),o=sp(s,'oven',230),be=sp(s,'beach',230),n=6,I=[...Array(n)].map(()=>coin(s,84,'$')),O=[...Array(n)].map(()=>coin(s,84,'$')),X0=520,X1=1560;QP=h2.pt;
    go(q1,.5,...h1.pt,90);go(q2,.5,...h2.pt,110);for(let i=0;i<4;i++){ev(q1+.5+i*.3,'pop');ev(q2+.5+i*.3,'tick')}
    return t=>{const z=1e9;live(me,t,q1+.28,z,260,985,{up:hop(t,q1+.7,.45,1,26)});show(h1,t,q1+.25,z);show(h2,t,q2+.05,z);h1.style.opacity*=1-.55*P(t,q2,.4);live(o,t,q1+.3,z,1690,545,{o:1-.5*P(t,q2,.4)});live(be,t,q2+.3,z,1690,965);
      const flow=(c,i,a,dir,y)=>{const u=(t-a)/2.1-i/n;if(u<0){c.style.opacity=0;return}const p=u%1,x=dir<0?mix(X1,X0,p):mix(X0,X1,p);put(c,cl(p/.08)*cl((1-p)/.08),x,y-46*Math.sin(Math.PI*p),1,dir*p*200)};
      I.forEach((c,i)=>flow(c,i,q1+.45,-1,455));I.forEach(c=>c.style.opacity*=1-.6*P(t,q2,.4));O.forEach((c,i)=>flow(c,i,q2+.45,1,875))}});
  /* ── is any of it real? ───────────────── */
  const R=(w,n)=>W('real',w,n), dg=R('dig')-.35, yl=R('youll')-.35, th=R('that')-.35, f0=S('forget');
  ground('white',r0,.95,...QP);ev(r0,'whoosh');
  scene('real',r0-.05,f0+.95,s=>{
    const Q3=x=>x*x*(3-2*x),look=kf(505,[[dg,2.0,1880,Q3],[yl,1.0,2560,Q3]]),dy=kf(666,[[dg,1.95,1840,Q3],[yl,.95,2560,Q3]]),dr=kf(17.6,[[dg,.5,52]]),e=layers(s,t=>[look(t),1+.02*P(t,r0,f0+.9-r0,lin)],()=>dy(NOW)),q=e.T('Is any of it real?',380,112,INK),gd=R('gold')-.35,bk=R('bake')-.3;
    go(r0+.1,.5,960,666,17.6,120);path(r0+.6,f0-.45-r0-.6,k=>{const t=r0+.6+k*(f0-.45-r0-.6);return{...e.px(t,960,dy(t)),r:dr(t)}});ev(dg+.1,'whoosh2');ev(gd+.1,'wrong');ev(yl+.1,'whoosh2');ev(yl+.95,'pop');ev(th+.2,'done');[0,1,2].forEach(i=>ev(bk+i*.14,'pop'));
    q.style.left='1100px';return t=>{iris(s,t,r0,.95,...QP);e.draw(t);show(q,t,r0+.3);[e.d1,e.g1,e.p1].forEach(x=>x.style.opacity=1);[e.d2,e.g2].forEach(x=>x.style.opacity=.8);show(e.p2,t,th);at(e.bank,560,1370);e.gold.forEach((c,i)=>{put(c,.28,560+((i*37)%15-7),2010-i*c.k);c.style.zIndex=i});e.no.style.zIndex=9;pop(e.no,t,gd,1e9,{x:560,y:1940});at(e.bk,560,2860,{up:hop(t,th+.1,.45,1,40)});put(e.ck,1,1190,2790);e.lo.forEach((l,i)=>at(l,e.X[i],2850,{calm:1,up:hop(t,bk+i*.14,.4,1,26)}))}});
});
