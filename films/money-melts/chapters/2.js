chapters.push(()=>{
  /* ── shrink the world: ten people, ten loaves and ten dollars ── one long shot, see three/paths.js */
  const t0=S('ten'),X=(w,n)=>W('ten',w,n),a0=S('auction'),A=(w,n)=>W('auction',w,n),c0=S('cars'),C=(w,n)=>W('cars',w,n),f0=S('fast');
  open('sun',t0,...here(),{arc:0});
  PART.bread();nights.push([SH.bread.dusk+.2,SH.bread.dawn+.4]);label(X('shrink')+.9,'Inflation');
  // the whole world gets smaller, until it fits into the dot
  scene('world',t0-.05,SH.bread.a+.5,s=>{
    const g=add('abs','','left:0;top:0;width:1920px;height:1080px;transform-origin:960px 620px',s),sh=X('shrink')-.15,B_=['school','bigbakery','house','factory','shop','house','hospital','bank'],P_=['farmer','granny','you','teacher','kid','woman','builder','shoemaker','banker','hired','doctor','minister'],b=B_.map((n,i)=>sp(g,n,n=='school'?230:330,{seed:i})),p=[...Array(34)].map((_,i)=>sp(g,P_[(i*5)%12],190,{seed:i})),h=tx(g,'The world',960,60,170);
    go(t0+.25,.6,960,620,46,60);ev(sh,'whoosh2');
    return t=>{const k=P(t,sh,1.05,x=>x*x*(3-2*x));g.style.transform=`scale(${1-k})`;g.style.visibility=k<1?'inherit':'hidden';h.style.opacity=P(t,t0+.1,.3);b.forEach((e,i)=>at(e,140+i*235,640,{o:P(t,t0+.05+i*.02,.3)}));p.forEach((e,i)=>{const r=i>>4?1:0,n=r?18:16,j=r?i-16:i;at(e,(r?70:125)+j*(r?105:112),r?1020:840,{o:P(t,t0+.05+(i%9)*.03,.3),up:hop(t,t0+.4+(i%7)*.05,.5,1,16)})})}});
  /* ── the auction ──────────────────────── */
  const on=A('one')-.35,te=A('ten')-.35,wa=A('want')-.3,tw=A('twice')-.3,sm=A('the',2)-.35,se=A('it',2)-.35;
  open('teal',a0,960,190,46,{arc:60});
  scene('auction',a0-.05,c0+1,s=>{
    const au=sp(s,'auctioneer',590),pd=sp(s,'pedestal',170),gt=sp(s,'guitar',610),tg=tag(s,230,134,86),T_=[['An auction',a0+.25],['One old guitar',on],['Ten people want it',te],['Twice the cash',tw],['The same guitar',sm],['Twice the price',se]].map(([x,t])=>[tx(s,x,1400,62,100,WHITE),t]),N=['you','granny','farmer','teacher','woman','shoemaker','builder','minister','kid','doctor'],PX=i=>1135+(i%5)*170,PY=i=>i>4?985:620,pp=N.map((n,i)=>sp(s,n,n=='kid'?200:n=='doctor'?255:PH[n]*.72)),pl=N.map(()=>mid(s,'paper mid big','$100',132,60,'border-radius:30px;font-size:36px')),hit=t=>hop(t,se+.55,.34,1,1);
    T_.forEach(([e,t])=>go(t,.5,...e.stop,90));ev(on+.2,'pop');N.forEach((_,i)=>{ev(te+.1+i*.06,'tick');ev(wa+.05+i*.05,'pop');ev(tw+.25+i*.07,'tick')});ev(sm+.25,'pop');ev(se+.7,'done');for(let i=0;i<8;i++)ev(se+.1+i*.06,'tick');
    return t=>{const z=1e9;T_.forEach(([e,a],i)=>show(e,t,a+.12,T_[i+1]?T_[i+1][1]-.12:z));live(au,t,a0+.15,z,225,985,{r:-3*hit(t)+1.5*Math.sin(t*1.1)});live(pd,t,on-.1,z,640,985);live(gt,t,on,z,640,870,{up:hop(t,sm+.25,.45,1,34),r:3*Math.sin(t*.9)*0});
      const v=Math.round(mix(100,200,P(t,se+.1,.55,io))/5)*5;tg.set('$'+v);pop(tg,t,wa+.1,z,{x:868,y:330,r:3*Math.sin(t*1.8)+8*hit(t),end:1+.12*P(t,se+.1,.5)});
      pp.forEach((e,i)=>live(e,t,te+.08+i*.06,z,PX(i),PY(i),{up:hop(t,wa+(i%4)*.07,.42,1,26)+hop(t,tw+.3+(i%5)*.07,.4,1,22)}));pl.forEach((e,i)=>{const k=t>tw+.25+i*.07;e.textContent=k?'$200':'$100';e.style.color=k&&t<sm?OK:INK;pop(e,t,wa+.05+i*.05,z,{x:PX(i),y:PY(i)-pp[i].h-44,end:1+.14*hop(t,tw+.25+i*.07,.3,1,1)})})}});
  /* ── the pandemic: some of both ───────── */
  const ha=C('handed')-.3,fa=C('factories')-.35,st=C('still')-.25,nw=C('new',2)-.35,mi=C('missing')-.35,ch=C('because')-.3,so=C('so')-.35,am=C('and',2)-.35,sm_=C('some')-.35,bt=C('both')-.3,fo=C('forty')-.35;
  open('white',c0,...here(),{arc:0});
  scene('both',c0-.05,nw+.3,s=>{
    const h=tx(s,'The pandemic: some of both',960,60,110),v=svg(s,`<path d="M960 250V1000" stroke="${INK}" stroke-width=4 stroke-dasharray="4 18" stroke-linecap=round opacity=.4 />`),g=sp(s,'gov',470),f=sp(s,'factory',470),l1=tx(s,'More money',480,905,84),l2=tx(s,'Fewer things',1440,905,84),N_=[...Array(12)].map(()=>note(s,{w:190})),SM=[...Array(26)].map(()=>mid(s,'paper','',70,70,'border-radius:50%')),x_=mid(s,'',cross(RED,130),130,130);
    go(c0+.45,.5,...h.stop,60);go(fa,.5,960,300,40,40);ev(sm_+.2,'pop');ev(bt+.2,'pop');for(let i=0;i<6;i++)ev(ha+.1+i*.13,'pop');ev(st+.2,'wrong');
    return t=>{const z=nw;show(h,t,c0+.15,z);v.style.opacity=fade(t,sm_,z);live(g,t,sm_,z,480,870);show(l1,t,ha+.1,z);live(f,t,bt,z,1440,870,{o:1-.45*P(t,st+.1,.5)});show(l2,t,st,z);pop(x_,t,st+.15,z,{x:1440,y:660});
      // notes leave the dome in all directions
      N_.forEach((e,i)=>{const a=ha+.05+i*.15,d=1.5,p=cl((t-a)/d),u=(i*.618%1)*2-1;put(e,p>0&&p<1?cl(p/.08)*cl((1-p)/.25)*(1-P(t,z,.3)):0,480+u*400*p,440-330*p+560*p*p,mix(.5,1,Math.min(1,p*3)),u*50*p)});
      // the chimneys smoke until the factory stops
      SM.forEach((e,i)=>{const u=t-bt-.4-i*.15,c=i%2,p=u/1.5;put(e,p>0&&p<1&&t-u+0<1e9&&bt+.4+i*.15<st+.1?.85*cl(p/.15)*(1-p):0,(c?1580:1502)-c*6+30*p*(c?1:.6),395-190*p,.45+1.1*p)})}});
  const CHIP=(c,f,d)=>`<svg width=300 height=300 viewBox="0 0 300 300" style="display:block;overflow:visible"><g fill=none stroke="${c}" stroke-width=12 stroke-linecap=round ${d?'stroke-dasharray="16 18"':''}>${[75,112,150,188,225].map(x=>`<path d="M${x} 52V14M${x} 248V286M52 ${x}H14M248 ${x}H286"/>`).join('')}</g><rect x=52 y=52 width=196 height=196 rx=20 fill="${f}" stroke="${c}" stroke-width=${d?10:0} ${d?'stroke-dasharray="26 20"':''}/>${d?'':`<rect x=98 y=98 width=104 height=104 rx=10 fill="#3c444c"/><circle cx=76 cy=76 r=7 fill="#8a939c"/>`}</svg>`;
  scene('chips',nw-.05,so+.3,s=>{
    const h1=tx(s,'New cars, never finished',960,70,112),h2=tx(s,'One small thing is missing',960,70,112),c=sp(s,'usedcaro',440,{flat:1}),k1=mid(s,'',CHIP(INK,'#17191c',0),300,300),k2=mid(s,'',CHIP(INK,'none',1),300,300),l=lab(s,'computer chip',1620,790,54),w=svg(s,`<path d="M1450 610Q1260 480 1010 610" fill=none stroke="${INK}" stroke-width=7 stroke-dasharray="2 22" stroke-linecap=round />`);
    go(nw,.5,...h1.stop,80);go(mi,.5,...h2.stop,70);ev(nw+.3,'pop');ev(ch+.2,'pop');ev(mi+.25,'wrong');
    return t=>{const z=so,g=P(t,mi+.1,.45,io);show(h1,t,nw+.15,mi-.1);show(h2,t,mi+.15,z);at(c,700,930,{o:fade(t,nw+.15,z),calm:1,r:.4*Math.sin(t)});put(k1,fade(t,ch,z)*(1-g),1620,610,mix(.8,1,P(t,ch,.45,back))-.2*g,0);put(k2,g*(1-P(t,z,.3)),1620,610,1);show(l,t,ch+.15,z);w.style.opacity=.6*fade(t,ch+.2,z)}});
  scene('used',so-.05,f0+1,s=>{
    const h1=tx(s,'So everybody wanted the used ones',960,70,100),h2=tx(s,'About 40% more, in a single year',960,70,100),c=sp(s,'usedcar',350),tg=tag(s,430,160,104),N=['farmer','teacher','you','woman','builder','granny'],X=[115,275,430,1490,1645,1800],e=N.map((n,i)=>sp(s,n,PH[n]*1.02)),us=x=>'$'+(Math.round(x/100)*100).toLocaleString('en-US');
    go(so,.5,...h1.stop,80);go(am,.5,...h2.stop,80);N.forEach((_,i)=>ev(so+.3+i*.07,'tick'));for(let i=0;i<10;i++)ev(fo+i*.11,'tick');ev(fo+1.25,'done');
    return t=>{const z=1e9,k=P(t,fo,1.2,io);show(h1,t,so+.15,am-.12);show(h2,t,am+.12,z);live(c,t,so+.05,z,960,950,{up:hop(t,fo+1.15,.4,1,20)});e.forEach((q,i)=>{const s_=i<3?-1:1,w=walk(t,so+.25+(i%3)*.08,.8,X[i]+s_*330,X[i],4,24);live(q,t,so+.25+(i%3)*.08,z,w.x,950,{up:w.up+hop(t,C('wanted')-.2+(i%4)*.1,.42,1,28),r:w.r})});tg.set(us(mix(10000,14000,k)));pop(tg,t,so+.5,z,{x:960,y:300,r:2.5*Math.sin(t*1.7),end:1+.1*k})}});
});
