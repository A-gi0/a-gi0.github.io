chapters.push(()=>{
  /* ── other kinds of AI ────────────────── */
  const k0=S('kinds'), im=S('image'), vi=S('video'), ch=S('chess'), fo=S('fold'), tr=S('trick'), bk=S('back');
  open('ink',k0-.35,960,540,60); label(k0+.1,'Other kinds of AI','#fff');
  scene('kinds',k0-.3,im+.3,s=>{const[,w]=word(s,'Not only words',{size:210,y:420,color:'#fff',t:W('kinds','every'),b:im-.25,arc:140});return w});
  /* ── a picture out of noise ───────────── */
  const I=(w,n)=>W('image',w,n), X0=400,Y0=250,PW=1120,PH=630;
  let frame;                                                       // the picture frame lives on through the video scene
  scene('picture',im-.3,ch+.6,s=>{
    const bub=add('abs bub paper','A lighthouse made of bread','left:0;top:70px;transform-origin:50% 100%',s);bub.style.left=(1920-wide(bub))/2+'px';const bl=(1920-wide(bub))/2;
    go(im-.1,.5,bl-44,140,26,60);ev(I('lighthouse')-.2,'pop');
    const fr=add('abs','',`left:${X0}px;top:${Y0}px;width:${PW}px;height:${PH}px;border-radius:26px;overflow:hidden;background:#000;box-shadow:0 40px 90px #0009;transform-origin:0 0`,s);
    const mk=()=>{const q=add('abs','<img style="width:100%;height:100%;display:block">','inset:0',fr);return[q,q.firstChild]};
    const [n0,n1]=mk(),[b0,b1]=mk(), tn=I('pure'), tc=I('clear'), tp=I('picture',1)+.1;
    reel(n1,'noise',t=>t>=im-.2&&t<vi+.3?(t<tc?Math.floor(t*15)%8:8+cl(Math.floor((t-tc)/(tp-tc)*60),0,60)):-1);
    const vs=vi+.15; reel(b1,'bread',t=>t>=vs-.1&&t<ch+.6?(k=>k<=120?k:240-k)(Math.floor((t-vs)*24)%240):-1);
    // the dot sweeps across, clearing
    go(tn-.3,.5,X0-34,Y0+PH/2,20,30);go(tc-.1,tp-tc,X0+PW+34,Y0+PH/2,20,0,lin);ev(tc,'whoosh');ev(tp,'done');
    // whose is whose
    const na=I('nano'),tg=I('chatgpt'),sr=I('serious'),lx=1130;
    const a=add('abs','<div class=big style="font-size:84px;color:#fff">ChatGPT</div><div class=lab style="color:#fff;margin-top:14px">makes pictures too</div>',`left:${lx}px;top:300px`,s);
    const b=add('abs','<div class=big style="font-size:112px;color:#fff">Nano<br>Banana</div><div class=lab style="color:#fff;margin-top:22px">Google</div>',`left:${lx}px;top:500px`,s);
    const ban=add('abs','<svg width=220 height=220 viewBox="0 0 220 220"><path d="M34 48C40 130 96 186 184 176c10-1 14-12 5-17C132 142 88 104 62 42c-5-12-29-8-28 6Z" fill="#f2c94c"/><path d="M34 48C40 130 96 186 184 176c4 0 7-2 8-5-80 4-130-46-140-133-9-3-19 1-18 10Z" fill="#dca92c"/><path d="M36 50l-6-22 16-6 14 20Z" fill="#7a5a1e"/></svg>','left:1600px;top:520px;transform-origin:50% 50%',s);
    go(tg-.3,.5,lx-36,344,18,60);ev(tg,'tick');go(na-.35,.5,lx-36,556,22,0);ev(na,'pop');
    // video: the dot becomes the playhead
    const bar=add('abs','','left:400px;top:960px;width:1120px;height:10px;border-radius:5px;background:#ffffff38',s),fill=add('abs','','left:0;top:0;height:10px;border-radius:5px;background:#e4311f',bar);
    const V=(w,n)=>W('video',w,n), tf=V('fact'), ta=V('add'), B0=ta-.25;go(vi-.35,.5,400,965,22,-30);go(ta,tf-ta-.2,1520,965,22,0,lin);
    const nm=['Seedance','Kling'].map((n,i)=>{const e=add('abs big',n,`left:${X0+48+i*470}px;top:${Y0+PH-120}px;font-size:88px;color:#fff;text-shadow:0 4px 30px #000a`,s);ev(V(n),'tick');return[e,V(n)]});
    // every paper scene
    const th=[['agent',0,0],['assistant',1,0],['laptop',0,1],['makers',1,1]].map(([n,i,j],k)=>{const e=add('abs','<img style="width:100%;height:100%;display:block">',`left:${285+i*690}px;top:${95+j*395}px;width:660px;height:371px;border-radius:22px;overflow:hidden;box-shadow:0 30px 70px #0008`,s);const t0=tf+.12+k*.12;reel(e.firstChild,n,t=>t>=t0-.05&&t<ch+.5?cl(Math.floor((t-t0)*30),0,87):-1);ev(t0,'tick');return[e,t0]});
    const np=V('no'),pj=add('abs','No paper was harmed.','left:0;width:1920px;text-align:center;top:926px;font-size:56px;font-weight:460;color:#fff',s);go(tf-.15,.5,960,888,24,120);go(np-.25,.45,960+wide(pj)*0+308,965,14,50);
    return t=>{const i=P(t,I('lighthouse')-.3,.5,back),o=P(t,I('step',2),.4,io)*0+P(t,tg-.5,.4,io);put(bub,cl((t-I('lighthouse')+.3)/.18)*(1-o),0,-30*o,mix(.8,1,i));
      const f=P(t,tn-.55,.6),sh=P(t,tg-.5,.7,io)-P(t,vi-.4,.7,io),end=P(t,tf-.1,.35,io),k=1-.27*sh;put(fr,cl((t-tn+.55)/.25)*(1-end),mix(0,150-X0,sh),60*(1-f)+mix(0,310-Y0,sh)-0*sh,k*mix(.96,1,f)-.03*end);
      b0.style.opacity=P(t,vs,.3,lin);
      show(a,t,tg-.12,vi-.45);show(b,t,na-.12,vi-.45);const w=P(t,sr-.1,2.4,io);pop(ban,t,na+.15,vi-.45,{r:-20+360*w});
      put(bar,P(t,vi-.1,.3)*(1-end));fill.style.width=cl((t-ta)/(tf-ta-.2))*1120+'px';
      nm.forEach(([e,at])=>show(e,t,at-.12,tf-.15));th.forEach(([e,a0])=>pop(e,t,a0-.05,ch-.35,{s:.85}));show(pj,t,np-.12,ch-.35)}});
  /* ── chess ────────────────────────────── */
  const H=(w,n)=>W('chess',w,n), pl=H('played'), ov=H('overtaken');
  enter('ink','chess',ch-.35,[941,521,42],[988,545,40],fo-.3,{map:t=>t<pl-.1?0:t<ov-.5?Math.min(58,(t-pl+.1)*30*Math.min(1,58/((ov-pl-.6)*30))):58+(t-ov+.5)*30,arc:180});
  scene('chess',ch,fo+.2,s=>{
    const a=add('abs big','AlphaZero','left:120px;top:96px;font-size:130px;color:#fff',s),b=add('abs lab','DeepMind, 2017','left:126px;top:244px;color:#fff',s),r=add('abs lab','It knew the rules. That’s all.','left:126px;top:316px;color:#fff',s);
    const c=add('abs','','right:120px;top:800px;text-align:right;color:#fff',s);c.innerHTML='<div class=big id=cnt style="font:600 104px Mono;letter-spacing:-.05em">0</div><div class=lab style="margin-top:12px">games against itself, in training</div>';const n=c.firstChild;
    const ta=H('talk'),al=H('all'),q1=add('abs bub paper','Hello?','left:1240px;top:150px;transform-origin:0 100%',s),q2=add('abs bub paper','Anyone?','left:1330px;top:290px;transform-origin:0 100%',s);ev(ta-.1,'pop');ev(al+.25,'pop');
    ev(H('alphazero')-.05,'pop');ev(ov+.65,'done');for(let i=0;i<3;i++)ev(pl+.2+i*.7,'tick');
    return t=>{pop(q1,t,ta-.15,H('program')-.4);pop(q2,t,al+.15,H('program')-.3);show(a,t,H('alphazero')-.15,fo-.35);show(b,t,H('alphazero')+.2,fo-.35);show(r,t,H('rules')-.1,fo-.35);show(c,t,pl-.1,fo-.35);const k=P(t,pl,H('hours')-pl+.4,x=>x*x*x);n.textContent=Math.round(44e6*k).toLocaleString('en-US')}});
  /* ── proteins ─────────────────────────── */
  const L=(w,n)=>W('fold',w,n), sh=L('shape'), nb=L('nobel'), em=L('still');
  ground('ink',fo-.3,0,0,0);
  scene('fold',fo-.3,tr+.3,s=>{
    const cv=document.createElement('canvas');cv.width=1920;cv.height=1080;cv.style.cssText='position:absolute;left:0;top:0';s.append(cv);const g=cv.getContext('2d'),N=88;
    const pt=(i,t,p)=>{const u=i/(N-1),a=u*Math.PI*9.2,R=150+70*Math.sin(u*7),R2=120,yaw=t*.55;let x=Math.cos(a)*R+Math.cos(u*6.3)*R2,y=(Math.sin(u*Math.PI*3.1))*175+Math.sin(a)*34,z=Math.sin(a)*R+Math.sin(u*6.3)*R2;
      const X=x*Math.cos(yaw)+z*Math.sin(yaw),Z=-x*Math.sin(yaw)+z*Math.cos(yaw),f=1200/(1200+Z);
      const q=io(cl(p*1.5-u*.5)),lx=150+u*1620,ly=560+Math.sin(u*13+t*1.4)*36*(1-q);return[mix(lx,CX(t)+X*f*1.12,q),mix(ly,CY(t)+y*f*1.12,q),mix(0,Z,q),mix(1,f,q)]};
    const mv=t=>P(t,em-.35,.7,io),CX=t=>mix(960,470,mv(t)),CY=t=>mix(560,560,mv(t));
    go(fo-.1,.6,...pt(0,fo+.5,0).slice(0,2),26,60);path(fo+.5,tr-.45-(fo+.5),k=>{const t=fo+.5+k*(tr-.45-(fo+.5)),q=pt(0,t,P(t,sh-.3,2.2,lin));return{x:q[0],y:q[1],r:26*q[3]}});
    const a=add('abs big','AlphaFold','left:120px;top:96px;font-size:130px;color:#fff',s);ev(L('alphafold')-.05,'pop');ev(sh-.2,'whoosh');
    const md=add('abs','<svg width=320 height=430 viewBox="0 0 320 430"><path d="M96 0h54l22 150h-46Z" fill="#e4311f"/><path d="M224 0h-54l-22 150h46Z" fill="#b01c0d"/><circle cx=160 cy=270 r=138 fill="#cf9738"/><circle cx=160 cy=270 r=122 fill="#e9bd59"/><circle cx=160 cy=270 r=104 fill=none stroke="#cf9738" stroke-width=5 /><path d="M112 318V222l96 96V222" fill=none stroke="#a8741d" stroke-width=17 stroke-linecap=round stroke-linejoin=round /></svg>','left:1420px;top:0;transform-origin:50% 0',s),ml=add('abs lab','Nobel Prize in Chemistry, 2024','left:1250px;top:470px;color:#fff',s);ev(nb+.1,'done');
    const mail=add('abs paper card','','left:930px;top:250px;width:850px;height:620px',s);mail.innerHTML='<div class=abs style="left:50px;top:44px;font-size:42px"><span style="opacity:.5">To</span>&nbsp; the landlord</div><div class=abs style="left:50px;top:114px;font-size:42px"><span style="opacity:.5">Subject</span>&nbsp; the boiler</div><div class=abs style="left:50px;right:50px;top:186px;height:3px;background:#17191c1f"></div><div class="abs code" style="left:50px;top:222px;width:760px;white-space:pre-wrap;word-break:break-all;font-size:44px;line-height:66px"></div>';
    const tx=mail.lastChild,full='Dear MVLSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFPTTKTYFPHF';ev(em-.1,'pop');for(let i=0;i<10;i++)ev(em+.35+i*.16,'key');
    return t=>{const p=P(t,sh-.3,2.2,lin),o=P(t,tr-.4,.35,io),I0=P(t,fo-.1,.7);g.clearRect(0,0,1920,1080);g.globalAlpha=1-o;const q=[];for(let i=0;i<N;i++)q.push([...pt(i,t,p),i]);
      g.lineCap='round';g.lineWidth=9;for(let i=1;i<N;i++){if(i/N>I0)break;const d=cl(.75-q[i][2]/700,.25,1);g.strokeStyle=`rgba(255,255,255,${.42*d})`;g.beginPath();g.moveTo(q[i-1][0],q[i-1][1]);g.lineTo(q[i][0],q[i][1]);g.stroke()}
      [...q].sort((a,b)=>b[2]-a[2]).forEach(([x,y,z,f,i])=>{if(!i||i/N>I0)return;const r=15*f,d=cl(.8-z/600,.35,1),c=Math.round(250*d);const h=g.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);h.addColorStop(0,`rgb(${c},${c},${c})`);h.addColorStop(1,`rgb(${c*.72|0},${c*.72|0},${c*.7|0})`);g.fillStyle=h;g.beginPath();g.arc(x,y,r,0,7);g.fill()});g.globalAlpha=1;
      show(a,t,L('alphafold')-.15,tr-.4);const mo=P(t,em-.4,.35,io),mi=P(t,nb-.2,.8,back);put(md,cl((t-nb+.2)/.1)*(1-mo),0,-440*(1-mi)-60*mo,1,Math.sin((t-nb)*2.4)*7*Math.exp(-(t-nb)*.6));show(ml,t,nb+.25,em-.4);
      show(mail,t,em-.2,tr-.4,{dy:80});tx.textContent=full.slice(0,Math.floor(cl((t-em-.3)/1.7)*full.length))}});
  /* ── the same trick ───────────────────── */
  const K=(w,n)=>W('trick',w,n), pr=K('practise');
  scene('trick',tr-.3,bk+.3,s=>{
    const ic=['<path d="M20 30h120a14 14 0 0 1 14 14v62a14 14 0 0 1-14 14H74l-30 28v-28H20a14 14 0 0 1-14-14V44a14 14 0 0 1 14-14Z" fill="#fff"/>','<rect x=6 y=24 width=148 height=112 rx=12 fill="#fff"/><path d="M18 124l42-52 30 34 18-20 34 38Z" fill="#17191c"/><circle cx=116 cy=56 r=13 fill="#e9bd59"/>',Array.from({length:16},(_,i)=>`<rect x="${12+i%4*34}" y="${12+(i>>2)*34}" width=34 height=34 fill="${(i%4+(i>>2))%2?'#5a6068':'#fff'}"/>`).join(''),Array.from({length:9},(_,i)=>`<circle cx="${80+Math.cos(i*.95)*(18+i*5.6)}" cy="${80+Math.sin(i*.95)*(18+i*5.6)}" r=14 fill="${i%2?'#fff':'#c9c6c0'}"/>`).join('')].map((x,i)=>{const e=add('abs',`<svg width=240 height=240 viewBox="0 0 160 160">${x}</svg>`,`left:${285+i*370}px;top:400px`,s);ev(tr-.05+i*.16,'tick');return e});
    go(tr-.4,.5,220,520,24,60);go(tr+.12,.75,1700,520,24,260);
    const [,w]=word(s,'Practise. Then guess',{size:176,y:420,color:'#fff',t:pr,b:bk-.35});
    return t=>{ic.forEach((e,i)=>pop(e,t,tr-.1+i*.16,pr-.4));w(t)}});
});
