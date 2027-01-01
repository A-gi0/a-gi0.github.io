chapters.push(()=>{
  const TEN=['you','shoemaker','granny','builder','teacher','farmer','minister','kid','banker','woman'],PX=i=>110+i*189;
  /* ── it never stops borrowing ─────────── */
  const o0=S('owe'), O=(w,n)=>W('owe',w,n), am=O('americas')-.35, pb=O('so',2)-.35, r0=S('retire'), R=(w,n)=>W('retire',w,n);
  open('ink',o0,1380,330,40,{arc:80}); label(o0+.3,'The debt that never ends',WHITE);
  scene('grow',o0-.05,am+.3,s=>{
    const g=sp(s,'gov',420),L=[...Array(32)].map((_,i)=>sp(s,'loafw',74,{flat:1,seed:i})),a0=o0+.5,d=(am-.1-a0)/32;L.forEach((_,i)=>i%2||ev(a0+i*d,'tick'));const X=i=>1000+(i%6)*152,Y=i=>930-Math.floor(i/6)*102;path(o0+.35,.5,k=>({x:mix(1380,X(0),io(k)),y:mix(330,Y(0)-60,io(k)),r:mix(40,26,k)}));
    path(a0+.35,am-a0-.4,k=>{const q=k*31.9,i=Math.floor(q),p=io(cl((q-i)*1.6));return{x:mix(X(i),X(Math.min(31,i+1)),p),y:mix(Y(i),Y(Math.min(31,i+1)),p)-37-14*Math.sin(Math.PI*p),r:26}});
    return t=>{const z=am;live(g,t,o0+.1,z,430,930,{up:hop(t,a0,am-a0-.2,6,10)});L.forEach((e,i)=>{const a=a0+.3+i*d;at(e,X(i),Y(i),{o:.95*P(t,a,.2)*(1-P(t,z,.3)),s:mix(.8,1,P(t,a,.3,back)),calm:1})})}});
  // what a country makes in a year, and what its government owes
  scene('years',am-.05,pb+.3,s=>{
    const ja=O('japan')-.3,XA=590,XB=1260,px=128,H1=tx(s,'Makes in a year',XA+2*px-20,90,62,WHITE),H2=tx(s,'Owes',XB+2*px-20,90,62,WHITE),row=(name,y,n,a,ao)=>{const l=tx(s,name,250,y-10,78,WHITE),S_=[...Array(10)].map((_,i)=>sp(s,'loaf',64,{flat:1,seed:i})),D=[...Array(Math.ceil(n))].map((_,i)=>sp(s,'loafw',68,{flat:1,seed:i}));S_.forEach((_,i)=>i%3||ev(a+.1+i*.03,'tick'));D.forEach((_,i)=>i%2||ev(ao+i*.05,'tick'));if(n%1)D.at(-1).b.style.clipPath=`inset(-5% ${100-100*(n%1)}% -5% -5%)`;
      return t=>{const z=pb;show(l,t,a,z);S_.forEach((e,i)=>at(e,XA+(i%5)*px,y+66+Math.floor(i/5)*84,{o:P(t,a+.05+i*.03,.15)*(1-P(t,z,.3)),s:mix(.7,1,P(t,a+.05+i*.03,.3,back)),calm:1}));D.forEach((e,i)=>at(e,XB+(i%5)*px,y+68+Math.floor(i/5)*84,{o:P(t,ao+i*.05,.2)*(1-P(t,z,.3)),calm:1}))}};
    const A=row('America',250,12.7,am+.1,O('owes')-.35),J=row('Japan',610,20,ja,O('owes',2)-.3);go(am-.05,.5,H2.stop[0],H2.stop[1],H2.stop[2],80);
    return t=>{show(H1,t,am+.1,pb);show(H2,t,am+.2,pb);A(t);J(t)}});
  scene('never',pb-.05,r0+.25,s=>{
    const q=quest(s,'When is it paid back?',960,330,150,WHITE),pr=O('probably')-.2,[,w]=word(s,'Probably never',{size:210,y:360,t:O('never',2)-.05,b:r0-.35,color:WHITE,arc:120}),c=lab(s,'and that might be fine',960,640,64,WHITE);go(pb,.5,...q.pt,80);
    return t=>{show(q,t,pb,pr);w(t);show(c,t,O('might')-.3,r0-.35);c.style.opacity*=.75}});
  /* ── a country never retires ──────────── */
  const ra0=S('race'), slip=(s,txt,w=300)=>mid(s,'paper mid big',`<span>${txt}</span>`,w,150,'border-radius:18px;font-size:60px');
  ground('ink',r0,0,0,0);
  scene('retire',r0-.05,ra0+.25,s=>{
    const y=sp(s,'you',520),o=sp(s,'old',570),sl=slip(s,'Your loan',330),ok=mid(s,'',tick(OK,84),84,84),st=R('stop')-.35,ba=R('back')-.2,co=R('a')-.3,ol=R('old')-.2,g=sp(s,'gov',470),K=[2026,2036,2046,2056].map(n=>slip(s,'Loan '+n,370)),v=svg(s,'<path d="M900 130V960" stroke="#fff" stroke-width=4 stroke-dasharray="4 18" stroke-linecap=round opacity=.4 />');
    const T_=[co+.35,ol+.35,ol+1.15,ol+1.95];go(r0-.05,.5,606,170,20,60);ev(ba+.3,'done');ev(st+.3,'whoosh2');go(co+.1,.55,1560,255,20,120);T_.slice(1).forEach(a=>{ev(a,'whoosh2');ev(a+.3,'pop')});
    return t=>{const z=ra0-.35;live(y,t,r0+.05,st,470,940,{up:hop(t,ba+.1,.4,1,30)});live(o,t,st+.05,z,470,950);put(sl,fade(t,r0+.1,z),470,215,1,-3+1.5*Math.sin(t));pop(ok,t,ba+.2,z,{x:640,y:285});v.style.opacity=fade(t,co,z);live(g,t,co,z,1400,930);
      K.forEach((e,i)=>{const a=T_[i],b=T_[i+1]??1e9,k=P(t,a,.45,back),u=P(t,b-.02,.45,x=>x*x);put(e,cl((t-a)/.12)*(1-u)*(1-P(t,z,.3)),1400-420*u,mix(120,300,k)+120*u,1,2-22*u);e.style.zIndex=i})}});
  /* ── not a mountain, a race ───────────── */
  const C=(w,n)=>W('chair',w,n), sx=C('sixty')-.35;PART.race();ground('ink',SH.race.b,0,0,0);
  /* ── fewer hands under the chair ──────── */
  const l0=S('lunch');
  scene('chair',sx-.05,l0+.25,s=>{
    const P5=['builder','teacher','you','farmer','woman'],e=P5.map(n=>sp(s,n,350*(PH[n]/345))),pl=mid(s,'paper','',1060,30,'border-radius:10px'),o=sp(s,'old',440),five=C('five')-.25,td=C('today')-.3,th=C('three')-.35,a=tx(s,'Sixty years ago',360,110,76,WHITE),b=tx(s,'Today',360,110,76,WHITE),n5=tx(s,'5',1560,90,260,WHITE),n3=tx(s,'3',1560,90,260,WHITE),ln=lab(s,'of working age',1560,350,46,WHITE),l2=lab(s,'for each one over 65',1560,408,46,WHITE);
    go(sx+.15,.5,...a.stop,70);go(five,.5,...n5.stop,120);go(td,.5,...b.stop,120);go(th,.5,...n3.stop,120);P5.forEach((_,i)=>ev(five-.1+i*.07,'pop'));ev(td+.35,'whoosh2');ev(th+.4,'wrong');const X=[500,730,960,1190,1420].map(x=>x-100),X3=[600,0,860,0,1120],FY=990;
    return t=>{const z=l0-.35,k=P(t,td+.1,.7,io),sg=34*k,tl=k*1.3*Math.sin(t*2.4);show(a,t,sx+.22,td-.1);show(b,t,td,z);show(n5,t,five,td+.15);show(n3,t,th,z);show(ln,t,five+.2,z);show(l2,t,five+.35,z);ln.style.opacity*=.75;l2.style.opacity*=.75;
      e.forEach((q,i)=>{const gone=i%2,w=walk(t,td+.1,.9,X[i],i==1?-250:2150,5,26);if(gone)live(q,t,sx+.25+i*.06,z,t<td+.1?X[i]:w.x,FY,{up:w.up,r:w.r});else live(q,t,sx+.25+i*.06,z,mix(X[i],X3[i],k),FY,{sy:1-.06*k,up:k>.2&&k<1?Math.abs(Math.sin(t*18+i))*10:0})});
      const py=FY-382+sg;put(pl,fade(t,sx+.3,z),860,py,1,tl);live(o,t,sx+.4,z,860+tl*6,py-12,{r:tl})}});
  /* ── an oven or lunch ─────────────────── */
  const L=(w,n)=>W('lunch',w,n), e0=S('eight');
  ground('ink',l0,0,0,0);
  scene('lunch',l0-.05,e0+.25,s=>{
    const gr='radial-gradient(circle at 36% 28%,#7b848c,#434a51 60%,#2b3035)',ball=(d=120)=>{const e=dark(s,d);e.style.background=gr;return e},tt=tx(s,'What you borrow for',960,440,130,WHITE),h1=tx(s,'Can pay for itself',490,70,84,WHITE),h2=tx(s,'Can’t',1430,70,84,WHITE),v=svg(s,'<path d="M960 90V1000" stroke="#fff" stroke-width=4 stroke-dasharray="4 18" stroke-linecap=round opacity=.4 />');
    const ov=L('a')-.35,it=L('itself')-.5,sd=L('student')-.35,lo=L('a',3)-.35,ca=L('cant')-.2,ne=L('neither')-.3,ho=L('holiday')-.35,de=L('deal')-.35;
    // [picture, its height, x, y, when it comes, when its loan is paid (or not at all), what it is called]
    const I=[['oven',330,330,540,ov,it,'an oven'],['cap',250,330,960,sd,sd+1.0,'a student loan'],['lunch',210,1270,540,lo,0,'lunch'],['holiday',330,1270,960,ho,0,'a holiday']].map(([n,h,x,y,a,p,w],i)=>({e:sp(s,n,h,{flat:n=='lunch'}),pl:n=='lunch'?sp(s,'plate',210,{flat:1}):0,d:ball(),ok:p?mid(s,'',tick(OK,96),96,96):0,l:lab(s,w,x+325,y-54,48,WHITE),x,y,a,p})),M=[...Array(8)].map((_,i)=>sp(s,'lunch',150,{flat:1,seed:i})),D=M.map(()=>ball(64));
    I.forEach(q=>{ev(q.a+.15,'pop');q.p&&ev(q.p+.5,'done')});ev(ca+.1,'wrong');ev(ho+.75,'wrong');for(let i=0;i<8;i++)ev(de+i*.1,'pop');go(l0,.5,...tt.stop,60);go(ov-.05,.5,...h1.stop,90);go(lo-.05,.5,...h2.stop,90);
    return t=>{const z=e0-.35;show(tt,t,l0+.05,ov-.05);show(h1,t,ov,z);show(h2,t,lo,z);v.style.opacity=fade(t,ov,z);
      I.forEach((q,i)=>{const bad=i>1,zz=bad?de-.05:z,eat=i==2?P(t,ca,.3):i==3?P(t,ho+.65,.5):0,pay=q.p?P(t,q.p,.55,io):0,dim=i<2?1-.65*P(t,de,.4):1;live(q.e,t,q.a,zz,q.x,q.y,{o:dim*(1-(i==3?.72:1)*eat)});if(q.pl)at(q.pl,q.x,q.y,{o:eat*(1-P(t,zz,.3)),calm:1});
        put(q.d,cl((t-q.a-.15)/.15)*(1-P(t,zz,.3))*(pay>=1?0:1),q.x+325,q.y-150,(1-pay)*(1+.1*hop(t,(i==2?ca:ho+.65)+.1,.45,1,1))*mix(.6,1,P(t,q.a+.15,.4,back)));if(q.ok){pop(q.ok,t,q.p+.45,z,{x:q.x+325,y:q.y-150});q.ok.style.opacity*=dim}show(q.l,t,q.a+.1,zz);q.l.style.opacity*=.8*dim});
      h1.style.opacity*=1-.65*P(t,de,.4);M.forEach((e,i)=>{const a=de+i*.1,x=1120+(i%4)*205,y=i>3?930:560;live(e,t,a,z,x,y);put(D[i],fade(t,a+.15,z),x+4,y-196,1)})}});
  /* ── ten tickets, eight loaves ────────── */
  const X=(w,n)=>W('eight',w,n), w0=S('who'), sy=X('say')-.35;
  ground('ink',e0,0,0,0);
  const LOSE=[2,7];
  scene('tickets',e0-.05,sy+.3,s=>{
    const l1=tx(s,'Your savings',520,150,84,WHITE),l2=tx(s,'Your pension',1400,150,84,WHITE),F=[0,1].map(i=>mid(s,'paper','',560,26,'border-radius:10px')),B_=[...Array(6)].map((_,i)=>sp(s,'loaf',110,{flat:1,seed:i})),no=mid(s,'',cross(RED,170),170,170),T_=[ticket(s,540),ticket(s,540)],D=[0,1].map(()=>sp(s,'loafw',170,{flat:1})),pe=X('pension')-.3,ar=X('bread')-.55,ti=X('tickets')-.35,so=X('somebody')-.3;
    go(e0,.5,...l1.stop,60);go(pe,.5,...l2.stop,110);ev(pe+.4,'pop');ev(ar+.5,'wrong');ev(ti+.1,'whoosh2');ev(ti+.45,'pop');ev(so+.1,'tick');
    return t=>{const z=sy,X2=[520,1400];show(l1,t,e0,z);show(l2,t,pe,z);F.forEach((f,i)=>{const a=i?pe+.15:e0+.4;put(f,fade(t,a,ti),X2[i],640+26*(1-P(t,a,.45)))});B_.forEach((e,i)=>at(e,X2[i<3?0:1]-180+(i%3)*180,627,{o:fade(t,ar-.15+i*.03,ti),calm:1}));pop(no,t,ar+.45,ti,{x:960,y:560});
      T_.forEach((e,i)=>pop(e,t,ti+i*.1,z,{x:X2[i],y:500,r:-3+5*i+Math.sin(t*1.3+i)}));D.forEach((e,i)=>at(e,X2[i],930,{o:cl((t-so-i*.1)/.25)*(1-P(t,z,.3)),s:mix(.8,1,P(t,so+i*.1,.4,back)),calm:1}))}});
  scene('eight',sy-.05,w0+.25,s=>{
    const e=TEN.map(n=>sp(s,n,PH[n]*.96)),D=TEN.map(()=>ticket(s,142)),F=loaves(s,8,92),pr=X('ten')-.3,ei=X('eight')-.35,so=X('somebody',2)-.3,qu=X('question')-.35,hy=i=>1005-e[i].h-76,win=TEN.map((_,i)=>i).filter(i=>!LOSE.includes(i)),q=quest(s,'Who gets less?',960,90,150,WHITE),h1=tx(s,'10 tickets',560,110,96,WHITE),h2=tx(s,'8 loaves',1360,110,96,WHITE);
    TEN.forEach((_,i)=>ev(pr+i*.05,'tick'));win.forEach((_,i)=>ev(ei+i*.08,'pop'));ev(so+.2,'wrong');go(sy,.5,960,240,40,60);go(pr-.05,.5,...h1.stop,60);go(ei-.1,.5,...h2.stop,100);go(qu,.55,...q.pt,80);
    return t=>{const z=w0-.35;show(h1,t,pr-.05,qu-.25);show(h2,t,ei-.1,qu-.25);show(q,t,qu+.05,z);e.forEach((p,i)=>{const l=LOSE.includes(i),j=win.indexOf(i);live(p,t,sy+.05+i*.04,z,PX(i),1005,{up:l?0:hop(t,ei+.55+j*.08,.4,1,22),r:l?-7*fade(t,so,z):0});const g=l?0:P(t,ei+.5+j*.08,.2);put(D[i],P(t,pr+i*.05,.2)*(1-P(t,z,.3))*(1-g)*(l&&t>so?.6+.4*Math.cos((t-so)*5):1),PX(i),hy(i),mix(.7,1,P(t,pr+i*.05,.35,back)),l?3*Math.sin(t*2):-2)});
      F.forEach((b,j)=>{const i=win[j],a=ei+j*.08,[x,y]=fly(t,a,.6,960,420,PX(i),hy(i)+40,60);at(b,x,y,{o:cl((t-a)/.1)*(1-P(t,z,.3)),calm:1})})}});
  /* ── who gets less? ───────────────────── */
  const V=(w,n)=>W('who',w,n), b0=S('keys'), qt=V('or')-.35, inf=V('thats')-.3, bi=V('bill')-.35;
  ground('ink',w0,0,0,0);
  scene('who',w0-.05,qt+.3,s=>{
    const X3=[380,960,1540],I=[['Raise the taxes','builder',V('raise')-.3,V('ones')-.15,'who work'],['Spend less','kid',V('spend')-.25,V('ones',2)-.15,'who needed the school'],['Don’t pay','woman',V('dont')-.25,V('ones',3)-.15,'who lent the money']].map(([h,n,a,b,c],i)=>({h:tx(s,h,X3[i],110,80,WHITE),e:sp(s,n,PH[n]*1.42),a,b,x:X3[i],l:sp(s,'loaf',140,{flat:1,seed:i}),d:sp(s,'loafw',146,{flat:1}),c:lab(s,c,X3[i],970,50,WHITE)}));
    I.forEach(q=>{go(q.a-.05,.5,...q.h.stop,80);ev(q.b+.25,'wrong')});
    return t=>{const z=qt;I.forEach((q,i)=>{show(q.h,t,q.a,z);const y=930-q.e.h-50,k=P(t,q.b+.2,.55,x=>x*x),nx=I[i+1],f=nx?1-.45*P(t,nx.a,.4):1;live(q.e,t,q.a+.1,z,q.x,930,{r:-6*fade(t,q.b+.3,z)});at(q.d,q.x,y,{o:fade(t,q.b+.2,z),calm:1});at(q.l,q.x+220*k,y-3+160*k,{o:fade(t,q.a+.25,z)*(1-k),r:50*k,calm:1});show(q.c,t,q.b,z);[q.h,q.e,q.d,q.c].forEach(e=>e.style.opacity*=f)})}});
  scene('quiet',qt-.05,inf+.3,s=>{
    const e=TEN.map(n=>sp(s,n,PH[n]*.96)),F=loaves(s,10,86),D=loaves(s,10,90,'loafw'),ke=V('keep')-.2,bu=V('buys')-.4,hy=i=>1005-e[i].h-36,a=tx(s,'Every promise kept',960,110,110,WHITE),b=tx(s,'In money that buys a little less',960,110,104,WHITE);go(qt,.5,960,200,36,70);go(ke,.5,...a.stop,60);go(bu-.2,.5,...b.stop,60);TEN.forEach((_,i)=>ev(ke+i*.04,'tick'));ev(bu+.3,'whoosh2');
    return t=>{const z=inf,k=P(t,bu,.9,io);show(a,t,ke,bu-.45);show(b,t,bu-.08,z);e.forEach((p,i)=>{live(p,t,qt+.05+i*.03,z,PX(i),1005,{up:hop(t,ke+.3+i*.03,.4,1,22)});at(D[i],PX(i),hy(i)+2,{o:fade(t,bu,z)*.8,calm:1});live(F[i],t,ke+i*.04,z,PX(i),hy(i),{s:mix(1,.74,k)})})}});
  scene('bill',inf-.05,b0+.25,s=>{
    const[,w]=word(s,'Inflation',{size:270,y:330,t:V('inflation')-.05,b:bi,color:WHITE,arc:110}),n=lab(s,'no vote needed',960,660,70,WHITE),g=sp(s,'granny',640),j=jar(s,480,610),C=[...Array(7)].map(()=>coin(s,150,'$1')),h=tx(s,'The one who saved',960,90,100,WHITE);go(bi,.55,...h.stop,90);ev(bi+.4,'pop');ev(V('saved')+.1,'wrong');
    return t=>{w(t);show(n,t,V('nobody')-.2,bi);n.style.opacity*=.75;const z=b0-.35,c=P(t,V('goes')-.1,1.5,io);show(h,t,bi,z);live(g,t,bi+.05,z,1330,970,{r:-5*fade(t,V('saved'),z)});put(j,fade(t,bi+.1,z),760,660);C.forEach((e,i)=>{const X=[-90,90,0,-95,85,-10,60],Y=[880,878,770,745,735,655,560];put(e,fade(t,bi+.15+i*.04,z),760+X[i]*mix(1,.72,c),mix(Y[i],900-(900-Y[i])*.58,c),mix(1,.58,c),i*17-30)})}});
});
