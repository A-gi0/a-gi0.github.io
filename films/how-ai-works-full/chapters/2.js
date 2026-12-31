chapters.push(()=>{
  /* ── who makes what: one table, always in the same order ── */
  const M=(w,n)=>W('makers',w,n), O=(w,n)=>W('openai',w,n), C=(w,n)=>W('anthropic',w,n), G=(w,n)=>W('google',w,n), Z=(w,n)=>W('sizes',w,n);
  const m0=S('makers'), z0=S('sizes'), n3=S('others'), t0=M('same')-.35;
  label(m0+.2,'Who makes what');
  enter('white','makers',m0-.42,[712,879,59],[711,878,59],t0,{filter:'brightness(1.06)'});
  scene('table',t0-.05,z0+.3,s=>{
    const starts=[S('openai'),S('anthropic'),S('google'),z0], top=add('abs big','Company<b class=e></b>','left:146px;top:130px;font-size:210px',s), sub=add('abs lab','who makes it','left:156px;top:352px;font-size:48px',s);
    const tb=table(s,470),say=['company','app','model','coding','pictures'].map(w=>M(w));
    const desc=['what you open','the brain','builds things','a separate AI'].map((x,i)=>add('abs',x,`left:${tb[i].x+38}px;top:624px;font-size:46px;font-weight:440;color:${i>1?'#fffc':'#17191cb0'};white-space:nowrap`,s));
    const [cx,cy]=endOf(top,36),lead=(at,i)=>{go(at-.32,.44,tb[i].x+TW-46,522,20,i?60:150);ev(at,'pop')};
    go(say[0]-.35,.55,cx,cy-21,21,170);ev(say[0]+.15,'pop');[0,1,2,3].forEach(i=>lead(say[i+1],i));
    const co=[['OpenAI',O('openai'),[['ChatGPT',O('chatgpt')],['GPT',O('gpt')],['Codex',O('codex')],['ChatGPT<br>Images',O('chatgpt',2)]]],
      ['Anthropic',C('anthropic'),[['Claude',C('claude')],['Claude',C('claude',2)],['Claude<br>Code',C('claude',3)],null]],
      ['Google',G('google'),[['Gemini',G('gemini')],['Gemini',G('gemini',2)],['Antigravity',G('antigravity')],['Nano<br>Banana',G('nano')]]]].map(([n,a,v],k)=>{
      const e=add('abs big',n+'<b class=e></b>','left:146px;top:130px;font-size:210px',s),[x,y]=endOf(e,36);go(a-.32,.5,x,y-21,21,k?60:120);ev(a+.12,'pop');
      const c=v.map((q,i)=>{if(!q)return;lead(q[1],i);return[fit(add('abs big',q[0],`left:${tb[i].x+36}px;top:596px;font-size:80px;color:${i>1?'#fff':INK}`,s),TW-72),q[1]-.12]});return{e,a:a-.12,b:starts[k+1]-.3,c}});
    // the empty slot
    const no=C('none'),re=C('remember'),bk=G('google')-.3,ds=add('abs','<svg width=400 height=330><rect x=4 y=4 width=392 height=322 rx=28 fill=none stroke="#17191c" stroke-opacity=.5 stroke-width=6 stroke-dasharray="20 16"/></svg>',`left:${tb[3].x}px;top:470px`,s),rc=ds.querySelector('rect'),nn=add('abs lab','none of its own',`left:${tb[3].x+38}px;top:624px;font-size:46px`,s);
    lead(C('pictures'),3);ev(no,'wrong');go(re-.3,.5,tb[3].x+TW/2,720,26,80);ev(re,'tick');
    // the banana
    const ban=add('abs',BANANA,`left:${tb[3].x+226}px;top:748px;transform-origin:50% 50%`,s),sr=G('serious');
    return t=>{const o=P(t,z0-.4,.35,io);show(top,t,say[0]-.12,starts[0]-.3);show(sub,t,say[0]+.25,starts[0]-.3);sub.style.opacity*=.62;
      tb.forEach((c,i)=>{pop(c.e,t,say[i+1]-.15,z0-.4);if(i==3){const g=P(t,no-.1,.35,io)-P(t,bk,.4,io);c.e.style.opacity*=1-g;put(ds,g*(1-o));const q=P(t,re-.1,.3)-P(t,bk-.2,.3);rc.style.stroke=q>.5?RED:INK;rc.style.strokeOpacity=q>.5?1:.5;rc.style.strokeWidth=6+5*q*Math.abs(Math.sin((t-re)*4.2));show(nn,t,no-.05,bk);nn.style.opacity*=.62}});
      desc.forEach((e,i)=>show(e,t,say[i+1]+.05,starts[0]-.3,{dy:16}));
      co.forEach((k,j)=>{show(k.e,t,k.a,k.b);const th=j==1?C('theme'):1e9;k.c.forEach((q,i)=>{if(!q)return;show(q[0],t,q[1],k.b,{dy:26});const u=cl((t-th+.4-i*.16)/.45);if(u>0&&u<1)q[0].style.transform+=` translateY(${-30*Math.sin(u*Math.PI)}px)`})});
      const w=P(t,sr-.15,2.7,io);pop(ban,t,G('banana')+.1,z0-.4,{r:-20+360*w})}});
  /* ── sizes ────────────────────────────── */
  scene('sizes',z0-.35,n3+.3,s=>{
    const h=add('abs big','Every model comes in sizes','left:0;width:1920px;text-align:center;top:420px;font-size:128px',s),sm=Z('small'),bi=Z('big'),q0=Z('openai');go(z0-.2,.55,960,340,24,120);go(q0-.45,.5,330,205,20,60);
    const a1=add('abs','quick and cheap','left:610px;top:104px;font-size:44px;font-weight:460;color:#17191cb0',s),a2=add('abs','thinks harder','right:150px;top:104px;font-size:44px;font-weight:460;color:#17191cb0',s),ar=add('abs','<svg width=1920 height=60><path d="M940 30H1470M1444 10l26 20-26 20" fill=none stroke="#17191c" stroke-opacity=.4 stroke-width=6 stroke-linecap=round stroke-linejoin=round pathLength=1 stroke-dasharray="1 1"/></svg>','left:0;top:102px',s),ap=ar.querySelector('path');ev(sm,'tick');ev(bi,'pop');
    const X=[640,905,1210,1590],F=[46,60,78,100],rows=[['OpenAI','the night sky',q0,['Luna','Terra','Sol','Astra'],Z('night')],['Anthropic','the bookshelf',Z('anthropic'),['Haiku','Sonnet','Opus','Fable'],Z('bookshelf')],['Google','the periodic table',Z('google'),[0,'Helium','Neon','Carbon'],Z('periodic')]].map(([n,c,a,m,ct],j)=>{
      const y=310+j*240,e=add('abs big',n,`left:150px;top:${y-52}px;font-size:84px`,s),k=add('abs lab',c,`left:154px;top:${y+46}px;font-size:42px`,s);ev(a,'tick');ev(ct,'tick');
      const cs=m.map((x,i)=>{if(!x)return;const at=Z(norm(x)),f=F[i],q=add('abs '+(i==3?'':'paper'),x,`left:0;top:0;font-size:${f}px;font-weight:560;letter-spacing:-.02em;line-height:1.1;padding:${f*.3}px ${f*.55}px;border-radius:${f*.46}px;white-space:nowrap;${i==3?`background:${INK};color:#fff;box-shadow:0 18px 40px #0004`:''}`,s),w=wide(q);q.style.left=X[i]-w/2+'px';q.style.top=y-f*.85+'px';ev(at,i==3?'pop':'tick');if(i==3)go(at-.35,.5,X[i]+w/2-10,y-f*.85+6,24,150);else go(at-.25,.32,X[i]+w/2-6,y-f*.85+4,15,30);return[q,at]}).filter(Boolean);return{e,k,a,ct,cs}});
    const nb=Z('nobody'),be=Z('best'),mo=Z('month'),end=be-.3,sml=[['S','small',2],['M','medium',1],['L','large',1]].map(([l,w,n],i)=>{const at=Z(w,n);ev(at,'tick');return[add('abs mid big',l,`left:${1150+i*190}px;top:912px;width:${100+i*22}px;height:${100+i*22}px;margin-top:${-i*11}px;border-radius:50%;border:7px solid ${INK};font-size:${56+i*12}px`,s),at]}),nq=add('abs lab','Nobody thought of','left:700px;top:936px;font-size:50px',s);
    // who is best? it moves
    const tb=add('abs c lab','The best of them all?','top:250px;font-size:64px',s),nm=['OpenAI','Anthropic','Google'].map((n,i)=>add('abs big',n,`left:0;top:470px;font-size:120px`,s));let x=(1920-nm.reduce((a,e)=>a+wide(e),0)-2*110)/2;const nx=nm.map(e=>{e.style.left=x+'px';const c=x+wide(e)/2;x+=wide(e)+110;return c});
    const mth=add('abs mid paper','','left:760px;top:660px;width:400px;height:104px;border-radius:52px;font-size:52px;font-weight:540',s),MN=['October','November','December','January'],hop=[0,2,0,1,2,1],st=(n3-.5-be)/6.2,nt=add('abs c','31 December 2026: Claude Opus 5.6 leads one well-known ranking, the Artificial Analysis Index.<br>This film was made with Claude, so do check.','top:846px;font-size:41px;line-height:1.4;font-weight:440;color:#17191cb0',s);
    hop.forEach((k,i)=>{go(be-.1+i*st,.34,nx[k],424,30,110);ev(be+.2+i*st,'tick')});
    return t=>{const o=P(t,end,.35,io);show(h,t,z0-.1,sm-.35);show(a1,t,sm-.1,end);show(a2,t,bi-.1,end);ap.style.strokeDashoffset=1-P(t,Z('cheap'),bi+.4-Z('cheap'),io);ar.style.opacity=(t>Z('cheap')?1:0)*(1-o);
      rows.forEach(r=>{show(r.e,t,r.a-.12,end);show(r.k,t,r.ct-.1,end,{dy:14});r.k.style.opacity*=.72;r.cs.forEach(([q,a])=>pop(q,t,a-.12,end))});show(nq,t,nb-.1,end);nq.style.opacity*=.7;sml.forEach(([e,a])=>pop(e,t,a-.1,end));
      const e2=n3-.4;show(tb,t,be-.1,e2);tb.style.opacity*=.7;nm.forEach(e=>show(e,t,be-.05,e2));pop(mth,t,be+.05,e2);mth.textContent=MN[Math.min(3,Math.max(0,Math.floor((t-be)/st*.62)))];show(nt,t,be+.35,e2)}});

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
