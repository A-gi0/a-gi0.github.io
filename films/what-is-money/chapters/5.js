chapters.push(()=>{
  /* ── your savings are somebody's mortgage ─ */
  const c0=S('chain'), C=(w,n)=>W('chain',w,n), th=C('and',3)-.35, x0=S('exist'), E_=(w,n)=>W('exist',w,n), t0=S('tax');
  open('white',c0,960,660,84,{arc:0});
  scene('chain',c0-.05,th+.9,s=>{
    const X=[250,725,1200,1675],Y=860,N=['farmer','woman','builder','you'],L=['Your neighbour','The seller','The car maker','You'],H_=[500,470,470,430],P_=N.map((n,i)=>sp(s,n,H_[i])),l=L.map((a,i)=>lab(s,a,X[i],Y+36,50)),A=['$200,000','$30,000','$3,600','$500 saved'],by=C('borrows')-.3,hs=C('house')-.35,se=C('seller')-.35,ca=C('buys')-.15,pa=C('pays')-.3,sv=C('save')-.3,so=C('so')-.35,be=C('began')-.35,T_=[by,se,pa,sv];
    const am=A.map((a,i)=>tx(s,a,X[i],190,66)),ho=sp(s,'house',180),car=sp(s,'car',150),car2=sp(s,'car',150,{seed:3}),d=dark(s,150),dl=lab(s,'the debt',X[0],0,44),v=svg(s,`<path d="M${X[3]} 160C${X[3]-200} 10 ${X[0]+200} 10 ${X[0]} 160" fill=none stroke="#e4311f" stroke-width=9 stroke-dasharray="4 24" stroke-linecap=round /><path d="M${X[3]} 160C${X[3]-200} 10 ${X[0]+200} 10 ${X[0]} 160" fill=none stroke="#000"/>`),[p1,p2]=v.querySelectorAll('path'),w1=tx(s,'Your savings',X[3]-20,190,66),w2=tx(s,'Your neighbour’s mortgage',X[0]+190,190,66);p2.style.display='none';w1.style.left=1900-w1.w-20+'px';w2.style.left='60px';
    dl.style.top='640px';dl.style.left=X[0]+150+'px';
    const py=302,hp=(a,x0,x1)=>path(a,.6,k=>{const q=io(k);return{x:mix(x0,x1,q),y:py-130*Math.sin(Math.PI*q),r:36}});[0,1,2,3].forEach(i=>{go(c0+.3+i*.48,.42,[500,960,1420,960][i],430,40,190);ev(c0+.7+i*.48,'tick')});go(by,.55,X[0],py,36,120);hp(se,X[0],X[1]);hp(ca+.55,X[1],X[2]-70);hp(pa+.1,X[2]-70,X[3]);go(sv+.2,.4,X[3],py,30,30);
    // and now backwards: from your savings to where they began
    const Ln=p2.getTotalLength();go(be-.42,.4,X[3],160,30,0);path(be,1.5,k=>{const q=p2.getPointAtLength(Ln*io(k));return{x:q.x,y:q.y,r:30}});[by+.5,se+.5,ca+1.1,pa+.65].forEach(a=>ev(a,'pop'));ev(hs+.2,'tick');ev(by+.7,'wrong');ev(be,'whoosh2');ev(be+1.45,'done');
    return t=>{const z=th+.55,dim=1-.74*P(t,so,.5);P_.forEach((e,i)=>{const a=[c0+.35,C('the',1)-.45,C('the',2)-.45,C('you',1)-.5][i];live(e,t,a,1e9,X[i],Y,{o:i==1||i==2?dim:1,up:hop(t,T_[i]+.5,.4,1,28)});show(l[i],t,a+.05);l[i].style.opacity*=(i==1||i==2?dim:1)});
      am.forEach((e,i)=>{const a=T_[i]+(i==3?.05:.45);show(e,t,i==1?a:a,i==0?so:so);e.style.opacity*=1});live(ho,t,hs,1e9,X[0]+175,Y,{o:dim});
      const w=walk(t,C('car',1)-.3,.9,X[2]-150,X[1]+185,1,0);live(car,t,C('the',2)-.4,1e9,X[2]+215,Y,{o:dim});live(car2,t,C('car',1)-.35,1e9,w.x,Y,{o:dim});
      const D=P(t,by+.35,.45,back);put(d,cl((t-by-.35)/.15),X[0]+175,Y-340,mix(.5,1,D)*(1+.07*hop(t,be+1.4,.5,1,1)));show(dl,t,by+.6,so);dl.style.left=X[0]+175-dl.w/2+'px';dl.style.top=Y-340+82+'px';
      draw(p2,0);const k=P(t,be,1.5,io);p1.style.strokeDashoffset=0;v.style.clipPath=`inset(0 0 0 ${X[3]-(X[3]-X[0])*k}px)`;v.style.opacity=k>0?.9:0;show(w1,t,C('savings')-.3);show(w2,t,be+1.1)}});
  /* ── thirty years of mornings ─────────── */
  open('teal',th,250,330,30,{arc:0});
  scene('mornings',th-.05,x0+.9,s=>{
    const n=sp(s,'farmer',560),b=C('thirty')-.3,g=C('getting')-.35,K=[...Array(30)].map(()=>clock(s,92,WHITE)),h=tx(s,'30 years of getting up',1250,150,104,WHITE),hill=svg(s,`<path d="M0 900Q480 800 960 872T1920 850V1080H0Z" fill="#f6f3ee"/>`),sx=470,sun=add('abs ball','','width:180px;height:180px;left:-90px;top:-90px',s),by=t=>mix(1010,330,P(t,g,1.7,io));hill.style.zIndex=3;n.style.zIndex=4;let up=g;while(by(up)>775)up+=1/120;
    // the dot is the sun: it comes up behind the hill
    go(th+.3,.7,190,1200,90,0);path(up,g+1.7-up,k=>({x:190,y:by(up+k*(g+1.7-up)),r:90}));ev(g+.2,'done');for(let i=0;i<10;i++)ev(b+i*.07,'tick');
    return t=>{iris(s,t,th,.95,250,330);live(n,t,th+.25,1e9,sx,985,{up:hop(t,g+.25,.5,1,60),sy:mix(.72,1,P(t,g,.5,back))});show(h,t,b);put(sun,t>g&&t<up?1:0,190,by(t));K.forEach((e,i)=>{const a=b+(i%10)*.06+Math.floor(i/10)*.1;put(e,.95*cl((t-a)/.15),860+(i%10)*100,350+Math.floor(i/10)*124,mix(.7,1,P(t,a,.35,back)))})}});
  /* ── so does it exist? ────────────────── */
  const wy=E_('it')-.35, nn=E_('promise')-.35, bu=E_('and')-.35;
  ground('white',x0,.9,960,300);ev(x0,'whoosh');
  scene('exist',x0-.05,bu+.9,s=>{
    const look=kf(505,[[wy,1.75,2560,x=>x*x*(3-2*x)]]),dy=kf(666,[[wy,1.7,2560,x=>x*x*(3-2*x)]]),dr=kf(17.6,[[wy,.5,52]]),e=layers(s,t=>[look(t),1+.02*P(t,x0,bu+.9-x0,lin)],()=>2560),q=e.T('Does it exist?',380,112,INK);e.p2.firstChild.textContent='somebody will work for it';
    go(x0+.1,.5,960,666,17.6,120);path(x0+.6,bu-x0-.6,k=>{const t=x0+.6+k*(bu-x0-.6);return{...e.px(t,960,dy(t)),r:dr(t)}});ev(wy+.1,'whoosh2');ev(wy+1.65,'pop');ev(nn+.2,'done');
    q.style.left='1160px';return t=>{iris(s,t,x0,.9,960,300);e.draw(t);show(q,t,x0+.3);[e.d1,e.g1,e.p1].forEach(x=>x.style.opacity=1);[e.d2,e.g2].forEach(x=>x.style.opacity=.8);show(e.p2,t,nn);at(e.bank,560,1370);e.gold.forEach((c,i)=>{put(c,.28,560+((i*37)%15-7),2010-i*c.k);c.style.zIndex=i});e.no.style.zIndex=9;put(e.no,1,560,1940);at(e.bk,560,2860,{up:hop(t,nn+.1,.45,1,40)});put(e.ck,1,1190,2790);e.lo.forEach((l,i)=>at(l,e.X[i],2850,{calm:1}))}});
  // a promise can build a house
  open('ink',bu,960,640,52,{arc:0});
  scene('build',bu-.05,t0+.25,s=>{
    const o=sp(s,'housew',640,{flat:1}),h=sp(s,'house',610),y=sp(s,'farmer',500),bl=E_('build')-.3,as=E_('as')-.35,kp=E_('keeps')-.2,ck=clock(s,190,WHITE),ck2=clock(s,190,WHITE,0),l=tx(s,'A promise',960,90,120,WHITE);ck2.querySelector('circle').setAttribute('fill','#2f343b');
    go(bu+.1,.5,...l.stop,90);for(let i=0;i<5;i++)ev(bl+.1+i*.28,'tick');ev(kp+.15,'done');
    return t=>{const z=t0-.35,k=P(t,bl,1.5,lin);show(l,t,bu+.1,z);at(o,1120,972,{o:cl((t-bu-.15)/.25)*(1-P(t,z,.3))*(1-P(t,bl+1.45,.3)),calm:1});at(h,1120,960,{o:k>0?1-P(t,z,.3):0,calm:1});h.b.style.clipPath=`inset(${100-100*k}% -5% -5% -5%)`;h.sh.style.opacity=k;live(y,t,bu+.2,z,480,960,{up:k>0&&k<1?Math.abs(Math.sin((t-bl)*9))*22:hop(t,kp,.4,1,36)});
      put(ck,fade(t,as,kp+.1,.25),1680,620,mix(.8,1,P(t,as,.4,back)));put(ck2,cl((t-kp)/.15)*(1-P(t,z,.3)),1680,620,mix(.8,1,P(t,kp,.4,back)))}});
  /* ── what nobody buys alone ───────────── */
  const T=(w,n)=>W('tax',w,n), ch=T('so')-.35, j0=S('jar');
  open('white',t0,960,420,50,{arc:0});
  scene('together',t0-.05,ch+.3,s=>{
    const rd=mid(s,'','<svg width=520 height=330 viewBox="0 0 520 330"><path d="M190 10H330L510 320H10Z" fill="#3a4047"/><path d="M260 30V70M260 100V160M260 195V290" stroke="#fff" stroke-width=12 stroke-linecap=round /></svg>',520,330),sc_=sp(s,'school',330),sh=sp(s,'sheep',230),th=sp(s,'woman',380),mi=sp(s,'minister',390),a=T('road')-.2,b=T('school')-.2,c=T('somebody')-.1,X=[370,960],l=[['A road',370,a],['A school',960,b],['A sheep catcher',1560,c]].map(([x,X,a])=>[lab(s,x,X,880,56),a]);
    const al=sp(s,'you',520),th0=think(s,'school',170);ev(t0+.5,'pop');
    [a,b,c].forEach(x=>ev(x+.1,'pop'));go(t0+.15,.5,600,500,40,80);go(a-.1,.5,960,170,46,80);const thf=T('thief')-.2;go(c,.5,1560,230,46,60);
    return t=>{const z=ch-.05,k=P(t,a,.5,back);live(al,t,t0+.2,a-.25,820,930,{r:5*Math.sin(cl((t-t0-.8)/1.4)*Math.PI*3)});think_(th0,t,t0+.5,a-.25,990,400);put(rd,cl((t-a)/.12)*(1-P(t,z,.3)),X[0],650,mix(.8,1,k));live(sc_,t,b,z,X[1],830);const r=walk(t,thf-.3,.8,0,60,3,20);live(th,t,c,z,1640+r.x,830,{up:r.up,r:5});live(sh,t,c+.06,z,1760+r.x*.9,700,{r:-12+r.r*2,fx:-1});live(mi,t,c+.15,z,1395+r.x,830,{up:r.up,r:6});l.forEach(([e,a])=>show(e,t,a-.05,z))}});
  scene('tax',ch-.05,j0+.25,s=>{
    const A=['you','granny','builder','baker','teacher','shoemaker','farmer'],X=A.map((_,i)=>210+i*250),e=A.map(n=>sp(s,n,PH[n]*.94)),g=sp(s,'gov',400),K=A.map(()=>coin(s,84,'$1')),cf=T('chips')-.25,w=T('thats')-.1,tt=tx(s,'Tax',340,150,170);
    go(ch,.5,1420,250,46,60);go(w-.2,.5,...tt.stop,90);ev(w+.2,'pop');A.forEach((_,i)=>ev(cf+i*.07,'tick'));
    return t=>{const z=j0-.35;live(g,t,ch+.1,z,960,500);show(tt,t,w-.1,z);e.forEach((q,i)=>{live(q,t,ch+.05+i*.04,z,X[i],1000,{up:hop(t,cf+i*.07-.05,.35,1,22)});const hy=1000-q.h-56,[x,y,p]=fly(t,cf+i*.07,.55,X[i],hy,960,380,80);put(K[i],cl((t-ch-.2-i*.04)/.12)*(1-P(t,cf+i*.07+.42,.13))*(t<z?1:0),x,y,mix(1,.6,p));})}});
  /* ── the government borrows ───────────── */
  const J=(w,n)=>W('jar',w,n), n0=S('ten'), so=J('so')-.35;
  ground('white',j0,0,0,0);
  scene('lend',j0-.05,so+.25,s=>{
    const bw=sp(s,'baker',430),ov=sp(s,'oven',300),by=J('baker')-.35,pr=J('they')-.25,wi=J('interest')-.2;
    const g=sp(s,'gov',470),L=[['bank',240,'banks',J('banks')-.25,330],['pagoda',290,'other countries',J('countries')-.45,660],['granny',270,'people who save',J('people')-.2,980]].map(([n,h,x,a,y],i)=>{const k=mid(s,'paper',`<div class="abs big" style="left:0;right:0;top:26px;text-align:center;font-size:44px">I owe you</div><div class="abs pi" style="left:0;right:0;top:84px;text-align:center;font-size:36px;font-weight:540;color:${RED}">+ interest</div>`,236,142,'border-radius:12px');return{e:sp(s,n,h,{seed:i+3}),l:lab(s,x,0,y-h/2-34,54),a,y,h,k:coin(s,96,'$'),n:k,pi:k.querySelector('.pi')}}),jr=jar(s,130,165,'#c3bdb1','#d9d4ca'),bo=J('borrows')-.2;L.forEach((q,i)=>{q.l.style.left='1485px';ev(q.a+.5,'pop');ev(pr+.1+i*.16,'whoosh2')});ev(wi+.1,'pop');
    go(j0-.05,.5,560,270,46,80);const w=tx(s,'It borrows',500,140,120),w2=tx(s,'It promises',500,140,120);go(bo-.1,.5,...w.stop,70);go(pr-.05,.5,...w2.stop,60);
    return t=>{const z=so;live(g,t,j0+.05,z,500,890,{up:hop(t,pr,.4,1,18)});show(w,t,bo-.05,pr-.15);show(w2,t,pr+.1,z);live(bw,t,by,L[0].a-.25,1290,900,{up:hop(t,by+.4,.4,1,26)});live(ov,t,by+.15,L[0].a-.25,1600,890);L.forEach(({e,l,a,y,h,k,n,pi},i)=>{live(e,t,a,z,1270,y);show(l,t,a+.05,z,{dx:30,dy:0});const[x,yy,p]=fly(t,a+.4,.7,1130,y-130,560,640,60);put(k,cl((t-a-.35)/.12)*(1-P(t,a+.98,.14)),x,yy,mix(1,.7,p));const b=pr+.1+i*.16,[u,v,q]=fly(t,b,.7,620,560,[1010,1010,1010][i],y-h/2+6,130);put(n,cl((t-b)/.1)*(1-P(t,z,.3)),u,v,mix(.5,1,q),mix(-20,[-3,2,-2][i],q));pi.style.opacity=P(t,wi+i*.08,.25)});put(jr,fade(t,L[2].a+.1,z),1385,980-84)}});
  /* one piece of paper, two sides ───────── */
  scene('twosides',so-.05,n0+.25,s=>{
    const a=so+.05,al=J('also')-.25,mb=J('maybe')-.3,g=sp(s,'gov',330),gr=sp(s,'granny',470),me=sp(s,'you',470),F_=mid(s,'','',620,390),side=(h,c,t2)=>{const e=mid(F_,'paper mid',`<div><div class=big style="font-size:132px">${h}</div><div style="font-size:46px;font-weight:460;opacity:.72;margin-top:22px">${t2}</div></div>`,620,390,'border-radius:22px');e.style.left='0';e.style.top='0';return e},A=side('Debt',0,'the country owes $100'),B=side('Savings',0,'granny owns $100'),C=side('Your pension',0,'you own $100');C.querySelector('.big').style.fontSize='92px';
    go(so-.05,.5,960,170,46,60);go(al-.05,.5,960,140,46,70);go(mb,.5,960,170,46,70);ev(a+.3,'pop');ev(al+.15,'whoosh2');ev(al+.6,'done');ev(mb+.15,'whoosh2');ev(mb+.6,'done');
    return t=>{const z=n0-.35,f=P(t,al,.6,io),f2=P(t,mb,.6,io),q=f2>0?f2:f,sx=Math.abs(Math.cos(Math.PI*q)),k=P(t,a+.05,.5,back);put(F_,cl((t-a-.05)/.15)*(1-P(t,z,.3)),960,600-26*Math.sin(Math.PI*q),mix(.9,1,k));F_.style.transform+=` scaleX(${Math.max(.01,sx)}) rotate(${1.2*Math.sin(t*1.1)}deg)`;const n=f2>.5?2:f>.5?1:0;[A,B,C].forEach((e,i)=>e.style.visibility=i==n?'inherit':'hidden');
      live(g,t,so+.05,z,320,930,{o:1-.55*f});live(gr,t,so+.3,mb,1630,930,{up:hop(t,al+.45,.45,1,40)});live(me,t,mb+.2,z,1630,930,{up:hop(t,mb+.6,.45,1,40)})}});
});
