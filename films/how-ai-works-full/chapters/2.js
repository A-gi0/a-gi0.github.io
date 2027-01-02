chapters.push(()=>{
  /* ── how a machine learns: trial and error ── */
  const A=(w,n)=>W('alike',w,n), a0=S('alike'), gA=S('sum'), mi=A('millions'), putt=mi+.3, fall=putt+.62, ch=gA-.02;
  // points are where the ball touches the green; it looks smaller further away
  const TEE=[583,765],HOLE=[1290,600],END=[[905,745],[1535,645]],rad=y=>.0506*(y+540),ball=([x,y])=>({x,y:y-.95*rad(y),r:rad(y)}),along=(p,q,k)=>[mix(p[0],q[0],k),mix(p[1],q[1],k)];
  const roll=(t,d,p,q,e=out)=>path(t,d,k=>ball(along(p,q,e(k))));
  {const s=ball(TEE);go(a0-.8,.44,s.x,s.y,s.r,130);ground('white',a0-.35,1,s.x,s.y,{name:'golf',t:a0-.35,out:gA+1.2,map:()=>0,max:0});ev(a0-.35,'whoosh')}
  scene('green',a0-.3,gA+.1,s=>{
    const g1=A('guesses'),fi=A('finds'),tr=A('tries'),wr=A('wrong');
    const q=add('abs big','How do you teach a machine?','left:126px;top:104px;font-size:112px',s),h=add('abs big','Trial and error','left:126px;top:96px;font-size:150px',s),n=add('abs','',`left:132px;top:264px;font:560 60px Mono;letter-spacing:-.04em;color:${RED};white-space:nowrap`,s);
    const sh=[0,1].map(()=>add('abs','','left:-50px;top:-50px;width:100px;height:100px;border-radius:50%',s));sh[0].style.background='radial-gradient(closest-side,#0000004d,#0000)';sh[1].style.background='radial-gradient(closest-side,#00000070,#0000)';
    // where earlier tries ended: scattered at first, then closer and closer to the hole
    const N=90,mk=Array.from({length:N},(_,i)=>{const w=1-(i/N)**.75*.93,a=rnd(i)*6.283,d=(.35+.65*rnd(i+.4))*w,x=HOLE[0]+Math.cos(a)*d*(Math.cos(a)<0?560:330),lo=(x<1257?678-.198*(x-142):457+.323*(x-1257))+30,hi=937-.241*(x-517)-34,y=cl(HOLE[1]+Math.sin(a)*d*150+8,lo,hi),z=Math.hypot((x-1290)/74,(y-600)/27)<1;const e=add('abs','',`left:${x-13}px;top:${y-6}px;width:26px;height:12px;border-radius:50%;background:${RED}`,s);return{e,x,y,z,t:mi-.12+(putt+.45-mi)*(i/N)}});
    const gh=Array.from({length:15},(_,i)=>{const m=mk[i*6+1];return{e:add('abs ball','','left:-50px;top:-50px;width:100px;height:100px',s),m,t:m.t-.4}});for(let i=0;i<9;i++)ev(mi+i*(putt-mi)/9,'tick');
    const ms=[[END[0],'this far off',fi-.05,tr-.5,-118],[END[1],'closer',tr+.62,mi-.4,62]].map(([p,x,a,b,dy])=>{const l=add('abs',`<svg width=1920 height=1080><path d="M${p[0]} ${p[1]}L${HOLE[0]} ${HOLE[1]}" stroke="${RED}" stroke-width=7 stroke-linecap=round stroke-dasharray="2 19" fill=none /></svg>`,'left:0;top:0',s),e=add('abs',x,`left:0;top:0;font-size:52px;font-weight:540;color:${RED};white-space:nowrap`,s),mx=(p[0]+HOLE[0])/2,my=(p[1]+HOLE[1])/2;e.style.left=mx-wide(e)/2+(dy>0?70:50)+'px';e.style.top=my+dy-30+'px';return{l,e,a,b,x0:Math.min(p[0],HOLE[0]),x1:Math.max(p[0],HOLE[0]),rev:p[0]>HOLE[0]}});
    roll(g1-.25,1.05,TEE,END[0]);ev(g1-.2,'whoosh2');ev(wr-.05,'wrong');roll(tr-.62,.5,END[0],TEE,io);roll(tr-.08,.85,TEE,END[1]);ev(tr-.05,'whoosh2');roll(mi-.3,.5,END[1],TEE,io);roll(putt,.62,TEE,HOLE,k=>1-(1-k)**1.7);ev(fall+.12,'done');hide(fall,gA-.2);
    // the drop: the same ball, cut off by the front edge of the hole
    const box=add('abs','',`inset:0;clip-path:path('M0 0H1920V600H1354A64 20 0 0 1 1226 600H0Z')`,s),bb=add('abs ball','','left:-100px;top:-100px;width:200px;height:200px',box);
    return t=>{show(q,t,a0+.1,A('mostly')-.25);show(h,t,A('trial')-.12,ch-.6);show(n,t,g1-.2,ch-.6,{dy:14});
      n.textContent='Try '+(t<tr-.1?1:t<mi-.1?2:Math.round(mix(3,5e6,P(t,mi-.1,putt+.5-mi,x=>x**3)))).toLocaleString('en-US');
      const d=dotAt(t),on=t<fall?1:1-P(t,fall,.12),y=d.y+.95*d.r,i0=P(t,a0-.05,.3);put(sh[0],on*i0,d.x+d.r*.78,y-d.r*.1,1);sh[0].style.transform+=` scale(${d.r*2.1/100},${d.r*.62/100})`;put(sh[1],on*i0,d.x+d.r*.1,y,1);sh[1].style.transform+=` scale(${d.r*1.3/100},${d.r*.3/100})`;
      const fo=1-P(t,ch-.42,.22,io);mk.forEach(m=>{m.e.style.opacity=m.z?0:P(t,m.t,.12)*.42*fo});
      gh.forEach(({e,m,t:a})=>{const k=P(t,a,.42),q=ball(along(TEE,[m.x,m.y],k));put(e,t>a&&t<a+.55?.5*(1-P(t,a+.4,.15)):0,q.x,q.y,q.r/50)});
      ms.forEach(m=>{const k=P(t,m.a,.45,io),o=P(t,m.b,.25,io);m.l.style.opacity=(k?1:0)*(1-o);const w=(m.x1-m.x0)*(1-k);m.l.style.clipPath=m.rev?`inset(0 0 0 ${m.x0+w-8}px)`:`inset(0 ${1920-m.x1+w-8}px 0 0)`;show(m.e,t,m.a+.2,m.b,{dy:12})});
      const f=P(t,fall,.3,x=>x*x),b=ball(HOLE);put(bb,t>=fall-.02&&f<1?1:0,b.x,b.y+150*f,b.r/100);bb.style.filter=`brightness(${1-.6*f})`}});
  /* ── the one everybody talks about ────── */
  const su=S('sum'), gs=S('guess'), lm=W('sum','language')-.1;
  // out of the hole
  go(fall+.3,.01,HOLE[0],HOLE[1]+30,44);go(su-.24,.6,960,540,44,170);ground('ink',su-.33,.95,HOLE[0],HOLE[1]+4);ev(su-.33,'whoosh');
  scene('sum',su-.3,gs+.1,s=>{
    const q=['Have you tried it?','It wrote my speech','My nan uses it','It planned our trip','Ask it!','Is it cheating?','It does my recipes','It passed the exam','It named our cat','Mine is polite'].map((x,i)=>{const e=add('abs bub '+(i%3?'paper':''),x,`left:0;top:0;height:104px;line-height:${i%3?101:104}px;border-radius:52px;padding:0 42px;font-size:46px;transform-origin:${i%2?0:100}% 100%;${i%3?'':'background:#ffffff26;color:#fff'}`,s),[cx,cy]=[[300,190],[790,120],[1270,210],[1690,130],[340,500],[1580,470],[290,800],[780,890],[1260,790],[1680,870]][i];e.style.left=cx-wide(e)/2+'px';e.style.top=cy-52+'px';const a=su-.02+((i*3)%10)*.13;i%2||ev(a+.05,'tick');return[e,a,e.offsetLeft+wide(e)/2,e.offsetTop+52]});
    const [,w]=word(s,'Language models',{size:190,y:430,color:'#fff',t:lm+.1,b:gs-.9,arc:190});ev(lm-.35,'whoosh2');
    return t=>{const f=P(t,lm-.4,.42,x=>x*x);q.forEach(([e,a,x,y])=>{pop(e,t,a,lm-.2);e.style.transform+=` translate(${(960-x)*f*.7}px,${(500-y)*f*.7}px)`});w(t)}});
});
