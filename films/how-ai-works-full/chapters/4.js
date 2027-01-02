chapters.push(()=>{
  /* ── Nora: the one example from here on ── */
  const r0=S('nora'), R=(w,n)=>W('nora',w,n), rx=S('folder')-.72;
  go(r0-.78,.45,470,540,60,120);ground('sun',r0-.33,1,470,540,{name:'shop',t:r0-.3,out:rx+.5,early:.3,zoom:0,max:120,map:track([[r0-.3,0],[r0+3,46],[rx+.6,120]])});ev(r0-.33,'whoosh');label(r0+.3,'One example: Nora’s bakery',INK,2.6);
  scene('nora',r0-.25,rx+.7,s=>{
    const no=R('nora')-.05,ba=R('bakery'),wa=R('wants')-.05,ch=R('chat')-.25,tl=R('tell'),bu=R('but')-.1,co=R('code'),an=R('and',2)-.1,wt=R('write'),mk=R('make',2),X=110,Y=200;
    const n1=add('abs big','Nora<b class=e></b>',`left:${X}px;top:360px;font-size:230px`,s),[nx,ny]=endOf(n1,36),n2=add('abs','runs a bakery',`left:${X+10}px;top:610px;font-size:64px;font-weight:460`,s);go(no-.2,.5,nx,ny-21,21,130);ev(no+.28,'pop');ev(ba-.1,'tick');
    const q1=add('abs bub paper','I need<br>a website.','left:1560px;top:440px;height:auto;line-height:1.16;padding:22px 40px 28px;border-radius:50px;font-size:54px;transform-origin:0 80%',s),q2=add('abs bub paper','Yes, please!','left:1560px;top:470px;height:108px;line-height:104px;border-radius:54px;padding:0 38px;font-size:52px;transform-origin:0 80%',s);ev(wa+.05,'pop');
    // a chat tells her how: a list that goes on and on. Then the page turns, and it is only code
    const box=`left:${X}px;top:${Y}px;width:560px;height:640px;overflow:hidden`,A=add('abs paper card','<div class="abs big" style="left:44px;top:40px;font-size:62px;line-height:1.05">How to make<br>a website</div>',box,s),B=add('abs ik card',['&lt;h1&gt;Fresh bread&lt;/h1&gt;','&lt;p&gt;From 7 am&lt;/p&gt;','&lt;button&gt;','  Order a cake','&lt;/button&gt;'].map((c,j)=>`<div class=abs style="left:44px;top:${150+j*78}px;font:520 41px/60px Mono;letter-spacing:-.04em;white-space:pre">${c}</div>`).join('')+'<div class=abs style="left:44px;top:44px;font-size:42px;font-weight:460;opacity:.6">Just code</div>',box,s);
    const li=['Choose a name','Find a host','Learn some HTML','Learn some CSS','Cry a little','Start again'].map((x,i)=>{const a=tl-.1+i*.24;ev(a,'tick');return[add('abs',`<b style="color:${RED};font-weight:600;margin-right:24px">${i+1}</b>${x}`,`left:46px;top:${196+i*68}px;font-size:47px;font-weight:460;white-space:nowrap`,A),a]});
    ev(ch,'pop');ev(co-.3,'whoosh2');go(ch-.1,.5,X+530,Y+8,30,130);
    // the dot reads the code from top to bottom: this is something it can write
    const row=[...B.children].slice(0,5),wd=row.map(e=>{e.style.width='max-content';return wide(e)});row.forEach((_,j)=>{const a=wt-.3+j*.19;go(a-.12,.17,X+44+wd[j]+34,Y+150+j*78+31,16,0);ev(a+.05,'key')});
    const q3=add('abs bub me','Shall I make it?',`left:${X+10}px;top:${Y+676}px;height:112px;line-height:108px;border-radius:56px;padding:0 46px;font-size:56px;transform-origin:8% 0`,s);ev(mk,'pop');ev(mk+.8,'pop');go(mk-.25,.45,X+530,Y+8,30,90);
    return t=>{const o=rx-.12;show(n1,t,no-.05,ch-.34,{od:.24});show(n2,t,ba-.3,ch-.34,{od:.24});pop(q1,t,wa-.1,ch+.2);const k=P(t,bu+.1,.5,io),c=Math.max(.01,Math.abs(Math.cos(Math.PI*k)));[A,B].forEach((e,j)=>{pop(e,t,ch-.15,o,{s:.93});e.style.transform+=` scaleX(${c})`;e.style.visibility=(k<.5)==!j?'':'hidden'});li.forEach(([e,a])=>show(e,t,a-.1,1e9,{dy:18,d:.3}));
      row.forEach((e,j)=>{const a=wt-.3+j*.19;e.style.opacity=mix(1,.34,P(t,an-.1,.4)-P(t,a,.12))});pop(q3,t,mk-.12,o);pop(q2,t,mk+.68,o)}});
  /* ── the folder ───────────────────────── */
  const A=(w,n)=>W('folder',w,n), a0=S('folder'), l0=S('loop'), i1=a0-.72;
  label(a0,'Agents','#fff');
  enter('teal','agent',i1,[832,851,63],[831,838,62],A('it',2)-.5,{max:87,arc:170,map:track([[i1+.28,0],[A('it',2)-.5,84]])});
  const that=l0-.1;
  scene('desk',A('it',2)-.4,l0+.3,s=>{
    const pw=1440,ph=720,X=(1920-pw)/2,Y=170,p=add('abs paper','',`left:${X}px;top:${Y}px;width:${pw}px;height:${ph}px;border-radius:30px`,s);
    add('abs','','left:0;top:0;width:400px;height:720px;border-radius:30px 0 0 30px;background:#e3e0da88',p);
    add('abs','bakery','left:44px;top:38px;font-size:50px;font-weight:600',p);
    const fs=['index.html','menu.txt','photos','style.css'].map((n,i)=>add('abs row',n,`left:30px;top:${124+i*78}px;width:340px`,p));
    const o=A('open'),wr=A('write'),ru=A('run'),fx=A('fix'),mi=A('mistakes');
    const lines=['&lt;h1&gt;Nora’s Bakery&lt;/h1&gt;','&lt;p&gt;Fresh bread from 7 am&lt;/p&gt;'].map((l,i)=>add('abs code',l,`left:460px;top:${116+i*104}px`,p));
    const l3=add('abs code','&lt;button&gt;Order a cake&lt;/<span id=bad>buton</span>&gt;',`left:460px;top:324px`,p), good=l3.querySelector('#bad');
    const bar=add('abs','','left:440px;top:560px;width:956px;height:112px;border-radius:20px;background:#17191c',p);
    const msgs=[['Running…','#fff9'],['1 mistake on line 3','#ff8a78'],['It works','#8fe0b0']].map(([m,c])=>add('abs',m,`left:100px;top:0;font-size:44px;line-height:112px;color:${c};font-weight:480`,bar));
    const row=(i)=>[X+30+8,Y+124+i*78+32], cx=X+460, ty=i=>Y+116+i*104+32;
    go(A('it',2)-.2,.45,X-6,Y+124+32,20,60); go(o+.1,.3,X-6,Y+124+78+32,20,0); ev(o+.1,'tick'); go(o+.45,.3,X-6,Y+124+32,20,0);
    go(wr-.25,.25,cx-30,ty(0),13,40); const wd=(ru-wr)*.92/3, wl=[lines[0],lines[1],l3].map(e=>e.getBoundingClientRect().width);
    [0,1,2].forEach(i=>{go(wr+i*wd,wd*.86,cx+wl[i]+22,ty(i),13,0,x=>x);if(i<2)go(wr+(i+.86)*wd,wd*.14,cx+8,ty(i+1),13,0);for(let k=0;k<4;k++)ev(wr+(i+k/4)*wd,'key')});
    go(ru-.12,.35,X+440+52,Y+560+56,18,30); ev(ru+.3,'wrong'); go(fx-.1,.4,cx+wl[2]+22,ty(2),13,50); go(mi+.12,.34,X+440+52,Y+560+56,18,30); ev(mi+.4,'done');
    return t=>{const i=P(t,A('it',2)-.18,.55),q=P(t,that-.3,.4,io);put(p,cl((t-A('it',2)+.18)/.2)*(1-q),0,70*(1-i)+50*q,mix(.94,1,i)-.05*q);
      const sel=t<o+.12?0:t<o+.5?1:0;fs.forEach((f,k)=>{f.style.background=k==sel&&t>A('it',2)?'#fff':'transparent';f.style.fontWeight=k==sel&&t>A('it',2)?560:400});
      [...lines,l3].forEach((l,k)=>{l.style.clipPath=`inset(0 ${100-100*cl((t-wr-k*wd)/(wd*.86))}% 0 0)`});
      const f1=t>ru+.3&&t<mi-.02;good.textContent=t<mi-.02?'buton':'button';good.style.cssText=f1?'color:#d42615;text-decoration:underline wavy #d42615 3px;text-underline-offset:9px':t>=mi-.02?`background:rgba(120,215,160,${.75*(1-P(t,mi+.7,.5))});border-radius:8px`:'';
      put(bar,P(t,ru-.1,.35),0,30*(1-P(t,ru-.1,.4)));put(msgs[0],t>=ru&&t<ru+.3||t>=mi+.12&&t<mi+.4?1:0);put(msgs[1],t>=ru+.3&&t<mi+.12?1:0);put(msgs[2],t>=mi+.4?1:0)}});
  /* ── the loop ─────────────────────────── */
  const re=S('best'), L=(w,n)=>W('loop',w,n), ag=L('agent');
  scene('chatwaits',l0-.3,ag+.3,s=>{
    const q=add('abs bub me','How do I make a website?','right:330px;top:300px;transform-origin:100% 100%',s),a=add('abs bub paper','First, choose a name. Good luck!','left:330px;top:500px;transform-origin:0 100%',s),w=L('waits');
    go(l0-.12,.5,276,570,28,120);ev(l0-.1,'tick');ev(L('answers'),'pop');[0,1].forEach(i=>go(w-.05+i*.42,.36,276,570,28,30,lin));
    return t=>{pop(q,t,l0-.22,ag-.4);pop(a,t,L('answers')-.12,ag-.4)}});
  scene('loop',ag-.4,re+.3,s=>{
    const cx=960,cy=545,R=330,rg=add('abs','<svg width=1920 height=1080><circle cx=960 cy=545 r=330 fill=none stroke="#fff" stroke-opacity=.22 stroke-width=10 pathLength=1 stroke-dasharray="1 1" transform="rotate(-90 960 545)"/></svg>','left:0;top:0',s),rc=rg.querySelector('circle');
    const N=[['Look',-90,L('looks'),0,-120],['Act',30,L('acts'),250,60],['Check',150,L('checks'),-300,60]],pos=(a,r=R)=>[cx+Math.cos(a*Math.PI/180)*r,cy+Math.sin(a*Math.PI/180)*r];
    const lb=N.map(([n,a,at,dx,dy])=>{const[x,y]=pos(a),e=add('abs big',n,`left:0;top:0;font-size:120px;color:#fff`,s);e.style.left=x+dx-wide(e)/2+'px';e.style.top=y+dy-60+'px';ev(at,'pop');return[e,at]});
    const at=(a)=>k=>{const[x,y]=pos(a(k));return{x,y,r:34}},g1=L('goes'),dn=L('done');
    go(ag-.35,.6,...pos(-90),34,120);path(L('acts')-.35,.45,at(k=>-90+120*io(k)));path(L('checks')-.35,.45,at(k=>30+120*io(k)));path(g1-.2,dn-.45-g1+.2,at(k=>150+(360*2+120)*(k*.55+.45*io(k))));go(dn-.4,.45,cx+219,cy-160,34,40);ev(g1+.1,'pop');ev(dn+.05,'done');
    // every round adds a piece, until the job is done: there is her website
    const ph_=(n,ob)=>`<img src="frames/bakery/000${n}.jpg" style="display:block;width:136px;height:104px;border-radius:12px;object-fit:cover;object-position:${ob}% 50%">`,pg=add('abs paper',`<div style="height:34px;background:#17191c14;display:flex;gap:9px;padding:11px 16px">${'<i style="width:12px;height:12px;border-radius:6px;background:#17191c3a"></i>'.repeat(3)}</div><div class=big style="font-size:58px;margin:22px 0 0 28px">Nora’s bakery</div><div style="display:flex;gap:18px;margin:20px 0 0 28px">${ph_(1,38)}${ph_(2,50)}${ph_(4,20)}</div><div class=mid style="width:226px;height:58px;border-radius:29px;margin:22px 0 0 28px;background:${RED};color:#fff;font-size:34px;font-weight:560">Order a cake</div>`,`left:${cx-250}px;top:${cy-185}px;width:500px;height:370px;border-radius:24px;overflow:hidden;background:#fffdf8`,s),un=L('until'),pc=[[pg.children[1],g1+.3],...[...pg.children[2].children].map((e,i)=>[e,un-.1+i*.2]),[pg.children[3],L('job')]];pc.forEach(([,a])=>ev(a+.05,'tick'));
    return t=>{const o=P(t,re-.4,.35,io);pop(pg,t,g1+.05,re-.68,{s:.8,end:.92});pc.forEach(([e,a])=>pop(e,t,a,1e9,{s:.8}));rc.style.strokeDashoffset=1-P(t,ag-.2,1.1,io);rc.style.opacity=1-o;lb.forEach(([e,a])=>{show(e,t,a-.12,re-.4);if(t>g1){const d=dotAt(t),i=lb.findIndex(q=>q[0]==e),[x,y]=pos(N[i][1]);e.style.opacity=(1-o)*(t>dn-.4?mix(.35,1,1):mix(.35,1,cl(1-Math.hypot(d.x-x,d.y-y)/300)))}})}});
  const sy=re;
  /* ── something done? the agent. And that is a chat box too ── */
  const B2=(w,n)=>W('best',w,n), sa=S('three');
  scene('best',sy-.6,sa+.3,s=>{
    const mo=B2('if')-.15,us=B2('use'),ag=B2('agent'),z=us-.5,cb=B2('chat'),ty=cb+.1,wk=ty+1.05,o=sa-.5,BX=330,BY=500,BW=1260,BH=190;
    // what people want done; all of it goes into the dot
    const ch=[['Sort my mail','paper',-560,-250],['Plan my week','tl',-60,-360],['Write the menu','paper',470,-290],['Do the sums','ik',680,-30],['Build a website','tl',500,240],['Edit my photos','paper',-20,350],['Make a budget','ik',-560,230],['Find a supplier','paper',-690,-10]].map(([n,c,x,y],i)=>{const a=mo+i*.1;ev(a,'pop');return{e:add('abs mid '+c,n,'left:960px;top:540px;height:128px;padding:0 46px;border-radius:64px;font-size:58px;font-weight:540;white-space:nowrap',s),x,y,a}});ch.forEach(q=>{q.e.style.left=960-wide(q.e)/2+'px';q.e.style.top='476px'});
    go(sy-.5,.34,960,540,60,0);path(sy-.16,.3,k=>({x:960,y:540,r:mix(60,140,back(k))}));path(mo-.02,z-mo+.02,k=>({x:960,y:540,r:140+10*Math.sin(k*(z-mo)*5)}));ev(z,'whoosh2');
    const[,aw]=word(s,'An agent',{size:230,y:170,color:'#fff',t:ag-.1,b:o,arc:60,lead:.3,pd:.5});
    // the box you type in: the dot is its button, and when it has read you, it sets off and goes round and round
    const bx=add('abs paper','',`left:${BX}px;top:${BY}px;width:${BW}px;height:${BH}px;border-radius:${BH/2}px;transform-origin:50% 50%`,s),tx=add('abs','',`left:80px;top:58px;font-size:66px;line-height:1.1;font-weight:460;white-space:nowrap`,bx),T='Build me a website',cap=add('abs c lab','Codex or Claude Code','top:740px;font-size:46px;color:#fff',s);
    const R=BH/2+16,L=BW-BH,per=2*L+2*Math.PI*R,cx0=BX+BH/2,cx1=BX+BW-BH/2,cy=BY+BH/2,rim=d=>{d=((d%per)+per)%per;if(d<Math.PI*R){const a=-Math.PI/2+d/R;return[cx1+R*Math.cos(a),cy+R*Math.sin(a)]}d-=Math.PI*R;if(d<L)return[cx1-d,cy+R];d-=L;if(d<Math.PI*R){const a=Math.PI/2+d/R;return[cx0+R*Math.cos(a),cy+R*Math.sin(a)]}d-=Math.PI*R;return[cx0+d,cy-R]};
    const ring=add('abs',`<svg width=1920 height=1080><path d="M${cx1} ${cy-R}A${R} ${R} 0 0 1 ${cx1} ${cy+R}H${cx0}A${R} ${R} 0 0 1 ${cx0} ${cy-R}Z" fill=none stroke="#ffffff4d" stroke-width=7 pathLength=1 stroke-dasharray="1 1"/></svg>`,'left:0;top:0',s),rp=ring.querySelector('path');
    ev(cb-.1,'pop');go(cb-.25,.5,cx1,cy,46,150);for(let i=0;i<8;i++)ev(ty+i*.09,'key');const g1=wk-.28,g2=sa-.82;ev(g1-.05,'done');ev(g1,'whoosh2');go(g1-.12,.12,cx1,cy,38);path(g1,g2-g1,k=>{const t=k*(g2-g1),j=P(t,0,.22,io),[x,y]=rim(R*Math.PI/2*(1-j)+t*2100-.22*2100*.5*Math.min(1,t/.22));return{x:mix(cx1,x,j),y:mix(cy,y,j),r:mix(46,26,j)}});
    return t=>{aw(t);ch.forEach(({e,x,y,a},i)=>{const k=P(t,a-.1,.6,back),q=P(t,z+i*.012,.34,x=>x*x),d=(1+.035*(t-a))*k*(1-q);put(e,cl((t-a+.1)/.12)*(1-cl((q-.7)/.3)),x*d,y*d,mix(.4,1,k)*(1-.7*q))});
      pop(bx,t,cb-.3,o,{s:.9});const n=Math.floor((t-ty+.05)*24);tx.textContent=n>0?T.slice(0,n):'Ask anything';tx.style.opacity=n>0?1:.38;show(cap,t,cb+.25,o);cap.style.opacity*=.75;const u=P(t,g1+.1,.9,io);rp.style.strokeDashoffset=1-u;rp.style.opacity=u?1-P(t,o,.3):0}});
  /* ── how to use it, and how to use it well ── */
  const d0=S('app'), w0=S('own'), h3=S('three'), H=(w,n)=>W('three',w,n), D=(w,n)=>W('app',w,n);
  header(['App','Tools','Settings'],[d0-.15,S('tools')-.2,S('settings')-.2],S('map')-.15);
  open('white',h3-.33,960,540,46);
  // first the easy answer: open it, choose, type. Then the better question
  scene('three',h3-.3,d0+.5,s=>{
    const o1=H('you',2),a1=H('app'),c1=H('chat'),c2=H('codex'),ty=H('type'),cg=H('congratulations'),bu=H('but'),we=H('well'),th=H('three'),ta=H('app',2);
    const click=(t,x,y,r=24)=>{go(t-.04,.07,x,y,r*.68);go(t+.05,.16,x,y,r);ev(t,'tick')},WX=260,WY=84;
    const q=add('abs c big','How do you use it?','top:430px;font-size:150px',s);go(h3+.2,.5,960,320,32,90);
    // the icon, then the window
    const ic=add('abs ik','<svg class=abs style="left:72px;top:80px" width=216 height=204 viewBox="0 0 180 170"><path d="M34 8h112a30 30 0 0 1 30 30v56a30 30 0 0 1-30 30H92l-44 38v-38H34A30 30 0 0 1 4 94V38A30 30 0 0 1 34 8Z" fill="#fff"/></svg>','left:780px;top:340px;width:360px;height:360px;border-radius:82px',s);
    ev(o1+.1,'pop');go(a1-.36,.4,1092,652,30,90);click(a1+.14,1092,652,30);
    const ap=add('abs paper card','',`left:${WX}px;top:${WY}px;width:1400px;height:780px;background:#fff;transform-origin:700px 430px`,s),sb=add('abs','','left:0;top:0;width:380px;height:780px;border-radius:30px 0 0 30px;background:#17191c0d',ap);
    add('abs big','ChatGPT','left:40px;top:36px;font-size:60px',sb);
    const sg=add('abs','','left:30px;top:128px;width:320px;height:92px;border-radius:30px;background:#17191c12',sb),kn=add('abs','',`left:8px;top:8px;width:150px;height:76px;border-radius:24px;background:${INK}`,sg),tb=['Chat','Codex'].map((n,i)=>add('abs mid',n,`left:${8+i*154}px;top:8px;width:150px;height:76px;font-size:46px;font-weight:560`,sg));
    // below it: old chats, or folders
    const l1=add('abs','','inset:0',sb),l2=add('abs','','inset:0',sb);[0,1,2,3,4].forEach(i=>{add('abs','',`left:40px;top:${276+i*72}px;width:${[250,200,270,180,230][i]}px;height:26px;border-radius:13px;background:#17191c14`,l1);if(i<4)add('abs',`<div class=abs style="left:0;top:0;width:58px;height:46px">${FOLDER}</div><div class=abs style="left:80px;top:10px;width:${[170,130,190,110][i]}px;height:26px;border-radius:13px;background:#17191c14"></div>`,`left:40px;top:${264+i*84}px;width:280px;height:50px`,l2)});
    const hd=['Ask me anything','What shall we make?'].map(n=>add('abs big',n,'left:380px;width:1020px;text-align:center;top:236px;font-size:88px',ap)),bx=add('abs','','left:450px;top:400px;width:880px;height:130px;border-radius:65px;box-shadow:inset 0 0 0 4px #17191c2e;padding:34px 50px;font-size:50px;line-height:62px;font-weight:440;white-space:nowrap',ap),X='A menu for my bakery, please';
    go(c1-.4,.42,WX+113,WY+228,20,0);click(c1+.1,WX+113,WY+228,20);go(c2-.3,.36,WX+267,WY+228,20,-34);click(c2+.12,WX+267,WY+228,20);ev(c2+.18,'done');go(ty-.5,.4,WX+1276,WY+412,24,30);for(let i=0;i<X.length;i+=2)ev(ty-.12+i/34,'key');
    // straight faced: a certificate, and the dot is the seal
    const ct=add('abs paper card','<div class="abs big" style="left:0;width:900px;text-align:center;top:84px;font-size:140px">Certificate</div><div class=abs style="left:0;width:900px;text-align:center;top:248px;font-size:58px;font-weight:440">for typing in a box</div><div class=abs style="left:90px;top:420px;width:330px;height:4px;background:#17191c50"></div><svg class=abs style="left:640px;top:396px" width=150 height=150 viewBox="0 0 150 150"><path d="M44 0L18 132l32-20 20 32L84 8ZM106 0l26 132-32-20-20 32L66 8Z" fill="#b3261a"/></svg>','left:510px;top:236px;width:900px;height:520px',s);
    ev(cg-.1,'whoosh2');ev(cg+.5,'done');go(cg-.02,.46,1236,616,62,210);
    const nt=add('abs','Simplified. Codex in ChatGPT = Code in Claude','left:0;width:1660px;text-align:right;top:900px;font-size:40px;font-weight:460;white-space:nowrap',s);
    // the better question
    const q2=add('abs c big','How do you use it <span style="display:inline-block">well?</span>','top:430px;font-size:150px',s),wl=q2.lastElementChild;go(bu-.12,.55,960,320,32,120);ev(we-.04,'pop');
    const[,w]=word(s,'Three compartments',{size:184,y:430,t:th,b:ta-.4,arc:160});
    const c=cabinet(s),at=[[ta,H('where')],[H('tools'),H('what')],[H('settings'),H('how',3)]];c.forEach((k,i)=>{const[a,a2]=at[i];k.e.style.transformOrigin='0 0';ev(a-.05,'pop');ev(a2,'tick');go(a-.34,.45,k.x+510,150,26,i?70:160)});
    return t=>{show(q,t,h3+.35,o1-.12,{od:.25});pop(ic,t,o1+.08,a1+.24);
      const e1=bu-.18,a0=a1+.26,k1=t>c1+.1,z=P(t,c2+.12,.24,io),n=P(t,c2+.14,.25);pop(ap,t,a0,e1,{s:.35});ap.style.opacity*=1-.72*P(t,cg-.12,.25);
      kn.style.opacity=P(t,c1+.08,.12);kn.style.transform=`translateX(${154*z}px)`;tb.forEach((e,i)=>e.style.color=k1&&(z>.5?i:!i)?'#fff':'#17191c99');l1.style.opacity=1-n;l2.style.opacity=n;hd[0].style.opacity=P(t,a0+.1,.25)*(1-P(t,c2+.1,.16));hd[1].style.opacity=P(t,c2+.22,.25);
      const L=Math.max(0,Math.floor((t-ty+.12)*34));bx.innerHTML=!L?'<span style="opacity:.42">In your own words …</span>':X.slice(0,L);
      pop(ct,t,cg-.12,e1,{s:.8,r:-2.5});show(nt,t,a0+.5,cg-.15,{dy:10});nt.style.opacity*=.6;
      show(q2,t,bu+.06,th-.42);const v=P(t,we-.1,.4,back);wl.style.opacity=cl((t-we+.1)/.12);wl.style.transform=`scale(${mix(.7,1,v)})`;
      w(t);c.forEach((k,i)=>{pop(k.e,t,at[i][0]-.12);const u=P(t,d0-.4+i*.05,.55,io);if(u>0)put(k.e,1-u,(96+i*160-k.x)*u,-92*u,mix(1,.12,u));show(k.l,t,at[i][1]-.1);k.l.style.opacity*=.7})}});
  /* ── the app: one program, on every screen ── */
  const op=D('place')+.05,a9=S('assistant'),dx0=a9-.62;
  scene('app',d0-.2,op+.3,s=>{const[,w]=word(s,'The app',{size:330,y:360,t:D('app'),b:op-.5,arc:170});return w});
  enter('white','devices',op-.35,[527,864,44],[527,864,44],dx0,{zoom:0,filter:'brightness(1.04)',map:track([[D('browser'),0],[D('phone')-.3,6],[D('phone')+.3,24],[D('phone')+.36,25],[D('computer')-.28,40],[D('computer')-.22,41],[D('computer')+.45,66],[dx0,120]])});
  scene('devices',op,a9+.3,s=>{
    const ta=D('talk'),br=D('browser'),ph=D('phone'),cm=D('computer'),e=add('abs paper','','left:420px;top:150px;width:1080px;height:420px;border-radius:30px;overflow:hidden',s);e.innerHTML='<div class=abs style="left:0;top:0;width:1080px;height:104px;background:#e3e0da"></div><div class=abs style="left:32px;top:42px;width:20px;height:20px;border-radius:50%;background:#bdb9b1;box-shadow:34px 0 #bdb9b1,68px 0 #bdb9b1"></div><div class="abs" style="left:160px;top:22px;width:880px;height:60px;border-radius:30px;background:#fff;font-size:38px;line-height:57px;padding-left:32px;font-weight:460"></div>';const url=e.children[2],U=['chatgpt.com','claude.ai','gemini.google.com'];
    // it is where you talk to it
    const b1=add('abs me','What can I do with old bread?','right:50px;top:150px;height:92px;line-height:88px;border-radius:46px;padding:0 40px;font-size:46px;font-weight:440;white-space:nowrap;transform-origin:100% 100%',e),b2=add('abs','Bread pudding.','left:50px;top:270px;height:92px;line-height:88px;border-radius:46px;padding:0 40px;font-size:46px;font-weight:440;background:#17191c12;white-space:nowrap;transform-origin:0 100%',e);
    ev(op+.05,'pop');ev(ta+.05,'pop');ev(ta+.75,'pop');ev(br,'tick');ev(br+.28,'tick');ev(ph,'tick');ev(cm,'tick');
    // the same chat on all three screens
    const SM=[ph+.25,cm-.38,cm+.32],R=[[288,429,173,313,15],[608,325,310,416,25],[1077,384,507,328,26]].map(([x,y,w,h,f],i)=>{const e=add('abs','',`left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;font-size:${f}px;line-height:1.25;font-weight:480`,s);
      const top=add('abs','Your AI',`left:${f*.8}px;top:${f*.6}px;font-weight:600`,e);let y0=f*2.7;
      const b=[['Old bread?',1],['Bread pudding.',0],['Genius.',1],['I know.',0]].map(([m,me],j)=>{const q=add('abs',m,`${me?'right':'left'}:${f*.7}px;top:${y0}px;padding:${f*.38}px ${f*.7}px;border-radius:${f*1.1}px;white-space:nowrap;transform-origin:${me?100:0}% 100%;${me?`background:${INK};color:#fff`:'background:#fff;box-shadow:0 2px 8px #0002'}`,e);y0+=f*2.35;return[q,SM[i]+j*.13]});return{e,top,b,i}});SM.forEach((a,i)=>{for(let j=0;j<4;j+=i<2?2:1)ev(a+j*.13+.06,i==2&&j==3?'done':'tick')});
    return t=>{const o=ph-.48,u=dx0+.1;show(e,t,op+.02,o);url.textContent=U[t<br-.02?0:t<br+.26?1:2];pop(b1,t,ta-.05);pop(b2,t,ta+.65);R.forEach(r=>{put(r.e,1-P(t,u,.2));show(r.top,t,SM[r.i]-.1,1e9,{dy:8});r.b.forEach(([q,a])=>pop(q,t,a))})}});
  /* ── only half an idea: that is what the assistant is for ── */
  const B=(w,n)=>W('assistant',w,n), v0=S('assistant'), z0=S('strength'), ta=B('thats')-.1, tD=B('chatgpt')-.1, yt=B('you',2)-.1, hf=B('all')-.5;
  // a light bulb in two halves; the right one can be missing. The dot is its light
  const GL='M105 290C105 245 30 215 30 140A120 120 0 0 1 270 140C270 215 195 245 195 290Z',bulb=(w,css,s)=>{const n='b'+w,e=add('abs',`<svg width=${w} height=${w*1.3} viewBox="0 0 300 390" style="overflow:visible"><defs><clipPath id=${n}l><path d="M0 -20H150V400H0Z"/></clipPath><clipPath id=${n}r><path d="M150 -20H320V400H150Z"/></clipPath></defs><g clip-path="url(#${n}l)"><path d="${GL}" fill="#fffdf6" stroke="${INK}" stroke-width=9 /><rect x=103 y=302 width=94 height=22 rx=11 fill="${INK}"/><rect x=103 y=332 width=94 height=22 rx=11 fill="${INK}"/><rect x=124 y=362 width=52 height=18 rx=9 fill="${INK}"/></g><g clip-path="url(#${n}r)" class=miss fill=none stroke="${INK}" stroke-opacity=.38 stroke-width=7 stroke-dasharray="3 19" stroke-linecap=round><path d="${GL}"/><rect x=103 y=302 width=94 height=22 rx=11 /><rect x=103 y=332 width=94 height=22 rx=11 /></g><g class=full opacity=0><path d="${GL}" fill="#fffdf6" stroke="${INK}" stroke-width=9 /><rect x=103 y=302 width=94 height=22 rx=11 fill="${INK}"/><rect x=103 y=332 width=94 height=22 rx=11 fill="${INK}"/><rect x=124 y=362 width=52 height=18 rx=9 fill="${INK}"/></g><path d="M150 26V290" class=cutl stroke="${INK}" stroke-width=9 stroke-linecap=round /></svg>`,css,s);return e};
  open('sun',v0-.33,527,864,44,{arc:0});
  // in both apps: a tab for the chat, and one for the agent
  scene('tabs',v0-.3,hf+.4,s=>{
    const cin=v0-.12,ca=B('chat')-.06,ag=B('agent')-.1,X=[150,1000],W_=770,Y=210,H_=640,c=X.map((x,i)=>{const e=add('abs paper card',`<div class="abs big" style="left:52px;top:44px;font-size:96px">${['ChatGPT','Claude'][i]}</div>`,`left:${x}px;top:${Y}px;width:${W_}px;height:${H_}px;background:#fff`,s),sg=add('abs','',`left:46px;top:186px;width:${W_-92}px;height:136px;border-radius:44px;background:#17191c12`,e),kn=add('abs','',`left:12px;top:12px;width:${(W_-116)/2}px;height:112px;border-radius:34px;background:${INK}`,sg),tb=['Chat',i?'Code':'Codex'].map((n,j)=>add('abs mid',n,`left:${12+j*(W_-116)/2}px;top:12px;width:${(W_-116)/2}px;height:112px;font-size:70px;font-weight:580;letter-spacing:-.02em`,sg));
      // under the chat: old chats; under the agent: folders
      const l1=add('abs','','inset:0',e),l2=add('abs','','inset:0',e);[0,1,2].forEach(j=>{add('abs','',`left:60px;top:${384+j*78}px;width:${[520,400,580][(j+i)%3]}px;height:34px;border-radius:17px;background:#17191c14`,l1);add('abs',`<div class=abs style="left:0;top:0;width:76px;height:60px">${FOLDER}</div><div class=abs style="left:108px;top:14px;width:${[380,280,440][(j+i)%3]}px;height:34px;border-radius:17px;background:#17191c14"></div>`,`left:60px;top:${370+j*82}px;width:640px;height:62px`,l2)});ev(cin+i*.12+.05,'pop');return{e,kn,tb,l1,l2,a:cin+i*.12,z:ag+(i?.3:0)}});
    const tx=(i,j)=>[X[i]+46+12+(W_-116)/2*(j+.5),Y+186+138],click=(t,[x,y])=>{go(t-.05,.08,x,y,20);go(t+.04,.16,x,y,28);ev(t,'tick')};
    go(ca-.42,.4,...tx(0,0),28,120);click(ca+.06,tx(0,0));go(ag-.3,.32,...tx(0,1),28,50);click(ag+.06,tx(0,1));go(ag+.12,.28,...tx(1,1),28,90);click(ag+.44,tx(1,1));
    // but which one? it goes back again
    go(B('but')+.02,.38,...tx(1,0),28,46);
    return t=>c.forEach(({e,kn,tb,l1,l2,a,z},i)=>{pop(e,t,a,hf,{s:.9});const k=P(t,ca+.06,.14),q=P(t,ag+(i?.44:.06),.24,io);kn.style.opacity=k;kn.style.transform=`translateX(${(W_-116)/2*q}px)`;tb.forEach((b,j)=>b.style.color=k>.5&&(q>.5?j:!j)?'#fff':'#17191c99');l1.style.opacity=1-q;l2.style.opacity=q})});
  scene('half',hf,ta+.3,s=>{
    const al=B('all')-.1,ide=B('idea')-.1,ca=B('clue')-.05,ag=Math.max(ca+.55,B('one',2)+.05),o=ta-.42;
    const b=bulb(340,'left:790px;top:120px;width:340px;height:442px;transform-origin:50% 90%',s),q=add('abs bub me','Something for dogs …','left:0;top:210px;height:116px;line-height:112px;border-radius:58px;padding:0 50px;font-size:56px;transform-origin:100% 60%',s);q.style.left=720-wide(q)+'px';
    const C=[['Chat?','paper',330,ca],['Agent?','tl',1190,ag]].map(([n,c,x,a])=>{ev(a,'pop');return[add('abs mid '+c,n,`left:${x}px;top:760px;width:400px;height:150px;border-radius:75px;font-size:80px;font-weight:580;letter-spacing:-.025em`,s),a]});
    ev(al,'pop');ev(ide,'pop');go(al-.3,.5,960,120+140*340/300,50,40);go(ca-.3,.5,530,716,44,40);go(ag-.32,.55,1390,716,44,110);
    return t=>{pop(b,t,al-.1,o,{s:.7});pop(q,t,ide-.05,o);C.forEach(([e,a])=>pop(e,t,a-.1,o))}});
  // the cloud of the assistant, on the same servers; the drawn dot rolls up it, right on top of the filmed ball
  const HF=track([[ta+.3,0],[tD-.62,50],[tD+.2,53]]),[HX,HY,HR]=[1,2,3].map(j=>track([[0,1132,442,55],[4,1124,428,54],[8,1117,414,52],[12,1110,403,50],[16,1101,393,49],[20,1090,386,48],[24,1079,379,48],[28,1068,374,48],[32,1057,371,48],[36,1047,368,48],[40,1038,367,48],[44,1029,366,48],[48,1022,366,48],[54,1015,366,48]].map(p=>[p[0],p[j]])));
  go(ta-.46,.46,1132,442,55,130);ground('sun',ta,1,1132,442,{name:'helper',t:ta+.28,out:tD-.2,early:.26,at:[1017,366],zoom:.06,map:HF});ev(ta,'whoosh');
  path(ta,tD-.2-ta,k=>{const t=ta+(tD-.2-ta)*k,i=cl(HF(t),0,54),z=1+.06*cl((t-ta-.28)/(tD-.48-ta));return{x:1017+(HX(i)-1017)*z,y:366+(HY(i)-366)*z,r:HR(i)*z}}); label(ta+.45,'The assistant',INK,Math.max(1,tD-ta-1.2));
  scene('twins',tD-.3,yt+.2,s=>{const mk=(a,b,x)=>{const n=add('abs',a,`left:${x+6}px;top:330px;font-size:74px;font-weight:460;color:#17191cb0`,s),w=add('abs big',b+'<b class=e></b>',`left:${x}px;top:432px;font-size:236px`,s);return[n,w]};
    const d=mk('ChatGPT','Dot',260),c=mk('Claude','Duet',1060),t1=B('dot')-.12,no=B('no',2)-.02,t2=B('claude')-.1,t3=B('duet')-.12,o=yt-.35,e1=endOf(d[1],38),e2=endOf(c[1],38);ev(tD+.05,'tick');go(tD-.16,.5,e1[0],e1[1]-23,23,60);ev(t1+.1,'pop');ev(t2+.05,'tick');
    // no relation: the red one shakes its head
    path(no,.85,k=>({x:e1[0]+Math.sin(k*Math.PI*6)*19*Math.sin(Math.PI*k),y:e1[1]-23,r:23}));[0,1,2].forEach(i=>ev(no+.1+i*.26,'tick'));
    go(t3-.3,.5,e2[0],e2[1]-23,23,190);ev(t3+.15,'pop');const nt=add('abs','Needs a paid plan, and isn’t in every country yet',`left:1070px;top:712px;font-size:36px;font-weight:460;color:#17191ca8;white-space:nowrap`,s);
    return t=>{show(d[0],t,tD-.05,o);show(d[1],t,t1,o);show(c[0],t,t2,o);show(c[1],t,t3,o);show(nt,t,t3+.35,o)}});
  // the bridge: you on one side, the agents on the other, and the assistant in between
  scene('bridge',yt-.35,z0+.3,s=>{
    const lo=B('loud')-.15,tg=B('together')+.05,wh=B('when')-.15,bc=B('becomes'),jb=B('job')-.1,it=B('does')-.1,or=B('or')-.05,an=B('agent',2)-.15,wi=B('will')-.1,o=z0-.6,DX=960;
    const sv=add('abs','<svg width=1920 height=1080 style="overflow:visible;filter:drop-shadow(0 26px 34px #7a520c50)"><defs><linearGradient id=bg x1=0 y1=0 x2=.3 y2=1><stop offset=0 stop-color="#fff"/><stop offset=1 stop-color="#ece8e0"/></linearGradient></defs><path fill="url(#bg)" d="M540 980 Q960 360 1380 980 L1270 980 Q960 560 650 980 Z"/></svg>','left:0;top:0;transform-origin:960px 980px',s);
    const ty=x=>{const u=(x-540)/840;return (1-u)*(1-u)*980+2*u*(1-u)*360+u*u*980},DY=ty(DX)-44;
    const L=[['You',96,yt],['Agents',1400,or]].map(([n,x,a])=>[add('abs lab',n,`left:${x}px;top:110px;font-size:48px`,s),a]);
    const bb=(x,c,css,or_)=>add('abs bub '+c,x,`height:112px;line-height:${c=='me'?109:107}px;border-radius:56px;padding:0 48px;font-size:54px;transform-origin:${or_};${css}`,s),q1=bb('Something for dogs …','me','left:90px;top:210px','0 100%'),q2=bb('Birthday cakes?','paper','left:0;top:400px','50% 100%'),q3=bb('For dogs. Yes!','me','left:90px;top:590px','0 100%');q2.style.left=DX-wide(q2)/2+'px';
    go(yt-.45,.4,540,ty(540)-44,44,60);path(yt-.05,.7,k=>{const x=540+420*out(k);return{x,y:ty(x)-44-Math.sin(k*Math.PI)*20,r:44}});ev(yt-.3,'whoosh2');ev(yt+.05,'pop');ev(lo+.05,'pop');ev(tg+.05,'pop');
    // the idea gets its other half, and turns into two jobs
    const bl=bulb(230,`left:${DX-115}px;top:190px;width:230px;height:299px;transform-origin:50% 90%`,s),hf=bl.querySelector('.full'),ms=bl.querySelector('.miss'),ct=bl.querySelector('.cutl'),gw=add('abs','',`left:${DX-420}px;top:-120px;width:840px;height:840px;border-radius:50%;background:radial-gradient(closest-side,#fff9,#fff0)`,s);s.prepend(gw);ev(wh+.05,'tick');ev(bc+.3,'done');
    const PAW=c=>`<g fill="${c}"><ellipse cx=50 cy=64 rx=24 ry=20 /><ellipse cx=19 cy=42 rx=10 ry=13 transform="rotate(-20 19 42)"/><ellipse cx=39 cy=24 rx=10 ry=14 /><ellipse cx=61 cy=24 rx=10 ry=14 /><ellipse cx=81 cy=42 rx=10 ry=13 transform="rotate(20 81 42)"/></g>`;
    const W1=300,H1=380,j1=add('abs',`<div class=abs style="inset:0;border-radius:22px;background:linear-gradient(160deg,#1c5254,#0f3638);box-shadow:0 20px 44px #0004"></div><div class="abs big c" style="width:${W1}px;top:38px;font-size:58px;color:#fff;line-height:1.02;white-space:normal">Cakes<br>for dogs</div><svg class=abs style="left:75px;top:184px" width=150 height=130 viewBox="0 0 100 90">${PAW('#f2cd72')}</svg><div class=abs style="left:0;width:${W1}px;text-align:center;top:322px;font-size:30px;color:#fffc;font-weight:480">from Nora’s Bakery</div>`,`left:0;top:0;width:${W1}px;height:${H1}px`,s),tk=add('abs',tick('#2f9e6b',76),`right:-26px;top:-28px;line-height:0`,j1);
    const W2=430,H2=300,j2=add('abs',`<div class=abs style="inset:0;border-radius:22px;background:#fff;box-shadow:0 20px 44px #0004;overflow:hidden"><div class=abs style="left:22px;top:17px;width:12px;height:12px;border-radius:9px;background:#cfccc6;box-shadow:20px 0 #cfccc6,40px 0 #cfccc6"></div><div style="position:absolute;left:0;top:46px;width:${W2}px;height:${H2-46}px;background:#f4f1ea"><div class="abs big" style="left:30px;top:32px;font-size:44px;opacity:.5">Order page</div>${[[30,104,190],[30,142,140],[262,76,138]].map(([l,t,w],i)=>`<div class=abs style="left:${l}px;top:${t}px;width:${w}px;height:${i>1?126:22}px;border-radius:${i>1?18:11}px;background:#17191c14"></div>`).join('')}</div><div class=pg style="position:absolute;left:0;top:46px;width:${W2}px;height:${H2-46}px;background:#f2cd72;opacity:0"><div class="abs big" style="left:30px;top:30px;font-size:44px">Order here</div><div class=abs style="left:30px;top:96px;font-size:30px;font-weight:460">Dog cake, $24</div><div class=abs style="left:30px;top:166px;height:56px;line-height:54px;border-radius:28px;padding:0 30px;background:${INK};color:#fff;font-size:28px;font-weight:520">Order</div><svg class=abs style="left:262px;top:76px" width=140 height=126 viewBox="0 0 100 90">${PAW('#a8622a')}</svg></div></div>`,`left:0;top:0;width:${W2}px;height:${H2}px;z-index:2`,s),pg2=j2.querySelector('.pg');
    ev(jb+.1,'pop');ev(it+.15,'done');ev(it+.3,'whoosh2');
    // over on the other side
    const LP='<svg width=70 height=70 viewBox="0 0 250 250" style="display:block"><path d="M214 92A96 96 0 1 0 221 125" fill=none stroke="#fff" stroke-width=30 stroke-linecap=round /><path d="M226 40v62h-62" fill=none stroke="#fff" stroke-width=30 stroke-linecap=round stroke-linejoin=round /></svg>',AG=[0,1,2].map(i=>{const a=or-.05+i*.1;ev(a+.05,'tick');return[add('abs tl card',`<div class=lp style="position:absolute;left:34px;top:36px;transform-origin:35px 35px">${LP}</div><div class="abs big" style="left:128px;top:40px;font-size:62px">Agent</div>`,`left:1400px;top:${200+i*166}px;width:410px;height:142px`,s),a]}),me_=bb('I will.','paper','left:0;top:0;height:104px;line-height:99px;border-radius:52px;font-size:56px','0 100%');me_.style.left='1146px';me_.style.top='219px';me_.style.zIndex=3;me_.style.transformOrigin='100% 100%';ev(wi+.02,'pop');ev(wi+.5,'done');
    return t=>{const z=P(t,o,.32,io),k=P(t,yt-.3,.7,back);put(sv,cl((t-yt+.3)/.15)*(1-z));sv.style.transform=`scaleY(${mix(.1,1,k)})`;show(L[0][0],t,L[0][1],o);show(L[1][0],t,L[1][1],o);L.forEach(([e])=>e.style.opacity*=.62);
      pop(q1,t,yt-.02,wh-.05);pop(q2,t,lo,wh-.1);pop(q3,t,tg,wh);
      const f=P(t,bc+.15,.4,io);pop(bl,t,wh-.02,jb-.05,{s:.7});hf.setAttribute('opacity',f);ms.setAttribute('opacity',1-f);ct.setAttribute('opacity',1-f);bl.style.transform+=` scale(${1+.1*Math.exp(-(((t-bc-.38)/.13)**2))})`;gw.style.opacity=f*(1-P(t,jb+.1,.5));
      // the poster: done here, and handed to you; the page: over the bridge
      const a=P(t,jb-.02,.45,back),m1=P(t,it+.38,.6,io),m2=P(t,an-.05,.7,io);
      put(j1,cl((t-jb+.02)/.12)*(1-z),mix(DX-W1-62,150,m1),mix(96,250,m1)-70*Math.sin(Math.PI*m1)-16*z,mix(.55,1,a)*mix(.98,1.18,m1),mix(0,-4,m1));pop(tk,t,it+.08);
      put(j2,cl((t-jb+.02)/.12)*(1-z),mix(DX-22,1390,m2),mix(140,372,m2)-60*Math.sin(Math.PI*m2)-16*z,mix(.55,1,a)*mix(1,.98,m2),4*Math.sin(Math.PI*m2));
      AG.forEach(([e,a],i)=>{pop(e,t,a-.05,o,{s:.85});const on=i==0;e.style.opacity*=on?1:1-P(t,an+.1,.35);if(on)e.firstChild.style.transform=`rotate(${360*Math.max(0,t-wi)*.9}deg)`});pop(me_,t,wi-.05,o);pg2.style.opacity=P(t,wi+.38,.35)}});
  /* ── and behind all three, a model ────── */
  const K=(w,n)=>W('strength',w,n), w9=S('own');
  open('ink',z0-.33,960,620,64);
  scene('strength',z0-.3,w9+.2,s=>{
    const al=K('behind')-.1,md=K('model')-.15,pk=K('you')-.05,sg=K('strong'),sm=K('small')-.1,qk=K('quick')-.15,bi=K('big')-.1,hd=K('harder')-.25,cd=K('claude')-.1,op=K('opus')-.1,mo=K('most')-.15,fa=K('fable')-.1,mk_=K('make')+.1,o=w9-.55;
    const PL=[['Chat','paper',430],['Agent','tl',960],['Assistant','',1490]].map(([n,c,x],i)=>{const a=al+i*.12;ev(a+.05,'tick');return[add('abs mid '+c,n,`left:${x-210}px;top:150px;width:420px;height:140px;border-radius:70px;font-size:74px;font-weight:580;letter-spacing:-.025em;${c?'':`background:${SUN};color:${INK}`}`,s),a]});
    const ln=add('abs',`<svg width=1920 height=1080 fill=none stroke="#fff" stroke-opacity=.45 stroke-width=7 stroke-linecap=round>${[430,960,1490].map(x=>`<path d="M960 620C960 440 ${x} 480 ${x} 300" pathLength=1 stroke-dasharray="1 1"/>`).join('')}</svg>`,'left:0;top:0',s),lp=[...ln.querySelectorAll('path')],ml=add('abs big','The model','left:0;top:760px;font-size:130px;color:#fff',s);ml.style.left=960-wide(ml)/2+'px';ev(md+.1,'pop');
    path(md-.05,.5,k=>({x:960,y:620,r:64+34*Math.sin(Math.PI*k)+16*k}));
    // four strengths: the dot grows from one to the next
    const X=[430,740,1130,1610],R=[38,64,100,150],Y=500,rg=X.map((x,i)=>{ev(pk+.15+i*.1,'tick');return add('abs','',`left:${x-R[i]-14}px;top:${Y-R[i]-14}px;width:${2*R[i]+28}px;height:${2*R[i]+28}px;border-radius:50%;box-shadow:inset 0 0 0 5px #ffffff38;background:#ffffff0a`,s)});
    const at=k=>{const u=cl(k)*3,i=Math.min(2,Math.floor(u)),f=u-i;return{x:mix(X[i],X[i+1],f),y:Y,r:mix(R[i],R[i+1],f)}};
    go(pk-.1,.5,X[0],Y,R[0],60);path(pk+.42,sm-.36-pk-.42,k=>at(io(k)));go(sm-.34,.42,X[0],Y,R[0],150);go(bi-.28,.5,X[3],Y,R[3],130);go(op-.3,.45,X[2],Y,R[2],70);go(fa-.3,.45,X[3],Y,R[3],0);
    const qt=[0,1,2].map(i=>{const a=qk+i*.13;ev(a+.03,'tick');return[add('abs',tick('#2f9e6b',62),`left:${X[0]-107+i*76}px;top:${Y-R[0]-120}px;line-height:0`,s),a]}),dt=[0,1,2].map(i=>add('abs','',`left:${X[3]-73+i*58}px;top:${Y-R[3]-84}px;width:30px;height:30px;border-radius:50%;background:#fff`,s));
    const cp=[['quick',0,qk],['thinks harder',3,hd]].map(([x,i,a])=>{const e=add('abs',x,'left:0;top:700px;font-size:60px;font-weight:460;color:#fff;white-space:nowrap',s);e.style.left=X[i]-wide(e)/2+'px';return[e,a]});
    const NM=[['Claude',['Haiku','Sonnet','Opus','Fable'],[62,72,88,112],690,cd,1],['ChatGPT',['Luna','Terra','Sol','Astra'],[44,48,56,68],850,cd+.3,.6]].map(([c,n,z,y,a,q])=>{const l=add('abs',c,`left:96px;top:${y+(q<1?6:24)}px;font-size:46px;font-weight:460;color:#fff;white-space:nowrap`,s);return{l,a,q,n:n.map((x,i)=>{const e=add('abs big',x,`left:0;top:${y+(q<1?58-z[i]:96-z[i])}px;font-size:${z[i]}px;color:#fff`,s);e.style.left=X[i]-wide(e)/2+'px';return e})}});ev(cd,'pop');ev(cd+.3,'tick');
    const ch=['Write the menu','Do the sums','Build a website'].map((x,i)=>{const a=mo+i*.16;ev(a+.05,'pop');const e=add('abs paper',`${tick('#2f9e6b',48)}<span style="margin-left:18px">${x}</span>`,`left:0;top:${86+i*96}px;height:82px;border-radius:41px;padding:0 34px 0 20px;display:flex;align-items:center;font-size:44px;font-weight:520;white-space:nowrap`,s);e.style.left=X[2]-wide(e)/2+'px';return[e,a]});
    const nt=add('abs','Opus and Fable need a paid plan','left:0;top:966px;font-size:38px;font-weight:440;color:#fff;white-space:nowrap',s);nt.style.left=X[3]+150-wide(nt)+'px';
    // the kind that makes your head hurt: a knot, until the big one has thought about it
    const kn=add('abs','<svg width=1920 height=1080><path fill=none stroke="#fff" stroke-width=9 stroke-linecap=round stroke-linejoin=round /></svg>','left:0;top:0',s),kp=kn.querySelector('path'),N=150;ev(fa+.3,'whoosh2');ev(mk_+.55,'done');
    return t=>{PL.forEach(([e,a])=>pop(e,t,a-.05,pk-.15));lp.forEach((p,i)=>{p.style.strokeDashoffset=1-P(t,md-.15+i*.05,.45,io);p.style.opacity=(t>md-.15?1:0)*(1-P(t,pk-.15,.3))});show(ml,t,md,pk-.15);
      rg.forEach((e,i)=>pop(e,t,pk+.1+i*.1,o,{s:.6}));qt.forEach(([e,a])=>pop(e,t,a,bi-.1));dt.forEach((e,i)=>{const q=P(t,hd-.1+i*.1,.25)*(1-P(t,cd-.1,.3));put(e,q,0,-16*Math.max(0,Math.sin((t-hd)*6-i*.9)))});
      cp.forEach(([e,a])=>show(e,t,a-.05,cd-.3,{dy:14}));
      NM.forEach(({l,a,q,n})=>{show(l,t,a,o,{dy:10});l.style.opacity*=.6*q+.05;n.forEach((e,i)=>{show(e,t,a+.05+i*.07,o,{dy:20});const on=i==3?P(t,fa-.1,.3):i==2?P(t,op-.1,.3)*(1-P(t,fa-.1,.3)):0,any=P(t,op-.1,.3);e.style.opacity*=q*mix(1,mix(.42,1,on),any)})});
      ch.forEach(([e,a])=>{pop(e,t,a-.05,o);e.style.opacity*=1-.62*P(t,fa-.1,.35)});show(nt,t,op+.25,o,{dy:10});nt.style.opacity*=.5;
      const u=P(t,mk_,.75,io),a=P(t,fa+.15,.5),w=(t-fa)*1.3;if(a>0){let d='';for(let i=0;i<=N;i++){const q=i/N,g=q*Math.PI*2,kx=X[3]+Math.sin(g*5+w*.5)*150*(.55+.45*Math.cos(g*2+.6))+24*Math.sin(g*11),ky=190+Math.cos(g*4+w*.35)*92*(.6+.4*Math.sin(g*3+1))+15*Math.cos(g*13);d+=(i?'L':'M')+mix(kx,X[3]-190+380*q,u).toFixed(1)+' '+mix(ky,230,u).toFixed(1)}kp.setAttribute('d',d)}kn.style.opacity=a*(1-P(t,o,.3))}});
  /* ── a folder on your computer, and the same one in the cloud ── */
  const O=(w,n)=>W('own',w,n), n0=S('inbuilt'), ox=n0-.62, so=O('so'), th=O('there');
  // the cloud is a data centre: a paper cloud on a row of server racks. The lid closes, and the drawn dot makes the jump (noball.py)
  const TO=th-.68,TL_=th+.02,CX=1285,CY=161,zo=.03,FR=track([[so-.35,0],[TO-.04,41],[TL_,66],[th+.72,90],[ox+.1,118]]),zk=t=>1+zo*cl((t-w0+.07)/(ox-w0+.07)),at_=(x,y,r,t)=>({x:CX+(x-CX)*zk(t),y:CY+(y-CY)*zk(t),r:r*zk(t)});
  go(w0-.81,.46,742,673,53,130);ground('sun',w0-.35,1,742,673,{name:'datacentre',t:w0-.07,out:ox,early:.26,at:[CX,CY],zoom:zo,map:FR});ev(w0-.35,'whoosh');
  path(w0-.35,TO-w0+.35,k=>{const t=w0-.35+(TO-w0+.35)*k;return at_(742,673+4*Math.sin(Math.PI*cl((t-TO+.14)/.14)),54,t)});      // it sits on the laptop, and dips before the jump
  path(TO,TL_-TO,k=>at_(mix(742,CX,k),mix(673,CY,k)-4*270*k*(1-k),mix(54,50,k),TO+(TL_-TO)*k));path(TL_,ox-.2-TL_,k=>{const t=TL_+(ox-.2-TL_)*k;return at_(CX,CY+5*Math.sin(Math.PI*cl((t-TL_)/.22)),50,t)});ev(TO+.02,'whoosh2');ev(TL_+.02,'pop');
  scene('own',w0-.1,n0+.1,s=>{s.style.transformOrigin=`${CX}px ${CY}px`;   // the drawings move with the slow camera
    const ins=O('inside'),fo=O('folder'),fi=O('files'),gh=O('github'),thg=O('thing'),f2=O('files',2),on=O('only'),cd=O('cloud'),W_=640,H_=420,lo=so-.5;
    const TL=[['menu',`<svg width=92 height=104 viewBox="0 0 92 104"><rect x=4 y=4 width=84 height=96 rx=10 fill="#fff" stroke="#17191c" stroke-width=6 /><path d="M22 34h48M22 54h48M22 74h30" stroke="${RED}" stroke-width=7 stroke-linecap=round /></svg>`],['prices',`<svg width=92 height=104 viewBox="0 0 92 104"><rect x=4 y=4 width=84 height=96 rx=10 fill="#fff" stroke="#17191c" stroke-width=6 /><path d="M4 32h84" stroke="#2f7a74" stroke-width=16 /><path d="M22 56h22M22 78h22M62 56h10M62 78h10" stroke="#17191c" stroke-width=7 stroke-linecap=round /></svg>`],['photos','<img src="frames/bakery/0002.jpg" style="width:112px;height:104px;object-fit:cover;border-radius:12px;display:block">']];
    const win=par=>{const e=add('abs','',`left:0;top:0;width:${W_}px;height:${H_}px;border-radius:22px;background:#fffdf8;transform-origin:0 0;box-shadow:0 0 0 5px #17191c22`,par);add('abs',`<div style="width:104px;height:82px">${FOLDER}</div><div class=big style="font-size:74px">Bakery</div>`,'left:30px;top:26px;display:flex;align-items:center;gap:24px',e);const k=TL.map(([n,h],i)=>add('abs',`<div style="height:108px;display:flex;justify-content:center">${h}</div><div style="text-align:center;font-size:42px;font-weight:520;margin-top:8px">${n}</div>`,`left:${30+i*200}px;top:170px;width:180px`,e));return{e,k}};
    // on the screen of the laptop, behind the ball
    const mk=add('abs','','left:0;top:0;width:1920px;height:1080px',s);mk.style.webkitMaskImage=mk.style.maskImage='radial-gradient(circle 55px at 742px 673px,transparent 98%,#000 100%)';const A=win(mk);quad(A.e,W_,H_,[[390,442],[752,426],[790,655],[424,695]]);
    // the same one, in the cloud: it flies over and stays
    const B=win(s),Z=.385,GX=1287,G=add('abs big','GitHub','left:0;top:782px;font-size:96px',s);G.style.left=GX-wide(G)/2+'px';const cl_=add('abs','the same folder, in a data centre','left:0;top:890px;font-size:44px;font-weight:460;white-space:nowrap;opacity:0',s);cl_.style.left=GX-wide(cl_)/2+'px';
    // the small green lights on the servers: dark, then they wake as the folder lands, and blink as they work
    const LI=[[1090,1089,[476,497,518.5,539,560,581.5,602.5,647.5]],[1175.5,1173.5,[481.5,503,524,545.5,566.5,590,610.5,656]],[1262.5,1260,[487.5,508.6,530.9,552.8,574,597.5,619,666]],[1353.5,1351,[492,514.8,537.6,559.7,582.4,605.2,627.3,675.6]],[1450,1446.2,[498.4,521.3,544,567.4,590.6,614.4,637.3,686.2]]].flatMap(([a,b,Y],i)=>Y.map((y,j)=>({e:add('abs','',`left:${mix(a,b,j/7)-4.5}px;top:${y-4.5}px;width:9px;height:9px;border-radius:50%;background:#1fe0a0;box-shadow:0 0 9px 3px #1fd69a99;opacity:0`,s),d:Math.hypot(i-2,j*.45)*.07,n:i*8+j})));
    const f0=O('a',3)-.15;ev(fo-.1,'pop');[0,1,2].forEach(i=>{ev(fi-.1+i*.12,'tick');ev(f2-.05+i*.12,'tick')});ev(gh,'pop');ev(f0,'whoosh2');ev(f0+.75,'done');
    return t=>{s.style.transform=`scale(${zk(t)})`;const a=P(t,fo-.25,.4),o=1-P(t,lo,.3,io),z=P(t,f0,.8,io),out_=1-P(t,ox-.05,.25,io);A.e.style.opacity=a*o;
      const wv=i=>Math.exp(-(((t-f2+.02-i*.12)/.13)**2));A.k.forEach((e,i)=>{pop(e,t,fi-.15+i*.12);e.style.transform+=` scale(${1+.1*wv(i)})`});B.k.forEach((e,i)=>e.style.transform=`scale(${1+.14*wv(i)})`);
      LI.forEach(l=>{const a=t-f0-.72-l.d,h=k=>{const v=Math.sin(l.n*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)},u=a*3.2+h(0),n=Math.floor(u),on=m=>h(m+1)>.42?1:.12;l.e.style.opacity=a<0?0:(1-P(t,ox-.28,.2,io))*cl(a/.08)*Math.max(1-a/.5,mix(on(n-1),on(n),cl((u-n)*4)))});
      const s0=.57,x=mix(426,GX-W_*Z/2,z),y=mix(440,266,z)-230*Math.sin(Math.PI*z),k=mix(s0,Z,z);B.e.style.opacity=cl((t-f0)/.12)*out_;B.e.style.transform=`translate(${x}px,${y}px) scale(${k}) rotate(${4*Math.sin(Math.PI*z)}deg)`;
      show(G,t,gh-.1,ox-.05);show(cl_,t,on-.05,ox-.05,{dy:14});cl_.style.opacity*=.75}});
  /* ── an AI in every program, and none of them talk ── */
  const N=(w,n)=>W('inbuilt',w,n), ar0=S('around');
  open('ink',n0-.35,CX,CY,51,{arc:0});
  const typed=(e,x,a,t,v=26)=>{e.textContent=x.slice(0,Math.max(0,Math.floor((t-a)*v)))}, keys=(x,a,v=26)=>{for(let i=0;i<x.length;i+=2)ev(a+i/v,'key')};
  scene('inbuilt',n0-.3,ar0+.1,s=>{
    const pl=N('places'),ml=N('mail')-.1,ps=N('photoshop')-.1,ha=N('handy')-.1,cs=N('closest'),cv=N('cleverest')-.15,te=N('teach')-.15,ot=N('others')-.05,hr=N('hear'),o=ar0-.55,Y=192,WH=640;
    const SP=(c,w=38)=>`<svg width=${w} height=${w} viewBox="0 0 40 40"><path d="M20 2c2 11 7 16 18 18-11 2-16 7-18 18-2-11-7-16-18-18C13 18 18 13 20 2Z" fill="${c}"/></svg>`;
    const[,w]=word(s,'AI is everywhere',{size:200,y:410,color:'#fff',t:N('met')-.1,b:ml-.42,arc:90,lead:.3});
    // the mail, with an AI inside
    const m=add('abs paper card','<div class="abs big" style="left:44px;top:38px;font-size:72px">Mail</div><div class=abs style="left:36px;top:150px;width:748px;height:150px;border-radius:24px;background:#17191c0b"></div><div class="abs big" style="left:70px;top:172px;font-size:50px">Mum</div><div class=abs style="left:70px;top:232px;font-size:46px;font-weight:440">Sunday dinner?</div>',`left:110px;top:${Y}px;width:820px;height:${WH}px`,s),rb=add('abs','','left:36px;top:326px;width:748px;height:278px;border-radius:24px;box-shadow:inset 0 0 0 4px #17191c26',m),bt=add('abs mid',`${SP('#fff')}<span style="margin-left:14px">Write a reply</span>`,`left:34px;top:176px;height:80px;padding:0 34px;border-radius:40px;background:${TEAL};color:#fff;font-size:42px;font-weight:540;white-space:nowrap`,rb),T=['Dear valued customer,','your dinner matters to us.'],tx=T.map((_,i)=>add('abs','',`left:34px;top:${24+i*68}px;font-size:50px;font-weight:460;white-space:nowrap`,rb));
    // the photo program, with another one
    const p=add('abs card','<div class="abs big" style="left:44px;top:38px;font-size:72px;color:#fff">Photoshop</div>',`left:990px;top:${Y}px;width:820px;height:${WH}px;background:linear-gradient(160deg,#4a5058,#33383f);box-shadow:0 30px 70px #0006`,s),PW=748,PHH=454,im=add('abs','',`left:36px;top:150px;width:${PW}px;height:${PHH}px;border-radius:24px;overflow:hidden`,p),pic_=f=>`<img src="frames/bakery/0002.jpg" style="position:absolute;left:0;top:0;width:${PW}px;height:${PHH}px;object-fit:cover;${f}">`;im.innerHTML=pic_('filter:grayscale(.85) contrast(.72) brightness(.62)')+`<div class=abs style="inset:0">${pic_('filter:saturate(1.2) contrast(1.05)')}</div><div class=abs style="top:0;width:8px;height:${PHH}px;background:#fff;box-shadow:0 0 14px #0008"></div>`;const[,pc,pv]=im.children,b2=add('abs mid',`${SP('#fff')}<span style="margin-left:14px">Fix the light</span>`,`left:34px;bottom:28px;height:80px;padding:0 34px;border-radius:40px;background:${TEAL};color:#fff;font-size:42px;font-weight:540;white-space:nowrap`,im);
    // each has a little AI of its own, and they have never met
    const gd=[[930,ml+.35],[1810,ps+.35]].map(([x,a])=>{ev(a+.1,'tick');return[add('abs','',`left:${x-58}px;top:${Y-30}px;width:84px;height:84px;border-radius:50%;background:radial-gradient(circle at 36% 28%,#fff 0,#c9d2d1 55%,#8fa19f 100%);box-shadow:0 8px 18px #0006`,s),a]});
    const B=(x,l,t,c,or)=>add('abs bub '+c,x,`left:${l}px;top:${t}px;height:108px;line-height:104px;border-radius:54px;padding:0 46px;font-size:54px;transform-origin:${or}`,s),q0=B('Mum is not a customer.',110,866,'paper','0 0'),q1=B('Noted!',690,44,'paper','100% 100%'),q2=B('Who’s Mum?',1408,44,'paper','100% 100%');q1.style.zIndex=q2.style.zIndex=9;
    ev(ml,'pop');ev(ps,'pop');ev(ha+.2,'tick');keys(T[0],ha+.3);ev(ha+.45,'whoosh2');ev(ha+1.25,'done');keys(T[1],cv);ev(te,'pop');ev(N('one',2)-.05,'pop');ev(ot+.1,'pop');
    const bx=110+36+34+wide(bt)-40,by=Y+326+176+66;go(ml-.25,.5,bx+20,by+6,26,120);go(ha+.06,.1,bx,by,18);go(ha+.2,.18,bx+20,by+6,26);go(ha+.42,.5,1430,Y+150+PHH-50,26,120);go(cs-.15,.6,960,930,40,140);go(te-.35,.45,110+wide(q0)-8,880,28,60);
    return t=>{w(t);pop(m,t,ml-.1,o,{s:.93});pop(p,t,ps-.1,o,{s:.93});bt.style.transform=`scale(${1-.06*Math.exp(-(((t-ha-.16)/.06)**2))})`;tx.forEach((e,i)=>typed(e,T[i],i?cv:ha+.3,t));const v=P(t,ha+.5,.85,io)*PW;pc.style.clipPath=`inset(0 ${PW-v}px 0 0)`;pv.style.left=v-4+'px';pv.style.opacity=v>1&&v<PW-1?1:0;
      gd.forEach(([e,a],i)=>{pop(e,t,a,o,{s:.3});const sh=i&&t>ot?Math.sin((t-ot)*13)*5*Math.exp(-(t-ot)*1.6):0;e.style.transform+=` translateX(${sh}px)`});pop(q0,t,te-.1,o);pop(q1,t,N('one',2)-.1,o);pop(q2,t,ot,o)}});
  /* ── and turned around: one AI, and the programs come to it ── */
  const A2=(w,n)=>W('around',w,n), t0=S('tools'), cx_=t0-.62;
  enter('teal','around',ar0-.35,[942,762,66],[942,762,66],cx_,{zoom:.045,arc:80,map:track([[A2('programs')-.75,0],[A2('it')+.1,58],[cx_-.1,118]])});
  scene('around',ar0-.1,t0+.1,s=>{
    const one=A2('one')-.1,kn=A2('know')-.2,pr=A2('programs')-.1,h=add('abs c big','One AI','top:110px;font-size:220px;color:#fff',s),h2=add('abs c','and your programs come to it','top:340px;font-size:60px;font-weight:460;color:#fff',s),b=add('abs bub paper','Mum: not a customer.','left:990px;top:600px;height:108px;line-height:104px;border-radius:54px;padding:0 46px;font-size:54px;transform-origin:0 100%',s);ev(one,'pop');ev(kn,'pop');[0,1,2,3,4].forEach(i=>ev(pr+.2+i*.4,'tick'));ev(cx_-.5,'done');
    return t=>{show(h,t,one-.1,cx_-.05);show(h2,t,pr,cx_-.05,{dy:16});h2.style.opacity*=.8;pop(b,t,kn-.1,pr-.5)}});
});
