chapters.push(()=>{
  /* ── follow the ten dollars ───────────── */
  const c0=S('circle'), C=(w,n)=>W('circle',w,n), s0=S('salary');
  open('white',c0,960,660,84,{arc:0}); label(c0+.3,'The circle');
  scene('circle',c0-.05,s0+.25,s=>{
    const L=loop(s),X=[330,960,1570],P_=[sp(s,'baker',520),sp(s,'builder',450),sp(s,'shoemaker',440)],o=sp(s,'oven',230),sh=sp(s,'shoes',130),lu=sp(s,'lunch',125,{flat:1}),k=X.map(L.stop),g1=C('pays')-.1,g2=C('buys')-.15,g3=C('buys',2)-.15,g4=C('back')-.35,ex=C('except')-.1;
    const it=[[o,590,920,C('oven',1),C('oven',2)],[sh,1215,925,C('shoes',1),C('shoes',2)],[lu,1745,930,C('bread'),C('lunch')]],l=lab(s,'$10',0,0,56),nw=tx(s,'The same $10. And three new things',1020,262,88);l.style.left=-l.w/2+'px';
    go(c0+.3,.5,...L.at(0),46,0);const seg=(t,d,a,b)=>path(t,d,q=>{const[x,y]=L.at(mix(a,b,io(q)));return{x,y,r:44}});seg(g1,.75,0,k[1]);seg(g2,.75,k[1],k[2]);const tw=k[2];seg(g3,1.05,tw,tw+.28);seg(g4-.15,1.1,tw+.28,1);ev(g1+.6,'pop');ev(g2+.6,'pop');ev(g3+.8,'pop');ev(g4+.9,'done');it.forEach(q=>ev(q[4]-.05,'tick'));
    return t=>{const z=s0-.35;L.style.opacity=fade(t,c0+.2,z);{const q=dotAt(t);put(l,fade(t,c0+1,ex-.05),q.x+(q.y>900?0:q.x>1750?-110:q.x<150?110:0),q.y+(q.y>900?-140:q.x>1750||q.x<150?-36:62))}P_.forEach((e,i)=>live(e,t,c0+.15+i*.1,z,X[i],930,{o:1-.72*P(t,ex,.45),up:hop(t,[g4+.75,g1+.6,g2+.6][i],.4,1,30)}));it.forEach(([e,x,y,a,b])=>live(e,t,a-.15,z,x,y,{s:1+.28*P(t,b-.1,.4,back),up:hop(t,b-.1,.4,1,40)}));show(nw,t,ex,z)}});
  /* ── a salary ─────────────────────────── */
  const Q=(w,n)=>W('salary',w,n), g0=Q('less')-.35, t0=S('tax');
  ground('white',s0,0,0,0);
  scene('hire',s0-.05,g0+.3,s=>{
    const b=sp(s,'baker',540),o1=sp(s,'oven',360),o2=sp(s,'oven',360,{seed:2}),y=sp(s,'you',450),hi=sp(s,'hired',575),hr=Q('hires')-.3,se=Q('sell')-.15,pa=Q('pays')-.15,cl_=mid(s,'paper','<svg width=150 height=150 viewBox="0 0 150 150"><circle cx=75 cy=75 r=60 fill=none stroke="#17191c" stroke-width=7 /><path d="M75 38V75L100 90" fill=none stroke="#17191c" stroke-width=8 stroke-linecap=round stroke-linejoin=round /></svg>',150,150,'border-radius:50%');
    const bx=930;go(s0-.05,.5,960,150,44,80);go(pa-.35,.35,bx+130,430,40,50);go(pa,.6,1420,430,40,120);ev(pa+.55,'pop');ev(hr+.1,'whoosh2');ev(Q('hours'),'pop');
    const hat=hr+.95;ev(hat,'done');
    return t=>{const z=g0,w=walk(t,hr,.8,2100,1580,3,30),mv=mix(640,bx,P(t,s0+.4,Q('much')-s0+.2,io)),wob=sway(t,s0+.3,Q('man')-s0,7,5)*(1-P(t,hr,.3));live(o1,t,s0+.05,z,290,880);live(o2,t,s0+.12,z,290+350,880);live(b,t,s0+.15,z,bx,950,{up:hop(t,s0+.35,Q('man')-s0,6,16),r:wob});
      live(y,t,hr-.05,hat,w.x,950,{up:w.up,r:w.r});if(t>=hat)live(hi,t,hat-.5,z,1580,950,{up:hop(t,hat,.4,1,40)});else hi.style.opacity=0;
      const[x,yy,p]=fly(t,se+.25,.6,1430,560,bx+150,560,90);put(cl_,cl((t-se)/.15)*(1-P(t,pa-.25,.25)),x,yy,mix(.7,1,P(t,se,.4,back)),-20+40*p)}});
  scene('between',g0-.05,t0+.25,s=>{
    const v=svg(s,`<path d="M420 250H1500M420 830H1500" stroke="#17191c" stroke-width=7 stroke-linecap=round />`),p=v.querySelector('path'),lo=sp(s,'loaf',96,{flat:1}),sm=sp(s,'shoemaker',270),b=sp(s,'baker',300),y=sp(s,'hired',310),h=lab(s,'what your bread is worth',960,160,58),l=lab(s,'what the shoemaker would pay you',960,858,58),me=tx(s,'Your salary',1230,486,92),en=Q('enough')-.3,br=Q('broke')-.9;
    const yy=t=>540-210*(P(t,g0+.35,.6,io)*(1-P(t,br+.95,.6,io)))+210*(P(t,en-.1,.6,io)*(1-P(t,Q('shoemaker')-.1,.6,io)));go(g0,.35,850,540,60,0);path(g0+.35,t0-.45-g0-.35,k=>({x:850,y:yy(g0+.35+k*(t0-.8-g0)),r:60}));ev(br+.3,'wrong');ev(Q('shoemaker')-.2,'wrong');ev(t0-1,'done');
    return t=>{const z=t0-.35;v.style.opacity=fade(t,g0,z);draw(p,P(t,g0,.7,io));show(h,t,g0+.1,z);show(l,t,en-.2,z);live(lo,t,g0+.15,z,275,298);live(b,t,g0+.1,z,1680,330,{r:-9*fade(t,br,en-.2)});live(sm,t,en-.15,z,300,920);me.style.top=yy(t)-54+'px';show(me,t,g0+.2,z)}});
  /* ── what nobody buys alone ───────────── */
  const T=(w,n)=>W('tax',w,n), ch=T('so')-.35, j0=S('jar');
  ground('white',t0,0,0,0);
  scene('together',t0-.05,ch+.3,s=>{
    const rd=mid(s,'','<svg width=520 height=330 viewBox="0 0 520 330"><path d="M190 10H330L510 320H10Z" fill="#3a4047"/><path d="M260 30V70M260 100V160M260 195V290" stroke="#fff" stroke-width=12 stroke-linecap=round /></svg>',520,330),sc_=sp(s,'school',330),sh=sp(s,'sheep',230),th=sp(s,'woman',380),mi=sp(s,'minister',390),a=T('road')-.2,b=T('school')-.2,c=T('somebody')-.1,X=[370,960],l=[['A road',370,a],['A school',960,b],['A sheep catcher',1560,c]].map(([x,X,a])=>[lab(s,x,X,880,56),a]);
    const al=sp(s,'you',520),th0=think(s,'school',170);ev(t0+.5,'pop');
    [a,b,c].forEach(x=>ev(x+.1,'pop'));go(t0-.05,.5,600,500,40,80);go(a-.1,.5,960,170,46,80);const thf=T('thief')-.2;go(c,.5,1560,230,46,60);
    return t=>{const z=ch-.05,k=P(t,a,.5,back);live(al,t,t0+.05,a-.25,820,930,{r:5*Math.sin(cl((t-t0-.8)/1.4)*Math.PI*3)});think_(th0,t,t0+.4,a-.25,990,400);put(rd,cl((t-a)/.12)*(1-P(t,z,.3)),X[0],650,mix(.8,1,k));live(sc_,t,b,z,X[1],830);const r=walk(t,thf-.3,.8,0,60,3,20);live(th,t,c,z,1640+r.x,830,{up:r.up,r:5});live(sh,t,c+.06,z,1760+r.x*.9,700,{r:-12+r.r*2,fx:-1});live(mi,t,c+.15,z,1395+r.x,830,{up:r.up,r:6});l.forEach(([e,a])=>show(e,t,a-.05,z))}});
  scene('tax',ch-.05,j0+.25,s=>{
    const A=['you','granny','builder','baker','teacher','shoemaker','farmer'],X=A.map((_,i)=>210+i*250),e=A.map(n=>sp(s,n,PH[n]*.94)),g=sp(s,'gov',400),K=A.map(()=>coin(s,84,'$1')),K2=A.map(()=>coin(s,84,'$1')),cf=T('chips')-.25,sp_=T('spends')-.25,w=T('thats')-.1,tt=tx(s,'Tax',340,150,170),rn=T('round')-.1;
    go(ch,.5,1420,250,46,60);go(w-.2,.5,...tt.stop,90);ev(w+.2,'pop');go(sp_-.1,.5,960,60,40,40);A.forEach((_,i)=>{ev(cf+i*.07,'tick');ev(sp_+.35+i*.06,'tick')});
    path(rn,1.1,k=>{const a=-Math.PI/2+io(k)*Math.PI*2;return{x:960+720*Math.cos(a),y:500+440*Math.sin(a),r:40}});
    return t=>{const z=j0-.35;live(g,t,ch+.1,z,960,500);show(tt,t,w-.1,sp_);e.forEach((q,i)=>{live(q,t,ch+.05+i*.04,z,X[i],1000,{up:hop(t,cf+i*.07-.05,.35,1,22)+hop(t,sp_+.55+i*.06,.35,1,26)});const hy=1000-q.h-56,[x,y,p]=fly(t,cf+i*.07,.55,X[i],hy,960,380,80);put(K[i],cl((t-ch-.2-i*.04)/.12)*(1-P(t,cf+i*.07+.42,.13))*(t<z?1:0),x,y,mix(1,.6,p));
      const a=sp_+i*.06,[u,v,r]=fly(t,a,.55,960,380,X[i],hy,80);put(K2[i],cl((t-a)/.1)*(1-P(t,z,.3)),u,v,mix(.6,1,r))})}});
  /* ── the government borrows ───────────── */
  const J=(w,n)=>W('jar',w,n), so=J('so')-.3, q0=J('quite')-.2, n0=S('ten');
  ground('white',j0,0,0,0);
  scene('lend',j0-.05,so+.3,s=>{
    const bw=sp(s,'baker',430),ov=sp(s,'oven',300),by=J('baker')-.35;
    const g=sp(s,'gov',470),b=sp(s,'baker',330),L=[['bank',240,'banks',J('banks')-.2,330],['gov',220,'other countries',J('countries')-.45,640],['granny',270,'people who save',J('people')-.15,970]].map(([n,h,x,a,y],i)=>({e:sp(s,n,h,{seed:i+3}),l:lab(s,x,0,y-h/2-34,54),a,y,k:coin(s,96,'$')})),bo=J('borrows')-.2,jr=jar(s,130,165,'#c3bdb1','#d9d4ca');L.forEach(q=>{q.l.style.left='1470px';ev(q.a+.5,'pop')});
    go(j0-.05,.5,560,270,46,80);const w=tx(s,'It borrows',500,140,120);go(bo-.1,.5,...w.stop,70);
    return t=>{const z=so;live(g,t,j0+.05,z,500,890);show(w,t,bo-.05,z);live(bw,t,by,L[0].a-.25,1290,900,{up:hop(t,by+.4,.4,1,26)});live(ov,t,by+.15,L[0].a-.25,1600,890);b.style.opacity=0;L.forEach(({e,l,a,y,k})=>{live(e,t,a,z,1230,y);show(l,t,a+.05,z,{dx:30,dy:0});const[x,yy,p]=fly(t,a+.4,.7,1090,y-130,560,640,60);put(k,cl((t-a-.35)/.12)*(1-P(t,a+.98,.14)),x,yy,mix(1,.7,p))});put(jr,fade(t,L[2].a+.1,z),1370,970-84)}});
  scene('same',so-.05,n0+.25,s=>{
    const g=sp(s,'gov',330),d=dark(s,190),j=jar(s,430,540,'#c3bdb1','#d9d4ca'),gr=sp(s,'granny',480),me=sp(s,'you',470),a=tx(s,'one person’s debt',520,880,76),b=tx(s,'another person’s savings',1400,880,76),e=tx(s,'=',960,570,200),an=J('another')-.25,jx=1270,jy=590;
    go(so,.55,jx,jy+120,95,160);ev(an+.1,'pop');ev(J('debt')+.05,'pop');ev(q0+.15,'done');
    return t=>{const z=n0-.35;live(g,t,so+.25,z,380,800);put(d,fade(t,J('debt')-.2,z),770,690,mix(.6,1,P(t,J('debt')-.2,.45,back)));show(a,t,J('debt')-.3,z);put(j,fade(t,so+.25,z),jx,jy);show(e,t,an,z);show(b,t,an,z);live(gr,t,so+.35,q0,1660,855);live(me,t,q0+.02,z,1660,855,{up:hop(t,q0+.35,.4,1,40)})}});
});
