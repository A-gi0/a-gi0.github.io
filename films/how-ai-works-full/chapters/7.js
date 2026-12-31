chapters.push(()=>{
  const t0=S('team');
  /* ── a team ───────────────────────────── */
  const T_=(w,n)=>W('team',w,n), z0=S('schedule'), Z=(w,n)=>W('schedule',w,n), h0=S('check');
  open('ink',t0-.35,960,300,60);
  scene('team',t0-.3,z0+.2,s=>{
    const X=[450,960,1470],Y=690,su=T_('subagents'),ca=T_('call'),it=T_('itself'),bu=T_('but')-.25;
    const h=add('abs big','Subagents','left:0;width:1920px;text-align:center;top:70px;font-size:110px;color:#fff',s),au=add('abs c lab','often, all by itself','top:900px;font-size:64px;color:#fff',s),bj=add('abs c big','One big job','top:420px;font-size:170px;color:#fff',s);ev(su,'pop');ev(it,'done');
    const ln=add('abs','<svg width=1920 height=1080>'+X.map(x=>`<path d="M960 330 C 960 480, ${x} 440, ${x} ${Y-150}" fill=none stroke="#fff" stroke-opacity=.32 stroke-width=6 pathLength=1 stroke-dasharray="1 1"/>`).join('')+'</svg>','left:0;top:0',s),lp=[...ln.querySelectorAll('path')];
    const ds=X.map((x,i)=>{const e=add('abs paper card','',`left:${x-180}px;top:${Y-60}px;width:360px;height:220px`,s),b=add('abs ball','','left:-34px;top:-34px;width:68px;height:68px',s),br=[0,1,2].map(k=>add('abs','',`left:46px;top:${56+k*44}px;height:14px;border-radius:7px;background:#17191c2e;transform-origin:0 50%;width:${[268,220,150][k]}px`,e));ev(ca+i*.14,'tick');return{e,b,br,x}});
    // a skill you make yourself: two words set it off
    const sk=T_('skill'),lo=T_('long'),wr=T_('write'),re=T_('recognises'),fw=T_('follows'),cl_=T_('clean'),rp=T_('report'),st=[T_('split'),T_('research'),T_('writes'),T_('checks')],o0=z0-.45;
    const cd=add('abs paper card','<div class=abs style="left:56px;top:46px;font:560 42px Mono;letter-spacing:-.03em;color:#e4311f">SKILL.md</div>','left:150px;top:150px;width:720px;height:780px',s),ti=add('abs big','Long task','left:54px;top:108px;font-size:112px',cd),wh=add('abs','Use it when I write “long task”.','left:58px;top:240px;font-size:42px;font-weight:440;color:#17191c99;white-space:nowrap',cd);
    const q=['Split the job up','One does the research','One writes','One checks'].map((x,i)=>{ev(st[i],'tick');return add('abs',`<b style="color:#17191c66;font-weight:560;margin-right:28px">${i+1}</b>${x}`,`left:58px;top:${352+i*100}px;font-size:54px;font-weight:460;white-space:nowrap`,cd)});
    const bb=add('abs bub paper','<span style="font-weight:600">Long task</span>: plan the summer fair','left:980px;top:170px;height:124px;line-height:120px;border-radius:62px;padding:0 46px;font-size:50px;transform-origin:100% 100%',s),key=bb.firstChild;ev(sk,'pop');ev(lo,'pop');ev(wr,'pop');ev(re+.1,'done');
    const rw=['Research','Write','Check'].map((n,i)=>{const y=400+i*180,a=st[i+1]-.1,e=add('abs paper card',`<div class="abs big" style="left:92px;top:42px;font-size:62px">${n}</div>`,`left:1040px;top:${y}px;width:720px;height:146px`,s),tr=add('abs','','left:400px;top:66px;width:190px;height:14px;border-radius:7px;background:#17191c1c;overflow:hidden',e),f=add('abs','',`inset:0;border-radius:7px;background:${TEAL};transform-origin:0 50%`,tr),k=add('abs',tick('#2f9e6b',64),'left:622px;top:41px',e),b=add('abs ball','','left:-34px;top:-34px;width:68px;height:68px',s);ev(rp+.1+i*.14,'done');return{e,f,k,b,a,y}});
    go(bu-.05,.5,840,164,34,-40);go(wr-.35,.45,1840,190,28,90);go(re-.15,.6,840,164,34,120);
    return t=>{show(bj,t,T_('big')-.05,ca-.35);const o=P(t,bu,.35,io),z=P(t,o0,.35,io);show(h,t,su-.15,bu);show(au,t,it-.3,bu);au.style.opacity*=.8;
      ds.forEach((d,i)=>{const a=ca-.15+i*.14,u=P(t,a,.7,io);pop(d.e,t,a+.25,bu);put(d.b,u>0?1-o:0,mix(960,d.x,u),mix(300,Y-110,u)-60*Math.sin(Math.PI*u)+Math.sin(t*5+i*1.7)*4*(u>=1?1:0),mix(.6,1,u));lp[i].style.strokeDashoffset=1-u;lp[i].style.opacity=u?1-o:0;d.br.forEach((e,j)=>e.style.transform=`scaleX(${P(t,su+.1+i*.15+j*.3,.7,io)})`)});
      pop(cd,t,sk-.2,o0,{s:.9});show(ti,t,lo-.12);show(wh,t,T_('whenever')-.1);pop(bb,t,wr-.15,o0);const r=P(t,re-.1,.3,io);key.style.color=r>.5?RED:INK;cd.style.boxShadow=`0 18px 40px #0000002e,0 50px 90px #0000001f,0 0 0 ${7*r*(1-P(t,fw+.5,.5))}px ${RED}`;q.forEach((e,i)=>show(e,t,st[i]-.1,1e9,{dy:18}));
      rw.forEach(({e,f,k,b,a,y},i)=>{pop(e,t,a+.2,o0,{s:.9});const u=P(t,a,.5,io);put(b,u>0?1-z:0,mix(870,1040,u)+(u>=1?48:48*u),y+73-50*Math.sin(Math.PI*u)+Math.sin(t*5+i*1.7)*3*(u>=1?1:0),mix(.5,.72,u));f.style.transform=`scaleX(${P(t,a+.5,rp-a-.3,lin)})`;pop(k,t,rp+.05+i*.14)})}});
  /* ── on a schedule ────────────────────── */
  scene('schedule',z0-.25,h0+.2,s=>{
    const mo=Z('monday'),sv=Z('seven'),sl=Z('sales'),rd=Z('ready'),mb=Z('more');
    const c=add('abs paper card','','left:260px;top:210px;width:620px;height:660px;overflow:hidden',s);c.innerHTML=`<div class=abs style="left:0;top:0;width:620px;height:150px;background:${RED}"></div><div class="abs" style="left:0;width:620px;text-align:center;top:44px;font-size:62px;font-weight:560;color:#fff">Every Monday</div><div class="abs" style="left:0;width:620px;text-align:center;top:300px;font:560 190px Mono;letter-spacing:-.08em"></div>`;const ck=c.lastChild;
    const r=add('abs paper card','<div class="abs big" style="left:54px;top:46px;font-size:62px">Sales figures</div>','left:990px;top:210px;width:670px;height:470px',s),b=[190,130,240,170,280].map((h,i)=>add('abs','',`left:${60+i*114}px;bottom:44px;width:86px;height:${h}px;border-radius:12px 12px 0 0;background:${i==4?RED:TEAL};transform-origin:50% 100%`,r));
    const y=add('abs bub','You: still in bed','left:990px;top:750px;background:#ffffff24;color:#fff;transform-origin:0 50%',s);
    go(z0-.2,.5,570,210,32,80);go(sl-.35,.45,990+670,210,32,110);ev(mo-.05,'pop');ev(sv+.25,'done');ev(sl-.05,'pop');for(let i=0;i<4;i++)ev(sv-.45+i*.17,'key');
    return t=>{pop(c,t,Z('run')-.1,h0-.4,{s:.9});const m=Math.round(mix(6*60+31,420,P(t,mo,Math.max(.3,sv+.2-mo),io)));ck.textContent=`${String(m/60|0).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;pop(r,t,sl-.15,h0-.4,{s:.9});b.forEach((e,i)=>e.style.transform=`scaleY(${P(t,sl+.1+i*.09,.5,back)})`);pop(y,t,mb-.1,h0-.4)}});
  /* ── still, double-check ──────────────── */
  const C=(w,n)=>W('check',w,n), q0=S('git');
  scene('wrong',h0-.35,q0+.4,s=>{
    const a=C('doublecheck'),wg=C('wrong')-.3,su=C('sure'),b1=add('abs bub me','What’s the capital of Australia?','right:330px;top:270px;transform-origin:100% 100%;background:#434a53',s),b2=add('abs bub paper','Sydney. Absolutely certain.','left:330px;top:470px;transform-origin:0 100%',s),st=add('abs mid','Canberra',`left:900px;top:690px;height:120px;padding:0 50px;color:#fff;background:${RED};border-radius:24px;font-size:76px;font-weight:600`,s),z=E('check')+.05;
    go(a-.2,.5,276,540,28,120);ev(a,'pop');ev(wg,'pop');ev(z,'wrong');go(z-.15,.4,850,750,28,80);
    return t=>{pop(b1,t,a-.15,q0-.45);pop(b2,t,wg-.15,q0-.45);pop(st,t,z-.05,q0-.45,{s:1.6,r:-4})}});

  /* ── a way back ───────────────────────── */
  const G=(w,n)=>W('git',w,n), g0=S('git'), f0=S('map'), sv=G('save'), th=G('thursday'), we=G('wednesday'), gh=G('github');
  open('sun',g0-.35,960,540,46);
  scene('git',g0-.3,f0+.3,s=>{
    const [,wb]=word(s,'A way back',{size:230,y:400,t:G('want'),b:G('git')-.3,arc:80});const wd=add('abs big','Git','left:180px;top:120px;font-size:210px',s),w2=add('abs big','GitHub','left:180px;top:120px;font-size:210px',s),X=[340,750,1160,1570],Y=700,D=['Mon','Tue','Wed','Thu'],nt=['First menu','New photos','Prices fixed','“Small tweak”'];
    const ln=add('abs','',`left:${X[0]}px;top:${Y-5}px;width:${X[3]-X[0]}px;height:10px;border-radius:5px;background:#17191c;transform-origin:0 50%`,s);
    const at=[sv-.1,sv+.45,sv+1.0,th-.1],nd=X.map((x,i)=>{const e=add('abs','',`left:${x-30}px;top:${Y-30}px;width:60px;height:60px;border-radius:50%;background:#fff;border:10px solid ${INK}`,s),c=add('abs paper',`<div class="abs big" style="left:28px;top:26px;font-size:40px;color:#17191c80">${D[i]}</div><div class=abs style="left:28px;top:88px;font-size:44px;font-weight:540;white-space:nowrap">${nt[i]}</div>`,`left:${x-160}px;top:${Y-270}px;width:320px;height:180px;border-radius:22px`,s);ev(at[i],i<3?'tick':'wrong');go(at[i]-.25,.32,x,Y,34,i?50:120);return{e,c,a:at[i]}});
    const xx=add('abs',cross(RED,76),`left:${X[3]+100}px;top:${Y-306}px`,s);go(we-.3,.55,X[2],Y,34,160);ev(we+.22,'done');
    // the same line, now shared
    const who=['You','Your colleagues','Your agents'].map((n,i)=>{const w=[G('you',2),G('colleagues'),G('agents')][i],e=add('abs mid paper',n,`left:${[340,770,1250][i]}px;top:880px;height:104px;padding:0 46px;border-radius:52px;font-size:48px;font-weight:520;white-space:nowrap`,s);const c=[340,770,1250][i]+wide(e)/2;ev(w,'pop');return{e,w,c}});
    const wr=add('abs','<svg width=1920 height=1080>'+who.map((q,i)=>`<path d="M${q.c} 884 C ${q.c} 800, ${X[Math.min(i,2)]} 820, ${X[Math.min(i,2)]} ${Y+34}" fill=none stroke="#17191c" stroke-opacity=.55 stroke-width=6 pathLength=1 stroke-dasharray="1 1"/>`).join('')+'</svg>','left:0;top:0',s),wp=[...wr.querySelectorAll('path')];
    // not one company's AI: all of them
    const nb=add('abs big','Works with any AI','left:1000px;top:146px;font-size:66px',s),nc=['Claude','ChatGPT','Gemini'].map((n,i)=>{const a=G('they')-.1+i*.22,e=add('abs',`${tick('#2f9e6b',46)}<span style="margin-left:14px">${n}</span>`,`left:${[1000,1235,1520][i]}px;top:254px;font-size:48px;font-weight:500;display:flex;align-items:center;white-space:nowrap`,s);ev(a,'tick');return[e,a]});ev(G('part'),'pop');
    return t=>{wb(t);show(nb,t,G('part')-.15,f0-.45,{dy:14});nc.forEach(([e,a])=>show(e,t,a,f0-.45,{dy:14}));const o=P(t,f0-.45,.35,io);show(wd,t,G('git')-.12,gh-.3);show(w2,t,gh-.15,f0-.45);const p=t<at[1]-.3?0:t<at[2]-.3?P(t,at[1]-.25,.32,io)/3:t<at[3]-.3?(1+P(t,at[2]-.25,.32,io))/3:(2+P(t,at[3]-.25,.32,io))/3,bk=P(t,we-.2,.5,io);ln.style.transform=`scaleX(${mix(p,2/3,t>we-.2?bk:0)})`;ln.style.opacity=1-o;
      nd.forEach((n,i)=>{const g=i==3?bk:0;pop(n.e,t,n.a-.1);n.e.style.opacity*=(1-o)*(1-g);const k=P(t,n.a-.05,.5,back);put(n.c,cl((t-n.a+.05)/.15)*(1-o)*(1-g*.85),0,30*(1-k)+60*g,mix(.8,1,k),i==3?mix(0,7,P(t,th+.25,.4,back)):0)});pop(xx,t,th+.3,we-.1);
      who.forEach((q,i)=>{pop(q.e,t,q.w-.12,f0-.45);const u=P(t,q.w,.4,io);wp[i].style.strokeDashoffset=1-u;wp[i].style.opacity=u?1-o:0})}});

  /* ── the whole map ────────────────────── */
  const M=(w,n)=>W('map',w,n), m0=S('map'), d0=S('made'), e0=S('try1');
  enter('white','finale',m0-.42,[948,780,54],[948,780,54],M('model')-.55,{filter:'brightness(1.05)'}); label(m0,'The whole picture',INK,1.7);
  scene('map',M('model')-.6,d0+.3,s=>{
    const mo=M('model'),gs=M('guessing'),Y0=132,c=cabinet(s,Y0),br=add('abs ik card',`<div class="abs big" style="left:140px;top:22px;font-size:68px">A model</div>`,'left:110px;top:858px;width:1700px;height:114px',s),gt=add('abs','guesses the next word','right:56px;top:25px;font-size:52px;font-weight:440;white-space:nowrap',br),sh=add('abs c lab','Worth a screenshot','top:1000px;font-size:40px',s);
    const at=[M('app'),M('settings'),M('tools')],rw=[[M('talk'),M('folder')],[M('memory'),M('rules'),M('skills'),M('permissions')],[M('more'),M('apps'),M('create')]],lb=[M('memory'),M('permissions')],en=E('map');
    // what you get for it
    const get=[['It does the work',M('work')],['It works your way',M('way')],['It does more than write',M('write')]].map(([x,a],i)=>{const e=add('abs big',x,`left:${c[i].x}px;width:540px;text-align:center;top:46px;font-size:52px`,s);ev(a,'done');return[e,a]});
    ev(mo-.1,'pop');ev(gs,'tick');c.forEach((q,i)=>{ev(at[i]-.05,'pop');rw[i].forEach(a=>ev(a,'tick'))});
    go(mo-.5,.5,186,915,32,120);at.forEach((a,i)=>go(a-.38,.5,c[i].x+510,Y0+18,30,i?120:170));
    return t=>{const b=d0-.5;pop(br,t,mo-.2,b,{s:.94});show(gt,t,gs-.12);gt.style.opacity*=.75;show(sh,t,en+.15,b,{dy:14});sh.style.opacity*=.62;get.forEach(([e,a])=>show(e,t,a-.12,b,{dy:16}));
      c.forEach((q,i)=>{pop(q.e,t,at[i]-.12,b,{s:.88});show(q.l,t,at[i]+.2);q.l.style.opacity*=.7;q.r.forEach((e,j)=>show(e,t,rw[i][j]-.12,1e9,{dy:16}));q.lb.forEach((e,j)=>{show(e,t,lb[j]-.2,1e9,{dy:10});e.style.opacity*=.6})})}});
  /* ── how this film was made ───────────── */
  const D=(w,n)=>W('made',w,n);
  scene('made',d0-.3,e0+.3,s=>{
    const me=D('messages'),ph0=D('connected')-.25,fa=D('facts'),sc0=D('script'),co=D('code'),pa=D('paper'),mu=D('music'),vo=D('voice',1),ye=D('yes'),he=D('hello');
    const ph=add('abs','','left:250px;top:130px;width:430px;height:820px;border-radius:64px;background:#17191c;box-shadow:0 40px 90px #0004',s);add('abs','','left:16px;top:16px;width:398px;height:788px;border-radius:50px;background:#f7f5f1',ph);const mb=add('abs bub me','I’d like a video that explains AI','left:44px;top:330px;width:340px;white-space:normal;height:auto;font-size:44px;line-height:1.25;padding:28px 34px;border-radius:44px;transform-origin:100% 100%',ph),ac=add('abs lab','An agent in the cloud','left:806px;top:140px;font-size:46px',s);
    const li=[['Checked the facts',fa],['Wrote the script',sc0],['Drew it in code',co]].map(([x,a],i)=>{const e=add('abs paper',`${tick('#12393b',58)}<span style="margin-left:30px">${x}</span>`,`left:800px;top:${230+i*200}px;width:860px;height:150px;border-radius:30px;display:flex;align-items:center;padding:0 46px;font-size:64px;font-weight:540;letter-spacing:-.02em`,s);ev(a,'tick');go(a-.3,.42,1660,230+i*200,24,i?40:140);return[e,a]});
    ev(me-.1,'pop');go(d0-.2,.5,680,460,28,120);
    // what came from Higgsfield
    const im=['makers','laptop','doors'].map((n,i)=>{const e=add('abs','<img style="width:100%;height:100%;display:block">',`left:${150+i*500}px;top:${190+(i==1?-60:20)}px;width:660px;height:371px;border-radius:24px;overflow:hidden;box-shadow:0 30px 70px #0004`,s);reel(e.firstChild,n,t=>t>=pa-.4&&t<ye+.3?cl(Math.floor((t-pa+.3-i*.2)*24),0,120):-1);ev(pa-.05+i*.14,'tick');return[e,pa-.15+i*.14,[-4,1,4][i]]});
    const hg=add('abs big','Higgsfield','left:1060px;top:760px;font-size:140px',s);
    const cv=document.createElement('canvas');cv.width=1920;cv.height=1080;cv.style.cssText='position:absolute;left:0;top:0';s.append(cv);const g=cv.getContext('2d');
    ev(D('higgsfield'),'pop');go(pa-.35,.45,1780,180,40,80);go(ye-.4,.5,960,540,120,60);path(ye+.12,e0-.62-ye-.12,k=>{const t=ye+.12+k*(e0-.62-ye-.12);return{x:960,y:540,r:120+env(t)*95}});
    const hl=add('abs c big','Hello.','top:800px;font-size:150px',s);ev(he,'pop');
    return t=>{const o=P(t,ph0,.35,io);pop(ph,t,d0-.15,ph0,{s:.92});pop(mb,t,me-.2);show(ac,t,D('agent')-.1,ph0);ac.style.opacity*=.62;li.forEach(([e,a])=>show(e,t,a-.12,ph0));im.forEach(([e,a,r])=>pop(e,t,a,ye-.35,{r}));show(hg,t,D('higgsfield')-.15,ye-.35);show(hl,t,he-.1,e0-.62);
      // music and voice as rings that breathe
      g.clearRect(0,0,1920,1080);if(t>mu-.1&&t<ye-.1){const a=cl((t-mu+.1)/.25)*(1-P(t,ye-.4,.3));g.lineCap='round';g.lineWidth=12;for(let i=0;i<15;i++){const h=24+150*(.25+env(t-i*.045)*.9)*(.6+.4*Math.sin(i*1.3+t*4));g.strokeStyle=i%2?`rgba(23,25,28,${.8*a})`:`rgba(228,49,31,${a})`;g.beginPath();g.moveTo(230+i*48,835-h/2);g.lineTo(230+i*48,835+h/2);g.stroke()}}
      if(t>ye){const a=1-P(t,e0-.62,.3);for(let j=1;j<4;j++){const e=env(t-j*.07);g.strokeStyle=`rgba(228,49,31,${.34*a*e/j*1.6})`;g.lineWidth=7;g.beginPath();g.arc(960,540,120+j*58+e*95,0,7);g.stroke()}}}});
});
