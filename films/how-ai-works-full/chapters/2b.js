chapters.push(()=>{
  const kn=(a,b)=>{for(let x=a;x<b;x+=.09)ev(x,'key')};
  // a value that moves on at given moments: [[when, how long, to]…]
  const keyed=(v0,l)=>t=>l.reduce((v,[a,d,w])=>mix(v,w,P(t,a,d,io)),v0);
  /* ── a street that runs on words ──────── */
  const w0=S('world'), k0=S('code'), X=(w,n)=>W('world',w,n), gr=ground('white',w0-.33,.95,960,540);go(w0-.73,.42,960,540,44,90);ev(w0-.33,'whoosh');label(w0+.3,'A world made of words');
  {
    const lo=X('loan'),pr=X('promise'),la=X('law'),ma=X('marriage'),id=X('do'),sl=X('school'),sn=X('science'),me=X('medicine'),al=X('all'),tk=X('take'),bk=X('bank'),ni=X('nice'),ru=X('runs');
    const fr=add('abs','','left:0;top:0;width:4240px;height:2160px;transform-origin:0 0',gr);add('abs','<img src="frames/street/0001.jpg" style="width:4240px;height:2160px;display:block">','inset:0',fr);
    // the camera: what is in the middle, and how close
    const cx=keyed(2320,[[lo-.75,.95,1290],[la-.55,.8,1700],[ma-.6,.85,2325],[sl-.6,.9,3123],[al-.3,1.3,2320],[bk-.75,1.25,668]]),cy=keyed(1080,[[lo-.75,.95,1190],[al-.3,1.3,1080],[bk-.75,1.25,1400]]),cs=keyed(.5,[[lo-.75,.95,.86],[al-.3,1.3,.5],[bk-.75,1.25,1.45]]);
    const pt=(x,y,t)=>[(x-cx(t))*cs(t)+960,(y-cy(t))*cs(t)+540];
    // the words each of them runs on
    const bb=[['I’ll pay it back.',933,1090,pr,0],['Stop at red.',1669,917,la+.05,0],['I do.',2320,857,id-.15,0],['2 + 2 = 4',2860,981,sl,0],['E = mc²',3080,790,sn,1],['Femur. E. coli.',3713,1084,me,0]].map(([x,c,y,a,k],i)=>{const e=add('abs bub '+(k?'me':'paper'),x,`left:0;top:${y-172}px;height:172px;line-height:166px;border-radius:86px;padding:0 74px;font-size:96px;font-weight:460;transform-origin:50% 100%`,fr);e.style.left=c-e.offsetWidth/2+'px';ev(a,'pop');ev(tk+.05+i*.07,'tick');return[e,a,tk-.05+i*.07]});
    const gs=add('scene','','visibility:inherit;display:block',gr),[h,hw]=word(gs,'It all runs on words',{size:170,y:150,t:ru-.35,b:lo-.75,arc:150}),nb=add('abs big','A nice building','left:110px;top:440px;font-size:100px',gs);ev(ni,'tick');ev(tk,'whoosh2');
    // the dot rolls along the pavement
    const dx=keyed(1180,[[la-.55,.75,1950],[ma-.6,.8,2600],[sl-.6,.85,3330],[al-.3,1.3,2320],[bk-.75,1.25,560]]),at=t=>{const[x,y]=pt(dx(t),1740,t),r=30+(cs(t)-.5)*26;return{x,y:y-r,r}},t0=lo-.3,t1=k0-.8,sh=[add('abs','','left:-50px;top:-50px;width:100px;height:100px;border-radius:50%;background:radial-gradient(closest-side,#00000050,#0000)',gs),add('abs','','left:-50px;top:-50px;width:100px;height:100px;border-radius:50%;background:radial-gradient(closest-side,#00000070,#0000)',gs)];
    {const q=at(t0);go(t0-.55,.55,q.x,q.y,q.r,120)}path(t0,t1-t0,k=>at(t0+k*(t1-t0)));
    draws.push(t=>{if(t<w0-.4||t>k0+1)return;const s=cs(t);fr.style.transform=`translate(${960-cx(t)*s}px,${540-cy(t)*s}px) scale(${s})`;
      bb.forEach(([e,a,z],i)=>{const k=P(t,a-.12,.5,back),o=P(t,z,.45,x=>x*x);put(e,cl((t-a+.12)/.15)*(1-o),0,-420*o,mix(.7,1,k),(i%2?7:-7)*o)});hw(t);show(nb,t,ni-.15,k0-.7);
      const d=at(t),o=cl((t-t0+.1)/.2)*(1-P(t,t1-.05,.15)),y=d.y+.96*d.r;put(sh[0],o,d.x+d.r*.8,y-d.r*.08);sh[0].style.transform+=` scale(${d.r*2.2/100},${d.r*.6/100})`;put(sh[1],o,d.x+d.r*.1,y);sh[1].style.transform+=` scale(${d.r*1.4/100},${d.r*.3/100})`});
  }
  /* ── and underneath: code ─────────────── */
  const K=(w,n)=>W('code',w,n), l0=S('letters');
  open('teal',k0-.33,960,540,44);label(k0+.2,'Code is a language','#fff',2.6);
  scene('code',k0-.3,l0+.1,s=>{
    const un=K('underneath'),ln=K('language')-.25,co=K('code'),cg=K('change'),fm=K('moves'),wb=K('website'),wr=K('written'),o=wb-.4,e=l0-.62;
    // right: the folders you see. left: the words they are made of, which slide out from underneath
    const cd=add('abs ik card','<div class=abs style="left:52px;top:44px;font-size:42px;font-weight:460;opacity:.6">Underneath: code</div>','left:150px;top:200px;width:740px;height:660px',s),ds=add('abs paper card','<div class=abs style="left:52px;top:44px;font-size:42px;font-weight:460;opacity:.6">What you see</div>','left:1030px;top:200px;width:740px;height:660px;z-index:-1',s);s.style.isolation='isolate';
    const cl0=['folders = [','',"",'',']'].map((x,i)=>add('abs',x,`left:56px;top:${136+i*92}px;font:520 58px/80px Mono;letter-spacing:-.04em;white-space:pre;color:#ffffff90`,cd));
    const N=['Work','Photos','Recipes'],to=[1,2,0],it=N.map((n,i)=>({w:add('abs',`"${n}"<span style="color:#ffffff70">,</span>`,`left:126px;top:${228}px;font:560 58px/80px Mono;letter-spacing:-.04em;white-space:pre;color:#fff`,cd),f:add('abs',`<div class=abs style="left:0;top:0;width:150px;height:118px">${FOLDER}</div><div class="abs big" style="left:196px;top:26px;font-size:72px">${n}</div>`,'left:56px;top:132px;width:600px;height:130px',ds),i}));
    go(k0-.02,.5,1030+700,236,26,150);ev(k0+.2,'pop');ev(ln-.05,'whoosh2');go(ln+.1,.55,150+700,236,26,120);ev(co,'tick');
    // the dot takes the last word and puts it first
    const Xw=150+126-34,Yw=j=>200+228+92*j+40;go(cg-.45,.4,Xw,Yw(2),18,60);path(cg-.02,.55,k=>({x:Xw-46*Math.sin(Math.PI*k),y:mix(Yw(2),Yw(0),io(k)),r:18}));ev(cg+.5,'tick');go(fm-.5,.4,1030+30,200+132+59,22,70);ev(fm-.05,'whoosh2');ev(fm+.4,'done');
    // what you see, and what it is written in: every card turns round
    const st='stroke="#17191c" stroke-width="5" fill="none"',PIC=[`<rect x=3 y=3 width=434 height=314 rx=20 style="fill:#fff" ${st}/><path d="M3 56h434" ${st}/><circle cx=34 cy=30 r=8 /><circle cx=60 cy=30 r=8 /><circle cx=86 cy=30 r=8 /><rect x=30 y=84 width=380 height=124 rx=12 fill="${SUN}"/><rect x=30 y=232 width=250 height=18 rx=9 opacity=.75 /><rect x=30 y=266 width=180 height=18 rx=9 opacity=.3 />`,
      `<rect x=3 y=3 width=434 height=314 rx=20 fill="#17191c"/><path d="M3 250h434v47a20 20 0 0 1-20 20H23a20 20 0 0 1-20-20Z" fill="#2f7a74"/><rect x=150 y=176 width=54 height=76 rx=8 fill="${SUN}"/><rect x=300 y=142 width=54 height=110 rx=8 fill="${SUN}"/><path d="M52 60h40M72 40v40" stroke="#fff" stroke-width=6 opacity=.5 />`,
      `<rect x=3 y=3 width=434 height=314 rx=20 style="fill:#fff" ${st}/><text x=34 y=58 font-size=34 opacity=.6>Balance</text><text x=32 y=140 font-size=80 font-weight=600 letter-spacing=-3>$ 2,410</text><path d="M34 176h372M34 232h372" stroke="#17191c" stroke-width=3 opacity=.16 /><text x=34 y=216 font-size=32>Rent</text><text x=404 y=216 font-size=32 text-anchor=end>− 900</text><text x=34 y=274 font-size=32>Salary</text><text x=404 y=274 font-size=32 text-anchor=end fill="#2f9e6b">+ 3,100</text>`];
    const C=[['A website',wb,['&lt;h1&gt;Fresh bread&lt;/h1&gt;','&lt;p&gt;From 7 am&lt;/p&gt;','&lt;button&gt;','  Order a cake','&lt;/button&gt;']],['A game',K('game'),['if key == "space":','    dot.jump()','','if dot.hits(wall):','    game.over()']],['A bank account',K('account')-.25,['balance = 2410','','if rent.is_due:','    balance -= 900','    landlord += 900']]].map(([n,a,l],i)=>{const x=110+i*580,y=230,bx=`left:${x}px;top:${y}px;width:540px;height:580px`;ev(a,'pop');ev(wr+i*.12+.05,'tick');
      const A=add('abs paper card',`<svg class=abs style="left:50px;top:50px" width=440 height=320 viewBox="0 0 440 320">${PIC[i]}</svg><div class="abs big" style="left:50px;top:436px;font-size:66px">${n}</div>`,bx,s),B=add('abs ik card',l.map((c,j)=>`<div class=abs style="left:46px;top:${62+j*66}px;font:520 39px/60px Mono;letter-spacing:-.04em;white-space:pre">${c}</div>`).join('')+`<div class="abs big" style="left:50px;top:436px;font-size:66px;opacity:.55">${n}</div>`,bx,s);return[A,B,a]});
    const gx=690+82,gy=280+228;go(wb-.4,.45,600,250,30,130);go(K('game')-.35,.4,gx,gy,20,110);go(K('game')+.14,.42,gx+125,gy,20,150,x=>x);go(K('account')-.5,.45,1760,250,30,130);
    return t=>{const v=P(t,ln-.1,.6);pop(ds,t,k0+.14,o,{s:.94});put(cd,cl((t-ln+.1)/.2)*(1-P(t,o,.3,io)),420*(1-v),0,mix(.94,1,v));cl0.forEach((c,i)=>show(c,t,ln+.3+i*.06));
      it.forEach(({w,f,i})=>{const a=P(t,cg-.02,.55,io),b=P(t,fm-.12+i*.05,.55,io),j=mix(i,to[i],a),q=mix(i,to[i],b);put(w,P(t,ln+.35+i*.08,.3),i==2?-34*Math.sin(Math.PI*a):0,92*j);w.style.color=i==2&&t>cg-.1?'#ff8a78':'#fff';put(f,P(t,k0+.15+i*.1,.3),i==2?-26*Math.sin(Math.PI*b):0,160*q);f.style.zIndex=i==2?2:1});
      C.forEach(([A,B,a],i)=>{const k=P(t,wr-.12+i*.12,.5,io),q=Math.abs(Math.cos(Math.PI*k));[A,B].forEach((c,j)=>{pop(c,t,a-.12,e+i*.05);c.style.transform+=` scaleX(${Math.max(.01,q)})`;c.style.visibility=(k<.5)==!j?'':'hidden'})})}});
  /* ── letters that are alive ───────────── */
  const L=(w,n)=>W('letters',w,n), tr=L('almost'), i0=S('itself'), hx0=l0-.3, hx1=tr-.95;
  enter('ink','helix',hx0,[727,433,78],[1290,436,78],hx1,{zoom:0,max:144,arc:170,map:t=>cl((t-hx0-.28)/(hx1-hx0-.28))*136});label(l0+.2,'DNA is a language','#fff',2.2);
  scene('letters',l0-.1,hx1+.4,s=>{
    const fo=L('four'),lt=L('letters'),re=L('read'),as=L('asked'),wr=L('write');
    const ab=[...'ACGT'].map((c,i)=>{const a=mix(fo,lt+.2,i/3);ev(a,'tick');return[add('abs big',c,`left:${960-3*120+i*240-80}px;width:160px;text-align:center;top:800px;font-size:170px;color:#fff`,s),a]});
    // it reads, and then it writes the next letter, and the next
    const R='TTACAGGCATTCGATACCGTAGGCTAACGTTAGC',N='GATTACAGGCTACCATG',cw=40,y=835,X=1010,ol=[...R].map((c,i)=>add('abs',c,`left:${X-(R.length-i)*cw}px;top:${y}px;font:560 66px/90px Mono;color:#fff`,s)),nw=[...N].map((c,i)=>add('abs',c,`left:${X+i*cw}px;top:${y}px;font:560 66px/90px Mono;color:#ff6b57`,s)),na=i=>mix(as+.1,hx1-.45,i/N.length);nw.forEach((_,i)=>i%2||ev(na(i),'key'));
    return t=>{ab.forEach(([e,a])=>show(e,t,a-.1,re-.35));ol.forEach((e,i)=>{const a=re-.25+i*.018;put(e,cl((t-a)/.15)*(1-P(t,hx1-.15,.25,io))*mix(.95,.4,P(t,as,.4))*mix(.25,1,i/R.length),-120*(1-P(t,a,.5)))});nw.forEach((e,i)=>{const a=na(i);put(e,cl((t-a)/.06)*(1-P(t,hx1-.15,.25,io)),0,14*(1-P(t,a,.25)))})}});
  const ph=tr-.42,hu0=L('hunters'),hu1=L('made');
  enter('ink','phage',ph,[947,884,54],[947,884,54],i0-.62,{zoom:0,arc:150,max:120,map:track([[ph+.28,0],[L('tries')+.45,10],[L('worked')+.15,77],[hu0+.3,110],[i0-.7,118]])});
  scene('tries',ph,i0+.3,s=>{
    const tri=L('tries'),wk=L('worked'),ba=L('bacteria'),o=Math.max(hu1+.3,i0-.82);
    const c1=add('abs big','','left:0;top:150px;width:1920px;text-align:center;font-size:170px;color:#fff',s),c2=add('abs big','16 worked','left:0;top:150px;width:1920px;text-align:center;font-size:210px;color:#fff',s),ft=add('abs c','Bacteriophages: they only infect bacteria. Published in Science, 2026','top:992px;font-size:34px;font-weight:440;color:#fff',s);ev(wk+.15,'done');for(let i=0;i<6;i++)ev(tr+.05+i*.13,'tick');
    return t=>{c1.textContent='Almost '+Math.round(300*P(t,tr-.1,tri+.1-tr,io))+' tries';show(c1,t,tr-.15,tri+.45);show(c2,t,wk+.12,o);show(ft,t,ba-.1,o,{dy:10});ft.style.opacity*=.6}});
  /* ── AI is written too, and mostly by AI ── */
  const I=(w,n)=>W('itself',w,n), b0=S('about');
  scene('itself',i0-.45,b0+.1,s=>{
    const wr=I('written'),to=I('too'),an=I('anthropic'),eg=I('eighty'),nc=I('new'),al=I('already'),so=I('so'),he=I('helping'),re=I('replacement'),no=I('no'),o1=an-.42,o2=b0-.6;
    // two letters, made of code
    const cv=document.createElement('canvas');cv.width=1100;cv.height=560;cv.style.cssText='position:absolute;left:410px;top:210px';s.append(cv);const g=cv.getContext('2d'),T=['def learn(text):','    guess = model(text)','    wrong = check(guess)','    model.adjust(wrong)','    return model','for word in library:','    learn(word)','while not good_enough:','    try_again()','if better(new, old):','    old = new'];
    const wl=Array.from({length:40},(_,i)=>T[(i*7)%11]+'      '+T[(i*5+3)%11]+'      '+T[(i*3+6)%11]);go(i0-.05,.55,1470,270,40,150);ev(wr-.1,'whoosh2');
    // a hundred lines of new code, and who wrote them
    const hd=add('abs','New code at Anthropic','left:150px;top:170px;font-size:56px;font-weight:540;color:#fff;white-space:nowrap',s),N=100,br=Array.from({length:N},(_,i)=>{const c=i%10,r=Math.floor(i/10),x=150+c*92,y=290+r*60,f=i<80;const a=an+.2+(c+r)*.03,q=f?Math.floor(i/10)*8%80:0,j=i%80;return{e:add('abs','',`left:0;top:0;width:78px;height:28px;border-radius:9px;transform-origin:0 0`,s),x,y,f,a,X:1096+(j%8)*88,Y:222+(j>>3)*64,z:re-.55+((9-(j>>3))*8+j%8)*.011}});
    const big=add('abs big','over 80%',`left:1120px;top:336px;font-size:156px;color:${SUN}`,s),by=add('abs','written by Claude','left:1126px;top:516px;font-size:64px;font-weight:500;color:#fff;white-space:nowrap',s),ft=add('abs','Anthropic, May 2026','left:1128px;top:846px;font-size:36px;font-weight:440;color:#fff;white-space:nowrap',s);
    for(let i=0;i<8;i++)ev(eg-.1+i*.07,'tick');ev(al,'done');go(an-.35,.5,1060,198,26,150);go(eg-.4,.5,1120+wide(big)+44,432,28,150);
    // it lays the bricks of the next one
    const me=add('abs paper card mid','Claude','left:180px;top:420px;width:520px;height:260px;font-size:120px;font-weight:600;letter-spacing:-.03em',s),bx=add('abs','','left:1068px;top:196px;width:744px;height:692px;border-radius:30px;border:6px dashed #ffffff70',s),nx=add('abs mid','The next Claude','left:1130px;width:620px;top:464px;height:156px;border-radius:34px;background:#17191c;color:#fff;font-size:78px;font-weight:600;letter-spacing:-.02em',s),bb=add('abs bub paper','Happy to help.','left:330px;top:262px;height:120px;line-height:116px;border-radius:60px;padding:0 50px;font-size:56px;transform-origin:10% 100%',s);
    ev(so,'pop');ev(he,'tick');for(let i=0;i<10;i++)ev(re-.3+i*.09,'tick');ev(re+.75,'done');ev(no,'pop');go(so-.3,.5,670,434,30,150);go(re-.6,.5,1068+700,196,30,190);go(no-.25,.5,670,434,30,190);
    return t=>{const on=cl((t-i0+.4)/.25)*(1-P(t,o1,.3,io));cv.style.opacity=on;if(on>0){g.globalCompositeOperation='source-over';g.clearRect(0,0,1100,560);const k=P(t,wr-.2,.5,io);g.fillStyle=`rgba(255,255,255,${1-k*.9})`;g.fillRect(0,0,1100,560);if(k){g.font='600 21px Mono';g.textBaseline='top';const F=Math.round((t-i0)*30),j0=Math.floor(F/26);g.fillStyle=`rgba(255,255,255,${k*.95})`;for(let i=0;i<24;i++)g.fillText(wl[(i+j0)%40],8,i*26-F%26)}
        g.globalCompositeOperation='destination-in';g.fillStyle='#000';g.font='700 640px Outfit';g.textBaseline='alphabetic';g.textAlign='center';g.fillText('AI',550,500);g.textAlign='left'}
      show(hd,t,an-.1,so-.25);show(big,t,eg-.15,so-.25);show(by,t,W('itself','claude',2)-.35,so-.25);show(ft,t,eg+.3,so-.25,{dy:12});ft.style.opacity*=.6;
      br.forEach((b,i)=>{const k=P(t,b.a,.35,back),c=P(t,eg-.15+(i/80)*.75,.25),m=b.f?P(t,b.z,.55,io):0,o=b.f?1-P(t,o2,.3,io):1-P(t,so-.25,.3,io),h=b.f?P(t,so-.22+(i%10)*.012,.5,io):0,q=mix(1,.6,h);b.e.style.background=b.f&&c>.01?`rgb(${mix(190,233,c)},${mix(192,189,c)},${mix(196,89,c)})`:'#ffffff66';b.e.style.opacity=cl((t-b.a)/.1)*o;b.e.style.transform=`translate(${mix(mix(b.x,180+(i%10)*52.5,h),b.X,m)}px,${mix(mix(b.y,708+Math.floor(i/10)*24,h),b.Y,m)-120*Math.sin(Math.PI*m)}px) scale(${mix(.5,1,k)*mix(q,1.05,m)},${mix(.5,1,k)*mix(q,2,m)}) rotate(${(rnd(i)-.5)*50*Math.sin(Math.PI*m)}deg)`});
      pop(me,t,so-.1,o2);pop(bx,t,so+.15,o2,{s:.94});bx.style.opacity*=1-.6*P(t,re+.5,.4);pop(nx,t,re+.45,o2);pop(bb,t,no-.15,o2)}});
  /* ── chess is about chess ─────────────── */
  const A=(w,n)=>W('about',w,n), g0=S('guess');
  scene('about',b0-.35,g0+.1,s=>{
    const st=A('still'),bt=A('better'),bu=A('but'),la=A('language'),ev1=A('everything'),as=A('ask'),hp=A('help'),h0=A('so')-.45;
    // the board; later one small tile among all the others
    const Z=66,pawn=(x,y,c)=>`<g transform="translate(${x} ${y}) scale(.86)" fill="${c}" stroke="#17191c" stroke-width=3><circle cy=-13 r=12 /><path d="M-9 -4h18l8 26h-34Z"/></g>`,sq=(f,r)=>[(f+.5)*Z,(r+.5)*Z],BS=8*Z,rook=`<svg width=80 height=80 viewBox="-40 -40 80 80"><path fill="${INK}" d="M-25 -29h12v9h8v-9h10v9h8v-9h12v19l-8 7v22h8v10h-50v-10h8v-22l-8 -7Z"/></svg>`;
    const TW=292,TH=140,TX=i=>30+i*312,TY=j=>70+j*160,CI=2,CJ=3,S0=.235;
    const tl=['Loans','Laws','Love letters','Recipes','Code','Jokes','Medicine','Poems','DNA','Maths','Contracts','Songs','History','Taxes','Homework','Physics','Gossip','Maps','Football','Biology',0,'Travel','Excuses','Logic','Weather','Cooking','Speeches','Politics','Dreams','Law exams','Chemistry','Stories','Music','Apologies','Business','Magic'].map((n,i)=>{if(!n)return;const c=i%6,r=Math.floor(i/6),d=Math.hypot(c-CI,(r-CJ)*.8);return{e:add('abs mid '+['paper','tl','ik','paper'][Math.floor(rnd(i+4)*4)],n,`left:${TX(c)}px;top:${TY(r)}px;width:${TW}px;height:${TH}px;border-radius:26px;font-size:${n.length>9?46:54}px;font-weight:540`,s),a:la-.05+d*.19,d}}).filter(Boolean);
    const bd=add('abs paper','',`left:0;top:0;width:${BS+72}px;height:${BS+172}px;border-radius:30px;transform-origin:0 0`,s);add('abs',`<svg width=${BS} height=${BS} style="border-radius:10px;display:block">${Array.from({length:64},(_,i)=>`<rect x=${i%8*Z} y=${(i>>3)*Z} width=${Z} height=${Z} fill="${(i%8+(i>>3))%2?'#b9b2a5':'#f0ede7'}"/>`).join('')}${[[6,1],[5,2],[7,2],[2,2],[1,1]].map(([f,r])=>pawn(...sq(f,r),'#fff')).join('')}${[[5,6],[6,6],[7,5]].map(([f,r])=>pawn(...sq(f,r),INK)).join('')}</svg>`,'left:36px;top:36px',bd);add('abs big','Chess',`left:0;width:${BS+72}px;text-align:center;top:${BS+66}px;font-size:84px`,bd);const rk=add('abs',rook,'left:-4px;top:-4px',bd),R0=sq(3,6),R1=sq(3,1);
    const small=add('abs paper mid','Chess',`left:${TX(CI)}px;top:${TY(CJ)}px;width:${TW}px;height:${TH}px;border-radius:26px;font-size:54px;font-weight:560`,s);
    const t1=add('abs big','Still better<br>at chess','left:1010px;top:330px;font-size:128px;line-height:1.05;color:#fff',s),t2=add('abs big','About chess','left:1010px;top:330px;font-size:128px;color:#fff',s),BX=260,BY=190;
    go(b0-.2,.5,BX+BS+40,BY+6,34,140);ev(b0-.1,'pop');ev(st,'tick');ev(bt+.2,'done');ev(bu,'tick');
    ev(la-.1,'whoosh');for(let i=0;i<9;i++)ev(la+.05+i*.11,'tick');go(la-.2,.6,960,20+Math.max(0,24),24,60);hide(la+.1,as-.45);
    const cx=TX(CI)+TW-10,cyy=TY(CJ)+6;go(as-.45,.1,cx+260,cyy-240,26,0);go(as-.3,.45,cx,cyy,26,120);ev(as,'pop');ev(hp+.2,'pop');
    const q1=add('abs bub me','Your move?',`left:${TX(CI)+190}px;top:${TY(CJ)-148}px;height:112px;line-height:108px;border-radius:56px;padding:0 46px;font-size:52px;background:${RED};color:#fff;transform-origin:10% 100%;z-index:4`,s),q2=add('abs bub paper','Rook to d7.',`left:${TX(CI)-250}px;top:${TY(CJ)+TH+28}px;height:112px;line-height:108px;border-radius:56px;padding:0 46px;font-size:52px;transform-origin:80% 0;z-index:4`,s);
    // what it writes already, and what may come
    const hu=A('hunch'),wv=A('whatever'),wd=A('written'),dn=A('down'),ln=A('learn'),nm=A('medicines'),mt=A('materials'),th=A('things'),wr=A('word'),so2=A('so',2),o2=so2-.45,h=(x,l)=>add('abs',x,`left:${l}px;top:170px;font-size:52px;font-weight:460;color:#fff`,s),h1=h('Written so far',190),h2=h('Maybe next',1040),li=[['Words',190,0,wv+.1],['Code',190,1,wd-.05],['DNA',190,2,dn],['Medicines',1040,0,nm],['Materials',1040,1,mt]].map(([x,l,r,a])=>{const e=add('abs big',x,`left:${l}px;top:${270+r*190}px;font-size:140px;color:#fff`,s);ev(a,'tick');go(a-.3,.36,l+wide(e)+44,270+r*190+112,17,90);return[e,a]});
    const[,hw]=word(s,'A hunch',{size:240,y:410,color:'#fff',t:hu,b:wv-.42,arc:130,lead:.35});
    // the thing without a name yet: an empty line, and a dot that waits
    const em=add('abs','',`left:1040px;top:${270+380+136}px;width:520px;height:9px;border-radius:5px;background:#fff`,s),ea=th-.05;ev(ea+.1,'whoosh2');go(ea-.1,.5,1040+22,270+380+92,22,110);path(wr-.4,.9,k=>({x:1062,y:742-26*Math.abs(Math.sin(k*Math.PI*2)),r:22}));
    const hl=add('abs c big','How did it learn to write?','top:450px;font-size:130px;color:#fff',s);go(so2-.25,.5,960,330,34,150);
    return t=>{const k=P(t,la-.25,.6,io),i=P(t,b0-.2,.5,back),o=P(t,h0,.32,io);bd.style.opacity=cl((t-b0+.2)/.15)*(1-P(t,la+.2,.15,lin));bd.style.transform=`translate(${mix(BX,TX(CI)+70,k)}px,${mix(BY,TY(CJ)-10,k)+70*(1-i)}px) scale(${mix(mix(.92,1,i),S0,k)})`;const m=P(t,st-.1,.45,io);put(rk,1,36+mix(R0[0],R1[0],m)-36,36+mix(R0[1],R1[1],m)-36);
      show(t1,t,st-.15,bu-.15,{od:.25});show(t2,t,bu+.15,la-.35,{od:.25});
      const dim=P(t,as-.35,.35,io);tl.forEach(q=>{pop(q.e,t,q.a,h0,{s:.6});q.e.style.opacity*=1-.68*dim});small.style.opacity=cl((t-la-.2)/.15)*(1-o);small.style.transform=`scale(${1+.1*P(t,as-.1,.35,back)*(1-o)})`;small.style.boxShadow=dim?`0 0 0 ${8*dim}px ${RED},0 18px 40px #0006`:'';pop(q1,t,as-.1,h0);pop(q2,t,hp+.1,h0);
      hw(t);show(h1,t,wv-.15,o2);h1.style.opacity*=.62;show(h2,t,ln-.15,o2);h2.style.opacity*=.62;li.forEach(([e,a])=>show(e,t,a-.14,o2));em.style.clipPath=`inset(0 ${100-100*P(t,ea,.5,io)}% 0 0)`;em.style.opacity=.8*(1-P(t,o2,.3,io));show(hl,t,so2-.05,g0-.6)}});
});
