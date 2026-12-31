const ICONS=['<path d="M20 30h120a14 14 0 0 1 14 14v62a14 14 0 0 1-14 14H74l-30 28v-28H20a14 14 0 0 1-14-14V44a14 14 0 0 1 14-14Z" fill="#fff"/>','<rect x=6 y=24 width=148 height=112 rx=12 fill="#fff"/><path d="M18 124l42-52 30 34 18-20 34 38Z" fill="#17191c"/><circle cx=116 cy=56 r=13 fill="#e9bd59"/>',Array.from({length:16},(_,i)=>`<rect x="${12+i%4*34}" y="${12+(i>>2)*34}" width=34 height=34 fill="${(i%4+(i>>2))%2?'#5a6068':'#fff'}"/>`).join(''),Array.from({length:9},(_,i)=>`<circle cx="${80+Math.cos(i*.95)*(18+i*5.6)}" cy="${80+Math.sin(i*.95)*(18+i*5.6)}" r=14 fill="${i%2?'#fff':'#c9c6c0'}"/>`).join('')];
chapters.push(()=>{
  /* ── other kinds of AI ────────────────── */
  const k0=S('kinds'), im=S('image'), vi=S('video'), so=S('sound'), ch=S('chess'), fo=S('fold'), tr=S('trick'), be=S('best'), su=S('sum'), th3=S('three');
  open('ink',k0-.35,960,540,60); label(k0+.1,'Other kinds of AI','#fff');
  scene('kinds',k0-.3,im+.3,s=>{const[,w]=word(s,'Not only words',{size:210,y:420,color:'#fff',t:W('kinds','every'),b:im-.25,arc:140});return w});
  /* ── a picture out of noise ───────────── */
  const I=(w,n)=>W('image',w,n), X0=400,Y0=250,PW=1120,PH=630;
  let frame;                                                       // the picture frame lives on through the video scene
  scene('picture',im-.3,so+.4,s=>{
    const bub=add('abs bub paper','A lighthouse made of bread','left:0;top:70px;transform-origin:50% 100%',s);bub.style.left=(1920-wide(bub))/2+'px';const bl=(1920-wide(bub))/2;
    go(im-.1,.5,bl-44,140,26,60);ev(I('lighthouse')-.2,'pop');
    const fr=add('abs','',`left:${X0}px;top:${Y0}px;width:${PW}px;height:${PH}px;border-radius:26px;overflow:hidden;background:#000;box-shadow:0 40px 90px #0009;transform-origin:0 0`,s);
    const mk=()=>{const q=add('abs','<img style="width:100%;height:100%;display:block">','inset:0',fr);return[q,q.firstChild]};
    const [n0,n1]=mk(),[b0,b1]=mk(), tn=I('pure'), tc=I('clear'), tp=I('picture',1)+.1;
    reel(n1,'noise',t=>t>=im-.2&&t<vi+.3?(t<tc?Math.floor(t*15)%8:8+cl(Math.floor((t-tc)/(tp-tc)*60),0,60)):-1);
    const vs=vi+.15; reel(b1,'bread',t=>t>=vs-.1&&t<so+.5?(k=>k<=120?k:240-k)(Math.floor((t-vs)*24)%240):-1);
    // the dot sweeps across, clearing
    go(tn-.3,.5,X0-34,Y0+PH/2,20,30);go(tc-.1,tp-tc,X0+PW+34,Y0+PH/2,20,0,lin);ev(tc,'whoosh');ev(tp,'done');
    // video: the dot becomes the playhead
    const bar=add('abs','','left:400px;top:960px;width:1120px;height:10px;border-radius:5px;background:#ffffff38',s),fill=add('abs','','left:0;top:0;height:10px;border-radius:5px;background:#e4311f',bar);
    const V=(w,n)=>W('video',w,n), tf=V('fact'), ta=V('add'), B0=ta-.25;go(vi-.35,.5,400,965,22,-30);go(ta,tf-ta-.2,1520,965,22,0,lin);
    const nm=['Seedance','Kling'].map((n,i)=>{const e=add('abs big',n,`left:${X0+48+i*470}px;top:${Y0+PH-120}px;font-size:88px;color:#fff;text-shadow:0 4px 30px #000a`,s);ev(V(n),'tick');return[e,V(n)]});
    // every paper scene
    const th=[['agent',0,0],['assistant',1,0],['laptop',0,1],['makers',1,1]].map(([n,i,j],k)=>{const e=add('abs','<img style="width:100%;height:100%;display:block">',`left:${285+i*690}px;top:${95+j*395}px;width:660px;height:371px;border-radius:22px;overflow:hidden;box-shadow:0 30px 70px #0008`,s);const t0=tf+.12+k*.12;reel(e.firstChild,n,t=>t>=t0-.05&&t<so+.4?cl(Math.floor((t-t0)*30),0,87):-1);ev(t0,'tick');return[e,t0]});
    const np=V('no'),pj=add('abs','No paper was harmed.','left:0;width:1920px;text-align:center;top:926px;font-size:56px;font-weight:460;color:#fff',s);go(tf-.15,.5,960,888,24,120);go(np-.25,.45,960+wide(pj)*0+308,965,14,50);
    return t=>{const i=P(t,I('lighthouse')-.3,.5,back),o=P(t,vi-.4,.4,io);put(bub,cl((t-I('lighthouse')+.3)/.18)*(1-o),0,-30*o,mix(.8,1,i));
      const f=P(t,tn-.55,.6),end=P(t,tf-.1,.35,io);put(fr,cl((t-tn+.55)/.25)*(1-end),0,60*(1-f),mix(.96,1,f)-.03*end);
      b0.style.opacity=P(t,vs,.3,lin);
      put(bar,P(t,vi-.1,.3)*(1-end));fill.style.width=cl((t-ta)/(tf-ta-.2))*1120+'px';
      nm.forEach(([e,at])=>show(e,t,at-.12,tf-.15));th.forEach(([e,a0])=>pop(e,t,a0-.05,so-.35,{s:.85}));show(pj,t,np-.12,so-.35)}});
  /* ── sound: songs, voices ─────────────── */
  const N=(w,n)=>W('sound',w,n), g0=E('sound')+.1, SONG=[['Oh,',0],['lighthouse',.45],['made',1.3],['of',1.95],['bread!',2.5],['You’re',4.15],['golden,',4.5],['and',5.35],['you’re',5.9],['toast!',6.45]];
  scene('sound',so-.3,g0+.7,s=>{
    const a=[add('abs big','Suno','left:200px;top:250px;font-size:190px;color:#fff',s),add('abs lab','songs','left:212px;top:452px;font-size:56px;color:#fff',s)],b=[add('abs big','ElevenLabs','left:200px;top:610px;font-size:190px;color:#fff',s),add('abs lab','voices and sound effects','left:212px;top:812px;font-size:56px;color:#fff',s)],t1=N('suno'),t2=N('elevenlabs');
    const x1=200+wide(a[0])+60,x2=200+wide(b[0])+60;go(so-.2,.55,960,540,40,120);go(t1-.35,.5,x1,398,24,130);ev(t1,'pop');go(t2-.35,.5,x2,758,24,60);ev(t2,'pop');go(N('this')-.35,.5,960,540,60,160);
    const nt=[[0,0],[1,-70],[2,-20],[3,-120],[4,-60]].map(([i,y])=>add('abs','<svg width=90 height=130 viewBox="0 0 90 130"><ellipse cx=30 cy=104 rx=26 ry=19 fill="#fff" transform="rotate(-18 30 104)"/><path d="M53 98V14l30 18" fill=none stroke="#fff" stroke-width=9 stroke-linecap=round stroke-linejoin=round /></svg>',`left:${x1+130+i*150}px;top:${320+y}px`,s));
    const wv=Array.from({length:22},(_,i)=>add('abs','',`left:${x2+70+i*26}px;top:705px;width:12px;height:12px;border-radius:6px;background:${i%2?'#fff':RED};transform-origin:50% 50%`,s));
    return t=>{const o=N('this')-.35;a.forEach((e,i)=>show(e,t,t1-.12+i*.35,o));b.forEach((e,i)=>show(e,t,t2-.12+i*.35,o));a[1].style.opacity*=.7;b[1].style.opacity*=.7;
      nt.forEach((e,i)=>{pop(e,t,t1+.3+i*.14,o);e.style.transform+=` translateY(${Math.sin(t*4+i)*14}px)`});wv.forEach((e,i)=>{const v=env(t-i*.02);put(e,P(t,t2+.1+i*.02,.2)*(1-P(t,o,.3)));e.style.transform+=` scaleY(${1+v*12*(.5+.5*Math.abs(Math.sin(i*1.9)))})`})}});
  // the song: the dot bounces over the words
  ground('ink',g0-.15,.8,960,540,{name:'dance',t:g0-.1,out:ch-.1,max:143,map:t=>(t-g0)*18.5}); ev(g0-.15,'whoosh');
  scene('song',g0,ch+.4,s=>{
    add('abs','','left:0;top:620px;width:1920px;height:460px;background:linear-gradient(#0b0d1400,#0b0d14d0)',s);const cr=add('abs','Song: ElevenLabs Music','right:96px;top:60px;font-size:36px;color:#fffc',s);
    [SONG.slice(0,5),SONG.slice(5)].forEach((l,k)=>{const e=add('abs big','',`left:0;top:840px;font-size:120px;color:#fff;text-shadow:0 6px 40px #000a;white-space:pre`,s);const q=l.map(([w],i)=>{const c=document.createElement('span');c.textContent=(i?' ':'')+w;e.append(c);return c});e.style.left=(1920-wide(e))/2+'px';
      l.forEach(([w,a],i)=>{const b=q[i].getBoundingClientRect(),off=i?14:0,nx=l[i+1]?.[1]??a+.8;go(g0+a-(i||k?Math.min(.3,(a-(l[i-1]?.[1]??a-.5))*.8):.0),i||k?Math.min(.3,(a-(l[i-1]?.[1]??a-.5))*.8):.25,b.left+off+(b.width-off)/2,806,28,i?70:120,lin)});e._a=k?g0+SONG[5][1]-.45:g0-.05;e._b=k?ch-.55:g0+SONG[5][1]-.6;e._w=l.map((x,i)=>[q[i],g0+x[1]]);(s._l??=[]).push(e)});
    return t=>{show(cr,t,g0+.3,ch-.5);cr.style.opacity*=.8;s._l.forEach(e=>{show(e,t,e._a,e._b,{d:.3,od:.25});e._w.forEach(([q,a])=>q.style.opacity=t>=a-.03?1:.45)})}});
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
    const md=add('abs','<svg width=320 height=430 viewBox="0 0 320 430"><path d="M96 0h54l22 150h-46Z" fill="#e4311f"/><path d="M224 0h-54l-22 150h46Z" fill="#b01c0d"/><circle cx=160 cy=270 r=138 fill="#cf9738"/><circle cx=160 cy=270 r=122 fill="#e9bd59"/><circle cx=160 cy=270 r=104 fill=none stroke="#cf9738" stroke-width=5 /><path d="M112 318V222l96 96V222" fill=none stroke="#a8741d" stroke-width=17 stroke-linecap=round stroke-linejoin=round /></svg>','left:1450px;top:0;transform-origin:50% 0',s),ml=add('abs lab','Nobel Prize in Chemistry, 2024','left:1338px;top:470px;color:#fff',s);ev(nb+.1,'done');
    const mail=add('abs paper card','','left:930px;top:250px;width:850px;height:620px',s);mail.innerHTML='<div class=abs style="left:50px;top:44px;font-size:42px"><span style="opacity:.5">To</span>&nbsp; the landlord</div><div class=abs style="left:50px;top:114px;font-size:42px"><span style="opacity:.5">Subject</span>&nbsp; the boiler</div><div class=abs style="left:50px;right:50px;top:186px;height:3px;background:#17191c1f"></div><div class="abs code" style="left:50px;top:222px;width:760px;white-space:pre-wrap;word-break:break-all;font-size:44px;line-height:66px"></div>';
    const tx=mail.lastChild,full='Dear MVLSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFPTTKTYFPHF';ev(em-.1,'pop');for(let i=0;i<10;i++)ev(em+.35+i*.16,'key');
    return t=>{const p=P(t,sh-.3,2.2,lin),o=P(t,tr-.4,.35,io),I0=P(t,fo-.1,.7);g.clearRect(0,0,1920,1080);g.globalAlpha=1-o;const q=[];for(let i=0;i<N;i++)q.push([...pt(i,t,p),i]);
      g.lineCap='round';g.lineWidth=9;for(let i=1;i<N;i++){if(i/N>I0)break;const d=cl(.75-q[i][2]/700,.25,1);g.strokeStyle=`rgba(255,255,255,${.42*d})`;g.beginPath();g.moveTo(q[i-1][0],q[i-1][1]);g.lineTo(q[i][0],q[i][1]);g.stroke()}
      [...q].sort((a,b)=>b[2]-a[2]).forEach(([x,y,z,f,i])=>{if(!i||i/N>I0)return;const r=15*f,d=cl(.8-z/600,.35,1),c=Math.round(250*d);const h=g.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);h.addColorStop(0,`rgb(${c},${c},${c})`);h.addColorStop(1,`rgb(${c*.72|0},${c*.72|0},${c*.7|0})`);g.fillStyle=h;g.beginPath();g.arc(x,y,r,0,7);g.fill()});g.globalAlpha=1;
      show(a,t,L('alphafold')-.15,tr-.4);const mo=P(t,em-.4,.35,io),mi=P(t,nb-.2,.8,back);put(md,cl((t-nb+.2)/.1)*(1-mo),0,-440*(1-mi)-60*mo,1,Math.sin((t-nb)*2.4)*7*Math.exp(-(t-nb)*.6));show(ml,t,nb+.25,em-.4);
      show(mail,t,em-.2,tr-.4,{dy:80});tx.textContent=full.slice(0,Math.floor(cl((t-em-.3)/1.7)*full.length))}});
  /* ── the same trick ───────────────────── */
  const K=(w,n)=>W('trick',w,n), pr=K('practise');
  scene('trick',tr-.3,be+.3,s=>{
    const ic=ICONS.map((x,i)=>{const e=add('abs',`<svg width=240 height=240 viewBox="0 0 160 160">${x}</svg>`,`left:${285+i*370}px;top:400px`,s);ev(tr-.05+i*.16,'tick');return e});
    go(tr-.4,.5,220,520,24,60);go(tr+.12,.75,1700,520,24,260);
    const [,w]=word(s,'Practise. Then guess',{size:176,y:420,color:'#fff',t:pr,b:be-.35});
    return t=>{ic.forEach((e,i)=>pop(e,t,tr-.1+i*.16,pr-.4));w(t)}});
  /* ── who is best at what ──────────────── */
  const U=(w,n)=>W('best',w,n), J=[['Words','GPT, Claude, Gemini'],['Code','Codex, Claude Code, Antigravity'],['Pictures','ChatGPT Images, Nano Banana'],['Video','Seedance, Kling'],['Songs','Suno'],['Voices','ElevenLabs'],['Chess','AlphaZero'],['Proteins','AlphaFold']];
  scene('best',be-.3,su+.3,s=>{
    const kn=U('knowing'),cg=U('changes'),jb=U('jobs'),nn=U('names'),y=i=>150+i*98,X=250,X2=760;
    const r=J.map(([j,n],i)=>{const a=add('abs big',j,`left:${X}px;top:${y(i)}px;font-size:72px;color:#fff;transform-origin:0 50%`,s),b=add('abs',n,`left:${X2}px;top:${y(i)+8}px;font-size:54px;font-weight:420;color:#ffffffa8;white-space:nowrap;transform-origin:0 50%`,s),l=add('abs','',`left:${X2-14}px;top:${y(i)+38}px;width:${wide(b)+28}px;height:8px;border-radius:4px;background:${RED};transform-origin:0 50%`,s);ev(kn-.3+i*.17,'tick');return{a,b,l,at:kn-.45+i*.17}});
    go(be-.2,.45,X-60,y(0)+38,22,80);path(kn-.35,1.4,k=>({x:X-60,y:y(0)+38+k*98*7,r:22}));go(cg-.2,.5,X2-70,y(0)+38,22,120);go(cg+.35,1.3,X2-70,y(7)+38,22,0);go(jb-.4,.45,X-60,y(0)+38,24,140);go(nn-.3,.2,X2-30,y(0)+38,20,40);go(nn-.08,.55,X2-30,y(7)+38,20,0,lin);ev(cg,'whoosh2');ev(nn,'wrong');
    return t=>{const o=su-.4;r.forEach((q,i)=>{show(q.a,t,q.at,o,{dx:-30,dy:0});show(q.b,t,q.at+.12,o,{dx:-30,dy:0});const c=t-cg-.35-i*.186,w=c>0&&t<nn?Math.exp(-c*3)*Math.sin(c*22)*14:0;if(w)q.b.style.transform+=` translateX(${w}px) skewX(${w*-.6}deg)`;const h=P(t,jb-.15+i*.03,.35,back)*(t>jb-.2?1:0),d=P(t,nn+i*.07-.08,.3,io);q.a.style.transform+=` scale(${1+.14*h})`;q.b.style.opacity*=1-.62*d;q.l.style.transform=`scaleX(${d})`;q.l.style.opacity=d?(1-P(t,o,.35,io)):0})}});
  /* ── the ones that talk, and why ──────── */
  const Y=(w,n)=>W('sum',w,n), rs=Y('reason'), na=Y('naturally'), fi=Y('fine');
  scene('sum',su-.35,rs+.6,s=>{
    const ic=ICONS.map((x,i)=>add('abs',`<svg width=240 height=240 viewBox="0 0 160 160">${x}</svg>`,`left:${285+i*370}px;top:400px;transform-origin:50% 50%`,s)),at=[Y('companies'),Y('companies')+.3,Y('chess'),Y('proteins')],lm=Y('language')-.1;
    at.forEach((a,i)=>{ev(a,'tick');go(a-.25,.36,[1,0,2,3].indexOf(i)>=0?405+i*370:0,360,22,i?70:140)});
    const [,w]=word(s,'Language models',{size:190,y:430,color:'#fff',t:lm+.35,b:rs-.05,arc:190});ev(Y('everybody'),'whoosh2');
    return t=>{const f=P(t,Y('everybody')-.2,.8,io);ic.forEach((e,i)=>{pop(e,t,at[i]-.12,i?Y('everybody')+.1:lm-.2);if(!i)e.style.transform+=` translate(${555*f}px,${-20*f}px) scale(${1+.5*f})`});w(t)}});
  enter('ink','steps',rs+.35,[151,880,36],[1443,466,35],th3-.45,{zoom:0,max:168,map:t=>(t-na+.1)*41});for(let i=0;i<5;i++)ev(na+.3+i*.42,'tick');
  scene('steps',rs+.7,th3+.2,s=>{
    const q=[['. . .',350,560,Y('what')],['Woof.',640,462,Y('what')+.35],['Ook.',900,378,Y('what')+.7],['We have poetry.',1130,262,Y('ahead')]].map(([x,l,tp,a])=>{const e=add('abs bub paper',x,`left:${l}px;top:${tp}px;height:92px;line-height:88px;border-radius:46px;padding:0 38px;font-size:44px;transform-origin:20% 100%`,s);ev(a,'pop');return[e,a]});
    const h=add('abs bub paper','Hello.',`left:1480px;top:316px;height:92px;line-height:88px;border-radius:46px;padding:0 38px;font-size:44px;transform-origin:0 100%`,s);ev(fi+.05,'pop');
    return t=>{q.forEach(([e,a])=>pop(e,t,a-.12,na-.25));pop(h,t,fi-.05,th3-.4)}});
});
