chapters.push(()=>{
  /* ── hook ─────────────────────────────── */
  const h0=W('hook','what'), p0=S('promise'), c0=S('chat');
  ground('white',0,0,0,0,{name:'chat',t:0,out:p0-.3,filter:'brightness(1.12)'}); hide(-1,p0-.3);
  scene('hook',0,p0+.3,s=>{const a=add('abs c big','What is an AI actually doing?','top:178px;font-size:112px',s);return t=>show(a,t,h0-.12,p0-.35)});
  /* ── the promise ──────────────────────── */
  scene('promise',p0-.3,c0+.3,s=>{
    const yk=W('promise','youll'),[,w]=word(s,'Ten minutes',{size:230,y:400,t:W('promise','ten'),b:yk-.35,arc:120});
    const rows=[['What’s inside it',W('promise','inside')],['Who makes it',W('promise','makes')],['How to get real work out of it',W('promise','how')]].map(([x,a],i)=>{const y=286+i*180;go(a-.28,.42,330,y+62,22,i?0:120);ev(a,'tick');return[add('abs big',x,`left:410px;top:${y}px;font-size:116px`,s),a]});
    return t=>{w(t);rows.forEach(([e,a])=>show(e,t,a-.1,c0-.42))}});
  /* ── chat ─────────────────────────────── */
  const g0=S('guess');
  scene('chat',c0-.3,g0+.3,s=>{
    const lm=add('abs big','Language model<b class=e></b>','left:470px;top:440px;font-size:150px',s);
    const w=lm.getBoundingClientRect().width; lm.style.left=(1920-w-60)/2+'px';
    const [px,py]=endOf(lm,34); go(c0-.28,.7,px,py-17,17,190); ev(c0+.3,'tick');
    const ask=W('chat','you'),rows=[['me','What can I cook with eggs?',ask,0],['paper','Try an omelette.',W('chat','it',2),1],['me','I have no cheese.',W('chat','you',2),0],['paper','Then add mushrooms.',W('chat','it',3),1]];
    const L=360,R=360,bs=rows.map(([k,x,a,ai],i)=>{ev(a-.05,ai?'pop':'tick');return{a:a-.12,ai,e:add('abs bub '+k,x,`top:${172+i*186}px;${ai?`left:${L}px`:`right:${R}px`};transform-origin:${ai?'0':'100%'} 100%`,s)}});
    go(ask-.3,.6,L-60,172+186+70,28,60);
    go(W('chat','you',2)+.1,.55,L-60,172+186*3+70,28,0);
    return t=>{show(lm,t,c0+.05,ask-.52,{oy:-60});bs.forEach(b=>{const i=P(t,b.a,.5,back),o=P(t,g0-.25,.35,io);put(b.e,cl((t-b.a)/.18)*(1-o),0,24*(1-out(cl((t-b.a)/.5)))-30*o,mix(.8,1,i))})}});
  const n0=S('makers'), tw=[W('guess','word'),W('guess','next',2),W('guess','next',3)], learn=W('guess','learned'), sense=W('guess','guesses'), not=W('guess','not');
  scene('guess',g0-.3,n0+.2,s=>{
    const words=["I’d like a cup of",' coffee',' with',' milk'], Y=392;
    const line=add('abs sent','',`left:0;top:${Y}px;visibility:hidden`,s), sp=words.map(w=>{const q=document.createElement('span');q.textContent=w;line.append(q);return q});
    const total=line.getBoundingClientRect().width,X=(1920-total)/2, xs=sp.map((q,i)=>q.getBoundingClientRect().left+X+(i?26:0)), endx=sp[3].getBoundingClientRect().right+X;
    const base=add('abs sent',words[0],`left:${xs[0]}px;top:${Y}px`,s), cy=Y+62;
    const pick=[1,2,3].map(i=>add('abs sent',words[i].trim(),`left:${xs[i]}px;top:${Y}px;transform-origin:0 50%`,s));
    const gravel=add('abs sent','gravel',`left:${xs[3]}px;top:${Y}px;color:var(--red)`,s);
    const wave=add('abs','<svg width=360 height=24><path d="M4 12'+Array.from({length:22},(_,i)=>` q6 ${i%2?14:-14} 12 0`).join(' q0 0 0 0').replace(/ q0 0 0 0/g,'')+'" fill=none stroke=#e4311f stroke-width=6 stroke-linecap=round /></svg>',`left:${xs[3]+4}px;top:${Y+116}px`,s);
    // candidates: size = how likely
    const C=[[['coffee',96,1],['tea',74],['water',50],['sand',26]],[['with',96,1],['please',62],['and',44]],[['milk',96,1],['sugar',70],['honey',46],['gravel',24]]];
    const from=[g0+1.35,tw[0]+.3,tw[1]+.3], cs=C.map((l,k)=>{let y=Y+178;return l.map(([w,z,win],j)=>{const e=add('abs cand',w,`left:${xs[k+1]}px;top:${y}px;font-size:${z}px;opacity:0;transform-origin:0 50%`,s),q={e,y,win,z,a:from[k]+j*.07,b:tw[k]-.02};y+=z*1.22+16;return q})});
    go(g0-.15,.7,xs[1]+18,cy,20,120); tw.forEach((a,k)=>{go(a-.12,.42,k<2?xs[k+2]+18:endx+24,k<2?cy:Y+83,k<2?20:14,70);ev(a+.1,'pop')});
    // learning: a wall of text pours past the dot
    const txt=["the train leaves at nine and arrives before noon","whisk the eggs until they are light and pale","once upon a time there was a small house by the sea","dear sir, thank you for your letter of last week","water boils at one hundred degrees","she closed the door and the room went quiet","to be, or not to be, that is the question","add two spoons of sugar and stir slowly","the capital of Norway is Oslo","how do I fix a bicycle tyre at home","the cat sat on the mat and looked at the moon","if it rains tomorrow we will stay inside","in 1969 people walked on the moon for the first time","a cup of coffee with milk, please"];
    const wall=add('abs','','inset:0',s), rows=Array.from({length:17},(_,i)=>{const l=Array.from({length:6},(_,j)=>txt[(i*5+j*3)%txt.length]).join('     ');return add('abs',l,`left:0;top:${14+i*63}px;font-size:34px;font-weight:420;white-space:pre;color:#17191c`,wall)});
    go(learn-.3,.8,960,540,120,0); go(sense-.15,.7,endx+24,Y+83,14,0); const gx=gravel.getBoundingClientRect().right;go(not-.05,.3,gx+24,Y+83,14,40); ev(learn-.2,'whoosh'); ev(not+.05,'wrong');
    return t=>{const dim=P(t,learn-.3,.4,io)-P(t,sense+.12,.4,io), gone=P(t,n0-.2,.35,io), i0=P(t,g0,.55);
      put(base,cl((t-g0)/.3)*(1-dim)*(1-gone),0,30*(1-i0)-20*gone);
      cs.forEach((l,k)=>l.forEach(q=>{const i=P(t,q.a,.45), o=P(t,q.b,.36,io); if(q.win){const z=mix(q.z/104,1,o);put(q.e,t<q.b+.36?cl((t-q.a)/.25):0,0,mix(18*(1-i),Y-q.y,o),mix(1,104/q.z,o))}else put(q.e,cl((t-q.a)/.25)*(1-o)*mix(.35,.75,q.z/100),0,18*(1-i)+14*o)}));
      pick.forEach((e,k)=>{const sw=k==2?P(t,not-.05,.28,io):0;put(e,(t>=tw[k]+.34?1:0)*(1-dim)*(1-gone)*(1-sw),0,-70*sw)});
      const gi=P(t,not,.42,back);put(gravel,cl((t-not)/.12)*(1-gone),0,-60*(1-gi)-20*gone);put(wave,P(t,not+.3,.3)*(1-gone));wave.style.clipPath=`inset(0 ${100-100*P(t,not+.3,.4)}% 0 0)`;
      const wo=P(t,learn-.25,.5,io)*(1-P(t,sense-.32,.42,io)); wall.style.opacity=wo;
      if(wo>0)rows.forEach((r,i)=>{const d=Math.abs(i-8)/8;r.style.opacity=mix(.62,.16,d);r.style.transform=`translateX(${-200-(i*137)%700-(t-learn+.3)*(150+(i*53)%170)}px)`})}});
});
