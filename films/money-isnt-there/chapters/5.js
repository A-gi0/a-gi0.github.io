chapters.push(()=>{
  /* ── who types in the number? ─────────── */
  const a0=S('plan'), A=(w,n)=>W('plan',w,n), bk=A('mostly')-.3, pl=A('baker')-.5, k0=S('key');
  open('teal',a0,960,620,30,{arc:60}); label(a0+.3,'Where does money come from?',WHITE);
  scene('who',a0-.05,pl+.3,s=>{const w=quest(s,'Who types it in?',960,120,150,WHITE),b=sp(s,'bank',700),n=sp(s,'banker',480),fi=mid(s,'paper','<div class="abs" style="left:60px;top:40px;font:600 150px Mono;letter-spacing:-.06em">$</div>',1000,250,'border-radius:36px'),ca=add('abs','',`left:190px;top:50px;width:12px;height:150px;background:${INK}`,fi);go(a0+.1,.5,...w.pt,60);ev(bk+.2,'pop');go(bk,.5,960,150,40,60);
    return t=>{const z=pl-.05;show(w,t,a0+.05,bk);put(fi,fade(t,a0+.2,bk),960,560,mix(.94,1,P(t,a0+.2,.5)));ca.style.opacity=Math.floor((t-a0)*2.2)%2?0:1;live(b,t,bk+.05,z,900,920);live(n,t,A('bank')-.2,z,1500,940)}});
  scene('plan',pl-.05,k0+.25,s=>{
    const b=sp(s,'baker',560),o=sp(s,'oven',430),d=sp(s,'ovenw',444,{flat:1}),o2=A('second')-.2,tw=A('twice')-.1,co=A('costs')-.3,sm=A('small')-.5,no=A('hasnt')-.2,L=[...Array(10)].map(()=>sp(s,'loaf',64,{flat:1})),D=[...Array(10)].map(()=>sp(s,'loafw',68,{flat:1})),tg=tag(s,240,146,104);tg.set('$10');
    const pk=mid(s,'paper mid big','$0',210,120,'border-radius:60px;font-size:76px');ev(o2+.1,'pop');for(let i=0;i<5;i++)ev(tw+i*.09,'tick');ev(co+.3,'pop');ev(no+.1,'wrong');go(pl-.05,.5,1200,200,34,100);go(o2-.1,.5,1563,240,30,90);go(co+.05,.45,1563,332,15,60);
    return t=>{const z=k0-.35;live(b,t,pl+.1,z,265,950,{up:hop(t,o2-.1,.4,1,30),r:-4*fade(t,no,z)});live(o,t,pl+.2,z,833,950);at(d,1563,956,{o:.9*fade(t,o2,z),s:mix(.9,1,P(t,o2,.4,back))});
      L.forEach((e,i)=>live(e,t,pl+.35+i*.03,z,565+(i%5)*134,470-Math.floor(i/5)*84));D.forEach((e,i)=>{at(e,1295+(i%5)*134,472-Math.floor(i/5)*84,{o:.9*P(t,tw+i*.045,.25)*(1-P(t,co-.05,.3)),calm:1})});
      pop(tg,t,co+.1,z,{x:1563,y:330,r:3*Math.sin(t*2)});pop(pk,t,no,z,{x:265,y:310})}});
  /* ── it types them in ─────────────────── */
  const K=(w,n)=>W('key',w,n), nt=K('it')-.2, ty=K('it',2)-.35, bt=K('takes')-.2, hv=K('hands')-.15, dn=K('doesnt')-.15, h0=S('house'), H=(w,n)=>W('house',w,n), v0=S('vanish'), V=(w,n)=>W('vanish',w,n), mo=V('so')-.35, pr0=S('promise');
  ground('teal',k0,0,0,0);PART.debt();SH.debt.parts[0]();const w0=S('swapped');
  // what you'd think: the ten dollars come out of somebody's jar. And then they don't
  scene('loan',k0-.05,w0+.3,s=>{
    const b=sp(s,'baker',540),bq=sp(s,'bank',560),n=sp(s,'banker',470),g=sp(s,'granny',470),j=jar(s,210,266),C=[...Array(5)].map(()=>coin(s,74,'')),ok=mid(s,'',tick(OK,76),76,76),no=mid(s,'',cross(RED,110),110,110),q=SH.debt,th=K('think')-.55,T10=coin(s,118,'$10'),JX=980,JY=820,hx=1290,hy=560,bx=420,by_=560;
    go(k0-.05,.5,820,300,46,100);ev(th+.1,'pop');ev(bt+.1,'whoosh2');ev(hv+.1,'whoosh2');ev(hv+.75,'pop');ev(dn+.1,'wrong');ev(dn+.95,'done');const br=K('borrows')-.25;go(br,.5,520,470,34,90);go(th-.05,.5,1120,180,34,100);
    return t=>{const hz=w0-.05;live(b,t,k0+.05,hz-.3,230,950,{up:hop(t,br+.2,.4,1,26)+hop(t,hv+.7,.4,1,26)+hop(t,q.roll+.5,.4,1,30)});live(bq,t,k0+.05,hz-.3,1690,905);live(n,t,k0+.12,hz-.3,1420,950,{up:hop(t,bt+.7,.35,1,18)+hop(t,q.hit-.12,.3,1,16)});
      live(g,t,th,ty-.1,760,950,{r:-5*(P(t,bt,.3)-P(t,dn+.5,.4))});put(j,fade(t,th+.1,ty-.1),JX,JY);C.forEach((e,i)=>put(e,fade(t,th+.15,ty-.1),JX-32+(i%2)*64,JY+70-Math.floor(i/2)*58,1,i*9));
      // somebody else's coin: out of the jar, to the bank, to the baker; and all the way back again
      const[x1,y1,p1]=fly(t,bt,.75,JX,JY-60,hx,hy,210),[x2,y2,p2]=fly(t,hv,.8,hx,hy,bx,by_,230),[x3,y3,p3]=fly(t,dn+.1,.8,bx,by_,JX,JY-50,260),X=t<hv?[x1,y1]:t<dn+.1?[x2,y2]:[x3,y3];put(T10,cl((t-bt)/.1)*(1-P(t,dn+.82,.14)),X[0],X[1],t<hv?mix(.7,1,p1):t<dn+.1?1:mix(1,.7,p3),6*Math.sin(t*3));
      pop(no,t,dn,dn+.95,{x:bx-190,y:330});pop(ok,t,dn+.95,ty-.15,{x:JX+88,y:JY-118})}});
  /* ── two promises change hands ────────── */
  scene('swapped',w0-.02,S('picky')+.3,s=>{
    const X=(w,n)=>W('swapped',w,n),q=SH.debt,d0=toPx('debt',w0,q.dot(w0),q.R),tw=X('two')-.35,ch=X('changed')-.25,b1=X('the')-.35,h1_=X('thats')-.35,b2=X('and')-.35,h2_=X('thats',2)-.35,z=S('picky')-.35,
      b=sp(s,'baker',520),k=sp(s,'bank',390),h=tx(s,'Two promises change hands',960,60,104,WHITE),
      A=mid(s,'paper','<div class="abs big" style="left:40px;top:38px;font-size:62px;white-space:nowrap">I’ll pay back</div><div class="abs" style="left:36px;bottom:30px;font:600 84px Mono;letter-spacing:-.07em">$10</div><div class="abs" style="right:34px;bottom:38px;font-size:38px;font-weight:460;opacity:.7">the baker</div>',470,250,'border-radius:20px'),
      B=mid(s,'',`<div class="abs big" style="left:40px;top:36px;font-size:62px;white-space:nowrap">Gift card</div><div class="abs" style="left:36px;bottom:28px;font:600 84px Mono;letter-spacing:-.07em">$10</div><div class="abs" style="right:34px;bottom:38px;font-size:38px;font-weight:460;opacity:.7">the bank</div>`,470,250,`border-radius:30px;background:linear-gradient(150deg,#f3cf7c,#d79a35);color:${INK};box-shadow:inset 0 2px 0 #fff8,0 18px 40px #0005`),
      t1=tx(s,'His debt',590,330,118,WHITE),t2=tx(s,'His money',1215,650,106,WHITE),XL=590,XR=1230,Y1=405,Y2=720;
    go(w0,.01,d0.x,d0.y,d0.r);go(w0+.15,.55,...h.stop,90);go(h1_,.5,...t1.stop,90);go(h2_,.5,...t2.stop,90);ev(tw+.1,'pop');ev(tw+.2,'pop');ev(ch+.1,'whoosh2');ev(ch+.85,'done');ev(h1_+.3,'pop');ev(h2_+.3,'done');
    return t=>{const k1=P(t,ch,.9,io),d1=1-.62*(P(t,b2,.35)-P(t,h2_,.35)),d2=1-.62*(P(t,b1,.35)-P(t,b2,.35)),o=1-P(t,z,.3);show(h,t,w0+.32,z);
      live(b,t,w0+.12,z,190,960,{up:hop(t,b1+.15,.4,1,28)+hop(t,h2_+.15,.4,1,30)});live(k,t,w0+.2,z,1705,940,{up:hop(t,b2+.15,.4,1,18)});
      put(A,cl((t-tw)/.12)*o*d1,mix(XL,XR,k1),Y1+5*Math.sin(t*1.2),mix(.88,1,P(t,tw,.45,back))*(1+.05*hop(t,b1,.6,1,1)),1.2);put(B,cl((t-tw-.1)/.12)*o*d2,mix(XR,XL,k1),Y2+5*Math.sin(t*1.2+2),mix(.88,1,P(t,tw+.1,.45,back))*(1+.05*hop(t,b2,.6,1,1)),-1.2);
      show(t1,t,h1_,z);t1.style.opacity*=d1;show(t2,t,h2_,z)}});
  /* ── a million for everybody? ─────────── */
  const pk=S('picky'), Y_=(w,n)=>W('picky',w,n), ca=Y_('because')-.45;
  scene('million',pk-.05,ca+.2,s=>{
    const h=quest(s,'A million for everybody?',960,66,120,WHITE),kb=keys(s,['+ $1,000,000'],760,150),z=ca-.3,ty=Y_('million')+.1,N=['granny','farmer','you','teacher','builder','woman','shoemaker'],X=i=>225+i*245,e=N.map((n,i)=>sp(s,n,PH[n]*.95,{seed:i})),K_=N.map((_,i)=>mid(s,'paper mid big','$1,000,000',214,70,'border-radius:16px;font-size:38px'));kb.k[0].cap.style.fontSize='88px';
    go(pk-.1,.45,960,330,46,60);go(ty-.14,.13,960,418,46,0,x=>x*x);go(ty+.12,.42,...h.pt,60);ev(ty,'key');N.forEach((_,i)=>ev(ty+.2+i*.05,'pop'));ev(ty+.7,'done');
    return t=>{show(h,t,pk,z);put(kb,fade(t,pk,z),960,520,mix(.94,1,P(t,pk,.5)));kb.k[0].press(t,ty);e.forEach((p,i)=>{const u=ty+.2+i*.05;live(p,t,pk+.05+i*.04,z,X(i),1040,{up:hop(t,u+.1,1.6,4,36)});const[x,y,k]=fly(t,u-.1,.5,960,520,X(i),1040-p.h-52,60);put(K_[i],cl((t-u+.1)/.1)*(1-P(t,z,.3)),x,y-hop(t,u+.1,1.6,4,36)*.9,mix(.4,1,k),(i%2?2:-2))})}});
  go(ca-.42,.4,960,149,44,60);PART.cover();
  scene('picky',Y_('so')-.4,h0+.2,s=>{
    const a=Y_('so')-.35,z=h0-.35,ty=Y_('picky')+.05,an=Y_('whose')-.15,b=sp(s,'baker',560),th=sp(s,'thief',540),kb=keys(s,['+ $10'],420,180),ok=mid(s,'',tick(OK,110),110,110),no=mid(s,'',cross(RED,110),110,110),q1=says(s,'I’ll pay it back.',500,130,58,-20,84),q2=says(s,'Me too!',300,130,58,20,84);kb.k[0].cap.style.fontSize='88px';
    go(a+.1,.4,960,480,46,40);go(ty-.14,.13,960,632,46,0,x=>x*x);go(ty+.12,.35,960,470,46,0);go(z-.05,.4,960,150,44,0);ev(ty,'key');ev(ty+.25,'done');ev(an+.1,'pop');ev(an+.55,'wrong');
    return t=>{live(b,t,a+.05,z,420,990,{up:hop(t,ty+.2,.45,1,36)});live(th,t,a+.15,z,1500,990,{r:-5*fade(t,an+.5,z),up:hop(t,an+.05,.35,1,24)});think_(q1,t,a+.3,z,460,420);think_(q2,t,an,z,1470,440);
      put(kb,fade(t,a,z),960,800,mix(.94,1,P(t,a,.5)));kb.k[0].press(t,ty);pop(ok,t,ty+.2,z,{x:640,y:520});pop(no,t,an+.5,z,{x:1700,y:545})}});
  /* ── the same when you buy a house ────── */
  SH.debt.parts[1]();
  scene('house',h0-.02,SH.debt.gaps[0][1]+.02,s=>{
    const q=SH.debt,G=[h0,q.gaps[0][1]],bu=H('buy')-.2,ho=sp(s,'house',470),bk=sp(s,'bank',500),me=sp(s,'you',380),kb=keys(s,['+ $300,000'],620,150),in_=H('into')-.4,no=H('nobody')-.3,zz=G[1]-.3,A=['Your neighbour','Granny','You','The baker','The teacher'],F_=['farmer','granny','you','baker','teacher'],V0=[9105,31240,2418,640,5870],X=[212,560,960,1360,1708],cd=A.map((a,i)=>mid(s,i==2?'paper':'','',i==2?424:330,i==2?240:200,`border-radius:30px;${i==2?'':'background:#ffffff1f;color:#fff'}`)),L=cd.map((c,i)=>add('abs',A[i],`left:30px;top:${i==2?28:24}px;font-size:${i==2?44:36}px;font-weight:520;opacity:.7;white-space:nowrap`,c)),VV=cd.map((c,i)=>add('abs','',`left:28px;top:${i==2?104:90}px;font:600 ${i==2?80:58}px Mono;letter-spacing:-.06em;white-space:nowrap`,c)),pp=F_.map((n,i)=>sp(s,n,i==2?330:270)),ok=[0,1,3,4].map(()=>mid(s,'',tick(OK,58),58,58));
    const ty_=H('types')-.1,d1=toPx('debt',G[1],q.dot(G[1]),q.R);go(G[0]+.12,.55,960,150,44,90);go(ty_-.25,.3,960,720,40,0);go(ty_,.12,960,800,40,0,x=>x*x);go(ty_+.15,.3,960,690,40,0);go(in_-.2,.5,960,66,30,40);go(G[1]-.55,.53,d1.x,d1.y,d1.r,120);
    ev(bu+.1,'pop');ev(ty_+.1,'key');for(let i=0;i<9;i++)ev(in_+i*.06,'key');ok.forEach((_,i)=>ev(no+.25+i*.14,'tick'));
    return t=>{const z2=in_-.35,h=P(t,in_-.3,.5,io);live(me,t,G[0]+.15,z2,650,760);live(ho,t,bu,z2,1010,760);live(bk,t,H('bank')-.3,z2,1560,760);put(kb,cl((t-H('bank')+.2)/.15)*(1-P(t,z2,.3)),960,935+50*(1-P(t,H('bank')-.2,.4)));kb.k[0].press(t,ty_+.1);kb.k[0].cap.style.fontSize='84px';
      cd.forEach((c,i)=>{const a=in_-.3+(i==2?0:.1+.05*Math.abs(i-2)),e=P(t,a,.5,back);put(c,cl((t-a)/.15)*(1-P(t,zz,.3))*(i==2?1:1),X[i],i==2?620:640,mix(.9,1,e));live(pp[i],t,a+.05,zz,X[i],i==2?490:530,{up:i==2?hop(t,in_+.5,.45,1,44):0})});
      V0.forEach((v,i)=>{VV[i].textContent='$'+Math.round(i==2?mix(v,v+300000,P(t,in_,.6,io)):v).toLocaleString('en-US')});VV[2].style.color=t>in_&&t<in_+1.1?OK:INK;ok.forEach((e,j)=>{const i=[0,1,3,4][j];pop(e,t,no+.2+j*.14,zz,{x:X[i]+128,y:560})})}});
});
