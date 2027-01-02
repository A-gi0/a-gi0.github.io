chapters.push(()=>{
  // a hundred dollars in a drawer: closed and open are two pictures of the same chest, drawn to the same width
  const D=(w,n)=>W('drawer',w,n),A=(w,n)=>W('aim',w,n),a0=S('aim'),t0=S('ten');
  const lk=D('lock')-.3,co=D('come')-.35,op=D('every')-.4,bu=D('but')-.4,ha=D('half')-.35;
  ground('teal',0,0,0,0);label(.6,'The drawer',WHITE);
  scene('drawer',0,bu+.3,s=>{
    const X=960,Y=960,dO=sp(s,'drawero',710),box=add('abs','','inset:0;clip-path:inset(0 0 '+(1080-(Y-710*.395))+'px 0)',s),N_=[0,1,2,3,4].map(()=>note(box,{w:470})),dC=sp(s,'drawer',514),h=tx(s,'$100',960,56,150,WHITE),h2=tx(s,'Still $100',960,56,150,WHITE),cal=page_(s,380,'Year 1',74),yr=t=>1+Math.floor(34.99*cl((t-co-.25)/(D('years')+.35-co-.25))),kn=[X,Y-514+514*.535];
    hide(-1,.02);go(-.2,.1,...h.stop,0);go(lk+.1,.42,...kn,38,120);go(op+.2,.5,...h2.stop,160);ev(.9,'whoosh2');ev(lk+.05,'wrong');ev(lk+.5,'key');for(let i=0;i<12;i++)ev(co+.3+i*.13,'tick');ev(op+.05,'whoosh2');for(let i=0;i<5;i++)ev(D('still')-.3+i*.09,'tick');
    // the notes hang over the open drawer, go down into it, and come up again as they were
    const up=t=>{const a=P(t,D('dollars')-.1,.9,io),b=P(t,op+.1,.75,back);return 1-a+(t>lk?b:0)};
    return t=>{const c_=P(t,lk,.16,lin)*(1-P(t,op,.16,lin)),shut=c_>.5,z=bu,o=1-P(t,z,.3),sq=1-.05*Math.sin(Math.PI*cl((t-lk)/.3))-.05*Math.sin(Math.PI*cl((t-op)/.3));
      at(dO,X,Y,{o:o*(1-c_),calm:1,sy:t<op?1:sq});at(dC,X,Y,{o:o*c_,calm:1,sy:sq,up:0});
      N_.forEach((e,i)=>{const k=up(t-i*.05),y=mix(Y-170,Y-545+Math.abs(i-2)*16,k),x=X+(i-2)*mix(58,t<lk?190:250,k);put(e,shut?0:o,x,y-(t<lk?6*Math.sin(t*1.7+i):0),mix(.86,1,k),(i-2)*mix(1.5,5,k))});
      show(h,t,-1,lk-.1);show(h2,t,op+.25,z);live(cal,t,co,op+.05,1560,800)}});
  // the same hundred dollars, half the shopping
  scene('basket',bu-.05,a0+1,s=>{
    const G=['coffee','shoes','fish','book','loaf','cap','salt','scissors'],H=[250,150,165,150,150,170,215,230],X=i=>930+(i%4)*260,Y=i=>i>3?930:590,g=G.map((n,i)=>sp(s,n,H[i],{seed:i})),N_=[0,1,2,3,4].map(()=>note(s,{w:470})),h=tx(s,'But it buys half as much',960,70,120,WHITE),l=lab(s,'still $100',400,905,66,WHITE),GO=[1,3,4,6];
    go(bu+.1,.55,...h.stop,90);G.forEach((_,i)=>ev(bu+.35+i*.06,'pop'));GO.forEach((_,i)=>ev(ha+.1+i*.16,'wrong'));
    return t=>{show(h,t,bu+.15);N_.forEach((e,i)=>put(e,cl((t-bu-.1)/.2),400+(i-2)*12,mix(560,[330,440,550,660,770][i],P(t,bu+.1,.6)),.9,(i%2?1:-1)*2.5+1.2*Math.sin(t*1.3+i)));show(l,t,bu+.5);
      g.forEach((e,i)=>{const j=GO.indexOf(i),k=j<0?0:P(t,ha+.1+j*.16,.6,x=>x*x);live(e,t,bu+.3+i*.06,1e9,X(i),Y(i)+260*k,{o:1-k,r:(i%2?50:-50)*k})})}});
  /* ── nobody broke in ──────────────────── */
  const an=A('and')-.35,it=A('its')-.35,so=A('so')-.35,wy=A('and',2)-.3;
  {const X=960;open('ink',a0,X,330,40,{arc:60})}
  scene('thief',a0-.05,it+.3,s=>{
    const d=sp(s,'drawer',400),th=sp(s,'thief',520),x_=mid(s,'',cross(RED,170),170,170),h1=tx(s,'Nobody broke in',960,80,130,WHITE),h2=tx(s,'And it isn’t a mistake',960,80,130,WHITE),kn=[700,940-400+214];
    go(a0+.5,.5,...h1.stop,100);go(an+.05,.5,...h2.stop,80);ev(a0+.35,'whoosh2');ev(A('broke')+.15,'wrong');
    return t=>{const z=it;show(h1,t,a0+.3,an-.15);show(h2,t,an+.15,z);live(d,t,a0+.15,z,700,940);const w=walk(t,a0+.3,.7,1650,1270,4,30);live(th,t,a0+.3,an+.1,w.x+420*P(t,A('broke')+.35,.9,x=>x*x),940,{up:w.up,r:w.r,o:1-P(t,A('broke')+.5,.7)});pop(x_,t,A('broke')+.05,an,{x:1270,y:660})}});
  // it is the aim
  scene('target',it-.05,so+.3,s=>{
    const c=sp(s,'cbank',470),m=sp(s,'minister',470),b=sp(s,'banker',500),ai=A('aiming')-.5,h=tx(s,'It’s what they aim for',960,70,124,WHITE),R_=[330,250,170,90],T_=mid(s,'',R_.map((r,i)=>`<div class="abs paper" style="left:${330-r}px;top:${330-r}px;width:${2*r}px;height:${2*r}px;border-radius:50%;${i%2?'background:linear-gradient(150deg,#2b6668,#174345)':''}"></div>`).join(''),660,660);
    go(it,.55,...h.stop,90);path(ai,.75,k=>{const e=k<.28?-.22*Math.sin(Math.PI/2*k/.28):mix(-.22,1,(k-.28)/.72);return{x:mix(h.stop[0],1400,Math.max(0,e))-(e<0?60*e:0)*-1,y:mix(h.stop[1],640,Math.max(0,e))-(e<0?-e*40:0)-90*Math.sin(Math.PI*Math.max(0,e)),r:mix(h.stop[2],46,Math.max(0,e))}});ev(ai+.2,'whoosh2');ev(ai+.72,'done');
    return t=>{const z=so,q=hop(t,ai+.72,.3,1,1);show(h,t,it+.15,z);live(c,t,it+.15,z,500,930);live(m,t,A('people')-.3,z,330,1000);live(b,t,A('people')-.2,z,680,1000);put(T_,fade(t,it+.2,z),1400,640,mix(.9,1,P(t,it+.2,.5,back))*(1+.03*q),0)}});
  scene('who',so-.05,t0+1,s=>{
    const q1=quest(s,'So who got the other half?',960,190,122,WHITE),q2=quest(s,'And why would anybody want that?',960,390,104,WHITE),n=mid(s,'',`<div class=abs style="inset:0;overflow:hidden;width:50%"><img src="art/bill20.jpg" style="width:840px;height:360px;display:block"></div><div class=abs style="left:50%;right:0;top:0;bottom:0;border:6px dashed #ffffffaa;border-left:0"></div>`,840,360);
    go(so,.5,...q1.pt,80);go(wy,.5,...q2.pt,110);ev(so+.3,'pop');ev(wy+.3,'pop');
    return t=>{show(q1,t,so+.15);show(q2,t,wy);q1.style.opacity*=1-.5*P(t,wy,.4);put(n,P(t,so+.25,.4),960,760,mix(.94,1,P(t,so+.25,.5)),1.2*Math.sin(t))}});
});
