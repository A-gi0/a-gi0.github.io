chapters.push(()=>{
  /* ── how this film was made ───────────── */
  const d0=S('made'), e0=S('hunch'), f0=S('share'), H=(w,n)=>W('share',w,n);
  const fold=(w,css='')=>`<div style="width:${w}px;height:${w*.786}px;${css}">${FOLDER}</div>`;
  const D=(w,n)=>W('made',w,n);
  open('white',d0-.35,960,540,60);
  scene('made',d0-.3,e0+.3,s=>{
    const me=D('nothing')+.1,bo=D('brought')-.1,mm=D('memory'),ph0=D('one',2)-.4,sp=D('specialists'),lf=D('paper')-.3,ag=D('agent'),fa=D('facts'),sc0=D('script'),co=D('code'),mu=D('music'),ye=D('yes'),he=D('hello'),x2=D('second')-.45;
    const ph=add('abs','','left:210px;top:130px;width:430px;height:820px;border-radius:64px;background:#17191c;box-shadow:0 40px 90px #0004',s);add('abs','','left:16px;top:16px;width:398px;height:788px;border-radius:50px;background:#f7f5f1',ph);const mb=add('abs bub me','I’d like a video that explains AI','left:44px;top:330px;width:340px;white-space:normal;height:auto;font-size:44px;line-height:1.25;padding:28px 34px;border-radius:44px;transform-origin:100% 100%',ph);
    // the memory holds the style, the agent does the work
    const mc=add('abs card',`<div class="abs big" style="left:44px;top:44px;font-size:84px">Memory</div><div class=abs style="left:48px;top:146px;font-size:44px;font-weight:440;opacity:.66">the style</div>`,`left:790px;top:130px;width:1000px;height:290px;background:linear-gradient(160deg,#f2cd72,${SUN});box-shadow:0 18px 40px #0003`,s),ml=[['Plain words',D('plain')],['One red dot',D('red')],['Nothing scary',D('nothing',2)]].map(([x,a],i)=>{ev(a,'tick');return[add('abs',x,`left:500px;top:${32+i*76}px;font-size:58px;font-weight:540;white-space:nowrap`,mc),a]});
    const ac=add('abs lab','Then the agent','left:800px;top:452px;font-size:46px',s),li=[['Checked the facts',fa],['Wrote the script',sc0],['Drew most of it in code',co]].map(([x,a],i)=>{const e=add('abs paper',`${tick('#12393b',54)}<span style="margin-left:28px">${x}</span>`,`left:790px;top:${530+i*146}px;width:1000px;height:124px;border-radius:28px;display:flex;align-items:center;padding:0 42px;font-size:60px;font-weight:540;letter-spacing:-.02em`,s);ev(a,'tick');go(a-.3,.42,1766,536+i*146,24,i?30:80);return[e,a]});
    ev(me-.1,'pop');ev(mm,'pop');go(d0-.2,.5,640,460,28,120);go(mm-.35,.5,1766,142,28,140);{const w=wide(ml[1][0]);go(D('red')-.25,.4,790+500+w+40,130+32+76+38,20,40)}
    // what came from Higgsfield
    const im=['makers','laptop','house'].map((n,i)=>{const e=add('abs','<img style="width:100%;height:100%;display:block">',`left:${150+i*500}px;top:${190+(i==1?-60:20)}px;width:660px;height:371px;border-radius:24px;overflow:hidden;box-shadow:0 30px 70px #0004`,s);reel(e.firstChild,n,t=>t>=bo-.3&&t<ye+.3?cl((t-sp+.2-i*.12)*24,0,120):-1);ev(bo+.1+i*.14,'tick');return[e,bo+i*.14,[-4,1,4][i]]});
    const hg=add('abs big','Higgsfield','left:1060px;top:760px;font-size:140px',s);
    const cv=document.createElement('canvas');cv.width=1920;cv.height=1080;cv.style.cssText='position:absolute;left:0;top:0';s.append(cv);const g=cv.getContext('2d');
    ev(D('connection'),'pop');go(bo-.1,.45,1780,180,40,80);ev(sp-.2,'whoosh2');go(ye-.4,.5,960,540,120,60);path(ye+.12,x2-ye-.12,k=>{const t=ye+.12+k*(x2-ye-.12);return{x:960,y:540,r:120+env(t)*95*cl((t-ye-.12)/.2)*cl((x2-t)/.2)}});
    const hl=add('abs c big','Hello.','top:800px;font-size:150px',s);ev(he,'pop');
    // a second connection, and there it is: the dot is the red one on the bar, and in the end the film shows itself
    const yt=D('youtube'),on=D('only'),hr=D('here'),wt=D('watching'),e1=e0-.55,PX=560,PY=150,PW=1240,PH=780,IW=PW-56,VH=IW*9/16*.86;
    const frame=(par,deep)=>{const e=add('abs paper','',`left:0;top:0;width:${PW}px;height:${PH}px;border-radius:30px;overflow:hidden`,par),v=add('abs','',`left:28px;top:28px;width:${IW}px;height:${VH}px;border-radius:18px;overflow:hidden;background:#111`,e),b=add('abs','',`left:28px;top:${28+VH+20}px;width:${IW}px;height:10px;border-radius:5px;background:#17191c26`,e),f=add('abs','',`left:0;top:0;height:10px;width:${IW}px;border-radius:5px;background:${RED};transform-origin:0 50%`,b),ti=add('abs big','The only AI video you’ll need',`left:30px;top:${28+VH+52}px;font-size:46px`,e);add('abs','RedDot Explains',`right:30px;top:${28+VH+56}px;font-size:36px;font-weight:440;opacity:.6`,e);return{e,v,b,f}};
    const wr=add('abs','',`left:0;top:0;width:${PW}px;height:${PH}px;transform-origin:0 0`,s),p0=frame(wr),cuts=[['steps',72],['chess',146],['towers',78],['shop',16],['house',60]],cd=.55,ca=yt-.3,ms=cuts.map(([n,f],i)=>{const m=add('abs','<img style="width:100%;height:100%;object-fit:cover;display:block">','inset:0',p0.v),a=ca+i*cd,b=i==4?1e9:a+cd;reel(m.firstChild,n,t=>t>=(i?a:x2)-.05&&t<Math.min(b,hr+.2)?cl(Math.floor(f+(t-a)*30),0,n=='chess'?209:120):-1);return{m,a,b}});
    // the film in the film in the film: each one holds the next, a little smaller
    const K=.62,ins=(IW-PW*K)/2,nst=[];let par=p0.v;for(let i=0;i<5;i++){const h=add('abs','',`left:0;top:0;width:${IW}px;height:${VH}px;background:radial-gradient(120% 130% at 22% 82%,#fbfbfa 0,#efefed 55%,#dededb 100%)`,par),q=add('abs','',`left:${ins}px;top:${(VH-PH*K)/2}px;width:${PW}px;height:${PH}px;transform-origin:0 0;transform:scale(${K})`,h),f=frame(q);add('abs ball','','left:0;top:0;width:36px;height:36px;margin:-13px 0 0 -18px',f.b);nst.push({h,f});par=f.v}
    par.style.background='#efefed';add('abs ball','','left:50%;top:50%;width:300px;height:300px;margin:-150px 0 0 -150px',par);
    const bar=t=>.18+.1*(t-yt),ww=add('abs bub me','I’d like a video<br>that explains AI',`left:90px;top:400px;height:auto;line-height:1.22;padding:30px 44px 34px;border-radius:50px;font-size:54px;transform-origin:0 100%`,s);ev(x2+.1,'pop');ev(yt,'done');ev(on-.05,'pop');ev(hr,'whoosh2');
    // the picture comes closer, towards the point where all the films sit inside each other
    const fx=(28+ins)/(1-K),fy=(28+(VH-PH*K)/2)/(1-K),cam=t=>{const k=P(t,hr-.15,.7,io),z=mix(1,1.28,k)*(1+.14*Math.max(0,t-hr)*k);return{z,x:mix(PX+fx,960,k)-fx*z,y:mix(PY+fy,520,k)-fy*z}},bp=t=>{const c=cam(t),f=cl(bar(t));return{x:c.x+(28+IW*f)*c.z,y:c.y+(28+VH+25)*c.z,r:19*c.z}};
    {const q=bp(x2+.62);go(x2+.1,.52,q.x,q.y,q.r,0)}path(x2+.62,e1-x2-.62,k=>bp(x2+.62+k*(e1-x2-.62)));
    return t=>{const o=P(t,ph0,.35,io);pop(ph,t,d0-.15,ph0,{s:.92});pop(mb,t,me-.2);pop(mc,t,mm-.15,ph0,{s:.92});ml.forEach(([e,a])=>show(e,t,a-.12,1e9,{dy:14}));show(ac,t,ag-.1,ph0);ac.style.opacity*=.62;li.forEach(([e,a])=>show(e,t,a-.12,ph0));im.forEach(([e,a,r])=>pop(e,t,a,ye-.35,{r}));show(hg,t,D('connection')-.1,ye-.35);show(hl,t,he-.1,x2-.1);
      {const c=cam(t),i=P(t,x2,.55);wr.style.opacity=cl((t-x2)/.2)*(1-P(t,e1,.3,io));wr.style.transform=`translate(${c.x}px,${c.y+90*(1-i)}px) scale(${c.z})`;p0.f.style.transform=`scaleX(${cl(bar(t))})`;ms.forEach(({m,a,b},i)=>m.style.visibility=(i?t>=a:true)&&t<b?'inherit':'hidden');const q=P(t,hr-.1,.3,io);nst.forEach(({h,f},i)=>{if(!i)h.style.opacity=q;const u=cl(bar(t));f.f.style.transform=`scaleX(${u})`;f.b.lastChild.style.transform=`translateX(${IW*u}px)`});pop(ww,t,on-.15,hr-.2)}
      // music and voice as rings that breathe
      g.clearRect(0,0,1920,1080);if(t>mu-.1&&t<ye-.1){const a=cl((t-mu+.1)/.25)*(1-P(t,ye-.4,.3));g.lineCap='round';g.lineWidth=12;for(let i=0;i<15;i++){const h=24+150*(.25+env(t-i*.045)*.9)*(.6+.4*Math.sin(i*1.3+t*4));g.strokeStyle=i%2?`rgba(23,25,28,${.8*a})`:`rgba(228,49,31,${a})`;g.beginPath();g.moveTo(230+i*48,835-h/2);g.lineTo(230+i*48,835+h/2);g.stroke()}}
      if(t>ye&&t<x2+.4){const a=1-P(t,x2-.1,.3);for(let j=1;j<4;j++){const e=env(t-j*.07);g.strokeStyle=`rgba(228,49,31,${.34*a*e/j*1.6})`;g.lineWidth=7;g.beginPath();g.arc(960,540,120+j*58+e*95,0,7);g.stroke()}}}});
  /* ── a hunch ──────────────────────────── */
  const A=(w,n)=>W('hunch',w,n);
  open('ink',e0-.35,960,540,50);
  scene('hunch',e0-.3,f0+.1,s=>{
    const wv=A('whatever'),wd=A('written')-.1,dn=A('down'),ln=A('learn'),nm=A('medicines'),mt=A('materials'),th=A('things'),wr=A('word'),ye=A('yet'),o2=f0-.45,h=(x,l)=>add('abs',x,`left:${l}px;top:170px;font-size:52px;font-weight:460;color:#fff`,s),h1=h('Written so far',190),h2=h('Maybe next',1040),li=[['Text',190,0,wv+.1],['Code',190,1,wd+.1],['DNA',190,2,dn+.15],['Medicines',1040,0,nm],['Materials',1040,1,mt]].map(([x,l,r,a])=>{const e=add('abs big',x,`left:${l}px;top:${270+r*190}px;font-size:140px;color:#fff`,s);ev(a,'tick');go(a-.3,.36,l+wide(e)+44,270+r*190+112,17,90);return[e,a]});
    const[,hw]=word(s,'A hunch',{size:240,y:410,color:'#fff',t:e0+.18,b:wv-.38,arc:130,lead:.2});
    // the thing without a name yet: an empty line, and a dot that waits
    const em=add('abs','',`left:1040px;top:${270+380+136}px;width:520px;height:9px;border-radius:5px;background:#fff`,s),ea=th-.05;ev(ea+.1,'whoosh2');go(ea-.1,.5,1062,270+380+92,22,110);path(wr-.4,1.35,k=>({x:1062,y:742-26*Math.abs(Math.sin(k*Math.PI*3)),r:22}));[1,2,3].forEach(i=>ev(wr-.4+i*.45,'tick'));
    return t=>{hw(t);show(h1,t,wv-.15,o2);h1.style.opacity*=.62;show(h2,t,ln-.15,o2);h2.style.opacity*=.62;li.forEach(([e,a])=>show(e,t,a-.14,o2));em.style.clipPath=`inset(0 ${100-100*P(t,ea,.5,io)}% 0 0)`;em.style.opacity=.8*(1-P(t,o2,.3,io))}});
  /* ── your turn: one folder, then a little more ── */
  open('white',f0-.35,960,540,50);
  scene('share',f0-.3,1e9,s=>{
    const fo=H('start'),wo=H('works'),re=H('reach'),fu=H('further'),so=H('sort'),pl=H('plan'),an=H('and',2),mk=an-.5;
    const[,w1]=word(s,'Your turn',{size:290,y:375,t:f0+.28,b:fo-.5,arc:200});
    // its reach: first one folder, then a little more
    const CX=960,CY=540,R=t=>mix(232,486,P(t,re-.1,Math.max(.7,fu-re+.35),io))*P(t,fo-.15,.55,back),rg=add('abs',`<svg width=1920 height=1080 style="overflow:visible"><circle cx=${CX} cy=${CY} r=100 fill="#e4311f0f" stroke="${RED}" stroke-width=7 stroke-dasharray="20 16" stroke-linecap=round /></svg>`,'left:0;top:0',s),cr=rg.querySelector('circle');
    const fd=add('abs',fold(290),`left:${CX-145}px;top:${CY-142}px`,s);add('abs big','One folder',`left:-40px;width:370px;text-align:center;top:236px;font-size:58px`,fd);
    const IC=['<rect x=12 y=28 width=96 height=68 rx=10 /><path d="M14 34l46 36 46-36"/>','<rect x=16 y=22 width=88 height=80 rx=12 /><path d="M16 48h88M40 12v20M80 12v20"/>'],tw=[['Your mail',so,-1],['Your week',pl,1]].map(([n,a,d],i)=>{ev(a+.2,'done');const e=add('abs paper card',`<svg class=abs style="left:82px;top:28px" width=96 height=96 viewBox="0 0 120 120" fill=none stroke="${INK}" stroke-width=9 stroke-linecap=round stroke-linejoin=round >${IC[i]}</svg><div class="abs big" style="left:0;width:260px;text-align:center;top:136px;font-size:50px">${n}</div>`,`left:${CX+d*322-130}px;top:${CY-110}px;width:260px;height:220px`,s),k=add('abs',tick('#2f9e6b',62),'right:-18px;top:-20px',e);return{e,k,a}});
    ev(fo-.1,'pop');ev(wo,'done');ev(re-.05,'whoosh2');const A0=-.9,at=t=>({x:CX+R(t)*Math.cos(A0),y:CY+R(t)*Math.sin(A0),r:32}),g1=fo-.12+.5;{const q=at(g1);go(fo-.12,.5,q.x,q.y,q.r,160)}path(g1,mk-g1,k=>at(g1+k*(mk-g1)));
    // and the dot is the last full stop
    const[,w,[ex,ey,er]]=word(s,'And that’s it',{size:260,y:390,t:an,arc:240,lead:.3,pd:.65}),z0=an+.4;
    path(z0,T-z0,k=>({x:ex,y:ey,r:er*(1+.13*Math.sin(k*(T-z0)*3.4)*cl(k*4))}));
    return t=>{w1(t);w(t);const q=1-P(t,mk,.32,io);cr.setAttribute('r',Math.max(0,R(t)));cr.style.strokeDashoffset=-t*14;rg.style.opacity=q*cl((t-fo+.15)/.15);pop(fd,t,fo-.15,mk);tw.forEach(({e,k,a},i)=>{pop(e,t,fu-.12+i*.14,mk,{s:.8});pop(k,t,a+.1)})}});
});
