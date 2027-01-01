chapters.push(()=>{
  /* ── hook ─────────────────────────────── */
  const h0=W('hook','what'), c0=S('jobs')-.45;
  ground('white',0,0,0,0,{name:'chat',t:0,out:c0-.3,filter:'brightness(1.12)'}); hide(-1,c0-.3);
  scene('hook',0,c0+.3,s=>{const a=add('abs c big','What is an AI actually doing?','top:150px;font-size:118px',s);return t=>{show(a,t,h0-.12,c0-.4)}});
  /* ── there are thousands of others ────── */
  const j0=S('jobs'), sp=S('special'), ra=S('kinds'), al=S('alike'), J=(w,n)=>W('jobs',w,n);
  open('ink',j0-.35,960,400,30); label(j0+.1,'Many kinds of AI','#fff',1.6);
  scene('swarm',j0-.3,sp+.4,s=>{
    const cv=document.createElement('canvas');cv.width=1920;cv.height=1080;cv.style.cssText='position:absolute;left:0;top:0';s.append(cv);const g=cv.getContext('2d');
    const IC=['M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H11l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z','M3 4h18v16H3ZM6 17h12l-4-6-3 4-2-2Z','M6 3l15 9-15 9Z','M9 3l11-2v14a3.2 3.2 0 1 1-2-3V6l-7 1.500v10.500a3.2 3.2 0 1 1-2-3Z','M12 2a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4ZM5 11h2a5 5 0 0 0 10 0h2a7 7 0 0 1-6 6.900V21h4v2H7v-2h4v-3.100A7 7 0 0 1 5 11Z','M9 2h6v7h7v6h-7v7H9v-7H2V9h7Z','M12 1a8 8 0 0 1 8 8c0 6-8 14-8 14S4 15 4 9a8 8 0 0 1 8-8ZM12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z','M7 19a5 5 0 0 1-.5-10A7 7 0 0 1 20 11a4 4 0 0 1-1 8Z','M2 2h10v10H2ZM12 12h10v10H12Z','M13 1L4 14h6l-1 9 9-13h-6Z','M3 12l3-6h12l3 6v6h-3a2 2 0 0 1-4 0h-4a2 2 0 0 1-4 0H3Z','M3 21C2 9 9 3 21 3c0 12-6 19-15 15l-3 3Z'].map(d=>new Path2D(d));
    const on=J('depends'),th=J('thousands'),bu=J('each'),kn=J('built'),C=88,NX=17,NY=10;
    go(on-.35,.45,1210,360,46,80);ev(j0+.05,'pop');path(th-.35,1.7,k=>{const z=mix(9,.72,io(k));return{x:960+27.8*z,y:540-20*z,r:Math.max(5,5.1*z)}});ev(th-.2,'whoosh');ev(bu,'whoosh2');
    const [,w]=word(s,'Each built for a job',{size:176,y:440,color:'#fff',t:kn,b:sp-.45,arc:170});
    return t=>{const z=mix(9,.72,P(t,th-.35,1.7,io)),o=P(t,sp-.45,.35,io),d=P(t,kn-.1,.5,io),i0=P(t,j0+.05,.45,back),ap=P(t,th-.4,.6,lin);g.clearRect(0,0,1920,1080);
      for(let y=-NY;y<=NY;y++)for(let x=-NX;x<=NX;x++){const me=!x&&!y,X=960+x*C*z,YY=540+y*C*z;if(X<-300||X>2220||YY<-300||YY>1380)continue;const n=(y+NY)*(2*NX+1)+x+NX,k=me?0:1+Math.floor(rnd(n)*11),wv=Math.exp(-((((t-bu-.1)*1500-Math.hypot(X-960,YY-540))/190)**2));
        g.globalAlpha=(me?i0>0?1:0:ap*mix(.34,.72,rnd(n+.5))+wv*.5)*(1-o)*(1-.86*d);g.save();g.translate(X,YY);const q=z*2.05*(me?mix(.8,1,i0):1+.25*wv);g.scale(q,q);g.translate(-12,-12);g.fillStyle='#fff';g.fill(IC[k],'evenodd');g.restore()}
      g.globalAlpha=1;w(t)}});
  /* ── chess ────────────────────────────── */
  const H=(w,n)=>W('special',w,n), pl=H('plays'), ov=H('overtaken'), fo=H('alphafold');
  // a real game, drawn in 3D (chess/scene.py): the dot is Black's queen, and after eight moves it is mate. The clip runs at its own speed,
  // and the dot hits 4.75 s in, on "overtaken"
  const cs=Math.round((ov+.14-4.75)*30)/30, MV=[0.5, 0.86, 1.22, 1.58, 1.94, 2.32, 3.18];
  enter('ink','chess',sp-.35,[1129.5, 389.6, 37.5],[834.5, 685.7, 43.3],fo-.35,{map:now=>Math.round((now-cs)*30),max:209,arc:180});MV.forEach(m=>ev(cs+m+.36,'tick'));ev(cs+4.75,'pop');[.3,.62,.8,1.05].forEach(d=>ev(cs+4.75+d,'tick'));
  scene('chess',sp,fo+.2,s=>{
    const a=add('abs big','AlphaZero','left:120px;top:96px;font-size:130px;color:#fff',s),b=add('abs lab','Google DeepMind, 2017','left:126px;top:244px;font-size:44px;color:#fff',s),c=add('abs','','right:120px;top:800px;text-align:right;color:#fff',s);
    c.innerHTML='<div class=big style="font:600 104px Mono;letter-spacing:-.05em">0</div><div class=lab style="margin-top:12px;font-size:44px">games against itself, in training</div>';const n=c.firstChild;ev(sp,'pop');ev(ov+.9,'done');
    return t=>{show(a,t,sp-.1,fo-.4);show(b,t,sp+.25,fo-.4);show(c,t,H('taught')-.15,fo-.4);n.textContent=Math.round(44e6*P(t,H('taught')-.1,ov-H('taught'),x=>x*x*x)).toLocaleString('en-US')}});
  /* ── proteins, and two terrible emails ── */
  const sh=H('shape'), nb=H('nobel'), em=H('neither');
  ground('ink',fo-.1,0,0,0);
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
  /* ── one field after another, and everybody wants the top step ── */
  const R=(w,n)=>W('kinds',w,n), nn=R('googles')-.12, im0=R('images')-.1, by=R('banana'), sr=R('serious'), pe=R('serious',2), oR=al-.45;
  // the same paper podium twice: empty, and with the winner
  const TOP=[1300,642],SECOND=[1035,738],THIRD=[1560,780],seat=[SECOND[0],SECOND[1]-41,42];
  go(ra-.8,.44,640,860,44,120);ground('ink',ra-.35,1,640,860,{name:'podium',t:ra-.35,out:nn+1.1,map:()=>0,max:0});ev(ra-.35,'whoosh');
  go(nn-.62,.5,...seat,150);ground('ink',nn-.12,.85,seat[0],seat[1],{name:'tie',t:nn-.12,out:oR,max:110,map:track([[nn-.12,0],[by+.1,19],[sr-.12,64],[pe-.05,84],[pe+.75,98],[oR+.4,108]])});ev(nn-.12,'whoosh');ev(by+.2,'whoosh2');ev(sr-.2,'pop');ev(pe+.05,'pop');
  // serious people: the dot has dressed for it too
  const dt=add('abs','<svg width=200 height=200 viewBox="0 0 200 200" style="overflow:visible"><clipPath id=dtc><circle cx=100 cy=100 r=99.500 /></clipPath><path d="M-6 86Q100 128 206 86V112Q100 160 -6 112Z" fill="#efece5" clip-path="url(#dtc)"/><path d="M89 134h22l15 54-26 24-26-24Z" fill="#17191c"/><path d="M100 118L46 104L60 150Z" fill="#fff"/><path d="M100 118L154 104L140 150Z" fill="#fff"/><path d="M82 112h36l-8 27H90Z" fill="#343a42"/></svg>','left:0;top:0;width:200px;height:200px;transform-origin:50% 55%',dot);
  draws.push(t=>{const on=t>pe-.15&&t<oR;dt.style.visibility=on?'visible':'hidden';if(on){const k=P(t,pe-.12,.45,back),z=P(t,oR-.3,.22,io);dt.style.opacity=cl((t-pe+.12)/.12)*(1-z);dt.style.transform=`translateY(${-50*(1-k)}px) scale(${mix(.5,1,k)})`}});
  scene('kinds',ra-.2,oR+.5,s=>{
    const fs=['Weather','Medicine','Music','Translation','Driving','Voices','Games'],f0=R('every')-.1,f1=R('like')-.2,st=(f1-f0)/fs.length,vi=R('like')-.1;
    const T=(x,a,b,z=150)=>{const e=add('abs big',x,`left:120px;top:${540-z}px;font-size:${z}px;color:#fff`,s);return[e,a,b]};
    const ti=[...fs.map((x,i)=>T(x,f0+i*st,i<fs.length-1?f0+(i+1)*st-.06:vi-.1,132)),T('Video',vi,im0-.25,190)],im=T('Images',im0,oR,190);
    const sb=add('abs lab','Every field has its own race','left:126px;top:560px;font-size:46px;color:#fff',s),nb=add('abs lab','Nano Banana, from Google','left:130px;top:560px;font-size:48px;color:#fff',s);
    // three cards that will not stay on their step
    const C=[['Seedance','ByteDance'],['Kling','Kuaishou'],['Muse','Meta']].map(([n,c])=>{const e=add('abs paper','<div class=bl><div class=abs style="left:34px;top:44px;width:150px;height:24px;border-radius:12px;background:#17191c30"></div><div class=abs style="left:34px;top:88px;width:96px;height:16px;border-radius:8px;background:#17191c1c"></div></div>'+`<div class=nm><div class="abs big" style="left:0;width:236px;text-align:center;top:34px;font-size:52px">${n}</div><div class=abs style="left:0;width:236px;text-align:center;top:94px;font-size:32px;font-weight:440;opacity:.62">${c}</div></div>`,'left:-118px;top:-150px;width:236px;height:150px;border-radius:22px;transform-origin:50% 100%',s);return{e,bl:e.querySelector('.bl'),nm:e.querySelector('.nm'),k:[]}});
    const SL=[TOP,SECOND,THIRD],say=[R('seedance'),R('kling'),R('muse')-.05];let st0=[1,0,2];const mv=(t,to)=>{C.forEach((c,i)=>{if(!c.k.length||c.k.at(-1)[1]!=to[i])c.k.push([t,to[i]])});st0=to;ev(t+.3,'tick')};
    mv(f0-.1,[1,0,2]);const perm=[[0,1,2],[2,1,0],[2,0,1],[1,0,2],[1,2,0],[0,2,1]];for(let i=1;i<fs.length;i++)mv(f0+i*st-.12,perm[i-1]);
    mv(say[0]-.2,[0,1,2]);mv(say[1]-.2,[1,0,2]);mv(say[2]-.2,[2,1,0]);mv(R('video')+.1,[0,2,1]);ev(im0,'pop');
    // the dot keeps an eye on it
    [0,1,2].forEach(i=>go(f0+.5+i*1.25,.5,640+(i%2?-46:46),860,44,26));
    const sh=add('abs','','left:-50px;top:-12px;width:100px;height:24px;border-radius:50%;background:radial-gradient(closest-side,#000000a0,#0000)',s);
    return t=>{ti.forEach(([e,a,b],i)=>show(e,t,a,b,i<fs.length?{dy:46,d:.22,od:.16,oy:-46,s:1}:{dy:46,d:.4}));show(im[0],t,im[1],im[2],{dy:46,d:.4});show(sb,t,f0+.5,im0-.25);sb.style.opacity*=.75;show(nb,t,nn+.3,oR);nb.style.opacity*=.85;
      C.forEach((c,i)=>{let x=SL[c.k[0][1]][0],y=SL[c.k[0][1]][1],r=0;for(const[a,to]of c.k){const k=P(t,a,.34,io);if(k<=0)break;const X=SL[to][0],Y=SL[to][1];r=(X-x)*.03*Math.sin(Math.PI*k);y=mix(y,Y,k)-(X!=x?90:0)*Math.sin(Math.PI*k);x=mix(x,X,k)}
        const i0=P(t,f0-.1+i*.07,.45,back),o=P(t,im0-.1+i*.05,.34,io);put(c.e,cl((t-f0+.1-i*.07)/.14)*(1-o),x+(x-1300)*.6*o,y-60*(1-P(t,f0-.1+i*.07,.35))+260*o*o,mix(.8,1,i0),r+(x<1300?-24:24)*o);const n=P(t,say[i]-.1,.16);c.bl.style.opacity=1-n;c.nm.style.opacity=n});
      const d=dotAt(t),on=d.y>840?902:SECOND[1];put(sh,(1-P(t,oR,.25))*(Math.abs(d.y+d.r-on)<80?1:0)*P(t,ra+.3,.3),d.x+10,on,1+.1*(on-d.y-d.r)/40)}});
});
