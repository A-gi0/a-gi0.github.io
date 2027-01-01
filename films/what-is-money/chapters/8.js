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
  const Q=(w,n)=>W('race',w,n), c0=S('chair'), C=(w,n)=>W('chair',w,n), sx=C('sixty')-.35;
  ground('ink',ra0,0,0,0);
  scene('race',ra0-.05,sx+.3,s=>{
    const go_=Q('race')-.35,pg=Q('promises')-.2,bg=Q('bread')-.2,ke=Q('keeps')-.2,pe=Q('people')-.25,ma=Q('machines')-.35,NM=36,pw=118,D=[...Array(NM)].map((_,i)=>sp(s,'loafw',62,{flat:1,seed:i})),B=[...Array(NM)].map((_,i)=>sp(s,'loaf',58,{flat:1,seed:i})),l1=tx(s,'Promises',0,150,70,WHITE),l2=tx(s,'Bread',0,400,70,WHITE);l1.style.left=l2.style.left='110px';
    const pyr=[];for(let r=0,i=0;r<6;r++)for(let k=0;k<11-2*r;k++,i++)pyr.push([960+(k-(10-2*r)/2)*pw,930-r*96]);
    // how many loaves long each lane is at time t; both lanes roll by, so that the heads stay in the picture
    const dn=C('down')-.9,pn=t=>mix(10,13,P(t,pg,1.2,io))+Math.max(0,t-pg-1)*.75+Math.max(0,t-dn)*1.1,bn=t=>{const v=x=>mix(8.6,12.4,P(x,bg,1.2,io))+Math.max(0,x-bg-1)*.75;return t<dn?v(t):v(dn)+.5*(1-Math.exp(-(t-dn)*1.5))},off=t=>Math.max(0,pn(t)-13.6);
    const yo=t=>150*(1-P(t,pe-.35,.6,io));const H=(n,t)=>110+(n-off(t))*pw,PE=['farmer','you','builder','teacher','shoemaker','granny'].map(n=>sp(s,n,PH[n]*.82)),MA=[['oven',250],['press',250]].map(([n,h])=>sp(s,n,h));
    go(ra0-.05,.5,960,300,40,60);ev(go_+.1,'whoosh2');path(go_,.6,k=>({x:mix(960,H(pn(go_+.6),0),io(k)),y:mix(300,268+150,io(k))-90*Math.sin(Math.PI*k),r:mix(40,24,k)}));path(go_+.6,sx-go_-.6,k=>{const t=go_+.6+k*(sx-go_-.6);return{x:H(pn(t),t),y:268+yo(t),r:24}});ev(pe+.1,'pop');ev(ma+.1,'pop');ev(ma+.3,'pop');ev(dn+.5,'wrong');
    return t=>{const z=sx,m=P(t,go_,.6,io);show(l1,t,go_+.2,z);show(l2,t,go_+.3,z);const np=pn(t),nb=bn(t),f=off(t),Y=yo(t);l1.style.top=150+Y+'px';l2.style.top=400+Y+'px';
      D.forEach((e,i)=>{const X=110+(i+.5-f)*pw,x0=pyr[i],a=ra0+.15+i*.018,on=x0?cl((t-a)/.15):0,lane=cl((np-i)*3)*(X<60?0:1);at(e,x0?mix(x0[0],X,m):X,x0?mix(x0[1],300+Y,m):300+Y,{o:(m<1?(x0?on*(i<np?1:1-m):0):lane)*(1-P(t,z,.3)),calm:1})});
      B.forEach((e,i)=>{const X=110+(i+.5-f)*pw;at(e,X,550+Y,{o:P(t,go_+.35+i*.03,.2)*cl((nb-i)*3)*(X<60?0:1)*(1-P(t,z,.3)),calm:1})});
      PE.forEach((e,i)=>live(e,t,pe+i*.05,z,200+i*175,960,{up:hop(t,pe+.45+i*.05,Math.max(.1,dn-pe-.6),5,14)}));MA.forEach((e,i)=>live(e,t,ma+i*.18,z,1330+i*330,960))}});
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
    const o=sp(s,'oven',430),d1=dark(s,170),d2=dark(s,170),lu=sp(s,'lunch',300,{flat:1}),pl=sp(s,'plate',300,{flat:1}),h1=tx(s,'Borrowed for an oven',500,110,76,WHITE),h2=tx(s,'Borrowed for lunch',1420,110,76,WHITE),v=svg(s,'<path d="M960 120V960" stroke="#fff" stroke-width=4 stroke-dasharray="4 18" stroke-linecap=round opacity=.4 />'),ok=mid(s,'',tick(OK,120),120,120),ov=L('oven')-.3,it=L('itself')-.55,lo=L('lunch')-.3,ca=L('cant')-.15,de=L('deal')-.3,F=[...Array(5)].map((_,i)=>sp(s,'loaf',84,{flat:1,seed:i})),M=[...Array(7)].map((_,i)=>sp(s,'lunch',170,{flat:1,seed:i})),D=[...Array(7)].map(()=>dark(s,70)),tt=tx(s,'What you borrow for',960,440,130,WHITE);
    [d1,d2,...D].forEach(x=>x.style.background='radial-gradient(circle at 36% 28%,#7b848c,#434a51 60%,#2b3035)');const la=lab(s,'the loan',720,0,44,WHITE),lb=lab(s,'the loan',1660,0,44,WHITE);la.style.top=lb.style.top='420px';
    go(l0,.5,...tt.stop,60);go(ov,.5,...h1.stop,90);F.forEach((_,i)=>ev(it-.3+i*.12,'pop'));ev(it+.55,'done');go(lo,.5,...h2.stop,90);ev(ca+.05,'wrong');for(let i=0;i<7;i++)ev(de+i*.11,'pop');
    return t=>{const z=e0-.35,pay=P(t,it+.1,.6,io),dim=1-.7*P(t,de,.4);show(tt,t,l0+.05,ov);show(h1,t,ov,z);v.style.opacity=fade(t,ov,z);live(o,t,ov+.1,z,420,900);put(d1,fade(t,ov+.2,z)*(1-P(t,it+.55,.15)),720,560,1-pay);show(la,t,ov+.3,it+.2);pop(ok,t,it+.55,z,{x:720,y:560});F.forEach((e,i)=>{const a=it-.3+i*.12,[x,y]=fly(t,a,.5,420,760,690+(i%3)*84-(i>2?-40:0),i>2?830:900,160);live(e,t,a,z,x,y)});
      show(h2,t,lo,z);at(lu,1380,880,{o:cl((t-lo-.1)/.15)*(1-P(t,ca,.25)),calm:1});at(pl,1380,880,{o:P(t,ca,.25)*(1-P(t,de-.05,.25)),calm:1});put(d2,fade(t,lo+.2,z)*(1-P(t,de-.05,.25)),1660,560,1+.08*hop(t,ca+.1,.5,1,1));show(lb,t,lo+.3,de-.05);
      M.forEach((e,i)=>{const a=de+i*.11,x=1150+(i%4)*200+(i>3?100:0),y=i>3?640:900;live(e,t,a,z,x,y);put(D[i],fade(t,a+.15,z),x+6,y-205,1)});[h1,o,ok,...F].forEach(e=>e.style.opacity*=dim)}});
  /* ── ten promises, eight loaves ───────── */
  const X=(w,n)=>W('eight',w,n), w0=S('who');
  ground('ink',e0,0,0,0);
  const LOSE=[2,7];
  scene('eight',e0-.05,w0+.25,s=>{
    const e=TEN.map(n=>sp(s,n,PH[n]*.96)),D=loaves(s,10,86,'loafw'),F=loaves(s,8,82),pr=X('ten')-.3,ei=X('eight')-.35,so=X('somebody')-.3,qu=X('question')-.35,hy=i=>1005-e[i].h-36,win=TEN.map((_,i)=>i).filter(i=>!LOSE.includes(i)),q=quest(s,'Who gets less?',960,90,150,WHITE),h1=tx(s,'10 promises',560,110,96,WHITE),h2=tx(s,'8 loaves',1360,110,96,WHITE);
    TEN.forEach((_,i)=>ev(pr+i*.05,'tick'));win.forEach((_,i)=>ev(ei+i*.08,'pop'));ev(so+.2,'wrong');go(e0-.05,.5,960,240,40,60);go(pr-.05,.5,...h1.stop,60);go(ei-.1,.5,...h2.stop,100);go(qu,.55,...q.pt,80);
    return t=>{const z=w0-.35;show(h1,t,pr-.05,qu);show(h2,t,ei-.1,qu);show(q,t,qu,z);e.forEach((p,i)=>{const l=LOSE.includes(i);live(p,t,e0+.05+i*.04,z,PX(i),1005,{up:l?0:hop(t,ei+.55+win.indexOf(i)*.08,.4,1,22),r:l?-7*fade(t,so,z):0});at(D[i],PX(i),hy(i),{o:P(t,pr+i*.05,.2)*(1-P(t,z,.3))*(l&&t>so?.55+.45*Math.cos((t-so)*5):1),calm:1})});
      F.forEach((b,j)=>{const i=win[j],a=ei+j*.08,[x,y]=fly(t,a,.6,960,420,PX(i),hy(i)-2,60);at(b,x,y,{o:cl((t-a)/.1)*(1-P(t,z,.3)),calm:1})})}});
  /* ── who gets less? ───────────────────── */
  const V=(w,n)=>W('who',w,n), b0=S('belief'), qt=V('or')-.35, inf=V('thats')-.3, bi=V('bill')-.35;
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
  /* ── the story changes ────────────────── */
  const G=(w,n)=>W('belief',w,n), wi=G('within')-.35, sa=G('same')-.35, k0=S('keys');
  ground('ink',b0,0,0,0);
  scene('tv',b0-.05,wi+.3,s=>{
    const tv=sp(s,'tv',880),sc_=add('abs','',`left:${tv.w*.118}px;top:${880*.338}px;width:${tv.w*.634}px;height:${880*.44}px;overflow:hidden;border-radius:46px;background:linear-gradient(#2c6468,#173f42);box-shadow:inset 0 0 50px #0009`,tv.b),m=sp(sc_,'minister',330,{flat:1}),cu=G('cuts')-.75,hw=G('how')-.3,y=add('abs big','Britain, 2022',`left:34px;top:26px;font-size:36px;color:#fff;opacity:.85`,sc_),b=add('abs paper big','Big tax cuts','left:0;right:0;bottom:0;height:84px;font-size:56px;display:flex;align-items:center;justify-content:center;border-radius:0;opacity:0',sc_),q=quest(s,'Paid for how?',1480,460,100,WHITE);
    go(b0-.05,.5,1480,300,46,60);ev(G('2022')-.1,'pop');ev(cu+.1,'pop');go(hw-.1,.5,...q.pt,60);ev(hw+.2,'tick');
    return t=>{const z=wi,o=P(t,G('2022')-.3,.3);live(tv,t,b0+.05,z,700,1020);y.style.opacity=.85*o;at(m,tv.w*.317,395,{o,up:hop(t,cu,.5,2,10)});b.style.opacity=P(t,cu,.25);b.style.transform=`translateY(${84*(1-P(t,cu,.4))}px)`;show(q,t,hw,z)}});
  scene('yield',wi-.05,sa+.3,s=>{
    const ex=G('expensive')-.5,stp=G('step')-.15,h=lab(s,'What Britain pays to borrow, September 2022',960,110,58,WHITE),K=[[260,760],[420,752],[600,758],[800,740],[940,600],[1080,430],[1200,290],[1260,262],[1330,420],[1440,590],[1600,640],[1700,646]],v=svg(s,`<path d="M240 880H1720" stroke="#fff" stroke-width=4 opacity=.4 /><path class=l d="${K.map((p,i)=>(i?'L':'M')+p).join(' ')}" fill=none stroke="#fff" stroke-width=12 stroke-linecap=round stroke-linejoin=round />`),p=v.querySelector('.l'),Ln=p.getTotalLength(),bk=sp(s,'bank',230);
    // along the line: slowly, then up at "so expensive", down when the central bank steps in
    const at_=x=>{let l=0;for(let i=1;i<K.length;i++){const d=Math.hypot(K[i][0]-K[i-1][0],K[i][1]-K[i-1][1]);if(K[i][0]>=x)return(l+d*(x-K[i-1][0])/(K[i][0]-K[i-1][0]))/Ln;l+=d}return 1},u=track([[wi+.3,0],[ex-.1,at_(800)],[G('that')-.05,at_(1230)],[stp-.1,at_(1262)],[stp+.9,at_(1500)],[sa-.1,1]]);
    go(wi-.15,.45,260,760,26,60);path(wi+.3,sa-.1-wi-.3,k=>{const q=p.getPointAtLength(Ln*u(wi+.3+k*(sa-.1-wi-.3)));return{x:q.x,y:q.y,r:26}});ev(ex+.2,'whoosh2');ev(stp+.1,'done');const sl=lab(s,'the central bank steps in',1540,262,46,WHITE);
    return t=>{const z=sa;v.style.opacity=fade(t,wi,z);draw(p,u(t));show(h,t,wi,z);live(bk,t,G('central')-.25,z,1650,560);show(sl,t,stp-.1,z)}});
  scene('same',sa-.05,k0+.25,s=>{
    const a=dark(s,260),b=dark(s,260),e=tx(s,'=',960,350,200,WHITE),l1=lab(s,'last week’s debt',520,640,60,WHITE),l2=lab(s,'this week’s debt',1400,640,60,WHITE),sw=G('story')-.35;[a,b].forEach(x=>x.style.background='radial-gradient(circle at 36% 28%,#7b848c,#434a51 60%,#2b3035)');const[,w]=word(s,'The story had changed',{size:150,y:410,t:G('changed')-.05,b:k0-.35,color:WHITE,arc:130,lead:.5});go(sa,.5,960,200,40,60);ev(sa+.2,'pop');ev(G('week')-.1,'pop');
    return t=>{const z=sw-.1;put(a,fade(t,sa,z),520,480);put(b,fade(t,G('week')-.3,z),1400,480);show(e,t,G('week')-.3,z);show(l1,t,sa+.05,z);show(l2,t,G('week')-.25,z);w(t)}});
});
