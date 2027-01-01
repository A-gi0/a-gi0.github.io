chapters.push(()=>{
  /* ── the same houses, more money ──────── */
  const s0=S('street'), Q=(w,n)=>W('street',w,n), f0=S('fall'), A=(w,n)=>W('fall',w,n), tk=A('think')-.35, so=A('so',2)-.35, t0=S('two'), B=(w,n)=>W('two',w,n);
  ground('sun',s0,0,0,0);
  scene('street',s0-.05,f0+.9,s=>{
    const HX=[420,960,1500],ho=HX.map((_,i)=>sp(s,'house',330,{seed:i})),tg=HX.map(()=>tag(s,340,112,62)),N=['farmer','granny','teacher','you','woman','builder','banker'],X=[170,430,690,960,1230,1490,1750],e=N.map((n,i)=>sp(s,n,PH[n]*.86)),ls=Q('loans')-.3,bo=Q('borrow')-.3,ev_=Q('everybody')-.35,sa=Q('same')-.35,pr=Q('price')-.3,l=tx(s,'You can borrow $300,000',960,640,64),pl=N.map((n,i)=>mid(s,'paper mid big','$300,000',210,62,'border-radius:31px;font-size:38px')),us=x=>'$'+(Math.round(x/1000)*1000).toLocaleString('en-US');
    l.innerHTML='You can borrow <span style="font:600 62px Mono;letter-spacing:-.06em"></span>';const nu=l.querySelector('span');l.style.left='500px';go(s0+.1,.5,960,60,30,80);go(ls,.5,466,700,26,100);go(ev_,.5,960,622,21,80);go(pr,.45,960,98,16,60);path(pr+.5,1.3,k=>({x:960,y:98-4*Math.sin(k*40)*(1-k),r:16}));
    HX.forEach((_,i)=>{ev(s0+.5+i*.12,'tick');ev(pr+.3+i*.1,'tick');ev(pr+.8+i*.1,'tick')});for(let i=0;i<8;i++)ev(bo+i*.07,'key');[0,1,2,4,5,6].forEach((_,i)=>ev(ev_+.2+i*.08,'pop'));ev(sa+.15,'pop');
    return t=>{const k=P(t,bo,.9,io),u=P(t,pr+.15,1.1,io);ho.forEach((h,i)=>live(h,t,s0+.1+i*.08,1e9,HX[i],600,{up:hop(t,sa+.05+i*.06,.4,1,26)}));tg.forEach((g,i)=>{g.set(us(mix(300000,400000,u)));pop(g,t,s0+.4+i*.12,1e9,{x:HX[i],y:82,r:2*Math.sin(t*1.9+i)})});
      e.forEach((q,i)=>live(q,t,i==3?s0+.35:ev_+.1+Math.abs(i-3)*.09,1e9,X[i],1010,{up:i==3?hop(t,bo+.2,.4,1,26):hop(t,ev_+.6+Math.abs(i-3)*.05,.35,1,20)}));nu.textContent=us(mix(300000,400000,k));show(l,t,ls,ev_-.25);
      pl.forEach((p,i)=>{p.textContent='$400,000';pop(p,t,i==3?ev_+.05:ev_+.35+Math.abs(i-3)*.09,1e9,{x:X[i],y:1010-e[i].h-46})})}});
  /* ── wouldn't falling prices be best? ─── */
  open('teal',f0,960,98,16,{arc:0}); label(f0+.3,'When prices fall',WHITE);
  scene('best',f0-.05,tk+.3,s=>{
    const q=quest(s,'Wouldn’t falling prices be best?',960,150,112,WHITE),l=sp(s,'loaf',300,{flat:1}),tg=tag(s,360,210,150),fe=A('fell')-.5;go(f0+.15,.5,...q.pt,80);for(let i=0;i<3;i++)ev(fe+i*.22,'tick');
    return t=>{iris(s,t,f0,.95,960,98);const z=tk-.25,k=cl(Math.floor((t-fe)/.22)+1,0,3);show(q,t,f0+.15,z);at(l,780,800,{o:fade(t,f0+.25,z),calm:1});tg.set('$'+(4-k));pop(tg,t,f0+.35,z,{x:1290,y:mix(440,620,P(t,fe,.7,io)),r:4*Math.sin(t*2.2)+6*hop(t,fe,.8,3,1)})}});
  /* ── your own month ───────────────────── */
  scene('month',tk-.05,so+.3,s=>{
    const gh=svg(s,`<rect x=136 y=560 width=${3600*.34-8} height=190 rx=22 fill=none stroke="#fff" stroke-width=5 stroke-dasharray="16 14"/>`),m=month(s),h=tx(s,'Your month',330,110,116,WHITE),fo=A('food')-.25,pa=A('pay')-.3,mo=A('mortgage')-.35,x=tx(s,'still $1,200',0,300,64,WHITE),hf=lab(s,'half your pay',0,0,54,WHITE),P_=kf(3600,[[pa,1.1,2400]]),F=kf(900,[[fo+.15,.8,600]]);h.style.left='136px';const st=[136+h.w+14,110+116-10,10];
    go(tk,.5,...st,90);go(fo,.5,136+1650*.34,395,34,120);path(pa-.45,.45,k=>{const a=136+1650*.34,b=136+3600*.34-8;return{x:mix(a,b,io(k)),y:mix(395,655,io(k))-90*Math.sin(Math.PI*k),r:34}});path(pa,mo-.05-pa,k=>{const t=pa+k*(mo-.05-pa);return{x:136+P_(t)*.34-8,y:655,r:34}});go(mo,.55,136+600*.34-4,330,34,160);
    ev(tk+.3,'pop');ev(fo+.5,'done');ev(pa+.3,'whoosh2');ev(mo+.5,'wrong');
    return t=>{const z=so-.05,o=fade(t,tk+.15,z);show(h,t,tk+.1,z);gh.style.opacity=.55*fade(t,pa+.1,z);m.draw(t,P_(t),1200,F(t),o,{up:[hop(t,mo+.5,.4,1,22),hop(t,fo+.1,.4,1,30),0]});show(x,t,mo+.15,z);x.style.left=136+600*.34+46+'px';x.style.opacity*=1;hf.style.left='-999px'}});
  // and the money slows down
  scene('slow',so-.05,t0+.25,s=>{
    const L=loop(s,WHITE,.45),N=['baker','you','shoemaker'],X=[330,960,1570],P_=N.map((n,i)=>sp(s,n,[520,450,440][i])),st=A('stop')-.2,ss=A('stops')-.2,sl=A('slows')-.35,IT=[[sp(s,'shoes',130,{flat:1}),1265,880,st],[sp(s,'loaf',90,{flat:1}),1745,880,ss]];
    const a=so+.05,d=sl+1.1-a;go(so-.05,.1,...L.at(0),44,0);path(so+.05,d,k=>{const[x,y]=L.at(1.86*(1-(1-k)**2.1));return{x,y,r:44}});IT.forEach(q=>ev(q[3]+.25,'wrong'));
    return t=>{const z=t0-.35,g=[sl,st,ss];L.style.opacity=fade(t,so,z);P_.forEach((e,i)=>{live(e,t,so+.24+i*.05,z,X[i],930,{r:-5*fade(t,g[i]+.2,z)});e.style.opacity*=1-.35*P(t,g[i],.5)});
      IT.forEach(([e,x,y,b],i)=>{const k=P(t,b+.1,.55,x=>x*x);live(e,t,so+.36+i*.05,z,x,y+150*k,{r:40*k,o:1-k})})}});
  /* ── a little inflation ───────────────── */
  const ai=B('thats')-.3, ni=B('nice')-.3, o0=S('owe');
  ground('teal',t0,0,0,0);
  scene('creep',t0-.05,ai+.3,s=>{
    const m=month(s),cr=B('pay')-.3,sy=B('mortgage')-.3,ye=B('every')-.35,li=B('lighter')-.35,P_=kf(3600,[[cr,ai-.5-cr,4845,lin]]),h=add('abs big','',`left:136px;top:110px;font-size:116px;color:#fff;white-space:nowrap`,s),sh=add('abs big','',`left:${136+600*.34+46}px;top:300px;font-size:64px;color:#fff;white-space:nowrap`,s);
    go(t0+.1,.5,136+3592*.34,655,34,90);path(cr,ai-.05-cr,k=>{const t=cr+k*(ai-.05-cr),q=P(t,sy,.01),a=136+P_(t)*.34-8;return{x:a,y:655,r:34}});ev(t0+.4,'pop');for(let i=0;i<14;i++)ev(cr+.2+i*(ai-.7-cr)/14,'tick');ev(sy+.15,'pop');
    return t=>{const z=ai,o=fade(t,t0+.05,z),n=cl(Math.floor((t-cr)/(ai-.5-cr)*15)+1,1,15);h.textContent='Year '+n;h.style.opacity=o;m.draw(t,P_(t),1200,900*P_(t)/3600,o,{up:[hop(t,sy+.05,.4,1,22),0,0]});sh.textContent=t<li?'a third of your pay':'a quarter of your pay';show(sh,t,t<li?sy+.1:li,z)}});
  scene('two',ai-.05,ni+.3,s=>{
    const bk=sp(s,'bank',560),w=tx(s,'2%',1330,330,330,WHITE),l=lab(s,'a year',1330,690,80,WHITE),tw=B('two')-.3;go(ai,.5,960,160,44,60);go(tw,.55,...w.stop,140);ev(tw+.5,'done');
    return t=>{const z=ni;live(bk,t,ai+.05,z,560,900);show(w,t,tw,z);show(l,t,tw+.3,z)}});
  scene('sides',ni-.05,o0+.25,s=>{
    const b=sp(s,'you',520),g=sp(s,'granny',500),d=dark(s,210),j=jar(s,330,420),C=[...Array(5)].map(()=>coin(s,112,'$1')),le=B('less')-.3,ow=B('owe')-.2,jr=B('jar')-.2,l1=tx(s,'If you owe',520,110,88,WHITE),l2=tx(s,'If you save',1400,110,88,WHITE);
    go(ni,.5,...l1.stop,60);go(le,.5,...l2.stop,80);ev(ni+.4,'done');ev(le+.45,'wrong');
    return t=>{const z=o0-.35,k=P(t,ni+.5,1.3,io),c=P(t,jr-.5,1.4,io);show(l1,t,ni,z);show(l2,t,le,z);live(b,t,ni+.1,z,390,930,{up:hop(t,ni+.5,.9,2,40)});put(d,fade(t,ni+.15,z),700,830-20*0,1-.42*k);live(g,t,le+.05,z,1590,930,{r:-4*fade(t,jr,z)});put(j,fade(t,le+.1,z),1230,735);C.forEach((e,i)=>put(e,fade(t,le+.2+i*.05,z),1230+[-62,62,0,-58,60][i]*mix(1,.72,c),[860,858,770,690,680][i]+(1-mix(1,.72,c))*[0,0,90,170,180][i],mix(1,.62,c),i*13-20))}});
});
