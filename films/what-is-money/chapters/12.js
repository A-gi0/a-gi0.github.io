chapters.push(()=>{
  /* ── is it a problem at all? ──────────── */
  const p0=S('peace'), P_=(w,n)=>W('peace',w,n), vi=P_('picture')-.3, bt=P_('but')-.3, be=P_('so',2)-.4, wr=P_('promising')-.35, a0=S('ask'), m0=S('mine'), A=(w,n)=>W('ask',w,n), b0=S('blanket'), B=(w,n)=>W('blanket',w,n);
  open('teal',p0,960,800,40,{arc:60}); label(p0+.3,'A debt that never ends',WHITE);
  let Q0;
  scene('problem',p0-.05,vi+.3,s=>{const q=quest(s,'Is it a problem?',960,400,180,WHITE);go(p0+.15,.55,...q.pt,120);Q0=q.pt;return t=>{show(q,t,p0+.15,vi+.6)}});
  // a village without a single debt: quiet, and nobody has an oven
  ground('sun',vi,.9,...Q0);ev(vi,'whoosh');
  scene('nodebt',vi-.05,bt+.3,s=>{
    const no=P_('nobody')-.35,pc=P_('peaceful')-.35,H=[0,1,2].map(i=>sp(s,'house',300,{seed:i})),sh=[0,1].map(i=>sp(s,'sheep',190,{seed:i})),cw=sp(s,'cow',260),e=['farmer','granny','you'].map(n=>sp(s,n,PH[n]*.8)),tg=tag(s,440,140,76),h=tx(s,'Nobody owes anybody anything',960,80,96);tg.set('Debt: $0');go(vi+.25,.6,1700,210,54,90);ev(no+.1,'pop');[0,1,2].forEach(i=>ev(vi+.4+i*.1,'tick'));
    return t=>{const z=bt;show(h,t,no,z);H.forEach((q,i)=>live(q,t,vi+.35+i*.09,z,[290,760,1230][i],700));pop(tg,t,no+.35,z,{x:1660,y:470,r:2*Math.sin(t*1.5)});tg.style.opacity*=1;e.forEach((q,i)=>live(q,t,vi+.55+i*.08,z,[200,1000,1640][i],970));const g=(i,a)=>hop(t,a,.35,1,12);live(sh[0],t,vi+.7,z,540+18*Math.sin(t*.7),930,{up:g(0,pc+.2)});live(sh[1],t,vi+.78,z,760-14*Math.sin(t*.6+1),985,{up:g(1,pc+.5)});live(cw,t,vi+.85,z,1310+12*Math.sin(t*.5),975)}});
  scene('saving2',bt-.05,be+.3,s=>{
    const N=['baker','shoemaker','teacher'],X=[330,960,1590],sv=P_('saving')-.35,ov=P_('oven')-.45,e=N.map(n=>sp(s,n,n=='baker'?430:380)),J_=N.map(()=>jar(s,150,190,'#fff','#fff')),C=N.map(()=>[0,1].map(()=>coin(s,62,'$'))),O=N.map(()=>sp(s,'oveno',250,{flat:1})),h=tx(s,'Still saving up',960,90,104),c=page_(s,210,'Year 1',50),yr=t=>1+Math.floor(8.99*cl((t-bt-.5)/(be-bt-.7)));go(bt+.05,.5,...h.stop,90);for(let i=0;i<9;i++)ev(bt+.5+i*(be-bt-.7)/9,'tick');N.forEach((_,i)=>ev(ov+i*.1,'pop'));
    return t=>{const z=be;show(h,t,bt+.05,z);N.forEach((n,i)=>{live(e[i],t,bt+.1+i*.08,z,X[i]-150,960);put(J_[i],fade(t,bt+.2+i*.08,z),X[i]+60,865);const y=yr(t);C[i].forEach((q,k)=>put(q,(k?P(t,bt+.5+(5+i)*(be-bt-.7)/9,.3):fade(t,bt+.3+i*.08,z))*(1-P(t,z,.3)),X[i]+60+(k?24:-22),[922,912][k],1,k*30-12));at(O[i],X[i]+105,690,{o:fade(t,ov+i*.1,z)*.85,calm:1})});put(c,fade(t,bt+.3,z),190,270,1,-3);c.t.textContent='Year '+yr(t)}});
  // debt isn't the problem: promising faster than we bake is
  scene('faster2',be-.05,a0+.25,s=>{
    const OV=sp(s,'oven',520),BK=sp(s,'baker',500),SL=mid(s,'paper mid big','I owe you',360,200,'border-radius:24px;font-size:70px'),KT=mid(s,'',tick(OK,100),100,100),pr=wr+.05,bk=P_('bake')-.55,px=138,B_=loaves(s,6,82),O_=[...Array(12)].map((_,i)=>sp(s,'loafo',84,{flat:1,seed:i})),h0=tx(s,'Debt isn’t the problem',0,110,104),h1=tx(s,'Promising',0,300,110),h2=tx(s,'faster than we bake',0,650,110),X=i=>215+i*px,to=i=>pr+.15+1.05*Math.pow(i/11,.75),tb=i=>bk-.45+i*.32;[h0,h1,h2].forEach(h=>h.style.left='136px');go(be,.5,h0.stop[0]-(960-960)+136+h0.w/2,h0.stop[1],h0.stop[2],80);go(wr-.1,.3,X(0)-10,490,38,40);path(pr+.15,1.15,k=>{const t=pr+.15+k*1.15;let n=0;while(n<11&&t>to(n+1))n++;const a=n<11?cl((t-to(n))/(to(n+1)-to(n))):0;return{x:mix(X(0)-10,X(0)+70,cl(k*12))+(n+a)*px,y:490-18*Math.sin(Math.PI*a),r:38}});ev(be+.4,'pop');for(let i=0;i<12;i++)ev(to(i),'tick');[0,1,2,3].forEach(i=>ev(tb(i),'pop'));
    return t=>{const z=a0+.1;show(h0,t,be+.25,z);[OV,BK].forEach((e,i)=>live(e,t,be+.15+i*.1,wr-.05,[760,1180][i],940));put(SL,fade(t,be+.45,wr-.05),1530,620+5*Math.sin(t*1.3),mix(.9,1,P(t,be+.45,.4,back)),2);pop(KT,t,be+.95,wr-.05,{x:1690,y:520});show(h1,t,pr,z);show(h2,t,P_('faster')-.2,z);O_.forEach((e,i)=>at(e,X(i),540,{o:P(t,to(i),.15)*(1-P(t,z,.15)),calm:1}));B_.forEach((e,i)=>live(e,t,tb(i),z,X(i),920))}});
  /* ── how big, or what for? ────────────── */
  const dn=A('dont')-.3, wf=A('ask',2)-.3, mo=A('are')-.35, or=A('or')-.3;
  ground('ink',a0,.95,1803,490);go(a0-.4,.42,1803,490,50,0);ev(a0,'whoosh');
  scene('drown',a0-.05,wf+.3,s=>{
    const g=sp(s,'gov',620),wv=y=>{let d=`M-200 1200V${y}`;for(let x=-200;x<2200;x+=160)d+=`q40 -46 80 0t80 0`;return d+'V1200Z'},w1=svg(s,`<path d="${wv(640)}" fill="#46525c"/>`),w2=svg(s,`<path d="${wv(700)}" fill="#2f3a43"/>`),h=lab(s,'How big is it?',960,120,90,WHITE),dr=A('drowning')-.6,bi=A('big')-.5;go(a0+.1,.5,960,330,46,60);go(dn,.5,1560,250,46,80);ev(dr,'whoosh2');
    return t=>{const z=wf,k=P(t,dr,1.4,io);live(g,t,a0+.1,z-.22,960,mix(860,1010,k)+8*Math.sin(t*1.6),{r:-4*k+1.6*k*Math.sin(t*1.3)});const o=P(t,a0+.1,.4)*(1-P(t,z,.3));[w1,w2].forEach((w,i)=>{w.style.opacity=o;w.style.transform=`translate(${(i?1:-1)*(t*36%160)}px,${260-260*k*(i?.9:1)+12*Math.sin(t*1.7+i)}px)`});show(h,t,bi,z);h.style.opacity*=.8}});
  scene('whatfor',wf-.05,mo+.3,s=>{const q=quest(s,'What is it for?',960,400,200,WHITE);go(wf+.1,.55,...q.pt,120);ev(wf+.6,'pop');return t=>show(q,t,wf+.2,mo)});
  let WS;
  scene('which',mo-.05,m0+.25,s=>{
    const br=A('bread')-.5,pr=A('promises')-.6,pos=i=>{let r=0,k=i;while(k>=5-r){k-=5-r;r++}return[(k-(4-r)/2)*150,-r*98]},B_=loaves(s,15,96),D=loaves(s,15,100,'loafw'),h1=tx(s,'More bread',520,140,120,WHITE),h2=tx(s,'More promises',1400,140,120,WHITE);go(mo,.5,...h1.stop,80);go(or,.5,...h2.stop,140);WS=h2.stop;for(let i=0;i<15;i+=2){ev(br+i*.06,'pop');ev(pr+i*.06,'tick')}
    return t=>{const z=m0-.35;show(h1,t,mo,z);show(h2,t,or,z);B_.forEach((e,i)=>{const[x,y]=pos(i);live(e,t,br+i*.06,z,520+x,920+y)});D.forEach((e,i)=>{const[x,y]=pos(i);at(e,1400+x,922+y,{o:P(t,pr+i*.06,.2)*(1-P(t,z,.3)),calm:1})})}});
  /* ── your own loans ───────────────────── */
  {const M=(w,n)=>W('mine',w,n), ar=M('are')-.35, lu=M('or')-.3, co=M('a')-.4, hl=M('a',3)-.4, pa=M('pay')-.4, q0=S('pot'), Q=(w,n)=>W('pot',w,n), kp=Q('so')-.4, re=Q('the',2)-.4, fa=Q('their')-.35, gi=Q('so',2)-.35, s0=S('skill'), K=(w,n)=>W('skill',w,n), ic=K('inflation')-.35, an=K('and')-.35, pe=K('people')-.4;
  open('white',m0,...WS,40,{arc:0});label(m0+.3,'Something to take home');
  let YS,BD;
  // a debt looks dangerous until you ask it something
  scene('yourloan',m0-.05,ar+.3,s=>{
    const y=sp(s,'you',620),d=dark(s,620),h1=tx(s,'Your own loan',560,90,110),h2=tx(s,'You don’t have to be afraid',760,90,110),yo=M('you')-.3,af=M('afraid')-.5,ju=M('just')-.3;h1.style.left=h2.style.left='136px';const sx=h=>[h.stop[0]+136-parseFloat(h._l),h.stop[1],h.stop[2]];h1._l=560-h1.w/2;h2._l=760-h2.w/2;go(m0+.15,.5,...sx(h1),80);go(yo,.5,...sx(h2),80);ev(af+.1,'whoosh2');ev(ju+.1,'pop');
    return t=>{const z=ar,k=P(t,af,1,io),S_=mix(1,.36,k);show(h1,t,m0+.15,yo-.2);show(h2,t,yo+.12,z);put(d,P(t,m0+.05,.4)*(1-P(t,z,.3)),1380,945-310*S_+6*Math.sin(t*1.5),S_);live(y,t,m0+.1,z,mix(430,700,P(t,ju-.2,.7,io)),945,{r:-7*(1-k)+4*P(t,ju,.5),up:hop(t,ju-.2,.7,3,18)})}});
  // oven or lunch?
  scene('ovenorlunch',ar-.05,pa+.3,s=>{
    const XL=500,XR=1420,o=sp(s,'oven',560),l=sp(s,'lunch',430),q1=tx(s,'An oven',XL,70,120),q2=quest(s,'Or lunch?',XR,70,120),v=svg(s,`<path d="M960 90V1000" stroke="${INK}" stroke-width=4 stroke-dasharray="4 18" stroke-linecap=round opacity=.35 />`),jb=M('job')-.5,p1=sp(s,'you',470,{seed:2}),cp=sp(s,'book',150,{flat:1}),p2=sp(s,'doctor',560),gc=sp(s,'gradcap',170,{flat:1}),l1=lab(s,'a course',270,985,56),l2=lab(s,'a better job',745,985,56),arw=svg(s,`<path d="M455 600Q535 530 610 600" fill=none stroke="${INK}" stroke-width=8 stroke-linecap=round stroke-dasharray="2 22"/>`),be=sp(s,'beach',560),cr=M('credit')-.4,cd=mid(s,'',`<svg width=360 height=226 viewBox="0 0 360 226" style="display:block;overflow:visible;filter:drop-shadow(0 12px 16px #0004)"><defs><linearGradient id=cdg x1=0 y1=0 x2=1 y2=1><stop offset=0 stop-color="#1d5052"/><stop offset=1 stop-color="#0c2628"/></linearGradient></defs><rect width=360 height=226 rx=22 fill="url(#cdg)"/><rect x=32 y=70 width=58 height=44 rx=8 fill="#e9bd59"/><path d="M32 92H90M61 70V114" stroke="#b58a2c" stroke-width=3 /><g fill="#fff" font-family="Mono" font-size=27 font-weight=600 letter-spacing=-1><text x=32 y=158>4000 1234 5678 9010</text></g><text x=32 y=198 fill="#fff" opacity=.75 font-family="Outfit" font-size=22>CREDIT CARD</text><path d="M300 74a30 30 0 0 1 0 40M312 66a46 46 0 0 1 0 56" stroke="#fff" stroke-width=5 fill=none opacity=.8 stroke-linecap=round /></svg>`,360,226),ea=M('eaten')-.45,l3=lab(s,'a holiday',XR,985,56),l4=lab(s,'eaten. The bill is not',XR,985,56);
    go(ar+.05,.5,...q1.stop,90);go(lu,.5,...q2.pt,110);ev(ar+.25,'pop');ev(lu+.25,'pop');ev(co+.1,'pop');ev(jb+.2,'done');ev(hl+.1,'pop');ev(cr+.15,'key');ev(ea+.1,'whoosh2');
    return t=>{const z=pa,a=P(t,co,.6,io),b=P(t,hl,.6,io);show(q1,t,ar+.2,z);show(q2,t,lu,z);v.style.opacity=fade(t,lu-.2,z);
      const f1=1-P(t,co-.05,.35),f2=1-P(t,hl-.05,.35);live(o,t,ar+.1,z,XL,960,{o:f1});live(l,t,lu+.1,z,XR,930,{o:f2});
      live(cp,t,co+.15,z,270,880,{});live(p1,t,co+.05,z,270,935);live(gc,t,jb+.25,z,752,500);show(l1,t,co+.1,z);arw.style.opacity=fade(t,jb-.15,z)*.7;live(p2,t,jb,z,745,935);show(l2,t,jb+.05,z);
      const g=P(t,ea,.9,io);live(be,t,hl+.1,z,XR+60,935,{o:1-.0*g,s:1});be.b.style.opacity=1-.86*g;be.sh.style.opacity=1-g;put(cd,cl((t-cr)/.15)*(1-P(t,z,.3)),mix(1660,XR+40,g),mix(840,600,g),mix(.7,1,P(t,cr,.45,back))*mix(.8,1.25,g),mix(8,-4,g));show(l3,t,hl+.1,ea-.05);show(l4,t,ea+.1,z)}});
  // and what lunch costs when nothing is paid back
  scene('doubling',pa-.05,q0+.95,s=>{
    const V_=[1000,1200,1440,1728,2074],X=i=>400+i*280,K=.262,Y=900,an_=M('and',2)-.3,fo=M('years')-.1,h=tx(s,'Pay nothing back, at 20%',960,64,104),B_=V_.map((v,i)=>add('abs','',`left:${X(i)-105}px;width:210px;bottom:${1080-Y}px;border-radius:20px 20px 0 0;background:linear-gradient(150deg,${i?'#3a4047,#15171a':'#f4d487,#d9a63f'});box-shadow:0 14px 30px #0003`,s)),n=V_.map((v,i)=>tx(s,'$'+v.toLocaleString('en-US'),X(i),Y-v*K+22,60,i?WHITE:INK)),l=V_.map((_,i)=>lab(s,i?'Year '+i:'Today',X(i),Y+20,50)),T_=V_.map((_,i)=>i?an_+.1+(i-1)*(fo-an_-.1)/3.1:pa+.25),D=svg(s,`<path d="M${X(0)+120} ${Y-2000*K}H1700" fill=none stroke="${RED}" stroke-width=6 stroke-dasharray="4 20" stroke-linecap=round />`),dl=lab(s,'double',1770,Y-2000*K-34,58,RED);YS=[X(4),Y-2074*K-62,44];
    go(pa,.5,...h.stop,90);go(T_[1]-.45,.4,X(0),Y-1000*K-62,44,70);V_.forEach((v,i)=>{if(i)go(T_[i],.42,X(i),Y-v*K-62,44,90);ev(T_[i]+.3,i==4?'wrong':'tick')});
    return t=>{const z=1e9;show(h,t,pa+.25,z);V_.forEach((v,i)=>{const k=P(t,T_[i],.5),v0=i?V_[i-1]:0;B_[i].style.height=mix(v0,v,k)*K+'px';B_[i].style.opacity=cl((t-T_[i])/.1);show(n[i],t,T_[i]+.1,z);show(l[i],t,T_[i]-.1,z)});D.style.opacity=.8*P(t,an_+.2,.4);show(dl,t,M('doubles')-.3,z)}});
  /* ── your savings ─────────────────────── */
  open('teal',q0,...YS,44,{arc:0});
  // the number stays the same. What it buys does not
  scene('melt',q0-.05,kp+.3,s=>{
    const ph=phone(s,'Your savings',760),yr=Q('every')-.3,ml=Q('melt')-.3,h=tx(s,'The same number, less bread',1290,80,84,WHITE),L=loaves(s,12,118),D=loaves(s,12,122,'loafw'),X=i=>900+(i%4)*230,Y=i=>800-(i>>2)*205,c=page_(s,200,'Year 1',39);ph.set('$10,000');const LO=[11,10,9];
    go(q0+.15,.55,420,540+ph.by,ph.br,120);ev(q0+.3,'pop');LO.forEach((_,j)=>{ev(ml+.15+j*.45,'tick')});
    return t=>{const z=kp;put(ph,fade(t,q0+.05,z),420,540,mix(.94,1,P(t,q0+.05,.5)));show(h,t,ml-.2,z);L.forEach((e,i)=>{const j=LO.indexOf(i),g=j<0?0:P(t,ml+.15+j*.45,.6,io);live(e,t,Q('number')-.3+i*.03,z,X(i),Y(i),{o:1-g,sy:1-.35*g});at(D[i],X(i),Y(i)+2,{o:j<0?0:g*.8*(1-P(t,z,.3)),calm:1})});put(c,fade(t,ml-.1,z),1245,1055,1,-2);c.t.textContent='Year '+(1+3*LO.filter((_,j)=>t>ml+.15+j*.45).length)}});
  // what you need soon stays where it is safe
  scene('badmonths',kp-.05,re+.3,s=>{
    const so=Q('soon')-.5,en=Q('enough')-.35,bm=Q('bad')-.3,h1=tx(s,'What you’ll need soon',960,76,104,WHITE),h2=tx(s,'and a few bad months',960,76,104,WHITE),j=jar(s,430,546),C=[...Array(12)].map(()=>coin(s,96,'$')),P3=[0,1,2].map(i=>page_(s,300,['Bad<br>month','Bad<br>month','Bad<br>month'][i],58)),k3=[0,1,2].map(()=>mid(s,'',tick(OK,92),92,92)),pos=i=>[480+((i%4)-1.5)*88+(i>7?0:((i>>2)%2)*12),868-(i>>2)*90];
    go(kp+.05,.5,...h1.stop,90);go(en,.5,...h2.stop,80);for(let i=0;i<12;i+=2)ev(kp+.35+i*.12,'tick');[0,1,2].forEach(i=>{ev(en+.2+i*.16,'pop');ev(bm+.45+i*.22,'pop')});
    return t=>{const z=re;show(h1,t,kp+.2,en-.2);show(h2,t,en+.12,z);put(j,fade(t,kp+.1,z),480,660);C.forEach((e,i)=>{const a=kp+.35+i*.12,[x,y]=pos(i),k=P(t,a,.4,x=>x*x);put(e,cl((t-a)/.08)*(1-P(t,z,.3)),x,mix(330,y,k),1,i*31%40-20)});P3.forEach((e,i)=>live(e,t,en+.2+i*.16,z,1020+i*290,900,{r:-2+i*2}));k3.forEach((e,i)=>pop(e,t,bm+.45+i*.22,z,{x:1110+i*290,y:610}))}});
  // a tiny slice of very many
  scene('slices',re-.05,fa+.3,s=>{
    const KN=['bakery','factory','shop','house','bigbakery','hospital','school'],NX=14,NY=6,tn=Q('tiny')-.35,hu=Q('hundreds')-.35,B_=[...Array(NX*NY)].map((_,i)=>{const n=KN[(i*3+(i/NX|0)*2)%7];return sp(s,n,n=='school'?66:n=='factory'?72:86,{seed:i,shade:.2})}),pc=mid(s,'paper','',270,270,'border-radius:50%'),L=[...Array(NX*NY)].map((_,i)=>mid(s,'',`<svg width=34 height=34 viewBox="0 0 34 34" style="display:block"><path d="M3 30L17 3L31 30Q17 36 3 30Z" fill="#e9bd59" stroke="#fff6dc" stroke-width=2 stroke-linejoin=round /></svg>`,34,34)),h1=tx(s,'A tiny slice',330,80,104,WHITE),h2=tx(s,'of hundreds of companies',1240,80,104,WHITE),y=sp(s,'you',500),X=i=>760+(i%NX)*83,Y=i=>360+Math.floor(i/NX)*122;
    go(re+.05,.5,...h1.stop,90);go(hu,.5,...h2.stop,110);for(let i=0;i<10;i++){ev(re+.15+i*.06,'tick');ev(tn+.3+i*.16,'tick')}ev(tn+.2,'whoosh2');
    return t=>{const z=fa;show(h1,t,re+.25,z);show(h2,t,hu,z);live(y,t,re+.1,z,200,985);put(pc,fade(t,tn-.1,z),480,660);B_.forEach((e,i)=>live(e,t,re+.15+((i%NX)+(i/NX|0)*2)*.03,z,X(i),Y(i)));L.forEach((e,i)=>{const a=tn+.15+((i*37)%84)*.019,g=i*2.39996,r=10.5*Math.sqrt(i),[x,y_,p]=fly(t,a,.7,X(i),Y(i)-40,480+r*Math.cos(g),660+r*Math.sin(g),90);put(e,cl((t-a)/.1)*(1-P(t,z,.3)),x,y_,mix(1,.8,p),(g*57.3+90)*p)})}});
  // the price shakes. Over one bad year it only looks like a fall
  scene('years3',fa-.05,s0+.95,s=>{
    const f=x=>.14+.62*x+.10*Math.sin(x*9.5)+.045*Math.sin(x*23+1)-.20*Math.exp(-(((x-.30)/.045)**2))-.17*Math.exp(-(((x-.70)/.05)**2)),N=240,x0=.245,x1=.303,v=svg(s,`<path class=g fill=none stroke="#fff" stroke-width=3 opacity=.22 /><path class=c fill=none stroke="#fff" stroke-width=13 stroke-linejoin=round stroke-linecap=round />`),g=v.querySelector('.g'),p=v.querySelector('.c'),h1=tx(s,'Their prices fall, too',960,70,110,WHITE),h2=tx(s,'So give them years',960,70,110,WHITE),zo=t=>P(t,gi-.1,1.5,io),win=t=>{const k=zo(t);return[mix(x0,0,k),mix(x1,1,k)]},yr_=t=>{const k=zo(t);return[mix(.15,0,k),mix(.36,1,k)]},pt=(t,x)=>{const[a,b]=win(t),[c,d]=yr_(t);return[200+(x-a)/(b-a)*1520,930-(f(x)-c)/(d-c)*640]},hd=t=>mix(x0,x1,P(t,fa+.35,gi-fa-.5,io))+(1-x1)*P(t,gi+.1,1.35,io),l1=lab(s,'one bad year',960,975,60,WHITE),l2=lab(s,'many years',960,975,60,WHITE);
    YS=[...pt(1e9,1),46];go(fa,.35,...pt(fa,x0),46,60);path(fa+.35,s0-.42-fa-.35,k=>{const t=fa+.35+k*(s0-.42-fa-.35),[x,y]=pt(t,hd(t));return{x,y,r:46}});ev(fa+.5,'whoosh2');ev(gi-.3,'wrong');ev(gi,'whoosh');ev(gi+1.5,'done');
    return t=>{const z=1e9;show(h1,t,fa+.2,gi-.2);show(h2,t,gi+.1,z);show(l1,t,fa+.3,gi-.1);show(l2,t,gi+.3,z);const H=hd(t),[a]=win(t);let d='';for(let i=0;i<=N;i++){const x=mix(Math.max(0,a-.02),H,i/N),[X_,Y_]=pt(t,x);d+=(i?'L':'M')+X_.toFixed(1)+' '+Y_.toFixed(1)}p.setAttribute('d',d);p.style.opacity=P(t,fa+.2,.3);g.setAttribute('d',[0,1,2,3].map(i=>`M160 ${930-i*213}H1760`).join(''))}});
  /* ── the best oven ────────────────────── */
  open('sun',s0,...YS,46,{arc:0});
  scene('skills',s0-.05,an+.95,s=>{
    const o=sp(s,'oven',600),wh=K('what')-.35,N=['teacher','builder','baker','doctor','shoemaker'],I=['book','house','loaf','hospital','shoes'],IH=[150,200,130,190,130],X=i=>250+i*355,e=N.map(n=>sp(s,n,420)),q=I.map((n,i)=>sp(s,n,IH[i],{flat:1})),h1=tx(s,'The best oven you’ll ever own',960,66,110),h2=tx(s,'What you know how to do',960,66,110),h3=tx(s,'Inflation can’t melt it',960,66,110),C=[...Array(5)].map(()=>coin(s,120,'$'));BD=h3.stop;
    go(s0+.1,.5,...h1.stop,90);go(wh,.5,...h2.stop,80);go(ic,.5,...h3.stop,80);N.forEach((_,i)=>{ev(wh+.1+i*.1,'pop');ev(ic+.35+i*.1,'tick')});ev(ic+.9,'done');
    return t=>{const z=1e9,f=1-P(t,wh-.05,.35);show(h1,t,s0+.15,wh-.2);show(h2,t,wh+.12,ic-.2);show(h3,t,ic+.12,z);live(o,t,s0+.1,1e9,960,980,{o:f});e.forEach((p,i)=>live(p,t,wh+.1+i*.1,z,X(i),985,{up:hop(t,ic+.75+i*.06,.4,1,22)}));q.forEach((p,i)=>live(p,t,wh+.3+i*.1,z,X(i)+([0,0,0,0,0][i]),500,{up:hop(t,ic+.75+i*.06,.4,1,30)}));C.forEach((c,i)=>{const k=P(t,ic+.55+i*.1,.9,x=>x*x);put(c,P(t,ic-.1+i*.05,.25)*(1-k),X(i)+125,700+70*k,mix(1,.2,k),20*k)})}});
  // the night from before: the numbers leave, and in the morning somebody wants bread
  ground('ink',an,.9,...BD);ev(an,'whoosh');go(an+.02,.6,960,190,66,0);
  scene('night3',an-.05,pe+.95,s=>{const k=stars(s),v=street(s),di=K('disappeared')-.25;for(let i=0;i<5;i++)ev(di+.1+i*.12,'pop');return t=>{k.draw(t,1);v.draw(t,an,1e9,di,{still:1})}});
  ground('sun',pe,.9,960,190);ev(pe,'whoosh');
  scene('morning3',pe-.05,b0+.95,s=>{
    const v=street(s),N=['you','granny','builder','woman','kid','farmer'],e=N.map(n=>sp(s,n,PH[n]*.72)),br=K('bread')-.3,L=loaves(s,4,92);go(pe+.1,.9,1730,140,84,0);[0,1,2,3].forEach(i=>ev(br+i*.12,'pop'));
    return t=>{v.draw(t,pe,1e9,pe-9,{still:1});e.forEach((p,i)=>{const w=walk(t,pe+.15+i*.06,1.5,-120-i*130,1010-i*165,8,16);live(p,t,pe+.1,1e9,w.x,1040,{up:w.up,r:w.r})});L.forEach((p,i)=>live(p,t,br+i*.12,1e9,[1190,1300,1410,1300][i],[1040,1040,1040,962][i]))}});
  }
  /* ── and the blanket ──────────────────── */
  const te=B('still')-.3, bu=B('but')-.3, as=B('as')-.3, END=F.total;
  open('white',b0,960,560,50,{arc:40});
  scene('note2',b0-.05,te+.3,s=>{const n=note(s,{w:900});go(b0+.15,.5,960,540,38,110);return t=>put(n,fade(t,b0+.05,te),960,540+8*Math.sin(t*1.1),mix(.9,1,P(t,b0+.05,.6,back)),-3+.6*Math.sin(t*.9))});
  film('white','bed',te,bu+.3,track([[te,40],[bu+.3,96]]),{x:1198,y:444});ev(te,'whoosh');go(te+.05,.5,360,852,44,120);
  ground('white',bu,.8,360,852);ev(bu,'whoosh');
  scene('promise2',bu-.05,as+.3,s=>{const n=note(s,{w:1040,art:'billiou'}),c=lab(s,'a pretty good promise',960,850,76);go(bu+.1,.55,960+1040*.2185,480+1040*.4286*.062,12,210);ev(bu+.55,'pop');return t=>{put(n,fade(t,bu+.1,as),960,480,mix(.94,1,P(t,bu+.1,.6,back)),0);show(c,t,B('promise')-.4,as)}});
  // somebody is baking: the dot is the fire in the oven
  scene('baking',as-.05,END+1,s=>{
    const o=sp(s,'oven',640),b=sp(s,'baker',620),bk=B('baking')-.35,L=loaves(s,5,104),gl=mid(s,'','',520,520,'border-radius:50%;background:radial-gradient(closest-side,#ff8a3c88,#ff8a3c00)');const fx=806,fy=722;go(as+.1,.55,fx,fy,62,160);ev(as+.6,'pop');for(let i=0;i<5;i++)ev(bk+.1+i*.28,'pop');ev(bk+1.6,'done');
    return t=>{live(o,t,as+.05,1e9,800,930);live(b,t,as+.15,1e9,1300,960,{up:hop(t,bk,1.5,4,20)});put(gl,P(t,as+.6,.5)*(.8+.12*Math.sin(t*7)+.08*Math.sin(t*11)),fx,fy);L.forEach((e,i)=>{const a=bk+.1+i*.28,p=[[1560,960],[1740,960],[1600,866],[1745,868],[1668,774]][i],[x,y]=fly(t,a,.55,fx,fy+60,p[0],p[1],330);at(e,x,y,{o:cl((t-a)/.08),s:mix(.4,1,P(t,a,.5)),calm:t>a+.6?0:1})})}});
});
