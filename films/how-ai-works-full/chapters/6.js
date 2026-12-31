chapters.push(()=>{
  /* ── tools: doors ─────────────────────── */
  const h0=S('hands'), H=(w,n)=>W('hands',w,n), A=(w,n)=>W('api',w,n), a0=S('api'), tb=A('trouble');
  const dx=[458,782,1104,1428], names=['Calendar','Email','Maps','Shop'];
  enter('teal','doors',h0-.42,[587,844,62],[591,844,62],tb-.3,{map:t=>(t-H('calendar')+.2)*30,zoom:0}); label(h0,'Give it hands','#fff');
  scene('doors',h0,tb+.3,s=>{
    const t1=[H('calendar'),H('email'),H('needs',2),H('needs',2)+.3],e=names.map((n,i)=>{ev(t1[i]-.05,'tick');const q=add('abs big',n,`left:0;top:246px;font-size:62px;color:#fff`,s);q.style.left=dx[i]-wide(q)/2+'px';return q});
    const w=add('abs big','API','left:1180px;top:800px;font-size:190px;color:#fff',s);ev(A('api'),'pop');
    return t=>{e.forEach((q,i)=>show(q,t,t1[i]-.15,tb-.35));show(w,t,A('api')-.15,tb-.35)}});
  /* ── every door, another lock; then one plug ── */
  const m0=S('mcp'), M=(w,n)=>W('mcp',w,n), c0=S('connect'), us=M('usbc'), bg=M('big');
  const rr=W('connect','rarely'),lx=W('connect','open')-.8;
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
  const K=(w,n)=>W('connect',w,n), w0=S('where'), fi=K('film'), pg=K('plugin'), lh=K('lighthouse');
  scene('settings',c0-.35,fi+.3,s=>{
    const p=add('abs paper card','','left:460px;top:120px;width:1000px;height:800px',s);add('abs big','Settings','left:60px;top:54px;font-size:84px',p);add('abs lab','Connect a service','left:64px;top:158px',p);
    const rw=['Calendar','Email','Higgsfield','Maps'].map((n,i)=>{const e=add('abs','',`left:60px;top:${250+i*128}px;width:880px;height:108px;border-radius:24px;background:#17191c0a`,p);add('abs',n,'left:36px;top:26px;font-size:48px;font-weight:500',e);const g=add('abs','','right:32px;top:26px;width:104px;height:56px;border-radius:28px;background:#17191c26',e),k=add('abs','','left:6px;top:6px;width:44px;height:44px;border-radius:50%;background:#fff;box-shadow:0 2px 6px #0004',g);return{e,g,k}});
    const pk=K('pick'),sg=K('sign'),dn=K('done'),rX=460+60,rY=120+250+2*128+54;
    const si=add('abs mid','Sign in',`left:${rX+520}px;top:${rY-37}px;width:190px;height:74px;border-radius:37px;background:${INK};color:#fff;font-size:38px;font-weight:540`,s);
    go(K('open')-.3,.5,1392,212,24,100);go(pk-.25,.45,rX+320,rY,24,40);ev(pk+.15,'tick');go(sg-.2,.4,rX+702,rY+34,22,20);ev(sg+.2,'tick');go(dn-.2,.35,rX+880-32-52+24,rY,24,20);ev(dn+.12,'done');
    return t=>{const o=P(t,fi-.45,.35,io),i=P(t,K('open')-.35,.55);put(p,cl((t-K('open')+.35)/.2)*(1-o),0,70*(1-i)-20*o,mix(.95,1,i));rw.forEach((r,j)=>{const on=j==2?P(t,dn+.1,.25,io):0;r.e.style.background=j==2&&t>pk+.1?'#e9bd5955':'#17191c0a';r.g.style.background=on>.5?'#2f9e6b':'#17191c26';r.k.style.transform=`translateX(${48*on}px)`});pop(si,t,pk+.25,dn-.05)}});
  scene('onesentence',fi-.35,pg+.2,s=>{
    const b=add('abs bub paper','Make me a lighthouse made of bread','left:0;top:90px;transform-origin:50% 100%',s);b.style.left=(1920-wide(b))/2+20+'px';const l=(1920-wide(b))/2-24;
    const f=add('abs','<img src="frames/noise/0069.jpg" style="width:100%;height:100%;display:block">','left:480px;top:300px;width:960px;height:540px;border-radius:26px;overflow:hidden;box-shadow:0 40px 90px #0007',s);
    const la=add('abs big','This film’s agent','left:190px;top:466px;font-size:96px;color:#fff',s),lb=add('abs big','Higgsfield','left:0;top:466px;font-size:96px;color:#fff',s),xb=1730-wide(lb),xa=190+wide(la)+60,hg=K('higgsfield');lb.style.left=xb+'px';const wl=add('abs','',`left:${xa}px;top:522px;width:${xb-60-xa}px;height:8px;border-radius:4px;background:#ffffff38;transform-origin:0 50%`,s);
    go(fi-.35,.5,xa,526,30,80);[0,1,2].forEach(i=>go(hg-.45+i*.62,.55,i%2?xa:xb-60,526,30,0));ev(hg,'pop');
    go(lh-.55,.5,l,160,26,60);ev(lh-.3,'pop');ev(K('sentence')-.3,'done');
    return t=>{const o=pg-.5;show(la,t,fi-.1,lh-.5);show(lb,t,hg-.15,lh-.5);wl.style.transform=`scaleX(${P(t,K('connected')-.2,.8,io)})`;wl.style.opacity=1-P(t,lh-.5,.3);pop(b,t,lh-.35,o);pop(f,t,K('one',1)-.15,o,{s:.8})}});
  scene('plugin',pg-.4,w0+.6,s=>{
    const bx=K('box'),rc=K('recipes');const back=add('abs','','left:610px;top:560px;width:700px;height:120px;border-radius:16px;background:#cfccc4',s);
    const it=[['Calendar','paper',700,pg+.45],['Email','paper',960,pg+.7],['SKILL.md','paper',820,rc-.15]].map(([n,c,x,a],i)=>{const e=add('abs mid '+c,n,`left:${x-150}px;top:430px;width:320px;height:200px;border-radius:20px;font-size:54px;font-weight:560;${i==2?'font-family:Mono;letter-spacing:-.04em;color:#e4311f;font-size:46px':''}`,s);ev(a+.25,'pop');return[e,a]});
    const fr=add('abs paper mid','<div class="abs big" style="left:0;width:700px;top:88px;font-size:130px">Plugin</div>','left:610px;top:610px;width:700px;height:310px;border-radius:18px;background:linear-gradient(160deg,#fff,#ece8e0)',s);go(pg-.3,.5,1236,660,26,140);
    return t=>{const o=P(t,w0-.75,.3,io),i=P(t,pg-.35,.55);[back,fr].forEach(e=>put(e,cl((t-pg+.35)/.2)*(1-o),0,80*(1-i)));it.forEach(([e,a],j)=>{const k=P(t,a,.5,x=>x*x*(3-2*x));put(e,cl((t-a)/.15)*(1-o),0,-420*(1-k)+[0,20,-30][j],1,[-5,4,2][j]*(2-k))})}});

  /* ── where it runs ────────────────────── */
  const Q=(w,n)=>W('where',w,n), g0=S('git'), cs=Q('close'), sl=Q('sleep');
  enter('sun','laptop',w0-.42,[757,738,58],[1333,173,56],g0-.4,{map:t=>(t-cs+.5)*30,arc:60,zoom:0}); label(w0,'Where it runs',INK,1.7);
  scene('where',w0,g0+.3,s=>{
    const a=add('abs big','Your computer','left:380px;top:950px;font-size:76px;z-index:1',s),b=add('abs big','The cloud','left:1180px;top:610px;font-size:76px;z-index:1',s),n=add('abs','','inset:0;background:linear-gradient(#0b1430,#141a33);mix-blend-mode:multiply;opacity:0',s),gl=add('abs','','left:933px;top:-227px;width:800px;height:800px;background:radial-gradient(circle,#ff7a4ab0 0,#ff7a4a50 22%,#ff7a4a00 62%);mix-blend-mode:screen;opacity:0',s),ck=add('abs','03:12','left:150px;top:130px;font:560 120px Mono;letter-spacing:-.06em;color:#fff;opacity:0',s),dn=add('abs',`${tick('#8fe0b0',56)}<span style="margin-left:20px">Still working</span>`,'left:1180px;top:720px;display:flex;align-items:center;font-size:52px;font-weight:480;color:#fff',s);ev(cs+1.25,'pop');ev(sl+.1,'whoosh2');
    return t=>{const k=P(t,sl-.35,.7,io)-P(t,g0-.6,.4,io);n.style.opacity=.82*k;gl.style.opacity=k*(.85+.15*Math.sin(t*3));show(ck,t,sl-.1,g0-.6);show(dn,t,sl+.15,g0-.6);show(a,t,Q('own')-.1,g0-.5);show(b,t,Q('cloud')-.15,g0-.5);b.style.color=k>.5?'#fff':INK;a.style.color=k>.5?'#ffffff90':INK}});
  /* ── a way back ───────────────────────── */
  const G=(w,n)=>W('git',w,n), t0=S('team'), sv=G('save'), th=G('thursday'), we=G('wednesday'), gh=G('github');
  scene('git',g0-.3,t0+.6,s=>{
    const [,wb]=word(s,'A way back',{size:230,y:400,t:G('want'),b:G('git')-.3,arc:80});const wd=add('abs big','Git','left:180px;top:120px;font-size:210px',s),w2=add('abs big','GitHub','left:180px;top:120px;font-size:210px',s),X=[340,750,1160,1570],Y=700,D=['Mon','Tue','Wed','Thu'],nt=['First menu','New photos','Prices fixed','“Small tweak”'];
    const ln=add('abs','',`left:${X[0]}px;top:${Y-5}px;width:${X[3]-X[0]}px;height:10px;border-radius:5px;background:#17191c;transform-origin:0 50%`,s);
    const at=[sv-.1,sv+.45,sv+1.0,th-.1],nd=X.map((x,i)=>{const e=add('abs','',`left:${x-30}px;top:${Y-30}px;width:60px;height:60px;border-radius:50%;background:#fff;border:10px solid ${INK}`,s),c=add('abs paper',`<div class="abs big" style="left:28px;top:26px;font-size:40px;color:#17191c80">${D[i]}</div><div class=abs style="left:28px;top:88px;font-size:44px;font-weight:540;white-space:nowrap">${nt[i]}</div>`,`left:${x-160}px;top:${Y-270}px;width:320px;height:180px;border-radius:22px`,s);ev(at[i],i<3?'tick':'wrong');go(at[i]-.25,.32,x,Y,34,i?50:120);return{e,c,a:at[i]}});
    const xx=add('abs',cross(RED,76),`left:${X[3]+100}px;top:${Y-306}px`,s);go(we-.3,.55,X[2],Y,34,160);ev(we+.22,'done');
    // the same line, now shared
    const who=['You','Your colleagues','Your agents'].map((n,i)=>{const w=[G('you',2),G('colleagues'),G('agents')][i],e=add('abs mid paper',n,`left:${[340,770,1250][i]}px;top:880px;height:104px;padding:0 46px;border-radius:52px;font-size:48px;font-weight:520;white-space:nowrap`,s);const c=[340,770,1250][i]+wide(e)/2;ev(w,'pop');return{e,w,c}});
    const wr=add('abs','<svg width=1920 height=1080>'+who.map((q,i)=>`<path d="M${q.c} 884 C ${q.c} 800, ${X[Math.min(i,2)]} 820, ${X[Math.min(i,2)]} ${Y+34}" fill=none stroke="#17191c" stroke-opacity=.55 stroke-width=6 pathLength=1 stroke-dasharray="1 1"/>`).join('')+'</svg>','left:0;top:0',s),wp=[...wr.querySelectorAll('path')];
    return t=>{wb(t);const o=P(t,t0-.6,.35,io);show(wd,t,G('git')-.12,gh-.3);show(w2,t,gh-.15,t0-.6);const p=t<at[1]-.3?0:t<at[2]-.3?P(t,at[1]-.25,.32,io)/3:t<at[3]-.3?(1+P(t,at[2]-.25,.32,io))/3:(2+P(t,at[3]-.25,.32,io))/3,bk=P(t,we-.2,.5,io);ln.style.transform=`scaleX(${mix(p,2/3,t>we-.2?bk:0)})`;ln.style.opacity=1-o;
      nd.forEach((n,i)=>{const g=i==3?bk:0;pop(n.e,t,n.a-.1);n.e.style.opacity*=(1-o)*(1-g);const k=P(t,n.a-.05,.5,back);put(n.c,cl((t-n.a+.05)/.15)*(1-o)*(1-g*.85),0,30*(1-k)+60*g,mix(.8,1,k),i==3?mix(0,7,P(t,th+.25,.4,back)):0)});pop(xx,t,th+.3,we-.1);
      who.forEach((q,i)=>{pop(q.e,t,q.w-.12,t0-.6);const u=P(t,q.w,.4,io);wp[i].style.strokeDashoffset=1-u;wp[i].style.opacity=u?1-o:0})}});
});
