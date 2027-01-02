chapters.push(()=>{
  /* ── who types in the number? ─────────── */
  const a0=S('plan'), A=(w,n)=>W('plan',w,n), bk=A('mostly')-.3, pl=A('baker')-.5, k0=S('key');
  open('teal',a0,960,620,30,{arc:60}); label(a0+.3,'Debt',WHITE);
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
  ground('teal',k0,0,0,0);PART.debt();
  // what you'd think: the ten dollars come out of somebody's jar. And then they don't
  scene('loan',k0-.05,mo+.3,s=>{
    const b=sp(s,'baker',540),bq=sp(s,'bank',560),n=sp(s,'banker',470),g=sp(s,'granny',470),j=jar(s,210,266),C=[...Array(5)].map(()=>coin(s,74,'')),ok=mid(s,'',tick(OK,76),76,76),no=mid(s,'',cross(RED,110),110,110),q=SH.debt,th=K('think')-.55,T10=coin(s,118,'$10'),JX=980,JY=820,hx=1290,hy=560,bx=420,by_=560;
    go(k0-.05,.5,820,300,46,100);ev(th+.1,'pop');ev(bt+.1,'whoosh2');ev(hv+.1,'whoosh2');ev(hv+.75,'pop');ev(dn+.1,'wrong');ev(dn+.95,'done');const br=K('borrows')-.25;go(br,.5,520,470,34,90);go(th-.05,.5,1120,180,34,100);
    return t=>{const z=mo,hz=h0-.05,in2=H('that')-.4,o=t<hz?1:0;live(b,t,k0+.05,hz-.3,230,950,{up:hop(t,br+.2,.4,1,26)+hop(t,hv+.7,.4,1,26)+hop(t,q.roll+.5,.4,1,30)});live(bq,t,k0+.05,hz-.3,1690,905);live(n,t,k0+.12,hz-.3,1420,950,{up:hop(t,bt+.7,.35,1,18)+hop(t,q.hit-.12,.3,1,16)});
      live(g,t,th,ty-.1,760,950,{r:-5*(P(t,bt,.3)-P(t,dn+.5,.4))});put(j,fade(t,th+.1,ty-.1),JX,JY);C.forEach((e,i)=>put(e,fade(t,th+.15,ty-.1),JX-32+(i%2)*64,JY+70-Math.floor(i/2)*58,1,i*9));
      // somebody else's coin: out of the jar, to the bank, to the baker; and all the way back again
      const[x1,y1,p1]=fly(t,bt,.75,JX,JY-60,hx,hy,210),[x2,y2,p2]=fly(t,hv,.8,hx,hy,bx,by_,230),[x3,y3,p3]=fly(t,dn+.1,.8,bx,by_,JX,JY-50,260),X=t<hv?[x1,y1]:t<dn+.1?[x2,y2]:[x3,y3];put(T10,cl((t-bt)/.1)*(1-P(t,dn+.82,.14)),X[0],X[1],t<hv?mix(.7,1,p1):t<dn+.1?1:mix(1,.7,p3),6*Math.sin(t*3));
      pop(no,t,dn,dn+.95,{x:bx-190,y:330});pop(ok,t,dn+.95,ty-.15,{x:JX+88,y:JY-118})}});
  /* ── the same when you buy a house ────── */
  scene('house',SH.debt.gap[0]-.02,SH.debt.gap[1]+.02,s=>{
    const q=SH.debt,G=q.gap,bu=H('buy')-.2,ho=sp(s,'house',470),bk=sp(s,'bank',500),me=sp(s,'you',380),kb=keys(s,['+ $300,000'],620,150),in_=H('into')-.4,no=H('nobody')-.3,zz=G[1]-.3,A=['Your neighbour','Granny','You','The baker','The teacher'],F_=['farmer','granny','you','baker','teacher'],V0=[9105,31240,2418,640,5870],X=[212,560,960,1360,1708],cd=A.map((a,i)=>mid(s,i==2?'paper':'','',i==2?424:330,i==2?240:200,`border-radius:30px;${i==2?'':'background:#ffffff1f;color:#fff'}`)),L=cd.map((c,i)=>add('abs',A[i],`left:30px;top:${i==2?28:24}px;font-size:${i==2?44:36}px;font-weight:520;opacity:.7;white-space:nowrap`,c)),VV=cd.map((c,i)=>add('abs','',`left:28px;top:${i==2?104:90}px;font:600 ${i==2?80:58}px Mono;letter-spacing:-.06em;white-space:nowrap`,c)),pp=F_.map((n,i)=>sp(s,n,i==2?330:270)),ok=[0,1,3,4].map(()=>mid(s,'',tick(OK,58),58,58));
    const ty_=H('types')-.1,d0=toPx('debt',G[0],q.dot(G[0]),q.R),d1=toPx('debt',G[1],q.dot(G[1]),q.R);go(G[0],.01,d0.x,d0.y,d0.r);go(G[0]+.12,.55,960,150,44,90);go(ty_-.25,.3,960,690,40,0);go(ty_,.12,960,770,40,0,x=>x*x);go(ty_+.15,.3,960,660,40,0);go(in_-.2,.5,960,66,30,40);go(G[1]-.55,.53,d1.x,d1.y,d1.r,120);
    ev(bu+.1,'pop');ev(ty_+.1,'key');for(let i=0;i<9;i++)ev(in_+i*.06,'key');ok.forEach((_,i)=>ev(no+.25+i*.14,'tick'));
    return t=>{const z2=in_-.35,h=P(t,in_-.3,.5,io);live(me,t,G[0]+.15,z2,650,800);live(ho,t,bu,z2,1010,800);live(bk,t,H('bank')-.3,z2,1560,800);put(kb,cl((t-H('bank')+.2)/.15)*(1-P(t,z2,.3)),960,905+50*(1-P(t,H('bank')-.2,.4)));kb.k[0].press(t,ty_+.1);kb.k[0].cap.style.fontSize='84px';
      cd.forEach((c,i)=>{const a=in_-.3+(i==2?0:.1+.05*Math.abs(i-2)),e=P(t,a,.5,back);put(c,cl((t-a)/.15)*(1-P(t,zz,.3))*(i==2?1:1),X[i],i==2?620:640,mix(.9,1,e));live(pp[i],t,a+.05,zz,X[i],i==2?490:530,{up:i==2?hop(t,in_+.5,.45,1,44):0})});
      V0.forEach((v,i)=>{VV[i].textContent='$'+Math.round(i==2?mix(v,v+300000,P(t,in_,.6,io)):v).toLocaleString('en-US')});VV[2].style.color=t>in_&&t<in_+1.1?OK:INK;ok.forEach((e,j)=>{const i=[0,1,3,4][j];pop(e,t,no+.2+j*.14,zz,{x:X[i]+128,y:560})})}});
  /* ── the vault again: full of promises ── */
  const Q=(w,n)=>W('promise',w,n), in0=S('interest'), bk_=Q('baker')-.35, yo=Q('you')-.3, c0=S('chain');
  open('white',pr0,820,560,40,{arc:60});
  scene('promises',pr0-.05,bk_+.9,s=>{
    const im=add('abs','<img src="frames/vault/0121.jpg" style="width:1920px;display:block">','left:0;top:0;transform-origin:0 0',s),fu=Q('full')-.55,lk=Q('look')-.2,Z=t=>1.06+.84*P(t,lk,1.7,io)+.03*P(t,lk+1.7,4,lin),cx=946,cy=524,cap=mid(s,'paper mid','<div style="font-size:54px;line-height:1.2;font-weight:540">Promises<br>to pay it back</div>',430,190,'border-radius:30px');
    const SL=[[775,365,'the shoemaker','$400',-1.5],[950,365,'the teacher','$9,000',1],[775,537,'the baker','$10',1.5],[955,537,'a neighbour','$200,000',-1],[1136,537,'you','$300,000',1],[775,709,'the barber','$2,500',-1],[957,709,'the farmer','$80,000',1.2],[1136,709,'the builder','$1,200',-1.3],[865,891,'the shop','$45,000',-1],[1050,891,'the state','$900,000',1]].map(([x,y,n,v,r],i)=>{const e=mid(s,'mid',`<div><div style="font-size:23px;font-weight:460;opacity:.72;white-space:nowrap">${n}</div><div class=big style="font-size:${v.length>6?34:44}px;margin-top:10px">${v}</div></div>`,166,124,'border-radius:7px;background:linear-gradient(160deg,#fffdf8,#ebe6db);box-shadow:0 3px 4px #0003,0 9px 16px #0004');return{e,x,y:y-62,r,a:fu+((i*3)%10)*.085}});
    SL.forEach(q=>ev(q.a+.1,'tick'));ev(Q('isnt')+.1,'pop');ev(Q('promises')+.1,'done');go(lk+.2,1.5,1150,322,35,40);
    return t=>{iris(s,t,pr0,.95,820,560);const z=Z(t),k=z/1.9;im.style.transform=`translate(${960-cx*z}px,${540-cy*z}px) scale(${z})`;SL.forEach(q=>{const u=P(t,q.a,.4,back);put(q.e,cl((t-q.a)/.12),960+(q.x-960)*k,540+(q.y-540)*k-46*(1-u),k*mix(.9,1,u),q.r)});const c=P(t,Q('promises')-.3,.45,back);put(cap,cl((t-Q('promises')+.3)/.15),300,880,mix(.9,1,c))}});
  // today you get the thing; tomorrow you pay with what isn't made yet
  open('teal',bk_,1150,322,35,{arc:0});
  scene('today',bk_-.05,in0+.25,s=>{
    const b=sp(s,'baker',330),o=sp(s,'oven',290),me=sp(s,'you',290),ho=sp(s,'house',300),D=[...Array(5)].map(()=>sp(s,'loafw',80,{flat:1})),K_=[...Array(5)].map(()=>clock(s,104,WHITE)),h1=tx(s,'Today',490,60,88,WHITE),h2=tx(s,'Tomorrow',1410,60,88,WHITE),v=svg(s,`<path d="M960 90V1000" stroke="#fff" stroke-width=5 stroke-dasharray="4 20" stroke-linecap=round opacity=.5 /><path d="M120 590H1800" stroke="#fff" stroke-width=3 opacity=.22 />`),[v1,v2]=v.querySelectorAll('path');
    const ov=Q('oven')-.3,br=Q('bread')-.35,hs=Q('house')-.3,wk=Q('work')-.3,Y1=540,Y2=990,DX=i=>1120+i*155;
    go(bk_+.25,.5,...h1.stop,60);go(br-.15,.5,...h2.stop,120);go(yo,.5,...h1.stop,120);go(wk-.15,.5,...h2.stop,120);go(in0-.5,.44,959,149,44,60);ev(ov+.1,'pop');ev(hs+.1,'pop');for(let i=0;i<5;i++){ev(br+i*.09,'tick');ev(wk+i*.09,'tick')}
    const l1=lab(s,'bread he hasn’t baked',1430,496,50,WHITE),l2=lab(s,'work you haven’t done',1430,944,50,WHITE);
    return t=>{iris(s,t,bk_,.95,1150,322);const z=in0-.35;live(b,t,bk_+.25,z,300,Y1,{up:hop(t,ov+.2,.4,1,26)});live(o,t,ov,z,660,Y1);live(me,t,yo+.05,z,300,Y2,{up:hop(t,hs+.2,.4,1,26)});live(ho,t,hs,z,660,Y2);show(h1,t,bk_+.2,z);show(h2,t,br-.25,z);v1.style.opacity=.5*fade(t,bk_+.3,z);v2.style.opacity=.22*fade(t,yo,z);
      D.forEach((e,i)=>at(e,DX(i),Y1-80,{o:.95*P(t,br+i*.09,.22)*(1-P(t,z,.3)),s:mix(.8,1,P(t,br+i*.09,.35,back)),calm:1}));K_.forEach((e,i)=>put(e,.95*P(t,wk+i*.09,.22)*(1-P(t,z,.3)),DX(i),Y2-120,mix(.8,1,P(t,wk+i*.09,.35,back))));
      show(l1,t,Q('hasnt')-.25,z);show(l2,t,Q('havent')-.25,z);l1.style.opacity*=.8;l2.style.opacity*=.8}});
  /* ── the price of a promise ───────────── */
  ground('teal',in0,0,0,0);label(in0+.3,'Interest',WHITE);PART.interest();
  const I=(w,n)=>W('interest',w,n), ex=S('extra');
  scene('saving',SH.interest.gap[0]-.02,SH.interest.gap[1]+.02,s=>{
    const q=SH.interest,G=q.gap,h1=tx(s,'With a loan',500,80,96,WHITE),h2=tx(s,'Without one',1430,80,96,WHITE),v=svg(s,`<path d="M960 90V1000" stroke="#fff" stroke-width=5 stroke-dasharray="4 20" stroke-linecap=round opacity=.5 />`),b=sp(s,'baker',430),o=sp(s,'oven',400),b2=sp(s,'baker',430),j=jar(s,260,330),C=[...Array(8)].map(()=>coin(s,84,'$1')),ca=sp(s,'calendar',330),cy=add('abs big','','left:-200px;top:0;width:400px;text-align:center;font-size:104px',ca.b),L=[...Array(6)].map(()=>sp(s,'loaf',70,{flat:1})),no=I('now')-.25,sv=I('instead')-.25,zz=G[1]-.3,d0=toPx('interest',G[0],q.dot(G[0]),q.R),d1=toPx('interest',G[1],q.dot(G[1]),q.R),yr=t=>1+cl(Math.floor((t-sv-.45)/.2),0,7);cy.style.left=ca.w/2-200+'px';cy.style.top='128px';
    go(G[0],.01,d0.x,d0.y,d0.r);go(G[0]+.15,.55,...h1.stop,90);go(sv,.5,...h2.stop,110);go(G[1]-.55,.53,d1.x,d1.y,d1.r,60);ev(no,'pop');for(let i=0;i<6;i++)ev(no+.25+i*.1,'tick');for(let i=0;i<8;i++)ev(sv+.5+i*.2,'tick');
    return t=>{show(h1,t,G[0]+.25,zz);show(h2,t,sv-.05,zz);v.style.opacity=fade(t,G[0]+.4,zz);live(b,t,G[0]+.3,zz,270,930,{up:hop(t,no,.4,1,28)});live(o,t,I('getting')-.3,zz,640,930);L.forEach((e,i)=>live(e,t,no+.2+i*.1,zz,500+(i%3)*150,470-Math.floor(i/3)*88));
      live(b2,t,sv+.05,zz,1130,930);put(j,fade(t,sv+.15,zz),1420,930-165);live(ca,t,sv+.2,zz,1730,930);const n=yr(t);if(cy._n!==n){cy._n=n;cy.innerHTML=`<div style="font-size:46px;font-weight:460;letter-spacing:0;margin-bottom:10px">Year</div>${n}`}
      C.forEach((e,i)=>{const a=sv+.38+i*.2,y=870-Math.floor(i/2)*62,p=P(t,a,.3,x=>x*x);put(e,cl((t-a)/.08)*(1-P(t,zz,.3)),1420+(i%2?44:-44)+(i%3-1)*5,mix(500,y,p),1,(i*37)%30-15)})}});
  // … so the bank looks at who is asking
  scene('picky',I('so')-.4,ex+.2,s=>{
    const a=I('so')-.35,z=ex-.35,ty=I('type')-.05,an=I('anybody')-.35,b=sp(s,'baker',560),th=sp(s,'thief',540),kb=keys(s,['+ $10'],420,180),ok=mid(s,'',tick(OK,110),110,110),no=mid(s,'',cross(RED,110),110,110);kb.k[0].cap.style.fontSize='88px';
    go(a+.1,.5,960,480,46,40);go(ty-.02,.12,960,632,46,0,x=>x*x);go(ty+.14,.35,960,470,46,0);go(z-.1,.4,960,150,44,0);ev(ty+.1,'key');ev(ty+.3,'done');ev(an+.1,'wrong');
    return t=>{live(b,t,a+.05,z,420,960,{up:hop(t,ty+.25,.45,1,40)});live(th,t,a+.15,z,1500,960,{r:-5*fade(t,an,z)});put(kb,fade(t,a,z),960,780,mix(.94,1,P(t,a,.5)));kb.k[0].press(t,ty+.1);pop(ok,t,ty+.2,z,{x:640,y:470});pop(no,t,an,z,{x:1690,y:500})}});
  ground('teal',ex,0,0,0);PART.extra();
});
