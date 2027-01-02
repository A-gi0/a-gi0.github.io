chapters.push(()=>{
  const f0=S('fall'), A=(w,n)=>W('fall',w,n), tk=A('think')-.35, so=A('so',3)-.35, t0=S('two'), B=(w,n)=>W('two',w,n), OX=1300, OY=475;
  /* ── wouldn't falling prices be best? ─── */
  open('teal',f0,OX,OY,50,{arc:0}); label(f0+.3,'When prices fall',WHITE);
  scene('best',f0-.05,tk+.3,s=>{
    const q=quest(s,'Wouldn’t falling prices be best?',960,150,112,WHITE),l=sp(s,'loaf',300,{flat:1}),tg=tag(s,360,210,150),fe=A('fell')-.5;go(f0+.15,.5,...q.pt,80);for(let i=0;i<3;i++)ev(fe+i*.22,'tick');
    return t=>{iris(s,t,f0,.95,OX,OY);const z=tk-.25,k=cl(Math.floor((t-fe)/.22)+1,0,3);show(q,t,f0+.15,z);at(l,780,800,{o:fade(t,f0+.25,z),calm:1});tg.set('$'+(4-k));pop(tg,t,f0+.35,z,{x:1290,y:mix(440,620,P(t,fe,.7,io)),r:4*Math.sin(t*2.2)+6*hop(t,fe,.8,3,1)})}});
  /* ── your own month ───────────────────── */
  scene('month',tk-.05,so+.3,s=>{
    const gh=svg(s,`<rect x=136 y=560 width=${3600*.34-8} height=190 rx=22 fill=none stroke="#fff" stroke-width=5 stroke-dasharray="16 14"/>`),m=month(s),h=tx(s,'Your month',330,110,116,WHITE),fo=A('food')-.25,pa=A('pay')-.3,mo=A('mortgage')-.35,x=tx(s,'still $1,300',0,300,64,WHITE),bo=A('boss')-.35,bs=sp(s,'minister',330),bl=lab(s,'your boss',1480,548,46,WHITE),btg=tag(s,230,136,92),P_=kf(3600,[[pa,1.1,2400]]),F=kf(900,[[fo+.15,.8,600]]);h.style.left='136px';const st=[136+h.w+14,110+116-10,10];
    go(tk,.5,...st,90);go(fo,.5,136+1650*.34,395,34,120);path(pa-.45,.45,k=>{const a=136+1650*.34,b=136+3600*.34-8;return{x:mix(a,b,io(k)),y:mix(395,655,io(k))-90*Math.sin(Math.PI*k),r:34}});path(pa,mo-.05-pa,k=>{const t=pa+k*(mo-.05-pa);return{x:136+P_(t)*.34-8,y:655,r:34}});go(mo,.55,136+650*.34-4,330,34,160);ev(bo+.9,'done');
    ev(tk+.3,'pop');ev(fo+.5,'done');ev(pa+.3,'whoosh2');ev(mo+.5,'wrong');
    return t=>{const z=so-.05,o=fade(t,tk+.15,z);show(h,t,tk+.1,z);gh.style.opacity=.55*fade(t,pa+.1,z);bl.style.top='-200px';live(bs,t,bo,pa+1.3,1480,535);btg.set(t<bo+.85?'$60':'$40');pop(btg,t,bo+.2,pa+1.3,{x:1720,y:270,r:3*Math.sin(t*2)+7*hop(t,bo+.85,.5,2,1)});m.draw(t,P_(t),1300,F(t),o,{up:[hop(t,mo+.5,.4,1,22),hop(t,fo+.1,.4,1,30),0]});show(x,t,mo+.15,z);x.style.left=136+650*.34+62+'px'}});
  // and the money slows down
  scene('slow',so-.05,t0+.25,s=>{
    const L=loop(s,WHITE,.45),N=['baker','you','shoemaker'],X=[330,960,1570],P_=N.map((n,i)=>sp(s,n,[520,450,440][i])),st=A('stop')-.2,ss=A('stops')-.2,sl=A('slows')-.35,IT=[[sp(s,'shoes',130,{flat:1}),1265,880,st],[sp(s,'loaf',90,{flat:1}),1745,880,ss]];
    const a=so+.05,d=sl+1.1-a;go(so-.05,.1,...L.at(0),44,0);path(so+.05,d,k=>{const[x,y]=L.at(1.86*(1-(1-k)**2.1));return{x,y,r:44}});IT.forEach(q=>ev(q[3]+.25,'wrong'));
    return t=>{const z=t0-.35,g=[sl,st,ss];L.style.opacity=fade(t,so,z);P_.forEach((e,i)=>{live(e,t,so+.24+i*.05,z,X[i],930,{r:-5*fade(t,g[i]+.2,z)});e.style.opacity*=1-.35*P(t,g[i],.5)});
      IT.forEach(([e,x,y,b],i)=>{const k=P(t,b+.1,.55,x=>x*x);live(e,t,so+.36+i*.05,z,x,y+150*k,{r:40*k,o:1-k})})}});
  /* ── a little inflation ───────────────── */
  const ai=B('most')-.35, o0=S('owe');
  ground('teal',t0,0,0,0);label(t0+.3,'When prices creep up',WHITE);
  scene('creep',t0-.05,ai+.3,s=>{
    const PX=.315,m=month(s,136,560,190,PX),cr=B('prices')-.2,py=B('pay')-.3,sy=B('mortgage')-.3,ye=B('so')-.35,li=B('lighter')-.45,ed=ai-.35,P_=kf(3600,[[cr,ed-cr,5250,lin]]),h=add('abs big','',`left:136px;top:110px;font-size:116px;color:#fff;white-space:nowrap`,s),sh=add('abs big','',`left:${136+650*PX+46}px;top:262px;font-size:64px;color:#fff;white-space:nowrap`,s);
    go(t0+.1,.5,136+3592*PX,655,34,90);path(cr,ed-cr,k=>{const t=cr+k*(ed-cr);return{x:136+P_(t)*PX-8,y:655,r:34}});ev(t0+.4,'pop');for(let i=0;i<19;i++)ev(cr+i*(ed-cr)/19,'tick');ev(sy+.15,'pop');
    return t=>{const z=ai,o=fade(t,t0+.05,z),n=cl(Math.floor((t-cr)/(ed-cr)*19)+1,1,20);h.textContent='Year '+n;h.style.opacity=o;m.draw(t,P_(t),1300,900*P_(t)/3600,o,{up:[hop(t,sy+.05,.4,1,22),0,0]});sh.textContent=t<li?'more than a third of your pay':'a quarter of your pay';show(sh,t,t<li?sy+.1:li,t<li?li-.02:z,{od:.1})}});
  // the ground ends at nought: behind that edge, prices fall
  scene('edge',ai-.05,o0+1,s=>{
    const X=p=>640+p*330,GY=700,pr=B('prices',2)-.2,tw=B('two')-.3,sf=B('safe')-.3,fa=B('falling')-.3;let d=`M${X(0)} ${GY}`;for(let y=GY,i=0;y<1100;y+=50,i++)d+=`l${(rnd(i*3)-.5)*56-(i%2?10:-10)} 25l${(rnd(i*7)-.5)*40} 25`;
    const v=svg(s,`<defs><linearGradient id=ed x1=0 x2=0 y1=0 y2=1><stop offset=0 stop-color="#fbf9f5"/><stop offset=1 stop-color="#cfc9bd"/></linearGradient></defs><path d="${d}H2100V${GY}Z" fill="url(#ed)" style="filter:drop-shadow(-10px 8px 16px #0007)"/>${[0,1,2,3].map(p=>`<path d="M${X(p)+(p?0:40)} ${GY+16}V${GY+52}" stroke="${INK}" stroke-width=7 stroke-linecap=round />`).join('')}`),N=[0,1,2,3].map(p=>tx(s,p+'%',X(p)+(p?0:145),GY+74,p==2?100:64)),c=sp(s,'cbank',250),w=tx(s,'2% a year',X(2),290,130,WHITE),f=tx(s,'Falling<br>prices',290,640,92,WHITE,'line-height:1.05;text-align:center'),a=svg(s,`<path d="M290 880V990M240 946L290 996L340 946" fill=none stroke="#fff" stroke-width=13 stroke-linecap=round stroke-linejoin=round />`),ar=svg(s,`<path d="M${X(2)-70} ${GY-70}H${X(0)+44}" fill=none stroke="#fff" stroke-width=9 stroke-linecap=round stroke-linejoin=round /><path d="M${X(0)+84} ${GY-104}L${X(0)+44} ${GY-70}L${X(0)+84} ${GY-36}" fill=none stroke="#fff" stroke-width=9 stroke-linecap=round stroke-linejoin=round />`),[pa,ph_]=ar.querySelectorAll('path'),sl=lab(s,'a safe distance',(X(0)+X(2))/2,GY-172,58,WHITE);f.style.left=290-f.w/2+'px';
    const mv=k=>({x:mix(X(3)+160,X(2),k),y:GY-46,r:46});go(ai,.5,X(3)+160,GY-46,46,90);path(tw-.1,.8,k=>mv(io(k)));ev(tw+.65,'done');ev(sf+.2,'whoosh2');ev(fa+.3,'wrong');
    return t=>{const k=P(t,ai,.55);v.style.opacity=cl((t-ai)/.25);v.style.transform=`translateY(${60*(1-k)}px)`;N.forEach((e,p)=>{show(e,t,ai+.25+p*.06);e.style.opacity*=p==2?1:.62});live(c,t,ai+.15,1e9,1690,GY+6);show(w,t,tw);show(sl,t,sf);ar.style.opacity=cl((t-sf)/.1);draw(pa,P(t,sf,.8,io));ph_.style.opacity=P(t,sf+.7,.2);show(f,t,fa);a.style.opacity=fade(t,fa+.1,1e9);a.style.transform=`translateY(${10*Math.sin(t*3)}px)`}});
});
