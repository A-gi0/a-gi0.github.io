chapters.push(()=>{
  /* ── is it a problem at all? ──────────── */
  const p0=S('peace'), P_=(w,n)=>W('peace',w,n), vi=P_('picture')-.3, bt=P_('but')-.3, be=P_('debt',2)-.45, wr=P_('it',3)-.35, a0=S('ask'), A=(w,n)=>W('ask',w,n), b0=S('blanket'), B=(w,n)=>W('blanket',w,n);
  open('teal',p0,960,800,40,{arc:60}); label(p0+.3,'A debt that never ends',WHITE);
  let Q0;
  scene('problem',p0-.05,vi+.3,s=>{const q=quest(s,'Is it a problem?',960,400,180,WHITE);go(p0+.15,.55,...q.pt,120);Q0=q.pt;return t=>{show(q,t,p0+.15,vi+.6)}});
  // a village without a single debt: quiet, and nobody has an oven
  ground('sun',vi,.9,...Q0);ev(vi,'whoosh');
  scene('nodebt',vi-.05,bt+.3,s=>{
    const no=P_('nobody')-.35,pc=P_('peaceful')-.35,H=[0,1,2].map(i=>sp(s,'house',300,{seed:i})),sh=[0,1].map(i=>sp(s,'sheep',190,{seed:i})),cw=sp(s,'cow',260),e=['farmer','granny','you'].map(n=>sp(s,n,PH[n]*.8)),tg=tag(s,440,140,76),h=tx(s,'Nobody owes anybody anything',960,80,96);tg.set('Debt: $0');go(vi+.25,.6,1700,210,54,90);ev(no+.1,'pop');[0,1,2].forEach(i=>ev(vi+.4+i*.1,'tick'));
    return t=>{const z=bt;show(h,t,no,z);H.forEach((q,i)=>live(q,t,vi+.35+i*.09,z,[290,760,1230][i],700));pop(tg,t,no+.35,z,{x:1660,y:470,r:2*Math.sin(t*1.5)});tg.style.opacity*=1;e.forEach((q,i)=>live(q,t,vi+.55+i*.08,z,[200,1000,1640][i],970));const g=(i,a)=>hop(t,a,.35,1,12);live(sh[0],t,vi+.7,z,540+18*Math.sin(t*.7),930,{up:g(0,pc+.2)});live(sh[1],t,vi+.78,z,760-14*Math.sin(t*.6+1),985,{up:g(1,pc+.5)});live(cw,t,vi+.85,z,1310+12*Math.sin(t*.5),975)}});
  scene('saving2',bt-.05,be+.3,s=>{
    const N=['baker','shoemaker','teacher'],X=[330,960,1590],sv=P_('saving')-.35,ov=P_('oven')-.45,e=N.map(n=>sp(s,n,n=='baker'?430:380)),J_=N.map(()=>jar(s,150,190,'#fff','#fff')),C=N.map(()=>[0,1].map(()=>coin(s,62,'$'))),O=N.map(()=>sp(s,'oveno',250,{flat:1})),h=tx(s,'Still saving up',960,90,104),c=page_(s,210,'Year 1',50),yr=t=>1+Math.floor(8.99*cl((t-bt-.5)/(be-bt-.7)));go(bt+.05,.5,...h.stop,90);for(let i=0;i<9;i++)ev(bt+.5+i*(be-bt-.7)/9,'tick');N.forEach((_,i)=>ev(ov+i*.1,'pop'));
    return t=>{const z=be;show(h,t,bt+.05,z);N.forEach((n,i)=>{live(e[i],t,bt+.1+i*.08,z,X[i]-150,960);put(J_[i],fade(t,bt+.2+i*.08,z),X[i]+60,865);const y=yr(t);C[i].forEach((q,k)=>put(q,(k?P(t,bt+.5+(5+i)*(be-bt-.7)/9,.3):fade(t,bt+.3+i*.08,z))*(1-P(t,z,.3)),X[i]+60+(k?24:-22),[922,912][k],1,k*30-12));at(O[i],X[i]+105,690,{o:fade(t,ov+i*.1,z)*.85,calm:1})});put(c,fade(t,bt+.3,z),190,270,1,-3);c.t.textContent='Year '+yr(t)}});
  // a debt is a bet on tomorrow
  scene('bet',be-.05,wr+.3,s=>{
    const w=tx(s,'A bet on tomorrow',960,90,120),to=P_('tomorrow')-.35,o=sp(s,'oven',430),b=sp(s,'baker',430),D=loaves(s,6,120,'loafo'),l1=lab(s,'today',520,950,64),l2=lab(s,'tomorrow',1420,950,64),ar=svg(s,`<path d="M860 560Q1000 470 1120 560" fill=none stroke="${INK}" stroke-width=8 stroke-linecap=round stroke-dasharray="2 22" />`);go(be,.55,...w.stop,120);for(let i=0;i<6;i+=2)ev(to+i*.07,'pop');
    return t=>{const z=wr;show(w,t,be,z);live(b,t,be+.05,z,310,880);live(o,t,be+.12,z,660,880);show(l1,t,be+.15,z);ar.style.opacity=fade(t,to-.2,z)*.7;D.forEach((e,i)=>at(e,[1200,1430,1660,1315,1545,1430][i],880-[0,0,0,112,112,224][i],{o:fade(t,to+i*.06,z),calm:1}));show(l2,t,to,z)}});
  scene('faster2',wr-.05,a0+.25,s=>{
    const pr=P_('promise')-.35,bk=P_('bake')-.3,px=138,B_=loaves(s,6,82),O_=[...Array(12)].map((_,i)=>sp(s,'loafo',84,{flat:1,seed:i})),h0=tx(s,'It only goes wrong when',0,110,84),h1=tx(s,'we promise',0,290,110),h2=tx(s,'faster than we bake',0,650,110),X=i=>215+i*px,to=i=>pr+.15+1.25*Math.pow(i/11,.75),tb=i=>bk-.45+i*.32;[h0,h1,h2].forEach(h=>h.style.left='136px');go(wr,.5,X(0)-10,490,38,80);path(pr+.15,1.35,k=>{const t=pr+.15+k*1.35;let n=0;while(n<11&&t>to(n+1))n++;const a=n<11?cl((t-to(n))/(to(n+1)-to(n))):0;return{x:mix(X(0)-10,X(0)+70,cl(k*12))+(n+a)*px,y:490-18*Math.sin(Math.PI*a),r:38}});for(let i=0;i<12;i++)ev(to(i),'tick');[0,1,2,3].forEach(i=>ev(tb(i),'pop'));
    return t=>{const z=a0+.1;show(h0,t,wr,z);show(h1,t,pr,z);show(h2,t,P_('faster')-.2,z);O_.forEach((e,i)=>at(e,X(i),540,{o:P(t,to(i),.15)*(1-P(t,z,.15)),calm:1}));B_.forEach((e,i)=>live(e,t,tb(i),z,X(i),920))}});
  /* ── how big, or what for? ────────────── */
  const dn=A('dont')-.3, wf=A('ask',2)-.3, mo=A('are')-.35, or=A('or')-.3;
  ground('ink',a0,.95,1803,490);go(a0-.4,.42,1803,490,50,0);ev(a0,'whoosh');
  scene('drown',a0-.05,wf+.3,s=>{
    const g=sp(s,'gov',620),wv=y=>{let d=`M-200 1200V${y}`;for(let x=-200;x<2200;x+=160)d+=`q40 -46 80 0t80 0`;return d+'V1200Z'},w1=svg(s,`<path d="${wv(640)}" fill="#46525c"/>`),w2=svg(s,`<path d="${wv(700)}" fill="#2f3a43"/>`),h=lab(s,'How big is it?',960,120,90,WHITE),dr=A('drowning')-.6,bi=A('big')-.5;go(a0+.1,.5,960,330,46,60);go(dn,.5,1560,250,46,80);ev(dr,'whoosh2');
    return t=>{const z=wf,k=P(t,dr,1.4,io);live(g,t,a0+.1,z-.22,960,mix(860,1010,k)+8*Math.sin(t*1.6),{r:-4*k+1.6*k*Math.sin(t*1.3)});const o=P(t,a0+.1,.4)*(1-P(t,z,.3));[w1,w2].forEach((w,i)=>{w.style.opacity=o;w.style.transform=`translate(${(i?1:-1)*(t*36%160)}px,${260-260*k*(i?.9:1)+12*Math.sin(t*1.7+i)}px)`});show(h,t,bi,z);h.style.opacity*=.8}});
  scene('whatfor',wf-.05,mo+.3,s=>{const q=quest(s,'What is it for?',960,400,200,WHITE);go(wf+.1,.55,...q.pt,120);ev(wf+.6,'pop');return t=>show(q,t,wf+.2,mo)});
  scene('which',mo-.05,b0+.25,s=>{
    const br=A('bread')-.5,pr=A('promises')-.6,pos=i=>{let r=0,k=i;while(k>=5-r){k-=5-r;r++}return[(k-(4-r)/2)*150,-r*98]},B_=loaves(s,15,96),D=loaves(s,15,100,'loafw'),h1=tx(s,'More bread',520,140,120,WHITE),h2=tx(s,'More promises',1400,140,120,WHITE);go(mo,.5,...h1.stop,80);go(or,.5,...h2.stop,140);for(let i=0;i<15;i+=2){ev(br+i*.06,'pop');ev(pr+i*.06,'tick')}
    return t=>{const z=b0-.35;show(h1,t,mo,z);show(h2,t,or,z);B_.forEach((e,i)=>{const[x,y]=pos(i);live(e,t,br+i*.06,z,520+x,920+y)});D.forEach((e,i)=>{const[x,y]=pos(i);at(e,1400+x,922+y,{o:P(t,pr+i*.06,.2)*(1-P(t,z,.3)),calm:1})})}});
  /* ── and the blanket ──────────────────── */
  const te=B('still')-.3, bu=B('but')-.3, as=B('as')-.3, END=F.total;
  open('white',b0,960,560,50,{arc:80});
  scene('note2',b0-.05,te+.3,s=>{const n=note(s,{w:900});go(b0+.15,.5,960,540,38,110);return t=>put(n,fade(t,b0+.05,te),960,540+8*Math.sin(t*1.1),mix(.9,1,P(t,b0+.05,.6,back)),-3+.6*Math.sin(t*.9))});
  film('white','bed',te,bu+.3,track([[te,40],[bu+.3,96]]),{x:1198,y:444});ev(te,'whoosh');go(te+.05,.5,360,852,44,120);
  ground('white',bu,.8,360,852);ev(bu,'whoosh');
  scene('promise2',bu-.05,as+.3,s=>{const n=note(s,{w:1040,art:'billiou'}),c=lab(s,'a pretty good promise',960,850,76);go(bu+.1,.55,960+1040*.2185,480+1040*.4286*.062,12,210);ev(bu+.55,'pop');return t=>{put(n,fade(t,bu+.1,as),960,480,mix(.94,1,P(t,bu+.1,.6,back)),0);show(c,t,B('promise')-.4,as)}});
  // somebody is baking: the dot is the fire in the oven
  scene('baking',as-.05,END+1,s=>{
    const o=sp(s,'oven',640),b=sp(s,'baker',620),bk=B('baking')-.35,L=loaves(s,5,104),gl=mid(s,'','',520,520,'border-radius:50%;background:radial-gradient(closest-side,#ff8a3c88,#ff8a3c00)');const fx=806,fy=722;go(as+.1,.55,fx,fy,62,160);ev(as+.6,'pop');for(let i=0;i<5;i++)ev(bk+.1+i*.28,'pop');ev(bk+1.6,'done');
    return t=>{live(o,t,as+.05,1e9,800,930);live(b,t,as+.15,1e9,1300,960,{up:hop(t,bk,1.5,4,20)});put(gl,P(t,as+.6,.5)*(.8+.12*Math.sin(t*7)+.08*Math.sin(t*11)),fx,fy);L.forEach((e,i)=>{const a=bk+.1+i*.28,p=[[1560,960],[1740,960],[1600,866],[1745,868],[1668,774]][i],[x,y]=fly(t,a,.55,fx,fy+60,p[0],p[1],330);at(e,x,y,{o:cl((t-a)/.08),s:mix(.4,1,P(t,a,.5)),calm:t>a+.6?0:1})})}});
});
