chapters.push(()=>{
  /* ── Nora: the one example from here on ── */
  const r0=S('nora'), R=(w,n)=>W('nora',w,n), rx=S('folder')-.72;
  go(r0-.78,.45,470,540,60,120);ground('sun',r0-.33,1,470,540,{name:'shop',t:r0-.3,out:rx+.5,early:.3,zoom:0,max:120,map:track([[r0-.3,0],[r0+4.4,97],[rx+.6,120]])});ev(r0-.33,'whoosh');label(r0+.3,'One example: Nora’s bakery',INK,2.6);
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
    return t=>{const o=rx-.12;show(n1,t,no-.05,ch-.1);show(n2,t,ba-.3,ch-.1);pop(q1,t,wa-.1,ch+.2);const k=P(t,bu+.1,.5,io),c=Math.max(.01,Math.abs(Math.cos(Math.PI*k)));[A,B].forEach((e,j)=>{pop(e,t,ch-.15,o,{s:.93});e.style.transform+=` scaleX(${c})`;e.style.visibility=(k<.5)==!j?'':'hidden'});li.forEach(([e,a])=>show(e,t,a-.1,1e9,{dy:18,d:.3}));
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
  const re=S('result'), L=(w,n)=>W('loop',w,n), ag=L('agent');
  scene('chatwaits',l0-.3,ag+.3,s=>{
    const q=add('abs bub me','How do I make a website?','right:330px;top:300px;transform-origin:100% 100%',s),a=add('abs bub paper','First, choose a name. Good luck!','left:330px;top:500px;transform-origin:0 100%',s),w=L('waits');
    go(l0-.12,.5,276,570,28,120);ev(l0-.1,'tick');ev(L('answers'),'pop');[0,1].forEach(i=>go(w-.05+i*.42,.36,276,570,28,30,lin));
    return t=>{pop(q,t,l0-.22,ag-.4);pop(a,t,L('answers')-.12,ag-.4)}});
  scene('loop',ag-.4,re+.3,s=>{
    const cx=960,cy=545,R=330,rg=add('abs','<svg width=1920 height=1080><circle cx=960 cy=545 r=330 fill=none stroke="#fff" stroke-opacity=.22 stroke-width=10 pathLength=1 stroke-dasharray="1 1" transform="rotate(-90 960 545)"/></svg>','left:0;top:0',s),rc=rg.querySelector('circle');
    const N=[['Look',-90,L('looks'),0,-120],['Act',30,L('acts'),250,60],['Check',150,L('checks'),-300,60]],pos=(a,r=R)=>[cx+Math.cos(a*Math.PI/180)*r,cy+Math.sin(a*Math.PI/180)*r];
    const lb=N.map(([n,a,at,dx,dy])=>{const[x,y]=pos(a),e=add('abs big',n,`left:0;top:0;font-size:120px;color:#fff`,s);e.style.left=x+dx-wide(e)/2+'px';e.style.top=y+dy-60+'px';ev(at,'pop');return[e,at]});
    const at=(a)=>k=>{const[x,y]=pos(a(k));return{x,y,r:34}},g1=L('goes'),dn=L('done');
    go(ag-.35,.6,...pos(-90),34,120);path(L('acts')-.35,.45,at(k=>-90+120*io(k)));path(L('checks')-.35,.45,at(k=>30+120*io(k)));path(g1-.2,dn-.45-g1+.2,at(k=>150+(360*2+120)*(k*.55+.45*io(k))));go(dn-.4,.45,cx,cy,120,0);ev(dn+.02,'done');
    return t=>{const o=P(t,re-.4,.35,io);rc.style.strokeDashoffset=1-P(t,ag-.2,1.1,io);rc.style.opacity=1-o;lb.forEach(([e,a])=>{show(e,t,a-.12,re-.4);if(t>g1){const d=dotAt(t),i=lb.findIndex(q=>q[0]==e),[x,y]=pos(N[i][1]);e.style.opacity=(1-o)*(t>dn-.4?mix(.35,1,1):mix(.35,1,cl(1-Math.hypot(d.x-x,d.y-y)/300)))}})}});
  // the tick is drawn on the dot itself
  const dk=add('abs','<svg width=160 height=160 viewBox="0 0 160 160"><path d="M40 84l28 28 54-62" fill=none stroke="#fff" stroke-width=17 stroke-linecap=round stroke-linejoin=round pathLength=1 stroke-dasharray="1 1"/></svg>','left:880px;top:465px;z-index:9');const dkp=dk.querySelector('path');
  draws.push(t=>{const a=L('done')-.02,on=t>=a&&t<re-.1;dk.style.visibility=on?'visible':'hidden';if(on){dkp.style.strokeDashoffset=1-P(t,a,.3,io);dk.style.opacity=1-P(t,re-.4,.2)}});
  /* ── something finished ───────────────── */
  const Q=(w,n)=>W('result',w,n), ans=re, fin=Q('something'), sy=S('best'), fr=sy-.45;
  scene('made',ans-.35,fr+.2,s=>{
    const an=add('abs bub paper','First, choose a name. Then…','left:560px;top:454px;transform-origin:0 100%',s), wb=an.getBoundingClientRect();an.style.left=(1920-wb.width)/2+30+'px';
    const bx=(1920-wb.width)/2-32;go(ans-.25,.5,bx,524,26,80);
    const Y=250,web=add('abs paper','',`left:150px;top:${Y}px;width:720px;height:500px;border-radius:22px;overflow:hidden`,s), app=add('abs paper','',`left:940px;top:${Y-50}px;width:290px;height:600px;border-radius:44px`,s), game=add('abs paper','',`left:1300px;top:${Y}px;width:470px;height:500px;border-radius:22px;overflow:hidden`,s);
    web.innerHTML='<div class=abs style="left:26px;top:20px;width:14px;height:14px;border-radius:9px;background:#cfccc6;box-shadow:24px 0 #cfccc6,48px 0 #cfccc6"></div><div class=abs style="left:0;top:54px;width:720px;height:446px;background:#e9bd59"></div><div class="abs big" style="left:44px;top:120px;font-size:70px">Nora’s<br>Bakery</div><div class=abs style="left:46px;top:282px;font-size:28px">Fresh bread from 7 am</div><div class=abs style="left:46px;top:352px;font-size:27px;font-weight:500;background:#17191c;color:#fff;padding:15px 28px;border-radius:40px">Order a cake</div><svg class=abs style="left:392px;top:128px" width=300 height=300 viewBox="0 0 300 300"><ellipse cx=150 cy=236 rx=128 ry=20 fill="#b98524" opacity=.5 /><path d="M30 190C20 110 80 70 150 70s130 40 120 120c-3 34-32 42-120 42S33 224 30 190Z" fill="#a8622a"/><path d="M44 176C40 116 90 86 150 86s110 30 106 90" fill="none" stroke="#c98648" stroke-width=16 stroke-linecap=round /><path d="M92 122l28 50M142 108l28 54M192 114l24 48" stroke="#f4d9ae" stroke-width=13 stroke-linecap=round /></svg>';
    app.innerHTML='<div class=abs style="left:14px;top:14px;width:262px;height:572px;border-radius:32px;background:#12393b"></div><div class="abs" style="left:38px;top:54px;color:#fff;font-size:34px;font-weight:560">Today</div>'+[['Bread','07:00'],['Buns','08:30'],['Cakes','11:00'],['Coffee','all day']].map(([a,b],i)=>`<div class="abs paper ap" style="left:32px;top:${120+i*104}px;width:226px;height:88px;border-radius:18px;padding:14px 20px;font-size:29px;font-weight:520">${a}<div style="font-size:22px;font-weight:400;color:#17191c99">${b}</div></div>`).join('');
    game.innerHTML='<div class=abs style="inset:14px;border-radius:14px;background:#17191c;overflow:hidden"><div id=wd class=abs style="left:0;top:0"></div><div id=scr class=abs style="right:24px;top:16px;color:#fff;font:600 34px Mono">0</div></div>';
    const wd=game.querySelector('#wd'),scr=game.querySelector('#scr'),ap=[...app.querySelectorAll('.ap')];
    wd.innerHTML=Array.from({length:9},(_,i)=>`<div class=abs style="left:${250+i*175}px;top:${330-(i%3)*18}px;width:46px;height:${72+(i%3)*18}px;background:#e9bd59;border-radius:8px 8px 0 0"></div>`).join('')+'<div class=abs style="left:-400px;top:402px;width:4000px;height:80px;background:#2f7a74"></div>';
    const tw=Q('website')-.15,ta=Q('app')-.1,tg=Q('game')-.15,gx=1300+14+96,gy=Y+14+402-21;
    [tw,ta,tg].forEach(x=>ev(x+.15,'pop'));
    const sf=add('abs big','Something finished<b class=e></b>','left:0;top:430px;font-size:170px;color:#fff',s);sf.style.left=(1920-sf.getBoundingClientRect().width-50)/2+'px';const[sx,sy]=endOf(sf,30);go(fin-.05,.55,sx,sy-18,18,170);ev(fin+.45,'pop');go(tw-.1,.5,510,830,22,60);go(ta-.1,.45,1085,870,22,70);go(tg-.05,.42,gx,gy,21,150);
    const hop=.62; for(let k=0;k<1;k++)go(tg+.42+k*hop,hop-.14,gx,gy,21,118,x=>x);
    return t=>{s.style.opacity=1-P(t,fr-.22,.25,io);const o=P(t,fin-.12,.3,io),i=P(t,ans-.1,.5,back);show(sf,t,fin+.08,tw-.3,{od:.3});put(an,cl((t-ans+.1)/.2)*(1-o),0,60*o,mix(.8,1,i)-.12*o);
      [[web,tw,-4],[app,ta,3],[game,tg,4]].forEach(([e,a,r])=>{const k=P(t,a,.6,back);put(e,cl((t-a)/.18),0,110*(1-P(t,a,.6)),mix(.86,1,k),r*(1-k))});
      ap.forEach((e,k)=>show(e,t,ta+.12+k*.07));wd.style.transform=`translateX(${-(t-tg)*282}px)`;scr.textContent=Math.max(0,Math.floor((t-tg-.55)/hop)+1)}});
  /* ── something done? the agent. And that is a chat box too ── */
  const B2=(w,n)=>W('best',w,n), sa=S('three');
  scene('best',sy-.6,sa+.3,s=>{
    const mo=B2('if')-.15,us=B2('use'),ag=B2('agent'),z=us-.5,cb=B2('chat'),ty=cb+.1,wk=ty+1.05,o=sa-.5,BX=330,BY=500,BW=1260,BH=190;
    // what people want done; all of it goes into the dot
    const ch=[['Sort my mail','paper',-560,-250],['Plan my week','tl',-60,-360],['Write the menu','paper',470,-290],['Do the sums','ik',680,-30],['Build a website','tl',500,240],['Edit my photos','paper',-20,350],['Make a budget','ik',-560,230],['Find a supplier','paper',-690,-10]].map(([n,c,x,y],i)=>{const a=mo+i*.1;ev(a,'pop');return{e:add('abs mid '+c,n,'left:960px;top:540px;height:128px;padding:0 46px;border-radius:64px;font-size:58px;font-weight:540;white-space:nowrap',s),x,y,a}});ch.forEach(q=>{q.e.style.left=960-wide(q.e)/2+'px';q.e.style.top='476px'});
    go(sy-.62,.45,960,540,60,120);path(sy-.16,.3,k=>({x:960,y:540,r:mix(60,140,back(k))}));path(mo-.02,z-mo+.02,k=>({x:960,y:540,r:140+10*Math.sin(k*(z-mo)*5)}));ev(z,'whoosh2');
    const[,aw]=word(s,'An agent',{size:230,y:170,color:'#fff',t:ag-.1,b:o,arc:60,lead:.3,pd:.5});
    // the box you type in: the dot is its button, and when it has read you, it sets off and goes round and round
    const bx=add('abs paper','',`left:${BX}px;top:${BY}px;width:${BW}px;height:${BH}px;border-radius:${BH/2}px;transform-origin:50% 50%`,s),tx=add('abs','',`left:80px;top:58px;font-size:66px;line-height:1.1;font-weight:460;white-space:nowrap`,bx),T='Build me a website',cap=add('abs c lab','Codex or Claude Code','top:740px;font-size:46px;color:#fff',s);
    const R=BH/2+16,L=BW-BH,per=2*L+2*Math.PI*R,cx0=BX+BH/2,cx1=BX+BW-BH/2,cy=BY+BH/2,rim=d=>{d=((d%per)+per)%per;if(d<Math.PI*R){const a=-Math.PI/2+d/R;return[cx1+R*Math.cos(a),cy+R*Math.sin(a)]}d-=Math.PI*R;if(d<L)return[cx1-d,cy+R];d-=L;if(d<Math.PI*R){const a=Math.PI/2+d/R;return[cx0+R*Math.cos(a),cy+R*Math.sin(a)]}d-=Math.PI*R;return[cx0+d,cy-R]};
    const ring=add('abs',`<svg width=1920 height=1080><path d="M${cx1} ${cy-R}A${R} ${R} 0 0 1 ${cx1} ${cy+R}H${cx0}A${R} ${R} 0 0 1 ${cx0} ${cy-R}Z" fill=none stroke="#ffffff4d" stroke-width=7 pathLength=1 stroke-dasharray="1 1"/></svg>`,'left:0;top:0',s),rp=ring.querySelector('path');
    ev(cb-.1,'pop');go(cb-.25,.5,cx1,cy,46,150);for(let i=0;i<8;i++)ev(ty+i*.09,'key');const g1=wk-.28,g2=sa-.82;ev(g1-.05,'done');ev(g1,'whoosh2');go(g1-.12,.12,cx1,cy,38);path(g1,g2-g1,k=>{const t=k*(g2-g1),j=P(t,0,.22,io),[x,y]=rim(R*Math.PI/2*(1-j)+t*2100-.22*2100*.5*Math.min(1,t/.22));return{x:mix(cx1,x,j),y:mix(cy,y,j),r:mix(46,26,j)}});
    return t=>{aw(t);ch.forEach(({e,x,y,a},i)=>{const k=P(t,a-.1,.6,back),q=P(t,z+i*.012,.34,x=>x*x),d=(1+.035*(t-a))*k*(1-q);put(e,cl((t-a+.1)/.12)*(1-cl((q-.7)/.3)),x*d,y*d,mix(.4,1,k)*(1-.7*q))});
      pop(bx,t,cb-.3,o,{s:.9});const n=Math.floor((t-ty+.05)*24);tx.textContent=n>0?T.slice(0,n):'Ask anything';tx.style.opacity=n>0?1:.38;show(cap,t,cb+.25,o);cap.style.opacity*=.75;const u=P(t,g1+.1,.9,io);rp.style.strokeDashoffset=1-u;rp.style.opacity=u?1-P(t,o,.3):0}});
  /* ── three things to learn ────────────── */
  const h3=S('three'), d0=S('devices'), q0=S('place')-.3, H=(w,n)=>W('three',w,n), D=(w,n)=>W('devices',w,n);
  header(['App','Settings','Tools'],[d0-.15,S('two')-.2,S('builtin')-.85],S('map')-.15);
  open('white',h3-.33,960,540,46);
  // first the easy answer: open it, press new chat, type. Then the better question
  scene('three',h3-.3,d0+.5,s=>{
    const o1=H('you',2),a1=H('app'),pr=H('press'),nc=H('new'),an=H('and'),ty=H('type'),cg=H('congratulations'),bu=H('but'),we=H('well'),ta=H('app',2);
    const click=(t,x,y,r=24)=>{go(t-.04,.07,x,y,r*.68);go(t+.05,.16,x,y,r);ev(t,'tick')},WX=260,WY=84;
    const q=add('abs c big','How do you use it?','top:430px;font-size:150px',s);go(h3+.2,.5,960,320,32,90);
    // the icon, then the window
    const ic=add('abs ik','<svg class=abs style="left:72px;top:80px" width=216 height=204 viewBox="0 0 180 170"><path d="M34 8h112a30 30 0 0 1 30 30v56a30 30 0 0 1-30 30H92l-44 38v-38H34A30 30 0 0 1 4 94V38A30 30 0 0 1 34 8Z" fill="#fff"/></svg>','left:780px;top:340px;width:360px;height:360px;border-radius:82px',s);
    ev(o1+.1,'pop');go(a1-.36,.4,1092,652,30,90);click(a1+.14,1092,652,30);
    const ap=add('abs paper card','',`left:${WX}px;top:${WY}px;width:1400px;height:780px;background:#fff;transform-origin:700px 430px`,s),sb=add('abs','','left:0;top:0;width:380px;height:780px;border-radius:30px 0 0 30px;background:#17191c0d',ap);
    const gp=add('abs','','left:0;top:0;width:380px;height:300px',sb),ch=`<svg width=30 height=20 viewBox="0 0 30 20" style="margin-left:16px;vertical-align:middle"><path d="M3 4l12 11L27 4" fill=none stroke="${INK}" stroke-width=5 stroke-linecap=round stroke-linejoin=round /></svg>`;add('abs big','ChatGPT'+ch,'left:40px;top:36px;font-size:60px',gp);
    const nb=add('abs mid','<span style="font-weight:420;font-size:58px;margin-top:-6px">+</span>New chat','left:30px;top:128px;width:320px;height:88px;border-radius:26px;font-size:48px;font-weight:540;gap:18px',gp);
    [0,1,2,3,4].forEach(i=>add('abs','',`left:40px;top:${276+i*72}px;width:${[250,200,270,180,230][i]}px;height:26px;border-radius:13px;background:#17191c14`,sb));
    const old=add('abs','','left:380px;top:0;width:1020px;height:780px',ap);[[560,70,380],[70,190,560],[640,370,300],[70,490,460]].forEach(([x,y,w],i)=>add('abs','',`left:${x}px;top:${y}px;width:${w}px;height:84px;border-radius:42px;background:${i%2?'#17191c0d':'#17191c1f'}`,old));
    const hd=add('abs big','Ask me anything','left:380px;width:1020px;text-align:center;top:240px;font-size:88px',ap),bx=add('abs','','left:450px;top:400px;width:880px;height:130px;border-radius:65px;box-shadow:inset 0 0 0 4px #17191c2e;padding:34px 50px;font-size:50px;line-height:62px;font-weight:440;white-space:nowrap',ap),X='What’s for dinner?';
    go(pr-.16,.38,WX+350,WY+214,24,70);click(nc+.1,WX+350,WY+214);go(an-.1,.4,WX+1290,WY+410,24,90);for(let i=0;i<X.length;i+=2)ev(ty-.16+i/30,'key');
    // straight faced: a certificate, and the dot is the seal
    const ct=add('abs paper card','<div class="abs big" style="left:0;width:900px;text-align:center;top:84px;font-size:140px">Certificate</div><div class=abs style="left:0;width:900px;text-align:center;top:248px;font-size:58px;font-weight:440">for pressing New chat</div><div class=abs style="left:90px;top:420px;width:330px;height:4px;background:#17191c50"></div><svg class=abs style="left:640px;top:396px" width=150 height=150 viewBox="0 0 150 150"><path d="M44 0L18 132l32-20 20 32L84 8ZM106 0l26 132-32-20-20 32L66 8Z" fill="#b3261a"/></svg>','left:510px;top:236px;width:900px;height:520px',s);
    ev(cg-.1,'whoosh2');ev(cg+.5,'done');go(cg-.02,.46,1236,616,62,210);
    const nt=add('abs','Simplified. December 2026','left:1270px;top:970px;font-size:34px;font-weight:460;white-space:nowrap',s);
    // the better question
    const q2=add('abs c big','How do you use it <span style="display:inline-block">well?</span>','top:430px;font-size:150px',s),wl=q2.lastElementChild;go(bu-.12,.55,960,320,32,120);ev(we-.04,'pop');
    const[,w]=word(s,'Three compartments',{size:184,y:430,t:H('three'),b:ta-.4,arc:160});
    const c=cabinet(s),at=[[ta,H('where')],[H('settings'),H('behaves')],[H('tools'),H('reach')]];c.forEach((k,i)=>{const[a,a2]=at[i];k.e.style.transformOrigin='0 0';ev(a-.05,'pop');ev(a2,'tick');go(a-.34,.45,k.x+510,150,26,i?70:160)});
    return t=>{show(q,t,h3+.35,o1-.12,{od:.25});pop(ic,t,o1+.08,a1+.24);
      const e1=bu-.18,a0=a1+.26,n=P(t,nc+.12,.2);pop(ap,t,a0,e1,{s:.35});ap.style.opacity*=1-.72*P(t,cg-.12,.25);nb.style.background=`rgba(23,25,28,${.05+.13*(P(t,nc+.06,.06)-P(t,nc+.3,.4))})`;old.style.opacity=1-n;bx.style.opacity=n;show(hd,t,nc+.16);
      const L=Math.max(0,Math.floor((t-ty+.16)*30));bx.innerHTML=!L?'<span style="opacity:.42">In your own words …</span>':X.slice(0,L);
      pop(ct,t,cg-.12,e1,{s:.8,r:-2.5});show(nt,t,a0+.3,e1-.1,{dy:10});nt.style.opacity*=.55;
      show(q2,t,bu+.06,H('three')-.42);const v=P(t,we-.1,.4,back);wl.style.opacity=cl((t-we+.1)/.12);wl.style.transform=`scale(${mix(.7,1,v)})`;
      w(t);c.forEach((k,i)=>{pop(k.e,t,at[i][0]-.12);const u=P(t,d0-.4+i*.05,.55,io);if(u>0)put(k.e,1-u,(96+i*160-k.x)*u,-92*u,mix(1,.12,u));show(k.l,t,at[i][1]-.1);k.l.style.opacity*=.7})}});
  /* ── one: the app, on every screen ────── */
  const op=D('use');
  scene('app',d0-.2,op+.3,s=>{const[,w]=word(s,'The app',{size:330,y:360,t:D('app'),b:op-.5,arc:170});return w});
  enter('white','devices',op-.35,[532,865,42],[532,865,42],q0-.35,{zoom:0,filter:'brightness(1.04)',map:track([[D('install'),0],[D('phone')-.15,6],[D('phone')+.45,24],[D('tablet'),25],[D('tablet')+.5,40],[D('computer')-.25,41],[D('computer')+.6,66],[q0,120]])});
  scene('devices',op,q0+.3,s=>{
    const br=add('abs paper','','left:420px;top:150px;width:1080px;height:330px;border-radius:30px;overflow:hidden',s);br.innerHTML='<div class=abs style="left:0;top:0;width:1080px;height:104px;background:#e3e0da"></div><div class=abs style="left:32px;top:42px;width:20px;height:20px;border-radius:50%;background:#bdb9b1;box-shadow:34px 0 #bdb9b1,68px 0 #bdb9b1"></div><div class="abs" style="left:160px;top:22px;width:880px;height:60px;border-radius:30px;background:#fff;font-size:36px;line-height:58px;padding-left:32px;font-weight:460"></div><div class="abs" style="left:60px;top:170px;width:960px;height:96px;border-radius:48px;border:3px solid #17191c2a;font-size:42px;line-height:90px;padding-left:44px;color:#17191c70">Ask anything</div>';const url=br.children[2],U=['chatgpt.com','claude.ai','gemini.google.com'];
    const ins=add('abs mid','Install',`left:1290px;top:436px;width:270px;height:104px;border-radius:52px;background:${INK};color:#fff;font-size:52px;font-weight:560;box-shadow:0 20px 40px #0004`,s);ev(D('browser')-.1,'pop');ev(D('install')-.05,'pop');ev(D('phone'),'tick');ev(D('tablet'),'tick');ev(D('computer')+.2,'tick');
    // the same chat on all three screens
    const sm=D('same',1),sc2=D('same',2),as=D('wherever'),ch=D('left')+.1,R=[[288,429,173,313,15],[608,325,310,416,25],[1077,384,507,328,26]].map(([x,y,w,h,f])=>{const e=add('abs','',`left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;font-size:${f}px;line-height:1.25;font-weight:480`,s);
      const top=add('abs','Nora',`left:${f*.8}px;top:${f*.6}px;font-weight:600`,e),av=add('abs','',`right:${f*.8}px;top:${f*.55}px;width:${f*1.4}px;height:${f*1.4}px;border-radius:50%;background:${SUN}`,e);let y0=f*2.6;
      const b=[['Soup of the day?',1,sc2],['Fish soup.',0,sc2+.12],['And for dessert?',1,as+.05],['Bread, obviously.',0,ch-.1]].map(([m,me,a])=>{const q=add('abs',m,`${me?'right':'left'}:${f*.7}px;top:${y0}px;padding:${f*.38}px ${f*.7}px;border-radius:${f*1.1}px;white-space:nowrap;transform-origin:${me?100:0}% 100%;${me?`background:${INK};color:#fff`:'background:#fff;box-shadow:0 2px 8px #0002'}`,e);y0+=f*2.35;return[q,a]});return{e,top,av,b}});ev(sm,'pop');ev(sc2,'pop');ev(as,'tick');ev(ch-.05,'done');
    return t=>{const o=D('phone')-.45,u=q0-.45;show(br,t,D('browser')-.35,o);url.textContent=U[Math.min(2,Math.max(0,Math.floor((t-D('browser')+.25)/.42)))];pop(ins,t,D('install')-.15,o);R.forEach(r=>{put(r.e,1-P(t,u,.25));show(r.top,t,sm,1e9,{dy:8});pop(r.av,t,sm);r.b.forEach(([q,a])=>pop(q,t,a))})}});
});
