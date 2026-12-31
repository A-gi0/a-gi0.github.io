chapters.push(()=>{
  /* ── three things to learn ────────────── */
  const h3=S('three'), d0=S('devices'), q0=S('ask'), a0=S('agent'), H=(w,n)=>W('three',w,n), D=(w,n)=>W('devices',w,n);
  header(['App','Settings','Tools'],[d0-.15,S('two')-.2,S('builtin')-.2],S('team')-.6);
  scene('three',h3-.3,d0+.5,s=>{
    go(h3+.2,.5,960,320,32,90);const ta=H('app'),[,w]=word(s,'Three things',{size:250,y:400,t:H('three'),b:ta-.4,arc:160}),q=add('abs c big','How do you use one?','top:430px;font-size:150px',s);
    const IC=['<rect x=10 y=22 width=180 height=136 rx=18 fill="#17191c"/><rect x=22 y=52 width=156 height=94 rx=8 fill="#fff"/><circle cx=30 cy=37 r=5 fill="#fff8"/><circle cx=46 cy=37 r=5 fill="#fff8"/><rect x=36 y=112 width=128 height=20 rx=10 fill="#17191c22"/>','<rect x=36 y=10 width=128 height=164 rx=14 fill="#17191c"/><path d="M60 54h80M60 84h80M60 114h52" stroke="#fff" stroke-width=9 stroke-linecap=round /><path d="M60 2v22M86 2v22M112 2v22M138 2v22" stroke="#17191c" stroke-width=9 stroke-linecap=round />','<path d="M20 76h160v88a10 10 0 0 1-10 10H30a10 10 0 0 1-10-10Z" fill="#17191c"/><path d="M66 74V46a14 14 0 0 1 14-14h40a14 14 0 0 1 14 14v28" fill=none stroke="#17191c" stroke-width=13 /><rect x=84 y=104 width=32 height=26 rx=6 fill="#fff"/>'];
    const c=[['App','where you work',ta,H('where')],['Settings','how it behaves',H('settings'),H('behaves')],['Tools','what it can do',H('tools'),H('what')]].map(([n,d,a,a2],i)=>{const x=165+i*545,e=add('abs paper card',`<div class="abs big" style="left:48px;top:44px;font-size:64px;color:${RED}">${i+1}</div><svg class=abs style="right:44px;top:44px" width=200 height=180 viewBox="0 0 200 180">${IC[i]}</svg>`,`left:${x}px;top:230px;width:500px;height:560px;transform-origin:0 0`,s);add('abs big',n,'left:46px;top:310px;font-size:104px',e);const l=add('abs',d,'left:50px;top:440px;font-size:54px;font-weight:440;color:#17191cb0',e);ev(a-.05,'pop');ev(a2,'tick');go(a-.34,.45,x+500-30,246,26,i?70:160);return{e,l,a,a2,x}});
    return t=>{show(q,t,h3+.35,H('three')-.4);w(t);const f=P(t,d0-.35,.6,io);c.forEach((k,i)=>{pop(k.e,t,k.a-.12);const u=P(t,d0-.4+i*.05,.55,io);if(u>0)put(k.e,1-u,(96+i*160-k.x)*u,-180*u,mix(1,.12,u));show(k.l,t,k.a2-.1)})}});
  /* ── one: the app, on every screen ────── */
  const op=D('open');
  scene('app',d0-.2,op+.3,s=>{const[,w]=word(s,'The app',{size:330,y:360,t:D('app'),b:op-.5,arc:170});return w});
  enter('white','devices',op-.35,[532,865,42],[532,865,42],q0-.35,{zoom:0,filter:'brightness(1.04)',map:track([[D('install'),0],[D('phone')-.15,6],[D('phone')+.45,24],[D('tablet'),25],[D('tablet')+.5,40],[D('computer')-.25,41],[D('computer')+.6,66],[q0,120]])});
  scene('devices',op,q0+.3,s=>{
    const br=add('abs paper','','left:420px;top:150px;width:1080px;height:330px;border-radius:30px;overflow:hidden',s);br.innerHTML='<div class=abs style="left:0;top:0;width:1080px;height:104px;background:#e3e0da"></div><div class=abs style="left:32px;top:42px;width:20px;height:20px;border-radius:50%;background:#bdb9b1;box-shadow:34px 0 #bdb9b1,68px 0 #bdb9b1"></div><div class="abs" style="left:160px;top:22px;width:880px;height:60px;border-radius:30px;background:#fff;font-size:36px;line-height:58px;padding-left:32px;font-weight:460"></div><div class="abs" style="left:60px;top:170px;width:960px;height:96px;border-radius:48px;border:3px solid #17191c2a;font-size:42px;line-height:90px;padding-left:44px;color:#17191c70">Ask anything</div>';const url=br.children[2],U=['chatgpt.com','claude.ai','gemini.google.com'];
    const ins=add('abs mid','Install',`left:1290px;top:436px;width:270px;height:104px;border-radius:52px;background:${INK};color:#fff;font-size:52px;font-weight:560;box-shadow:0 20px 40px #0004`,s);ev(D('browser')-.1,'pop');ev(D('install')-.05,'pop');ev(D('phone'),'tick');ev(D('tablet'),'tick');ev(D('computer')+.2,'tick');
    // the same chat on all three screens
    const sm=D('same',1),sc2=D('same',2),as=D('ask'),ch=D('chatting'),R=[[288,429,173,313,15],[608,325,310,416,25],[1077,384,507,328,26]].map(([x,y,w,h,f])=>{const e=add('abs','',`left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;font-size:${f}px;line-height:1.25;font-weight:480`,s);
      const top=add('abs','Nora',`left:${f*.8}px;top:${f*.6}px;font-weight:600`,e),av=add('abs','',`right:${f*.8}px;top:${f*.55}px;width:${f*1.4}px;height:${f*1.4}px;border-radius:50%;background:${SUN}`,e);let y0=f*2.6;
      const b=[['Soup of the day?',1,sc2],['Fish soup.',0,sc2+.12],['And for dessert?',1,as+.05],['Bread, obviously.',0,ch-.1]].map(([m,me,a])=>{const q=add('abs',m,`${me?'right':'left'}:${f*.7}px;top:${y0}px;padding:${f*.38}px ${f*.7}px;border-radius:${f*1.1}px;white-space:nowrap;transform-origin:${me?100:0}% 100%;${me?`background:${INK};color:#fff`:'background:#fff;box-shadow:0 2px 8px #0002'}`,e);y0+=f*2.35;return[q,a]});return{e,top,av,b}});ev(sm,'pop');ev(sc2,'pop');ev(as,'tick');ev(ch-.05,'done');
    return t=>{const o=D('phone')-.45,u=q0-.45;show(br,t,D('browser')-.35,o);url.textContent=U[Math.min(2,Math.max(0,Math.floor((t-D('browser')+.25)/.42)))];pop(ins,t,D('install')-.15,o);R.forEach(r=>{put(r.e,1-P(t,u,.25));show(r.top,t,sm,1e9,{dy:8});pop(r.av,t,sm);r.b.forEach(([q,a])=>pop(q,t,a))})}});
  /* ── how to ask ───────────────────────── */
  const K=(w,n)=>W('ask',w,n);
  scene('ask',q0-.3,a0+.3,s=>{
    const st=K('stuck'),t=add('abs c big','How do you ask?','top:430px;font-size:170px',s),p=add('abs paper card','','left:300px;top:150px;width:1320px;height:790px',s),hd=add('abs','For a new colleague',`left:64px;top:46px;font-size:46px;font-weight:560;color:${RED}`,p);
    const l=[['What you want','A sign for the bakery window.',K('what')],['Who it’s for','People hurrying past, in the rain.',K('who')],['What good looks like','Short. Warm. Readable from the bus.',K('good')]].map(([a,b,at],i)=>{const y=140+i*212;ev(at,'pop');go(at-.3,.4,300,150+y+36,24,i?30:110);return[add('abs lab',a,`left:64px;top:${y}px;font-size:46px`,p),add('abs big',b,`left:62px;top:${y+66}px;font-size:70px;font-weight:500`,p),at]});
    const m1=add('abs bub me','Interview me first.','right:330px;top:330px;transform-origin:100% 100%',s),m2=add('abs bub paper','Gladly. Who is it for?','left:330px;top:530px;transform-origin:0 100%',s),iv=K('interview');ev(st,'wrong');ev(iv-.1,'tick');ev(iv+.55,'pop');go(q0-.2,.5,960,340,28,90);go(st-.3,.45,960,540,46,90);go(iv+.1,.45,276,600,28,90);
    const sk=add('abs c big','Stuck?','top:620px;font-size:150px',s);
    return x=>{show(t,x,q0+.05,K('brief')-.35);show(p,x,K('brief')-.15,st-.3);show(hd,x,K('colleague')-.15);l.forEach(([a,b,at])=>{show(a,x,at-.12,1e9,{dy:14});a.style.opacity*=.62;show(b,x,at+.1,1e9,{dy:20})});show(sk,x,st-.12,iv-.45);pop(m1,x,iv-.15,a0-.45);pop(m2,x,iv+.45,a0-.45)}});
  /* ── coding agent (as in the short film) ─ */
  const A=(w,n)=>W('agent',w,n), as=S('loop')-.5, i1=a0-.42;
  label(a0+.1,'Agents','#fff');
  enter('teal','agent',i1,[832,851,63],[831,838,62],A('it')-.5,{max:87,arc:170});
  const that=A("that's"), ans=A('you'), fin=A('you',2);
  scene('desk',A('it')-.4,that+.4,s=>{
    const pw=1440,ph=720,X=(1920-pw)/2,Y=170,p=add('abs paper','',`left:${X}px;top:${Y}px;width:${pw}px;height:${ph}px;border-radius:30px`,s);
    add('abs','','left:0;top:0;width:400px;height:720px;border-radius:30px 0 0 30px;background:#e3e0da88',p);
    add('abs','bakery','left:44px;top:38px;font-size:50px;font-weight:600',p);
    const fs=['index.html','menu.txt','photos','style.css'].map((n,i)=>add('abs row',n,`left:30px;top:${124+i*78}px;width:340px`,p));
    const o=A('open'),wr=A('write'),ru=A('run'),fx=A('fix'),mi=A('mistakes');
    const lines=['&lt;h1&gt;Nora’s Bakery&lt;/h1&gt;','&lt;p&gt;Fresh bread from 7 am&lt;/p&gt;'].map((l,i)=>add('abs code',l,`left:460px;top:${116+i*104}px`,p));
    const l3=add('abs code','&lt;button&gt;Order a cake&lt;/<span id=bad>buton</span>&gt;',`left:460px;top:324px`,p), good=l3.querySelector('#bad');
    const bar=add('abs','','left:440px;top:560px;width:956px;height:112px;border-radius:20px;background:#17191c',p);
    const msgs=[['Running…','#fff9'],['1 mistake on line 3','#ff8a78'],['It works','#8fe0b0']].map(([m,c])=>add('abs',m,`left:100px;top:0;font-size:44px;line-height:112px;color:${c};font-weight:480`,bar));
    const row=(i)=>[X+30+8,Y+124+i*78+32], cx=X+460, ty=i=>Y+116+i*104+32;
    go(A('it')-.2,.45,X-6,Y+124+32,20,60); go(o+.1,.3,X-6,Y+124+78+32,20,0); ev(o+.1,'tick'); go(o+.45,.3,X-6,Y+124+32,20,0);
    go(wr-.25,.25,cx-30,ty(0),13,40); const wd=(ru-wr)*.92/3, wl=[lines[0],lines[1],l3].map(e=>e.getBoundingClientRect().width);
    [0,1,2].forEach(i=>{go(wr+i*wd,wd*.86,cx+wl[i]+22,ty(i),13,0,x=>x);if(i<2)go(wr+(i+.86)*wd,wd*.14,cx+8,ty(i+1),13,0);for(let k=0;k<4;k++)ev(wr+(i+k/4)*wd,'key')});
    go(ru-.12,.35,X+440+52,Y+560+56,18,30); ev(ru+.3,'wrong'); go(fx-.1,.4,cx+wl[2]+22,ty(2),13,50); go(mi+.12,.34,X+440+52,Y+560+56,18,30); ev(mi+.4,'done');
    return t=>{const i=P(t,A('it')-.18,.55),q=P(t,that-.3,.4,io);put(p,cl((t-A('it')+.18)/.2)*(1-q),0,70*(1-i)+50*q,mix(.94,1,i)-.05*q);
      const sel=t<o+.12?0:t<o+.5?1:0;fs.forEach((f,k)=>{f.style.background=k==sel&&t>A('it')?'#fff':'transparent';f.style.fontWeight=k==sel&&t>A('it')?560:400});
      [...lines,l3].forEach((l,k)=>{l.style.clipPath=`inset(0 ${100-100*cl((t-wr-k*wd)/(wd*.86))}% 0 0)`});
      const f1=t>ru+.3&&t<mi-.02;good.textContent=t<mi-.02?'buton':'button';good.style.cssText=f1?'color:#d42615;text-decoration:underline wavy #d42615 3px;text-underline-offset:9px':t>=mi-.02?`background:rgba(120,215,160,${.75*(1-P(t,mi+.7,.5))});border-radius:8px`:'';
      put(bar,P(t,ru-.1,.35),0,30*(1-P(t,ru-.1,.4)));put(msgs[0],t>=ru&&t<ru+.3||t>=mi+.12&&t<mi+.4?1:0);put(msgs[1],t>=ru+.3&&t<mi+.12?1:0);put(msgs[2],t>=mi+.4?1:0)}});
  scene('agentword',that-.3,ans+.4,s=>{
    const w=add('abs big','Coding agent<b class=e></b>','left:0;top:300px;font-size:230px;color:#fff',s);w.style.left=(1920-w.getBoundingClientRect().width-60)/2+'px';
    const[x,y]=endOf(w,38);go(A('coding')-.25,.6,x,y-22,22,150);ev(A('coding')+.3,'pop');
    const x0=parseFloat(w.style.left)+8,mk=(n,m,l)=>[add('abs big',n,`left:${l}px;top:640px;font-size:92px;color:#fff`,s),add('abs',m,`left:${l+3}px;top:752px;font-size:42px;color:#fff9`,s)];
    const a=mk('Codex','OpenAI',x0),b=mk('Claude Code','Anthropic',x0+560),ta=A('codex')-.1,tb=A('claude')-.1;ev(ta+.1,'tick');ev(tb+.1,'tick');
    return t=>{show(w,t,that-.05,ans-.35);a.forEach((e,i)=>show(e,t,ta+i*.1,ans-.35));b.forEach((e,i)=>show(e,t,tb+i*.1,ans-.35))}});
  let gamePos;
  scene('made',ans-.4,as+.6,s=>{
    const an=add('abs bub paper','First, choose a name. Then…','left:560px;top:454px;transform-origin:0 100%',s), wb=an.getBoundingClientRect();an.style.left=(1920-wb.width)/2+30+'px';
    const bx=(1920-wb.width)/2-32;go(ans-.25,.5,bx,524,26,80);
    const Y=250,web=add('abs paper','',`left:150px;top:${Y}px;width:720px;height:500px;border-radius:22px;overflow:hidden`,s), app=add('abs paper','',`left:940px;top:${Y-50}px;width:290px;height:600px;border-radius:44px`,s), game=add('abs paper','',`left:1300px;top:${Y}px;width:470px;height:500px;border-radius:22px;overflow:hidden`,s);
    web.innerHTML='<div class=abs style="left:26px;top:20px;width:14px;height:14px;border-radius:9px;background:#cfccc6;box-shadow:24px 0 #cfccc6,48px 0 #cfccc6"></div><div class=abs style="left:0;top:54px;width:720px;height:446px;background:#e9bd59"></div><div class="abs big" style="left:44px;top:120px;font-size:70px">Nora’s<br>Bakery</div><div class=abs style="left:46px;top:282px;font-size:28px">Fresh bread from 7 am</div><div class=abs style="left:46px;top:352px;font-size:27px;font-weight:500;background:#17191c;color:#fff;padding:15px 28px;border-radius:40px">Order a cake</div><svg class=abs style="left:392px;top:128px" width=300 height=300 viewBox="0 0 300 300"><ellipse cx=150 cy=236 rx=128 ry=20 fill="#b98524" opacity=.5 /><path d="M30 190C20 110 80 70 150 70s130 40 120 120c-3 34-32 42-120 42S33 224 30 190Z" fill="#a8622a"/><path d="M44 176C40 116 90 86 150 86s110 30 106 90" fill="none" stroke="#c98648" stroke-width=16 stroke-linecap=round /><path d="M92 122l28 50M142 108l28 54M192 114l24 48" stroke="#f4d9ae" stroke-width=13 stroke-linecap=round /></svg>';
    app.innerHTML='<div class=abs style="left:14px;top:14px;width:262px;height:572px;border-radius:32px;background:#12393b"></div><div class="abs" style="left:38px;top:54px;color:#fff;font-size:34px;font-weight:560">Today</div>'+[['Bread','07:00'],['Buns','08:30'],['Cakes','11:00'],['Coffee','all day']].map(([a,b],i)=>`<div class="abs paper ap" style="left:32px;top:${120+i*104}px;width:226px;height:88px;border-radius:18px;padding:14px 20px;font-size:29px;font-weight:520">${a}<div style="font-size:22px;font-weight:400;color:#17191c99">${b}</div></div>`).join('');
    game.innerHTML='<div class=abs style="inset:14px;border-radius:14px;background:#17191c;overflow:hidden"><div id=wd class=abs style="left:0;top:0"></div><div id=scr class=abs style="right:24px;top:16px;color:#fff;font:600 34px Mono">0</div></div>';
    const wd=game.querySelector('#wd'),scr=game.querySelector('#scr'),ap=[...app.querySelectorAll('.ap')];
    wd.innerHTML=Array.from({length:9},(_,i)=>`<div class=abs style="left:${250+i*175}px;top:${330-(i%3)*18}px;width:46px;height:${72+(i%3)*18}px;background:#e9bd59;border-radius:8px 8px 0 0"></div>`).join('')+'<div class=abs style="left:-400px;top:402px;width:4000px;height:80px;background:#2f7a74"></div>';
    const tw=A('website')-.15,ta=A('app')-.1,tg=A('game')-.15,gx=1300+14+96,gy=Y+14+402-21;gamePos=[gx,gy];
    [tw,ta,tg].forEach(x=>ev(x+.15,'pop'));
    const sf=add('abs big','Something finished<b class=e></b>','left:0;top:430px;font-size:170px;color:#fff',s);sf.style.left=(1920-sf.getBoundingClientRect().width-50)/2+'px';const[sx,sy]=endOf(sf,30);go(fin-.05,.55,sx,sy-18,18,170);ev(fin+.45,'pop');go(tw-.1,.5,510,830,22,60);go(ta-.1,.45,1085,870,22,70);go(tg-.05,.42,gx,gy,21,150);
    const hop=.62; for(let k=0;k<2;k++)go(tg+.42+k*hop,hop-.14,gx,gy,21,118,x=>x);
    return t=>{s.style.opacity=1-P(t,S('loop')-.4,.35,io);const o=P(t,fin-.12,.3,io),i=P(t,ans-.1,.5,back);show(sf,t,fin+.08,tw-.3,{od:.3});put(an,cl((t-ans+.1)/.2)*(1-o),0,60*o,mix(.8,1,i)-.12*o);
      [[web,tw,-4],[app,ta,3],[game,tg,4]].forEach(([e,a,r])=>{const k=P(t,a,.6,back);put(e,cl((t-a)/.18),0,110*(1-P(t,a,.6)),mix(.86,1,k),r*(1-k))});
      ap.forEach((e,k)=>show(e,t,ta+.12+k*.07));wd.style.transform=`translateX(${-(t-tg)*282}px)`;scr.textContent=Math.max(0,Math.floor((t-tg-.55)/hop)+1)}});
  /* ── the loop ─────────────────────────── */
  const l0=S('loop'), re=S('receipts'), L=(w,n)=>W('loop',w,n), ag=L('agent');
  scene('chatwaits',l0-.05,ag+.3,s=>{
    const q=add('abs bub me','How do I sort my receipts?','right:330px;top:300px;transform-origin:100% 100%',s),a=add('abs bub paper','By month. Good luck!','left:330px;top:500px;transform-origin:0 100%',s),w=L('waits');
    go(l0+.55,.55,276,570,28,120);ev(l0+.45,'tick');ev(L('answers'),'pop');[0,1,2].forEach(i=>go(w-.05+i*.42,.36,276,570,28,30,lin));
    return t=>{pop(q,t,l0+.3,ag-.4);pop(a,t,L('answers')-.12,ag-.4)}});
  scene('loop',ag-.4,re+.3,s=>{
    const cx=960,cy=545,R=330,rg=add('abs','<svg width=1920 height=1080><circle cx=960 cy=545 r=330 fill=none stroke="#fff" stroke-opacity=.22 stroke-width=10 pathLength=1 stroke-dasharray="1 1" transform="rotate(-90 960 545)"/></svg>','left:0;top:0',s),rc=rg.querySelector('circle');
    const N=[['Look',-90,L('looks'),0,-120],['Act',30,L('acts'),250,60],['Check',150,L('checks'),-300,60]],pos=(a,r=R)=>[cx+Math.cos(a*Math.PI/180)*r,cy+Math.sin(a*Math.PI/180)*r];
    const lb=N.map(([n,a,at,dx,dy])=>{const[x,y]=pos(a),e=add('abs big',n,`left:0;top:0;font-size:120px;color:#fff`,s);e.style.left=x+dx-wide(e)/2+'px';e.style.top=y+dy-60+'px';ev(at,'pop');return[e,at]});
    const at=(a)=>k=>{const[x,y]=pos(a(k));return{x,y,r:34}},g1=L('goes'),dn=L('done');
    go(ag-.35,.6,...pos(-90),34,120);path(L('acts')-.35,.45,at(k=>-90+120*io(k)));path(L('checks')-.35,.45,at(k=>30+120*io(k)));path(g1-.2,dn-.45-g1+.2,at(k=>150+(360*2+120)*(k*.55+.45*io(k))));go(dn-.4,.45,cx,cy,120,0);ev(dn+.02,'done');
    return t=>{const o=P(t,re-.4,.35,io);rc.style.strokeDashoffset=1-P(t,ag-.2,1.1,io);rc.style.opacity=1-o;lb.forEach(([e,a])=>{show(e,t,a-.12,re-.4);if(t>g1){const d=dotAt(t),i=lb.findIndex(q=>q[0]==e),[x,y]=pos(N[i][1]);e.style.opacity=(1-o)*(t>dn-.4?mix(.35,1,1):mix(.35,1,cl(1-Math.hypot(d.x-x,d.y-y)/300)))}})}});
  // the tick is drawn on the dot itself
  const dk=add('abs','<svg width=160 height=160 viewBox="0 0 160 160"><path d="M40 84l28 28 54-62" fill=none stroke="#fff" stroke-width=17 stroke-linecap=round stroke-linejoin=round pathLength=1 stroke-dasharray="1 1"/></svg>','left:880px;top:465px;z-index:9');const dkp=dk.querySelector('path');
  draws.push(t=>{const a=L('done')-.02,on=t>=a&&t<re-.1;dk.style.visibility=on?'visible':'hidden';if(on){dkp.style.strokeDashoffset=1-P(t,a,.3,io);dk.style.opacity=1-P(t,re-.4,.2)}});
  /* ── four hundred receipts ────────────── */
  const R=(w,n)=>W('receipts',w,n), k0=S('code'), sy=k0;
  scene('receipts',re-.3,sy+.3,s=>{s.style.isolation='isolate';
    const fr=R('four'),ms=R('misc'),so=R('sort',2),ad=R('add'),pr=R('printer'),ct=R('chat'),n=84,cat=['Flour','Rent','Fuel','Repairs','Printers'],cx=[0,1,2,3,4].map(i=>250+i*355);
    const ttl=add('abs big','misc','left:0;width:1920px;text-align:center;top:60px;font-size:110px;color:#fff',s),cnt=add('abs lab','400 receipts','left:0;width:1920px;text-align:center;top:186px;color:#fff',s),[,oc]=word(s,'Not only for code',{size:190,y:420,color:'#fff',t:R('only'),b:R('say')-.3,arc:120});
    const rs=Array.from({length:n},(_,i)=>{const c=i<2?4:[0,0,0,0,1,2,2,3][i%8],w=112,h=150+rnd(i)*50|0,e=add('abs paper',Array.from({length:4+i%3},(_,k)=>`<div class=abs style="left:14px;top:${18+k*21}px;width:${34+rnd(i*7+k)*44}px;height:7px;border-radius:4px;background:#17191c${k?'30':'70'}"></div>`).join('')+`<div class=abs style="right:14px;bottom:16px;width:36px;height:9px;border-radius:4px;background:#17191c90"></div>`,`left:-56px;top:-80px;width:${w}px;height:${h}px;border-radius:8px;box-shadow:0 8px 20px #0003`,s);
      return{e,c,x:960+(rnd(i+.3)-.5)*1300,y:600+(rnd(i+.7)-.5)*520,r:(rnd(i+.1)-.5)*110,k:0}});
    const cc=[0,0,0,0,0];rs.forEach(q=>q.k=cc[q.c]++);
    const hd=cat.map((c,i)=>add('abs big',c,`left:${cx[i]-160}px;width:320px;text-align:center;top:250px;font-size:60px;color:#fff;z-index:3`,s)),tt=['18 240','42 000','9 310','6 175','2 998'].map((v,i)=>{ev(ad+.1+i*.12,'tick');return add('abs','kr '+v,`left:${cx[i]-160}px;width:320px;text-align:center;top:880px;font:600 46px Mono;letter-spacing:-.04em;color:${i==4?'#ff8a78':'#fff'}`,s)});
    const bb=add('abs bub paper','1. Make a folder for each month…','left:0;top:470px;transform-origin:0 100%',s);bb.style.left=(1920-wide(bb))/2+20+'px';const bx=(1920-wide(bb))/2-34;
    const cap=add('abs lb','ChatGPT and Claude can both do this','color:#fff',s);cap.style.left='auto';cap.style.right='96px';
    go(fr-.55,.5,800,210,18,80);go(ct-.3,.5,bx,540,26,80);[0,1,2,3,4].forEach(i=>go(so-.3+i*.24,.24,cx[i],208,22,30));go(pr-1.0,.5,cx[4]-478,805,24,60);ev(fr-.1,'whoosh2');ev(so,'whoosh');ev(ct,'pop');ev(pr+.05,'wrong');
    const same=add('abs mid','Same printer. Twice.',`left:${cx[4]-430}px;top:760px;width:560px;height:90px;border-radius:45px;background:${RED};color:#fff;font-size:46px;font-weight:560`,s);
    return t=>{oc(t);const o=P(t,sy-.55,.35,io);show(ttl,t,ms-.15,so-.3);show(cnt,t,fr-.1,so-.3);const dim=P(t,ct-.3,.4,io)-P(t,so-.4,.4,io);
      rs.forEach((q,i)=>{const a=fr-.35+i*.013,f=P(t,a,.6),g=P(t,so-.25+(i%21)*.045,.6,io),pk=i<2?P(t,pr-.7,.5,back):0,dk2=i<2?0:P(t,pr-.7,.4)*.75;
        const tx=cx[q.c]+(q.k%2?9:-9),ty=430+Math.min(q.k*15,300);let x=mix(q.x,tx,g),y=mix(mix(q.y-700,q.y,f),ty,g),r=mix(q.r,(rnd(i)-.5)*7,g),sc2=mix(1,.98,g);if(i<2){x+=pk*(i?70:-90);y+=pk*60;sc2+=pk*.55;r=mix(r,i?5:-6,pk)}
        put(q.e,cl((t-a)/.15)*(1-o)*(1-dim*.7),x,y,sc2,r);q.e.style.filter=dk2?`brightness(${1-.8*dk2})`:'none'});
      hd.forEach((e,i)=>show(e,t,so-.2+i*.1,sy-.55));tt.forEach((e,i)=>show(e,t,ad+i*.12,i==4?pr-.8:sy-.55));pop(bb,t,ct-.12,so-.45);pop(same,t,pr-.05,sy-.55);show(cap,t,so+1.2,sy-.55)}});

  /* ── why it works: code is a language too ── */
  const Kc=(w,n)=>W('code',w,n), sa=S('same');
  scene('code',k0-.3,sa+.3,s=>{
    const fl=Kc('files'),un=Kc('underneath'),dg=Kc('digital'),ln=Kc('language'),cg=Kc('change'),fm=Kc('move',2),wh=Kc('thats'),an=Kc('anything');
    // left: the words. right: the folders they describe
    const cd=add('abs ik card','<div class=abs style="left:52px;top:44px;font-size:42px;font-weight:460;opacity:.6">Underneath: code</div>','left:150px;top:200px;width:740px;height:660px',s),ds=add('abs paper card','<div class=abs style="left:52px;top:44px;font-size:42px;font-weight:460;opacity:.6">What you see</div>','left:1030px;top:200px;width:740px;height:660px',s);
    const cl0=['folders = [','',"",'',']'].map((x,i)=>add('abs',x,`left:56px;top:${136+i*92}px;font:520 58px/80px Mono;letter-spacing:-.04em;white-space:pre;color:#ffffff90`,cd));
    const N=['Flour','Rent','Fuel'],to=[1,2,0],it=N.map((n,i)=>({w:add('abs',`"${n}"<span style="color:#ffffff70">,</span>`,`left:126px;top:${228}px;font:560 58px/80px Mono;letter-spacing:-.04em;white-space:pre;color:#fff`,cd),f:add('abs',`<div class=abs style="left:0;top:0;width:150px;height:118px">${FOLDER}</div><div class="abs big" style="left:196px;top:26px;font-size:72px">${n}</div>`,'left:56px;top:132px;width:600px;height:130px',ds),i}));
    go(k0-.1,.5,1030+700,236,26,120);go(un-.35,.55,150+700,236,26,150);ev(un-.1,'whoosh2');ev(k0,'pop');
    // the dot takes the last word and puts it first
    const X=150+126-34,Yw=j=>200+228+92*j+40;go(cg-.45,.4,X,Yw(2),18,60);path(cg-.02,.55,k=>({x:X-46*Math.sin(Math.PI*k),y:mix(Yw(2),Yw(0),io(k)),r:18}));ev(cg+.5,'tick');go(fm-.5,.4,1030+30,200+132+59,22,70);ev(fm-.05,'whoosh2');ev(fm+.4,'done');
    const la=add('abs mid','A language, too',`left:150px;top:900px;width:740px;height:96px;border-radius:48px;background:#fff;color:${INK};font-size:50px;font-weight:560`,s);ev(ln-.05,'pop');
    // everything else on a computer
    const G=[['A website','&lt;h1&gt;Fresh bread&lt;/h1&gt;'],['A spreadsheet','=SUM(B2:B40)'],['A photo','crop(photo, "16:9")'],['A calendar','meet("Nora", "Tue 10")']].map(([n,c],i)=>{const a=wh+.1+i*.2,x=i%2?990:150,y=i<2?190:560,e=add('abs paper card',`<div class="abs big" style="left:52px;top:52px;font-size:88px">${n}</div><div class=abs style="left:52px;right:52px;top:186px;height:84px;border-radius:20px;background:${INK};color:#fff;font:520 44px/82px Mono;letter-spacing:-.04em;padding-left:30px;white-space:pre">${c}</div>`,`left:${x}px;top:${y}px;width:780px;height:320px`,s);ev(a+.1,'tick');return[e,a]});
    go(wh-.35,.5,960,540,30,80);go(an-.2,.5,960,540,60,0);
    return t=>{const o=wh-.3;pop(ds,t,k0-.12,o);const v=P(t,un-.3,.6);put(cd,cl((t-un+.3)/.2)*(1-P(t,o,.3,io)),420*(1-v),0,mix(.94,1,v));cl0.forEach((e,i)=>show(e,t,un+.1+i*.06));
      it.forEach(({w,f,i})=>{const a=P(t,cg-.02,.55,io),b=P(t,fm-.12+i*.05,.55,io),j=mix(i,to[i],a),q=mix(i,to[i],b);put(w,P(t,un+.15+i*.08,.3),i==2?-34*Math.sin(Math.PI*a):0,92*j);w.style.color=i==2&&t>cg-.1?'#ff8a78':'#fff';put(f,P(t,k0+.05+i*.1,.3),i==2?-26*Math.sin(Math.PI*b):0,160*q);f.style.zIndex=i==2?2:1});
      pop(la,t,ln-.12,cg-.3);G.forEach(([e,a])=>pop(e,t,a,sa-.4))}});
  /* ── an answer, or something done? ────── */
  const M=(w,n)=>W('same',w,n), v0=S('assistant');
  scene('same',sa-.3,v0-.3,s=>{
    const an=M('answer'),ch=M('chat'),dn=M('done'),ag=M('agent'),cg=M('chatgpt'),cd=M('claude'),ap=M('app'),end=v0-1.0;
    const q=[['An answer?','Chat','paper',an,ch,190],['Something done?','Agent','tl',dn,ag,1010]].map(([a,b,c,t0,t1,x],i)=>{const e=add('abs big',a,`left:${x}px;width:720px;text-align:center;top:330px;font-size:88px;color:#fff`,s),r=add('abs','<svg width=60 height=100><path d="M30 6V88M8 66l22 24 22-24" fill=none stroke="#fff" stroke-opacity=.6 stroke-width=8 stroke-linecap=round stroke-linejoin=round /></svg>',`left:${x+330}px;top:452px`,s),p=add('abs mid '+c,b,`left:${x+120}px;top:580px;width:480px;height:200px;border-radius:100px;font-size:112px;font-weight:560;letter-spacing:-.02em;${i?'box-shadow:0 0 0 5px #ffffff50,0 24px 50px #0005':''}`,s);ev(t0,'tick');ev(t1,'pop');go(t0-.4,.45,x+360,272,24,i?130:60);go(t1-.3,.4,x+120+480-44,596,26,40);return{e,r,p,t0,t1}});
    const fr=add('abs card','','left:140px;top:190px;width:1640px;height:690px;border:8px solid #fff;background:#ffffff12',s),f1=add('abs big','ChatGPT','left:190px;top:92px;font-size:72px;color:#fff',s),f2=add('abs big','Claude','left:0;top:92px;font-size:72px;color:#fff',s),f3=add('abs lab','One app','right:190px;top:110px;font-size:50px;color:#fff',s);f2.style.left=190+wide(f1)+56+'px';ev(cg,'pop');ev(cd,'tick');ev(ap-.05,'done');go(cg-.35,.5,1780-20,206,26,110);
    return t=>{q.forEach(r=>{show(r.e,t,r.t0-.14,end);show(r.r,t,r.t1-.45,end,{dy:-30});pop(r.p,t,r.t1-.14,end)});pop(fr,t,cg-.3,end,{s:.94});show(f1,t,cg-.12,end);show(f2,t,cd-.12,end);show(f3,t,ap-.4,end)}});

  /* ── the assistant: a bridge ──────────── */
  const B=(w,n)=>W('assistant',w,n), wy=S('two'), tD=B('chatgpt'), br=B('bridge'), nb=B('isnt');
  enter('sun','assistant',v0-.8,[1024,434,51],[918,318,51],tD-.25,{max:100}); label(v0-.2,'The assistant',INK,2.6);
  scene('twins',tD-.35,nb+.4,s=>{const mk=(a,b,x)=>{const n=add('abs',a,`left:${x+6}px;top:330px;font-size:74px;font-weight:460;color:#17191cb0`,s),w=add('abs big',b+'<b class=e></b>',`left:${x}px;top:432px;font-size:236px`,s);return[n,w]};
    const d=mk('ChatGPT','Dots',260),c=mk('Claude','Duet',1060),t1=B('dots')-.12,t2=B('claude')-.1,t3=B('duet')-.12,e1=endOf(d[1],38),e2=endOf(c[1],38);go(tD-.2,.5,e1[0],e1[1]-23,23,60);ev(t1+.1,'pop');go(t3-.3,.5,e2[0],e2[1]-23,23,190);ev(t3+.15,'pop');const nt=add('abs','Not yet in the EEA, the UK or Switzerland (Dec 2026)',`left:1070px;top:700px;font-size:34px;font-weight:460;color:#17191ca8;white-space:nowrap`,s);
    return t=>{show(d[0],t,tD-.1,nb-.3);show(d[1],t,t1,nb-.3);show(c[0],t,t2,nb-.3);show(c[1],t,t3,nb-.3);show(nt,t,t3+.35,nb-.3)}});
  scene('bridge',nb-.2,wy+.3,s=>{
    const nn=add('abs c big','Not a new brain','top:400px;font-size:170px',s),aq=B('ask',2),dc=B('decides'),rm=B('remembers'),ps=B('passes'),dy=B('day');
    const sv=add('abs','<svg width=1920 height=1080 style="overflow:visible;filter:drop-shadow(0 26px 34px #7a520c50)"><defs><linearGradient id=bg x1=0 y1=0 x2=.3 y2=1><stop offset=0 stop-color="#fff"/><stop offset=1 stop-color="#ece8e0"/></linearGradient></defs><path fill="url(#bg)" d="M520 850 Q960 210 1400 850 L1290 850 Q960 420 630 850 Z"/></svg>','left:0;top:0;transform-origin:960px 850px',s);
    const ty=x=>{const u=(x-520)/880;return (1-u)*(1-u)*850+2*u*(1-u)*210+u*u*850};
    const ch=['Trip to Bergen','Menu ideas','Tax question'].map((n,i)=>{ev(br+.35+i*.1,'tick');return add('abs bub me',n,`left:110px;top:${330+i*165}px;height:112px;line-height:109px;border-radius:56px;padding:0 44px;font-size:46px`,s)});
    const ag=['Codex','Research agent','Booking agent'].map((n,i)=>{const e=add('abs tl card mid',n,`left:1400px;top:${330+i*165}px;width:410px;height:112px;font-size:46px;font-weight:520;border-radius:28px`,s),k=add('abs',tick('#8fe0b0',56),'left:382px;top:-22px',e);return[e,k]});
    const cl1=add('abs lab','Your chats','left:116px;top:246px',s),cl2=add('abs lab','Agents','left:1404px;top:246px',s);
    const th=add('abs','<svg width=1920 height=1080>'+[0,1,2].map(i=>`<path d="M${118+wide(ch[i])} ${386+i*165} C 640 ${386+i*165}, 760 300, 960 ${ty(960)-44}" fill=none stroke="#e4311f" stroke-width=6 stroke-linecap=round pathLength=1 stroke-dasharray="1 1"/>`).join('')+'</svg>','left:0;top:0',s),pp=[...th.querySelectorAll('path')];
    go(br-.45,.35,520,ty(520)-44,44,60);path(br-.05,.75,k=>{const x=520+440*out(k);return{x,y:ty(x)-44-Math.sin(k*Math.PI)*20,r:44}});ev(br-.1,'whoosh2');
    const bq=add('abs bub me','Sort my receipts, please','left:0;top:86px;height:112px;line-height:109px;border-radius:56px;padding:0 48px;font-size:50px;transform-origin:50% 100%',s);bq.style.left=960-wide(bq)/2+'px';ev(aq-.05,'pop');ev(dc,'done');
    const bl=[0,1,2].map(i=>{const t0=ps-.05+i*.42,e=add('abs paper','',`left:-24px;top:-24px;width:48px;height:48px;border-radius:10px`,s);ev(t0,'tick');ev(dy+i*.16,'done');return[e,t0]});
    return t=>{const o=P(t,wy-.65,.35,io);show(nn,t,nb-.05,br-.35);const k=P(t,br-.4,.7,back);put(sv,cl((t-br+.4)/.15)*(1-o),0,0,1);sv.style.transform=`scaleY(${mix(.1,1,k)})`;
      ch.forEach((e,i)=>pop(e,t,br+.3+i*.1,wy-.65));ag.forEach(([e,q],i)=>{pop(e,t,br+.6+i*.1,wy-.65);if(!i){const u=P(t,dc-.15,.35,back)-P(t,rm-.3,.4,io);e.style.transform+=` scale(${1+.1*u})`}pop(q,t,dy-.05+i*.16)});pop(bq,t,aq-.15,rm-.35);show(cl1,t,br+.4,wy-.65);show(cl2,t,br+.7,wy-.65);
      pp.forEach((e,i)=>{const u=P(t,rm-.2+i*.13,.5,io);e.style.strokeDashoffset=1-u;e.style.opacity=u?1-o:0});
      bl.forEach(([e,t0],i)=>{const u=P(t,t0,.7,io),x=mix(1000,1390,u),y=mix(ty(960)-20,386+i*165,u)-90*Math.sin(u*Math.PI);put(e,u>0&&u<1?1:0,x,y,1,u*200)})}});
});
