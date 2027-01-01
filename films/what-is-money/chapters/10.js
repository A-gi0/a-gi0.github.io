chapters.push(()=>{
  /* ── is it a problem at all? ──────────── */
  const p0=S('peace'), P_=(w,n)=>W('peace',w,n), vi=P_('picture')-.3, bt=P_('but')-.3, be=P_('because')-.3, t0=S('thread'), T=(w,n)=>W('thread',w,n), a0=S('ask'), A=(w,n)=>W('ask',w,n), b0=S('blanket'), B=(w,n)=>W('blanket',w,n);
  open('teal',p0,960,800,40,{arc:60}); label(p0+.3,'Is it a problem?',WHITE);
  scene('problem',p0-.05,vi+.3,s=>{const q=quest(s,'Is that a problem?',960,400,180,WHITE);go(p0+.15,.55,...q.pt,120);return t=>show(q,t,p0+.15,vi)});
  film('white','village',vi,bt+.3,track([[vi,0],[bt+.4,110]]),{x:960,y:560,max:118,d:.9});ev(vi,'whoosh');go(vi+.2,.6,1560,230,50,80);
  ground('white',bt,.8,1560,230);ev(bt,'whoosh');
  scene('nooven',bt-.05,be+.3,s=>{
    const H=[['house',330],['bakery',430],['shop',420],['house',330]].map(([n,h],i)=>sp(s,n,h,{seed:i})),X=[260,700,1500,1800],o=sp(s,'oveno',330,{flat:1}),b=sp(s,'baker',300),ov=P_('oven')-.3;ev(ov,'pop');ev(ov+.75,'wrong');
    return t=>{const z=be;[0,1,2].forEach(i=>live(H[i],t,bt+.5+i*.07,z,[300,720,1620][i],900));H[3].style.opacity=0;live(b,t,bt+.7,z,930,930,{r:sway(t,ov,.9,3,5)});at(o,1210,905,{o:P(t,ov,.3)*(1-P(t,ov+.8,.4))*.9,calm:1})}});
  scene('bet',be-.05,t0+.25,s=>{
    const w=tx(s,'Every debt is a bet',960,110,120),l=sp(s,'loaf',190,{flat:1}),d=sp(s,'loafo',380,{flat:1}),l1=lab(s,'today',540,860,70),l2=lab(s,'tomorrow',1300,860,70),de=P_('debt',2)-.3,to=P_('tomorrow')-.3,bi=P_('bigger')-.3,td=P_('today')-.2;go(be,.55,...w.stop,120);ev(to+.2,'pop');ev(bi+.35,'done');ev(td,'pop');
    return t=>{const z=t0-.35;show(w,t,be,z);show(l2,t,to,z);at(d,1300,820,{o:fade(t,to,z),s:mix(.5,1,P(t,bi,.6,back)),calm:1});show(l1,t,to+.2,z);live(l,t,to+.2,z,540,820,{up:hop(t,td,.4,1,26)})}});
  /* ── the same story all along ─────────── */
  const st=T('its')-.3, ido=T('i')-.3;
  open('sun',t0,1480,300,40,{arc:60});
  scene('three',t0-.05,ido+.3,s=>{
    const X=[420,960,1500],f=sp(s,'fish',250),c=[...Array(6)].map(()=>disc(s,250)),n=mid(s,'paper','<span style="font:600 92px Mono;letter-spacing:-.05em">2,418.07</span>',470,190,'border-radius:30px;display:flex;align-items:center;justify-content:center'),L=['a favour','a coin','a number'].map((x,i)=>lab(s,x,X[i],880,66)),q=[T('favour')-.3,T('coin')-.3,T('number')-.3],w=tx(s,'The same story',960,120,130);q.forEach((a,i)=>{ev(a+.25,'pop');go(a,.45,X[i],i==2?520:i?480:430,44,110)});go(st,.55,...w.stop,140);ev(st+.5,'done');
    return t=>{const z=ido;live(f,t,q[0],z,X[0],800);c.forEach((e,i)=>{const a=q[1]+i*.04;put(e,cl((t-a)/.1)*(1-P(t,z,.3)),X[1]+((i*37)%11-5),770-i*e.k-110*(1-P(t,a,.35,x=>1-(1-x)**2)));e.style.zIndex=i});pop(n,t,q[2],z,{x:X[2],y:700});L.forEach((e,i)=>show(e,t,q[i]+.1,z));show(w,t,st,z)}});
  scene('trust',ido-.05,a0+.25,s=>{
    const a=sp(s,'you',560),b=sp(s,'shoemaker',550),l=sp(s,'loaf',130,{flat:1}),d=sp(s,'loafo',138,{flat:1}),h1=tx(s,'Today',560,90,90),h2=tx(s,'Tomorrow',1360,90,90),td=T('today')-.45,tr=T('trust')-.2,to=T('tomorrow')-.45;go(ido,.5,960,300,44,80);go(td-.1,.5,...h1.stop,90);go(tr,.55,960,560,80,140);go(to-.1,.5,...h2.stop,120);ev(td+.3,'whoosh2');ev(tr+.5,'pop');ev(to+.4,'done');
    return t=>{const z=a0-.35;show(h1,t,td-.1,z);show(h2,t,to-.1,z);live(a,t,ido+.05,z,470,980,{up:hop(t,to+.5,.4,1,34)});live(b,t,ido+.12,z,1450,980,{up:hop(t,td+.65,.4,1,34)});const[x,y]=fly(t,td,.7,720,640,1200,640,150);live(l,t,ido+.3,z,x,y);const[u,v]=fly(t,to+.1,.7,1200,860,720,860,120);at(d,u,v,{o:fade(t,to-.1,z),calm:1})}});
  /* ── how big, or what for? ────────────── */
  const dn=A('dont')-.3, wf=A('ask',2)-.3, mo=A('are')-.35, or=A('or')-.3;
  ground('ink',a0,.95,960,560);go(a0-.4,.42,960,560,50,90);ev(a0,'whoosh');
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
  scene('note2',b0-.05,te+.3,s=>{const n=note(s);go(b0+.15,.5,960+238,540-96,34,110);return t=>put(n,fade(t,b0+.05,te),960,540+8*Math.sin(t*1.1),mix(.9,1,P(t,b0+.05,.6,back)),-3+.6*Math.sin(t*.9))});
  film('white','bed',te,bu+.3,track([[te,40],[bu+.3,96]]),{x:1198,y:444});ev(te,'whoosh');go(te+.05,.5,360,852,44,120);
  ground('white',bu,.8,360,852);ev(bu,'whoosh');
  scene('promise2',bu-.05,as+.3,s=>{const n=note(s,{txt:'I owe you',size:96}),c=lab(s,'a pretty good promise',960,800,70);go(bu+.1,.5,960+246,500-104,30,150);ev(bu+.55,'pop');return t=>{put(n,fade(t,bu+.1,as),960,500+8*Math.sin(t*1.1),mix(.9,1,P(t,bu+.1,.6,back)),-3+.6*Math.sin(t*.9));show(c,t,B('promise')-.4,as)}});
  // somebody is baking: the dot is the fire in the oven
  scene('baking',as-.05,END+1,s=>{
    const o=sp(s,'oven',640),b=sp(s,'baker',620),bk=B('baking')-.35,L=loaves(s,5,104),gl=mid(s,'','',520,520,'border-radius:50%;background:radial-gradient(closest-side,#ff8a3c88,#ff8a3c00)');const fx=806,fy=722;go(as+.1,.55,fx,fy,62,160);ev(as+.6,'pop');for(let i=0;i<5;i++)ev(bk+.1+i*.28,'pop');ev(bk+1.6,'done');
    return t=>{live(o,t,as+.05,1e9,800,930);live(b,t,as+.15,1e9,1300,960,{up:hop(t,bk,1.5,4,20)});put(gl,P(t,as+.6,.5)*(.8+.12*Math.sin(t*7)+.08*Math.sin(t*11)),fx,fy);L.forEach((e,i)=>{const a=bk+.1+i*.28,p=[[1560,960],[1740,960],[1600,866],[1745,868],[1668,774]][i],[x,y]=fly(t,a,.55,fx,fy+60,p[0],p[1],330);at(e,x,y,{o:cl((t-a)/.08),s:mix(.4,1,P(t,a,.5)),calm:t>a+.6?0:1})})}});
});
