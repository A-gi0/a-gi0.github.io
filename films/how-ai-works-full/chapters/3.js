// lay a w x h element onto four points (clockwise from top left), as if painted on a tilted surface
const quad=(e,w,h,[[x0,y0],[x1,y1],[x2,y2],[x3,y3]])=>{const a=x1-x2,b=x3-x2,c=x0-x1+x2-x3,d=y1-y2,f=y3-y2,g=y0-y1+y2-y3,n=a*f-b*d,G=(c*f-b*g)/n,H=(a*g-c*d)/n;e.style.transformOrigin='0 0';e.style.transform=`matrix3d(${[(x1-x0+G*x1)/w,(y1-y0+G*y1)/w,0,G/w,(x3-x0+H*x3)/h,(y3-y0+H*y3)/h,0,H/h,0,0,1,0,x0,y0,0,1].join(',')})`};
chapters.push(()=>{
  const M=(w,n)=>W('makers',w,n), B=(w,n)=>W('brain',w,n), K=(w,n)=>W('pick',w,n);
  const m0=S('makers'), t0=M('chat')-.7, b0=S('brain'), z0=B('sizes')-.35, p0=S('pick'), j0=S('inside');
  /* ── who makes them: three towers, then one table ── */
  label(m0+.2,'Who makes what, December 2026');
  enter('white','towers',m0-.42,[760,873,40],[760,872,40],t0,{filter:'brightness(1.06)',map:track([[m0-.1,0],[M('three')-.15,14],[M('way')+.05,46],[M('gives'),96],[t0+.1,118]])});
  const CX=560,CW=350,MX=985,MW=310,AX=1370,AW=420,Y=j=>214+j*214,H=176, SY=j=>300+j*240;
  scene('table',t0,p0+.3,s=>{
    const ch=M('chat'),ag=M('agent'),mo=B('model'),br=B('brain'),eb=M('everybody');
    const zoomed=add('abs','','inset:0;transform-origin:1140px 516px',s);                                    // everything but the model column
    const hdr=[['Chat','to talk to',CX,CW,ch],['Agent','does the work',AX,AW,ag]].map(([n,d,x,w,a],i)=>{const e=add('abs',`<div class=big style="font-size:62px">${n}</div><div style="font-size:40px;font-weight:440;opacity:.62;margin-top:8px;white-space:nowrap">${d}</div>`,`left:${x}px;top:76px;width:${w}px;text-align:center`,zoomed);ev(a,'pop');return[e,a]});
    const rows=[['OpenAI',M('openai'),['ChatGPT',M('chatgpt')],['Codex',M('codex')],'GPT'],['Anthropic',M('anthropic'),['Claude',M('claude')],['Claude Code',M('claude',2)],'Claude'],['Google',M('google'),['Gemini',M('gemini')],['Antigravity',M('antigravity')],'Gemini']].map(([n,a,c,g,m],j)=>{
      const y=Y(j),nm=add('abs big',n,`left:126px;top:${y+48}px;font-size:80px`,zoomed);ev(a,'tick');
      const cell=(x,w,cls,[tx,at],a0)=>{const e=add('abs card '+cls,'',`left:${x}px;top:${y}px;width:${w}px;height:${H}px`,zoomed),q=add('abs big',tx,`left:0;width:${w}px;text-align:center;top:58px;font-size:${tx.length>10?60:66}px`,e);ev(at,'pop');return{e,q,at,a0:a0+j*.12}};
      const c1=cell(CX,CW,'paper',c,ch),c2=cell(AX,AW,'tl',g,ag);
      go(a-.35,.45,126+wide(nm)+34,y+110,18,j?60:140);go(c[1]-.3,.36,CX+CW-24,y+22,20,60);go(g[1]-.3,.4,AX+AW-24,y+22,20,90);
      return{nm,a,c1,c2,m,y}});
    go(ch-.35,.5,CX+CW/2+110,106,20,170);go(ag-.35,.5,AX+AW/2+130,106,20,90);
    const al=add('abs lab','And everybody else','left:130px;top:846px;font-size:40px',zoomed);
    const ot=[['Grok','SpaceX',M('grok')],['Meta AI','Meta',M('meta')],['Copilot','Microsoft',M('copilot')],['Mistral','France',M('mistral')],['DeepSeek','China',M('deepseek')],['Qwen','Alibaba',M('qwen')]].map(([n,o,a],i)=>{const x=126+i*281,e=add('abs paper',`<div class=big style="font-size:50px">${n}</div><div style="font-size:36px;font-weight:440;opacity:.6;margin-top:6px">${o}</div>`,`left:${x}px;top:908px;width:258px;height:124px;border-radius:26px;text-align:center;padding-top:16px;white-space:nowrap`,zoomed);ev(a,'tick');go(a-.25,.3,x+258-18,922,17,i?40:120);return[e,a]});
    // the brain in the middle, behind both
    const mh=add('abs','<div class=big style="font-size:62px">Model</div><div style="font-size:40px;font-weight:440;opacity:.62;margin-top:8px">the brain</div>',`left:${MX}px;top:76px;width:${MW}px;text-align:center`,zoomed);
    const ln=add('abs','<svg width=1920 height=1080>'+[0,1,2].map(j=>[[MX,CX+CW],[MX+MW,AX]].map(([a,b])=>`<path d="M${a} ${Y(j)+88}H${b}" stroke="#17191c" stroke-width=10 stroke-linecap=round pathLength=1 stroke-dasharray="1 1"/>`).join('')).join('')+'</svg>','left:0;top:0',zoomed),lp=[...ln.querySelectorAll('path')];
    const pill=rows.map((r,j)=>{const e=add('abs mid',r.m,`left:${MX}px;top:${r.y+20}px;width:${MW}px;height:136px;border-radius:68px;background:linear-gradient(150deg,#2f343b,#15171a);color:#fff;font-size:66px;font-weight:560;letter-spacing:-.025em;box-shadow:0 18px 40px #0004`,s);ev(br+j*.12,'pop');return e});
    go(b0-.25,.45,CX+CW/2+110,106,20,170);ev(B('chat'),'tick');go(B('agent')-.35,.5,AX+AW/2+130,106,20,90);ev(B('agent'),'tick');go(br-.45,.5,MX+MW-26,Y(0)+34,22,60);go(br+.1,.3,MX+MW-26,Y(1)+34,22,0);go(br+.4,.3,MX+MW-26,Y(2)+34,22,0);go(mo-.3,.4,MX+MW/2+128,106,20,60);ev(mo,'done');
    // …and into the model: sizes
    ev(z0,'whoosh');go(z0,.6,960,150,24,60);
    const sm=B('small'),bi=B('big');ev(sm,'tick');ev(bi,'pop');
    const a1=add('abs','quick and cheap','left:560px;top:96px;font-size:50px;font-weight:480;color:#17191cc0',s),a2=add('abs','thinks harder','right:140px;top:96px;font-size:50px;font-weight:480;color:#17191cc0',s),ar=add('abs','<svg width=1920 height=60><path d="M970 30H1410M1384 10l26 20-26 20" fill=none stroke="#17191c" stroke-opacity=.4 stroke-width=6 stroke-linecap=round stroke-linejoin=round /></svg>','left:0;top:98px',s);
    go(sm-.3,.5,944,128,16,30);go(bi-.35,.6,1446,128,22,0);
    const X=[640,905,1210,1590],F=[46,60,78,100],sz=[['OpenAI','the night sky',B('openai'),['Luna','Terra','Sol','Astra'],B('night')],['Anthropic','the bookshelf',B('anthropic'),['Haiku','Sonnet','Opus','Fable'],B('bookshelf')],['Google','the periodic table',B('google'),[0,'Helium','Neon','Carbon'],B('periodic')]].map(([n,c,a,m,ct],j)=>{
      const y=SY(j),k1=add('abs lab',n,`left:0;top:${y+82}px;font-size:42px`,s),k2=add('abs lab',c,`left:0;top:${y+82}px;font-size:42px`,s);[k1,k2].forEach(k=>k.style.left=275-wide(k)/2+'px');ev(a,'tick');ev(ct,'tick');go(a-.35,.45,275+155-26,y-62,20,60);
      const cs=m.map((x,i)=>{if(!x)return;const at=B(norm(x)),f=F[i],q=add('abs '+(i==3?'':'paper'),x,`left:0;top:0;font-size:${f}px;font-weight:560;letter-spacing:-.02em;line-height:1.1;padding:${f*.3}px ${f*.55}px;border-radius:${f*.46}px;white-space:nowrap;${i==3?`background:${INK};color:#fff;box-shadow:0 18px 40px #0004`:''}`,s),w=wide(q);q.style.left=X[i]-w/2+'px';q.style.top=y-f*.85+'px';ev(at,i==3?'pop':'tick');if(i==3)go(at-.35,.5,X[i]+w/2-10,y-f*.85+6,24,150);else go(at-.25,.32,X[i]+w/2-6,y-f*.85+4,15,30);return[q,at]}).filter(Boolean);return{k1,k2,a,ct,cs}});
    const nq=add('abs c lab','The line-up in December 2026. It keeps changing.','top:958px;font-size:44px',s);
    return t=>{const o=P(t,p0-.35,.35,io),u=P(t,z0,.75,io),e1=b0-.3;
      put(zoomed,1-P(t,z0+.05,.45,io),0,0,1+1.5*u);
      hdr.forEach(([e,a],i)=>{show(e,t,a-.12);const b=B(i?'agent':'chat'),h=P(t,b-.2,.3,back)*(t>b-.2?1:0);e.style.transform+=` scale(${1+.12*h*(1-P(t,br-.2,.4,io))})`});
      rows.forEach((r,j)=>{show(r.nm,t,r.a-.12);[r.c1,r.c2].forEach(c=>{pop(c.e,t,c.a0-.05);show(c.q,t,c.at-.12,1e9,{dy:18})})});
      show(al,t,eb-.1,e1);al.style.opacity*=.62;ot.forEach(([e,a])=>pop(e,t,a-.12,e1));
      show(mh,t,mo-.12);lp.forEach((p,i)=>{const k=P(t,br+.15+(i>>1)*.1,.4,io);p.style.strokeDashoffset=1-k;p.style.opacity=k?.8:0});
      pill.forEach((e,j)=>{const a=br-.1+j*.12;pop(e,t,a,p0-.35);const q=P(t,z0+j*.05,.75,io);if(q)e.style.transform+=` translate(${(120-MX)*q}px,${(SY(j)-68-Y(j)-20)*q}px)`});
      show(a1,t,sm-.1,p0-.35);show(a2,t,bi-.1,p0-.35);ar.style.clipPath=`inset(0 ${1920-960-(490*P(t,B('cheap'),bi+.3-B('cheap'),io))}px 0 0)`;ar.style.opacity=(t>B('cheap')?1:0)*(1-o);
      sz.forEach(r=>{show(r.k1,t,r.a-.12,r.ct-.2);r.k1.style.opacity*=.72;show(r.k2,t,r.ct-.05,p0-.35,{dy:14});r.k2.style.opacity*=.72;r.cs.forEach(([q,a])=>pop(q,t,a-.12,p0-.35))});show(nq,t,B('openai')+.4,p0-.35);nq.style.opacity*=.7}});
  /* ── which one, when ──────────────────── */
  const be=K('best'), e1=be-.12, end=j0-.35;
  scene('pick',p0-.3,j0+.5,s=>{
    const ro=[['Chat',240,add('abs bub me','How long do I boil an egg?',`left:130px;top:270px`,s),K('quick'),K('small'),['Luna','Haiku','Helium'],54],['Agent',610,add('abs tl card','<div class="abs big mid" style="inset:0;font-size:62px">Build me a web shop</div>','left:130px;top:620px;width:760px;height:220px',s),K('job'),K('send')+.1,['Astra','Fable','Carbon'],84]].map(([h,y,e,a,b,m,f],i)=>{
      const l=add('abs lab',h,`left:${i?138:150}px;top:${y-(i?52:34)}px;font-size:48px`,s);let x=1090;const q=m.map((n,k)=>{const p=add('abs '+(i?'':'paper'),n,`left:${x}px;top:${340-(i?0:0)+(i?390:0)-f*.85}px;font-size:${f}px;font-weight:560;letter-spacing:-.02em;line-height:1.1;padding:${f*.3}px ${f*.42}px;border-radius:${f*.46}px;white-space:nowrap;transform-origin:0 50%;${i?`background:${INK};color:#fff;box-shadow:0 18px 40px #0004`:''}`,s);x+=wide(p)+(i?14:26);ev(b+k*.12,i?'pop':'tick');return p});if(i&&x>1880){const k=(1820-1000)/(x-1090);let xx=1000;q.forEach(p=>{p.style.fontSize=f*k+'px';p.style.padding=`${f*k*.3}px ${f*k*.42}px`;p.style.left=xx+'px';xx+=wide(p)+14})}
      ev(a,'tick');const ex=i?890:130+wide(e);go(a-.4,.45,ex+40,i?730:340,24,i?80:150);go(b-.4,.5,(i?1000:1090)-34,i?730:340,i?34:18,120);return{l,e,a:a-.3,b,q}});
    // the best of them all? it moves
    const tb=add('abs c lab','The best of them all?','top:240px;font-size:68px',s),nm=['OpenAI','Anthropic','Google'].map(n=>add('abs big',n,'left:0;top:450px;font-size:130px',s));let x=(1920-nm.reduce((a,e)=>a+wide(e),0)-2*110)/2;const nx=nm.map(e=>{e.style.left=x+'px';const c=x+wide(e)/2;x+=wide(e)+110;return c});
    const mth=add('abs mid paper','','left:760px;top:650px;width:400px;height:104px;border-radius:52px;font-size:52px;font-weight:540',s),MN=['October','November','December','January'],hop=[0,2,0,1,2,1],st=(end-.8-be)/6,nt=add('abs c','31 December 2026: Claude Opus 5.6, says the Artificial Analysis Index.<br>This film was made with Claude, so do check.','top:836px;font-size:44px;line-height:1.4;font-weight:440;color:#17191cb8',s);
    hop.forEach((k,i)=>{go(be+.1+i*st,.34,nx[k],400,30,110);ev(be+.4+i*st,'tick')});
    return t=>{ro.forEach(r=>{show(r.l,t,r.a,e1);r.l.style.opacity*=.62;pop(r.e,t,r.a+.05,e1);r.q.forEach((p,k)=>pop(p,t,r.b-.12+k*.12,e1))});
      show(tb,t,be+.15,end);tb.style.opacity*=.7;nm.forEach(e=>show(e,t,be+.2,end));pop(mth,t,be+.3,end);mth.textContent=MN[Math.min(3,Math.max(0,Math.floor((t-be)/st*.62)))];show(nt,t,be+.45,end)}});
  const in0=S('inside'), lo=S('lost'), th3=S('three');
  /* ── next door ────────────────────────── */
  const I=(w,n)=>W('inside',w,n), oI=lo-.55, wk=I('picture')+.2, dr=wk+2.1;
  enter('ink','house',in0-.42,[757,813,42],[1198,814,43],oI,{zoom:0,map:track([[wk,0],[dr,78],[dr+.1,80]])});
  scene('house',in0-.1,lo,s=>{
    const cv=add('abs','<img src="frames/bread/0001.jpg" style="width:100%;height:100%;object-fit:cover;display:block">','left:0;top:0;width:720px;height:500px;overflow:hidden',s);quad(cv,720,500,[[1115,560],[1361,565],[1352,741],[1103,729]]);cv.style.filter='brightness(.92) saturate(.92)';
    const b=add('abs bub paper','A lighthouse made of bread, please','left:0;top:70px;height:116px;line-height:112px;font-size:54px;border-radius:58px;transform-origin:35% 100%',s);b.style.left=690-wide(b)/2+'px';ev(I('ask')+.35,'pop');ev(dr+.15,'done');
    const L=[['ChatGPT',640,930,I('chatgpt'),1],['ChatGPT Images',1222,930,I('picture')-.1,1],['Gemini',640,1000,dr+.35,.6],['Nano Banana',1222,1000,dr+.5,.6]].map(([n,x,y,a,k])=>{const e=add('abs big',n,`left:0;top:${y}px;font-size:${k<1?46:58}px;color:#fff`,s);e.style.left=x-wide(e)/2+'px';ev(a,'tick');return[e,a,k]});
    const c=add('abs lab','Your chat','left:0;top:930px;font-size:52px;color:#fff',s);c.style.left=640-wide(c)/2+'px';
    return t=>{cv.style.opacity=P(t,dr+.05,.5,lin)*(1-P(t,oI,.2));pop(b,t,I('ask')+.3,oI-.1);show(c,t,I('chat')-.15,I('chatgpt')-.3,{od:.25});L.forEach(([e,a,k])=>{show(e,t,a-.1,oI-.1,{dy:18});e.style.opacity*=k})}});
  /* ── lost track ───────────────────────── */
  const X=(w,n)=>W('lost',w,n), le=X('learn'), jo=X('jobs'), n1=X('names'), n2=X('names',2), wr=X('sorry');
  open('sun',lo-.35,1198,814,43);let tu;
  scene('lost',lo-.3,th3+.3,s=>{
    const NM='GPT,Claude,Gemini,Grok,Copilot,Mistral,DeepSeek,Qwen,Meta AI,Codex,Claude Code,Antigravity,Midjourney,ChatGPT Images,Nano Banana,FLUX,Kling,Muse,Seedance,Suno,Udio,ElevenLabs,Cartesia,AlphaZero,AlphaFold,Luna,Terra,Sol,Astra,Haiku,Sonnet,Opus,Fable,Helium,Neon,Carbon'.split(','),bx=add('abs','','left:60px;top:70px;width:1800px;height:940px;display:flex;flex-wrap:wrap;justify-content:center;align-content:space-around;gap:0 52px',s),q=NM.map(n=>add('big',n,'font-size:82px;position:relative',bx)),pos=q.map(e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top-6]}),T0=lo+.2;
    const ord=[3,30,12,21,6,33,15,1,26,18],dt=(le-.35-T0)/ord.length;ord.forEach((k,i)=>{go(T0+i*dt,dt*.86,pos[k][0],pos[k][1],22,70,out);ev(T0+(i+.8)*dt,'tick')});
    const jb=['Talking','Pictures','Video','Music','Voices'].map((n,i)=>{const e=add('abs big',n,'left:0;top:440px;font-size:102px',s);ev(jo-.1+i*.09,'tick');return e});let x=(1920-jb.reduce((a,e)=>a+wide(e),0)-4*58)/2;const jx=x;jb.forEach(e=>{e.style.left=x+'px';x+=wide(e)+58});go(le-.3,.4,jx-30,600,26,100);go(jo-.15,.8,x-70,600,26,0);ev(n1,'wrong');
    // names that changed
    const RN=[['Le Chat','Vibe'],['Cursor','Grok Build'],['Sora','closed'],['Jules','closed'],['xAI','SpaceXAI'],['SpaceXAI','SpaceXSI']],step=(wr-.9-n2)/6,cap=add('abs lab','All of this happened in 2026','left:304px;top:930px;font-size:44px',s);
    const r=RN.map(([a,b],i)=>{const y=90+i*136,t0=n2+.05+i*step,o=add('abs big',a,`left:300px;top:${y}px;font-size:104px`,s),w=wide(o),l=add('abs','',`left:286px;top:${y+60}px;width:${w+28}px;height:11px;border-radius:6px;background:${RED};transform-origin:0 50%`,s),n=add('abs big',b,`left:980px;top:${y}px;font-size:104px;color:${b=='closed'?'#17191c80':INK}`,s);go(t0+.14,.12,286,y+65,18,0);go(t0+.26,.22,300+w+14,y+65,18,0,lin);ev(t0+.3,b=='closed'?'wrong':'tick');return{t0,o,l,n}});
    const [,w,p]=word(s,'Right this morning',{size:210,y:410,t:X('right'),b:th3-.4,arc:190});tu=p;const xo=wr+.25;
    return t=>{const d=P(t,le-.35,.35,io),g=P(t,n1-.1,.4,io);q.forEach((e,i)=>{const a=lo-.05+rnd(i)*1.1,k=P(t,a,.35,back);e.style.opacity=cl((t-a)/.1)*(1-.92*d)*(1-g);e.style.transform=`scale(${mix(.7,1,k)}) translateY(${40*g}px)`});
      jb.forEach((e,i)=>pop(e,t,jo-.2+i*.09,n2-.35));r.forEach(({t0,o,l,n})=>{show(o,t,t0-.1,xo);o.style.opacity*=1-.5*P(t,t0+.3,.3);const p=P(t,t0+.26,.22,lin);l.style.transform=`scaleX(${p})`;l.style.opacity=p?1-P(t,xo,.35,io):0;show(n,t,t0+.4,xo,{dx:-40,dy:0})});show(cap,t,n2+.8,xo);w(t)}});
  open('white',th3-.35,...tu);
});
