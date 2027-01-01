chapters.push(()=>{
  const GOLD='linear-gradient(150deg,#f6dc8f,#dca92c 60%,#b9831c)',SILV='linear-gradient(150deg,#fff,#c9cdd1 60%,#9ea4aa)';
  /* ── metal ────────────────────────────── */
  const m0=S('metal'), M=(w,n)=>W('metal',w,n), a0=M('but')-.3, r0=M('rare')-.55, p0=S('price');
  open('white',m0,960,600,84,{arc:0}); label(m0+.3,'Money');
  scene('metal',m0-.05,a0+.3,s=>{
    const I=[['shells',300,430,'Shells',M('shells')],['shells',300,960,'Salt',M('salt')],['cow',360,1490,'Cattle',M('cattle')]].map(([n,h,x,w,t],i)=>{const e=sp(s,n,h);if(i<2){e.b.style.clipPath=i?'inset(-5% -5% 40% 44%)':'none'}return{e,x,t,l:lab(s,w,x,905,56)}});
    // the salt stands next to the shells in one picture: each shows its own half
    I[0].e.b.style.clipPath='polygon(0 0,42% 0,42% 62%,100% 62%,100% 100%,0 100%)';I[1].e.b.style.clipPath='polygon(42% 0,100% 0,100% 61%,42% 61%)';
    I.forEach(q=>ev(q.t-.1,'pop'));go(m0+.3,.5,960,250,50,120);
    return t=>{const b=a0;live(I[0].e,t,I[0].t-.2,b,I[0].x+30,860);live(I[1].e,t,I[1].t-.2,b,I[1].x-50,980);live(I[2].e,t,I[2].t-.2,b,I[2].x,860);I.forEach(q=>show(q.l,t,q.t-.1,b))}});
  scene('gold',a0-.05,r0+.25,s=>{
    const si=M('silver'),go_=M('gold'),ro=M('rot')-.35,S1=[...Array(7)].map((_,i)=>coin(s,200,'',SILV)),S2=[...Array(7)].map((_,i)=>coin(s,200,'',GOLD)),f=sp(s,'fish',230),n1=tx(s,'It doesn’t rot',960,150,120),fl=svg(s,[...Array(3)].map(()=>`<circle r=6 fill="${INK}"/>`).join('')),F=[...fl.querySelectorAll('circle')];
    S1.forEach((_,i)=>ev(si-.3+i*.07,'tick'));S2.forEach((_,i)=>ev(go_-.3+i*.07,'tick'));ev(ro+.9,'wrong');go(a0-.05,.5,960,300,50,40);go(ro-.05,.5,1340,230,46,40);
    return t=>{const b=r0,sh=P(t,ro,.5,io);S1.forEach((e,i)=>{const k=P(t,si-.4+i*.07,.34);put(e,cl((t-si+.4-i*.07)/.1)*(1-P(t,b,.3)),mix(700,560,sh)+((i*37)%13-6),mix(300,820-i*34,k),1,(i*23)%9-4);e.style.zIndex=i});
      S2.forEach((e,i)=>{const k=P(t,go_-.4+i*.07,.34);put(e,cl((t-go_+.4-i*.07)/.1)*(1-P(t,b,.3)),mix(1220,830,sh)+((i*29)%13-6),mix(300,820-i*34,k),1,(i*31)%9-4);e.style.zIndex=i});
      const d=P(t,ro+.35,1.1,io);at(f,1370,860,{o:fade(t,ro,b),r:0,calm:1});f.b.style.transform=`rotate(${180*d}deg) translateY(${0}px)`;f.b.style.transformOrigin='50% 50%';f.b.style.filter=`brightness(${1-.16*d}) sepia(${.35*d})`;show(n1,t,ro,b);
      F.forEach((c,i)=>{const a=t*(3.1+i)+i*2;c.setAttribute('cx',1370+150*Math.cos(a)+40*Math.sin(a*2.3));c.setAttribute('cy',700+50*Math.sin(a*1.7));c.style.opacity=P(t,ro+.9,.3)*(1-P(t,b,.3))})}});
  scene('rare',r0-.05,p0+.25,s=>{
    const wh=M('wheelbarrow')-.75,bu=M('buy')-.1,ho=['house','bakery','shop','house'].map((n,i)=>sp(s,n,[330,420,390,330][i],{seed:i})),X=[1010,1270,1530,1770],bw=sp(s,'barrow',300),y=sp(s,'farmer',380),tg=X.map(()=>{const e=tag(s,170,104,46);e.set('Sold');return e}),n=tx(s,'And it’s rare',960,120,120),x=mid(s,'',cross(RED,170),170,170);
    go(r0,.5,1310,200,46,40);ev(wh+.1,'whoosh2');X.forEach((_,i)=>ev(bu+i*.16,'tick'));const no=p0-.95;ev(M('village')+.1,'wrong');go(no-.3,.45,960,960,40,40);
    return t=>{const z=p0-.35,w=walk(t,wh,bu-wh+.2,-260,520,5,16);ho.forEach((e,i)=>live(e,t,r0+.1+i*.06,z,X[i],870));live(y,t,wh,z,w.x-205,905,{up:w.up,r:3});live(bw,t,wh,z,w.x+70,920,{r:w.r*.4});show(n,t,M('rare')-.15,wh-.1);
      tg.forEach((e,i)=>pop(e,t,bu-.1+i*.16,z,{x:X[i],y:500-(i==1?70:i==2?40:0),r:2*Math.sin(t*2.2+i)}));pop(x,t,M('village')+.05,z,{x:520,y:520})}});
  /* ── everything gets a price ──────────── */
  const Q=(w,n)=>W('price',w,n), ps=Q('everything')-.35, k0=S('paper');
  ground('white',p0,0,0,0);
  scene('price',p0-.05,ps+.3,s=>{
    const you=sp(s,'you',400),g=sp(s,'granny',405),sm=sp(s,'shoemaker',392),sh=sp(s,'sheep',240),so=sp(s,'shoes',130,{flat:1}),s1=Q('sell')-.2,s2=Q('buy')-.3;
    // the dot is the coin now: from granny to you, and on to the shoemaker
    go(p0-.05,.5,410,560,36,120);go(s1,.6,790,560,36,130);ev(s1+.5,'pop');go(s2+.1,.6,1390,560,36,150);ev(s2+.6,'pop');ev(s1,'whoosh2');
    return t=>{const z=ps;live(g,t,p0+.05,z,320,900,{up:hop(t,s1+.1,.4,1,26)});live(you,t,p0+.12,z,900,900,{up:hop(t,s1+.5,.4,1,26)+hop(t,s2+.7,.4,1,30)});live(sm,t,p0+.2,z,1500,900,{up:hop(t,s2+.55,.4,1,26)});
      const a=walk(t,s1+.1,.75,1110,540,3,26);live(sh,t,p0+.25,z,a.x,925,{up:a.up,fx:-1});const[x,y]=fly(t,s2+.25,.6,1710,860,1110,905,170);at(so,x,y,{o:fade(t,p0+.3,z),calm:1})}});
  scene('tags',ps-.05,k0+.25,s=>{
    const I=[['loaf',150,300,'$1'],['fish',190,660,'$2'],['shoes',190,1060,'$5'],['offended',420,1560,'$9']],e=I.map(([n,h,x,p],i)=>{const q=sp(s,n,h),l=tag(s,i==3?230:180,i==3?140:112,i==3?92:72);l.set(p);return{q,l,x,h,t:i==3?Q('even')-.15:Q('everything')-.25+i*.14}});e.forEach(q=>ev(q.t+.28,'tick'));
    go(ps-.05,.5,1560,300,24,90);const sh=Q('sheep')-.05;ev(sh+.1,'pop');
    return t=>{const z=k0-.35;e.forEach(({q,l,x,h,t:a},i)=>{live(q,t,i==3?ps+.05:a-.1,z,x,880,{up:i==3?hop(t,sh+.1,.35,1,18):0});pop(l,t,a+.15,z,{x,y:i==3?300:880-h-210,r:3*Math.sin(t*2+i)})})}});
  /* ── a strong door and a receipt ──────── */
  const K=(w,n)=>W('paper',w,n), lf=K('left')-.4, pa=K('soon')-.25, tp=K('thats')-.25, b0=S('bearer');
  ground('white',k0,0,0,0);
  const rc=(s,w=300)=>{const e=mid(s,'paper',`<div class="abs big" style="left:0;right:0;top:${w*.1}px;text-align:center;font-size:${w*.17}px">Receipt</div>${[0,1].map(i=>`<div class=abs style="left:${w*.13}px;right:${w*.13}px;top:${w*(.38+i*.12)}px;height:${w*.022}px;border-radius:9px;background:#17191c30"></div>`).join('')}<div class="abs" style="left:${w*.13}px;top:${w*.6}px;font-size:${w*.13}px;font-weight:560">10 gold</div>`,w,w*.84,`border-radius:${w*.05}px`);return e};
  scene('vault',k0-.05,pa+.3,s=>{
    const bk=sp(s,'bank',600),bn=sp(s,'banker',400),you=sp(s,'you',400),C=[...Array(8)].map(()=>coin(s,130,'',GOLD)),r=rc(s,280),hv=K('heavy'),st=K('steal'),re=K('receipt')-.3,wk=lf,cx=1330,x1=850;
    C.forEach((_,i)=>ev(lf+.45+i*.07,'tick'));go(k0-.05,.5,1560,220,40,80);ev(re+.1,'whoosh2');ev(K('receipt')+.1,'done');const seal=t=>{const[x,y]=fly(t,re,.6,cx-60,640,x1+230,520,110);return[x+82,y+72]};go(re-.35,.35,...seal(re),22,60);path(re,.62,k=>{const[x,y]=seal(re+k*.62);return{x,y,r:22}});
    return t=>{const z=pa,w=walk(t,lf,.6,420,x1,2,24),wb=3*Math.sin(t*5.5)*fade(t,hv-.2,lf);live(bk,t,k0+.05,z,cx+60,900);live(bn,t,k0+.2,z,1700,925,{up:hop(t,re,.4,1,22)});live(you,t,k0+.12,z,w.x,925,{up:w.up+hop(t,re+.5,.4,1,26),r:wb+w.r,sy:mix(1,.93,fade(t,hv-.2,lf))});
      C.forEach((e,i)=>{const u=lf+.35+i*.07,[x,y,p]=fly(t,u,.45,w.x+((i*17)%9-4)+wb*(5+i*.9),500-i*24,cx+55,700,150),a=k0+.35+i*.05;put(e,cl((t-a)/.1)*(1-P(t,u+.32,.13)),x,y-(1-cl((t-a)/.25))*80,mix(1,.35,p),wb);e.style.zIndex=i+2});
      const[x,y]=fly(t,re,.6,cx-60,640,x1+230,520,110);put(r,cl((t-re)/.12)*(1-P(t,z,.3)),x,y,mix(.5,1,P(t,re,.5)),4)}});
  scene('pass',pa-.05,b0+.25,s=>{
    const A=['you','baker','shoemaker','farmer','woman'],X=[250,605,960,1315,1670],e=A.map(n=>sp(s,n,PH[n]*1.12)),r=rc(s,210),n=note(s,{w:640,size:120,n:10,txt:'$10',css:'background:#fff'}),J=.5,g0=pa+.45;
    const pos=t=>{const k=cl((t-g0)/J,0,4),i=Math.min(3,Math.floor(k)),p=io(cl((k-i)*1.2));return[mix(X[i],X[i+1],p),400-90*Math.sin(Math.PI*p)]};for(let i=0;i<4;i++)ev(g0+i*J+.28,'pop');
    go(pa-.05,.45,X[0]+62,400+55,16,90);path(g0,4*J,k=>{const[x,y]=pos(g0+k*4*J);return{x:x+62,y:y+55,r:16}});const me=tp+.05;go(me,.55,960+176,400-62,26,70);ev(me+.1,'whoosh2');ev(K('money')+.05,'done');
    return t=>{const z=b0-.35,f=P(t,me,.5,io),[x,y]=pos(t);e.forEach((q,i)=>live(q,t,pa+.02+i*.05,z,X[i],930,{up:hop(t,g0+(i-1)*J+.25,.35,1,i?26:0)}));put(r,fade(t,pa+.1,me+.18),mix(x,960,f),mix(y,400,f),mix(1,1.7,f),3*Math.sin(t*2)*(1-f));put(n,P(t,me+.16,.22)*(1-P(t,z,.3)),mix(1500,960,f),mix(330,400,f),mix(.4,1,f),mix(6,0,f)+.5*Math.sin(t))}});
  /* ── I promise to pay the bearer ──────── */
  const B=(w,n)=>W('bearer',w,n), by=B('but')-.3, as=B('ask')-.3, n0=S('number');
  ground('white',b0,0,0,0);
  scene('gone',b0-.05,by+.3,s=>{const C=[...Array(8)].map(()=>coin(s,190,'',GOLD)),go_=B('gone')-.35;go(b0-.05,.5,960,960,44,40);ev(go_+.1,'whoosh');
    return t=>{C.forEach((e,i)=>{const k=P(t,go_+(7-i)*.05,.5,x=>x*x),a=b0+.05+i*.03;put(e,cl((t-a)/.1)*(1-P(t,go_+(7-i)*.05+.3,.2)),960+((i*37)%15-7)+k*((i%2?1:-1)*500),780-i*36-k*700,1,k*80);e.style.zIndex=i})}});
  scene('bearer',by-.05,n0+.25,s=>{
    const o={w:1000,n:10,txt:'£10',size:130,sub:'I promise to pay the bearer on demand<br>the sum of ten pounds',suby:236},n=note(s,o),m=note(s,o),ho=mid(s,'mid','',1200,330,`border-radius:34px;background:linear-gradient(160deg,#f6f4f0,#d9d5cd);box-shadow:0 18px 40px #0003`),T=tx(ho,'Bank of England',600,126,80);add('abs','',`left:60px;right:60px;top:40px;height:26px;border-radius:13px;background:#17191c`,ho);
    const pr=B('promise')-.1,in_=as+.45,ou=B('another')-.35;ev(by+.1,'pop');ev(in_+.1,'whoosh2');ev(ou+.1,'whoosh2');ev(B('banknote')+.1,'done');ho.style.zIndex=4;n.style.zIndex=m.style.zIndex=3;[n,m].forEach(e=>{e.lastChild.style.fontSize='42px';e.lastChild.style.lineHeight='50px'});
    const ul=add('abs','',`left:330px;top:${236*1000/820+4}px;height:0`,n);
    const sx=250,sy=-150;go(by-.05,.5,960+sx,430+sy,40,140);path(as+.02,.01,k=>({x:960+sx,y:430+sy,r:40}));path(in_,.55,k=>({x:960+sx,y:mix(330,1000,k*k)+sy,r:40}));hide(in_+.32,ou+.2);path(ou,.6,k=>({x:960+sx,y:mix(1000,330,out(k))+sy,r:40}));
    return t=>{const z=n0-.35,h=P(t,as,.45),d=P(t,in_,.55,x=>x*x),u=P(t,ou,.6);put(ho,cl((t-as)/.15)*(1-P(t,z,.3)),960,mix(1180,900,h));
      const lift=mix(430,330,P(t,as,.4,io)),tilt=.7*Math.sin(t*1.2)*(1-d);put(n,cl((t-by)/.15)*(t<in_+.56?1:0),960,lift+d*670+40*(1-P(t,by,.5)),mix(mix(.94,1,P(t,by,.5)),1,d),tilt);n.style.clipPath=d?`inset(-40px -40px ${Math.max(-40,lift+d*670+220-800)}px -40px)`:'none';
      const Y=mix(1000,330,u);put(m,t>ou?1-P(t,z,.3):0,960,Y,1,.7*Math.sin(t*1.2)*u);m.style.clipPath=u<1?`inset(-40px -40px ${Math.max(-40,Y+220-800)}px -40px)`:'none'}});
  /* ── a number in a computer ───────────── */
  const N=(w,n)=>W('number',w,n), sa=N('when')-.35, pl=S('plan');
  open('ink',n0,960+250,180,40,{arc:0});
  scene('digits',n0-.05,sa+.3,s=>{
    const nu=N('number')-.15,v=note(s,{w:520,n:10,txt:'$10',size:120}),d=add('abs','',`left:0;width:1920px;top:420px;text-align:center;font:600 260px Mono;letter-spacing:-.06em;color:#fff;white-space:nowrap`,s);d.textContent='2,418.07';const w=wide(add('abs','2,418.07',`font:600 260px Mono;letter-spacing:-.06em;visibility:hidden;white-space:nowrap`,s)),x0=(1920-w)/2,cw=w/8;
    for(let i=0;i<9;i++)ev(nu+i*.07,'key');go(n0+.1,.5,960,860,34,80);const px=x0+cw*5.5,py=420+260*.97;
    const c=lab(s,'in a computer',960,760,62,'#fff');go(nu+.35,.55,px-4,py+2,23,120);
    d.innerHTML='2,418<span style="opacity:0">.</span>07';
    return t=>{put(v,fade(t,n0+.1,nu-.15),960,470,mix(1,.8,P(t,nu-.15,.35,io)),1.5*Math.sin(t));const k=P(t,nu-.05,.75,lin);show(d,t,nu-.1,sa);const g='2,418',h=i=>k>=(i+1)/8?0:1;if(k<1){const q=[...'2418'].map((c,i)=>k*8>i+2?c:String(Math.floor(rnd(Math.floor(t*22)+i*7)*10)));d.innerHTML=`${q[0]},${q[1]}${q[2]}${q[3]}<span style="opacity:0">.</span>${k>.8?'07':String(Math.floor(rnd(Math.floor(t*22))*90+10))}`}else d.innerHTML='2,418<span style="opacity:0">.</span>07';show(c,t,N('computer')-.15,sa);c.style.opacity*=.7}});
  scene('two',sa-.05,pl+.25,s=>{
    const dn=N('down')-.35,up=N('up')-.35,X=[500,1420],A=X.map((x,i)=>mid(s,'paper','',640,340,'border-radius:36px')),L=A.map((a,i)=>add('abs',['Your boss','You'][i],'left:52px;top:44px;font-size:52px;font-weight:520;opacity:.62',a)),V=A.map(a=>add('abs','','left:48px;top:138px;font:600 128px Mono;letter-spacing:-.06em;white-space:nowrap',a)),p=[sp(s,'baker',300),sp(s,'you',250)],f=x=>'$'+Math.round(x).toLocaleString('en-US');
    for(let i=0;i<7;i++){ev(dn+i*.08,'key');ev(up+i*.08,'key')}go(sa-.05,.5,960,560,30,60);const nm=N('nothing')-.2;
    const c=lab(s,'nothing moves',960,880,56,'#fff');go(dn-.1,.4,X[0]+400-62,560,30,0);go(up-.1,.4,X[1]-400+62,560,30,0);
    return t=>{const z=pl-.35;A.forEach((e,i)=>{const k=P(t,sa+.05+i*.08,.5,back);put(e,cl((t-sa-.05-i*.08)/.15)*(1-P(t,z,.3)),X[i],580,mix(.92,1,k))});p.forEach((e,i)=>live(e,t,sa+.15+i*.08,z,X[i],416));V[0].textContent=f(mix(52140,49540,P(t,dn,.55,io)));V[1].textContent=f(mix(310,2910,P(t,up,.55,io)));
      V[0].style.color=t>dn&&t<dn+.9?RED:INK;V[1].style.color=t>up&&t<up+.9?OK:INK;show(c,t,nm,dn-.1);c.style.opacity*=.75}});
});
