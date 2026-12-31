chapters.push(()=>{
  /* ── how much on its own? ─────────────── */
  // where the ball lies in the clip, and its frames: at the slot, still waiting, letter gone, flag up
  const MAIL={from:[401,813,64],to:[881,720,56],f:[34,68,95,110]};
  const y0=S('okay'), t0=S('team'), K=(w,n)=>W('okay',w,n), mA=K('app',2)-.2, mE=t0-.8, GO='#2f9e6b';
  const pill=(ask,css,par)=>add('abs mid',ask?'Ask me first':`<svg width=40 height=40 viewBox="0 0 50 50" style="margin-right:16px"><path d="M8 27l12 12 23-27" fill=none stroke="#fff" stroke-width=7 stroke-linecap=round stroke-linejoin=round /></svg>Go ahead`,`height:96px;padding:0 42px;border-radius:48px;font-size:48px;font-weight:560;white-space:nowrap;background:${ask?SUN:GO};color:${ask?INK:'#fff'};${css}`,par);
  open('white',y0-.35,960,700,50);
  scene('okay',y0-.3,mA+.7,s=>{
    const up=K('up'),wh=K('when'),mo=K('more'),[,w]=word(s,'Up to you',{size:290,y:370,t:up,b:wh-.4,arc:170});
    const pn=add('abs paper card','','left:260px;top:160px;width:1400px;height:790px',s);add('abs big','Email','left:70px;top:66px;font-size:96px',pn);const qn=add('abs lab','What may it do on its own?','left:366px;top:98px;font-size:50px',pn);
    const IC=['<circle cx=66 cy=66 r=42 fill=none stroke="#17191c" stroke-width=12 /><path d="M98 98l38 38" stroke="#17191c" stroke-width=14 stroke-linecap=round />','<path d="M28 132l8-36 70-70a14 14 0 0 1 20 0l8 8a14 14 0 0 1 0 20l-70 70Z" fill=none stroke="#17191c" stroke-width=12 stroke-linejoin=round /><path d="M92 40l28 28" stroke="#17191c" stroke-width=12 />','<path d="M16 76L146 18l-42 126-28-52Z" fill=none stroke="#17191c" stroke-width=12 stroke-linejoin=round /><path d="M76 92l70-74" stroke="#17191c" stroke-width=10 />'];
    const R=[['Look things up',K('looking'),K('ahead')],['Write a draft',K('writing'),K('ahead',2)],['Send it',K('sending'),K('ask')]].map(([n,a,b],i)=>{const y=228+i*178,r=add('abs',`<svg class=abs style="left:44px;top:34px" width=84 height=84 viewBox="0 0 160 160">${IC[i]}</svg><div class=abs style="left:176px;top:38px;font-size:62px;font-weight:500;white-space:nowrap">${n}</div>`,`left:50px;top:${y}px;width:1300px;height:152px;border-radius:30px;background:#17191c0a`,pn),k=pill(i==2,'right:28px;top:28px',r),q=k.getBoundingClientRect();
      ev(a,'pop');ev(b,i==2?'pop':'done');go(b-.34,.38,q.left-44,q.top+48,24,i?70:120);return[r,k,a,b]});
    go(wh-.35,.5,1620,190,28,130);ev(wh-.1,'pop');
    return t=>{w(t);pop(pn,t,wh-.2,mA+.35,{s:.92});show(qn,t,K('choose')-.9);qn.style.opacity*=.62;const f=P(t,mo-.15,.4,io);R.forEach(([r,k,a,b],i)=>{show(r,t,a-.12,1e9,{dy:20});r.style.opacity*=1-(i<2?.72*f:0);pop(k,t,b-.1);r.style.boxShadow=i==2?`0 0 0 ${5*f}px ${SUN}`:'none'})}});
  // the letter waits at the mailbox until you say yes
  const pr=K('send'); enter('white','mail',mA,MAIL.from,MAIL.to,mE,{zoom:0,filter:'brightness(1.07)',arc:60,max:MAIL.f[3],map:track([[K('itself')-.05,0],[K('waits')+.35,MAIL.f[0]],[pr,MAIL.f[1]],[pr+1.15,MAIL.f[2]],[pr+1.85,MAIL.f[3]]])});
  scene('mail',mA+.3,t0,s=>{
    const wa=K('waits'),wr=K('writes'),em=K('email',2),py=K('press'),li=K('little');
    const rd=add('abs bub ik','Ready when you are.','left:250px;top:330px;height:124px;line-height:120px;border-radius:62px;padding:0 50px;font-size:54px;transform-origin:20% 100%',s);ev(wa+.3,'pop');
    const cd=add('abs paper card','<div class=abs style="left:52px;top:42px;font-size:44px;font-weight:440;color:#17191c90;white-space:nowrap">To&ensp;<span style="color:#17191c;font-weight:560">Nora</span></div><div class=abs style="left:52px;right:52px;top:112px;height:3px;background:#17191c1c"></div>','left:180px;top:120px;width:740px;height:440px',s),ln=['Hi Nora,','Tuesday at ten is perfect.','See you then!'].map((x,i)=>{const a=wr+.05+i*.36;for(let k=0;k<3;k++)ev(a+k*.1,'key');return[add('abs',x,`left:52px;top:${138+i*66}px;font-size:50px;font-weight:460;white-space:nowrap`,cd),a]});
    const bt=add('abs mid','Send','right:44px;bottom:34px;width:200px;height:88px;border-radius:44px;font-size:48px;font-weight:580;color:#fff',cd);ev(wr-.2,'pop');ev(py-.2,'pop');ev(pr+.02,'tick');ev(pr+.1,'whoosh2');ev(pr+1.75,'done');
    const c2=add('abs paper card','<div class="abs big" style="left:52px;top:52px;font-size:72px">Replies to Nora</div>','left:180px;top:150px;width:640px;height:300px',s),p1=pill(1,'left:52px;top:160px',c2),p2=pill(0,'left:52px;top:160px',c2),kn=K('know');ev(kn,'pop');ev(li+.05,'done');
    return t=>{pop(rd,t,wa+.28,wr-.45);pop(cd,t,wr-.28,pr+.75,{s:.9});ln.forEach(([e,a])=>e.style.clipPath=`inset(-10px ${100-100*cl((t-a)/.34)}% -10px 0)`);pop(bt,t,py-.25);const c=t>pr&&t<pr+.3?Math.sin((t-pr)/.3*Math.PI):0;bt.style.transform+=` scale(${1-.12*c})`;bt.style.background=t>pr+.05?GO:INK;
      pop(c2,t,kn-.15,t0-.75,{s:.9});pop(p1,t,kn-.05,li-.05);pop(p2,t,li)}});
  /* ── a team ───────────────────────────── */
  const T_=(w,n)=>W('team',w,n), z0=S('schedule'), Z=(w,n)=>W('schedule',w,n), h0=S('check');
  open('ink',t0-.35,960,300,60);
  scene('team',t0-.3,z0+.2,s=>{
    const X=[330,750,1170,1590],Y=690,su=T_('subagents'),ea=T_('each'),rp=T_('reports'),cl2=T_('clean'),job=['Research','Write','Check','Pictures'];
    const h=add('abs big','Subagents','left:0;width:1920px;text-align:center;top:70px;font-size:110px;color:#fff',s);ev(su,'pop');
    const ln=add('abs','<svg width=1920 height=1080>'+X.map(x=>`<path d="M960 330 C 960 480, ${x} 440, ${x} ${Y-150}" fill=none stroke="#fff" stroke-opacity=.32 stroke-width=6 pathLength=1 stroke-dasharray="1 1"/>`).join('')+'</svg>','left:0;top:0',s),lp=[...ln.querySelectorAll('path')];
    const ds=X.map((x,i)=>{const e=add('abs paper card','',`left:${x-180}px;top:${Y-60}px;width:360px;height:250px`,s);const n=add('abs big',job[i],'left:0;width:360px;text-align:center;top:150px;font-size:58px',e),b=add('abs ball','',`left:-34px;top:-34px;width:68px;height:68px`,s),k=add('abs',tick('#2f9e6b',64),'left:318px;top:-24px',e);ev(T_('call')+i*.14,'tick');ev(rp+.55+i*.12,'done');
      const br=[0,1,2].map(j=>add('abs','',`left:46px;top:${48+j*30}px;height:12px;border-radius:6px;background:#17191c2e;transform-origin:0 50%;width:${[268,220,150][j]}px`,e));return{e,n,b,k,br,x}});
    const bj=add('abs c big','One big job','top:420px;font-size:170px;color:#fff',s);
    return t=>{show(bj,t,T_('big')-.05,T_('call')-.35);const o=P(t,z0-.45,.35,io);show(h,t,su-.15,z0-.45);ds.forEach((d,i)=>{const a=T_('call')-.15+i*.14,u=P(t,a,.7,io),r=P(t,rp-.1+i*.12,.6,io);
      pop(d.e,t,Math.max(a+.25,0),z0-.45);const q=u-r,x=mix(960,d.x,q),y=mix(300,Y-110,q)-60*Math.sin(Math.PI*u)*(1-r);put(d.b,u>0&&r<1?1-o:0,x,y+Math.sin(t*5+i*1.7)*4*(u>=1&&!r?1:0),mix(.6,1,u)*(1-.4*r));
      lp[i].style.strokeDashoffset=1-u;lp[i].style.opacity=u?1-o:0;show(d.n,t,ea-.1+i*.12,1e9,{dy:14});pop(d.k,t,rp+.5+i*.12);
      d.br.forEach((e,j)=>{const p=P(t,ea+.4+i*.15+j*.5,.7,io);e.style.transform=`scaleX(${p})`})})}});
  /* ── on a schedule ────────────────────── */
  scene('schedule',z0-.25,h0+.2,s=>{
    const mo=Z('monday'),sv=Z('seven'),sl=Z('sales'),rd=Z('ready'),mb=Z('more');
    const c=add('abs paper card','','left:260px;top:210px;width:620px;height:660px;overflow:hidden',s);c.innerHTML=`<div class=abs style="left:0;top:0;width:620px;height:150px;background:${RED}"></div><div class="abs" style="left:0;width:620px;text-align:center;top:44px;font-size:62px;font-weight:560;color:#fff">Every Monday</div><div class="abs" style="left:0;width:620px;text-align:center;top:300px;font:560 190px Mono;letter-spacing:-.08em"></div>`;const ck=c.lastChild;
    const r=add('abs paper card','<div class="abs big" style="left:54px;top:46px;font-size:62px">Sales figures</div>','left:990px;top:210px;width:670px;height:470px',s),b=[190,130,240,170,280].map((h,i)=>add('abs','',`left:${60+i*114}px;bottom:44px;width:86px;height:${h}px;border-radius:12px 12px 0 0;background:${i==4?RED:TEAL};transform-origin:50% 100%`,r));
    const y=add('abs bub','You: still in bed','left:990px;top:750px;background:#ffffff24;color:#fff;transform-origin:0 50%',s);
    go(z0-.2,.5,570,210,32,80);go(sl-.35,.45,990+670,210,32,110);ev(mo-.05,'pop');ev(sv+.25,'done');ev(sl-.05,'pop');for(let i=0;i<4;i++)ev(sv-.45+i*.17,'key');
    return t=>{pop(c,t,Z('run')-.1,h0-.4,{s:.9});const m=Math.round(mix(6*60+31,420,P(t,mo,Math.max(.3,sv+.2-mo),io)));ck.textContent=`${String(m/60|0).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;pop(r,t,sl-.15,h0-.4,{s:.9});b.forEach((e,i)=>e.style.transform=`scaleY(${P(t,sl+.1+i*.09,.5,back)})`);pop(y,t,mb-.1,h0-.4)}});
  /* ── still, double-check ──────────────── */
  const C=(w,n)=>W('check',w,n), q0=S('private');
  scene('wrong',h0-.35,q0+.4,s=>{
    const a=C('doublecheck'),wg=C('wrong')-.3,su=C('sure'),b1=add('abs bub me','What’s the capital of Australia?','right:330px;top:270px;transform-origin:100% 100%;background:#434a53',s),b2=add('abs bub paper','Sydney. Absolutely certain.','left:330px;top:470px;transform-origin:0 100%',s),st=add('abs mid','Canberra',`left:900px;top:690px;height:120px;padding:0 50px;color:#fff;background:${RED};border-radius:24px;font-size:76px;font-weight:600`,s),z=E('check')+.05;
    go(a-.2,.5,276,540,28,120);ev(a,'pop');ev(wg,'pop');ev(z,'wrong');go(z-.15,.4,850,750,28,80);
    return t=>{pop(b1,t,a-.15,q0-.45);pop(b2,t,wg-.15,q0-.45);pop(st,t,z-.05,q0-.45,{s:1.6,r:-4})}});

  /* ── think before you paste ───────────── */
  const N=(w,n)=>W('private',w,n), g1=S('git');
  scene('private',q0-.3,g1+.3,s=>{
    const pa=N('paste'),lv=N('leaves'),se=N('settings'),no=N('no'),tr=N('training'),p1=N('passwords',1),p2=N('passwords',2),hm=N('home'),e1=N('in')-.35,e2=p1-.4;
    const bx=add('abs paper','','left:260px;top:440px;width:900px;height:170px;border-radius:85px',s),tx=add('abs','','left:64px;top:50px;font-size:58px;font-weight:460;white-space:nowrap',bx),yc=add('abs lab','Your computer','left:320px;top:350px;color:#fff;font-size:50px',s),cc=add('abs','<svg width=420 height=260 viewBox="0 0 420 260" style="overflow:visible"><path d="M110 230a80 80 0 0 1-6-160 110 110 0 0 1 206-22 92 92 0 0 1-6 182Z" fill="#ffffff20" stroke="#fff" stroke-width=7 /></svg>','left:1330px;top:390px',s),cl1=add('abs lab','Someone else’s','left:1392px;top:680px;color:#fff;font-size:50px',s),fl=add('abs mid paper','customers.xlsx','left:320px;top:480px;height:92px;padding:0 34px;border-radius:46px;font-size:44px;font-weight:540',s);
    go(q0-.2,.5,260+900-84,525,40,80);for(let k=0;k<4;k++)ev(pa-.2+k*.09,'key');ev(lv,'whoosh2');
    const pn=add('abs paper card','<div class="abs big" style="left:60px;top:54px;font-size:84px">Privacy</div>','left:400px;top:250px;width:1120px;height:480px',s),rw=add('abs','<div class=abs style="left:40px;top:44px;font-size:52px;font-weight:500;white-space:nowrap">Use my chats for training</div>','left:60px;top:210px;width:1000px;height:156px;border-radius:30px;background:#17191c0b',pn),tg=add('abs','','right:40px;top:42px;width:136px;height:72px;border-radius:36px',rw),kb=add('abs','','left:8px;top:8px;width:56px;height:56px;border-radius:50%;background:#fff;box-shadow:0 2px 6px #0004',tg);ev(se-.05,'pop');ev(no+.02,'done');go(e1+.1,.5,1480,264,28,120);go(no-.3,.32,400+60+1000-40-100,250+210+78,28,40);go(no+.25,.4,1480,730,28,40);
    const pb=add('abs paper','','left:260px;top:440px;width:900px;height:170px;border-radius:85px',s),ph=add('abs','Message','left:64px;top:50px;font-size:58px;font-weight:440;color:#17191c60',pb),pc=add('abs mid','••••••••',`left:0;top:0;width:430px;height:120px;border-radius:60px;background:${SUN};color:${INK};font-size:70px;letter-spacing:.06em`,s),hs=add('abs','<svg width=420 height=400 viewBox="0 0 420 400"><path d="M30 190L210 40l180 150" fill=none stroke="#fff" stroke-width=26 stroke-linecap=round stroke-linejoin=round /><path d="M78 176v190h264V176L210 66Z" fill="#fff"/><path d="M170 366v-92a40 40 0 0 1 80 0v92Z" fill="#17191c"/></svg>','left:1330px;top:290px',s);
    go(p1-.3,.45,1160,525,46,120);ev(p1,'pop');ev(p1+.42,'wrong');ev(hm,'done');
    return t=>{const full='Here is our customer list';show(bx,t,q0-.05,e1);tx.textContent=full.slice(0,Math.floor(cl((t-pa+.25)/.45)*full.length));show(yc,t,q0+.1,e1);yc.style.opacity*=.7;show(cc,t,lv-.3,e1);show(cl1,t,N('computer')-.1,e1);cl1.style.opacity*=.7;const f=P(t,lv-.05,1.0,io);put(fl,cl((t-pa)/.15)*(1-P(t,e1,.3,io)),mix(560,1070,f)-0,mix(-140,20,f)-170*Math.sin(f*Math.PI)*.6,mix(1,.72,f));
      pop(pn,t,e1+.15,e2,{s:.92});const k=1-P(t,no-.02,.25,io);tg.style.background=k>.5?'#2f9e6b':'#17191c38';kb.style.transform=`translateX(${64*k}px)`;
      const o=g1-.45;show(pb,t,e2+.15,o);show(hs,t,p2-.3,o);const h1=P(t,p1-.25,.65,x=>x*x),h2=P(t,p1+.42,.55),h3=P(t,p2+.05,hm-p2-.05,io);let x=mix(1500,1205,h1)+170*h2,y=465-130*Math.sin(h2*Math.PI)*.6+160*h2;x=mix(x,1325,h3);y=mix(y,480,h3)-120*Math.sin(h3*Math.PI);put(pc,cl((t-p1+.25)/.15)*(1-P(t,hm-.12,.3,io)),x,y,1-.45*h3,14*Math.sin(h2*Math.PI)-6*h2*(1-h3))}});
  /* ── a way back ───────────────────────── */
  const G=(w,n)=>W('git',w,n), g0=S('git'), f0=S('cost'), sv=G('save'), th=G('thursday'), we=G('wednesday'), gh=G('github');
  open('sun',g0-.35,960,540,46);
  scene('git',g0-.3,f0+.3,s=>{
    const [,wb]=word(s,'A way back',{size:230,y:400,t:G('want'),b:G('git')-.3,arc:80});const wd=add('abs big','Git','left:180px;top:120px;font-size:210px',s),w2=add('abs big','GitHub','left:180px;top:120px;font-size:210px',s),X=[340,750,1160,1570],Y=700,D=['Mon','Tue','Wed','Thu'],nt=['First menu','New photos','Prices fixed','“Small tweak”'];
    const ln=add('abs','',`left:${X[0]}px;top:${Y-5}px;width:${X[3]-X[0]}px;height:10px;border-radius:5px;background:#17191c;transform-origin:0 50%`,s);
    const at=[sv-.1,sv+.45,sv+1.0,th-.1],nd=X.map((x,i)=>{const e=add('abs','',`left:${x-30}px;top:${Y-30}px;width:60px;height:60px;border-radius:50%;background:#fff;border:10px solid ${INK}`,s),c=add('abs paper',`<div class="abs big" style="left:28px;top:26px;font-size:40px;color:#17191c80">${D[i]}</div><div class=abs style="left:28px;top:88px;font-size:44px;font-weight:540;white-space:nowrap">${nt[i]}</div>`,`left:${x-160}px;top:${Y-270}px;width:320px;height:180px;border-radius:22px`,s);ev(at[i],i<3?'tick':'wrong');go(at[i]-.25,.32,x,Y,34,i?50:120);return{e,c,a:at[i]}});
    const xx=add('abs',cross(RED,76),`left:${X[3]+100}px;top:${Y-306}px`,s);go(we-.3,.55,X[2],Y,34,160);ev(we+.22,'done');
    // the same line, now shared
    const who=['You','Your colleagues','Your agents'].map((n,i)=>{const w=[G('you',2),G('colleagues'),G('agents')][i],e=add('abs mid paper',n,`left:${[340,770,1250][i]}px;top:880px;height:104px;padding:0 46px;border-radius:52px;font-size:48px;font-weight:520;white-space:nowrap`,s);const c=[340,770,1250][i]+wide(e)/2;ev(w,'pop');return{e,w,c}});
    const wr=add('abs','<svg width=1920 height=1080>'+who.map((q,i)=>`<path d="M${q.c} 884 C ${q.c} 800, ${X[Math.min(i,2)]} 820, ${X[Math.min(i,2)]} ${Y+34}" fill=none stroke="#17191c" stroke-opacity=.55 stroke-width=6 pathLength=1 stroke-dasharray="1 1"/>`).join('')+'</svg>','left:0;top:0',s),wp=[...wr.querySelectorAll('path')];
    return t=>{wb(t);const o=P(t,f0-.45,.35,io);show(wd,t,G('git')-.12,gh-.3);show(w2,t,gh-.15,f0-.45);const p=t<at[1]-.3?0:t<at[2]-.3?P(t,at[1]-.25,.32,io)/3:t<at[3]-.3?(1+P(t,at[2]-.25,.32,io))/3:(2+P(t,at[3]-.25,.32,io))/3,bk=P(t,we-.2,.5,io);ln.style.transform=`scaleX(${mix(p,2/3,t>we-.2?bk:0)})`;ln.style.opacity=1-o;
      nd.forEach((n,i)=>{const g=i==3?bk:0;pop(n.e,t,n.a-.1);n.e.style.opacity*=(1-o)*(1-g);const k=P(t,n.a-.05,.5,back);put(n.c,cl((t-n.a+.05)/.15)*(1-o)*(1-g*.85),0,30*(1-k)+60*g,mix(.8,1,k),i==3?mix(0,7,P(t,th+.25,.4,back)):0)});pop(xx,t,th+.3,we-.1);
      who.forEach((q,i)=>{pop(q.e,t,q.w-.12,f0-.45);const u=P(t,q.w,.4,io);wp[i].style.strokeDashoffset=1-u;wp[i].style.opacity=u?1-o:0})}});

  /* ── the bill ─────────────────────────── */
  const B=(w,n)=>W('cost',w,n), d0=S('made');
  const k0=f0; open('white',k0-.38,960,540,54); label(k0+.1,'The bill');
  scene('cost',k0-.3,d0+.3,s=>{
    const tk=B('tokens'),bt=B('bits'),th=B('thousand'),rd=B('reading'),wr=B('writing'),ds=B('desk'),mp=B('most'),fr=B('free'),tw=B('twenty');
    const [,w]=word(s,'Tokens',{size:280,y:380,t:tk,b:bt-.3,arc:150});
    const parts=[['un',0],['believ',0],['able',1],['bread',1],['prices',1]],cols=['#e4311f','#12393b','#e9bd59','#2b2f35','#b98a2a'];let x=0;
    const row=add('abs','','left:0;top:400px;height:170px',s),pc=parts.map(([p,sp],i)=>{const e=add('abs mid',p,`left:${x}px;top:0;height:170px;padding:0 26px;border-radius:26px;background:${cols[i]};color:${i==2?INK:'#fff'};font-size:98px;font-weight:560;letter-spacing:-.02em`,row);x+=wide(e)+(sp?48:10);ev(bt-.1+i*.12,'tick');return e});row.style.left=(1920-x+48)/2+'px';
    const eq=add('abs c big','1,000 tokens ≈ a page or two','top:660px;font-size:112px',s);ev(th,'pop');
    go(bt-.3,.45,(1920-x+48)/2-44,485,22,80);go(th-.3,.45,(1920-x+48)/2-44,760,22,40);
    // in and out both cost
    const mtr=add('abs paper card','','left:960px;top:240px;width:680px;height:560px',s);add('abs big','The meter','left:56px;top:48px;font-size:72px',mtr);const l=['Reading','Writing'].map((n,i)=>{add('abs',n,`left:58px;top:${180+i*170}px;font-size:52px;font-weight:480`,mtr);const v=add('abs','0',`right:58px;top:${176+i*170}px;font:560 60px Mono;letter-spacing:-.05em`,mtr);return v});
    const pl=Array.from({length:16},(_,i)=>add('abs paper','',`left:${270+rnd(i+3)*330}px;top:${230+rnd(i+8)*330}px;width:210px;height:270px;border-radius:12px;box-shadow:0 8px 22px #0002`,s));pl.forEach((e,i)=>{for(let k=0;k<5;k++)add('abs','',`left:24px;top:${30+k*38}px;width:${70+rnd(i*5+k)*90}px;height:9px;border-radius:5px;background:#17191c24`,e)});
    go(rd-.3,.45,1640,240,28,120);ev(rd,'tick');ev(wr,'tick');ev(ds,'wrong');
    // the plan
    const pr=add('abs big','$20','left:0;width:1920px;text-align:center;top:290px;font-size:330px',s),pm=add('abs c','a month, roughly, for the main plans','top:690px;font-size:60px;font-weight:440;color:#17191cb0',s);const su=add('abs c big','Free','top:320px;font-size:330px',s),sf=add('abs c','is where most people start','top:690px;font-size:60px;font-weight:440;color:#17191cb0',s);ev(fr,'pop');go(tw-.4,.5,1300,570,34,150);go(mp-.3,.5,1330,600,34,120);ev(tw,'done');
    return t=>{w(t);const o1=P(t,rd-.45,.35,io);pc.forEach((e,i)=>{const k=P(t,bt-.15+i*.12,.45,back);put(e,cl((t-bt+.15-i*.12)/.12)*(1-o1),0,40*(1-k)-20*o1,mix(.7,1,k))});show(eq,t,th-.12,rd-.45);
      pop(mtr,t,rd-.15,mp-.4,{s:.92});const n1=Math.round(41870*P(t,rd,ds-rd+.6,x=>x*x)),n2=Math.round(312*P(t,wr,.8));l[0].textContent=n1.toLocaleString('en-US');l[1].textContent=n2;l[0].style.color=t>ds?RED:INK;
      const o2=P(t,mp-.4,.35,io);pl.forEach((e,i)=>{const a=rd-.1+i*(ds-rd)/16,k=P(t,a,.4);put(e,cl((t-a)/.1)*(1-o2),0,-200*(1-k),1,(rnd(i)-.5)*34)});
      show(su,t,fr-.15,W('cost','the',3)-.25);show(sf,t,fr+.1,W('cost','the',3)-.25);show(pr,t,tw-.15,d0-.4);show(pm,t,tw+.35,d0-.4)}});
  /* ── how this film was made ───────────── */
  const D=(w,n)=>W('made',w,n), m0=S('map');
  scene('made',d0-.3,m0+.3,s=>{
    const me=D('message'),fa=D('facts'),sc0=D('script'),co=D('code'),pa=D('paper'),mu=D('music'),vo=D('voice',1),ye=D('yes'),he=D('hello');
    const ph=add('abs','','left:250px;top:130px;width:430px;height:820px;border-radius:64px;background:#17191c;box-shadow:0 40px 90px #0004',s);add('abs','','left:16px;top:16px;width:398px;height:788px;border-radius:50px;background:#f7f5f1',ph);const mb=add('abs bub me','I’d like a video that explains AI','left:44px;top:330px;width:340px;white-space:normal;height:auto;font-size:44px;line-height:1.25;padding:28px 34px;border-radius:44px;transform-origin:100% 100%',ph),ac=add('abs lab','An agent in the cloud','left:806px;top:140px;font-size:46px',s);
    const li=[['Checked the facts',fa],['Wrote the script',sc0],['Drew it in code',co]].map(([x,a],i)=>{const e=add('abs paper',`${tick('#12393b',58)}<span style="margin-left:30px">${x}</span>`,`left:800px;top:${230+i*200}px;width:860px;height:150px;border-radius:30px;display:flex;align-items:center;padding:0 46px;font-size:64px;font-weight:540;letter-spacing:-.02em`,s);ev(a,'tick');go(a-.3,.42,1660,230+i*200,24,i?40:140);return[e,a]});
    ev(me-.1,'pop');go(d0-.2,.5,680,460,28,120);
    // what came from Higgsfield
    const im=['makers','laptop','doors'].map((n,i)=>{const e=add('abs','<img style="width:100%;height:100%;display:block">',`left:${150+i*500}px;top:${190+(i==1?-60:20)}px;width:660px;height:371px;border-radius:24px;overflow:hidden;box-shadow:0 30px 70px #0004`,s);reel(e.firstChild,n,t=>t>=pa-.4&&t<ye+.3?cl(Math.floor((t-pa+.3-i*.2)*24),0,120):-1);ev(pa-.05+i*.14,'tick');return[e,pa-.15+i*.14,[-4,1,4][i]]});
    const hg=add('abs big','Higgsfield','left:1060px;top:760px;font-size:140px',s);
    const cv=document.createElement('canvas');cv.width=1920;cv.height=1080;cv.style.cssText='position:absolute;left:0;top:0';s.append(cv);const g=cv.getContext('2d');
    ev(D('higgsfield'),'pop');go(pa-.35,.45,1780,180,40,80);go(ye-.4,.5,960,540,120,60);path(ye+.12,m0-.62-ye-.12,k=>{const t=ye+.12+k*(m0-.62-ye-.12);return{x:960,y:540,r:120+env(t)*95}});
    const hl=add('abs c big','Hello.','top:800px;font-size:150px',s);ev(he,'pop');
    return t=>{const o=P(t,pa-.45,.35,io);pop(ph,t,d0-.15,pa-.45,{s:.92});pop(mb,t,me-.2);show(ac,t,D('agent')-.1,pa-.45);ac.style.opacity*=.62;li.forEach(([e,a])=>show(e,t,a-.12,pa-.45));im.forEach(([e,a,r])=>pop(e,t,a,ye-.35,{r}));show(hg,t,D('higgsfield')-.15,ye-.35);show(hl,t,he-.1,m0-.62);
      // music and voice as rings that breathe
      g.clearRect(0,0,1920,1080);if(t>mu-.1&&t<ye-.1){const a=cl((t-mu+.1)/.25)*(1-P(t,ye-.4,.3));g.lineCap='round';g.lineWidth=12;for(let i=0;i<15;i++){const h=24+150*(.25+env(t-i*.045)*.9)*(.6+.4*Math.sin(i*1.3+t*4));g.strokeStyle=i%2?`rgba(23,25,28,${.8*a})`:`rgba(228,49,31,${a})`;g.beginPath();g.moveTo(230+i*48,835-h/2);g.lineTo(230+i*48,835+h/2);g.stroke()}}
      if(t>ye){const a=1-P(t,m0-.62,.3);for(let j=1;j<4;j++){const e=env(t-j*.07);g.strokeStyle=`rgba(228,49,31,${.34*a*e/j*1.6})`;g.lineWidth=7;g.beginPath();g.arc(960,540,120+j*58+e*95,0,7);g.stroke()}}}});

  /* ── the whole map ────────────────────── */
  const M=(w,n)=>W('map',w,n), e0=S('only'), X_=(w,n)=>W('end',w,n);
  enter('white','finale',m0-.42,[948,780,54],[948,780,54],M('put')-.6,{filter:'brightness(1.05)'}); label(m0,'The whole map',INK,3);
  scene('map',M('model')-.6,e0+.4,s=>{
    const bx=250,by=530,X=560,CW=480,Y=i=>150+i*190,p0=M('put')-.58,ct=add('abs c big','Guess the next word','top:110px;font-size:120px',s);
    const IC=['<svg viewBox="0 0 200 180"><rect x=10 y=22 width=180 height=136 rx=18 fill="#17191c"/><rect x=22 y=52 width=156 height=94 rx=8 fill="#fff"/><circle cx=30 cy=37 r=5 fill="#fff8"/><circle cx=46 cy=37 r=5 fill="#fff8"/><rect x=36 y=112 width=128 height=20 rx=10 fill="#17191c22"/></svg>',FOLDER,'<svg viewBox="0 0 160 160"><rect x=24 y=8 width=112 height=144 rx=12 fill="#17191c"/><rect x=46 y=8 width=90 height=144 rx=10 fill="#fff" stroke="#17191c" stroke-width=7 /><path d="M64 50h52M64 80h52M64 110h34" stroke="#17191c" stroke-width=8 stroke-linecap=round /></svg>','<svg viewBox="0 20 200 164"><path d="M20 76h160v88a10 10 0 0 1-10 10H30a10 10 0 0 1-10-10Z" fill="#17191c"/><path d="M66 74V46a14 14 0 0 1 14-14h40a14 14 0 0 1 14 14v28" fill=none stroke="#17191c" stroke-width=13 /><rect x=84 y=104 width=32 height=26 rx=6 fill="#fff"/></svg>','<svg viewBox="0 0 160 130"><path d="M14 118a66 66 0 0 1 132 0" fill=none stroke="#17191c" stroke-width=20 /><circle cx=80 cy=24 r=20 fill="#e4311f"/></svg>'];
    const a=[['app','a chat',M('app'),M('chat')],['folder','an agent',M('folder'),M('agent')],['your notes','works your way',M('like'),M('works')],['tools','searches, books, sends',M('tools'),M('search')],['assistant','keeps track of it all',M('assistant'),M('keeps')]];
    const t1=add('abs big','A model','left:0;top:320px;font-size:88px',s),t2=add('abs lab','guesses the<br>next word','left:0;width:500px;text-align:center;top:668px;font-size:46px;line-height:1.15',s);t1.style.left=bx-wide(t1)/2+'px';
    const ln=add('abs','<svg width=1920 height=1080>'+a.map((q,i)=>`<path d="M${bx+80} ${by} C ${bx+230} ${by}, ${X-170} ${Y(i)}, ${X} ${Y(i)}" fill=none stroke="#17191c" stroke-opacity=.26 stroke-width=8 pathLength=1 stroke-dasharray="1 1"/>`).join('')+'</svg>','left:0;top:0',s),lp=[...ln.querySelectorAll('path')];
    const nd=a.map(([k,v,t1,t2],i)=>{const e=add('abs paper',`<div class=abs style="left:38px;top:28px;font-size:60px;font-weight:460;color:#17191c70">+</div><div class="abs mid" style="left:96px;top:27px;width:84px;height:76px">${IC[i].replace('<svg ','<svg style="width:84px;height:76px" ')}</div><div class=abs style="left:204px;top:32px;font-size:54px;font-weight:520;white-space:nowrap">${k}</div>`,`left:${X}px;top:${Y(i)-65}px;width:${CW}px;height:130px;border-radius:65px;transform-origin:0 50%`,s),q=add('abs mid','=',`left:${X+CW+22}px;top:${Y(i)-50}px;width:60px;height:92px;font-size:64px;font-weight:460;color:#17191c70`,s),n=fit(add('abs big',v,`left:${X+CW+108}px;top:${Y(i)-42}px;font-size:80px;color:${i%2?TEAL:INK}`,s),720);ev(t1-.1,'pop');ev(t2,'tick');return{e,q,n,t1,t2}});
    go(p0,.5,bx,by,100,60);nd.forEach((d,i)=>path(d.t1-.32,.5,k=>{const u=Math.sin(Math.PI*k)*.1;return{x:mix(bx,X,u),y:mix(by,Y(i),u),r:100}}));
    return t=>{const b=e0-.45,o=P(t,b,.35,io);show(ct,t,M('guessing')-.3,p0);show(t1,t,p0+.2,b);show(t2,t,p0+.35,b);t2.style.opacity*=.7;nd.forEach((d,i)=>{const u=P(t,d.t1-.28,.42,io);lp[i].style.strokeDashoffset=1-u;lp[i].style.opacity=u?1-o:0;pop(d.e,t,d.t1-.1,b);show(d.q,t,d.t2-.2,b,{dy:0});show(d.n,t,d.t2-.12,b,{dy:0,dx:-24})})}});
  /* ── until Tuesday ────────────────────── */
  const O=(w,n)=>W('only',w,n), n0=S('end');
  scene('only',e0-.3,n0+.3,s=>{
    const tu=O('tuesday'),a=add('abs big','The only AI video','left:0;top:290px;font-size:200px',s),b=add('abs big','you’ll ever need<b class=e></b>','left:0;top:510px;font-size:200px',s),f=add('abs c','<span style="color:#e4311f;font-weight:700">*</span> until Tuesday','top:800px;font-size:76px;font-weight:500',s);[a,b].forEach(e=>e.style.left=(1920-wide(e))/2-20+'px');const[x,y]=endOf(b,30);go(e0-.1,.5,960,200,34,60);go(O('need')-.2,.55,x+6,y-18,19,220);go(O('least')-.15,.5,x+26,540,17,80);ev(O('need')+.3,'pop');ev(O('least')+.3,'tick');ev(tu,'done');
    return t=>{const o=n0-.4;show(a,t,O('only')-.2,o);show(b,t,O('youll')-.12,o);show(f,t,tu-.25,o)}});
  /* ── your turn ────────────────────────── */
  scene('end',n0-.3,1e9,s=>{
    const hd=X_('hard'),kn=X_('knowing'),sm=X_('small'),fo=X_('folder'),jo=X_('job'),ag=X_('again'),yt=X_('your',1);
    const a=add('abs big','What to ask for<b class=e></b>','top:430px;font-size:190px',s),f=add('abs','<svg width=560 height=440 viewBox="0 0 560 440"><path d="M20 60a28 28 0 0 1 28-28h150l50 52h264a28 28 0 0 1 28 28v280a28 28 0 0 1-28 28H48a28 28 0 0 1-28-28Z" fill="#e9bd59"/><path d="M20 150h520v242a28 28 0 0 1-28 28H48a28 28 0 0 1-28-28Z" fill="#f2cd72"/></svg>','left:270px;top:300px',s),j=add('abs paper','<div class="abs big" style="left:54px;top:54px;font-size:70px;line-height:1.1">One boring job</div>','left:960px;top:330px;width:660px;height:360px;border-radius:26px',s);
    const js=['Sorting receipts','Renaming photos','Monday’s report'].map((x,i)=>{const e=add('abs',x,`left:56px;top:${158+i*62}px;font-size:46px;font-weight:440;color:#17191c99`,j);return e});
    a.style.left=(1920-wide(a)-50)/2+'px';ev(kn+.35,'pop');ev(fo-.1,'pop');ev(jo-.1,'pop');const [kx,ky]=endOf(a,30);go(n0-.35,.5,960,190,40,120);go(kn-.1,.5,kx,ky-18,18,150);go(fo-.35,.5,820,360,34,120);go(jo-.3,.45,1620,330,34,160);
    const te=X_('technology'),hp=add('abs c lab','The hard part','top:300px;font-size:64px',s),tc=add('abs c big','The technology','top:430px;font-size:190px;color:#17191c70',s),ts=add('abs','',`left:0;top:548px;height:16px;border-radius:8px;background:${RED};transform-origin:0 50%`,s);tc.style.width='auto';const tw=wide(tc),tx=(1920-tw)/2;tc.style.left=tx+'px';ts.style.left=tx-20+'px';ts.style.width=tw+40+'px';
    go(te-.1,.14,tx-20,556,26,0);go(te+.06,.34,tx+tw+20,556,26,0,lin);ev(te+.05,'wrong');
    const [,w,[ex,ey,er]]=word(s,'Your turn',{size:300,y:370,t:yt,arc:260,lead:.3,pd:.65});
    path(yt+.9,T-yt-.9,k=>({x:ex,y:ey,r:er*(1+.13*Math.sin(k*(T-yt-.9)*3.4)*cl(k*4))}));
    return t=>{show(hp,t,hd-.1,sm-.35);hp.style.opacity*=.62;show(tc,t,X_('never')-.05,kn-.3);ts.style.transform=`scaleX(${P(t,te+.06,.34,lin)})`;ts.style.opacity=t>te?1-P(t,kn-.3,.3):0;show(a,t,kn-.1,sm-.35);pop(f,t,fo-.2,yt-.5);pop(j,t,jo-.35,yt-.5);js.forEach((e,i)=>show(e,t,jo+.35+i*.3,1e9,{dy:10}));w(t)}});
});
