chapters.push(()=>{
  /* ── your savings are somebody's mortgage ─ */
  const c0=S('chain'), C=(w,n)=>W('chain',w,n), th=C('and',3)-.35, x0=S('vanish');
  {const q=SH.debt,c=q.gaps[1][0],d=toPx('debt',c,q.dot(c),q.R);ground('white',c0,.95,d.x,d.y);ev(c0,'whoosh');go(c0,.01,d.x,d.y,d.r)}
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
  scene('mornings',th-.05,x0-.03,s=>{
    const n=sp(s,'farmer',560),b=C('thirty')-.3,g=C('getting')-.35,K=[...Array(30)].map(()=>clock(s,92,WHITE)),h=tx(s,'30 years of getting up',1250,150,104,WHITE),hill=svg(s,`<path d="M0 900Q480 800 960 872T1920 850V1080H0Z" fill="#f6f3ee"/>`),sx=470,sun=add('abs ball','','width:180px;height:180px;left:-90px;top:-90px',s),by=t=>mix(1010,330,P(t,g,1.7,io));hill.style.zIndex=3;n.style.zIndex=4;let up=g;while(by(up)>775)up+=1/120;
    // the dot is the sun: it comes up behind the hill
    go(th+.3,.7,190,1200,90,0);path(up,g+1.7-up,k=>({x:190,y:by(up+k*(g+1.7-up)),r:90}));ev(g+.2,'done');for(let i=0;i<10;i++)ev(b+i*.07,'tick');
    {const q=SH.debt,c=q.gaps[1][1],d=toPx('debt',c,q.dot(c),q.R);go(x0-.58,.52,d.x,d.y,d.r,60)}return t=>{iris(s,t,th,.95,250,330);s.style.opacity=1-P(t,x0-.42,.34);live(n,t,th+.25,1e9,sx,985,{up:hop(t,g+.25,.5,1,60),sy:mix(.72,1,P(t,g,.5,back))});show(h,t,b);put(sun,t>g&&t<up?1:0,190,by(t));K.forEach((e,i)=>{const a=b+(i%10)*.06+Math.floor(i/10)*.1;put(e,.95*cl((t-a)/.15),860+(i%10)*100,350+Math.floor(i/10)*124,mix(.7,1,P(t,a,.35,back)))})}});
  /* ── the vault again: full of promises ── */
  const Q=(w,n)=>W('promise',w,n), in0=S('interest'), bk_=Q('baker')-.35, yo=Q('you')-.3;
  SH.debt.parts[2]();
  const pr0=S('promise');open('white',pr0,820,560,40,{arc:60});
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
  const I=(w,n)=>W('interest',w,n), ho_=S('houses');
  scene('saving',SH.interest.b-.32,ho_+.95,s=>{
    const q=SH.interest,G=[Math.ceil((q.b-.3)*30)/30,ho_],h1=tx(s,'With a loan',500,80,96,WHITE),h2=tx(s,'Without one',1430,80,96,WHITE),v=svg(s,`<path d="M960 90V1000" stroke="#fff" stroke-width=5 stroke-dasharray="4 20" stroke-linecap=round opacity=.5 />`),b=sp(s,'baker',430),o=sp(s,'oven',400),b2=sp(s,'baker',430),j=jar(s,260,330),C=[...Array(8)].map(()=>coin(s,84,'$1')),ca=sp(s,'calendar',330),cy=add('abs big','','left:-200px;top:0;width:400px;text-align:center;font-size:104px',ca.b),L=[...Array(6)].map(()=>sp(s,'loaf',70,{flat:1})),no=I('now')-.25,sv=I('instead')-.25,zz=1e9,d0=toPx('interest',G[0],q.dot(G[0]),q.R),yr=t=>1+cl(Math.floor((t-sv-.45)/.2),0,7);cy.style.left=ca.w/2-200+'px';cy.style.top='128px';
    go(G[0],.01,d0.x,d0.y,d0.r);go(G[0]+.15,.55,...h1.stop,90);go(sv,.5,...h2.stop,110);ev(no,'pop');for(let i=0;i<6;i++)ev(no+.25+i*.1,'tick');for(let i=0;i<8;i++)ev(sv+.5+i*.2,'tick');
    return t=>{show(h1,t,G[0]+.25,zz);show(h2,t,sv-.05,zz);v.style.opacity=fade(t,G[0]+.4,zz);live(b,t,G[0]+.3,zz,270,930,{up:hop(t,no,.4,1,28)});live(o,t,I('getting')-.3,zz,640,930);L.forEach((e,i)=>live(e,t,no+.2+i*.1,zz,500+(i%3)*150,470-Math.floor(i/3)*88));
      live(b2,t,sv+.05,zz,1130,930);put(j,fade(t,sv+.15,zz),1420,930-165);live(ca,t,sv+.2,zz,1730,930);const n=yr(t);if(cy._n!==n){cy._n=n;cy.innerHTML=`<div style="font-size:46px;font-weight:460;letter-spacing:0;margin-bottom:10px">Year</div>${n}`}
      C.forEach((e,i)=>{const a=sv+.38+i*.2,y=870-Math.floor(i/2)*62,p=P(t,a,.3,x=>x*x);put(e,cl((t-a)/.08)*(1-P(t,zz,.3)),1420+(i%2?44:-44)+(i%3-1)*5,mix(500,y,p),1,(i*37)%30-15)})}});
  /* ── one house, and the price of two ──── */
  const ex=S('extra'), H=(w,n)=>W('houses',w,n);
  let H4;open('sun',ho_,960,420,44,{arc:80});
  scene('houses',ho_-.05,ex-.02,s=>{
    const bo=H('borrow')-.35,six=H('six')-.3,pa=H('you')-.35,gt=H('you',2)-.35,pt=H('and',2)-.3,X1=500,X2=1420,Y=880,a=sp(s,'house',500),b=sp(s,'house',500,{seed:4}),o=sp(s,'houseo',520,{flat:1}),me=sp(s,'you',300),h1=tx(s,'Borrow $300,000',960,62,120),h2=tx(s,'Pay back',0,62,120),h3=tx(s,'You get one house',960,62,120),h4=tx(s,'and pay for two',960,62,120),n=add('abs','','left:0;top:60px;font:600 112px Mono;letter-spacing:-.07em;white-space:nowrap',s),l0=lab(s,'6% a year, for 30 years',960,206,60),l1=tx(s,'The loan',X1,Y+22,64),l2=tx(s,'The interest',X2,Y+22,64),c=page_(s,300,'Year 1',62),T1=H('thousand',2)+.15,yr=t=>cl((t-pa-.3)/(T1-pa-.3));
    n.textContent='$650,000';const nw=wide(n),W0=h2.w+34+nw,x0=960-W0/2;h2.style.left=x0+'px';n.style.left=x0+h2.w+34+'px';const e1=[x0+W0+26,h2.stop[1],h2.stop[2]];
    go(bo,.5,...h1.stop,70);go(pa,.5,...e1,70);go(gt,.5,...h3.stop,70);go(pt,.5,...h4.stop,70);go(ex-.55,.48,959,149,44,10);H4=h4.stop;ev(ho_+.4,'pop');ev(six+.1,'pop');for(let i=0;i<10;i++)ev(pa+.35+i*(T1-pa-.3)/10,'tick');ev(T1,'done');ev(gt+.3,'pop');ev(pt+.35,'pop');
    return t=>{const z=1e9,k=yr(t),y=1+Math.min(29,Math.floor(k*30));show(h1,t,bo,pa-.15);show(l0,t,six,pa-.15);show(h2,t,pa+.12,gt-.2);n.style.opacity=h2.style.opacity;n.style.transform=h2.style.transform;const v='$'+(Math.round(mix(300,650,k)/10)*10)+',000';if(n._v!==v)n.textContent=n._v=v;show(h3,t,gt+.12,pt-.2,{d:.4});show(h4,t,pt+.12,z,{d:.4});
      live(a,t,ho_+.25,z,X1,Y,{up:hop(t,gt+.15,.45,1,34)+hop(t,pt+.2,.45,1,20)});live(me,t,ho_+.35,z,X1+330,Y+20,{up:hop(t,gt+.25,.45,1,26)});show(l1,t,bo+.2,z);show(l2,t,pa+.25,z);
      // the second house is paid for from the ground up, year by year
      at(o,X2,Y+10,{o:fade(t,pa+.1,z)*.9*(1-P(t,T1+.1,.3)),calm:1});at(b,X2,Y,{o:k>0?1:0,calm:1,up:hop(t,pt+.2,.45,1,34)});b.b.style.clipPath=`inset(${100-100*k}% -5% -5% -5%)`;b.sh.style.opacity=k;
      live(c,t,pa,gt+.1,1020,Y);const q='Year<br>'+y;if(c._y!==q)c.t.innerHTML=c._y=q}});
  ground('teal',ex-.62,.56,...H4);ev(ex-.62,'whoosh');
  ground('teal',ex,0,0,0);PART.extra();
});
