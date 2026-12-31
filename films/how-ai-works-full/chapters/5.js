chapters.push(()=>{
  /* ── two: the settings ────────────────── */
  const e0=S('two'); open('ink',e0-.35,1346,172,56);
  scene('two',e0-.3,S('why')+.3,s=>{const b=S('why')-.4,[,w]=word(s,'The settings',{size:280,y:350,color:'#fff',t:W('two','settings'),b,arc:170}),l=add('abs c lab','How it behaves','top:690px;font-size:72px;color:#fff',s);ev(W('two','teach'),'tick');return t=>{w(t);show(l,t,W('two','teach')-.1,b);l.style.opacity*=.7}});
  /* ── make it yours ────────────────────── */
  const y0=S('why'), c0=S('context'), C=(w,n)=>W('context',w,n), Y=(w,n)=>W('why',w,n), put0=C('put');
  enter('white','desk',y0-.38,[947,525,45],[947,525,45],put0-.45,{map:t=>(t-Y('stranger')+.3)*24,filter:'brightness(1.05)'}); label(y0,'Make it yours');
  scene('why',y0+.2,put0,s=>{
    const a=add('abs c big','It knows nothing about you','top:120px;font-size:118px',s),b=add('abs paper card','','left:1420px;top:300px;width:420px;height:250px;transform-origin:50% 0',s);b.innerHTML=`<div class="abs" style="left:0;top:0;width:420px;height:84px;border-radius:30px 30px 0 0;background:${RED}"></div><div class="abs" style="left:0;width:420px;top:18px;text-align:center;color:#fff;font-size:40px;font-weight:600">Hello, I’m</div><div class="abs big" style="left:0;width:420px;top:126px;text-align:center;font-size:78px">new here</div>`;ev(Y('stranger')-.05,'pop');
    const d=add('abs c big','Context','top:56px;font-size:140px',s);ev(C('context'),'pop');const d2=add('abs c lab','Everything it can see right now','top:214px;font-size:52px',s);
    return t=>{show(a,t,Y('nothing')-.2,c0-.35);pop(b,t,Y('stranger')-.15,c0-.35,{r:4});show(d,t,C('context')-.1,put0-.45);show(d2,t,C('everything')-.1,put0-.45);d2.style.opacity*=.7}});
  // the desk from above: a few right papers, then far too many
  const m0=S('memory');
  scene('papers',put0-.45,m0+.2,s=>{
    const dk=add('abs','','left:300px;top:110px;width:1320px;height:800px;border-radius:44px;background:linear-gradient(160deg,#fff,#f3f1ed);box-shadow:0 30px 70px #00000024,inset 0 0 0 3px #17191c14',s),pi=C('pile'),lo=C('losing'),so=C('so');
    const pp=['Menu','Prices','Opening hours'].map((n,i)=>{const e=add('abs paper',`<div class="abs big" style="left:34px;top:36px;font-size:46px">${n}</div>`+[0,1,2,3,4].map(k=>`<div class=abs style="left:36px;top:${118+k*46}px;width:${150+rnd(i*9+k)*110}px;height:11px;border-radius:6px;background:#17191c26"></div>`).join(''),`left:${380+i*400}px;top:240px;width:350px;height:470px;border-radius:14px`,s);ev(put0+.1+i*.22,'tick');return e});
    const jk=['Old invoices','2019 photos','Printer manual','Tax 2014','Untitled (3)','Recipes?','Final_v7','Newsletter'],mess=Array.from({length:46},(_,i)=>{const w=250+rnd(i)*110;return add('abs paper',`<div class="abs" style="left:24px;top:24px;font-size:32px;font-weight:540;white-space:nowrap">${jk[i%8]}</div>`+[0,1,2,3].map(k=>`<div class=abs style="left:26px;top:${88+k*40}px;width:${(w-60)*(.5+rnd(i*5+k)*.5)}px;height:9px;border-radius:5px;background:#17191c22"></div>`).join(''),`left:${230+rnd(i+.4)*1210}px;top:${70+rnd(i+.8)*600}px;width:${w}px;height:${w*1.25}px;border-radius:12px;box-shadow:0 10px 26px #0000002b`,s)});
    go(put0-.4,.55,960,820,36,120);for(let i=0;i<9;i++)ev(pi+i*.17,'tick');hide(lo+.1,so-.1);go(so-.35,.05,960,520,40);ev(so-.1,'whoosh');
    const [,wr]=word(s,'So would you',{size:200,y:410,t:so+.25,b:m0-.35,arc:200});
    return t=>{const o=P(t,m0-.35,.3,io),sw=P(t,so-.2,.6,io);put(dk,P(t,put0-.4,.4)*(1-sw),0,40*(1-P(t,put0-.4,.5))+200*sw);pp.forEach((e,i)=>{const k=P(t,put0+i*.22,.55),q=sw;put(e,cl((t-put0-i*.22)/.15)*(1-q),0,-140*(1-k)+900*q,1,[-2,1,2.5][i]-20*q)});
      mess.forEach((e,i)=>{const a=pi-.1+i*.045,k=P(t,a,.42),r=(rnd(i+.2)-.5)*50;put(e,cl((t-a)/.1)*(1-sw),(i%2?1:-1)*1500*sw,-260*(1-k)+(rnd(i)-.5)*300*sw,mix(1.2,1,k),r+(i%2?40:-40)*sw)});
      wr(t)}});
  /* ── memory: the notebook ─────────────── */
  const r0=S('rules'), mm=W('memory','facts');
  scene('memory',m0-.25,r0+.2,s=>{
    const bk=add('abs','','left:360px;top:120px;width:1200px;height:800px;transform-origin:50% 100%',s);bk.innerHTML='<div class="abs paper" style="left:0;top:0;width:598px;height:800px;border-radius:26px 6px 6px 26px;background:linear-gradient(90deg,#fff 70%,#e6e2da)"></div><div class="abs paper" style="left:602px;top:0;width:598px;height:800px;border-radius:6px 26px 26px 6px;background:linear-gradient(270deg,#fff 70%,#e6e2da)"></div><div class="abs big" style="left:70px;top:330px;font-size:112px">Memory</div>';
    const ln=['Name: Nora','Bakery in Bergen','Opens at seven','Hates buzzwords'].map((x,i)=>{const e=add('abs',x,`left:670px;top:${120+i*150}px;font-size:58px;font-weight:460;white-space:nowrap`,bk);return[e,mm-.1+i*.72]});ln.forEach(([e,a])=>e._w=wide(e));
    go(m0-.2,.5,1030,212,15,100);ln.forEach(([e,a],i)=>{go(a,.5,360+670+e._w+20,120+120+i*150+36,15,0,lin);if(i<3)go(a+.5,.2,1030-8,120+120+(i+1)*150+36,15,20);for(let k=0;k<3;k++)ev(a+k*.15,'key')});
    return t=>{const o=P(t,r0-.4,.35,io),k=P(t,m0-.2,.6,back);put(bk,cl((t-m0+.2)/.2)*(1-o),0,60*(1-P(t,m0-.2,.6))-20*o,mix(.92,1,k));ln.forEach(([e,a])=>e.style.clipPath=`inset(-10px ${100-100*cl((t-a)/.5)}% -20px 0)`)}});
  /* ── house rules ──────────────────────── */
  const R=(w,n)=>W('rules',w,n), k0=S('skill'), u0=S('notepad');
  scene('rules',r0-.25,u0+.2,s=>{
    const pw=1440,ph=720,X=(1920-pw)/2,YY=170,p=add('abs paper','',`left:${X}px;top:${YY}px;width:${pw}px;height:${ph}px;border-radius:30px`,s),cm=R('claudemd'),ag=R('agentsmd'),fi=R('first');
    add('abs','','left:0;top:0;width:430px;height:720px;border-radius:30px 0 0 30px;background:#e3e0da88',p);add('abs','bakery','left:44px;top:38px;font-size:50px;font-weight:600',p);
    const nm=add('abs row','','left:30px;top:124px;width:372px;background:#fff;font-weight:580',p);['menu.txt','photos','prices.csv'].map((n,i)=>add('abs row',n,`left:30px;top:${202+i*78}px;width:372px`,p));
    const bd=add('abs mid','read first',`left:236px;top:-30px;height:58px;padding:0 24px;border-radius:29px;background:${RED};color:#fff;font-size:34px;font-weight:560;white-space:nowrap`,p);ev(fi,'pop');
    const big=add('abs big','House rules','left:490px;top:52px;font-size:104px',p);
    const pl=R('plain'),nb=R('noras')-.35,pt=add('abs lab','Just a plain text file','left:496px;top:176px;font-size:46px',p),fn=[['AGENTS.md','Codex, and most of the others',ag,0],['CLAUDE.md','Claude Code (AGENTS.md works there too)',cm,1]].map(([a,b,at,i])=>[add('abs',a,`left:494px;top:${300+i*190}px;font:600 100px Mono;letter-spacing:-.06em;white-space:nowrap`,p),add('abs lab',b,`left:500px;top:${412+i*190}px`,p),at]);
    const q=[['We are a bakery in Bergen.',R('noras')],['Prices in kroner.',R('prices')],['Keep it friendly.',R('friendly')],['Never write “artisanal”.',R('never')]].map(([x,a],i)=>{const e=add('abs',x,`left:560px;top:${222+i*116}px;font-size:58px;font-weight:440;white-space:nowrap`,p);ev(a,'tick');go(a-.25,.35,X+514,YY+222+i*116+38,15,i?0:60);return[e,a]});
    const w=wide(q[3][0]),st=add('abs','',`left:${560+w*.575}px;top:${222+3*116+37}px;width:${w*.4}px;height:9px;border-radius:5px;background:${RED};transform-origin:0 50%`,p),ar=R('artisanal');ev(ar+.2,'wrong');
    go(r0-.1,.5,X-6,YY+156,20,80);go(ag-.15,.2,X-6,YY+140,20,0);go(ag+.05,.2,X-6,YY+156,20,0);go(cm-.15,.2,X-6,YY+140,20,0);go(cm+.05,.2,X-6,YY+156,20,0);ev(ag,'tick');ev(cm,'tick');
    return t=>{const o=P(t,u0-.4,.35,io),i=P(t,r0-.15,.55);put(p,cl((t-r0+.15)/.2)*(1-o),0,70*(1-i)-20*o,mix(.95,1,i));nm.textContent=t<cm-.05?'AGENTS.md':'CLAUDE.md';nm.style.color=(t>ag-.05&&t<ag+.9)||(t>cm-.05&&t<cm+.9)?RED:INK;pop(bd,t,fi-.1);show(big,t,r0+.5);show(pt,t,pl-.1,ag-.5);pt.style.opacity*=.62;fn.forEach(([a,b,at])=>{show(a,t,at-.1,nb);show(b,t,at+.15,nb);b.style.opacity*=.62});q.forEach(([e,a])=>show(e,t,a-.12,1e9,{dy:18}));st.style.transform=`scaleX(${P(t,ar+.1,.3,io)})`}});
  /* ── .md is a notepad ─────────────────── */
  const U=(w,n)=>W('notepad',w,n), L=(w,n)=>W('places',w,n), l0=S('places');
  scene('notepad',u0-.25,l0+.2,s=>{
    const np=U('notepad'),a=add('abs big','md','left:760px;top:250px;font-size:560px',s),sq=add('abs c lab','sounds technical','top:830px;font-size:60px',s);const ax=(1920-wide(a)-110)/2+110;a.style.left=ax+'px';go(u0-.15,.55,ax-62,250+560*.77,54,150);ev(U('md')-.1,'pop');
    const pw=820,p=add('abs paper','',`left:${(1920-pw)/2}px;top:140px;width:${pw}px;height:800px;border-radius:20px`,s);p.innerHTML=`<div class=abs style="left:0;top:0;width:${pw}px;height:96px;border-radius:20px 20px 0 0;background:${SUN}"></div>`+Array.from({length:11},(_,i)=>`<div class=abs style="left:${44+i*70}px;top:-26px;width:16px;height:62px;border-radius:8px;background:#17191c"></div>`).join('')+Array.from({length:6},(_,i)=>`<div class=abs style="left:64px;right:64px;top:${252+i*104}px;height:3px;background:#17191c1c"></div>`).join('');
    const ls=['Prices in kroner.','Keep it friendly.','Short sentences.','No “artisanal”.'].map((x,i)=>{const e=add('abs',x,`left:70px;top:${182+i*104}px;font-size:58px;font-weight:460;white-space:nowrap`,p),at=U('plain')+i*.42;for(let k=0;k<3;k++)ev(at+k*.12,'key');go(at-.05,.38,(1920-pw)/2+70+wide(e)+24,140+182+i*104+38,16,i?0:60,lin);return[e,at]});ev(np-.05,'pop');go(np-.35,.5,(1920-pw)/2+70,140+182+38,16,140);
    return t=>{show(a,t,u0-.05,np-.35);show(sq,t,U('sounds')-.1,U('isnt')-.1);sq.style.opacity*=.7;const i=P(t,np-.2,.6,back),o=P(t,l0-.4,.35,io);put(p,cl((t-np+.2)/.2)*(1-o),0,80*(1-P(t,np-.2,.6))-20*o,mix(.85,1,i),-1.5*i);ls.forEach(([e,at])=>e.style.clipPath=`inset(-10px ${100-100*cl((t-at)/.38)}% -10px 0)`)}});
  /* ── two places: every chat, or one project ── */
  scene('places',l0-.25,k0+.2,s=>{
    const ts=L('settings'),fw=L('follow'),ev1=L('every'),fi=L('file'),on=L('one',1),pj=L('project'),q=add('abs c big','Two places','top:430px;font-size:210px',s);
    const p=add('abs paper card','<div class="abs big" style="left:44px;top:36px;font-size:62px">Settings</div><div class="abs" style="left:44px;right:44px;top:132px;height:104px;border-radius:22px;background:#17191c0b;font-size:46px;line-height:104px;padding-left:32px;font-weight:460">Keep it friendly.</div>','left:140px;top:240px;width:760px;height:280px',s),pl=add('abs lab','In the app','left:146px;top:164px;font-size:54px',s);
    const cs=['Menu ideas','Trip to Bergen','Tax question'].map((x,i)=>{const e=add('abs bub me',x,`left:${140+[0,250,60][i]}px;top:${600+i*112}px;height:92px;line-height:89px;border-radius:46px;padding:0 40px;font-size:44px;transform-origin:50% 50%`,s),d=add('abs ball','','right:-14px;top:-14px;width:40px;height:40px',e),at=ev1-.45+i*.28;ev(at+.1,'tick');return[e,d,at]});
    const fl=add('abs lab','On your computer','left:1040px;top:164px;font-size:54px',s),fs=[[1040,240,'bakery',1],[1430,240,'photos',0],[1040,600,'taxes',0],[1430,600,'misc',0]].map(([x,y,n,k])=>{const e=add('abs','',`left:${x}px;top:${y}px;width:340px;height:310px;transform-origin:50% 60%`,s);add('abs',FOLDER,`left:0;top:0;width:340px;height:267px;${k?'':'filter:grayscale(.75)'}`,e);add('abs',n,'left:0;width:340px;text-align:center;top:266px;font-size:44px;font-weight:500',e);return[e,k]}),nt=add('abs paper mid','AGENTS.md','left:1078px;top:356px;width:264px;height:96px;border-radius:14px;font:600 40px Mono;letter-spacing:-.05em',s);
    go(l0-.2,.5,700,430,26,60);go(ts-.35,.5,900-34,256,28,140);go(fw-.2,.5,900-34,580,28,40);ev(ts-.05,'pop');go(fi-.35,.5,1360,356,28,160);ev(fi-.05,'pop');ev(on,'done');
    return t=>{const o=k0-.6;show(q,t,l0,ts-.55);pop(p,t,ts-.2,o);show(pl,t,ts-.25,o);pl.style.opacity*=.7;cs.forEach(([e,d,at])=>{show(e,t,at-.35,o,{dy:20});pop(d,t,at+.05)});show(fl,t,fi-.25,o);fl.style.opacity*=.7;fs.forEach(([e,k],i)=>{pop(e,t,fi-.3+i*.08,o);if(!k)e.style.opacity*=1-.6*P(t,on-.2,.4,io)});pop(nt,t,fi-.02,o)}});
  /* ── a skill is a recipe ──────────────── */
  const K=(w,n)=>W('skill',w,n), n0=S('menu'), x0=S('write');
  scene('skill',k0-.25,x0+.2,s=>{
    const one=K('skillmd'),st=K('stays'),un=K('comes'),nms=['Invoices','Newsletter','Weekly menu','Social posts','Job adverts'];
    const cs=nms.map((n,i)=>{const e=add('abs paper',`<div class="abs big" style="left:36px;top:12px;font-size:42px">${n}</div>`,`left:${250+i*26}px;top:${262+i*64}px;width:620px;height:400px;border-radius:18px;box-shadow:0 -6px 24px #0000001c`,s);return e});
    const bx=add('abs paper','','left:220px;top:600px;width:780px;height:330px;border-radius:20px;background:linear-gradient(160deg,#fbfaf8,#e9e5dd)',s);add('abs big','Skills','left:48px;top:112px;font-size:104px',bx);
    const cd=add('abs paper card','','left:1080px;top:190px;width:690px;height:700px;transform-origin:0 50%',s);cd.innerHTML='<div class="abs" style="left:52px;top:44px;font:560 40px Mono;letter-spacing:-.03em;color:#e4311f">SKILL.md</div><div class="abs big" style="left:50px;top:108px;font-size:80px">Weekly menu</div>';
    const q=['Check what’s in season','Three breads, two buns','Prices from prices.csv','Keep it to one page'].map((x,i)=>{const a=one+.75+i*.42;ev(a,'tick');return[add('abs',`<b style="color:#17191c66;font-weight:560;margin-right:26px">${i+1}</b>${x}`,`left:54px;top:${250+i*100}px;font-size:46px;font-weight:440;white-space:nowrap`,cd),a]});
    go(k0-.15,.5,560,250,30,100);go(one-.5,.35,900,455,26,60);go(one-.12,.6,1080,190,26,160);ev(one-.1,'whoosh2');go(st-.3,.5,1610,400,26,0);const back0=st+.1;go(st-.3,.55,1000,612,26,120);go(un-.2,.45,900,455,26,60);
    return t=>{const o=P(t,x0-.4,.35,io),i=P(t,k0-.2,.55),u=P(t,one-.1,.6,io),v=P(t,st-.3,.55,io)-P(t,un-.05,.5,io);
      cs.forEach((e,j)=>{const h=j==2?150*u*(1-v):0;put(e,cl((t-k0+.2)/.2)*(1-o),0,70*(1-i)-h-20*o)});put(bx,cl((t-k0+.2)/.2)*(1-o),0,70*(1-i)-20*o);
      put(cd,cl((t-one+.1)/.2)*(1-o)*(1-v),-300*(1-u)-300*v,40*(1-u),mix(.6,1,u)-.4*v);q.forEach(([e,a])=>show(e,t,a-.1,1e9,{dy:16}))}});
  /* ── or just ask ──────────────────────── */
  const Z=(w,n)=>W('write',w,n);
  scene('write',x0-.25,n0+.2,s=>{
    const ys=Z('yourself'),ja=Z('ask'),r1=Z('put'),r2=Z('turn'),a=add('abs c big','Write it yourself','top:300px;font-size:150px',s),[,w]=word(s,'Or just ask',{size:200,y:500,t:Z('just'),b:r1-.4,arc:140});go(x0-.2,.5,960,220,26,80);ev(ys,'tick');
    const m=[['Put that in the rules.','AGENTS.md','updated',r1,250],['Turn what we just did into a skill.','SKILL.md','created',r2,560]].map(([q,f,d,at,y],i)=>{const b=add('abs bub me',q,`right:300px;top:${y}px;transform-origin:100% 100%`,s),c=add('abs paper',`<span style="font:600 56px Mono;letter-spacing:-.05em">${f}</span><span style="font-size:48px;font-weight:460;color:#17191c99;margin:0 26px 0 30px">${d}</span>${tick(TEAL,60)}`,`left:300px;top:${y+160}px;height:124px;padding:0 44px;border-radius:32px;display:flex;align-items:center;white-space:nowrap;transform-origin:0 50%`,s),e=Z(i?'skill':'rules')+(i?.05:.1);ev(at,'pop');ev(e,'done');go(e-.35,.45,250,y+222,26,i?60:140);return[b,c,at,e]});
    return t=>{const o=n0-.4;show(a,t,Z('write')-.1,r1-.4);a.style.opacity*=1-.6*P(t,Z('just')-.1,.3);w(t);m.forEach(([b,c,at,e])=>{pop(b,t,at-.15,o);pop(c,t,e-.15,o)})}});
  /* ── same request, two answers ────────── */
  const N=(w,n)=>W('menu',w,n), h0=S('builtin');
  scene('menu',n0-.25,h0+.6,s=>{
    const sm=N('same',1),sq=N('same',2),A1=add('abs c big','Same model','top:330px;font-size:170px',s),A2=add('abs c big','Same request','top:540px;font-size:170px',s),w1=add('abs lab','Without any of that','left:240px;top:214px',s),w2=add('abs lab','With your rules','left:1010px;top:214px',s);ev(sm,'tick');ev(sq,'tick');
    const wr=N('write'),t1=N('this',2)-.05,t2=N('this',3)-.05,f1=N('first'),f2=N('second'),wl=N('wall');
    const rq=add('abs bub me','Write this week’s menu','left:0;top:70px;transform-origin:50% 0',s);rq.style.left=(1920-wide(rq))/2+'px';ev(wr-.1,'pop');
    const a=add('abs paper','','left:230px;top:280px;width:690px;height:660px;border-radius:20px',s),b=add('abs paper','','left:1000px;top:280px;width:690px;height:660px;border-radius:20px;transform-origin:345px 20px',s);
    a.innerHTML='<div class="abs big" style="left:56px;top:56px;font-size:58px;color:#17191cb0">Weekly Menu</div><div class="abs" style="left:58px;top:150px;width:580px;font-size:41px;line-height:1.42;color:#17191c99">Indulge in our <u class=az>artisanal</u> selection of lovingly curated baked delights, thoughtfully crafted to elevate your day.<br><br>Bread&nbsp; $5.99<br>Pastry&nbsp; $3.99<br>Other pastry&nbsp; $3.99</div>';
    b.innerHTML='<div class="abs big" style="left:56px;top:70px;font-size:76px">This week<br>at Nora’s</div>'+[['Mon','Rye bread','kr 62'],['Wed','Cinnamon buns','kr 38'],['Fri','Potato flatbread','kr 45'],['Sat','Bread lighthouse','kr 4 900']].map(([d,n,p],i)=>`<div class=abs style="left:58px;right:56px;top:${276+i*84}px;font-size:40px;white-space:nowrap;display:flex;font-weight:460"><span style="width:92px;color:#17191c80">${d}</span><span style="flex:1">${n}</span><span style="font-weight:560">${p}</span></div>`).join('');
    const az=a.querySelector('.az');az.style.textDecoration='none';
    go(n0-.15,.5,960,250,30,80);go(wr-.4,.5,(1920-wide(rq))/2-44,140,26,80);go(t1-.3,.45,190,330,24,60);ev(t1,'tick');go(t2-.3,.45,960,330,24,120);ev(t2,'pop');go(f1-.2,.35,190,330,24,60);go(f2-.25,.45,960,330,24,120);go(wl-.35,.5,1345,300,30,200);ev(wl+.12,'tick');
    return t=>{const o=P(t,h0-.55,.35,io);show(A1,t,sm-.12,wr-.4);show(A2,t,sq-.12,wr-.4);show(w1,t,N('without')-.1,h0-.55);show(w2,t,N('with')-.1,h0-.55);w1.style.opacity*=.62;w2.style.opacity*=.62;pop(rq,t,wr-.2,h0-.55);const i=P(t,t1-.1,.55),j=P(t,t2-.1,.55),d=P(t,f2-.2,.4,io),u=t>wl+.12?Math.sin((t-wl-.12)*5)*4.5*Math.exp(-(t-wl-.12)*1.6):0;
      put(a,cl((t-t1+.1)/.2)*(1-o)*(1-.45*d),0,70*(1-i));put(b,cl((t-t2+.1)/.2)*(1-o),0,70*(1-j),1+.03*P(t,wl-.2,.4,io),u);
      if(t>t1+.5){az.style.textDecoration=`underline wavy ${RED} 5px`;az.style.textUnderlineOffset='9px'}else az.style.textDecoration='none'}});
});
