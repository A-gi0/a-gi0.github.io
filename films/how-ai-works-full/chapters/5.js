chapters.push(()=>{
  /* ── the tools: what it cannot reach, and the page that lets it in ── */
  const t0=S('tools'), p0=S('plugins'), r0=S('receipts'), o0=S('others'), T_=(w,n)=>W('tools',w,n), PL=(w,n)=>W('plugins',w,n);
  const typed=(e,x,a,t,v=24)=>{e.textContent=x.slice(0,Math.max(0,Math.floor((t-a)*v)))}, keys=(x,a,v=24)=>{for(let i=0;i<x.length;i+=2)ev(a+i/v,'key')};
  const on0=T_('without')-.05, cn=T_('cant')-.1, dn=PL('done'), sg=PL('sign'), rx=r0-.62;
  open('white',t0-.35,942,762,66,{arc:0});
  // the programs that just came to it get their name
  scene('toolstitle',t0-.3,on0+.3,s=>{const[,w]=word(s,'The tools',{size:330,y:300,t:T_('tools')+.05,b:on0-.5,arc:-100}),q=['Mail','Calendar','Photos','Music','Shop','Numbers'].map(n=>{const e=add('abs paper',n,'left:0;top:862px;height:112px;line-height:106px;border-radius:56px;padding:0 50px;font-size:54px;font-weight:540;white-space:nowrap',s);return{e,w:wide(e)}}),W_=q.reduce((a,r)=>a+r.w,0)+26*(q.length-1);let x=(1920-W_)/2;
    q.forEach((r,i)=>{r.e.style.left=x+'px';x+=r.w+26;r.a=T_('programs')-.12+i*.07;ev(r.a,'tick')});return t=>{w(t);q.forEach(r=>pop(r.e,t,r.a,on0-.5))}});
  enter('white','barrier',on0,[943,868,67],[1024,704,54],rx,{zoom:0,map:track([[on0,0],[sg-.05,38],[sg+.75,76],[rx-.46,120]]),filter:'brightness(1.03)'});
  scene('tools',on0+.1,r0+.1,s=>{
    const wr=T_('write')-.1,ml=T_('mail')-.08,ca=T_('calendar')-.08,pg=PL('page')-.15,nm=PL('plugins')-.1,co=PL('connectors')-.1,ea=PL('each')-.1,pk=PL('pick')-.05,o=rx-.02;
    // it can write almost anything
    const b=add('abs bub ik','','left:1052px;top:818px;height:100px;line-height:94px;border-radius:50px;padding:0 42px;font-size:47px;transform-origin:0 50%',s),X='A poem. A contract. A love letter …';keys(X,wr+.15);ev(wr,'pop');
    // but not open these two
    const lb=[['Mail',800,268,ml],['Calendar',1148,420,ca]].map(([n,x,y,a])=>{const e=add('abs big',n,`left:0;top:${y}px;font-size:62px`,s);e.style.left=x-wide(e)/2+'px';ev(a+.05,'wrong');return[e,a]});
    const sn=[`<svg width=150 height=150 viewBox="0 0 150 150"><circle cx=75 cy=75 r=72 fill="${INK}"/><rect x=30 y=62 width=90 height=26 rx=6 fill="#fff"/></svg>`,tick('#2f9e6b',150)].map(h=>add('abs',h,'left:193px;top:420px;width:150px;height:150px',s));ev(cn+.05,'pop');
    // the page in the app
    const PX=1330,p=add('abs paper card','<div class="abs big" style="left:44px;top:40px;font-size:82px">Plugins</div><div class=abs style="left:48px;top:140px;font-size:44px;font-weight:440;opacity:.62">Connectors</div>',`left:${PX}px;top:120px;width:500px;height:850px;background:#fff`,s),sub=p.children[1];
    const rw=['Gmail','Calendar','Canva','Booking.com','Higgsfield'].map((n,i)=>{const e=add('abs','',`left:28px;top:${218+i*120}px;width:444px;height:104px;border-radius:26px;background:#17191c0a`,p);add('abs',n,'left:28px;top:25px;font-size:44px;font-weight:520;white-space:nowrap',e);const g=add('abs','','right:22px;top:24px;width:104px;height:56px;border-radius:28px;background:#17191c26',e),k=add('abs','','left:6px;top:6px;width:44px;height:44px;border-radius:50%;background:#fff;box-shadow:0 2px 6px #0004',g);ev(ea+i*.07,'tick');return{e,g,k}});
    const si=add('abs mid','Sign in',`right:16px;top:14px;width:176px;height:76px;border-radius:38px;background:${INK};color:#fff;font-size:40px;font-weight:540`,rw[0].e);
    // somebody has to press: a hand-drawn pointer, because the ball is at the barrier
    const pt=add('abs',`<svg width=64 height=84 viewBox="0 0 64 84"><path d="M6 4l50 48H33l14 26-13 6-13-27L6 73Z" fill="#17191c" stroke="#fff" stroke-width=5 stroke-linejoin=round /></svg>`,'left:0;top:0;filter:drop-shadow(0 6px 8px #0004);z-index:9',s),KP=[[pk-.55,1600,1040],[pk-.05,1420,412],[pk+.45,1700,412]];ev(pk+.05,'tick');ev(sg+.08,'tick');ev(dn,'done');ev(pg,'whoosh2');ev(sg+.15,'whoosh2');
    return t=>{pop(b,t,wr-.05,cn-.05);typed(b,X,wr+.15,t);lb.forEach(([e,a])=>show(e,t,a-.05,o,{dy:16}));const g=P(t,dn-.02,.3,back);sn[0].style.opacity=cl((t-cn)/.12)*(1-P(t,dn-.02,.12));sn[0].style.transform=`scale(${mix(.6,1,P(t,cn,.4,back))})`;sn[1].style.opacity=cl((t-dn+.02)/.1)*(1-P(t,o,.25));sn[1].style.transform=`scale(${mix(.7,1,g)})`;
      const i=P(t,pg-.1,.6),z=P(t,o,.3,io);put(p,cl((t-pg+.1)/.2)*(1-z),260*(1-i)+60*z);show(sub,t,co,1e9,{dy:14});sub.style.opacity*=.62;const hl=P(t,pk+.03,.15),ok=P(t,dn-.02,.25,io);
      rw.forEach((r,i)=>{r.e.style.opacity=P(t,pg+.25+i*.06,.3)*mix(1,.4,i?hl:0);const pu=Math.exp(-(((t-ea-.05-i*.07)/.1)**2));r.e.style.transform=`scale(${1+.035*pu})`;if(!i){r.e.style.background=`rgba(233,189,89,${.04+.5*hl})`;r.g.style.background=ok>.5?'#2f9e6b':'#17191c26';r.k.style.transform=`translateX(${48*ok}px)`;r.g.style.opacity=1-P(t,pk+.1,.1)+P(t,dn-.06,.1)}});pop(si,t,pk+.12,dn-.06,{s:.8});si.style.background=t>sg+.08?'#2f9e6b':INK;
      const a=P(t,KP[0][0],.5,io),c=P(t,sg-.3,.3,io),pr=.16*(Math.exp(-(((t-pk-.05)/.06)**2))+Math.exp(-(((t-sg-.08)/.06)**2)));put(pt,cl((t-KP[0][0])/.15)*(1-P(t,dn+.1,.25)),mix(mix(KP[0][1],KP[1][1],a),KP[2][1],c),mix(KP[0][2],KP[1][2],a),1-pr)}});
  /* ── so now, Nora just asks ───────────── */
  const RC=(w,n)=>W('receipts',w,n);
  open('sun',r0-.35,1024,704,54,{arc:0});
  scene('receipts',r0-.3,o0+.3,s=>{s.style.isolation='isolate';
    const no=RC('nora'),fi=RC('find')-.05,rc=RC('receipt'),ml=RC('mail'),ad=RC('add')-.1,hu=RC('hundred'),so=RC('sorted')-.05,nt=RC('note')-.15,bo=RC('bought'),pr=RC('printer'),tw=RC('twice'),o=o0-.5,x1=so-.25;
    // she asks, in one sentence
    const av=add('abs','<div style="position:absolute;inset:8px;border-radius:50%;overflow:hidden"><img src="frames/shop/0097.jpg" style="position:absolute;width:1536px;left:-1040px;top:-408px"></div>','left:180px;top:150px;width:196px;height:196px;border-radius:50%;background:#fff;box-shadow:0 12px 30px #0003',s),nn=add('abs big','Nora','left:180px;width:196px;text-align:center;top:362px;font-size:56px',s);
    const txt='Find every receipt in my mail, and add them up.'.split(' '),ws=sc('receipts').words,k0=ws.findIndex(x=>x[0]=='find'),rq=add('abs me',txt.map(x=>`<span>${x}</span>`).join(' '),'left:430px;top:176px;width:max-content;height:132px;line-height:126px;border-radius:66px;padding:0 60px;font-size:60px;font-weight:420;white-space:nowrap;transform-origin:0 50%',s),sp=[...rq.children],at=txt.map((_,i)=>ws[k0+i][1]);at.forEach((a,i)=>{if(i%2==0)ev(a,'key')});const RW=wide(rq);
    ev(no,'pop');ev(fi-.1,'pop');go(no-.3,.45,362,178,26,110);go(fi-.35,.45,430+RW-22,196,28,120);
    // the mail, and the receipts in it
    const MX=180,MY=470,mw=add('abs paper card','<div class="abs big" style="left:40px;top:30px;font-size:62px">Mail</div>',`left:${MX}px;top:${MY}px;width:680px;height:500px;z-index:2;overflow:hidden`,s),RL=[['Flour & Co','$182',1],['Mum','Sunday dinner?',0],['City Ovens','$240',1],['PrintShop','$199',1],['Cake Weekly','10 cake trends',0],['PrintShop','$199',1]].map(([n,x,r],i)=>{const e=add('abs',`<b style="font-weight:560">${n}</b><span style="position:absolute;right:20px;top:0;opacity:.66">${r?'Receipt, '+x:x}</span>`,`left:24px;right:24px;top:${112+i*62}px;height:56px;line-height:54px;padding:0 20px;font-size:38px;border-radius:16px;white-space:nowrap`,mw);if(r)ev(rc-.05+i*.09,'tick');return{e,r,i}});
    ev(fi+.15,'pop');path(rc-.1,.75,k=>({x:MX+660,y:MY+130+io(k)*330,r:22}));go(rc-.5,.4,MX+660,MY+130,22,60);
    const ct=add('abs big','','left:940px;top:470px;font-size:190px;z-index:4',s),cl_=add('abs','receipts','left:948px;top:660px;font-size:64px;font-weight:460;z-index:4',s),sm=add('abs big','','left:940px;top:770px;font-size:130px;z-index:4',s);ev(ad,'pop');ev(hu,'done');go(ml+.05,.5,1610,520,30,140);
    const n=84,cat=['Flour','Rent','Repairs','Boxes','Printers'],cx=[0,1,2,3,4].map(i=>250+i*355),tt=['$18,240','$24,000','$3,175','$2,310','$398'];
    const rs=Array.from({length:n},(_,i)=>{const c=i<2?4:[0,0,0,0,1,2,2,3][i%8],h=150+rnd(i)*50|0,e=add('abs paper',Array.from({length:4+i%3},(_,k)=>`<div class=abs style="left:14px;top:${18+k*21}px;width:${34+rnd(i*7+k)*44}px;height:7px;border-radius:4px;background:#17191c${k?'30':'70'}"></div>`).join('')+`<div class=abs style="right:14px;bottom:16px;width:36px;height:9px;border-radius:4px;background:#17191c90"></div>`,`left:-56px;top:-80px;width:112px;height:${h}px;border-radius:8px;box-shadow:0 8px 20px #0003`,s);return{e,c,x:1610+(rnd(i+.3)-.5)*290,y:800+(rnd(i+.7)-.5)*260,r:(rnd(i+.1)-.5)*90,k:0}});
    const cc=[0,0,0,0,0];rs.forEach(q=>q.k=cc[q.c]++);
    const hd=cat.map((c,i)=>add('abs big',c,`left:${cx[i]-170}px;width:340px;text-align:center;top:150px;font-size:66px`,s)),tl=tt.map((v,i)=>{ev(so+.3+i*.08,'tick');return add('abs mid',v,`left:${cx[i]-150}px;width:300px;height:84px;border-radius:42px;background:#17191c;color:#fff;top:800px;font-size:50px;font-weight:560`,s)});
    ev(ml-.1,'whoosh2');ev(so-.1,'whoosh');go(so-.1,.5,cx[4]+186,820,26,110);
    // and a note: the same printer, two times
    const np=add('abs paper','<div class="abs" style="left:0;top:0;bottom:0;width:28px;border-radius:12px 0 0 12px;background:#e4311f"></div><div class=abs style="left:70px;top:40px;font-size:60px;font-weight:520;line-height:1.24;white-space:nowrap">P.S. You bought the same<br>printer twice.</div>','left:330px;top:400px;width:830px;height:230px;border-radius:12px 30px 30px 12px;transform-origin:0 50%;z-index:6',s),pc=[0,1].map(i=>{const e=add('abs paper',`<div class="abs big" style="left:28px;top:30px;font-size:44px">PrintShop</div><div class=abs style="left:28px;top:96px;font-size:36px;font-weight:440">1 printer</div><div class=abs style="left:28px;right:28px;top:156px;border-top:4px dashed #17191c40"></div><div class="abs big" style="right:28px;top:184px;font-size:56px">$199</div>`,`left:0;top:0;width:290px;height:280px;border-radius:10px;z-index:${7-i}`,s);ev(i?tw-.05:pr-.05,i?'wrong':'tick');return e});
    ev(nt,'pop');go(nt-.25,.5,1160-16,412,28,150);
    return t=>{const z=P(t,o,.35,io),oo=P(t,x1,.35,io);pop(av,t,no-.1,x1);show(nn,t,no+.05,x1);{const k=P(t,fi-.2,.45,back);put(rq,cl((t-fi+.2)/.15)*(1-oo),0,-16*oo,mix(.85,1,k))}sp.forEach((e,j)=>e.style.opacity=P(t,at[j]-.08,.14));
      pop(mw,t,fi+.1,x1,{s:.94});RL.forEach(({e,r,i})=>{const k=r?P(t,rc-.05+i*.09,.2):0,d=r?0:P(t,rc+.3,.3);e.style.background=`rgba(233,189,89,${.6*k})`;e.style.opacity=1-.55*d});
      const c=P(t,ml-.05,hu-ml+.1,x=>x*(2-x));ct.textContent=Math.round(400*c);show(ct,t,ml-.15,x1);show(cl_,t,ml-.05,x1);sm.textContent='$'+Math.round(48123*P(t,ad,hu-ad+.3,x=>x*(2-x))).toLocaleString('en-US');show(sm,t,ad-.1,x1);
      rs.forEach((q,i)=>{const a=ml-.1+i/n*(hu-ml-.3),f=P(t,a,.6),g=P(t,so-.25+(i%21)*.028,.6,io),dk=i<2?0:P(t,nt-.1,.4)*.7;const sx=MX+560,sy=MY+140+(i%6)*62,tx=cx[q.c]+(q.k%2?9:-9),ty=340+Math.min(q.k*11,330);let x=mix(mix(sx,q.x,f),tx,g),y=mix(mix(sy,q.y,f)-210*Math.sin(Math.PI*f)*(1-g),ty,g),r=mix(q.r*f,(rnd(i)-.5)*7,g);
        put(q.e,cl((t-a)/.1)*1*(1-z)*(i<2?1-P(t,pr-.2,.2):1),x,y-20*z,mix(mix(.4,.8,f),1,g),r);q.e.style.filter=dk?`brightness(${1-.35*dk}) opacity(${1-.5*dk})`:'none'});
      hd.forEach((e,i)=>{show(e,t,so-.1+i*.06,o);e.style.opacity*=1-.7*(i<4?P(t,nt-.1,.4):0)});tl.forEach((e,i)=>{pop(e,t,so+.25+i*.08,o);e.style.opacity*=1-.7*(i<4?P(t,nt-.1,.4):0)});
      pop(np,t,nt-.1,o,{r:-2});pc.forEach((e,i)=>{const a=(i?tw:pr)-.15,k=P(t,a,.45,back);put(e,cl((t-a)/.12)*(1-z),mix(cx[4]-145,i?1510:1230,k),mix(330,i?470:410,k)-16*z,mix(.5,1,k),i?6:-5)})}});
  /* ── tools that are AIs themselves ────── */
  const Z=(w,n)=>W('others',w,n), g0=S('higgs'), cg=Z('chatgpt'), seat=[1035,697,42], hw=cg-.42, oI=g0-.62;
  go(o0-.85,.5,...seat,150);ground('ink',o0-.35,.95,seat[0],seat[1],{name:'tie',t:o0-.35,out:hw+.3,max:110,map:track([[o0-.35,0],[Z('nano')-.3,12],[Z('banana')+1,80],[hw+.2,104]])});ev(o0-.35,'whoosh');ev(Z('nano')+.1,'whoosh2');ev(Z('banana')+.75,'pop');
  scene('others',o0-.2,hw+.3,s=>{
    const h=add('abs big','Other AIs','left:120px;top:350px;font-size:170px;color:#fff',s),nb=add('abs lab','Nano Banana, from Google','left:130px;top:560px;font-size:48px;color:#fff',s);ev(Z('other')-.05,'pop');
    return t=>{show(h,t,Z('other')-.12,hw-.05);show(nb,t,Z('nano')-.1,hw-.05);nb.style.opacity*=.8}});
  /* ── next door ────────────────────────── */
  const wk=Z('walks')-.15, dr=Z('model')+.42;
  enter('ink','house',hw,[751,813,43],[1198,814,44],oI,{dur:.5,arc:150,zoom:0,map:track([[wk,0],[dr,78],[dr+.1,80]])});
  scene('house',hw+.1,g0,s=>{
    const cv=add('abs','<img src="frames/bakery/0003.jpg" style="width:100%;height:100%;object-fit:cover;display:block">','left:0;top:0;width:720px;height:500px;overflow:hidden',s);quad(cv,720,500,[[1115,560],[1361,565],[1352,741],[1103,729]]);cv.style.filter='brightness(.92) saturate(.92)';
    const as=Z('ask'),b=add('abs bub paper','Paint me a wedding cake','left:0;top:100px;height:110px;line-height:106px;font-size:54px;border-radius:55px;transform-origin:35% 100%',s);b.style.left=690-wide(b)/2+'px';ev(as+.05,'pop');ev(dr+.15,'done');[0,1,2,3].forEach(i=>ev(wk+.3+i*.42,'tick'));
    const L=[['ChatGPT',640,930,cg,1],['ChatGPT Images',1222,930,Z('own')+.1,1]].map(([n,x,y,a,k])=>{const e=add('abs big',n,`left:0;top:${y}px;font-size:58px;color:#fff`,s);e.style.left=x-wide(e)/2+'px';ev(a,'tick');return[e,a,k]});
    return t=>{const k=P(t,dr+.05,.6,lin);cv.style.opacity=k*(1-P(t,oI-.26,.22,io));pop(b,t,as-.08,oI-.1);L.forEach(([e,a])=>show(e,t,a-.1,oI-.1,{dy:18}))}});
  /* ── dozens of them, behind one connection ── */
  const G=(w,n)=>W('higgs',w,n), y0=S('yours'), e0=S('settings');
  open('teal',g0-.35,1198,814,44,{arc:0});
  const PX=650,PY=120,PWD=1160,PHT=840;
  scene('higgs',g0-.3,y0+.2,s=>{
    const hi=G('higgsfield')-.1,dz=G('dozens')-.1,pl=G('place'),pi=G('pictures')-.05,fl=G('film')-.1,mu=G('music')-.1,vo=G('voices')-.1,cn=G('connection')-.25,ai=G('ai')-.3,al=G('all'),o=y0-.5;
    const p=add('abs paper card','<div class="abs big" style="left:48px;top:40px;font-size:96px">Higgsfield</div>',`left:${PX}px;top:${PY}px;width:${PWD}px;height:${PHT}px;background:#fff`,s);
    // four kinds, eight models each
    const KD=[['Pictures',pi],['Film',fl],['Music',mu],['Voices',vo]],CW=254,TW_=121,TH=128,Y0=262,tl=[];
    const hd=KD.map(([n,a],c)=>add('abs',n,`left:${48+c*272}px;top:182px;font-size:50px;font-weight:560`,p));
    const IM=['food/0001','bakery/0002','food/0006','bakery/0004','food/0003','bakery/0001','food/0005','bakery/0006'],RL=[['helix',0],['laptop',0],['dance',0],['phage',20],['finale',0],['gull',0],['coast',0],['towers',0]];
    for(let c=0;c<4;c++)for(let i=0;i<8;i++){const x=48+c*272+(i%2)*(TW_+10),y=Y0+(i>>1)*(TH+12),e=add('abs','',`left:${x}px;top:${y}px;width:${TW_}px;height:${TH}px;border-radius:18px;overflow:hidden;background:${['#e7e2d8','#e7e2d8',INK,SUN][c]}`,p),a=KD[c][1];let ca;
      if(c==0)e.innerHTML=`<img src="frames/${IM[i]}.jpg" style="width:100%;height:100%;object-fit:cover;display:block">`;
      if(c==1){e.innerHTML='<img style="height:100%;width:228px;margin-left:-54px;display:block">';const[n,f]=RL[i];reel(e.firstChild,n,t=>t>dz-.2&&t<y0?cl(Math.floor(f+Math.max(0,t-fl)*24+.01),0,117):-1)}
      if(c>1){ca=document.createElement('canvas');ca.width=TW_;ca.height=TH;e.append(ca)}
      tl.push({e,c,i,ca,g:ca&&ca.getContext('2d'),d:dz+(i*4+c)*.022,a});if((i*4+c)%4==0)ev(dz+(i*4+c)*.022+.1,'tick')}
    KD.forEach(([,a])=>ev(a,'pop'));
    // one line in
    const me=add('abs paper card mid','<div><div class=big style="font-size:84px">Claude</div><div style="font-size:42px;font-weight:440;opacity:.62;margin-top:12px">or any other AI</div></div>',`left:100px;top:400px;width:400px;height:280px`,s),ln=add('abs',`<svg width=1920 height=1080><path d="M500 540H${PX}" fill=none stroke="#fff" stroke-width=14 stroke-linecap=round pathLength=1 stroke-dasharray="1 1"/></svg>`,'left:0;top:0',s),lp=ln.querySelector('path');s.prepend(ln);
    ev(hi,'pop');ev(cn+.1,'pop');ev(ai+.35,'done');go(hi-.25,.5,PX+PWD-44,PY+20,32,130);go(cn-.2,.5,470,416,32,160);go(ai-.25,.3,500,540,24,20);go(ai+.08,.42,PX,540,24,0);for(let i=0;i<8;i++)ev(al-.3+i*.07,'tick');
    return t=>{const z=P(t,o,.35,io);{const i=P(t,hi-.1,.5,back);put(p,cl((t-hi+.1)/.15)*(1-z),0,-16*z,mix(.93,1,i))}hd.forEach((e,c)=>{show(e,t,KD[c][1]-.1,1e9,{dy:14})});pop(me,t,cn-.05,o);const u=P(t,ai+.08,.42,io);lp.style.strokeDashoffset=1-u;lp.style.opacity=u?1-z:0;
      const qu=(t>dz+.9);tl.forEach(({e,c,i,g,d,a})=>{const k=P(t,d,.4,back),on=P(t,a,.3),all=Math.exp(-(((t-al+.25-(c*2+(i>>1))*.055)/.12)**2));put(e,cl((t-d)/.1)*mix(.42,1,on),0,0,mix(.5,1,k)*(1+.09*all+.06*Math.exp(-(((t-a-.08-i*.02)/.1)**2))));
        if(g){g.clearRect(0,0,TW_,TH);const A=on;g.lineCap='round';if(c==2){g.fillStyle='#fff';const n=5;for(let j=0;j<n;j++){const h=12+70*A*(.5+.5*Math.sin(t*(5+rnd(i*7+j)*4)+rnd(i+j*3)*6))*(.55+.45*rnd(i*3+j));g.fillStyle=j==i%5?'#ff6b57':'#fff';g.beginPath();g.roundRect(17+j*19,TH-22-h,11,h,5);g.fill()}}else{g.strokeStyle=INK;g.lineWidth=7;const n=7;for(let j=0;j<n;j++){const h=5+42*A*Math.abs(Math.sin(t*(3+rnd(i)*2)+j*.9+i))*(1-Math.abs(j-3)/4.6);g.beginPath();g.moveTo(16+j*15,TH/2-h);g.lineTo(16+j*15,TH/2+h);g.stroke()}}}})}});
  /* ── and if it isn't there, it gets built ── */
  const Y=(w,n)=>W('yours',w,n);
  scene('yours',y0-.3,e0+.1,s=>{
    const pr=Y('program')-.1,li=Y('list')-.12,as=Y('ask')-.1,bd=Y('build')-.05,o=e0-.52,LY=640;
    const me=add('abs paper card mid','<div><div class=big style="font-size:84px">Claude</div><div style="font-size:42px;font-weight:440;opacity:.62;margin-top:12px">your agent</div></div>',`left:110px;top:440px;width:420px;height:300px`,s);
    // the oldest till in town
    const KY=(x,y,c)=>`<circle cx=${x} cy=${y} r=17 fill="${c}"/><circle cx=${x} cy=${y-3} r=17 fill="${c}" style="filter:brightness(1.15)"/>`;
    const tl=add('abs',`<svg width=520 height=560 viewBox="0 0 520 560" style="overflow:visible;filter:drop-shadow(0 30px 40px #0006)"><g id=tk><rect x=150 y=8 width=220 height=92 rx=18 fill="#17191c"/><text x=260 y=72 text-anchor=middle font-family=Mono font-weight=600 font-size=52 fill="#ffd97a">$0.00</text><rect x=240 y=96 width=40 height=40 fill="#c9952b"/></g><path d="M90 132h340a26 26 0 0 1 26 22l34 220H30L64 154a26 26 0 0 1 26-22Z" fill="#fff"/><path d="M90 132h340a26 26 0 0 1 26 22l4 26H60l4-26a26 26 0 0 1 26-22Z" fill="#e9e5db"/>${[0,1,2].map(r=>[0,1,2,3,4].map(c=>KY(150+c*56-r*4*(2-c)/2,222+r*52,c==4?SUN:r==1?'#2f6b6d':'#17191c')).join('')).join('')}<rect x=14 y=374 width=492 height=150 rx=18 fill="#e9e5db"/><g id=dw><rect x=36 y=394 width=448 height=110 rx=12 fill="#fff" stroke="#17191c22" stroke-width=4 /><rect x=214 y=440 width=92 height=18 rx=9 fill="#17191c"/></g></svg><div class=big style="position:absolute;left:0;width:520px;text-align:center;top:574px;font-size:58px;color:#fff">my old till</div>`,`left:1290px;top:220px;width:520px;height:560px;transform-origin:50% 90%`,s),dw=tl.querySelector('#dw'),dt=tl.querySelector('text');
    // the page of connectors has never heard of it
    const ls=add('abs paper card',`<div class=abs style="left:30px;top:30px;right:30px;height:100px;border-radius:50px;box-shadow:inset 0 0 0 4px #17191c2e"></div><svg class=abs style="left:58px;top:56px" width=50 height=50 viewBox="0 0 50 50"><circle cx=21 cy=21 r=15 fill=none stroke="${INK}" stroke-width=6 /><path d="M33 33l12 12" stroke="${INK}" stroke-width=7 stroke-linecap=round /></svg><div class=abs style="left:126px;top:50px;font-size:50px;font-weight:480;white-space:nowrap"></div><div class="abs mid" style="left:0;right:0;top:160px;font-size:50px;font-weight:440">No results</div>`,`left:610px;top:180px;width:600px;height:260px`,s),q=ls.children[2],nr=ls.children[3];
    const b=add('abs bub paper','Can you connect it?','left:120px;top:800px;height:116px;line-height:110px;border-radius:58px;padding:0 50px;font-size:58px;transform-origin:20% 0',s);
    // piece by piece, a bridge
    const N_=14,X0=544,X1=1300,pw=(X1-X0)/N_,pc=Array.from({length:N_},(_,i)=>{const a=bd+.1+i*.125;ev(a+.18,'tick');return{e:add('abs','',`left:${X0+i*pw+3}px;top:${LY}px;width:${pw-6}px;height:34px;border-radius:8px;background:${i%2?'#f2cd72':SUN};box-shadow:0 12px 20px #0005;z-index:-1`,s),a}}),dh=add('abs',`<svg width=1920 height=1080><path d="M${X0} ${LY+17}H${X1}" stroke="#fff8" stroke-width=7 stroke-dasharray="4 26" stroke-linecap=round /></svg>`,'left:0;top:0;z-index:-2',s),bE=bd+.1+N_*.125+.1;s.style.isolation='isolate';
    keys('my old till',pr+.35,20);ev(pr-.1,'pop');ev(pr+.1,'pop');ev(li+.1,'wrong');ev(as+.05,'pop');ev(bE+.05,'done');
    go(pr-.35,.5,1180,196,30,150);go(as-.2,.5,500,456,32,160);go(bd-.28,.36,X0+10,LY-26,26,40);path(bd+.1,bE-bd-.1,k=>({x:mix(X0+10,X1+4,k),y:LY-26-9*Math.abs(Math.sin(k*N_*Math.PI)),r:26}));
    return t=>{pop(tl,t,pr-.15,o,{s:.9});pop(ls,t,pr,as-.05,{s:.93});typed(q,'my old till',pr+.35,t,20);show(nr,t,li,1e9,{dy:10});nr.style.opacity*=.65;pop(me,t,as-.15,o);pop(b,t,as-.02,o);dh.style.opacity=P(t,as+.3,.3)*(1-P(t,bE-.2,.3))*.8;
      pc.forEach(({e,a})=>{const k=P(t,a,.3);put(e,cl((t-a)/.1)*(1-P(t,o,.3,io)),0,-130*(1-k),1,(1-k)*14)});const c=P(t,bE,.35,back),j=t>bE?Math.exp(-(t-bE)*6)*Math.sin((t-bE)*34)*7:0;dw.style.transform=`translate(0,${34*c}px) scale(1.0)`;tl.style.transform+=` rotate(${j*.3}deg)`;dt.textContent=t>bE?'hello!':'$0.00';dt.setAttribute('font-size',t>bE?50:52)}});
});
