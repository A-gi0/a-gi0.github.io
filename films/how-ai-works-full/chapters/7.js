chapters.push(()=>{
  /* ── the whole map ────────────────────── */
  const M=(w,n)=>W('map',w,n), m0=S('map'), d0=S('made'), e0=S('try1');
  enter('white','finale',m0-.42,[948,780,54],[948,780,54],M('model')-.55,{filter:'brightness(1.05)'}); label(m0,'The whole picture',INK,1.7);
  scene('map',M('model')-.6,d0+.3,s=>{
    const mo=M('model'),gs=M('guessing'),Y0=132,c=cabinet(s,Y0),br=add('abs ik card',`<div class="abs big" style="left:140px;top:22px;font-size:68px">A model</div>`,'left:110px;top:858px;width:1700px;height:114px',s),gt=add('abs','guesses the next word','right:56px;top:25px;font-size:52px;font-weight:440;white-space:nowrap',br),sh=add('abs c lab','Worth a screenshot','top:1000px;font-size:40px',s);
    const at=[M('app'),M('settings'),M('tools')],rw=[[M('talk'),M('folder')],[M('memory'),M('rules'),M('skills'),M('permissions')],[M('reach'),M('email'),M('specialists')]],lb=[M('memory'),M('permissions')],en=E('map');
    // what you get for it
    const get=[['It does the work',M('work')],['It works your way',M('way')],['It reaches further',M('further')]].map(([x,a],i)=>{const e=add('abs big',x,`left:${c[i].x}px;width:540px;text-align:center;top:46px;font-size:52px`,s);ev(a,'done');return[e,a]});
    ev(mo-.1,'pop');ev(gs,'tick');c.forEach((q,i)=>{ev(at[i]-.05,'pop');rw[i].forEach(a=>ev(a,'tick'))});
    go(mo-.5,.5,186,915,32,120);at.forEach((a,i)=>go(a-.38,.5,c[i].x+510,Y0+18,30,i?120:170));
    return t=>{const b=d0-.5;pop(br,t,mo-.2,b,{s:.94});show(gt,t,gs-.12);gt.style.opacity*=.75;show(sh,t,en+.15,b,{dy:14});sh.style.opacity*=.62;get.forEach(([e,a])=>show(e,t,a-.12,b,{dy:16}));
      c.forEach((q,i)=>{pop(q.e,t,at[i]-.12,b,{s:.88});show(q.l,t,at[i]+.2);q.l.style.opacity*=.7;q.r.forEach((e,j)=>show(e,t,rw[i][j]-.12,1e9,{dy:16}));q.lb.forEach((e,j)=>{show(e,t,lb[j]-.2,1e9,{dy:10});e.style.opacity*=.6})})}});
  /* ── how this film was made ───────────── */
  const D=(w,n)=>W('made',w,n);
  scene('made',d0-.3,e0+.3,s=>{
    const me=D('messages'),ph0=D('called')-.35,sp=D('specialists'),lf=D('life')-.3,fa=D('facts'),sc0=D('script'),co=D('code'),pa=D('paper'),mu=D('music'),vo=D('voice',1),ye=D('yes'),he=D('hello');
    const ph=add('abs','','left:250px;top:130px;width:430px;height:820px;border-radius:64px;background:#17191c;box-shadow:0 40px 90px #0004',s);add('abs','','left:16px;top:16px;width:398px;height:788px;border-radius:50px;background:#f7f5f1',ph);const mb=add('abs bub me','I’d like a video that explains AI','left:44px;top:330px;width:340px;white-space:normal;height:auto;font-size:44px;line-height:1.25;padding:28px 34px;border-radius:44px;transform-origin:100% 100%',ph),ac=add('abs lab','An agent in the cloud','left:806px;top:140px;font-size:46px',s);
    const li=[['Checked the facts',fa],['Wrote the script',sc0],['Drew most of it in code',co]].map(([x,a],i)=>{const e=add('abs paper',`${tick('#12393b',58)}<span style="margin-left:30px">${x}</span>`,`left:800px;top:${230+i*200}px;width:960px;height:150px;border-radius:30px;display:flex;align-items:center;padding:0 46px;font-size:64px;font-weight:540;letter-spacing:-.02em`,s);ev(a,'tick');go(a-.3,.42,1760,230+i*200,24,i?40:140);return[e,a]});
    ev(me-.1,'pop');go(d0-.2,.5,680,460,28,120);
    // what came from Higgsfield
    const im=['makers','laptop','house'].map((n,i)=>{const e=add('abs','<img style="width:100%;height:100%;display:block">',`left:${150+i*500}px;top:${190+(i==1?-60:20)}px;width:660px;height:371px;border-radius:24px;overflow:hidden;box-shadow:0 30px 70px #0004`,s);reel(e.firstChild,n,t=>t>=sp-.4&&t<ye+.3?cl((t-lf-i*.12)*24,0,120):-1);ev(sp-.05+i*.14,'tick');return[e,sp-.15+i*.14,[-4,1,4][i]]});
    const hg=add('abs big','Higgsfield','left:1060px;top:760px;font-size:140px',s);
    const cv=document.createElement('canvas');cv.width=1920;cv.height=1080;cv.style.cssText='position:absolute;left:0;top:0';s.append(cv);const g=cv.getContext('2d');
    ev(D('higgsfield'),'pop');go(sp-.35,.45,1780,180,40,80);ev(lf,'whoosh2');go(ye-.4,.5,960,540,120,60);path(ye+.12,e0-.62-ye-.12,k=>{const t=ye+.12+k*(e0-.62-ye-.12);return{x:960,y:540,r:120+env(t)*95*cl((t-ye-.12)/.2)}});
    const hl=add('abs c big','Hello.','top:800px;font-size:150px',s);ev(he,'pop');
    return t=>{const o=P(t,ph0,.35,io);pop(ph,t,d0-.15,ph0,{s:.92});pop(mb,t,me-.2);show(ac,t,D('agent')-.1,ph0);ac.style.opacity*=.62;li.forEach(([e,a])=>show(e,t,a-.12,ph0));im.forEach(([e,a,r])=>pop(e,t,a,ye-.35,{r}));show(hg,t,D('higgsfield')-.15,ye-.35);show(hl,t,he-.1,e0-.62);
      // music and voice as rings that breathe
      g.clearRect(0,0,1920,1080);if(t>mu-.1&&t<ye-.1){const a=cl((t-mu+.1)/.25)*(1-P(t,ye-.4,.3));g.lineCap='round';g.lineWidth=12;for(let i=0;i<15;i++){const h=24+150*(.25+env(t-i*.045)*.9)*(.6+.4*Math.sin(i*1.3+t*4));g.strokeStyle=i%2?`rgba(23,25,28,${.8*a})`:`rgba(228,49,31,${a})`;g.beginPath();g.moveTo(230+i*48,835-h/2);g.lineTo(230+i*48,835+h/2);g.stroke()}}
      if(t>ye){const a=1-P(t,e0-.62,.3);for(let j=1;j<4;j++){const e=env(t-j*.07);g.strokeStyle=`rgba(228,49,31,${.34*a*e/j*1.6})`;g.lineWidth=7;g.beginPath();g.arc(960,540,120+j*58+e*95,0,7);g.stroke()}}}});
});
