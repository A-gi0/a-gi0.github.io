chapters.push(()=>{
  /* ── what holds it up? We do ──────────── */
  const b0=S('belief'), B=(w,n)=>W('belief',w,n), we=B('we')-.35, hi=B('historian')-.3, mo=B('most')-.35, al=B('everybody')-.45, tw=B('two')-.45, c0=S('card');
  open('sun',b0,661,329,40,{arc:0});
  // the note has nothing under it and sinks, until people carry it. More and more of them
  scene('holdsup',b0-.05,tw+.95,s=>{
    const q=quest(s,'What holds it up?',960,70,150),h1=tx(s,'The most successful story ever told',960,66,104),h2=lab(s,'Yuval Noah Harari, historian',960,196,46),n=note(s,{w:900}),H=386,
      C=['teacher','farmer','you','baker','granny'].map((k,i)=>[k,612+i*174]),M=['woman','builder','minister','shoemaker','kid','hired','you','farmer','doctor','granny'].map((k,i)=>[k,i<5?440-i*112:1480+(i-5)*112,i<5?-1:1]),
      far=M.map(([k],i)=>sp(s,k,(k=='kid'?235:k=='doctor'?330:PH[k]*.98),{seed:i})),e=C.map(([k],i)=>sp(s,k,330,{seed:i+20})),Y=1000,top=Y-330;
    go(b0+.15,.5,...q.pt,90);go(hi,.5,...h1.stop,90);ev(we+.35,'pop');[0,1,2,3,4].forEach(i=>ev(we+i*.06,'tick'));M.forEach((_,i)=>ev(al+.1+(i%5)*.13,'tick'));ev(al+.9,'done');
    return t=>{iris(s,t,b0,.95,661,329);const z=1e9,k=P(t,b0+.5,we-b0-.3,x=>x*x),c=P(t,we+.05,.55,back),w=.5*Math.sin(t*1.7)*(1-c),wave=x=>hop(t,al+.55+Math.abs(x-960)/1500,.42,1,26);
      show(q,t,b0+.15,we-.05);show(h1,t,hi,z);show(h2,t,hi+.35,z);h2.style.opacity*=.72;
      const y=mix(mix(470,700,k),top-H/2+14,c)-wave(960);put(n,P(t,b0+.2,.4),960,y,mix(.92,1,P(t,b0+.2,.6)),mix(3*Math.sin(t*1.5)+5*k,.5*Math.sin(t*.9),c));
      e.forEach((p,i)=>{const u=P(t,we+i*.05,.45,back);at(p,C[i][1],Y+(1-u)*520,{o:cl((t-we-i*.05)/.08),up:wave(C[i][1])})});
      far.forEach((p,i)=>{const[,x,d]=M[i],a=al-.35+(i%5)*.12,g=walk(t,a,1.0,x+d*760,x,5,20);at(p,g.x,Y+(i%2?-34:16),{o:cl((t-a)/.1),up:g.up+wave(x),r:g.r})});n.style.zIndex=2;e.forEach(p=>p.style.zIndex=3)}});
  /* ── two people who agree about nothing ─ */
  const re=B('religion')-.3, po=B('politics')-.3, fo=B('football')-.3, bu=B('but')-.35, ty=B('twenty')-.35, ag=B('agree')-.35;
  ground('white',tw,.95,960,200);ev(tw,'whoosh');
  scene('argue',tw-.05,c0+.95,s=>{
    const a=sp(s,'farmer',560),b=sp(s,'minister',560),XA=330,XB=1590,Y=1000,TP=Y-560-30,Q_=[['Religion?',re],['Politics?',po],['Football?',fo]].map(([w,t],i)=>[quest(s,w,960,380,170),t]),n=note(s,{w:760}),yes=(x,g)=>says(s,g?'Yes!':'No!',230,120,72,x<960?30:-30,86),A=[yes(XA,1),yes(XA,0),yes(XA,1),yes(XA,1)],B_=[yes(XB,0),yes(XB,1),yes(XB,0),yes(XB,1)],T_=[re,po,fo,ag],E_=[po,fo,bu,c0-.4];
    go(tw+.1,.5,960,200,44,60);Q_.forEach(([q,t])=>{go(t,.4,...q.pt,70);ev(t+.3,'pop');ev(t+.55,'wrong')});go(bu,.5,960,800,44,60);ev(ty+.1,'whoosh2');ev(ag+.15,'done');
    return t=>{iris(s,t,tw,.95,960,200);const z=c0-.35;[[a,XA,1],[b,XB,-1]].forEach(([e,x,d])=>{const ar=T_.slice(0,3).reduce((m,u)=>m+hop(t,u+.25,.35,1,20),0),k=fade(t,re,ty);live(e,t,tw+.2+(d<0?.08:0),z,x,Y,{up:ar+hop(t,ag+.1,.5,1,44),r:-d*5*k+d*3*P(t,ag,.4)})});
      Q_.forEach(([q,u],i)=>show(q,t,u,i<2?Q_[i+1][1]-.12:bu-.05,{d:.35,od:.2}));
      A.forEach((e,i)=>think_(e,t,T_[i]+.22,E_[i]-.08,XA+40,TP));B_.forEach((e,i)=>think_(e,t,T_[i]+.3,E_[i]-.08,XB-40,TP));
      const k=P(t,ty,.55,back);put(n,cl((t-ty)/.12)*(1-P(t,z,.3)),960,520+70*(1-k),mix(.7,1,k),1.2*Math.sin(t*1.1))}});
  /* ── a gift card for other people's work ─ */
  const C=(w,n)=>W('card',w,n), th=C('think')-.4, nc=C('it')-.35, yc=C('its')-.3, mn=C('and')-.45, fx=C('you',4)-.45, v0=S('bank');
  let ST;
  open('teal',c0,960,800,44,{arc:0});
  scene('giftcard',c0-.05,fx+.95,s=>{
    const q=quest(s,'What do you really have?',960,90,130,WHITE),h1=tx(s,'A gift card',960,90,130,WHITE),h2=tx(s,'A promised coffee',960,90,130,WHITE),h3=tx(s,'A gift card for other people’s work',960,62,104,WHITE),n=note(s,{w:900}),W0=700,H0=441,
      g=mid(s,'',`<div class="abs big" style="left:52px;top:46px;font-size:74px">Gift card</div><div class="abs" style="left:54px;top:134px;font-size:38px;font-weight:460;opacity:.75">The corner café</div><div class="abs" style="left:52px;bottom:38px;font:600 92px Mono;letter-spacing:-.07em">$20</div><img src="art/coffee.png" style="position:absolute;right:54px;top:42px;height:358px">`,W0,H0,`border-radius:38px;background:linear-gradient(150deg,#f3cf7c,#d79a35);color:${INK};box-shadow:inset 0 2px 0 #fff8,0 26px 54px #0006;overflow:hidden`),
      cf=sp(s,'coffee',560),cw=sp(s,'coffeew',580,{flat:1}),no=mid(s,'',cross(RED,130),130,130),N=['baker','builder','teacher','doctor','you'],I=['loaf','house','book','hospital','scissors'],IH=[120,180,130,170,170],X=i=>300+i*330,e=N.map((k,i)=>sp(s,k,PH[k]?PH[k]*.95:400,{seed:i})),o=I.map((k,i)=>sp(s,k,IH[i],{flat:1,seed:i}));ST=h3.stop;
    go(c0+.15,.5,...q.pt,90);go(th,.5,...h1.stop,90);go(yc,.5,...h2.stop,90);go(mn+.1,.5,...h3.stop,90);ev(c0+.3,'pop');ev(th+.1,'whoosh2');ev(nc+.1,'pop');ev(C('isnt')+.05,'wrong');ev(yc+.25,'whoosh2');ev(mn+.1,'whoosh2');ev(mn+.55,'done');N.forEach((_,i)=>ev(mn+.9+i*.12,'pop'));
    return t=>{iris(s,t,c0,.95,960,800);const z=1e9,f=P(t,th,.5,io),b=P(t,mn,.7,io),l=P(t,nc,.55,io),Y=mix(620,400,b),x=mix(mix(960,560,l),960,b),sc=mix(1,.8,b);
      // the note turns over and is a gift card, and later the other way round
      const r=f*180+b*180,c=Math.cos(r*Math.PI/180),card=c<0;put(n,cl((t-c0-.1)/.2)*(card?0:1),x,Y+6*Math.sin(t*1.1),1,0);n.style.transform+=` scale(${(Math.abs(c)||.001)*sc},${sc})`;put(g,card?1:0,x,Y+6*Math.sin(t*1.1),1,0);g.style.transform+=` scale(${Math.max(.001,Math.abs(c))*sc},${sc})`;
      show(q,t,c0+.15,th-.2);show(h1,t,th+.12,yc-.2);show(h2,t,yc+.12,mn-.1);show(h3,t,mn+.25,z);
      const d=P(t,yc+.1,.6,io);live(cf,t,nc,mn-.05,1390,930,{o:1-d,up:hop(t,nc+.2,.4,1,26)});at(cw,1390,942,{o:d*(1-P(t,mn-.05,.3)),calm:1,s:mix(.96,1,d)});pop(no,t,C('isnt')-.1,yc+.05,{x:1620,y:420});
      e.forEach((p,i)=>live(p,t,mn+.55+i*.12,z,X(i),1040,{up:hop(t,C('work')-.1+i*.05,.4,1,20)}));o.forEach((p,i)=>{const u=mn+.85+i*.12;live(p,t,u,z,X(i)+105,1040-e[i].h-4+(i==1||i==3?40:30))})}});
  // a roof here, a dinner there
  ground('white',fx,.95,...ST);ev(fx,'whoosh');
  scene('roof',fx-.05,v0+.95,s=>{
    const an=C('another')-.5,ck=C('cooks')-.4,di=C('dinner')-.3,h=sp(s,'house',560),me=sp(s,'you',330),st=sp(s,'woman',420),n=note(s,{w:250}),v=svg(s,`<path d="M960 190V1000" stroke="${INK}" stroke-width=4 stroke-dasharray="4 18" stroke-linecap=round opacity=.35 />`),me2=sp(s,'you',470),co=sp(s,'baker',560),pl=sp(s,'lunch',250,{flat:1}),l1=tx(s,'You work for a stranger',480,76,76),l2=tx(s,'A stranger works for you',1440,76,76),pay=C('roof')+.35;
    for(let i=0;i<4;i++)ev(fx+.45+i*.3,'tick');ev(pay+.1,'whoosh2');ev(an+.55,'whoosh2');ev(di+.1,'whoosh2');ev(di+.6,'done');go(fx+.15,.5,...l1.stop,40);go(an+.05,.55,...l2.stop,70);
    return t=>{iris(s,t,fx,.95,...ST);const z=1e9,ham=t>fx+.4&&t<pay?Math.abs(Math.sin((t-fx)*10.5))*14:0;live(h,t,fx+.1,z,330,960);live(me,t,fx+.2,z,345,575,{up:ham,r:-ham*.3});live(st,t,fx+.3,z,760,980,{up:hop(t,pay,.4,1,26)});show(l1,t,fx+.2);show(l2,t,an);v.style.opacity=P(t,an-.1,.4);
      live(me2,t,an,z,1180,980,{up:hop(t,di+.55,.5,1,34)});live(co,t,an+.1,z,1690,980,{up:hop(t,an+1.0,.4,1,24)});
      // the note goes from the stranger to you, and from you to the cook
      const[x1,y1]=fly(t,pay,.6,700,690,480,500,80),[x2,y2]=fly(t,an+.45,.7,1230,640,1600,620,140),b=t>an+.2,o=b?cl((t-an-.3)/.15)*(1-P(t,an+1.1,.2)):cl((t-pay+.2)/.15)*(1-P(t,an-.1,.25));put(n,o,b?x2:x1,b?y2:y1,1,(b?4:-5)+2*Math.sin(t*3));
      const[u,w]=fly(t,di,.65,1590,760,1390,830,150);at(pl,u,w,{o:cl((t-di)/.1),calm:1})}});
  /* ── and the money in your bank? ──────── */
  const V=(w,n)=>W('bank',w,n), n0=V('theres',2)-.35, br=V('in',2)-.4, l0=S('owes');
  const z0=1.34,zz=t=>z0+.16*cl((t-v0)/(n0-v0));film('white','vault',v0,n0+.35,track([[v0,92],[n0+.4,120]]),{x:960,y:420,zoom:0,d:.9});ev(v0,'whoosh');label(v0+.3,'Where is your money?');
  grounds.at(-1).e.firstChild.style.transformOrigin='940px 540px';draws.push(t=>{if(t>=v0&&t<n0+1)grounds.find(g=>g.t==v0).e.firstChild.firstChild.style.transform=`scale(${zz(t)})`});
  {const q=chain([960,420,40],[[v0+.25,.6,[640,850,42],-90],[V('theres')-.05,.55,[940,668,34],-150],[V('drawer')-.2,.42,[800,583,28],-90],[V('with')-.05,.42,[985,494,28],-70],[V('name')-.05,.45,[860,395,28],-90]]);go(v0-.38,.36,960,420,40,60);path(v0,n0-.4-v0,k=>{const t=v0+k*(n0-.4-v0),[x,y,r]=q(t),z=mix(1,zz(t),P(t,v0+.1,.7));return{x:940+(x-940)*z,y:540+(y-540)*z,r:r*mix(1,1.18,P(t,v0+.3,.5))}});[V('drawer')+.2,V('with')+.35,V('name')+.4].forEach(a=>ev(a,'tick'))}
  open('teal',n0,960,789,30);
  scene('screen',n0-.05,br+.9,s=>{
    const A=phone(s,'Your account',640),me=sp(s,'you',560),nu=V('number')-.25,f=(x,t,a)=>{const k=cl((t-a)/.5),d=[...x];return'$'+d.map((c,i)=>/\d/.test(c)?k*d.length>i?c:String(Math.floor(rnd(Math.floor(t*22)+i*7)*10)):c).join('')},h=tx(s,'A number on a screen',960,66,104,WHITE);for(let i=0;i<7;i++)ev(nu+i*.07,'key');
    return t=>{iris(s,t,n0,.95,960,789);const i=P(t,n0+.05,.5,back);put(A,cl((t-n0-.05)/.12),960,520,mix(.9,1,i));A.set(t<nu?'':f('2,418.07',t,nu));live(me,t,n0+.25,1e9,400,930,{up:hop(t,nu+.3,.4,1,30)})}});
  // three in a hundred
  open('sun',br,960,789,27,{arc:0});
  scene('hundred',br-.05,l0+.95,s=>{
    const h=tx(s,'Every £100 in Britain',960,80,96),a=tx(s,'3 you can hold',470,880,84),b=tx(s,'97 are only numbers',1330,880,84),C=[...Array(100)].map((_,i)=>{const x=124+(i%20)*88,y=300+Math.floor(i/20)*112,c=coin(s,76,'£1'),n=i<3?null:mid(s,'mid','1',70,84,'border-radius:16px;background:linear-gradient(160deg,#2b3036,#121417);color:#fff;font:600 44px Mono');return{x,y,c,n,d:(i%20)*.018+Math.floor(i/20)*.03}}),no=V('three')-.15,al=V('all')-.3;
    go(br+.35,.5,...h.stop,90);go(no,.5,...a.stop,140);go(al,.5,...b.stop,120);for(let i=0;i<8;i++){ev(br+.35+i*.06,'tick');ev(al+.1+i*.06,'key')}ev(no+.45,'pop');
    return t=>{iris(s,t,br,.95,960,789);show(h,t,br+.15);show(a,t,no);show(b,t,al);C.forEach((q,i)=>{const e=br+.3+q.d,o=cl((t-e)/.1),k=P(t,al+.05+q.d,.36,lin),s=mix(.5,1,P(t,e,.4,back)),y=q.y-(i<3?hop(t,no+i*.08,.45,1,40):0);q.c.style.opacity=i<3||k<.5?o:0;q.c.style.transform=`translate(${q.x}px,${y}px) scale(${s*(i<3?1:Math.max(.001,1-2*k))},${s})`;if(i<3&&t>al)q.c.style.boxShadow='0 0 0 7px #e4311f,0 10px 18px #0003';else if(i<3)q.c.style.boxShadow='';if(q.n){q.n.style.opacity=k>=.5?1:0;q.n.style.transform=`translate(${q.x}px,${q.y}px) scale(${Math.max(.001,2*k-1)},1)`}})}});
  /* ── the number is a promise, too ─────── */
  const O=(w,n)=>W('owes',w,n), pr=O('its')-.35, ow=O('its',2)-.35, li=O('like')-.4, p0=S('plan');
  open('white',l0,960,300,40,{arc:60});
  scene('owes',l0-.05,p0+.95,s=>{
    const q=quest(s,'What is that number?',960,66,120),h1=tx(s,'A promise, too',960,66,120),h2=tx(s,'What the bank owes you',960,66,120),h3=tx(s,'The bank’s own gift card',960,66,120),A=phone(s,'Your account',620),me=sp(s,'you',520),bk=sp(s,'bank',560),ar=svg(s,`<path d="M1290 560H1120" fill=none stroke="${INK}" stroke-width=9 stroke-linecap=round stroke-dasharray="2 24" opacity=.55 />`),
      g=mid(s,'',`<div class="abs big" style="left:44px;top:38px;font-size:64px;white-space:nowrap">Gift card</div><div class="abs" style="left:46px;top:114px;font-size:35px;font-weight:460;opacity:.75;white-space:nowrap">from your bank</div><div class="abs" style="left:42px;bottom:34px;font:600 76px Mono;letter-spacing:-.07em">$2,418.07</div><img src="art/bank.png" style="position:absolute;right:36px;top:36px;height:130px">`,600,378,`border-radius:34px;background:linear-gradient(150deg,#f3cf7c,#d79a35);color:${INK};box-shadow:inset 0 2px 0 #fff8,0 22px 46px #0004;overflow:hidden`);A.set('$2,418.07');
    go(l0+.15,.5,...q.pt,90);go(pr,.5,...h1.stop,80);go(ow,.5,...h2.stop,80);go(li+.1,.5,...h3.stop,80);ev(l0+.3,'pop');ev(ow+.15,'whoosh2');ev(ow+.55,'pop');ev(li+.1,'whoosh2');ev(li+.55,'done');
    return t=>{iris(s,t,l0,.95,960,300);const z=1e9;show(q,t,l0+.2,pr-.2);show(h1,t,pr+.12,ow-.2);show(h2,t,ow+.12,li-.1);show(h3,t,li+.22,z);live(me,t,l0+.25,z,330,990,{up:hop(t,pr+.1,.4,1,26)+hop(t,li+.5,.45,1,34)});live(bk,t,ow,z,1560,950);ar.style.opacity=P(t,ow+.35,.4)*(1-P(t,li-.1,.3));ar.style.clipPath=`inset(0 0 0 ${mix(1300,1100,P(t,ow+.35,.5,io))}px)`;
      const f=180*P(t,li,.65,io),c=Math.cos(f*Math.PI/180);put(A,cl((t-l0-.05)/.15)*(c>0?1:0),860,640,mix(.92,1,P(t,l0+.05,.5,back)));A.style.transform+=` scaleX(${Math.max(.001,c)})`;put(g,c<=0?1:0,860,630+6*Math.sin(t*1.2),1);g.style.transform+=` scaleX(${Math.max(.001,-c)})`}});
});
