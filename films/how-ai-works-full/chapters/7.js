chapters.push(()=>{
  /* ── the whole map ────────────────────── */
  const M=(w,n)=>W('map',w,n), m0=S('map'), d0=S('made');
  open('white',m0-.35,1780,148,30,{arc:0});
  scene('map',m0-.3,d0+.1,s=>{
    const Y0=132,c=cabinet(s,Y0),br=add('abs ik card',`<div class="abs big" style="left:44px;top:22px;font-size:68px">One AI</div>`,'left:110px;top:858px;width:1700px;height:114px',s),gt=add('abs','that gets to know you','right:56px;top:25px;font-size:52px;font-weight:440;white-space:nowrap',br),sh=add('abs c lab','Worth a screenshot','top:1000px;font-size:40px',s);gt.style.opacity=0;
    const at=[M('give'),M('give',2),M('give',3)],rw=['folder','tools','settings'].map((w,i)=>c[i].r.map((_,j)=>M(w)-.05+j*.22));
    // what you get for it
    const get=[['It does the work',M('do')],['It reaches the rest',M('reach')],['It works your way',M('does')]].map(([x,a],i)=>{const e=add('abs big',x,`left:${c[i].x}px;width:540px;text-align:center;top:46px;font-size:52px`,s);ev(a+.1,'done');return[e,a]}),en=M('way')+.35;
    // it all stands on the one you picked
    const on=M('one')-.2,st=M('stay')-.1;ev(on+.05,'pop');ev(st,'tick');go(on-.3,.5,1810-34,878,30,140);c.forEach((q,i)=>{ev(at[i]-.05,'pop');rw[i].forEach(a=>ev(a,'tick'));go(at[i]-.38,.5,c[i].x+510,Y0+18,30,i?120:60)});
    return t=>{const b=d0-.5;pop(br,t,on,b,{s:.94});show(gt,t,st,1e9,{dy:10});gt.style.opacity*=.75;show(sh,t,en,b,{dy:14});sh.style.opacity*=.62;get.forEach(([e,a])=>show(e,t,a-.12,b,{dy:16}));
      c.forEach((q,i)=>{pop(q.e,t,at[i]-.12,b,{s:.88});show(q.l,t,at[i]+.2);q.l.style.opacity*=.7;q.r.forEach((e,j)=>show(e,t,rw[i][j]-.12,1e9,{dy:16}))})}});
});
