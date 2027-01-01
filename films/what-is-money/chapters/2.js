chapters.push(()=>{
  /* ── a village, long before money ─────── */
  const f0=S('favour'), Q=(w,n)=>W('favour',w,n), h0=Q('you')-.45, s0=S('swap'), ow=Q('owes'), fi=Q('next')-.1, nb=Q('nobody')-.3;
  film('white','village',f0,h0+.35,track([[f0,0],[h0+.5,64]]),{x:960,y:540});go(f0-.35,.5,960,905,40,120);ev(f0,'whoosh');label(f0+.3,'Trade',INK,2.4);
  open('sun',h0,560,905,40);
  scene('favour',h0-.05,nb+.25,s=>{
    const ho=sp(s,'house',540),you=sp(s,'you',300),nb_=sp(s,'farmer',400),fs=sp(s,'fish',170,{flat:1}),fx=1210,hx=560,ry=520,c=lab(s,'1 favour',fx+10,300,50);
    for(let i=0;i<4;i++)ev(Q('fix')-.1+i*.3,'tick');go(ow-.3,.55,fx,420,40,140);ev(ow+.2,'pop');ev(fi+.9,'whoosh2');
    const g0=Q('brings')-.1;go(g0+.15,.6,960,980,26,-60);ev(Q('fish')+.1,'done');
    return t=>{const b=nb-.1;live(ho,t,h0+.1,b,hx,880);const d=P(t,ow+.5,.55,io),up=hop(t,ow+.5,.55,1,120),ham=t>Q('fix')-.15&&t<ow-.1?Math.abs(Math.sin((t-Q('fix')+.15)*10.5))*14:0;
      live(you,t,h0+.3,b,mix(hx+20,hx+360,d),mix(ry,900,d),{up:up+ham,r:-ham*.3});live(nb_,t,h0+.4,b,fx,900,{up:hop(t,ow+.1,.4,1,34)+hop(t,g0,.5,1,30)});
      show(c,t,ow+.1,g0);const[x,y]=fly(t,g0,.6,fx-120,640,hx+500,690,120);at(fs,x,y,{o:fade(t,fi,b),fx:1,r:-6+4*Math.sin(t*5),calm:1})}});
  /* ── everybody knows everybody ────────── */
  scene('know',nb-.05,s0+.25,s=>{
    const A=['you','granny','farmer','builder','woman','shoemaker','teacher'],n=A.length,C=A.map((_,i)=>{const a=Math.PI*(1+i/(n-1));return[960+700*Math.cos(a),800+440*Math.sin(a)]}),L=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)L.push([i,j]);
    const v=svg(s,L.map(([i,j])=>`<path d="M${C[i][0]} ${C[i][1]-120}L${C[j][0]} ${C[j][1]-120}" stroke="#17191c" stroke-width=4 opacity=.32 fill=none />`).join('')),ps=[...v.querySelectorAll('path')],e=A.map((m,i)=>sp(s,m,PH[m]*.74)),k0=Q('everybody')-.15;
    go(nb-.05,.5,960,905,44,80);A.forEach((_,i)=>ev(k0+i*.1,'tick'));
    return t=>{const b=s0-.35;e.forEach((q,i)=>live(q,t,nb+.05+i*.05,b,...C[i],{up:hop(t,Q('everybody',2)-.05,.4,1,30)}));ps.forEach((p,i)=>{draw(p,P(t,k0+i*.045,.5,io));p.style.opacity=.32*(1-P(t,b,.3))})}});
  /* ── with strangers, you swap ─────────── */
  const T=(w,n)=>W('swap',w,n), y0=T('so')-.3, ev0=T('by')-.35, st=T('and',3)-.25, g0=S('gap');
  const X=[300,860,1420];
  scene('swap',s0-.1,st+.3,s=>{
    // the dot is the day: it stands in the sky, and in the evening it goes down
    const dk=add('abs','','inset:0;background:linear-gradient(#0e1013 0,#12393b 60%,#17191c 100%);opacity:0',s),you=sp(s,'you',390),sh=sp(s,'sheep',250),sm=sp(s,'shoemaker',380),bk=sp(s,'baker',480),xo=sp(s,'farmer',400),xs=sp(s,'woman',390);
    const shoe=sp(s,'shoes',120,{flat:1}),want=sp(s,'shoes',96,{flat:1}),th1=think(s,'shoes',92),th2=think(s,'loaf',84),th3=think(s,'wood',104),nd=T('need')-.1,wb=T('wants')-.1,ww=T('wants',2)-.1;
    go(s0-.05,.55,1560,210,70,120);ev(nd,'pop');ev(wb,'pop');ev(ww,'pop');ev(wb+.5,'wrong');ev(ww+.5,'wrong');const wk0=ev0+.1,wd=st-.2-ev0;path(ev0,wd+.5,k=>({x:1560+120*k,y:mix(210,1180,io(k)),r:mix(70,96,k)}));for(let i=0;i<5;i++)ev(wk0+.2+i*wd/5.2,'tick');
    return t=>{const b=st-.1,nv=P(t,ev0+.2,wd*.9,io),p=walk(t,wk0,wd,300,1690,7,26),wv=walk(t,s0+.35,y0-s0-.3,1120,2150,5,30);dk.style.opacity=.82*nv*(1-P(t,b,.3));
      live(xo,t,s0+.05,y0,wv.x,900,{up:wv.up,r:wv.r});live(xs,t,s0+.12,y0,wv.x+230,900,{up:hop(t,s0+.45,y0-s0-.4,5,30)});
      live(sm,t,wb-.5,b,980,800);live(bk,t,ww-.5,b,1500,800);live(you,t,s0+.05,b,p.x+70,930,{up:p.up,r:p.r});live(sh,t,y0+.1,b,p.x-150,940,{up:hop(t,wk0+.08,wd,7,20),fx:-1});
      think_(th1,t,nd,ev0-.2,400,520);at(shoe,980+235,810,{o:fade(t,wb-.1,ev0),calm:1});think_(th2,t,wb+.25,ev0-.1,1010,410);think_(th3,t,ww+.2,ev0-.05,1530,310)}});
  scene('still',st-.05,g0+.3,s=>{ground('ink',st,0,0,0);const sh=sp(s,'sheep',560,{shade:.5}),you=sp(s,'you',560,{shade:.5});go(st+.05,.5,1560,215,40,0);ev(T('sheep',2),'pop');
    return t=>{live(you,t,st+.05,g0-.35,640,960,{r:-2});live(sh,t,st+.18,g0-.35,1190,965,{up:hop(t,T('sheep',2)+.15,.4,1,26)})}});
  /* ── what's missing ───────────────────── */
  const G=(w,n)=>W('gap',w,n), m0=S('metal'), ms=G('whats')-.3, on=G('one',1);
  open('sun',g0,1560,215,40,{arc:0});
  scene('gap',g0-.05,m0+.25,s=>{
    const a=sp(s,'you',430),b=sp(s,'shoemaker',420),A=think(s,'shoes',96),B=think(s,'loaf',90),sh=sp(s,'sheep',230),so=sp(s,'shoes',130),sa=G('same')-.2,cx=960,cy=600;
    const v=svg(s,`<path d="M640 560H1240" stroke="#17191c" stroke-width=7 stroke-linecap=round stroke-dasharray="2 20" fill=none /><path d="M1280 660H680" stroke="#17191c" stroke-width=7 stroke-linecap=round stroke-dasharray="2 20" fill=none />`),ring=mid(s,'','',190,190,`border-radius:50%;border:7px dashed ${INK}`),x1=mid(s,'',cross(RED,110),110,110);
    ev(G('others')+.1,'tick');ev(sa+.1,'wrong');ev(ms+.1,'whoosh2');const yes=G('everybody')-.1;go(ms+.1,.6,cx,cy-330,54,0);go(yes-.25,.5,cx,cy,84,-40,back);ev(yes+.1,'done');
    return t=>{const z=m0-.35;live(a,t,g0+.1,z,470,900,{up:hop(t,yes+.15,.42,1,44)});live(b,t,g0+.2,z,1450,900,{up:hop(t,yes+.2,.42,1,44)});live(sh,t,g0+.25,z,225,905);live(so,t,g0+.3,z,1690,905);think_(A,t,G('want')-.15,ms,500,440);think_(B,t,G('want')+.05,ms,1480,440);
      v.style.opacity=.55*fade(t,G('want')+.2,ms);pop(x1,t,sa,ms,{x:cx,y:cy+10});const o=fade(t,ms,z),k=P(t,yes-.1,.3);put(ring,o*(1-.0*k),cx,cy,1+.12*Math.sin(Math.PI*P(t,yes,.45)),t*14)}});
});
