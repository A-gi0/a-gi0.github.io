chapters.push(()=>{
  /* ── everybody forgets ────────────────── */
  {const g0=S('forget'), t0=S('sides'), G=(w,n)=>W('forget',w,n), mo=G('in')-.4, nt=G('only')-.3, so=G('so')-.4, ag=G('its')-.3, s0=S('start'), A=(w,n)=>W('start',w,n), he=A('he')-.3, th=A('then')-.35, st=A('so',2)-.4, ki=A('the',5)-.25, fo=G('forgets')-.15;
  let Q;
  // night: the dot is the moon. Above every house hangs what it owes, until nobody remembers
  open('ink',g0,960,540,52,{arc:0});label(g0+.3,'What if we all forgot?',WHITE);
  scene('night2',g0-.05,mo+.95,s=>{const k=stars(s),v=street(s);go(g0+.15,.7,960,190,66,60);for(let i=0;i<5;i++){ev(g0+.35+i*.1,'tick');ev(fo+.1+i*.16,'pop')}ev(fo,'whoosh2');return t=>{k.draw(t,P(t,g0,.6));v.draw(t,g0+.05,1e9,fo)}});
  // morning: the moon becomes the sun, and the same street is still there
  ground('sun',mo,1,960,190);ev(mo,'whoosh');
  scene('morning',mo-.05,so+.3,s=>{
    const v=street(s),no=G('not')-.3,mi=G('missing')-.3,h1=tx(s,'Not one brick is missing',0,76,96),h2=tx(s,'Only the numbers are gone',960,76,96),K=STREET.map(()=>mid(s,'',tick(OK,76),76,76)),E_=STREET.map((_,i)=>svg(s,`<rect x=${STREET[i][2]-(i==4?150:135)} y=${v.top(i)-46} width=${i==4?300:270} height=92 rx=20 fill=none stroke="${INK}" stroke-width=5 stroke-dasharray="14 12" opacity=.5 />`)),W_=['you','baker'].map(n=>sp(s,n,PH[n]*.62));h1.style.left='136px';
    go(mo+.1,1.1,1730,150,84,0);go(nt,.55,...h2.stop,90);K.forEach((_,i)=>ev(mi-.5+i*.13,'pop'));ev(nt+.25,'wrong');
    return t=>{const z=so;v.draw(t,mo,z,mo-9,{still:1,up:i=>hop(t,mi-.5+i*.13,.35,1,16)});show(h1,t,no,nt-.2);show(h2,t,nt+.12,z);K.forEach((q,i)=>pop(q,t,mi-.5+i*.13,nt-.1,{x:STREET[i][2]+STREET[i][1]*.42,y:930-STREET[i][1]*.98}));E_.forEach((q,i)=>q.style.opacity=fade(t,nt+.1+i*.07,z));[[720,1035],[1120,1030]].forEach(([x,y],i)=>{const r=walk(t,mo+.5,2.4,i?1900:-60,x,8,16);live(W_[i],t,mo+.4,z,r.x,y,{up:r.up,r:r.r})})}});
  // not a thing: an agreement, and the number in it is one we made up
  scene('agreement',so-.05,s0+.95,s=>{
    const a=sp(s,'baker',600),b=sp(s,'banker',600),pa=mid(s,'paper','<div class="abs big" style="left:56px;top:54px;font-size:92px">I owe you</div><div class="abs n" style="left:56px;top:190px;font:600 112px Mono;letter-spacing:-.07em;white-space:nowrap"></div>',700,370,'border-radius:30px'),n=pa.querySelector('.n'),h1=tx(s,'A debt was never a thing',960,76,104),h2=tx(s,'It’s an agreement',960,76,104),nu=G('numbers',2)-.3,V_=['$210,000','$7','$999,999','$38,412','$5,000,000','$64','$120,000','$1,000,000'],to=G('up')+.25;go(so,.5,...h1.stop,80);go(ag,.5,...h2.stop,80);Q=h2.stop;ev(ag+.2,'pop');for(let i=0;i<7;i++)ev(nu+i*(to-nu)/7,'key');
    return t=>{const z=1e9,sh=Math.sin(t*6)*3*fade(t,ag+.2,ag+.9);live(a,t,so+.1,z,330,990,{up:hop(t,ag+.15,.4,1,24)});live(b,t,so+.18,z,1590,990,{up:hop(t,ag+.3,.4,1,24)});show(h1,t,so+.2,ag-.2);show(h2,t,ag+.12,z);put(pa,P(t,ag-.1,.35),960,590+sh,mix(.86,1,P(t,ag-.1,.5,back)),-1.5);const i=t<nu?0:Math.min(7,Math.floor((t-nu)/(to-nu)*7)+1);if(n._x!==i)n.textContent=V_[n._x=i]}});
  /* ── and still, it builds things ──────── */
  open('teal',s0,...Q,50,{arc:0});
  scene('reason',s0-.05,st+.3,s=>{
    const bk=A('bricks')-.4,bd=A('builder')-.4,il=A('ill')-.3,br=sp(s,'bricks',330),bu2=sp(s,'builder',430),ok=sp(s,'baker',520),o=sp(s,'ovenw',560,{flat:1}),h=sp(s,'oven',535),h1=tx(s,'And still, it builds things',960,76,104,WHITE),h2=tx(s,'But no reason to start',960,76,104,WHITE),h3=tx(s,'A promise',960,76,104,WHITE),q=says(s,'I’ll bake.',440,160,100,-10,80),T0=il+.35,D=st-.5-T0,bl=A('builds')-.35,BT=['house','school','factory'].map((n,i)=>sp(s,n,[400,400,440][i]));[0,1,2].forEach(i=>ev(bl+.1+i*.16,'pop'));
    go(s0+.15,.55,...h1.stop,90);go(he,.5,...h2.stop,80);go(th,.5,...h3.stop,80);ev(bk+.1,'pop');ev(bd+.1,'pop');ev(il,'pop');for(let i=0;i<5;i++)ev(T0+.1+i*D/5,'tick');ev(st-.5,'done');
    return t=>{const z=st,k=P(t,T0,D,lin);show(h1,t,s0+.15,he-.2);show(h2,t,he+.12,th-.2);show(h3,t,th+.12,z);live(br,t,bk,z,300,960);br.b.style.clipPath=`inset(${100*Math.min(1,k*1.02)}% -5% -5% -5%)`;br.sh.style.opacity=1-k;
      at(o,1050,972,{o:fade(t,bk+.35,z)*(1-P(t,st-.55,.3)),calm:1});at(h,1050,960,{o:k>0?1-P(t,z,.3):0,calm:1});h.b.style.clipPath=`inset(${100-100*k}% -5% -5% -5%)`;h.sh.style.opacity=k;
      live(bu2,t,bd,z,620,985,{up:k>0&&k<1?Math.abs(Math.sin((t-T0)*9))*24:0,r:t<th?-5*P(t,he,.5):-5*(1-P(t,th,.4))});const w=walk(t,th,.95,2050,1590,4,26);live(ok,t,th-.1,z,w.x,985,{up:w.up+hop(t,il+.1,.4,1,26),r:w.r});BT.forEach((e,i)=>live(e,t,bl+i*.16,bk-.15,[420,960,1500][i],960));think_(q,t,il,z,1590,452)}});
  // a story about tomorrow: the words are there first, the bread has to be baked afterwards
  scene('story',st-.05,t0+.25,s=>{
    const b=sp(s,'book',660,{shade:.4}),h=tx(s,'A debt is a story',960,60,104,WHITE),l1=tx(s,'Tomorrow,',690,560,88),l2=tx(s,'I’ll bake.'.replace('.',''),690,665,88),D=loaves(s,4,104,'loafo'),L=loaves(s,4,100),bk=sp(s,'baker',470),to=A('tomorrow')-.35,mk=A('make')-.35,X=i=>1120+(i%2)*205+(i>1?8:0),Y=i=>i>1?860:700;
    go(st,.5,...h.stop,80);go(to+.1,.55,...l2.stop,120);ev(to+.05,'pop');for(let i=0;i<4;i++){ev(to+.3+i*.08,'tick');ev(mk+.1+i*.3,'pop')}ev(mk+1.25,'done');
    return t=>{const z=t0-.35;live(b,t,st+.05,z,960,1030);show(h,t,st+.2,z);show(l1,t,to-.1,z);show(l2,t,to+.1,z);live(bk,t,ki,z,1770,1030,{up:hop(t,mk+.1,1.2,4,26)});D.forEach((e,i)=>at(e,X(i),Y(i),{o:fade(t,to+.3+i*.08,z),calm:1}));L.forEach((e,i)=>{const a=mk+.1+i*.3,[x,y]=fly(t,a,.45,1700,800,X(i),Y(i)-3,120);at(e,x,y,{o:cl((t-a)/.08)*(1-P(t,z,.3)),s:mix(.5,1,P(t,a,.45)),calm:1})})}});
  }
  /* ── one promise, two sides ───────────── */
  const s1=S('sides'), D=(w,n)=>W('sides',w,n), db=D('debt')-.4, it=D('its')-.35, s0=S('skill'), K=(w,n)=>W('skill',w,n), ic=K('nobody')-.35, de=K('nobody',2)-.3, an=K('if')-.4, pe=K('people')-.4, b0=S('blanket'), B=(w,n)=>W('blanket',w,n);
  let HS,BD;
  open('sun',s1,960,180,40,{arc:80});
  scene('sides',s1-.05,s0+.95,s=>{
    const F_=mid(s,'','',940,480,'transform-style:preserve-3d'),face=(h,c,bg,col,r)=>{const e=mid(F_,'mid',`<div><div class=big style="font-size:200px">${h}</div><div style="font-size:58px;font-weight:460;opacity:.8;margin-top:26px;white-space:nowrap">${c}</div></div>`,940,480,`border-radius:34px;backface-visibility:hidden;background:${bg};color:${col};box-shadow:0 24px 50px #0004;text-align:center;transform:rotateY(${r}deg)`);e.style.left='0';e.style.top='0';return e};
    face('Money','what others have promised you','linear-gradient(150deg,#fffdf8,#ebe6db)',INK,0);face('Debt','what you’ve promised others','linear-gradient(150deg,#2f343b,#15171a)','#fff',180);
    const h=tx(s,'The same promise, seen from two sides',960,62,92),a=sp(s,'baker',470),b=sp(s,'you',440);HS=h.stop;go(s1+.15,.5,960,180,40,0);go(it+.05,.5,...h.stop,60);ev(s1+.4,'pop');ev(db+.1,'whoosh2');ev(db+.6,'done');ev(it+.5,'whoosh2');ev(it+1.5,'whoosh2');ev(it+2.2,'done');
    return t=>{const k=P(t,s1+.2,.5,back),r=180*P(t,db,.75,io)+180*P(t,it+.35,1.0,io)+180*P(t,it+1.45,1.0,io);F_.style.opacity=cl((t-s1-.2)/.15);F_.style.transform=`translate(960px,600px) perspective(2600px) scale(${mix(.9,1,k)}) rotateY(${r+3*Math.sin(t*.9)}deg) rotateX(${2*Math.sin(t*.7)}deg)`;show(h,t,it);live(a,t,s1+.25,1e9,225,970,{up:hop(t,D('promised')-.1,.45,1,34)});live(b,t,s1+.35,1e9,1690,970,{up:hop(t,D('promised',2)-.1,.45,1,34)})}});
  /* ── the best asset ───────────────────── */
  open('white',s0,...HS,46,{arc:0});
  scene('skills',s0-.05,an+.95,s=>{
    const k_=sp(s,'bank',600),x_=mid(s,'',cross(RED,170),170,170),nb=K('isnt')-.25,wh=K('what')-.35,N=['teacher','builder','baker','doctor','barber_'],I=['book','house','loaf','hospital','scissors'],IH=[150,200,130,190,190],X=i=>200+i*298,e=N.map(n=>sp(s,n=='barber_'?'you':n,410)),q=I.map((n,i)=>sp(s,n,IH[i],{flat:1})),h1=tx(s,'The best asset you’ll ever own',960,62,110),h2=tx(s,'What you know how to do',960,62,110),h3=tx(s,'Nobody can steal it',960,62,110),h4=tx(s,'Nobody can delete it',960,62,110),th=sp(s,'thief',470),kb=keys(s,['Delete'],290,210),dl=K('delete')-.05,KX=1690,KY=850;kb.k[0].cap.style.fontSize='76px';BD=h4.stop;
    go(s0+.1,.5,...h1.stop,90);go(wh,.5,...h2.stop,80);go(ic,.5,...h3.stop,80);go(de,.5,KX,KY-190,44,60);go(dl-.14,.14,KX,KY-60,44,0,x=>x*x);go(dl+.12,.55,...h4.stop,120);N.forEach((_,i)=>{ev(wh+.1+i*.1,'pop');ev(dl+.3+i*.06,'tick')});ev(nb+.1,'wrong');ev(ic+.6,'whoosh2');ev(dl,'key');ev(dl+.5,'done');
    return t=>{const z=1e9;show(h1,t,s0+.15,wh-.2);show(h2,t,wh+.12,ic-.2);show(h3,t,ic+.12,de-.3);show(h4,t,de+.22,z);live(k_,t,s0+.2,wh-.05,960,960);pop(x_,t,nb,wh-.05,{x:1290,y:420});e.forEach((p,i)=>live(p,t,wh+.1+i*.1,z,X(i),985,{up:hop(t,dl+.3+i*.06,.4,1,26)}));q.forEach((p,i)=>live(p,t,wh+.3+i*.1,z,X(i),510,{up:hop(t,dl+.3+i*.06,.4,1,30)}));
      const w=walk(t,ic,.8,2150,1690,4,18),w2=walk(t,ic+1.0,.55,0,480,3,24);at(th,w.x+w2.x,1000,{o:t>ic&&t<ic+1.75?1:0,up:w.up+w2.up,r:w.r-5*fade(t,ic+.8,ic+1.1)});const k=P(t,de,.4);put(kb,cl((t-de)/.12),KX,KY+60*(1-k));kb.k[0].press(t,dl)}});
  // the number on your phone is gone tonight. In the morning somebody wants bread
  ground('ink',an,.9,...BD);ev(an,'whoosh');
  scene('gone',an-.05,pe+.95,s=>{
    const k=stars(s),A=phone(s,'Your account',640),me=sp(s,'you',520),di=K('disappeared')-.25,V_='$2,418.07',C_=[...V_].map((c,i)=>add('abs',c,'left:0;top:0;font:600 92px Mono;color:#fff;transform-origin:0 0',s));A.n.style.fontSize='56px';go(an+.15,.55,960,540+A.by,A.br,60);V_.split('').forEach((_,i)=>ev(di+i*.07,'tick'));ev(di+.9,'wrong');
    return t=>{k.draw(t,P(t,an,.6));put(A,cl((t-an-.1)/.15),960,540,mix(.92,1,P(t,an+.1,.5,back)));A.set(t<di?V_:[...V_].map((c,i)=>t>di+i*.07?'\u00a0':c).join(''));live(me,t,an+.2,1e9,430,960,{r:-4*P(t,di+.6,.4)});
      // the digits float off like the numbers in a dream
      C_.forEach((c,i)=>{const p=(t-di-i*.07)/1.5;if(p<0||p>1){c.style.opacity=0;return}put(c,1-p,960-136+i*30.2+((i*53)%9-4)*26*p,418-330*p*p-60*p,.6+.5*p,((i%2)?1:-1)*50*p)})}});
  ground('sun',pe,.9,960,540+640*.42);ev(pe,'whoosh');
  scene('morning3',pe-.05,b0+.95,s=>{
    const v=street(s),N=['you','granny','builder','woman','kid','farmer'],e=N.map(n=>sp(s,n,PH[n]*.72)),br=K('bread')-.3,L=loaves(s,4,92);go(pe+.1,.9,1730,140,84,60);[0,1,2,3].forEach(i=>ev(br+i*.12,'pop'));
    return t=>{v.draw(t,pe,1e9,pe-9,{still:1});e.forEach((p,i)=>{const w=walk(t,pe+.15+i*.06,1.5,-120-i*130,1010-i*165,8,16);live(p,t,pe+.1,1e9,w.x,1040,{up:w.up,r:w.r})});L.forEach((p,i)=>live(p,t,br+i*.12,1e9,[1190,1300,1410,1300][i],[1040,1040,1040,962][i]))}});
  /* ── and the blanket ──────────────────── */
  const te=B('still')-.3, tr=B('but')-.3, ov=B('as')-.3, END=F.total;
  open('white',b0,960,560,50,{arc:40});
  scene('note2',b0-.05,te+.3,s=>{const n=note(s,{w:900});go(b0+.15,.5,960,540,38,110);return t=>put(n,fade(t,b0+.05,te),960,540+8*Math.sin(t*1.1),mix(.9,1,P(t,b0+.05,.6,back)),-3+.6*Math.sin(t*.9))});
  film('white','bed',te,tr+.3,track([[te,40],[tr+.3,96]]),{x:1198,y:444});ev(te,'whoosh');go(te+.05,.5,360,852,44,120);
  ground('white',tr,.8,360,852);ev(tr,'whoosh');
  scene('promise2',tr-.05,ov+.3,s=>{const n=note(s,{w:1040,art:'billiou'}),c=lab(s,'a pretty good promise',960,850,76);go(tr+.1,.55,960+1040*.2185,480+1040*.4286*.062,12,210);ev(tr+.55,'pop');return t=>{put(n,fade(t,tr+.1,ov),960,480,mix(.94,1,P(t,tr+.1,.6,back)),0);show(c,t,B('promise')-.4,ov)}});
  // somebody is baking: the dot is the fire in the oven
  scene('baking',ov-.05,END+1,s=>{
    const o=sp(s,'oven',640),b=sp(s,'baker',620),bk=B('baking')-.35,L=loaves(s,5,104),gl=mid(s,'','',520,520,'border-radius:50%;background:radial-gradient(closest-side,#ff8a3c88,#ff8a3c00)');const fx=806,fy=722;go(ov+.1,.55,fx,fy,62,160);ev(ov+.6,'pop');for(let i=0;i<5;i++)ev(bk+.1+i*.28,'pop');ev(bk+1.6,'done');
    return t=>{live(o,t,ov+.05,1e9,800,930);live(b,t,ov+.15,1e9,1300,960,{up:hop(t,bk,1.5,4,20)});put(gl,P(t,ov+.6,.5)*(.8+.12*Math.sin(t*7)+.08*Math.sin(t*11)),fx,fy);L.forEach((e,i)=>{const a=bk+.1+i*.28,p=[[1560,960],[1740,960],[1600,866],[1745,868],[1668,774]][i],[x,y]=fly(t,a,.55,fx,fy+60,p[0],p[1],330);at(e,x,y,{o:cl((t-a)/.08),s:mix(.4,1,P(t,a,.5)),calm:t>a+.6?0:1})})}});
});
