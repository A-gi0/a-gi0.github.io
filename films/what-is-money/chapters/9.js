chapters.push(()=>{
  const TEN=['you','shoemaker','granny','builder','teacher','farmer','minister','kid','banker','woman'],PX=i=>110+i*189;
  const k0=S('keys'), K=(w,n)=>W('keys',w,n), a1=S('lock1'), A=(w,n)=>W('lock1',w,n), a2=S('lock2'), B=(w,n)=>W('lock2',w,n), a3=S('nokey'), N=(w,n)=>W('nokey',w,n), c0=S('cat'), C=(w,n)=>W('cat',w,n), p0=S('pattern'), a4=S('robot'), R=(w,n)=>W('robot',w,n), f0=S('four'), pe0=S('peace');
  // the picture that stays: one shelf. Dashed = promised, solid = baked. Every idea changes one of the two
  const SX=i=>190+i*140,SY=450;
  const shelf=(s)=>{const sh=mid(s,'paper','',1760,26,'border-radius:10px'),D=loaves(s,12,76,'loafo'),L=loaves(s,12,70);return{sh,D,L}};
  const KX=960,KY=845,KW=500,KH=180;
  const br=A('but')-.25, bk=A('if',1)-.05, th=N('throw')-.35, us=N('use')-.3;
  header(['Lock the government','Lock the banks','No keyboard','Bake more'],[a1,a2,a3,a4],f0-.1);quiet.push([br-.1,bk+.3],[C('the')-.2,C('and',1)+.1],[R('robots')-.35,R('some')]);
  open('white',k0,960,300,50,{arc:0}); label(k0+.3,'Four ideas');
  // the lock is on, and the bridge falls
  film('white','bridge',br,bk+.4,track([[br,0],[A('falls')-.15,40],[A('down')+.5,86],[bk+.5,92]]),{x:KX,y:540,max:95,d:.8});ev(br,'whoosh');
  go(br-.1,.5,948,478,36,60);{const fa=A('falls')-.1;path(fa,.75,k=>({x:948+14*Math.sin(k*9),y:mix(500,905,k*k),r:36}));ev(fa+.1,'whoosh2');ev(fa+.72,'wrong')}
  ground('white',bk,.8,690,850);ev(bk,'whoosh');
  scene('machine',k0-.05,us+.3,s=>{
    const g=add('abs','','inset:0',s),{sh,D,L}=shelf(g),kb=keys(g,['Government','Banks'],KW,KH),[gk,bq]=kb.k,pad=sp(g,'padlock',190),q=quest(s,'Can it be fixed?',960,110,130),T1=tx(g,'Lock the government’s key',960,128,100),T2=tx(g,'Lock the banks’ key',960,128,100),T3=tx(g,'Throw away the keyboard',960,128,100);
    const gv=K('governments')-.3,hg=K('borrow')-.1,hb=K('lend')-.1,wh=K('who')-.3,l1=lab(g,'promised',0,0,44),l2=lab(g,'baked',0,0,44),i1=sp(g,'loafo',52,{flat:1}),i2=sp(g,'loaf',48,{flat:1});
    const GX=KX+gk.x,BX=KX+bq.x,KT=KY-KH/2-20;
    // the dot presses the keys
    const press=(t,x)=>{go(t-.5,.34,x,KT-110,46,70);go(t-.16,.15,x,KT-44,46,0,x=>x*x);ev(t,'key');go(t+.05,.3,x,KT-110,46,0)};
    go(k0+.3,.5,...q.pt,80);press(hg,GX);ev(hg+.35,'pop');press(hb,BX);ev(hb+.35,'pop');path(wh,a1-wh-.2,k=>({x:KX-(GX-KX)*Math.cos(k*Math.PI*3),y:KT-110-40*Math.abs(Math.sin(k*Math.PI*3)),r:46}));
    // one: the government's key
    const lk=A('lock')-.25,fw=A('fewer')-.3,sl=A('opens',1)-.2,oe=A('if',2)+.15,o1=A('easily')+.1,o2=Math.max(o1+.75,A('isnt')+.3);go(a1-.05,.5,...T1.stop,120);ev(lk+.3,'tick');ev(fw+.1,'whoosh2');ev(fw+.3,'whoosh2');
    go(bk+.45,.3,GX,KT-120,46,60);const kn=[sl,sl+.5,A('nobody')+.05,A('nobody')+.55];kn.forEach((x,i)=>{go(x-.02,.16,GX,KT-44,46,0,x=>x*x);go(x+.14,.3,GX,KT-140+i*8,46,0,x=>1-(1-x)**2);ev(x+.14,i%2?'tick':'wrong')});
    // … and a lock that opens too easily: it springs off, and the promises come back
    ev(oe+.1,'pop');press(o1,GX);press(o2,GX);ev(o1+.25,'pop');ev(o2+.25,'pop');
    // two: the banks' key
    const mv=B('lock')-.35,ex=B('only')-.3,no=B('no')-.25,ot=B('but')-.2,ov=B('oven')-.35,gr=sp(g,'granny',350),jr=jar(g,130,160,'#c3bdb1','#d9d4ca'),C_=[...Array(3)].map(()=>coin(g,62,'$')),ba=sp(g,'baker',400),on=sp(g,'oven',205),od=sp(g,'oveno',212,{flat:1}),nc=mid(g,'big mid','+$',120,120,`border-radius:50%;border:5px dashed ${INK};box-sizing:border-box;font-size:52px`),nx=mid(g,'',cross(RED,84),84,84);
    go(a2-.32,.5,...T2.stop,120);ev(mv+.5,'tick');[0,1,2].forEach(i=>ev(ex+.5+i*.3,'tick'));ev(no+.2,'pop');ev(no+.75,'wrong');ev(ov+.3,'wrong');go(ov-.1,.55,1802,700,34,60);
    // three: throw it away
    go(a3-.05,.5,...T3.stop,120);ev(th+.1,'whoosh');ev(th+.55,'whoosh2');
    return t=>{const out=P(t,br-.05,.3)*(1-P(t,bk+.35,.35)),z=us;g.style.opacity=(1-out)*(1-P(t,z-.05,.3));
      show(q,t,k0+.2,gv-.05);put(sh,fade(t,k0+.15,z),960,SY+13);
      const gone=i=>i==11?P(t,fw+.1,.4)-P(t,o2+.1,.4)+P(t,no+.6,.4)-P(t,a3-.1,.4):i==10?P(t,fw+.3,.4)-P(t,o1+.1,.4):0;
      D.forEach((e,i)=>{const a=i<10?k0+.2+i*.03:i==10?hg+.1:hb+.1,k=P(t,a,.4,back),y=i<10?0:(1-P(t,a,.45,io))*260,x=i<10?0:(1-P(t,a,.45,io))*((i==10?GX:BX)-SX(i));at(e,SX(i)+x,SY+2+y-gone(i)*60,{o:cl((t-a)/.12)*(1-gone(i)),s:i<10?1:mix(.5,1,k),calm:1})});
      const lost=i=>i==7||i==6?P(t,ov+.25+(7-i)*.15,.45,x=>x*x)-P(t,a3-.1,.4):0;L.forEach((e,i)=>{const o=i<8?lost(i):1;at(e,SX(i),SY+130*o*(o<1?1:0),{o:cl((t-k0-.3-i*.04)/.12)*(1-o),calm:1})});
      const lg=fade(t,k0+.6,gv+.2);at(i1,760,560,{o:lg,calm:1});l1.style.left='830px';l1.style.top='512px';l1.style.opacity=lg;at(i2,1130,558,{o:lg,calm:1});l2.style.left='1200px';l2.style.top='512px';l2.style.opacity=lg;
      const kk=P(t,gv,.5,back),fl=P(t,th+.15,.75,x=>x*x),wi=-4*P(t,th-.1,.25,io);put(kb,cl((t-gv)/.15),KX+1500*fl,KY+70*(1-kk)-620*Math.sin(Math.PI*.55*fl),1,(wi+80*fl));gk.press(t,hg,o1,o2);bq.press(t,hb);
      show(T1,t,a1,br-.1);show(T2,t,a2,a3-.38);show(T3,t,a3,z);
      // the padlock drops on one key, then moves to the other
      const dp=P(t,lk,.4,x=>x<.6?(x/.6)**2:1-.16*Math.sin((x-.6)/.4*Math.PI)),m=P(t,mv,.6,io),sh_=kn.reduce((a,x)=>a+sway(t,x+.14,.3,4,7),0),lo_=P(t,oe,.45,back)*(1-P(t,mv,.5,io)),pa=cl((t-lk)/.08)*(1-P(t,th-.1,.2));at(pad,mix(GX,BX,m)+204+fl*900,mix(KT-360,KY+62,dp)-170*Math.sin(Math.PI*m)-165*lo_,{o:pa,r:sh_+(20+5*Math.sin(t*3))*lo_,calm:1});
      const z2=a3-.25;live(gr,t,ex,z2,110,1000);put(jr,fade(t,ex+.1,z2),265,925);C_.forEach((e,i)=>{const a=ex+.45+i*.3,[x,y]=fly(t,a,.8,265,900,1622,660,250);put(e,(t<a?fade(t,ex+.15,z2):1-P(t,a+.72,.1)),t<a?265+(i-1)*36:x,t<a?955-(i==1?40:0):y,1)});
      live(ba,t,ex+.35,z2,1622,1000,{up:hop(t,ex+1.2,.9,3,16),r:-6*fade(t,ov+.2,z2)});const go_=P(t,ov,.5);live(on,t,ot,z2,1802,985,{o:1-go_});at(od,1802,989,{o:fade(t,ov,z2),calm:1});
      pop(nc,t,no,ot,{x:BX,y:KT-180});pop(nx,t,no+.7,ot,{x:BX+66,y:KT-230})}});
  /* ── money nobody can make more of ────── */
  const wd=N('so')-.3;
  ground('white',us,0,0,0);
  scene('scarce',us-.05,wd+.3,s=>{
    const pr=sp(s,'press',430),nx0=mid(s,'',cross(RED,170),170,170),nb=N('nobody')-.1;ev(nb+.3,'wrong');const go_=N('gold')-.3,bi=N('bitcoin')-.3,ru=N('by')-.3,n21=N('twentyone')-.4,G=[...Array(8)].map(()=>disc(s,280)),l1=tx(s,'Gold',560,920,80),l2=tx(s,'Bitcoin',1360,920,80),a=tx(s,'Money nobody can just make more of',960,128,88),bc=mid(s,'big mid','<span style="transform:rotate(12deg);display:block">₿</span>',380,380,'border-radius:50%;font-size:250px;color:#fff;background:linear-gradient(150deg,#f7c56b,#e58f1c 60%,#b96c0c);box-shadow:inset 0 0 0 16px #ffffff55,0 30px 60px #0003'),cn=[...Array(22)].map((_,i)=>i<21?mid(s,'big mid','₿',128,128,'border-radius:50%;font-size:74px;color:#fff;background:linear-gradient(150deg,#f7c56b,#e58f1c 60%,#b96c0c);box-shadow:inset 0 0 0 6px #ffffff55,0 8px 14px #0002'):mid(s,'','',128,128,`border-radius:50%;border:5px dashed ${INK};box-sizing:border-box`)),nx=mid(s,'',cross(RED,96),96,96),b=tx(s,'21,000,000',960,820,170),c=lab(s,'one coin here = one million bitcoin',960,120,58);
    go(us,.5,...a.stop,60);go(go_,.5,...l1.stop,90);go(bi,.5,...l2.stop,90);go(n21,.55,...b.stop,90);ev(go_+.2,'pop');ev(bi+.3,'pop');for(let i=0;i<21;i+=2)ev(ru+.1+i*.045,'tick');ev(n21+.5,'done');const ne=n21+.9;ev(ne+.35,'wrong');
    return t=>{const z=wd;show(a,t,us,ru);live(pr,t,us+.15,go_,960,900,{r:t<nb+.3?1.2*Math.sin(t*26):0});pop(nx0,t,nb+.3,go_,{x:1150,y:560});show(l1,t,go_,ru);show(l2,t,bi,ru);G.forEach((e,i)=>{const q=go_+i*.05;put(e,cl((t-q)/.1)*(1-P(t,ru,.3)),560+((i*37)%13-6),850-i*e.k-120*(1-P(t,q,.35,x=>1-(1-x)**2)));e.style.zIndex=i});pop(bc,t,bi+.05,ru,{x:1360,y:650,r:4*Math.sin(t*1.6)});
      show(c,t,ru+.1,z);c.style.opacity*=.75;show(b,t,n21,z);cn.forEach((e,i)=>{const x=426+(i%8)*152,y=310+Math.floor(i/8)*152;if(i<21)pop(e,t,ru+.1+i*.045,z,{x,y});else pop(e,t,ne,z,{x,y})});pop(nx,t,ne+.3,z,{x:426+5*152,y:310+2*152})}});
  ground('white',wd,0,0,0);
  scene('water',wd-.05,c0+.25,s=>{
    const g=sp(s,'granny',600),j=jar(s,460,580,'#c3bdb1','#d9d4ca'),C_=[...Array(7)].map(()=>mid(s,'big mid','₿',140,140,'border-radius:50%;font-size:80px;color:#fff;background:linear-gradient(150deg,#f7c56b,#e58f1c 60%,#b96c0c);box-shadow:inset 0 0 0 6px #ffffff55,0 8px 14px #0002')),a=tx(s,'Nobody can water it down',960,120,100),ok=mid(s,'',tick(OK,130),130,130);go(wd,.5,...a.stop,80);ev(N('savings')+.1,'done');
    return t=>{const z=c0-.35;show(a,t,wd,z);live(g,t,wd+.05,z,1300,985,{up:hop(t,N('savings'),.5,1,30)});put(j,fade(t,wd+.05,z),740,690);C_.forEach((e,i)=>{const X=[-90,70,-20,-105,90,10,-50],Y=[900,905,790,770,772,680,600];put(e,fade(t,wd+.1+i*.04,z),740+X[i],Y[i],1,i*17-30)});pop(ok,t,N('savings'),z,{x:945,y:450})}});
  /* ── logical, not proven ──────────────── */
  const ct=C('the')-.25, tw=C('and',1)-.3, lo=C('lovely')-.3;
  ground('white',c0,0,0,0);
  scene('logic',c0-.05,ct+.3,s=>{
    const a=tx(s,'Logical',620,420,170),b=tx(s,'Proven',1330,420,170),ok=mid(s,'',tick(OK,130),130,130),l=C('logical')-.3,p=C('isnt')-.2,qm=quest(s,'?',1330,600,260);go(c0,.5,960,200,46,60);go(p+.15,.5,...qm.pt,120);ev(l+.35,'done');ev(p+.6,'pop');
    return t=>{const z=ct;show(a,t,l,z);show(b,t,p,z);b.style.opacity*=.9;pop(ok,t,l+.25,z,{x:620,y:700});show(qm,t,p+.1,z)}});
  film('white','cat',ct,tw+.2,track([[ct,2],[C('jumps')-.12,29],[C('jumps')+.62,52],[tw+.3,92]]),{x:950,y:700,max:95,d:.8});ev(ct,'whoosh');
  go(ct+.15,.4,420,300,44,0);{const j=C('jumps')-.15;go(j-.28,.3,520,905,50,0,x=>x*x);ev(j,'pop');ev(j+.1,'whoosh2');path(j+.05,.5,k=>({x:mix(520,430,k),y:905-70*Math.sin(Math.PI*k),r:50}))}
  ground('white',tw,.8,430,905);ev(tw,'whoosh');
  scene('twice',tw-.05,p0+.25,s=>{
    const L=loaves(s,20,68),cn=[...Array(10)].map(()=>coin(s,104,'$1')),t2=C('twice')-.3,pf=C('fall')-.45,ha=C('hard')-.3,tg=tag(s,360,200,128),g=sp(s,'granny',400),b=sp(s,'baker',470),d=dark(s,200),l1=lab(s,'the same money',330,210,50),l2=lab(s,'twice the bread',330,0,50),l3=lab(s,'his loan',1570,1000,50);l2.style.top='500px';l1.style.left=l2.style.left='110px';
    const X=i=>600+i*130;go(tw+.5,.5,1000,90,20,60);L.forEach((_,i)=>i%3||ev(i<10?tw+.4+i*.03:t2+(i-10)*.05,'tick'));ev(pf+.15,'done');ev(lo+.3,'done');ev(ha+.3,'wrong');tg.set('$1');
    return t=>{const z=p0-.35,up=P(t,lo-.1,.6,io);show(l1,t,tw+.3,lo);show(l2,t,t2-.1,lo);cn.forEach((e,i)=>pop(e,t,tw+.25+i*.03,lo+.1,{x:X(i),y:240}));L.forEach((e,i)=>{const a=i<10?tw+.35+i*.03:t2+(i-10)*.05;live(e,t,a,lo+.1,X(i%10),i<10?460:600)});
      const k=cl((t-pf)/.3);tg.set(t<pf+.15?'$1':'50¢');pop(tg,t,tw+.45,z,{x:mix(1185,960,up),y:mix(700,90,up),r:3*Math.sin(t*2)});tg.style.transform+=` scaleX(${Math.abs(1-2*k)})`;
      live(g,t,lo,z,560,960,{s:1.25,up:hop(t,lo+.45,1,2,50)});live(b,t,ha,z,1270,960,{r:-7*fade(t,ha+.4,z)});show(l3,t,ha+.2,z);put(d,fade(t,ha+.1,z),1570,840,mix(.8,1.45,P(t,ha+.3,1.1,io)))}});
  // the tag's hole carries the dot
  path(tw+1,lo-tw-1.1,()=>({x:1185,y:722,r:20}));go(lo-.1,.6,960,112,20,0);
  /* ── the pattern ──────────────────────── */
  const Q=(w,n)=>W('pattern',w,n);
  ground('white',p0,0,0,0);
  scene('pattern',p0-.05,a4+.25,s=>{
    const P3=[0,1,2].map(i=>sp(s,'padlock',300,{seed:i})),nm=['government','banks','money itself'].map((n,i)=>lab(s,n,420+i*540,430,50)),lu=Q('lunch')-.45,ov=Q('ovens')-.45,U=[0,1,2].map(i=>({l:sp(s,'lunch',190,{flat:1,seed:i}),o:sp(s,'oven',260,{seed:i}),O:sp(s,'oveno',268,{flat:1}),x1:mid(s,'',cross(RED,72),72,72),X:420+i*540}));
    go(p0,.5,960,520,40,60);[0,1,2].forEach(i=>{ev(p0+.1+i*.1,'tick');ev(lu+.3+i*.12,'pop');ev(ov+.35+i*.12,'wrong')});go(lu-.1,.5,150,760,40,0);go(ov-.1,.5,1790,760,40,120);
    return t=>{const z=a4-.35;P3.forEach((e,i)=>{live(e,t,p0+.05+i*.1,z,420+i*540,410);show(nm[i],t,p0+.3+i*.1,z)});U.forEach(({l,o,O,x1,X},i)=>{const a=lu-.1+i*.12,a_=p0+.7+i*.12,b=ov+.3+i*.12,g=P(t,b,.45);live(l,t,a_,z,X-120,930);pop(x1,t,a+.45,z,{x:X-40,y:780});live(o,t,a_+.06,z,X+140,930,{o:1-g});at(O,X+140,934,{o:fade(t,b,z),calm:1})})}});
  /* ── four: bake more ──────────────────── */
  const rb=R('robots')-.35, so=R('some')-.35, it=R('if',1)-.3, ev_=R('and',3)-.3;
  ground('white',a4,0,0,0);
  scene('leave',a4-.05,rb+.3,s=>{
    const{sh,D,L}=shelf(s),kb=keys(s,['Government','Banks'],KW,KH),T4=tx(s,'Bake more bread',960,128,100),go_=R('goes')-.2;go(a4,.5,...T4.stop,110);go(go_,.55,1660,350,44,100);ev(a4+.3,'pop');
    return t=>{const z=rb;show(T4,t,a4,z);put(sh,fade(t,a4+.05,z),960,SY+13);D.forEach((e,i)=>at(e,SX(i),SY+2,{o:fade(t,a4+.05+i*.02,z)*(i>7?.6+.4*Math.cos(Math.max(0,t-go_)*6):1),calm:1}));L.forEach((e,i)=>at(e,SX(i),SY,{o:i<8?fade(t,a4+.1+i*.02,z):0,calm:1}));put(kb,fade(t,a4+.1,z)*(1-.65*P(t,go_,.4)),KX,KY)}});
  const rm=track([[rb,0],[R('ai'),30],[so+.3,118]]);film('white','robotbake',rb,so+.2,rm,{x:960,y:560,max:118,d:.8});ev(rb,'whoosh');
  go(rb-.1,.5,1232,758,30,80);
  // the dot sits on top of the pile and hops each time another loaf comes
  path(rb+.45,so-rb-.5,k=>{const f=rm(rb+.45+k*(so-rb-.5)),h=(a,b)=>cl((f-a)/(b-a)),u=h(17,28),v=h(48,60),w=h(97,110);return{x:1232-18*io(u)+6*io(v),y:758-48*io(u)-46*io(v)-48*io(w)-70*(Math.sin(Math.PI*u)+Math.sin(Math.PI*v)+Math.sin(Math.PI*w)),r:30}});
  ground('white',so,.8,1222,620);ev(so,'whoosh');
  scene('fill',so-.05,it+.3,s=>{
    const{sh,D,L}=shelf(s),rn=[0,1,2].map(i=>sp(s,'robot',430,{seed:i})),o=[0,1,2].map(i=>sp(s,'oven',330,{seed:i})),sh2=mid(s,'paper','',1760,26,'border-radius:10px'),M=loaves(s,12,70),mu=R('much')-.4,ke=R('kept')-.3,w=quest(s,'Promises kept?',960,128,100);
    for(let i=0;i<12;i++)i%2||ev(mu+i*.12,'tick');ev(ke+.1,'done');go(so+.35,.5,960,290,44,40);go(ke-.05,.5,...w.pt,60);path(mu,1.8,k=>{const q=8+k*3.99,i=Math.floor(q),p=io(cl((q-i)*1.6));return{x:mix(SX(i),SX(Math.min(11,i+1)),p),y:270-50*Math.sin(Math.PI*p),r:44}});
    return t=>{const z=it;put(sh,fade(t,so+.2,z),960,SY+13);D.forEach((e,i)=>at(e,SX(i),SY+2,{o:fade(t,so+.2,z),calm:1}));L.forEach((e,i)=>i<8?at(e,SX(i),SY,{o:fade(t,so+.25,z),calm:1}):live(e,t,mu+.1+(i-8)*.4,z,SX(i),SY));put(sh2,fade(t,mu+1.2,z),960,SY+163);M.forEach((e,i)=>live(e,t,mu+1.5+i*.07,z,SX(i),SY+150));
      show(w,t,ke-.1,z);rn.forEach((e,i)=>{live(e,t,so+.3+i*.1,z,560+i*600,1010,{up:hop(t,so+1,it-so-1.2,12,12),s:.82});live(o[i],t,so+.25+i*.1,z,300+i*600,1000,{s:.88})})}});
  scene('ifs',it-.05,f0+.25,s=>{
    const w1=tx(s,'If it comes in time',960,110,110),w2=tx(s,'If everybody gets a slice',960,110,110),ck=svg(s,`<circle cx=960 cy=620 r=270 fill="#fff" stroke="${INK}" stroke-width=18 />${[...Array(12)].map((_,i)=>`<path d="M${960+226*Math.sin(i*Math.PI/6)} ${620-226*Math.cos(i*Math.PI/6)}L${960+244*Math.sin(i*Math.PI/6)} ${620-244*Math.cos(i*Math.PI/6)}" stroke="${INK}" stroke-width=10 stroke-linecap=round />`).join('')}<path class=h d="M960 620V490" stroke="${INK}" stroke-width=20 stroke-linecap=round /><path class=m d="M960 620V430" stroke="${INK}" stroke-width=14 stroke-linecap=round />`),h=ck.querySelector('.h'),m=ck.querySelector('.m'),e=TEN.map(n=>sp(s,n,PH[n]*.96)),F=TEN.map(()=>slice(s,118)),hy=i=>1000-e[i].h-40,sl=R('slice')-.9;
    go(it,.5,960,620,26,0);go(ev_,.5,...w2.stop,120);for(let i=0;i<4;i++)ev(it+.3+i*.35,'tick');TEN.forEach((_,i)=>ev(sl+i*.05,'pop'));
    return t=>{const z=f0-.35;show(w1,t,it,ev_-.18);ck.style.opacity=fade(t,it+.05,ev_);const a=-60+(t-it)*40;m.style.transformOrigin=h.style.transformOrigin='960px 620px';m.style.transform=`rotate(${a*3}deg)`;h.style.transform=`rotate(${-40+a*.25}deg)`;
      show(w2,t,ev_+.16,z);e.forEach((p,i)=>{live(p,t,ev_+.1+i*.04,z,PX(i),1000,{up:hop(t,sl+.4+i*.05,.4,1,24)});live(F[i],t,sl+i*.05,z,PX(i),hy(i))})}});
  /* ── all four, side by side ───────────── */
  const X=(w,n)=>W('four',w,n);
  ground('white',f0,0,0,0);
  scene('cards',f0-.05,pe0+.25,s=>{
    const Cw=420,cx=i=>96+i*436,I=[['Lock the<br>government','padlock','fewer promises','how tight a lock?'],['Lock the<br>banks','padlock','no new money','fewer ovens'],['Gold or<br>bitcoin','btc','fixed amount','heavier loans'],['Robots<br>and AI','robot','far more bread','in time? for all?']],on=X('one',1)-.25,no=X('nobody')-.3,pk=X('only')-.35;
    const E=I.map(([h,n,a,b],i)=>{const e=add('abs paper card',`<div class="abs big" style="left:40px;top:38px;font-size:60px;line-height:1.05">${h}</div><div class="abs" style="left:40px;top:500px;width:${Cw-60}px;font-size:37px;font-weight:480;line-height:1.15;display:flex;gap:14px">${tick(OK,40)}<span style="white-space:nowrap;font-size:37px">${a}</span></div><div class="abs" style="left:40px;top:568px;width:${Cw-60}px;font-size:37px;font-weight:480;line-height:1.15;display:flex;gap:14px">${cross('#17191c',40)}<span style="white-space:nowrap;font-size:37px">${b}</span></div>`,`left:${cx(i)}px;top:270px;width:${Cw}px;height:660px`,s);e.querySelectorAll('.abs>svg').forEach(q=>q.style.flex='none');e.querySelectorAll('span').forEach(q=>fit(q,Cw-126));const ic=n=='btc'?mid(e,'big mid','₿',210,210,'border-radius:50%;font-size:130px;color:#fff;background:linear-gradient(150deg,#f7c56b,#e58f1c 60%,#b96c0c);box-shadow:inset 0 0 0 9px #ffffff55,0 14px 24px #0002'):sp(e,n,n=='robot'?290:260);if(n=='btc')put(ic,1,Cw/2,350);return{e,ic,n}});
    const g1=tx(s,'Promise less',96+436+Cw/2,130,92),g2=tx(s,'Bake more',cx(3)+Cw/2-10,130,92),l=svg(s,`<path d="M100 250H1384M1408 250H1820" stroke="${INK}" stroke-width=6 stroke-linecap=round />`),[p1]=l.querySelectorAll('path'),q=tx(s,'Nobody knows which one works',960,130,92);
    go(f0,.5,...g1.stop,60);go(on,.5,...g2.stop,100);go(no,.5,...q.stop,100);[0,1,2].forEach(i=>ev(f0+.1+i*.12,'pop'));ev(on+.15,'pop');const J=.3;path(pk,J*4,k=>{const u=k*3.999,i=Math.floor(u),p=io(cl((u-i)*1.25)),x0=i?cx(i-1)+Cw-50:q.stop[0];return{x:mix(x0,cx(i)+Cw-50,p),y:(i?mix(312,312,p):mix(q.stop[1],312,p))-80*Math.sin(Math.PI*p),r:mix(i?24:q.stop[2],24,p)}});[0,1,2,3].forEach(i=>ev(pk+i*J+.24,'pop'));
    return t=>{const z=pe0-.35;show(g1,t,f0,no-.18);show(g2,t,on,no-.18);show(q,t,no+.16,z);l.style.opacity=fade(t,on,no-.1);E.forEach(({e,ic,n},i)=>{const a=i<3?f0+.05+i*.12:on+.05,k=P(t,a,.5,back),o=P(t,z,.3),up=P(t,pk+i*J+.12,.25,back);put(e,cl((t-a)/.15)*(1-o),0,40*(1-k)-26*up-16*o,mix(.95,1,k));if(n!='btc')at(ic,Cw/2,478,{o:1})})}});
});
