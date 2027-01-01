// lay a w x h element onto four points (clockwise from top left), as if painted on a tilted surface
const quad=(e,w,h,[[x0,y0],[x1,y1],[x2,y2],[x3,y3]])=>{const a=x1-x2,b=x3-x2,c=x0-x1+x2-x3,d=y1-y2,f=y3-y2,g=y0-y1+y2-y3,n=a*f-b*d,G=(c*f-b*g)/n,H=(a*g-c*d)/n;e.style.transformOrigin='0 0';e.style.transform=`matrix3d(${[(x1-x0+G*x1)/w,(y1-y0+G*y1)/w,0,G/w,(x3-x0+H*x3)/h,(y3-y0+H*y3)/h,0,H/h,0,0,1,0,x0,y0,0,1].join(',')})`};
const CROWN=`<svg width=210 height=150 viewBox="0 0 210 150"><path d="M22 132L8 40l52 40L105 14l45 66 52-40-14 92Z" fill="${SUN}"/><path d="M22 132h166" stroke="#c9952b" stroke-width=14 stroke-linecap=round /><circle cx=8 cy=36 r=9 fill="${SUN}"/><circle cx=105 cy=12 r=10 fill="${SUN}"/><circle cx=202 cy=36 r=9 fill="${SUN}"/></svg>`;
chapters.push(()=>{
  const M=(w,n)=>W('makers',w,n), m0=S('makers'), fc=S('focus'), z0=S('sizes'), w0=S('ways'), f0=S('folder');
  /* ── who makes them: three towers ─────── */
  label(m0+.2,'Who makes what, December 2026');
  enter('white','towers',m0-.42,[760,873,40],[760,872,40],fc-.72,{filter:'brightness(1.06)',zoom:0,map:track([[M('right')-.3,0],[M('way')+.05,54],[M('openai')-.1,62],[M('google'),114]])});
  scene('names',M('way'),fc-.2,s=>{const o=fc-.62;
    const q=[['OpenAI','ChatGPT',650,232,M('openai'),M('chatgpt')],['Anthropic','Claude',944,186,M('anthropic'),M('claude')],['Google','Gemini',1240,160,M('google'),M('gemini')]].map(([c,n,x,y,a,b])=>{const e=add('abs big',c,`left:0;top:${y-70}px;font-size:62px`,s),k=add('abs mid',n,`left:${x-132}px;top:${y+190}px;width:264px;height:96px;border-radius:48px;background:${INK};color:#fff;font-size:54px;font-weight:560;letter-spacing:-.02em;box-shadow:0 18px 40px #0004`,s);e.style.left=x-wide(e)/2+'px';ev(a,'tick');ev(b,'pop');return[e,k,a,b]});
    const r=add('abs','<div style="font-size:40px;font-weight:440;opacity:.62;margin-bottom:14px">And everybody else</div>'+['Grok','Copilot','Meta AI','Mistral','DeepSeek','Qwen'].map(n=>`<div style="font-size:46px;font-weight:500;line-height:60px">${n}</div>`).join(''),'left:1520px;top:236px;white-space:nowrap',s),rr=[...r.children];
    return t=>{q.forEach(([e,k,a,b])=>{show(e,t,a-.12,o);pop(k,t,b-.12,o)});r.style.opacity=.8*(1-P(t,o,.3,io));rr.forEach((e,i)=>{const k=P(t,M('openai')+.5+i*.16,.4);e.style.opacity=k*(i?1:.7);e.style.transform=`translateX(${24*(1-k)}px)`})}});
  /* ── the two we stick to ──────────────── */
  open('ink',fc-.35,960,540,46);
  scene('focus',fc-.3,z0+.3,s=>{
    const Z=(w,n)=>W('focus',w,n),cg=Z('chatgpt'),cd=Z('claude'),bs=Z('best'),wk=Z('week'),so=Z('sorry'),o=z0-.45,[,w]=word(s,'Let’s keep it simple',{size:180,y:430,color:'#fff',t:Z('keep'),b:cg-.42,arc:140});
    const c=[['ChatGPT',240,cg],['Claude',1020,cd]].map(([n,x,a],i)=>{ev(a-.05,'pop');go(a-.35,.48,x+628,328,30,i?90:150);
      const e=add('abs paper card mid',n,`left:${x}px;top:310px;width:660px;height:300px;font-size:140px;font-weight:600;letter-spacing:-.03em`,s),k=add('abs',CROWN,`left:${x+225}px;top:176px;transform-origin:50% 100%`,s);ev(bs-.05+i*.14,'done');
      const g=add('abs mid','this week',`left:${x+390}px;top:566px;width:300px;height:92px;border-radius:46px;background:${SUN};color:${INK};font-size:54px;font-weight:580;transform-origin:0 0`,s);ev(wk-.05+i*.14,'pop');return{e,k,g,a,i}});
    // someone was listening
    const g=add('abs paper card','<div class="abs big" style="left:0;width:620px;text-align:center;top:44px;font-size:128px">Gemini</div>','left:650px;top:800px;width:620px;height:360px',s),bb=add('abs bub paper','I can hear you.','left:1330px;top:760px;height:116px;line-height:112px;border-radius:58px;padding:0 48px;font-size:56px;transform-origin:0 100%',s);
    ev(so-.1,'whoosh2');ev(so+.55,'pop');go(so-.05,.6,740,768,34,220);
    return t=>{w(t);c.forEach(({e,k,g:tg,a,i})=>{pop(e,t,a-.15,o,{s:.9});const b=bs-.12+i*.14,q=P(t,b,.45,x=>x*x*(3-2*x));put(k,cl((t-b)/.1)*(1-P(t,o,.32,io)),0,-260*(1-q),1,(i?5:-5)*q);pop(tg,t,wk-.12+i*.14,o,{r:-5})});
      const u=P(t,so-.25,.6,back);put(g,(t>so-.3?1:0)*(1-P(t,o,.32,io)),0,330*(1-u),1,-3*u);pop(bb,t,so+.45,o)}});
  open('white',z0-.35,740,768,34);
  /* ── the model, in sizes: fast, because the names will change anyway ── */
  const B=(w,n)=>W('sizes',w,n);
  scene('sizes',z0-.3,w0+.1,s=>{
    const mo=B('model'),co=B('sizes'),sm=B('small'),bi=B('big'),db=B('dont'),nm=B('names'),be=B('best'),cr=B('correct')-.05,o=w0-.45;
    const SY=j=>318+j*236,X=[655,915,1210,1590],FS=[46,60,78,100];
    const ax=[['quick and cheap',sm,535,0],['thinks harder',bi,0,150]].map(([x,a,l,r])=>{ev(a,'tick');return[add('abs',x,`${l?`left:${l}px`:`right:${r}px`};top:118px;font-size:50px;font-weight:480;color:#17191cc0`,s),a]}),ar=add('abs','<svg width=1920 height=60><path d="M940 30H1400M1374 10l26 20-26 20" fill=none stroke="#17191c" stroke-opacity=.4 stroke-width=6 stroke-linecap=round stroke-linejoin=round /></svg>','left:0;top:120px',s);
    const rows=[['ChatGPT','the night sky',['Luna','Terra','Sol','Astra'],B('night')],['Claude','the bookshelf',['Haiku','Sonnet','Opus','Fable'],B('bookshelf')],['Gemini','the periodic table',[0,'Helium','Neon','Carbon'],B('periodic')]].map(([n,c,m,a],j)=>{const y=SY(j),t0=z0+.05+j*.1;
      const pl=add('abs mid','model',`left:130px;top:${y-58}px;width:300px;height:104px;border-radius:52px;background:linear-gradient(150deg,#2f343b,#15171a);color:#fff;font-size:52px;font-weight:520;box-shadow:0 18px 40px #0004`,s),cd=add('abs paper mid',n,`left:110px;top:${y-70}px;width:340px;height:128px;border-radius:34px;font-size:66px;font-weight:580;letter-spacing:-.025em`,s),l=add('abs lab',c,`left:0;top:${y+66}px;font-size:40px`,s);l.style.left=280-wide(l)/2+'px';ev(t0+.1,'tick');ev(a,'tick');
      const q=m.map((x,i)=>{if(!x)return;const f=FS[i],e=add('abs mid '+(i==3?'':'paper'),`<span>${x}</span>`,`left:0;top:0;font-size:${f}px;font-weight:560;letter-spacing:-.02em;line-height:1.1;padding:${f*.3}px ${f*.55}px;border-radius:${f*.46}px;white-space:nowrap;${i==3?`background:${INK};color:#fff;box-shadow:0 18px 40px #0004`:''}`,s),w=Math.ceil(wide(e));e.style.width=w+'px';e.style.left=X[i]-w/2+'px';e.style.top=y-f*.85-6+'px';return{e,sp:e.firstChild,x,i,j,w,y,at:a-.14+i*.11,in:co-.1+i*.13+j*.05}}).filter(Boolean);return{pl,cd,l,q,t0,a,y}});
    const all=rows.flatMap(r=>r.q),AB='ABCDEFGHIKLMNOPRSTUVZ',ab='aeiourstnlmkd',ck=add('abs',CROWN,'left:-105px;top:-150px;transform-origin:50% 100%',s);ck.firstChild.setAttribute('width',150);ck.firstChild.setAttribute('height',107);ck.style.left='-75px';ck.style.top='-107px';
    // the dot: out with the models, along the sizes, then one theme after the other
    go(z0+.1,.45,500,SY(0)-92,24,90);go(mo-.2,.4,800,SY(0),26,90);go(co-.1,.8,1830,SY(0)-100,30,60);go(bi+.5,.5,478,SY(0)-76,22,120);go(rows[1].a-.3,.36,478,SY(1)-76,22,60);go(rows[2].a-.3,.36,478,SY(2)-76,22,60);go(db-.25,.5,960,958,34,80);ev(mo,'pop');ev(co,'pop');
    for(let i=0;i<9;i++)ev(nm+.15+i*.17,'key');
    // whose turn is it to wear the crown?
    const tops=rows.map(r=>r.q.at(-1)),cp=q=>[X[3]+q.w*.26,q.y-FS[3]*.85-2],hop=[1,0,2,1,0].map((j,i)=>[be-.95+i*.42,j]);hop.forEach(([a])=>ev(a+.26,'tick'));
    const sp=add('abs mid','Correct this morning',`left:420px;top:410px;width:1080px;height:230px;border-radius:38px;border:14px solid ${RED};color:${RED};background:#fffffff5;font-size:104px;font-weight:640;letter-spacing:-.03em;box-shadow:0 30px 70px #0003`,s);ev(cr,'wrong');
    return t=>{const scr=t>nm-.05&&t<cr-.12;
      rows.forEach(r=>{const k=P(t,mo-.2,.45,io),h=P(t,co-.15,.3,io);pop(r.cd,t,r.t0,o);put(r.pl,(t>r.t0+.2?1:0)*(1-h),345*k+90*h,0,1);show(r.l,t,r.a-.08,o,{dy:12,d:.35});r.l.style.opacity*=.72});
      ax.forEach(([e,a])=>show(e,t,a-.1,o));ar.style.clipPath=`inset(0 ${1920-930-(490*P(t,B('cheap'),bi+.3-B('cheap'),io))}px 0 0)`;ar.style.opacity=(t>B('cheap')?1:0)*(1-P(t,o,.3,io));
      all.forEach((q,n)=>{pop(q.e,t,q.in,o);const k=P(t,q.at,.18);q.sp.style.opacity=k;
        // the names keep changing: letters roll like on an old departures board
        const u=Math.floor(t*15),c=scr?[...q.x].map((_,i)=>{const z=rnd(u*3.1+n*17+i*5.3),l=i?ab:AB;return l[Math.floor(z*l.length)]}).join(''):q.x;if(q.sp.textContent!==c)q.sp.textContent=c;
        if(scr)q.e.style.transform+=` translateY(${Math.sin(t*19+n*2)*5}px)`});
      let x=cp(tops[1])[0],y=-160;for(const[a,j]of hop){const k=P(t,a,.36,io);if(k<=0)break;const[X1,Y1]=cp(tops[j]);y=mix(y,Y1,k)-40*Math.sin(Math.PI*k);x=mix(x,X1,k)+(70*Math.sin(Math.PI*k))}put(ck,P(t,hop[0][0],.15)*(1-P(t,cr-.1,.3,io)),x,y,1,12);
      const k=P(t,cr-.1,.26,x=>x*x*x),z=P(t,o,.32,io);put(sp,cl((t-cr+.1)/.1)*(1-z),0,-16*z,mix(1.7,1,k),-6)}});
  /* ── two things: a chat and an agent ──── */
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
    const E=[mk('Agent','tl',300,360,df),sg('=',560,df+.2),mk('Chat','paper',790,320,df+.25),sg('+',1030,fo-.35),sg('+',1430,lp-.35)],fd=add('abs',FOLDER,`left:${1230-130}px;top:${y-108}px;width:260px;height:204px;filter:drop-shadow(0 18px 24px #0003)`,s),le=add('abs',LOOP,`left:${1640-125}px;top:${y-125}px`,s),lr=le.querySelector('path'),la=le.querySelectorAll('path')[1],l1=add('abs lab','a folder','left:0;top:700px;font-size:50px',s),l2=add('abs lab','a loop','left:0;top:700px;font-size:50px',s);l1.style.left=1230-wide(l1)/2+'px';l2.style.left=1640-wide(l2)/2+'px';ev(fo,'pop');ev(lp,'whoosh2');
    go(df-.3,.45,300+160,y-88,28,120);go(fo-.4,.5,1230+96,y-96,30,150);path(lp-.35,.95,k=>{const q=io(k),a=-1.9+q*6.6,r=96,e=cl(k*3);return{x:mix(1326,1640+Math.cos(a)*r,e),y:mix(y-96,y+Math.sin(a)*r,e)-(1-e)*60*Math.sin(Math.PI*e),r:26}});
    return t=>{const o=f0-.75;E.forEach(([e,a],i)=>i%2?(show(e,t,a,o),e.style.opacity*=.5):i==4?(show(e,t,a,o),e.style.opacity*=.5):pop(e,t,a,o));pop(fd,t,fo-.15,o);le.style.opacity=(t>lp-.2?1:0)*(1-P(t,o,.3,io));lr.style.strokeDashoffset=1-P(t,lp-.1,.6,io);la.style.opacity=P(t,lp+.35,.2);[[l1,fo],[l2,lp]].forEach(([e,a])=>{show(e,t,a+.05,o,{dy:14});e.style.opacity*=.7})}});
});
