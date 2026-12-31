chapters.push(()=>{
  /* ── who makes what ───────────────────── */
  const M=(w,n)=>W('makers',w,n), m0=S('makers'), i0=m0-.42, a0=S('openai');
  label(m0+.2,'Who makes what');
  enter('white','makers',i0,[712,879,59],[711,878,59],M('three')-.35,{filter:'brightness(1.06)'});
  // three names for everything
  const chip=(s,l,v,x,y,w,h,cls='paper',z=84)=>{const e=add('abs card '+cls,'',`left:${x}px;top:${y}px;width:${w}px;height:${h}px`,s);add('abs lab',l,'left:44px;top:34px',e);const n=add('abs big',v,`left:42px;top:${h/2-18}px;font-size:${z}px`,e);e._n=n;return e};
  scene('layers',M('three')-.4,a0+.3,s=>{
    const h=add('abs big','Three names','left:200px;top:120px;font-size:120px',s);
    const rows=[['Company','who makes it',M('company')],['Model','the brain',M('model')],['App','where you type',M('app')]].map(([a,b,at],i)=>{
      const e=add('abs paper card','',`left:200px;top:${310+i*220}px;width:1520px;height:190px`,s);add('abs big',a,'left:150px;top:46px;font-size:96px',e);add('abs',b,'right:60px;top:66px;font-size:52px;font-weight:420;color:#17191c99',e);ev(at-.05,'pop');go(at-.3,.42,284,310+i*220+96,28,i?0:150);return[e,at]});
    return t=>{show(h,t,M('three')-.1,a0-.4);rows.forEach(([e,at],i)=>show(e,t,at-.15,a0-.4+i*.05,{dy:70}))}});

  // one company: its name, then its products as cards
  const maker=(id,name,next,cards,extra)=>{const q=S(id);scene(id,q-.3,next+.4,s=>{
    const tn=W(id,norm(name)),big=add('abs big',name+'<b class=e></b>','left:150px;top:120px;font-size:230px',s),[x,y]=endOf(big,38);go(tn-.3,.55,x,y-22,22,170);ev(tn+.2,'pop');
    const L=[150,700,1250], es=cards.map(([l,v,at,cls,wd,k,z],i)=>{const X=L[k??i],e=chip(s,l,v,X,470,wd||520,300,cls,z||96);ev(at,'pop');go(at-.3,.44,X+(wd||520)-52,470+56,20,90);return{e,at,X}});
    const sv=add('abs','<svg width=1920 height=1080>'+es.map(c=>`<path d="M${240} 372 C ${240} 430, ${c.X+90} 400, ${c.X+90} 470" fill=none stroke="#17191c" stroke-opacity=.35 stroke-width=5 pathLength=1 stroke-dasharray="1 1"/>`).join('')+'</svg>','left:0;top:0',s),ps=[...sv.querySelectorAll('path')];es[0].e.before(sv);
    const ex=extra&&extra(s,es);
    return t=>{const o=P(t,next-.42,.35,io);show(big,t,tn-.15,next-.42);es.forEach((c,i)=>{c.y=0;c.r=0;pop(c.e,t,c.at-.12,next-.42);ps[i].style.strokeDashoffset=1-P(t,c.at-.3,.35,io);ps[i].style.opacity=t>c.at-.3?1-o:0});ex&&ex(t,o)}})};
  const O=(w,n)=>W('openai',w,n), n1=S('anthropic'), n2=S('google'), n3=S('others');
  maker('openai','OpenAI',n1,[['Model','GPT',O('gpt')],['App','ChatGPT',O('chatgpt')],['Coding agent','Codex',O('codex'),'tl']]);
  const C=(w,n)=>W('anthropic',w,n);
  maker('anthropic','Anthropic',n2,[['App','Claude',C('claude',2)],['Model','Claude',C('claude',3)],['Coding agent','Claude Code',C('claude',4),'tl',520,2,78]],(s,es)=>{
    const z=[['Haiku',52,C('haiku')],['Sonnet',70,C('sonnet')],['Opus',92,C('opus')]];let x=704;
    const q=z.map(([n,f,at])=>{const e=add('abs paper',n,`left:${x}px;top:${812+(92-f)*1.1}px;font-size:${f}px;font-weight:540;letter-spacing:-.02em;padding:${f*.22}px ${f*.42}px;border-radius:${f*.5}px;line-height:1.1`,s);x+=wide(e)+22;ev(at,'tick');return[e,at]});
    const th=C('theme');return t=>{q.forEach(([e,at])=>pop(e,t,at-.1,n2-.42));es.forEach((c,i)=>{const k=cl((t-th+.35-i*.13)/.4);if(k>0&&k<1)c.e._n.style.transform=`translateY(${-26*Math.sin(k*Math.PI)}px)`;else c.e._n.style.transform='none'})}});
  const G=(w,n)=>W('google',w,n);
  maker('google','Google',n3,[['Model','Gemini',G('gemini')],['Coding agent','Antigravity',G('antigravity'),'tl',520,2,84]],(s,es)=>{
    const g=es[0].e,ap=add('abs lab','App <span style="opacity:.6">and</span> model','left:44px;top:34px;opacity:0',g),l0=g.firstChild,tj=G('jules'),td=G('shut'),ta=G('antigravity');
    const j=add('abs paper card','','left:700px;top:810px;width:360px;height:150px;transform-origin:20% 100%',s);add('abs big','Jules','left:40px;top:42px;font-size:72px',j);
    const st=add('abs mid','closed 31 Dec 2026',`left:1080px;top:842px;height:86px;padding:0 34px;border:6px solid ${RED};color:${RED};border-radius:18px;font-size:44px;font-weight:600;white-space:nowrap`,s);go(tj-.25,.4,1000,810+75,20,60);ev(tj,'pop');ev(td+.35,'wrong');go(td+.05,.35,1130,790,20,40);
    return t=>{const w=P(t,G('app')-.1,.5,io);g.style.width=520+550*w*(t<n3?1:1)+'px';l0.style.opacity=.62*(1-w);ap.style.opacity=.62*w;
      const up=P(t,ta+.45,2.6,io),fl=Math.sin((t-ta)*1.6)*9*up;const o=P(t,n3-.42,.35,io);if(up>0)put(es[1].e,1-o,0,-150*up+fl-16*o,1,3.5*up);
      const f=P(t,td-.05,.6,x=>x*x);pop(j,t,tj-.12,n3-.42,{r:-7*0});if(t>td-.05)put(j,(1-.55*f)*(1-o),0,24*f,1,9*f);pop(st,t,td+.3,n3-.42,{s:1.5,r:-5})}});

  /* ── the others ───────────────────────── */
  const Q=(w,n)=>W('others',w,n), tu=S('tuesday'), k0=S('kinds'), al=Q('but');
  const lv=Q('elon')-.25;
  scene('share',n3-.3,lv+.6,s=>{const no=Q('alone');go(no-.45,.5,1662,560,24,150);ev(no,'tick');const ot=add('abs big','Everyone else','left:0;top:330px;font-size:64px',s);ot.style.left=1720-wide(ot)+'px';
    const h=add('abs big','Where people go','left:200px;top:210px;font-size:110px',s), d=[['ChatGPT',55.6,INK,'#fff'],['Gemini',23.6,TEAL,'#fff'],['Claude',13.2,SUN,INK],['',7.6,'#cfccc6',INK]];let x=0;
    const bar=add('abs','',`left:200px;top:450px;width:1520px;height:220px;border-radius:30px;overflow:hidden`,s);
    const b=d.map(([n,v,c,k],i)=>{const e=add('abs',`<div class="abs big" style="left:${i==2?26:36}px;top:48px;font-size:${i==2?46:56}px;color:${k}">${n}</div><div class=abs style="left:${i==2?28:38}px;top:122px;font-size:42px;color:${k};opacity:.75">${n?Math.round(v)+'%':''}</div>`,`left:${x*15.2}px;top:0;width:${v*15.2+1}px;height:220px;background:${c}`,bar);x+=v;return e});
    const f=add('abs','Share of visits to AI chat websites, November 2026. Source: Similarweb','left:204px;top:712px;font-size:36px;color:#17191c99',s);go(n3-.2,.6,200,560,24,100);go(n3+.42,1.0,200+92.4*15.2,560,24,0);
    return t=>{show(h,t,n3-.05,lv);show(ot,t,no-.1,lv);const p=P(t,n3+.4,1.05,io),o=P(t,lv,.35,io);bar.style.clipPath=`inset(0 ${100-100*p}% 0 0 round 30px)`;put(bar,1-o,0,-20*o);show(f,t,n3+.9,lv)}});
  const co=[['Grok','SpaceX',Q('grok')],['Meta AI','Meta',Q('meta',2)],['Copilot','Microsoft',Q('copilot')],['Mistral','France',Q('mistral')],['DeepSeek','China',Q('deepseek')],['Qwen','Alibaba, China',Q('qwen')]];
  scene('others',al,W('tuesday','they')+.3,s=>{
    const e=co.map(([n,m,a],i)=>{const x=170+(i%3)*545,y=230+Math.floor(i/3)*330,q=add('abs paper card','',`left:${x}px;top:${y}px;width:490px;height:280px`,s);add('abs big',n,`left:44px;top:${n.length>7?74:66}px;font-size:${n.length>7?86:100}px`,q);add('abs lab',m,'left:48px;top:186px',q);ev(a-.05,'pop');go(a-.3,.4,x+490-48,y+52,19,i%3?60:120);return[q,a]});
    const ti=W('tuesday','pencil');go(ti-.35,.45,1010,560,22,120);
    return t=>{const pn=P(t,ti-.2,.5,io);e.forEach(([q,a],i)=>{pop(q,t,a-.12,W('tuesday','they')-.15);q.style.filter=pn?`grayscale(${pn})`:'none';q.firstChild.style.color=`rgba(23,25,28,${1-.55*pn})`;q.style.background=pn>.5?'#f7f5f1':''})}});
  /* ── names go out of date ─────────────── */
  const V=(w,n)=>W('tuesday',w,n), th=V('they'), wr=V('wrong'), jt=V('tuesday');
  scene('renames',th-.3,k0+.3,s=>{
    const L=[['Le Chat','Vibe'],['Cursor','Grok Build'],['Sora','closed'],['Jules','closed'],['xAI','SpaceXAI'],['SpaceXAI','SpaceXSI']],step=.66,cap=add('abs lab','All of this happened in 2026','left:304px;top:922px',s);
    const r=L.map(([a,b],i)=>{const y=96+i*134,t0=th+.1+i*step,o=add('abs big',a,`left:300px;top:${y}px;font-size:104px`,s),w=wide(o),l=add('abs','',`left:286px;top:${y+60}px;width:${w+28}px;height:11px;border-radius:6px;background:${RED};transform-origin:0 50%`,s),n=add('abs big',b,`left:${980}px;top:${y}px;font-size:104px;color:${b=='closed'?'#17191c66':INK}`,s);
      go(t0+.16,.12,286,y+65,18,0);go(t0+.28,.22,300+w+14,y+65,18,0,lin);ev(t0+.3,b=='closed'?'wrong':'tick');return{t0,o,l,n}});
    const [,w]=word(s,'Tuesday',{size:330,y:360,t:jt,arc:210});
    return t=>{const x=V('mistake')+.25;r.forEach(({t0,o,l,n})=>{show(o,t,t0-.1,x);o.style.opacity*=1-.5*P(t,t0+.3,.3);const p=P(t,t0+.28,.22,lin);l.style.transform=`scaleX(${p})`;l.style.opacity=p?1-P(t,x,.35,io):0;show(n,t,t0+.42,x,{dx:-40,dy:0})});show(cap,t,th+.9,x);w(t)}});
});
