chapters.push(()=>{
  /* ── wouldn't falling prices be best? ─── */
  const f0=S('fall'), A=(w,n)=>W('fall',w,n), as=A('ask')-.35, h0=S('home'), H=(w,n)=>W('home',w,n), so=H('so')-.35, t0=S('two'), B=(w,n)=>W('two',w,n);
  open('teal',f0,1250,700,60,{arc:0}); label(f0+.3,'Debt and prices',WHITE);
  scene('best',f0-.05,as+.3,s=>{
    const q=quest(s,'Wouldn’t falling prices be best?',960,150,112,WHITE),l=sp(s,'loaf',300,{flat:1}),tg=tag(s,360,210,150),fe=A('fell')-.5;go(f0+.15,.5,...q.pt,80);for(let i=0;i<3;i++)ev(fe+i*.22,'tick');
    return t=>{const z=as,k=cl(Math.floor((t-fe)/.22)+1,0,3);show(q,t,f0+.15,z);at(l,780,800,{o:fade(t,f0+.25,z),calm:1});tg.set('$'+(4-k));pop(tg,t,f0+.35,z,{x:1290,y:mix(440,620,P(t,fe,.7,io)),r:4*Math.sin(t*2.2)+6*hop(t,fe,.8,3,1)})}});
  PART.fall();
  /* ── everything but the debt ──────────── */
  ground('teal',h0,0,0,0);
  scene('cheaper',h0-.05,so+.3,s=>{
    const ex=H('except')-.15,I=[['loaf',150,330,'bread'],['shoes',170,740,'shoes'],['hired',300,1150,'wages']].map(([n,h,x,w],i)=>({e:sp(s,n,h,{flat:i<2}),x,l:lab(s,w,x,800,56,WHITE),g:tag(s,190,120,92)})),d=dark(s,210),l=lab(s,'his debt',1580,800,56,WHITE),g=tag(s,230,120,80);g.set('$10');I.forEach(q=>q.g.set('↓'));
    go(h0,.5,960,160,44,60);go(ex-.05,.55,1580,314,18,80);I.forEach((q,i)=>ev(h0+.45+i*.18,'pop'));ev(ex+.45,'wrong');
    return t=>{const z=so,k=P(t,ex,.35);I.forEach((q,i)=>{const a=h0+.05+i*.1,c=h0+.45+i*.18;live(q.e,t,a,z,q.x,760,{s:mix(1,.72,P(t,c+.15,.6,io))});show(q.l,t,a,z);pop(q.g,t,c,z,{x:q.x,y:mix(290,360,P(t,c+.15,.6,io)),r:3*Math.sin(t*2+i)});[q.e,q.l,q.g].forEach(e=>e.style.opacity*=1-.55*k)});put(d,fade(t,h0+.35,z),1580,640,mix(.8,1,P(t,h0+.35,.4,back))*(1+.06*hop(t,ex+.3,.5,1,1)));show(l,t,h0+.4,z);pop(g,t,h0+.55,z,{x:1580,y:300,r:2*Math.sin(t*1.7)})}});
  // and the money slows down
  scene('slow',so-.05,t0+.25,s=>{
    const L=loop(s,WHITE,.45),N=['baker','you','shoemaker'],X=[330,960,1570],P_=N.map((n,i)=>sp(s,n,[520,450,440][i])),sd=H('sends')-.2,st=H('stop')-.2,ss=H('stops')-.2,sl=H('slows')-.3,IT=[[coin(s,130),645,820,sd],[sp(s,'shoes',130,{flat:1}),1265,880,st],[sp(s,'loaf',90,{flat:1}),1745,880,ss]];
    const a=so+.05,d=sl+1.1-a;go(so-.05,.1,...L.at(0),44,0);path(so+.05,d,k=>{const[x,y]=L.at(1.86*(1-(1-k)**2.1));return{x,y,r:44}});IT.forEach(q=>ev(q[3]+.25,'wrong'));
    return t=>{const z=t0-.35,g=[sd,st,ss];L.style.opacity=fade(t,so,z);P_.forEach((e,i)=>{live(e,t,so+.24+i*.05,z,X[i],930,{r:-5*fade(t,g[i]+.2,z)});e.style.opacity*=1-.35*P(t,i==1?sd:g[i],.5)});
      IT.forEach(([e,x,y,b],i)=>{const k=P(t,b+.1,.55,x=>x*x);if(i)live(e,t,so+.36+i*.05,z,x,y+150*k,{r:40*k,o:1-k});else put(e,fade(t,so+.36,z)*(1-k),x,y+150*k,1,40*k)})}});
  /* ── a little inflation ───────────────── */
  const ai=B('thats')-.3, ni=B('nice')-.3, o0=S('owe');
  ground('teal',t0,0,0,0);
  scene('creep',t0-.05,ai+.3,s=>{
    const DK=['#59626a','#2b3035','#0c0d0f'],wa=B('wages')-.2,sy=B('stays')-.2,W_=[...Array(9)].map(()=>disc(s,330)),D_=[...Array(5)].map(()=>disc(s,330,DK)),l1=tx(s,'Wages',600,960,76,WHITE),l2=tx(s,'The old debt',1320,960,76,WHITE),ln=svg(s,`<path d="M1100 ${860-5*W_[0].k}H1540" stroke="#fff" stroke-width=5 stroke-dasharray="4 16" stroke-linecap=round opacity=.7 />`);
    const top=t=>{let n=5;for(let i=5;i<9;i++)n+=P(t,wa+.15+(i-5)*.42,.35,io);return 860-n*W_[0].k-85};go(t0,.5,600,top(0),40,60);path(t0+.5,ai-t0-.6,k=>{const q=t0+.5+k*(ai-t0-.6);return{x:600,y:top(q)-13*(1-Math.cos((q-t0-.5)*3.4)),r:40}});for(let i=5;i<9;i++)ev(wa+.3+(i-5)*.42,'tick');ev(sy+.1,'pop');
    return t=>{const z=ai;W_.forEach((e,i)=>{const a=i<5?t0+.05+i*.04:wa+.15+(i-5)*.42;put(e,cl((t-a)/.12)*(1-P(t,z,.3)),600+((i*37)%11-5),860-i*e.k-120*(1-P(t,a,.35,x=>1-(1-x)**2)));e.style.zIndex=i});D_.forEach((e,i)=>{const a=t0+.15+i*.04;put(e,cl((t-a)/.12)*(1-P(t,z,.3)),1320+((i*29)%11-5),860-i*e.k);e.style.zIndex=i});show(l1,t,t0+.1,z);show(l2,t,t0+.2,z);ln.style.opacity=fade(t,sy,z)}});
  scene('two',ai-.05,ni+.3,s=>{
    const bk=sp(s,'bank',560),w=tx(s,'2%',1330,330,330,WHITE),l=lab(s,'a year',1330,690,80,WHITE),tw=B('two')-.3;go(ai,.5,960,160,44,60);go(tw,.55,...w.stop,140);ev(tw+.5,'done');
    return t=>{const z=ni;live(bk,t,ai+.05,z,560,900);show(w,t,tw,z);show(l,t,tw+.3,z)}});
  scene('sides',ni-.05,o0+.25,s=>{
    const b=sp(s,'baker',560),g=sp(s,'granny',500),d=dark(s,210),j=jar(s,330,420),C=[...Array(5)].map(()=>coin(s,112,'$1')),le=B('less')-.3,ow=B('owe')-.2,jr=B('jar')-.2,l1=tx(s,'If you owe',520,110,88,WHITE),l2=tx(s,'If you save',1400,110,88,WHITE);
    go(ni,.5,...l1.stop,60);go(le,.5,...l2.stop,80);ev(ni+.4,'done');ev(le+.45,'wrong');
    return t=>{const z=o0-.35,k=P(t,ni+.5,1.3,io),c=P(t,jr-.5,1.4,io);show(l1,t,ni,z);show(l2,t,le,z);live(b,t,ni+.1,z,390,930,{up:hop(t,ni+.5,.9,2,40)});put(d,fade(t,ni+.15,z),700,830-20*0,1-.42*k);live(g,t,le+.05,z,1590,930,{r:-4*fade(t,jr,z)});put(j,fade(t,le+.1,z),1230,735);C.forEach((e,i)=>put(e,fade(t,le+.2+i*.05,z),1230+[-62,62,0,-58,60][i]*mix(1,.72,c),[860,858,770,690,680][i]+(1-mix(1,.72,c))*[0,0,90,170,180][i],mix(1,.62,c),i*13-20))}});
});
