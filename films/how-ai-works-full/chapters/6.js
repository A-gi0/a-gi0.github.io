chapters.push(()=>{
  /* ── three: the tools ─────────────────── */
  const b0=S('builtin'), B=(w,n)=>W('builtin',w,n), hd=B('hands'), jb=B('handing');
  open('teal',b0-.35,1345,300,40);
  scene('tools',b0-.3,hd+.3,s=>{const lm=B('language'),[,w]=word(s,'The tools',{size:320,y:360,color:'#fff',t:B('tools'),b:B('on')-.05,arc:170}),p=add('abs paper','','left:560px;top:190px;width:800px;height:700px;border-radius:20px',s),l=['Dear reader,','all I can do is write.','Words, and more words,','and then some words.'].map((x,i)=>{const e=add('abs',x,`left:70px;top:${100+i*130}px;font-size:62px;font-weight:460;white-space:nowrap`,p),at=lm+.15+i*.5;for(let k=0;k<3;k++)ev(at+k*.15,'key');go(at-.05,.45,560+70+wide(e)+24,190+100+i*130+40,16,i?0:60,lin);return[e,at]});go(B('on')+.05,.5,630,330,16,100);
    return t=>{w(t);show(p,t,B('on')+.3,hd-.5);l.forEach(([e,at])=>e.style.clipPath=`inset(-10px ${100-100*cl((t-at)/.45)}% -10px 0)`)}});
  const TK=[['Search the web',B('web')],['Run code',B('code')],['Build a spreadsheet',B('spreadsheet')],['Make pictures',B('pictures')]];
  enter('teal','toolbox',hd-.35,[701,833,58],[701,833,58],jb-.5,{zoom:0,map:track([[TK[0][1]-.45,6],[TK[0][1]+.15,25],[TK[1][1]-.45,27],[TK[1][1]+.15,46],[TK[2][1]-.45,48],[TK[2][1]+.15,65],[TK[3][1]-.45,66],[TK[3][1]+.2,90],[jb,110]])});
  scene('toolbox',hd,jb+.2,s=>{const l=TK.map(([n,a],i)=>{ev(a,'pop');return[add('abs',`${tick('#8fe0b0',46)}<span style="margin-left:20px">${n}</span>`,`left:1412px;top:${330+i*108}px;display:flex;align-items:center;font-size:42px;font-weight:520;color:#fff;white-space:nowrap`,s),a]}),sa=add('abs','in some apps','left:1478px;top:710px;font-size:36px;font-weight:440;color:#fffb;white-space:nowrap',s);return t=>{l.forEach(([e,a])=>show(e,t,a-.12,jb-.45,{dy:20}));show(sa,t,B('pictures')+.2,jb-.45,{dy:14})}});
  // the job goes to the model that paints
  scene('handover',jb-.35,S('hands')+.4,s=>{
    const jo=B('job'),mo=B('model',2),pa=B('paints'),el=B('else'),a=add('abs paper card','<div class="abs big" style="left:48px;top:48px;font-size:76px">The one<br>that talks</div>','left:170px;top:330px;width:560px;height:400px',s),b=add('abs ik card','<div class="abs big" style="left:48px;top:48px;font-size:76px">The one<br>that paints</div>','left:1190px;top:330px;width:560px;height:400px;overflow:hidden',s),im=add('abs','<img src="frames/bread/0001.jpg" style="width:100%;height:100%;display:block">','inset:0;border-radius:30px;overflow:hidden',b),im2=im.firstChild,nt=add('abs bub paper','A lighthouse made of bread','left:200px;top:600px;height:92px;line-height:88px;border-radius:46px;padding:0 36px;font-size:38px',s);im2.style.objectFit='cover';
    go(jb-.2,.4,730,530,34,60);go(jo-.1,.75,1190,530,34,170);ev(jb,'pop');ev(jo,'whoosh2');ev(mo,'pop');ev(pa,'done');
    const [,w]=word(s,'You connect the rest',{size:160,y:430,color:'#fff',t:el,b:S('hands')-.4,arc:150});
    return t=>{const o=el-.45;pop(a,t,jb-.2,o);pop(b,t,mo-.55,o);const u=P(t,jo-.1,.75,io);show(nt,t,jb+.05,1e9,{dy:16});nt.style.transform+=` translate(${900*u}px,${-60*Math.sin(u*Math.PI)}px) scale(${1-.4*u})`;nt.style.opacity*=(1-P(t,jo+.45,.2))*(t<o?1:0);im.style.opacity=P(t,pa-.1,.5,lin);w(t)}});
  /* ── tools: doors ─────────────────────── */
  const h0=S('hands'), H=(w,n)=>W('hands',w,n), A=(w,n)=>W('api',w,n), a0=S('api'), tb=A('trouble');
  const dx=[458,782,1104,1428], names=['Calendar','Email','Maps','Shop'];
  enter('teal','doors',h0-.42,[587,844,62],[591,844,62],tb-.3,{map:t=>(t-H('calendar')+.2)*30,zoom:0}); label(h0,'Connecting things','#fff');
  scene('doors',h0,tb+.3,s=>{
    const t1=[H('calendar'),H('email'),H('needs'),H('needs')+.3],e=names.map((n,i)=>{ev(t1[i]-.05,'tick');const q=add('abs big',n,`left:0;top:246px;font-size:62px;color:#fff`,s);q.style.left=dx[i]-wide(q)/2+'px';return q});
    const w=add('abs big','API','left:1180px;top:800px;font-size:190px;color:#fff',s);ev(A('api'),'pop');
    return t=>{e.forEach((q,i)=>show(q,t,t1[i]-.15,tb-.35));show(w,t,A('api')-.15,tb-.35)}});
  /* ── every door, another lock; then one plug ── */
  const m0=S('mcp'), M=(w,n)=>W('mcp',w,n), c0=S('connect'), us=M('usbc'), bg=M('big');
  const rr=W('connect','rarely'),lx=W('connect','pick')-.7;
  scene('locks',tb-.4,lx+.5,s=>{go(m0-.15,.5,1590,880,34,0);
    const X=[330,750,1170,1590],Y=470,sh=['<circle cx=90 cy=90 r=52 />','<rect x=42 y=42 width=96 height=96 rx=8 />','<path d="M90 34l62 108H28Z"/>','<path d="M90 28l18 40 44 5-33 30 9 44-38-22-38 22 9-44-33-30 44-5Z"/>'];
    const cs=names.map((n,i)=>{const e=add('abs paper card','',`left:${X[i]-160}px;top:${Y-190}px;width:320px;height:380px`,s);add('abs big',n,'left:0;width:320px;text-align:center;top:42px;font-size:56px',e);
      const a=add('abs',`<svg width=180 height=180 fill="#17191c">${sh[i]}</svg>`,'left:70px;top:150px',e),b=add('abs','<svg width=180 height=180><rect x=26 y=62 width=128 height=56 rx=28 fill="#17191c"/><rect x=50 y=84 width=80 height=12 rx=6 fill="#fff"/></svg>','left:70px;top:150px;opacity:0',e);return{e,a,b}});
    const lk=A('lock');[0,1,2,3].forEach(i=>{const t0=tb+.25+i*.42;go(t0,.24,X[i],Y+50,34,20);go(t0+.24,.17,X[i]+(i<3?120:0),Y+300,34,0);ev(t0+.22,'wrong')});
    const [,w]=word(s,'MCP',{size:250,y:60,color:'#fff',t:M('mcp'),b:lx,arc:120}), wy=M('one',2);
    const cb=add('abs','<svg width=1920 height=1080>'+X.map(x=>`<path d="M960 930 C 960 780, ${x} 860, ${x} ${Y+262}" fill=none stroke="#e4311f" stroke-width=12 stroke-linecap=round pathLength=1 stroke-dasharray="1 1"/>`).join('')+'</svg>','left:0;top:0',s),cp=[...cb.querySelectorAll('path')];
    go(us-.1,.55,960,930,52,-60);X.forEach((x,i)=>ev(wy+.1+i*.13,'tick'));ev(us+.1,'whoosh2');
    const nm=['Anthropic','OpenAI','Google','Microsoft','Amazon'].map((n,i)=>{const e=add('abs',`${tick('#8fe0b0',44)}<span style="margin-left:16px">${n}</span>`,`left:${190+i*320}px;top:988px;font-size:42px;font-weight:480;color:#fff;display:flex;align-items:center;white-space:nowrap`,s);ev(bg+.1+i*.14,'tick');return e});
    return t=>{const rp=P(t,rr-.1,1.0,io);s.style.filter=rp?`blur(${14*rp}px)`:'none';s.style.opacity=1-.7*rp;const o=P(t,lx,.35,io),dn=P(t,m0-.2,.6,io),q=P(t,wy-.2,.4,io);cs.forEach((c,i)=>{const k=P(t,tb-.25+i*.07,.5,back),t0=tb+.47+i*.42,j=t>t0&&t<t0+.3?Math.sin((t-t0)*60)*10*(1-(t-t0)/.3):0;put(c.e,cl((t-tb+.25-i*.07)/.15)*(1-o),j,110*dn-14*o+60*(1-P(t,tb-.25+i*.07,.5)),mix(.8,1,k));c.a.style.opacity=1-q;c.b.style.opacity=q});
      cp.forEach((p,i)=>{const u=P(t,wy+i*.13-.05,.5,io);p.style.strokeDashoffset=1-u;p.style.opacity=u?1-o:0});w(t);nm.forEach((e,i)=>show(e,t,bg+i*.14,lx))}});
  /* ── connecting something, in practice ── */
  const K=(w,n)=>W('connect',w,n), w0=S('team'), fi=K('film'), pg=S('plugin'), pw=W('plugin','plugin'), v0=S('either'), lh=K('lighthouse'), pk0=K('pick')-.15;
  scene('settings',c0-.35,fi+.3,s=>{
    const p=add('abs paper card','','left:460px;top:120px;width:1000px;height:800px',s);add('abs big','Connect a service','left:60px;top:54px;font-size:84px',p);add('abs lab','Pick one from the list','left:64px;top:158px',p);
    const rw=['Calendar','Email','Higgsfield','Maps'].map((n,i)=>{const e=add('abs','',`left:60px;top:${250+i*128}px;width:880px;height:108px;border-radius:24px;background:#17191c0a`,p);add('abs',n,'left:36px;top:26px;font-size:48px;font-weight:500',e);const g=add('abs','','right:32px;top:26px;width:104px;height:56px;border-radius:28px;background:#17191c26',e),k=add('abs','','left:6px;top:6px;width:44px;height:44px;border-radius:50%;background:#fff;box-shadow:0 2px 6px #0004',g);return{e,g,k}});
    const pk=K('pick'),sg=K('sign'),dn=K('done'),rX=460+60,rY=120+250+2*128+54;
    const si=add('abs mid','Sign in',`left:${rX+520}px;top:${rY-37}px;width:190px;height:74px;border-radius:37px;background:${INK};color:#fff;font-size:38px;font-weight:540`,s);
    go(pk0-.4,.45,1392,212,24,100);go(pk+.2,.4,rX+320,rY,24,40);ev(pk+.55,'tick');go(sg-.2,.4,rX+702,rY+34,22,20);ev(sg+.2,'tick');go(dn-.2,.35,rX+880-32-52+24,rY,24,20);ev(dn+.12,'done');
    return t=>{const o=P(t,fi-.45,.35,io),i=P(t,pk0-.35,.55);put(p,cl((t-pk0+.35)/.2)*(1-o),0,70*(1-i)-20*o,mix(.95,1,i));rw.forEach((r,j)=>{const on=j==2?P(t,dn+.1,.25,io):0;r.e.style.background=j==2&&t>pk+.5?'#e9bd5955':'#17191c0a';r.g.style.background=on>.5?'#2f9e6b':'#17191c26';r.k.style.transform=`translateX(${48*on}px)`});pop(si,t,pk+.75,dn-.05)}});
  scene('onesentence',fi-.35,v0+.2,s=>{
    const b=add('abs bub paper','Make me a lighthouse made of bread','left:0;top:124px;transform-origin:50% 100%',s);b.style.left=(1920-wide(b))/2+20+'px';const l=(1920-wide(b))/2-24;
    const f=add('abs','<img src="frames/noise/0069.jpg" style="width:100%;height:100%;display:block">','left:480px;top:300px;width:960px;height:540px;border-radius:26px;overflow:hidden;box-shadow:0 40px 90px #0007',s);
    const la=add('abs big','This film’s agent','left:190px;top:466px;font-size:96px;color:#fff',s),lb=add('abs big','Higgsfield','left:0;top:466px;font-size:96px;color:#fff',s),xb=1730-wide(lb),xa=190+wide(la)+60,hg=K('higgsfield');lb.style.left=xb+'px';const wl=add('abs','',`left:${xa}px;top:522px;width:${xb-60-xa}px;height:8px;border-radius:4px;background:#ffffff38;transform-origin:0 50%`,s);
    go(fi-.35,.5,xa,526,30,80);[0,1,2].forEach(i=>go(hg-.45+i*.62,.55,i%2?xa:xb-60,526,30,0));ev(hg,'pop');
    go(lh-.55,.5,l,194,26,60);ev(lh-.3,'pop');ev(K('sentence')-.3,'done');
    return t=>{const o=v0-.45;show(la,t,fi-.1,lh-.5);show(lb,t,hg-.15,lh-.5);wl.style.transform=`scaleX(${P(t,K('connected')-.2,.8,io)})`;wl.style.opacity=1-P(t,lh-.5,.3);pop(b,t,lh-.35,o);pop(f,t,K('one',1)-.15,o,{s:.8})}});
  /* ── a tool can be an app, or another AI ── */
  const V=(w,n)=>W('either',w,n);
  scene('either',v0-.3,pg+.2,s=>{
    const or=V('ordinary'),an=V('another'),cl0=V('claude'),cp=V('paint'),pt=V('painter'),u=cl0-.55;
    const c=[['An ordinary app','Calendar','paper',330,or,V('calendar')],['Another AI','Nano Banana','ik',1010,an,V('ai')]].map(([k,n,cs,x,a,a2])=>{const e=add('abs card '+cs,'',`left:${x}px;top:330px;width:580px;height:380px`,s);add('abs lab',k,'left:48px;top:52px;font-size:50px',e);const q=add('abs big',n,`left:46px;top:220px;font-size:${n.length>9?84:104}px`,e);ev(a,'pop');ev(a2,'tick');go(a-.32,.44,x+580-40,346,26,130);return[e,q,a,a2]});
    // Claude's row again, with the empty slot
    const top=add('abs big','Anthropic','left:146px;top:130px;font-size:210px;color:#fff',s),tb=table(s,470),vs=['Claude','Claude','Claude<br>Code'].map((x,i)=>add('abs big',x,`left:${tb[i].x+36}px;top:596px;font-size:80px;color:${i>1?'#fff':INK}`,s));tb[3].e.remove();
    const x=tb[3].x,ds=add('abs','<svg width=400 height=330><rect x=4 y=4 width=392 height=322 rx=28 fill=none stroke="#fff" stroke-opacity=.75 stroke-width=6 stroke-dasharray="20 16"/></svg>',`left:${x}px;top:470px`,s),nn=add('abs lab','none of its own',`left:${x+38}px;top:624px;font-size:46px;color:#fff`,s),pc=add('abs ik card','<div class="abs" style="left:36px;top:32px;font-size:44px;font-weight:560;opacity:.7">Pictures</div>',`left:${x}px;top:470px;width:${TW}px;height:330px;background:linear-gradient(150deg,#ec4a36,#b9220f)`,s),pn=fit(add('abs big','Higgsfield','left:36px;top:136px;font-size:80px',pc),TW-72);add('abs','connected','left:38px;top:236px;font-size:44px;font-weight:440;opacity:.85',pc);
    go(cl0-.3,.45,146+wide(top)+50,300,24,150);go(cp-.2,.45,x+TW/2,730,26,170);go(pt-.45,.5,x+TW-40,486,26,-120);ev(cl0,'pop');ev(cp+.1,'wrong');ev(pt-.05,'done');
    return t=>{const o=pg-.45;c.forEach(([e,q,a,a2])=>{pop(e,t,a-.15,u);show(q,t,a2-.12)});show(top,t,cl0-.2,o);tb.slice(0,3).forEach((k,i)=>pop(k.e,t,cl0-.1+i*.08,o));vs.forEach((e,i)=>show(e,t,cl0+.05+i*.08,o));show(ds,t,cl0+.1,pt-.2);show(nn,t,cp-.3,pt-.35);nn.style.opacity*=.75;const k=P(t,pt-.4,.55,back);put(pc,cl((t-pt+.4)/.15)*(1-P(t,o,.32,io)),0,-260*(1-P(t,pt-.4,.5)),mix(.9,1,k))}});
  scene('plugin',pg-.4,w0+.6,s=>{
    const bx=W('plugin','box'),cn=W('plugin','connections'),rc=W('plugin','recipes');const back=add('abs','','left:610px;top:560px;width:700px;height:120px;border-radius:16px;background:#cfccc4',s);
    const it=[['Calendar','paper',700,cn-.2],['Email','paper',960,cn+.12],['SKILL.md','paper',820,rc-.15]].map(([n,c,x,a],i)=>{const e=add('abs mid '+c,n,`left:${x-150}px;top:430px;width:320px;height:200px;border-radius:20px;font-size:54px;font-weight:560;${i==2?'font-family:Mono;letter-spacing:-.04em;color:#e4311f;font-size:46px':''}`,s);ev(a+.25,'pop');return[e,a]});
    const fr=add('abs paper mid','<div class="abs big" style="left:0;width:700px;top:88px;font-size:130px">Plugin</div>','left:610px;top:610px;width:700px;height:310px;border-radius:18px;background:linear-gradient(160deg,#fff,#ece8e0)',s);go(pg-.2,.5,1236,660,26,140);ev(bx,'tick');
    return t=>{const o=P(t,w0-.75,.3,io),i=P(t,pg-.35,.55);[back,fr].forEach(e=>put(e,cl((t-pg+.35)/.2)*(1-o),0,80*(1-i)));it.forEach(([e,a],j)=>{const k=P(t,a,.5,x=>x*x*(3-2*x));put(e,cl((t-a)/.15)*(1-o),0,-420*(1-k)+[0,20,-30][j],1,[-5,4,2][j]*(2-k))})}});
});
