// lay a w x h element onto four points (clockwise from top left), as if painted on a tilted surface
const quad=(e,w,h,[[x0,y0],[x1,y1],[x2,y2],[x3,y3]])=>{const a=x1-x2,b=x3-x2,c=x0-x1+x2-x3,d=y1-y2,f=y3-y2,g=y0-y1+y2-y3,n=a*f-b*d,G=(c*f-b*g)/n,H=(a*g-c*d)/n;e.style.transformOrigin='0 0';e.style.transform=`matrix3d(${[(x1-x0+G*x1)/w,(y1-y0+G*y1)/w,0,G/w,(x3-x0+H*x3)/h,(y3-y0+H*y3)/h,0,H/h,0,0,1,0,x0,y0,0,1].join(',')})`};
const CROWN=`<svg width=210 height=150 viewBox="0 0 210 150"><path d="M22 132L8 40l52 40L105 14l45 66 52-40-14 92Z" fill="${SUN}"/><path d="M22 132h166" stroke="#c9952b" stroke-width=14 stroke-linecap=round /><circle cx=8 cy=36 r=9 fill="${SUN}"/><circle cx=105 cy=12 r=10 fill="${SUN}"/><circle cx=202 cy=36 r=9 fill="${SUN}"/></svg>`;
chapters.push(()=>{
  const M=(w,n)=>W('makers',w,n), m0=S('makers'), fc=S('focus'), w0=S('ways'), z0=w0, f0=S('nora');
  /* ── who makes them: three towers ─────── */
  label(m0+.2,'Who makes what, December 2026');
  enter('white','towers',m0-.42,[760,873,40],[760,872,40],fc-.72,{filter:'brightness(1.06)',zoom:0,map:track([[M('right')-.3,0],[M('way')+.05,54],[M('google')-.1,62],[M('anthropic'),114]])});
  scene('names',M('way'),fc-.2,s=>{const o=fc-.62;
    const q=[['Google','Gemini',650,232,M('google'),M('gemini')],['OpenAI','ChatGPT',944,186,M('openai'),M('chatgpt')],['Anthropic','Claude',1240,160,M('anthropic'),M('claude')]].map(([c,n,x,y,a,b])=>{const e=add('abs big',c,`left:0;top:${y-70}px;font-size:62px`,s),k=add('abs mid',n,`left:${x-132}px;top:${y+190}px;width:264px;height:96px;border-radius:48px;background:${INK};color:#fff;font-size:54px;font-weight:560;letter-spacing:-.02em;box-shadow:0 18px 40px #0004`,s);e.style.left=x-wide(e)/2+'px';ev(a,'tick');ev(b,'pop');return[e,k,a,b]});
    const r=add('abs','<div style="font-size:40px;font-weight:440;opacity:.62;margin-bottom:14px">And everybody else</div>'+['Grok','Copilot','Meta AI','Mistral','DeepSeek','Qwen'].map(n=>`<div style="font-size:46px;font-weight:500;line-height:60px">${n}</div>`).join(''),'left:1520px;top:236px;white-space:nowrap',s),rr=[...r.children];
    return t=>{q.forEach(([e,k,a,b])=>{show(e,t,a-.12,o);pop(k,t,b-.12,o)});r.style.opacity=.8*(1-P(t,o,.3,io));rr.forEach((e,i)=>{const k=P(t,M('google')+.5+i*.16,.4);e.style.opacity=k*(i?1:.7);e.style.transform=`translateX(${24*(1-k)}px)`})}});
  /* ── the two we stick to ──────────────── */
  open('ink',fc-.35,960,540,46);
  scene('focus',fc-.3,z0+.3,s=>{
    const Z=(w,n)=>W('focus',w,n),cg=Z('chatgpt'),cd=Z('claude'),bs=Z('best'),wk=Z('week'),so=Z('sorry'),o=z0-.45,tw=Z('two')+.1,mv=tw+.12;
    // three of them; one steps down, two step forward
    const g0=add('abs paper card mid','Gemini','left:630px;top:310px;width:660px;height:300px;font-size:140px;font-weight:600;letter-spacing:-.03em',s);[0,1,2].forEach(i=>ev(fc-.02+i*.12,'tick'));ev(tw,'whoosh2');go(fc-.05,.45,960,250,34,60);
    const c=[['ChatGPT',240,cg],['Claude',1020,cd]].map(([n,x,a],i)=>{ev(a-.05,'pop');go(a-.35,.48,x+628,328,30,i?90:150);
      const e=add('abs paper card mid',n,`left:${x}px;top:310px;width:660px;height:300px;font-size:140px;font-weight:600;letter-spacing:-.03em`,s),k=add('abs',CROWN,`left:${x+225}px;top:176px;transform-origin:50% 100%`,s);ev(bs-.05+i*.14,'done');
      const g=add('abs mid','this week',`left:${x+390}px;top:566px;width:300px;height:92px;border-radius:46px;background:${SUN};color:${INK};font-size:54px;font-weight:580;transform-origin:0 0`,s);ev(wk-.05+i*.14,'pop');return{e,k,g,a,i,x0:[960,1520][i]-x-330}});
    // someone was listening
    const g=add('abs paper card','<div class="abs big" style="left:0;width:620px;text-align:center;top:44px;font-size:128px">Gemini</div>','left:650px;top:800px;width:620px;height:360px',s),bb=add('abs bub paper','I can hear you.','left:1330px;top:760px;height:116px;line-height:112px;border-radius:58px;padding:0 48px;font-size:56px;transform-origin:0 100%',s);
    ev(so-.1,'whoosh2');ev(so+.55,'pop');go(so-.05,.6,740,768,34,220);
    return t=>{{const q=P(t,tw,.5,x=>x*x),a=fc-.07,k=P(t,a,.5,back);put(g0,cl((t-a)/.15)*(q<1?1:0),-560,900*q,.78*mix(.7,1,k),-7*q)}
      c.forEach(({e,k,g:tg,a,i,x0})=>{{const b=fc+.05+i*.12,q=P(t,b,.5,back),m=P(t,mv,.6,io),z=P(t,o,.32,io),h=Math.sin(Math.PI*cl((t-a+.06)/.34));put(e,cl((t-b)/.15)*(1-z),x0*(1-m),-16*z,mix(.78*mix(.7,1,q),1,m)*(1+.05*h))}const b=bs-.12+i*.14,q=P(t,b,.45,x=>x*x*(3-2*x));put(k,cl((t-b)/.1)*(1-P(t,o,.32,io)),0,-260*(1-q),1,(i?5:-5)*q);pop(tg,t,wk-.12+i*.14,o,{r:-5})});
      const u=P(t,so-.25,.6,back);put(g,(t>so-.3?1:0)*(1-P(t,o,.32,io)),0,330*(1-u),1,-3*u);pop(bb,t,so+.45,o)}});
  open('white',z0-.35,740,768,34);
  /* ── a chat and an agent ──────────────── */
  const V=(w,n)=>W('ways',w,n);
  scene('ways',w0-.25,V('whats')+.2,s=>{const o=V('so')-.1,ca=V('chat'),ag=V('agent');
    const C=[['Chat','to talk to','paper',150,ca,V('talk')],['Agent','goes off and does the work','tl',990,ag,V('goes')]].map(([n,d,k,x,a,b],i)=>{const e=add('abs card '+k,`<div class="abs big" style="left:60px;top:48px;font-size:118px">${n}</div>`,`left:${x}px;top:240px;width:780px;height:600px`,s),q=add('abs',d,'left:64px;top:184px;font-size:50px;font-weight:440;white-space:nowrap',e);ev(a,'pop');return{e,q,a,b}});
    const pill=(n,w,css)=>add('abs mid',n,`left:0;top:0;width:${w}px;height:124px;border-radius:62px;font-size:66px;font-weight:580;letter-spacing:-.025em;${css}`,s),dk=`background:${INK};color:#fff;box-shadow:0 18px 40px #0004`,wh=`background:#fff;color:${INK};box-shadow:0 18px 40px #0003`;
    // the two names start alone, then move into the chat; their agents follow
    const A=[['ChatGPT',V('chatgpt'),320],['Claude',V('claude'),1020]].map(([n,a,x],i)=>{ev(a,'pop');return{e:pill(n,660,dk),a,x,y:478,X:210,Y:532+i*148}}),G=[['Codex',V('codex')],['Claude Code',V('claude',2)]].map(([n,a],i)=>{ev(a,'pop');return{e:pill(n,660,wh),a,X:1050,Y:532+i*148}});
    go(w0-.1,.4,960,420,34,90);go(A[0].a-.3,.4,320+630,484,28,90);go(A[1].a-.3,.45,1020+630,484,28,120);go(ca-.3,.45,150+740,262,28,110);go(ag-.35,.5,990+740,262,28,130);G.forEach((g,i)=>go(g.a-.28,.34,1050+632,g.Y+12,22,40));go(V('goes')-.1,.45,990+740,262,28,70);
    return t=>{const m=P(t,ca-.45,.6,io);C.forEach(c=>{pop(c.e,t,c.a-.25,o);show(c.q,t,c.b-.15);c.q.style.opacity*=.72});
      A.forEach((p,i)=>{const k=P(t,p.a-.12,.5,back),z=P(t,o,.32,io);put(p.e,cl((t-p.a+.12)/.15)*(1-z),mix(p.x,p.X,m),mix(p.y,p.Y,m)-16*z,mix(.7,1,k))});
      G.forEach(p=>{const k=P(t,p.a-.12,.5,back),z=P(t,o,.32,io);put(p.e,cl((t-p.a+.12)/.15)*(1-z),p.X,p.Y-16*z,mix(.7,1,k))})}});
  // agent = chat + a folder + a loop
  const LOOP='<svg width=250 height=250 viewBox="0 0 250 250"><path d="M214 92A96 96 0 1 0 221 125" fill=none stroke="#17191c" stroke-width=24 stroke-linecap=round pathLength=1 stroke-dasharray="1 1"/><path d="M226 40v62h-62" fill=none stroke="#17191c" stroke-width=24 stroke-linecap=round stroke-linejoin=round /></svg>';
  scene('sum2',V('so')-.1,f0+.3,s=>{const df=V('difference')-.35,fo=V('folder'),lp=V('loop'),y=540;
    const mk=(n,c,x,w,a)=>{const e=add('abs mid '+c,n,`left:${x-w/2}px;top:${y-80}px;width:${w}px;height:160px;border-radius:80px;font-size:84px;font-weight:580;letter-spacing:-.025em`,s);ev(a+.05,'pop');return[e,a]},sg=(n,x,a)=>[add('abs big',n,`left:${x-60}px;width:120px;text-align:center;top:${y-64}px;font-size:120px;opacity:.5`,s),a];
    const E=[mk('Agent','tl',300,360,df),sg('=',560,df+.2),mk('Chat','paper',790,320,df+.25),sg('+',1030,df+.55),sg('+',1430,lp-.35)],fd=add('abs',FOLDER,`left:${1230-130}px;top:${y-108}px;width:260px;height:204px;filter:drop-shadow(0 18px 24px #0003)`,s),le=add('abs',LOOP,`left:${1640-125}px;top:${y-125}px`,s),lr=le.querySelector('path'),la=le.querySelectorAll('path')[1],l1=add('abs lab','a folder','left:0;top:700px;font-size:50px',s),l2=add('abs lab','a loop','left:0;top:700px;font-size:50px',s);l1.style.left=1230-wide(l1)/2+'px';l2.style.left=1640-wide(l2)/2+'px';ev(fo,'pop');ev(lp,'whoosh2');
    // the question hangs in the air for a moment
    const qm=add('abs big','?',`left:1130px;width:200px;text-align:center;top:${y-96}px;font-size:170px`,s);ev(df+.8,'pop');go(df+.55,.4,1230,y-132,28,90);
    go(df-.3,.45,300+160,y-88,28,120);go(fo-.4,.5,1230+96,y-96,30,150);path(lp-.35,.95,k=>{const q=io(k),a=-1.9+q*6.6,r=96,e=cl(k*3);return{x:mix(1326,1640+Math.cos(a)*r,e),y:mix(y-96,y+Math.sin(a)*r,e)-(1-e)*60*Math.sin(Math.PI*e),r:26}});
    return t=>{const o=f0-.72;pop(qm,t,df+.72,fo-.42);E.forEach(([e,a],i)=>i%2?(show(e,t,a,o),e.style.opacity*=.5):i==4?(show(e,t,a,o),e.style.opacity*=.5):pop(e,t,a,o));pop(fd,t,fo-.15,o);le.style.opacity=(t>lp-.2?1:0)*(1-P(t,o,.3,io));lr.style.strokeDashoffset=1-P(t,lp-.1,.6,io);la.style.opacity=P(t,lp+.35,.2);[[l1,fo],[l2,lp]].forEach(([e,a])=>{show(e,t,a+.05,o,{dy:14});e.style.opacity*=.7})}});
});
