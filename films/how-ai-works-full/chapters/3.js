const ICONS=['<path d="M20 30h120a14 14 0 0 1 14 14v62a14 14 0 0 1-14 14H74l-30 28v-28H20a14 14 0 0 1-14-14V44a14 14 0 0 1 14-14Z" fill="#fff"/>','<rect x=6 y=24 width=148 height=112 rx=12 fill="#fff"/><path d="M18 124l42-52 30 34 18-20 34 38Z" fill="#17191c"/><circle cx=116 cy=56 r=13 fill="#e9bd59"/>',Array.from({length:16},(_,i)=>`<rect x="${12+i%4*34}" y="${12+(i>>2)*34}" width=34 height=34 fill="${(i%4+(i>>2))%2?'#5a6068':'#fff'}"/>`).join(''),Array.from({length:9},(_,i)=>`<circle cx="${80+Math.cos(i*.95)*(18+i*5.6)}" cy="${80+Math.sin(i*.95)*(18+i*5.6)}" r=14 fill="${i%2?'#fff':'#c9c6c0'}"/>`).join('')];
// lay a w x h element onto four points (clockwise from top left), as if painted on a tilted surface
const quad=(e,w,h,[[x0,y0],[x1,y1],[x2,y2],[x3,y3]])=>{const a=x1-x2,b=x3-x2,c=x0-x1+x2-x3,d=y1-y2,f=y3-y2,g=y0-y1+y2-y3,n=a*f-b*d,G=(c*f-b*g)/n,H=(a*g-c*d)/n;e.style.transformOrigin='0 0';e.style.transform=`matrix3d(${[(x1-x0+G*x1)/w,(y1-y0+G*y1)/w,0,G/w,(x3-x0+H*x3)/h,(y3-y0+H*y3)/h,0,H/h,0,0,1,0,x0,y0,0,1].join(',')})`};
chapters.push(()=>{
  /* ── there are thousands of others ────── */
  const j0=S('jobs'), sp=S('special'), ra=S('ramble'), in0=S('inside'), lo=S('lost'), su=S('sum'), th3=S('three'), J=(w,n)=>W('jobs',w,n);
  open('ink',j0-.35,960,400,30); label(j0+.1,'Other kinds of AI','#fff',1.6);
  scene('swarm',j0-.3,sp+.4,s=>{
    const cv=document.createElement('canvas');cv.width=1920;cv.height=1080;cv.style.cssText='position:absolute;left:0;top:0';s.append(cv);const g=cv.getContext('2d');
    const IC=['M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H11l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z','M3 4h18v16H3ZM6 17h12l-4-6-3 4-2-2Z','M6 3l15 9-15 9Z','M9 3l11-2v14a3.2 3.2 0 1 1-2-3V6l-7 1.500v10.500a3.2 3.2 0 1 1-2-3Z','M12 2a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4ZM5 11h2a5 5 0 0 0 10 0h2a7 7 0 0 1-6 6.900V21h4v2H7v-2h4v-3.100A7 7 0 0 1 5 11Z','M9 2h6v7h7v6h-7v7H9v-7H2V9h7Z','M12 1a8 8 0 0 1 8 8c0 6-8 14-8 14S4 15 4 9a8 8 0 0 1 8-8ZM12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z','M7 19a5 5 0 0 1-.5-10A7 7 0 0 1 20 11a4 4 0 0 1-1 8Z','M2 2h10v10H2ZM12 12h10v10H12Z','M13 1L4 14h6l-1 9 9-13h-6Z','M3 12l3-6h12l3 6v6h-3a2 2 0 0 1-4 0h-4a2 2 0 0 1-4 0H3Z','M3 21C2 9 9 3 21 3c0 12-6 19-15 15l-3 3Z'].map(d=>new Path2D(d));
    const on=J('only'),tk=J('talk'),th=J('thousands'),bu=J('built'),kn=J('knowing'),C=88,NX=17,NY=10;
    go(on-.35,.45,1210,360,46,80);ev(j0+.05,'pop');path(th-.35,1.7,k=>{const z=mix(9,.72,io(k));return{x:960+27.8*z,y:540-20*z,r:Math.max(5,5.1*z)}});ev(th-.2,'whoosh');ev(bu,'whoosh2');
    const [,w]=word(s,'Which one does what',{size:176,y:440,color:'#fff',t:J('which'),b:sp-.45,arc:170});
    return t=>{const z=mix(9,.72,P(t,th-.35,1.7,io)),o=P(t,sp-.45,.35,io),d=P(t,kn-.1,.5,io),i0=P(t,j0-.1,.45,back),ap=P(t,th-.4,.6,lin);g.clearRect(0,0,1920,1080);
      for(let y=-NY;y<=NY;y++)for(let x=-NX;x<=NX;x++){const me=!x&&!y,X=960+x*C*z,YY=540+y*C*z;if(X<-300||X>2220||YY<-300||YY>1380)continue;const n=(y+NY)*(2*NX+1)+x+NX,k=me?0:1+Math.floor(rnd(n)*11),wv=Math.exp(-((((t-bu-.1)*1500-Math.hypot(X-960,YY-540))/190)**2));
        g.globalAlpha=(me?1:ap*mix(.34,.72,rnd(n+.5))+wv*.5)*(1-o)*(1-.86*d);g.save();g.translate(X,YY);const q=z*2.05*(me?mix(.8,1,i0):1+.25*wv);g.scale(q,q);g.translate(-12,-12);g.fillStyle='#fff';g.fill(IC[k],'evenodd');g.restore()}
      g.globalAlpha=1;w(t)}});
  /* ── chess ────────────────────────────── */
  const H=(w,n)=>W('special',w,n), pl=H('plays'), ov=H('overtaken'), fo=H('alphafold');
  enter('ink','chess',sp-.35,[941,521,42],[988,545,40],fo-.35,{map:t=>t<pl-.1?0:t<ov-.3?Math.min(58,(t-pl+.1)/(ov-pl-.2)*58):58+(t-ov+.3)*30,arc:180});
  scene('chess',sp,fo+.2,s=>{
    const a=add('abs big','AlphaZero','left:120px;top:96px;font-size:130px;color:#fff',s),b=add('abs lab','Google DeepMind, 2017','left:126px;top:244px;font-size:44px;color:#fff',s),c=add('abs','','right:120px;top:800px;text-align:right;color:#fff',s);
    c.innerHTML='<div class=big style="font:600 104px Mono;letter-spacing:-.05em">0</div><div class=lab style="margin-top:12px;font-size:44px">games against itself, in training</div>';const n=c.firstChild;ev(sp,'pop');ev(ov+.45,'done');for(let i=0;i<4;i++)ev(pl+.3+i*.7,'tick');
    return t=>{show(a,t,sp-.1,fo-.4);show(b,t,sp+.25,fo-.4);show(c,t,H('taught')-.15,fo-.4);n.textContent=Math.round(44e6*P(t,H('taught')-.1,ov-H('taught'),x=>x*x*x)).toLocaleString('en-US')}});
  /* ── proteins, and two terrible emails ── */
  const sh=H('shape'), nb=H('nobel'), em=H('neither');
  ground('ink',fo-.35,0,0,0);
  scene('fold',fo-.35,ra+.2,s=>{
    const cv=document.createElement('canvas');cv.width=1920;cv.height=1080;cv.style.cssText='position:absolute;left:0;top:0';s.append(cv);const g=cv.getContext('2d'),N=88;
    const pt=(i,t,p)=>{const u=i/(N-1),a=u*Math.PI*9.2,R=150+70*Math.sin(u*7),R2=120,yaw=t*.55;let x=Math.cos(a)*R+Math.cos(u*6.3)*R2,y=(Math.sin(u*Math.PI*3.1))*175+Math.sin(a)*34,z=Math.sin(a)*R+Math.sin(u*6.3)*R2;
      const X=x*Math.cos(yaw)+z*Math.sin(yaw),Z=-x*Math.sin(yaw)+z*Math.cos(yaw),f=1200/(1200+Z);
      const q=io(cl(p*1.5-u*.5)),lx=150+u*1620,ly=560+Math.sin(u*13+t*1.4)*36*(1-q);return[mix(lx,900+X*f*1.12,q),mix(ly,590+y*f*1.12,q),mix(0,Z,q),mix(1,f,q)]};
    const d0=fo+.1,d1=em-.45;go(fo-.35,.45,...pt(0,d0,0).slice(0,2),26,60);path(d0,d1-d0,k=>{const t=d0+k*(d1-d0),q=pt(0,t,P(t,sh-.35,1.5,lin));return{x:q[0],y:q[1],r:26*q[3]}});
    const a=add('abs big','AlphaFold','left:120px;top:96px;font-size:130px;color:#fff',s),b=add('abs lab','Google DeepMind','left:126px;top:244px;font-size:44px;color:#fff',s);ev(fo,'pop');ev(sh-.25,'whoosh');
    const md=add('abs','<svg width=320 height=430 viewBox="0 0 320 430"><path d="M96 0h54l22 150h-46Z" fill="#e4311f"/><path d="M224 0h-54l-22 150h46Z" fill="#b01c0d"/><circle cx=160 cy=270 r=138 fill="#cf9738"/><circle cx=160 cy=270 r=122 fill="#e9bd59"/><circle cx=160 cy=270 r=104 fill=none stroke="#cf9738" stroke-width=5 /><path d="M112 318V222l96 96V222" fill=none stroke="#a8741d" stroke-width=17 stroke-linecap=round stroke-linejoin=round /></svg>','left:1430px;top:0;transform-origin:50% 0',s),ml=add('abs lab','Chemistry, 2024','left:1450px;top:466px;font-size:42px;color:#fff',s);ev(nb+.1,'done');
    const ml2=[['AlphaZero','Dear e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 checkmate',170],['AlphaFold','Dear MVLSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFP',980]].map(([n,x,l],i)=>{const e=add('abs paper card',`<div class=abs style="left:48px;top:40px;font-size:44px;white-space:nowrap"><span style="opacity:.5">From</span>&nbsp; ${n}</div><div class=abs style="left:48px;top:108px;font-size:44px;white-space:nowrap"><span style="opacity:.5">To</span>&nbsp; the landlord</div><div class=abs style="left:48px;right:48px;top:182px;height:3px;background:#17191c1f"></div><div class="abs code" style="left:48px;top:220px;width:${i?676:670}px;white-space:pre-wrap;${i?'word-break:break-all;':''}font-size:46px;line-height:70px"></div>`,`left:${l}px;top:230px;width:770px;height:600px`,s);ev(em+i*.18-.1,'pop');return{e,q:e.lastChild,x,a:em-.2+i*.18}});for(let i=0;i<9;i++)ev(em+.35+i*.16,'key');go(em-.4,.5,960,870,34,-60);
    return t=>{const p=P(t,sh-.35,1.5,lin),o=P(t,em-.4,.35,io),I0=P(t,fo-.25,.6);g.clearRect(0,0,1920,1080);g.globalAlpha=1-o;const q=[];for(let i=0;i<N;i++)q.push([...pt(i,t,p),i]);
      if(o<1){g.lineCap='round';g.lineWidth=9;for(let i=1;i<N;i++){if(i/N>I0)break;const d=cl(.75-q[i][2]/700,.25,1);g.strokeStyle=`rgba(255,255,255,${.42*d})`;g.beginPath();g.moveTo(q[i-1][0],q[i-1][1]);g.lineTo(q[i][0],q[i][1]);g.stroke()}
      [...q].sort((a,b)=>b[2]-a[2]).forEach(([x,y,z,f,i])=>{if(!i||i/N>I0)return;const r=15*f,d=cl(.8-z/600,.35,1),c=Math.round(250*d);const h=g.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);h.addColorStop(0,`rgb(${c},${c},${c})`);h.addColorStop(1,`rgb(${c*.72|0},${c*.72|0},${c*.7|0})`);g.fillStyle=h;g.beginPath();g.arc(x,y,r,0,7);g.fill()})}g.globalAlpha=1;
      show(a,t,fo-.12,em-.4);show(b,t,fo+.2,em-.4);const mi=P(t,nb-.25,.6,back);put(md,cl((t-nb+.25)/.1)*(1-o),0,-440*(1-mi)-60*o,1,Math.sin((t-nb)*2.4)*7*Math.exp(-(t-nb)*.6));show(ml,t,nb+.1,em-.4);
      ml2.forEach(m=>{show(m.e,t,m.a,ra-.6,{dy:80});m.q.textContent=m.x.slice(0,Math.floor(cl((t-m.a-.3)/1.15)*m.x.length))})}});
  /* ── pictures, video, music, voices ───── */
  const R=(w,n)=>W('ramble',w,n), oR=in0-.85;
  enter('ink','talents',ra-.42,[61,829,50],[1595,787,44],oR,{zoom:0,max:240,map:track([[ra+.14,0],[R('pictures')+.55,38],[R('video')-.35,62],[R('video')+.45,98],[R('music')-.4,112],[R('music')+.4,146],[R('voices')-.25,168],[R('voices')+.65,212],[oR,240]])});
  scene('talents',ra-.1,oR+.6,s=>{
    const V=[['Pictures',414,R('pictures'),[['Midjourney','',R('midjourney')],['ChatGPT Images','OpenAI',R('chatgpt')],['Nano Banana','Google',R('nano')]]],['Video',824,R('video'),[['Kling','Kuaishou',R('kling')],['Muse Video','Meta',R('metas')],['Seedance','ByteDance (TikTok)',R('seedance')]]],['Music',1208,R('music'),[['Suno','',R('suno')],['Udio','',R('suno')+.3]]],['Voices',1592,R('voices'),[['ElevenLabs','',R('elevenlabs')],['Cartesia','',R('elevenlabs')+.35]]]];
    const all=[];V.forEach(([n,x,a,l],c)=>{const h=add('abs big',n,'left:0;top:880px;font-size:64px;color:#fff',s);h.style.left=x-wide(h)/2+'px';ev(a,'tick');all.push([h,a-.12,1]);let y=[96,96,150,230][c];l.forEach(([m,o,at],i)=>{const e=add('abs big',m,`left:0;top:${y}px;font-size:54px;color:#fff`,s);e.style.left=x-wide(e)/2+'px';ev(at,'pop');all.push([e,at-.12,1]);y+=58;if(o){const q=add('abs',o,`left:0;top:${y}px;font-size:38px;font-weight:440;color:#fff;white-space:nowrap`,s);q.style.left=x-wide(q)/2+'px';all.push([q,at+.1,.66]);y+=52}else y+=8;y+=c>1?14:10})});
    const ban=add('abs',BANANA,'left:1300px;top:110px;transform-origin:50% 50%',s),se=R('serious'),pe=R('people');ban.firstChild.setAttribute('width',300);ban.firstChild.setAttribute('height',300);
    return t=>{all.forEach(([e,a,k])=>{show(e,t,a,oR,{dy:22,d:.42});e.style.opacity*=k});const w=P(t,se-.1,pe+.5-se,io);pop(ban,t,R('banana')+.15,R('video')-.25,{r:-20+360*w})}});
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
  const X=(w,n)=>W('lost',w,n), le=X('learn'), jo=X('jobs'), n1=X('names'), n2=X('names',2), wr=X('mistake');
  open('sun',lo-.35,1198,814,43);let tu;
  scene('lost',lo-.3,su+.3,s=>{
    const NM='GPT,Claude,Gemini,Grok,Copilot,Mistral,DeepSeek,Qwen,Meta AI,Codex,Claude Code,Antigravity,Midjourney,ChatGPT Images,Nano Banana,FLUX,Kling,Muse,Seedance,Suno,Udio,ElevenLabs,Cartesia,AlphaZero,AlphaFold,Luna,Terra,Sol,Astra,Haiku,Sonnet,Opus,Fable,Helium,Neon,Carbon'.split(','),bx=add('abs','','left:60px;top:70px;width:1800px;height:940px;display:flex;flex-wrap:wrap;justify-content:center;align-content:space-around;gap:0 52px',s),q=NM.map(n=>add('big',n,'font-size:82px;position:relative',bx)),pos=q.map(e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top-6]}),T0=lo+.2;
    const ord=[3,30,12,21,6,33,15,1,26,18],dt=(le-.35-T0)/ord.length;ord.forEach((k,i)=>{go(T0+i*dt,dt*.86,pos[k][0],pos[k][1],22,70,out);ev(T0+(i+.8)*dt,'tick')});
    const jb=['Talking','Pictures','Video','Music','Voices'].map((n,i)=>{const e=add('abs big',n,'left:0;top:440px;font-size:102px',s);ev(jo-.1+i*.09,'tick');return e});let x=(1920-jb.reduce((a,e)=>a+wide(e),0)-4*58)/2;const jx=x;jb.forEach(e=>{e.style.left=x+'px';x+=wide(e)+58});go(le-.3,.4,jx-30,600,26,100);go(jo-.15,.8,x-70,600,26,0);ev(n1,'wrong');
    // names that changed
    const RN=[['Le Chat','Vibe'],['Cursor','Grok Build'],['Sora','closed'],['Jules','closed'],['xAI','SpaceXAI'],['SpaceXAI','SpaceXSI']],step=(wr-.9-n2)/6,cap=add('abs lab','All of this happened in 2026','left:304px;top:930px;font-size:44px',s);
    const r=RN.map(([a,b],i)=>{const y=90+i*136,t0=n2+.05+i*step,o=add('abs big',a,`left:300px;top:${y}px;font-size:104px`,s),w=wide(o),l=add('abs','',`left:286px;top:${y+60}px;width:${w+28}px;height:11px;border-radius:6px;background:${RED};transform-origin:0 50%`,s),n=add('abs big',b,`left:980px;top:${y}px;font-size:104px;color:${b=='closed'?'#17191c80':INK}`,s);go(t0+.14,.12,286,y+65,18,0);go(t0+.26,.22,300+w+14,y+65,18,0,lin);ev(t0+.3,b=='closed'?'wrong':'tick');return{t0,o,l,n}});
    const [,w,p]=word(s,'Tuesday',{size:330,y:360,t:X('tuesday'),b:su-.35,arc:210});tu=p;const xo=wr+.25;
    return t=>{const d=P(t,le-.35,.35,io),g=P(t,n1-.1,.4,io);q.forEach((e,i)=>{const a=lo-.05+rnd(i)*1.1,k=P(t,a,.35,back);e.style.opacity=cl((t-a)/.1)*(1-.92*d)*(1-g);e.style.transform=`scale(${mix(.7,1,k)}) translateY(${40*g}px)`});
      jb.forEach((e,i)=>pop(e,t,jo-.2+i*.09,n2-.35));r.forEach(({t0,o,l,n})=>{show(o,t,t0-.1,xo);o.style.opacity*=1-.5*P(t,t0+.3,.3);const p=P(t,t0+.26,.22,lin);l.style.transform=`scaleX(${p})`;l.style.opacity=p?1-P(t,xo,.35,io):0;show(n,t,t0+.4,xo,{dx:-40,dy:0})});show(cap,t,n2+.8,xo);w(t)}});
  open('ink',su-.35,...tu);
  /* ── the ones that talk, and why ──────── */
  const Y=(w,n)=>W('sum',w,n), rs=Y('reason'), na=Y('naturally'), fi=Y('fine');
  scene('sum',su-.35,rs+.6,s=>{
    const ic=ICONS.map((x,i)=>add('abs',`<svg width=240 height=240 viewBox="0 0 160 160">${x}</svg>`,`left:${285+i*370}px;top:400px;transform-origin:50% 50%`,s)),at=[Y('companies'),Y('companies')+.3,Y('chess'),Y('proteins')],lm=Y('language')-.1;
    at.forEach((a,i)=>{ev(a,'tick');go(a-.25,.36,[1,0,2,3].indexOf(i)>=0?405+i*370:0,360,22,i?70:140)});
    const [,w]=word(s,'Language models',{size:190,y:430,color:'#fff',t:lm+.35,b:rs-.05,arc:190});ev(Y('everybody'),'whoosh2');
    return t=>{const f=P(t,Y('everybody')-.2,.8,io);ic.forEach((e,i)=>{pop(e,t,at[i]-.12,i?Y('everybody')+.1:lm-.2);if(!i)e.style.transform+=` translate(${555*f}px,${-20*f}px) scale(${1+.5*f})`});w(t)}});
  enter('ink','steps',rs+.35,[151,880,36],[1443,466,35],th3-.45,{zoom:0,max:168,map:t=>(t-na+.1)*46});for(let i=0;i<5;i++)ev(na+.3+i*.42,'tick');
  scene('steps',rs+.7,th3+.2,s=>{
    const q=[['. . .',350,560,Y('what')],['Woof.',640,462,Y('what')+.35],['Ook.',900,378,Y('what')+.7],['We have poetry.',1130,262,Y('ahead')]].map(([x,l,tp,a])=>{const e=add('abs bub paper',x,`left:${l}px;top:${tp}px;height:92px;line-height:88px;border-radius:46px;padding:0 38px;font-size:44px;transform-origin:20% 100%`,s);ev(a,'pop');return[e,a]});
    const h=add('abs bub paper','Hello.',`left:1480px;top:316px;height:92px;line-height:88px;border-radius:46px;padding:0 38px;font-size:44px;transform-origin:0 100%`,s);ev(fi+.05,'pop');
    return t=>{q.forEach(([e,a])=>pop(e,t,a-.12,na-.25));pop(h,t,fi-.05,th3-.4)}});
});
