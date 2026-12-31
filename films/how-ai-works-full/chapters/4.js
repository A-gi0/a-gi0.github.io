chapters.push(()=>{
  /* ── back to the one that talks ───────── */
  const bk=S('back'), a0=S('agent');
  open('white',bk-.4,960,540,60); label(bk+.1,'Agents');
  scene('back',bk-.35,a0+.5,s=>{const[,w,[x,y,r]]=word(s,'Chat',{size:300,y:370,t:W('back','talks'),b:a0+3});const m=W('back','more');[0,1,2].forEach(i=>{go(m-.35+i*.36,.34,x,y,r,[150,90,40][i],lin);ev(m-.02+i*.36,'tick')});return w});
  /* ── coding agent (as in the short film) ─ */
  const A=(w,n)=>W('agent',w,n), as=S('loop')-.5, i1=a0-.42;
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
  const R=(w,n)=>W('receipts',w,n), sy=S('assistant');
  scene('receipts',re-.3,sy+.3,s=>{s.style.isolation='isolate';
    const fr=R('four'),ms=R('misc'),so=R('sort',2),ad=R('add'),pr=R('printer'),ct=R('chat'),n=84,cat=['Flour','Rent','Fuel','Repairs','Printers'],cx=[0,1,2,3,4].map(i=>250+i*355);
    const ttl=add('abs big','misc','left:0;width:1920px;text-align:center;top:60px;font-size:110px;color:#fff',s),cnt=add('abs lab','400 receipts','left:0;width:1920px;text-align:center;top:186px;color:#fff',s),[,oc]=word(s,'Not only for code',{size:190,y:420,color:'#fff',t:R('only'),b:R('say')-.3,arc:120});
    const rs=Array.from({length:n},(_,i)=>{const c=i<2?4:[0,0,0,0,1,2,2,3][i%8],w=112,h=150+rnd(i)*50|0,e=add('abs paper',Array.from({length:4+i%3},(_,k)=>`<div class=abs style="left:14px;top:${18+k*21}px;width:${34+rnd(i*7+k)*44}px;height:7px;border-radius:4px;background:#17191c${k?'30':'70'}"></div>`).join('')+`<div class=abs style="right:14px;bottom:16px;width:36px;height:9px;border-radius:4px;background:#17191c90"></div>`,`left:-56px;top:-80px;width:${w}px;height:${h}px;border-radius:8px;box-shadow:0 8px 20px #0003`,s);
      return{e,c,x:960+(rnd(i+.3)-.5)*1300,y:600+(rnd(i+.7)-.5)*520,r:(rnd(i+.1)-.5)*110,k:0}});
    const cc=[0,0,0,0,0];rs.forEach(q=>q.k=cc[q.c]++);
    const hd=cat.map((c,i)=>add('abs big',c,`left:${cx[i]-160}px;width:320px;text-align:center;top:250px;font-size:60px;color:#fff;z-index:3`,s)),tt=['18 240','42 000','9 310','6 175','2 998'].map((v,i)=>{ev(ad+.1+i*.12,'tick');return add('abs','kr '+v,`left:${cx[i]-160}px;width:320px;text-align:center;top:880px;font:600 46px Mono;letter-spacing:-.04em;color:${i==4?'#ff8a78':'#fff'}`,s)});
    const bb=add('abs bub paper','1. Make a folder for each month…','left:0;top:470px;transform-origin:0 100%',s);bb.style.left=(1920-wide(bb))/2+20+'px';const bx=(1920-wide(bb))/2-34;
    const cap=add('abs lb','In Claude, this kind of agent is called Cowork','color:#fff',s);cap.style.left='auto';cap.style.right='96px';
    go(fr-.55,.5,800,210,18,80);go(ct-.3,.5,bx,540,26,80);[0,1,2,3,4].forEach(i=>go(so-.3+i*.24,.24,cx[i],208,22,30));go(pr-1.0,.5,cx[4]-478,805,24,60);ev(fr-.1,'whoosh2');ev(so,'whoosh');ev(ct,'pop');ev(pr+.05,'wrong');
    const same=add('abs mid','Same printer. Twice.',`left:${cx[4]-430}px;top:760px;width:560px;height:90px;border-radius:45px;background:${RED};color:#fff;font-size:46px;font-weight:560`,s);
    return t=>{oc(t);const o=P(t,sy-.55,.35,io);show(ttl,t,ms-.15,so-.3);show(cnt,t,fr-.1,so-.3);const dim=P(t,ct-.3,.4,io)-P(t,so-.4,.4,io);
      rs.forEach((q,i)=>{const a=fr-.35+i*.013,f=P(t,a,.6),g=P(t,so-.25+(i%21)*.045,.6,io),pk=i<2?P(t,pr-.7,.5,back):0,dk2=i<2?0:P(t,pr-.7,.4)*.75;
        const tx=cx[q.c]+(q.k%2?9:-9),ty=430+Math.min(q.k*15,300);let x=mix(q.x,tx,g),y=mix(mix(q.y-700,q.y,f),ty,g),r=mix(q.r,(rnd(i)-.5)*7,g),sc2=mix(1,.98,g);if(i<2){x+=pk*(i?70:-90);y+=pk*60;sc2+=pk*.55;r=mix(r,i?5:-6,pk)}
        put(q.e,cl((t-a)/.15)*(1-o)*(1-dim*.7),x,y,sc2,r);q.e.style.filter=dk2?`brightness(${1-.8*dk2})`:'none'});
      hd.forEach((e,i)=>show(e,t,so-.2+i*.1,sy-.55));tt.forEach((e,i)=>show(e,t,ad+i*.12,i==4?pr-.8:sy-.55));pop(bb,t,ct-.12,so-.45);pop(same,t,pr-.05,sy-.55);show(cap,t,so+1.2,sy-.55)}});

  /* ── the assistant: a bridge ──────────── */
  const B=(w,n)=>W('assistant',w,n), wy=S('why'), tD=B('chatgpt'), br=B('bridge'), nb=B('isnt');
  enter('sun','assistant',sy-.8,[1024,434,51],[918,318,51],tD-.25,{max:100}); label(sy-.2,'The assistant');
  scene('twins',tD-.35,nb+.4,s=>{const mk=(a,b,x)=>{const n=add('abs',a,`left:${x+6}px;top:330px;font-size:74px;font-weight:460;color:#17191cb0`,s),w=add('abs big',b+'<b class=e></b>',`left:${x}px;top:432px;font-size:236px`,s);return[n,w]};
    const d=mk('ChatGPT','Dots',260),c=mk('Claude','Duet',1060),t1=B('dots')-.12,t2=B('claude')-.1,t3=B('duet')-.12,e1=endOf(d[1],38),e2=endOf(c[1],38);go(tD-.2,.5,e1[0],e1[1]-23,23,60);ev(t1+.1,'pop');go(t3-.3,.5,e2[0],e2[1]-23,23,190);ev(t3+.15,'pop');
    return t=>{show(d[0],t,tD-.1,nb-.3);show(d[1],t,t1,nb-.3);show(c[0],t,t2,nb-.3);show(c[1],t,t3,nb-.3)}});
  scene('bridge',nb-.2,wy+.3,s=>{
    const nn=add('abs c big','Not a new brain','top:400px;font-size:170px',s),rm=B('remembers'),ps=B('passes'),dy=B('day');
    const sv=add('abs','<svg width=1920 height=1080 style="overflow:visible;filter:drop-shadow(0 26px 34px #7a520c50)"><defs><linearGradient id=bg x1=0 y1=0 x2=.3 y2=1><stop offset=0 stop-color="#fff"/><stop offset=1 stop-color="#ece8e0"/></linearGradient></defs><path fill="url(#bg)" d="M520 850 Q960 210 1400 850 L1290 850 Q960 420 630 850 Z"/></svg>','left:0;top:0;transform-origin:960px 850px',s);
    const ty=x=>{const u=(x-520)/880;return (1-u)*(1-u)*850+2*u*(1-u)*210+u*u*850};
    const ch=['Trip to Bergen','Menu ideas','Tax question'].map((n,i)=>{ev(br+.35+i*.1,'tick');return add('abs bub me',n,`left:110px;top:${330+i*165}px;height:112px;line-height:109px;border-radius:56px;padding:0 44px;font-size:46px`,s)});
    const ag=['Codex','Research agent','Booking agent'].map((n,i)=>{const e=add('abs tl card mid',n,`left:1400px;top:${330+i*165}px;width:410px;height:112px;font-size:46px;font-weight:520;border-radius:28px`,s),k=add('abs',tick('#8fe0b0',56),'left:382px;top:-22px',e);return[e,k]});
    const cl1=add('abs lab','Your chats','left:116px;top:246px',s),cl2=add('abs lab','Agents','left:1404px;top:246px',s);
    const th=add('abs','<svg width=1920 height=1080>'+[0,1,2].map(i=>`<path d="M${118+wide(ch[i])} ${386+i*165} C 640 ${386+i*165}, 760 300, 960 ${ty(960)-44}" fill=none stroke="#e4311f" stroke-width=6 stroke-linecap=round pathLength=1 stroke-dasharray="1 1"/>`).join('')+'</svg>','left:0;top:0',s),pp=[...th.querySelectorAll('path')];
    go(br-.45,.35,520,ty(520)-44,44,60);path(br-.05,.75,k=>{const x=520+440*out(k);return{x,y:ty(x)-44-Math.sin(k*Math.PI)*20,r:44}});ev(br-.1,'whoosh2');
    const bl=[0,1,2].map(i=>{const t0=ps-.05+i*.42,e=add('abs paper','',`left:-24px;top:-24px;width:48px;height:48px;border-radius:10px`,s);ev(t0,'tick');ev(dy+i*.16,'done');return[e,t0]});
    return t=>{const o=P(t,wy-.65,.35,io);show(nn,t,nb-.05,br-.35);const k=P(t,br-.4,.7,back);put(sv,cl((t-br+.4)/.15)*(1-o),0,0,1);sv.style.transform=`scaleY(${mix(.1,1,k)})`;
      ch.forEach((e,i)=>pop(e,t,br+.3+i*.1,wy-.65));ag.forEach(([e,q],i)=>{pop(e,t,br+.6+i*.1,wy-.65);pop(q,t,dy-.05+i*.16)});show(cl1,t,br+.4,wy-.65);show(cl2,t,br+.7,wy-.65);
      pp.forEach((e,i)=>{const u=P(t,rm-.2+i*.13,.5,io);e.style.strokeDashoffset=1-u;e.style.opacity=u?1-o:0});
      bl.forEach(([e,t0],i)=>{const u=P(t,t0,.7,io),x=mix(1000,1390,u),y=mix(ty(960)-20,386+i*165,u)-90*Math.sin(u*Math.PI);put(e,u>0&&u<1?1:0,x,y,1,u*200)})}});
});
