chapters.push(()=>{
  const TEN=['you','shoemaker','granny','builder','teacher','farmer','minister','kid','banker','woman'],PX=i=>110+i*189,FY=1005,K=.96,SY=440;
  // the experiment: ten people, ten loaves on a shelf, and the price in the middle. The dot holds the price
  const lab_=(s,o={})=>{const e=TEN.map(n=>sp(s,n,PH[n]*K)),sh=mid(s,'paper','',1640,30,'border-radius:10px'),L=loaves(s,10,70),tg=tag(s,300,180,128),m=tx(s,'10 dollars',420,92,96),b=tx(s,'10 loaves',1500,92,96);tg.set('$1');const hy=i=>FY-e[i].h-56;return{e,sh,L,tg,m,b,hy}};
  const PIN=[960,64,20];
  const num=(e,t,a,x0,x1,word,cx)=>{const n=Math.round(mix(x0,x1,P(t,a,.6,io)));if(e._n!==n){e._n=n;e.firstChild.textContent=`${n} ${word}`;e.style.left=cx-wide(e)/2+'px'}};
  const a0=S('ten'), A=(w,n)=>W('ten',w,n), n0=S('night'), N=(w,n)=>W('night',w,n), r0=S('raise'), R=(w,n)=>W('raise',w,n), c0=S('cheap'), C=(w,n)=>W('cheap',w,n);
  open('sun',a0,1270,710,95,{arc:0}); label(a0+.3,'Inflation');
  const wk=N('everybody')-.3, rn=N('run')-.35, hf=C('each')-.35; nights.push([n0-.1,wk+.2]);
  scene('lab',a0-.05,hf+.3,s=>{
    const q=lab_(s),{e,sh,L,tg,m,b,hy}=q,tr=A('lets')-.1,pe=A('ten',1)-.3,do_=A('dollar')-.45,lo=A('ten',2)-.3,pr=A('so',2)-.1,dk=add('abs','','inset:0;background:linear-gradient(#0e1013 0,#12262b 70%,#17191c 100%);opacity:0',s);
    s.append(...e);const C1=TEN.map(()=>coin(s,92)),C2=TEN.map(()=>coin(s,92)),pr_=sp(s,'press',420,{shade:.6}),PRY=700;
    TEN.forEach((_,i)=>{ev(pe+i*.06,'pop');ev(do_+i*.05,'tick');ev(lo+i*.05,'tick')});const qn=quest(s,'Why not make more money?',960,420,130),bkr=sp(s,'baker',250),bw=N('baker')-.3;ev(bw+.3,'pop');go(a0+.15,.5,...qn.pt,0);go(tr+.1,.45,960,300,46,90);go(pr-.1,.5,...PIN,80);ev(pr+.35,'done');
    // at night the dot turns the press
    const p0=N('somebody')-.3,wx=845,wy=560;go(p0,.45,wx,wy,44,120);path(p0+.5,wk-p0-.9,k=>{const a=-Math.PI/2+k*Math.PI*6;return{x:wx+62*Math.cos(a)*cl(k*8),y:wy+62*Math.sin(a)*cl(k*8)+(1-cl(k*8))*0,r:44}});go(wk-.1,.5,...PIN,80);TEN.forEach((_,i)=>ev(p0+.7+i*.12,'key'));ev(wk+.2,'whoosh2');ev(N('wonderful')+.05,'done');for(let i=0;i<6;i++)ev(rn+i*.14,'tick');
    const up=R('raises')-.15,tw=R('two')-.25;ev(up+.3,'tick');ev(tw+.05,'done');go(tw-.25,.14,960,40,20,0);go(tw-.05,.2,...PIN,0);const nb=C('nobody')-.35;TEN.forEach((_,i)=>ev(nb+.25+i*.06,'pop'));
    return t=>{const z=hf;show(qn,t,a0+.1,tr);live(bkr,t,bw,z,1742,SY+4,{up:hop(t,bw+.5,.4,1,18)+hop(t,R('raises')-.1,.5,1,30)});const dn=P(t,n0-.1,.5,io)*(1-P(t,wk,.5,io));dk.style.opacity=.9*dn;
      put(sh,fade(t,lo-.2,z),960,SY+15);L.forEach((l,i)=>{const a=nb+i*.06,[x,y]=fly(t,a,.55,ten(i),SY,PX(i),hy(i)+34,40);live(l,t,lo+i*.05,z,x,y,{up:hop(t,N('ten',2)-.1+i*.03,.35,1,24)})});
      const run=P(t,rn,.5,io)*(1-P(t,nb-.1,.4,io)),sq=P(t,up,1.2,io);
      e.forEach((p,i)=>{live(p,t,pe+i*.06,z,mix(PX(i),960+(PX(i)-960)*.93,run),FY-34*run,{up:hop(t,N('wonderful')+(i%3)*.05,.42,1,40)+hop(t,rn,N('baker')-rn+.3,5,24)+(run>0&&t<up+.9?hop(t,N('but')+(i%2)*.14,up+.9-N('but'),6,10):0)});
        const a=do_+i*.05,x=mix(PX(i),960+(PX(i)-960)*.93,run),y=hy(i)-34*run-(Math.abs(hop(t,rn,N('baker')-rn+.3,5,24))),two=P(t,wk+.25,.3,back),gone=P(t,nb+i*.06,.45,io);
        put(C1[i],cl((t-a)/.1)*(1-P(t,a>t?1e9:nb+i*.06+.35,.12))*(1-P(t,z,.3)),mix(x-44*two,960,gone),mix(mix(y-60,y,P(t,a,.35,back)),SY-30,gone),1-.4*gone);
        const f=p0+.75+i*.12,[u,v]=fly(t,f,.5,1120,640,PX(i)+44,hy(i),120);const on=t>wk+.25;put(C2[i],cl((t-f)/.08)*(1-P(t,nb+i*.06+.35,.12))*(1-P(t,z,.3)),on?mix(x+44,960,gone):u,on?mix(y,SY-30,gone):v,1-.4*gone)});
      live(pr_,t,p0-.15,wk-.05,960,PRY,{r:t>p0+.5&&t<wk-.4?1.2*Math.sin(t*26):0});
      num(m,t,wk+.3,10,20,'dollars',420);show(m,t,do_+.1,z);show(b,t,lo+.1,z);const nl=P(t,n0,.4)*(1-P(t,wk+.1,.3));m.style.opacity*=1-nl;b.style.opacity*=1-nl;
      const k=cl((t-tw)/.3);tg.set(t<tw+.15?'$1':'$2');pop(tg,t,pr+.1,z,{x:PIN[0],y:PIN[1]-22,r:2.2*Math.sin(t*1.9)+6*hop(t,up,.9,4,1)});tg.style.transform+=` scaleX(${Math.abs(1-2*k)})`;tg.style.opacity*=1-.75*nl}});
  /* ── money has become cheap ───────────── */
  const inf=C('thats')-.3, lk=C('it')-.3, rl=C('really')-.2, g0=S('again'), G=(w,n)=>W('again',w,n);
  ground('sun',hf,0,0,0);
  scene('half',hf-.05,inf+.3,s=>{
    const R_=[['Yesterday',330,0],['Today',740,.55]].map(([n,y,d],i)=>({l:tx(s,n,370,y-60,92),c:coin(s,190,'$1'),v:tx(s,'=',1010,y-110,170),b:sp(s,'loaf',190,{flat:1}),y,a:hf+.1+d*(C('half')-hf-.35)/.55*1}));const a2=C('half')-.5;R_[1].a=a2;ev(hf+.3,'pop');ev(a2+.3,'pop');ev(a2+.75,'wrong');
    const cut=a2+.55;go(hf+.1,.5,...R_[0].l.stop,60);go(a2-.05,.5,...R_[1].l.stop,60);
    return t=>{const z=inf;R_.forEach((q,i)=>{const a=q.a;show(q.l,t,a,z);pop(q.c,t,a+.12,z,{x:800,y:q.y});show(q.v,t,a+.2,z);const k=i?P(t,cut,.45,io):0;at(q.b,1370,q.y+95,{o:fade(t,a+.25,z),calm:1});if(i)q.b.b.style.clipPath=`inset(-5% ${50*k}% -5% -5%)`})}});
  scene('word',inf-.05,lk+.25,s=>{const[,w]=word(s,'Inflation',{size:300,y:360,t:C('inflation')-.1,b:lk-.1,arc:170});return w});
  scene('looks',lk-.05,g0+.25,s=>{
    const c=coin(s,330,'$1'),l=sp(s,'loaf',300,{flat:1}),a=lab(s,'Bread has become expensive?',960,120,84),b=tx(s,'Money has become cheap',960,110,120),ex=C('expensive')-.5,ch=C('cheap')-.45;ev(ex,'whoosh2');ev(ch,'whoosh2');go(lk,.5,960,960,46,60);go(rl,.5,...b.stop,100);ev(rl+.45,'pop');
    return t=>{const z=g0-.35,g=P(t,ex,.7,io)*(1-P(t,rl-.1,.5,io)),d=P(t,ch,.9,io);show(a,t,lk+.2,rl-.15);show(b,t,rl,z);put(c,fade(t,lk+.05,z),560,600,1-.62*d,4*Math.sin(t));at(l,1330,750,{o:fade(t,lk+.1,z),s:1+.42*g})}});
  /* ── the same ten dollars, for an oven ── */
  const e0=S('each'), B=(w,n)=>W('each',w,n);
  ground('sun',g0,0,0,0);
  scene('oven',g0-.05,e0+.25,s=>{
    const q=lab_(s),{e,sh,L,tg,m,b,hy}=q,L2=loaves(s,10,70),sh2=mid(s,'paper','',1640,30,'border-radius:10px'),C1=TEN.map(()=>coin(s,92)),C2=TEN.map(()=>coin(s,92)),bt=G('but')-.2,bk=G('baker')-.25,ov=G('oven')-.3,tl=G('loaves')-.9,co=G('cost')-.3,one=G('one')-.2,tq=G('twenty',1)-.15,C3=TEN.map(()=>coin(s,92)),ba=sp(s,'baker',440),o1=sp(s,'oven',330);
    const SZ=390,BX=700,OX=1130,UY=905;go(g0-.05,.5,...PIN,60);TEN.forEach((_,i)=>{ev(bt+i*.06,'pop');ev(tl+i*.05,'tick');ev(tq+i*.04,'tick')});ev(ov+.1,'done');ev(one+.1,'done');go(one-.15,.14,960,40,20,0);go(one+.02,.2,...PIN,0);
    // the people step aside for the baker and the oven, then come back
    return t=>{const z=e0-.35,st=P(t,bt-.1,.5,io)*(1-P(t,tl+.1,.5,io)),S_=i=>PX(i)+(i<5?-1:1)*st*1030;put(sh,fade(t,g0,z),960,SZ+15);L.forEach((l,i)=>live(l,t,g0+.03*i,z,ten(i),SZ));const s2=P(t,tl-.1,.4,back);put(sh2,fade(t,tl-.1,z),960,SZ+131);L2.forEach((l,i)=>live(l,t,tl+i*.05,z,ten(i),SZ+116));
      e.forEach((p,i)=>{live(p,t,g0+.03*i,z,S_(i),FY+20,{s:.9,up:st>0&&st<1?Math.abs(Math.sin(t*16+i))*16:hop(t,one+.1+(i%3)*.05,.4,1,26)});const o=(1-P(t,z,.3))*cl((t-g0-.1-.03*i)/.12);const t2=P(t,tq+i*.04,.3,back);put(C1[i],o,S_(i)-42*t2,FY+20-p.h*.9-50,.86);put(C3[i],o*cl((t-tq-i*.04)/.1),S_(i)+42*t2,FY+20-p.h*.9-50,.86)});
      live(ba,t,bt+.2,tl,BX,UY+75,{up:hop(t,bk+.3,.4,1,30)});live(o1,t,ov,tl,OX,UY+65);C2.forEach((c,i)=>{const a=bt+.15+i*.06,x=1130+(i%5-2)*104,g=P(t,ov-.15+i*.03,.4,io),[u,v]=[mix(x,OX,g),mix(660+(i>4?104:0),UY-70,g)];put(c,cl((t-a)/.1)*(1-P(t,ov+.15+i*.03,.12)),u,v,mix(.5,.95,P(t,a,.35,back))*(1-.5*g))});
      num(m,t,G('twenty',1)-.2,10,20,'dollars',420);num(b,t,G('twenty',2)-.2,10,20,'loaves',1500);show(m,t,g0+.1,z);show(b,t,g0+.1,z);
      tg.set(t>co&&t<one?'?':'$1');pop(tg,t,g0+.1,z,{x:PIN[0],y:PIN[1]-22,r:2.2*Math.sin(t*1.9)})}});
  /* ── dollars for each loaf ────────────── */
  const ht=B('its')-.3, tw=B('twice')-.35, l0=S('lever');
  ground('sun',e0,0,0,0);
  scene('each',e0-.05,tw+.3,s=>{
    const a=tx(s,'No inflation',960,400,190),C_=[...Array(5)].map(()=>coin(s,170,'$1')),l=loaves(s,5,150),b=tx(s,'How much money for each loaf',960,120,112),so=B('so')-.2;go(e0,.5,...a.stop,100);ev(e0+.4,'done');go(so-.1,.5,960,160,50,60);go(ht+.1,.5,...b.stop,80);for(let i=0;i<5;i++){ev(so+i*.1,'tick');ev(ht+.2+i*.1,'pop')}
    return t=>{const z=tw;show(a,t,e0,so-.1);show(b,t,ht,z);C_.forEach((c,i)=>{const x=320+i*320,k=P(t,ht+.1+i*.1,.45,io);pop(c,t,so+i*.1,z,{x,y:mix(540,470,k)})});l.forEach((q,i)=>live(q,t,ht+.1+i*.1,z,320+i*320,800))}});
  scene('ratio',tw-.05,l0+.25,s=>{
    const or=B('half')-.35,ri=B('prices')-.2,yr=B('2020')-.25,X=[400,960,1520],H=[tx(s,'Twice the money',X[0],110,70),tx(s,'Half the bread',X[1],110,70),tx(s,'Both',X[2],110,70)],c=[2,1,2].map(n=>[...Array(n)].map(()=>coin(s,170,'$1'))),l=[0,1,2].map(i=>sp(s,'loaf',170,{flat:1,seed:i})),T_=X.map(()=>tag(s,230,140,96)),y=lab(s,'2020 and 2021, a bit of both',X[2],905,46),A_=[tw,or,yr];
    T_[0].set('$2');T_[1].set('$2');T_[2].set('↑');A_.forEach(a=>ev(a+.2,'pop'));[0,1].forEach(i=>ev(ri+.2+i*.1,'tick'));ev(yr+.9,'tick');go(tw,.5,...H[0].stop,50);go(or,.5,...H[1].stop,60);go(yr,.5,...H[2].stop,60);
    return t=>{const z=l0-.35;X.forEach((x,i)=>{const a=A_[i];show(H[i],t,a,z);c[i].forEach((q,j)=>pop(q,t,a+.1+j*.12,z,{x:x+(c[i].length>1?(j-.5)*190:0),y:360}));at(l[i],x+(i?l[i].w/4:0),660,{o:fade(t,a+.2,z),calm:1});if(i)l[i].b.style.clipPath='inset(-5% 50% -5% -5%)';pop(T_[i],t,(i<2?ri+i*.1:yr+.8),z,{x,y:730,r:3*Math.sin(t*2+i)})});show(y,t,yr+.5,z)}});
  /* ── the central bank ─────────────────── */
  const Q=(w,n)=>W('lever',w,n), f0=S('fall');
  film('sun','lever',l0,f0-.1,track([[l0,0],[Q('steer')-.1,10],[Q('cheap')+.6,70],[Q('expensive')+1,112],[f0,120]]),{max:120,x:960,y:540,d:.9,early:.1});ev(l0,'whoosh');
  scene('lever',l0-.05,f0+.1,s=>{
    const w=tx(s,'The central<br>bank',0,90,104,INK,'line-height:1.02'),lo=sp(s,'loafo',150,{flat:1}),no=mid(s,'',cross(RED,90),90,90),r=[['Cheap loans','more money',Q('cheap')-.2],['Expensive loans','less money',Q('expensive')-.2]].map(([a,b,t],i)=>[tx(s,a,0,450+i*230,66),lab(s,b,0,450+i*230+76,50),t]),cb=Q('central')-.3,ck=Q('bake')-.3,cs=Q('but')-.1;const LX=100;w.style.left=LX+'px';{const q=w.querySelector('b.e').getBoundingClientRect();w.stop=[q.left+14,q.bottom-9,9]}r.forEach(q=>{q[0].style.left=q[1].style.left=LX+'px';q[0].s=[LX+q[0].w+8,q[0].stop[1]-1];ev(q[2]+.1,'pop')});
    go(l0-.3,.5,500,560,50,90);go(cb,.5,...w.stop,80);go(ck,.5,330,420,36,50);ev(ck+.5,'wrong');go(r[0][2]-.1,.5,r[0][0].s[0],r[0][0].s[1],9,60);go(r[1][2]-.1,.5,r[1][0].s[0],r[1][0].s[1],9,60);
    return t=>{const z=f0-.35;show(w,t,cb,z);at(lo,330,760,{o:fade(t,ck-.1,cs),calm:1});pop(no,t,ck+.45,cs,{x:330,y:690});r.forEach(([a,b,k])=>{show(a,t,k,z);show(b,t,k+.25,z);b.style.opacity*=.75})}});
});
