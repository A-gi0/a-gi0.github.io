chapters.push(()=>{
  /* ── how a machine learns: trial and error ── */
  const A=(w,n)=>W('alike',w,n), a0=S('alike'), gA=S('sum'), mi=A('millions'), ch=A('chess'), pn=A('protein'), putt=ch-1.3, fall=putt+.62;
  // points are where the ball touches the green; it looks smaller further away
  const TEE=[583,765],HOLE=[1290,600],END=[[905,745],[1535,645]],rad=y=>.0506*(y+540),ball=([x,y])=>({x,y:y-.95*rad(y),r:rad(y)}),along=(p,q,k)=>[mix(p[0],q[0],k),mix(p[1],q[1],k)];
  const roll=(t,d,p,q,e=out)=>path(t,d,k=>ball(along(p,q,e(k))));
  {const s=ball(TEE);go(a0-.8,.44,s.x,s.y,s.r,130);ground('white',a0-.35,1,s.x,s.y,{name:'golf',t:a0-.35,out:ch-.42,map:()=>0,max:0});ev(a0-.35,'whoosh')}
  scene('green',a0-.3,ch+.2,s=>{
    const g1=A('guesses'),fi=A('finds'),tr=A('tries'),wr=A('wrong');
    const q=add('abs big','How do you teach a machine?','left:126px;top:104px;font-size:112px',s),h=add('abs big','Trial and error','left:126px;top:96px;font-size:150px',s),n=add('abs','',`left:132px;top:264px;font:560 60px Mono;letter-spacing:-.04em;color:${RED};white-space:nowrap`,s);
    const sh=[0,1].map(()=>add('abs','','left:-50px;top:-50px;width:100px;height:100px;border-radius:50%',s));sh[0].style.background='radial-gradient(closest-side,#0000004d,#0000)';sh[1].style.background='radial-gradient(closest-side,#00000070,#0000)';
    // where earlier tries ended: scattered at first, then closer and closer to the hole
    const N=90,mk=Array.from({length:N},(_,i)=>{const w=1-(i/N)**.75*.93,a=rnd(i)*6.283,d=(.35+.65*rnd(i+.4))*w,x=HOLE[0]+Math.cos(a)*d*(Math.cos(a)<0?560:330),lo=(x<1257?678-.198*(x-142):457+.323*(x-1257))+30,hi=937-.241*(x-517)-34,y=cl(HOLE[1]+Math.sin(a)*d*150+8,lo,hi),z=Math.hypot((x-1290)/74,(y-600)/27)<1;const e=add('abs','',`left:${x-13}px;top:${y-6}px;width:26px;height:12px;border-radius:50%;background:${RED}`,s);return{e,x,y,z,t:mi-.12+(putt+.45-mi)*(i/N)}});
    const gh=Array.from({length:15},(_,i)=>{const m=mk[i*6+1];return{e:add('abs ball','','left:-50px;top:-50px;width:100px;height:100px',s),m,t:m.t-.4}});for(let i=0;i<9;i++)ev(mi+i*(putt-mi)/9,'tick');
    const ms=[[END[0],'this far off',fi-.05,tr-.5,-118],[END[1],'closer',tr+.62,mi-.4,62]].map(([p,x,a,b,dy])=>{const l=add('abs',`<svg width=1920 height=1080><path d="M${p[0]} ${p[1]}L${HOLE[0]} ${HOLE[1]}" stroke="${RED}" stroke-width=7 stroke-linecap=round stroke-dasharray="2 19" fill=none /></svg>`,'left:0;top:0',s),e=add('abs',x,`left:0;top:0;font-size:52px;font-weight:540;color:${RED};white-space:nowrap`,s),mx=(p[0]+HOLE[0])/2,my=(p[1]+HOLE[1])/2;e.style.left=mx-wide(e)/2+(dy>0?70:50)+'px';e.style.top=my+dy-30+'px';return{l,e,a,b,x0:Math.min(p[0],HOLE[0]),x1:Math.max(p[0],HOLE[0]),rev:p[0]>HOLE[0]}});
    roll(g1-.25,1.05,TEE,END[0]);ev(g1-.2,'whoosh2');ev(wr-.05,'wrong');roll(tr-.62,.5,END[0],TEE,io);roll(tr-.08,.85,TEE,END[1]);ev(tr-.05,'whoosh2');roll(mi-.3,.5,END[1],TEE,io);roll(putt,.62,TEE,HOLE,k=>1-(1-k)**1.7);ev(fall+.12,'done');hide(fall,ch-.16);
    // the drop: the same ball, cut off by the front edge of the hole
    const box=add('abs','',`inset:0;clip-path:path('M0 0H1920V600H1354A64 20 0 0 1 1226 600H0Z')`,s),bb=add('abs ball','','left:-100px;top:-100px;width:200px;height:200px',box);
    return t=>{show(q,t,a0+.1,A('mostly')-.25);show(h,t,A('trial')-.12,ch-.6);show(n,t,g1-.2,ch-.6,{dy:14});
      n.textContent='Try '+(t<tr-.1?1:t<mi-.1?2:Math.round(mix(3,5e6,P(t,mi-.1,putt+.5-mi,x=>x**3)))).toLocaleString('en-US');
      const d=dotAt(t),on=t<fall?1:1-P(t,fall,.12),y=d.y+.95*d.r,i0=P(t,a0-.05,.3);put(sh[0],on*i0,d.x+d.r*.78,y-d.r*.1,1);sh[0].style.transform+=` scale(${d.r*2.1/100},${d.r*.62/100})`;put(sh[1],on*i0,d.x+d.r*.1,y,1);sh[1].style.transform+=` scale(${d.r*1.3/100},${d.r*.3/100})`;
      const fo=1-P(t,ch-.42,.22,io);mk.forEach(m=>{m.e.style.opacity=m.z?0:P(t,m.t,.12)*.42*fo});
      gh.forEach(({e,m,t:a})=>{const k=P(t,a,.42),q=ball(along(TEE,[m.x,m.y],k));put(e,t>a&&t<a+.55?.5*(1-P(t,a+.4,.15)):0,q.x,q.y,q.r/50)});
      ms.forEach(m=>{const k=P(t,m.a,.45,io),o=P(t,m.b,.25,io);m.l.style.opacity=(k?1:0)*(1-o);const w=(m.x1-m.x0)*(1-k);m.l.style.clipPath=m.rev?`inset(0 0 0 ${m.x0+w-8}px)`:`inset(0 ${1920-m.x1+w-8}px 0 0)`;show(m.e,t,m.a+.2,m.b,{dy:12})});
      const f=P(t,fall,.3,x=>x*x),b=ball(HOLE);put(bb,t>=fall-.02&&f<1?1:0,b.x,b.y+150*f,b.r/100);bb.style.filter=`brightness(${1-.6*f})`}});
  // the chess one, the protein one… and yours
  scene('pair',ch-.4,gA+.2,s=>{
    const C=(x,t)=>{const e=add('abs paper card','',`left:${x}px;top:130px;width:780px;height:820px`,s);add('abs big c',t,'width:780px;top:704px;font-size:76px',e);return e},c1=C(150,'The next move'),c2=C(990,'The shape');
    const Z=78,ox=78,oy=52,sq=(f,r)=>[ox+(f+.5)*Z,oy+(r+.5)*Z],pawn=(x,y,c)=>`<g transform="translate(${x} ${y})" fill="${c}"><circle cy=-13 r=12 /><path d="M-9 -4h18l8 26h-34Z"/></g>`,rook=`<g fill="${INK}"><path d="M-25 -29h12v9h8v-9h10v9h8v-9h12v19l-8 7v22h8v10h-50v-10h8v-22l-8 -7Z"/></g>`;
    add('abs',`<svg width=780 height=700>${Array.from({length:64},(_,i)=>`<rect x=${ox+i%8*Z} y=${oy+(i>>3)*Z} width=${Z} height=${Z} fill="${(i%8+(i>>3))%2?'#cdc8be':'#f0ede7'}"/>`).join('')}${[[6,1],[5,2],[7,2],[2,2],[1,1]].map(([f,r])=>pawn(...sq(f,r),'#fff')+pawn(...sq(f,r),'none').replace('fill="none"','fill="none" stroke="#17191c" stroke-width=3.500')).join('')}${[[5,6],[6,6],[7,5]].map(([f,r])=>pawn(...sq(f,r),INK)).join('')}</svg>`,'left:0;top:0',c1);
    const R0=[3,6],best=[3,1],cand=[[[3,4],15],[[3,3],19],[best,31],[[2,6],11],[[1,6],14],[[4,6],9]].map(([p,r])=>{const[x,y]=sq(...p);return add('abs','',`left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px;border-radius:50%;background:${INK};`,c1)}),rk=add('abs',`<svg width=80 height=80 viewBox="-40 -40 80 80">${rook}</svg>`,'left:-40px;top:-40px',c1);
    const at=(c,[x,y])=>[c+x,130+y],g2=A('guesses',2),mv=A('move'),g3=A('guesses',3),sp=A('shape');
    {const[a,b]=at(150,sq(...R0)),[u,v]=at(150,sq(...best)),[h1,h2]=at(150,sq(3,3)),[k1,k2]=at(150,sq(1,6));path(ch-.2,.3,k=>({x:a,y:b-54,r:20*back(k)}));go(g2-.1,.3,k1,k2,20,50);go(g2+.24,.3,h1,h2,20,60);go(mv-.3,.36,u,v-54,20,60);ev(g2+.15,'tick');ev(g2+.5,'tick');ev(mv+.05,'pop')}
    // a chain of beads: most of it is folded, three guesses for the rest
    const B0=Array.from({length:19},(_,i)=>{const a=.54-i*.62,r=205-i*6.2;return[330+Math.cos(a)*r*1.06,300+Math.sin(a)*r*.92]}),tail=(da,cv)=>{let[x,y]=B0[0],a=Math.atan2(B0[0][1]-B0[1][1],B0[0][0]-B0[1][0])+da;return Array.from({length:9},()=>{a+=cv;x+=Math.cos(a)*42;y+=Math.sin(a)*42;return[x,y]})};
    const T3=[tail(-1.2,0).slice(0,6),tail(0,.16),tail(-.9,.05).slice(0,7)],cv=document.createElement('canvas');cv.width=780;cv.height=700;cv.style.cssText='position:absolute;left:0;top:0';c2.append(cv);const g=cv.getContext('2d'),bead=(x,y,r,c,o)=>{g.globalAlpha=o;const q=g.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);q.addColorStop(0,c[0]);q.addColorStop(1,c[1]);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
    const best3=T3[1].map(([x,y])=>[990+x,130+y]);go(pn-.25,.45,990+B0[0][0],130+B0[0][1],24,150);go(g3-.12,.28,990+T3[0][3][0],130+T3[0][3][1],20,20);go(g3+.2,.28,990+T3[2][3][0],130+T3[2][3][1],20,20);ev(g3+.1,'tick');ev(g3+.42,'tick');go(sp-.42,.24,990+B0[0][0],130+B0[0][1],22,20);path(sp-.16,.5,k=>{const u=k*8,i=Math.min(7,Math.floor(u)),f=u-i;return{x:mix(best3[i][0],best3[i+1][0],f),y:mix(best3[i][1],best3[i+1][1],f),r:24}});ev(sp+.3,'done');
    go(gA-.75,.4,960,540,44,120);
    return t=>{const o=gA-.5;pop(c1,t,ch-.24,o);pop(c2,t,pn-.4,o);const m=P(t,mv-.02,.4,io),p0=sq(...R0),p1=sq(...best);put(rk,1,mix(p0[0],p1[0],m),mix(p0[1],p1[1],m),1);cand.forEach((e,i)=>{put(e,.34*P(t,ch+.05+i*.05,.25)*(1-P(t,mv,.3)),0,0,mix(.4,1,P(t,ch+.05+i*.05,.35,back)))});
      g.clearRect(0,0,780,700);const k=P(t,pn-.2,.6);g.globalAlpha=.35*k;g.lineWidth=8;g.strokeStyle=INK;g.beginPath();B0.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();[...B0].reverse().forEach(([x,y],i)=>bead(x,y,24,['#4a5158','#15171a'],cl(k*1.6-i/19*.6)));
      const w=P(t,sp-.16,.5,lin)*9;T3.forEach((l,j)=>l.forEach(([x,y],i)=>{const a=P(t,g3-.3+j*.06+i*.02,.3);if(j==1&&i<w)bead(x,y,24,['#4a5158','#15171a'],1);else bead(x,y,19,['#8d9298','#8d9298'],.3*a*(1-P(t,sp-.05,.3)))}));g.globalAlpha=1}});
  /* ── the one everybody talks about ────── */
  const su=S('sum'), gu=S('guess'), Y=(w,n)=>W('sum',w,n), rs=Y('reason'), na=Y('naturally'), fi=Y('fine'), lm=Y('language')-.1;
  open('ink',su-.33,960,540,44);label(su+.3,'The language models','#fff',2.6);
  scene('sum',su-.3,rs+.6,s=>{
    const q=['Have you tried it?','It wrote my speech','My nan uses it','It planned our trip','Ask it!','It fixed my CV','Is it cheating?','It does my recipes','Wait, really?','It passed the exam','It named our cat','Mine is polite'].map((x,i)=>{const e=add('abs bub '+(i%3?'paper':''),x,`left:0;top:0;height:104px;line-height:${i%3?101:104}px;border-radius:52px;padding:0 42px;font-size:46px;transform-origin:${i%2?0:100}% 100%;${i%3?'':'background:#ffffff26;color:#fff'}`,s),c=i%4,r=Math.floor(i/4);e.style.left=cl([330,760,1190,1590][c]+(r%2?70:-50)+(rnd(i)-.5)*70-wide(e)/2,50,1870-wide(e))+'px';e.style.top=[150,450,760][r]+(rnd(i+.3)-.5)*120+'px';const a=su-.02+((i*5)%12)*.115;i%2||ev(a+.05,'tick');return[e,a,e.offsetLeft+wide(e)/2,e.offsetTop+52]});
    const [,w]=word(s,'Language models',{size:190,y:430,color:'#fff',t:lm+.1,b:rs-.05,arc:190});ev(lm-.35,'whoosh2');
    return t=>{const f=P(t,lm-.4,.42,x=>x*x);q.forEach(([e,a,x,y])=>{pop(e,t,a,lm-.2);e.style.transform+=` translate(${(960-x)*f*.7}px,${(500-y)*f*.7}px)`});w(t)}});
  enter('ink','steps',rs+.35,[151,880,36],[1443,466,35],gu-.95,{zoom:0,max:168,map:t=>(t-na+.1)*46});for(let i=0;i<5;i++)ev(na+.3+i*.42,'tick');
  scene('steps',rs+.7,gu+.2,s=>{
    const q=[['. . .',350,560,Y('what')],['Woof.',640,462,Y('what')+.35],['Ook.',900,378,Y('what')+.7],['We have poetry.',1130,262,Y('ahead')]].map(([x,l,tp,a])=>{const e=add('abs bub paper',x,`left:${l}px;top:${tp}px;height:92px;line-height:88px;border-radius:46px;padding:0 38px;font-size:44px;transform-origin:20% 100%`,s);ev(a,'pop');return[e,a]});
    const h=add('abs bub paper','Hello.',`left:1480px;top:316px;height:92px;line-height:88px;border-radius:46px;padding:0 38px;font-size:44px;transform-origin:0 100%`,s);ev(fi+.05,'pop');
    return t=>{q.forEach(([e,a])=>pop(e,t,a-.12,na-.25));pop(h,t,fi-.05,gu-.9)}});
  /* ── it guesses too: the next word ────── */
  const g0=S('guess'), n0=W('guess','thats')-.1, s0=W('guess','not')-.45, tw=[W('guess','word'),W('guess','next',3),W('guess','next',4)], learn=W('guess','seen'), sense=W('guess','guesses'), not=W('guess','not',2);
  open('white',g0-.35,960,540,44);
  scene('alsoguess',g0-.3,s0+.4,s=>{
    const G=(w,n)=>W('guess',w,n),pic3=[`<path d="M38 20h24v18h16V20h22v18h16V20h24v38l-16 14v60h16v28H38v-28h16V72L38 58Z" fill="${INK}"/>`,Array.from({length:9},(_,i)=>`<circle cx="${92+Math.cos(i*.95)*(16+i*5.6)}" cy="${90+Math.sin(i*.95)*(16+i*5.6)}" r=14 fill="${i%2?'#6b7177':INK}"/>`).join(''),`<path d="M22 24h136a16 16 0 0 1 16 16v74a16 16 0 0 1-16 16H88l-36 32v-32H22a16 16 0 0 1-16-16V40a16 16 0 0 1 16-16Z" fill="${INK}"/>`];
    const at=[g0+.12,G('way')-.1,G('others')-.05],c=['the next move','the shape','?'].map((n,i)=>{const x=400+i*560,e=add('abs',`<svg width=260 height=260 viewBox="0 0 180 180">${pic3[i]}</svg>`,`left:${x-130}px;top:280px;transform-origin:50% 60%`,s),l=add('abs big',n,`left:${x-300}px;width:600px;text-align:center;top:610px;font-size:${i>1?120:76}px`,s);ev(at[i],i>1?'pop':'tick');go(at[i]-.3,.36,x+150,300,30,i?150:100);return[e,l,at[i]]});
    const gs=G('guessing');go(gs-.2,.34,1520+150,300,46,60);ev(gs+.1,'pop');
    return t=>{c.forEach(([e,l,a],i)=>{pop(e,t,a-.1,s0-.1);show(l,t,a+.05,s0-.1);const k=i>1?P(t,gs-.15,.4,back)*(t>gs-.15?1:0):0;e.style.transform+=` scale(${1+.16*k})`;const d=P(t,gs-.2,.4);if(i<2){e.style.opacity*=1-.6*d;l.style.opacity*=1-.6*d}})}});
  scene('guess',s0-.2,n0+.4,s=>{
    const words=["I’d like a cup of",' coffee',' with',' milk'], Y=392;
    const line=add('abs sent','',`left:0;top:${Y}px;visibility:hidden`,s), sp=words.map(w=>{const q=document.createElement('span');q.textContent=w;line.append(q);return q});
    const total=line.getBoundingClientRect().width,X=(1920-total)/2, xs=sp.map((q,i)=>q.getBoundingClientRect().left+X+(i?26:0)), endx=sp[3].getBoundingClientRect().right+X;
    const base=add('abs sent',words[0],`left:${xs[0]}px;top:${Y}px`,s), cy=Y+62;
    const pick=[1,2,3].map(i=>add('abs sent',words[i].trim(),`left:${xs[i]}px;top:${Y}px;transform-origin:0 50%`,s));
    const gravel=add('abs sent','gravel',`left:${xs[3]}px;top:${Y}px;color:var(--red)`,s);
    const wave=add('abs','<svg width=360 height=24><path d="M4 12'+Array.from({length:22},(_,i)=>` q6 ${i%2?14:-14} 12 0`).join(' q0 0 0 0').replace(/ q0 0 0 0/g,'')+'" fill=none stroke=#e4311f stroke-width=6 stroke-linecap=round /></svg>',`left:${xs[3]+4}px;top:${Y+116}px`,s);
    // candidates: size = how likely
    const C=[[['coffee',96,1],['tea',74],['water',50],['sand',26]],[['with',96,1],['please',62],['and',44]],[['milk',96,1],['sugar',70],['honey',46],['gravel',24]]];
    const from=[s0+.45,tw[0]+.3,tw[1]+.3], cs=C.map((l,k)=>{let y=Y+178;return l.map(([w,z,win],j)=>{const e=add('abs cand',w,`left:${xs[k+1]}px;top:${y}px;font-size:${z}px;opacity:0;transform-origin:0 50%`,s),q={e,y,win,z,a:from[k]+j*.07,b:tw[k]-.02};y+=z*1.22+16;return q})});
    go(s0-.1,.5,xs[1]+18,cy,20,120); tw.forEach((a,k)=>{go(a-.12,.42,k<2?xs[k+2]+18:endx+24,k<2?cy:Y+83,k<2?20:14,70);ev(a+.1,'pop')});
    // learning: a wall of text pours past the dot
    const txt=["the train leaves at nine and arrives before noon","whisk the eggs until they are light and pale","once upon a time there was a small house by the sea","dear sir, thank you for your letter of last week","water boils at one hundred degrees","she closed the door and the room went quiet","to be, or not to be, that is the question","add two spoons of sugar and stir slowly","the capital of Norway is Oslo","how do I fix a bicycle tyre at home","the cat sat on the mat and looked at the moon","if it rains tomorrow we will stay inside","in 1969 people walked on the moon for the first time","a cup of coffee with milk, please"];
    const wall=add('abs','','inset:0',s), rows=Array.from({length:17},(_,i)=>{const l=Array.from({length:6},(_,j)=>txt[(i*5+j*3)%txt.length]).join('     ');return add('abs',l,`left:0;top:${14+i*63}px;font-size:34px;font-weight:420;white-space:pre;color:#17191c`,wall)});
    go(learn-.3,.8,960,540,120,0); go(sense-.15,.7,endx+24,Y+83,14,0); const gx=gravel.getBoundingClientRect().right;go(not-.05,.3,gx+24,Y+83,14,40); ev(learn-.2,'whoosh'); ev(not+.05,'wrong');
    return t=>{const dim=P(t,learn-.3,.4,io)-P(t,sense+.12,.4,io), gone=P(t,n0-.2,.35,io), i0=P(t,s0+.05,.5);
      put(base,cl((t-s0-.05)/.25)*(1-dim)*(1-gone),0,30*(1-i0)-20*gone);
      cs.forEach((l,k)=>l.forEach(q=>{const i=P(t,q.a,.45), o=P(t,q.b,.36,io); if(q.win){const z=mix(q.z/104,1,o);put(q.e,t<q.b+.36?cl((t-q.a)/.25):0,0,mix(18*(1-i),Y-q.y,o),mix(1,104/q.z,o))}else put(q.e,cl((t-q.a)/.25)*(1-o)*mix(.35,.75,q.z/100),0,18*(1-i)+14*o)}));
      pick.forEach((e,k)=>{const sw=k==2?P(t,not-.05,.28,io):0;put(e,(t>=tw[k]+.34?1:0)*(1-dim)*(1-gone)*(1-sw),0,-70*sw)});
      const gi=P(t,not,.42,back);put(gravel,cl((t-not)/.12)*(1-gone),0,-60*(1-gi)-20*gone);put(wave,P(t,not+.3,.3)*(1-gone));wave.style.clipPath=`inset(0 ${100-100*P(t,not+.3,.4)}% 0 0)`;
      const wo=P(t,learn-.25,.5,io)*(1-P(t,sense-.32,.42,io)); wall.style.opacity=wo;
      if(wo>0)rows.forEach((r,i)=>{const d=Math.abs(i-8)/8;r.style.opacity=mix(.62,.16,d);r.style.transform=`translateX(${-200-(i*137)%700-(t-learn+.3)*(150+(i*53)%170)}px)`})}});
  /* ── and that's all a chat is ─────────── */
  const m0=S('makers');
  scene('chat',n0-.1,m0+.3,s=>{const[,w]=word(s,'A chat',{size:290,y:390,t:n0+.1,b:m0-.5,arc:170,lead:.1});return w});
});
