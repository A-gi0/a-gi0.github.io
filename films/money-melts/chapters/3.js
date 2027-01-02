chapters.push(()=>{
  const fa=S('fast'),Q=(w,n)=>W('fast',w,n),l0=S('typed');
  /* ── when it goes really fast ─────────── */
  const sd=Q('so')-.35, le=Q('and',3)-.35, ov=Q('so',2)-.35, nt=Q('notes')-.35;
  open('sun',fa,...here(),{arc:0});label(fa+.4,'When it goes too fast');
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
  /* ── who makes the money? ─────────────── */
  const V=(w,n)=>W('typed',w,n),mo=V('most')-.35,ta=V('it',2)-.35,ne=V('its')-.3,so=V('so')-.35,mm=V('the',5)-.3;
  open('teal',l0,...here(),{arc:0});label(l0+.3,'Where new money comes from',WHITE);
  scene('nonight',l0-.05,mo+.3,s=>{
    const st=stars(s,60),p=sp(s,'press',470),th=sp(s,'thief',470),h=tx(s,'Nobody prints it at night',960,70,120,WHITE),x_=mid(s,'',cross(RED,170),170,170),nb=V('nobody')-.3;
    go(l0+.5,.5,...h.stop,70);ev(V('prints')+.1,'wrong');
    return t=>{const z=mo;st.draw(t,fade(t,l0+.1,z));show(h,t,nb,z);live(p,t,l0+.2,z,860,930);live(th,t,l0+.3,z,1330,930);pop(x_,t,V('prints')-.05,z,{x:960,y:640})}});
  scene('loan',mo-.05,ta+.3,s=>{
    const h=tx(s,'Most new money is a loan',960,60,110,WHITE),bo=V('borrows')-.4,ge=V('get')-.3,ho=V('house')-.3,bk=V('bank')-.3,ty=V('types')+.02,nu=V('number')-.1,me=sp(s,'you',430),hs=sp(s,'house',390),b=sp(s,'bank',470),kb=keys(s,['+ $300,000'],430,150),cd=mid(s,'paper','',600,230,'border-radius:30px'),v=add('abs','',`left:38px;top:98px;font:600 92px Mono;letter-spacing:-.06em;white-space:nowrap`,cd);add('abs','Your account','left:42px;top:30px;font-size:46px;font-weight:520;opacity:.7;white-space:nowrap',cd);kb.k[0].cap.style.fontSize='68px';
    go(mo,.5,...h.stop,90);go(ty-.5,.34,1060,760,44,60);go(ty-.12,.12,1060,850,44,0,x=>x*x);go(ty+.1,.35,1060,690,44,0);ev(ho+.2,'pop');ev(mo+.4,'pop');ev(ty,'key');for(let i=0;i<9;i++)ev(nu+i*.06,'key');ev(nu+.7,'done');
    return t=>{const z=ta;show(h,t,mo+.15,z);live(me,t,mo+.2,z,240,960,{up:hop(t,bo+.1,.45,1,30)+hop(t,nu+.5,.45,1,34)});live(hs,t,ho,z,590,960);live(b,t,mo+.35,z,1630,960,{up:hop(t,bk+.05,.4,1,18)});put(cd,fade(t,ge,z),960,390,mix(.94,1,P(t,ge,.5,back))*(1+.04*hop(t,nu+.5,.35,1,1)));v.textContent='$'+Math.round(mix(2418,302418,P(t,nu,.65,io))).toLocaleString('en-US');v.style.color=t>nu&&t<nu+1.1?OK:INK;put(kb,fade(t,bk+.1,z),1060,930);kb.k[0].press(t,ty)}});
  // nobody else has got less
  scene('isnew',ta-.05,so+.3,s=>{
    const A_=['Your neighbour','Granny','You','The baker','The teacher'],F_=['farmer','granny','you','baker','teacher'],U=[9105,31240,302418,640,5870],X=[212,560,960,1360,1708],c=A_.map((a,i)=>mid(s,i==2?'paper':'',`<div class=abs style="left:30px;top:${i==2?28:24}px;font-size:${i==2?44:36}px;font-weight:520;opacity:.7;white-space:nowrap">${a}</div><div class=abs style="left:28px;top:${i==2?104:90}px;font:600 ${i==2?80:58}px Mono;letter-spacing:-.06em;white-space:nowrap">$${U[i].toLocaleString('en-US')}</div>`,i==2?424:330,i==2?240:200,`border-radius:30px;${i==2?'':'background:#ffffff1f;color:#fff'}`)),e=F_.map((n,i)=>sp(s,n,i==2?370:300)),ok=[0,1,3,4].map(()=>mid(s,'',tick(OK,64),64,64)),h1=tx(s,'Taken from nobody',960,60,110,WHITE),h2=tx(s,'It’s new money',960,60,110,WHITE);
    go(ta,.5,...h1.stop,90);go(ne,.5,...h2.stop,80);ok.forEach((_,i)=>ev(ta+.45+i*.16,'tick'));ev(ne+.3,'done');
    return t=>{const z=so;show(h1,t,ta+.15,ne-.12);show(h2,t,ne+.12,z);c.forEach((q,i)=>{const a=ta+.1+.05*Math.abs(i-2);put(q,cl((t-a)/.15)*(1-P(t,z,.3)),X[i],i==2?800:815,mix(.9,1,P(t,a,.5,back))*(i==2?1+.05*hop(t,ne+.15,.4,1,1):1));live(e[i],t,a+.05,z,X[i],i==2?665:700,{up:i==2?hop(t,ne+.2,.45,1,40):0})});ok.forEach((q,j)=>{const i=[0,1,3,4][j];pop(q,t,ta+.4+j*.16,z,{x:X[i]+128,y:725})})}});
  // two stacks that can only grow together
  scene('together',so-.05,S('lever')+1,s=>{
    const n=9,D_=[...Array(n)].map(()=>disc(s,330,['#59636b','#2c3339','#14181b'])),M_=[...Array(n)].map(()=>disc(s,330,GOLD)),h1=tx(s,'The more we borrow',500,84,78,WHITE),h2=tx(s,'the more money there is',1400,84,78,WHITE),l1=lab(s,'loans',500,985,60,WHITE),l2=lab(s,'money',1400,985,60,WHITE),T=i=>so+.35+i*(V('there')+.25-so-.35)/n,Y=i=>900-i*D_[0].k;
    go(so,.5,...h1.stop,90);go(mm,.5,...h2.stop,80);for(let i=0;i<n;i++){ev(T(i)+.25,'tick');ev(T(i)+.4,'pop')}
    return t=>{show(h1,t,so+.15);show(h2,t,mm+.12);show(l1,t,so+.3);show(l2,t,so+.45);D_.forEach((e,i)=>{const k=P(t,T(i),.35,x=>1-(1-x)**2);put(e,cl((t-T(i))/.1),500+((i*37)%13-6),Y(i)-170*(1-k));e.style.zIndex=i});M_.forEach((e,i)=>{const a=T(i)+.16,k=P(t,a,.35,x=>1-(1-x)**2);put(e,cl((t-a)/.1),1400+((i*53)%13-6),Y(i)-170*(1-k));e.style.zIndex=i})}});
});
