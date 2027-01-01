chapters.push(()=>{
  /* ── a twenty-dollar note ─────────────── */
  const N=(w,n)=>W('note',w,n), bl=N('makes')-.3, ht=N('and',2)-.35, why=N('why'), s0=S('story');
  ground('white',0,0,0,0);
  scene('note',0,bl+.5,s=>{
    const pl=sp(s,'plate',640,{flat:1,mid:1}),n=note(s),c=lab(s,'costs 7 cents to print',960,840,54,INK),e0=N('eat')-.55,e1=bl-.1;
    go(-1,.1,960,790,46);go(.15,.5,960+238,540-96,34,150);ev(.62,'pop');ev(N('seven')-.1,'pop');ev(e0+.35,'whoosh2');go(e0,.5,960+148,540-60,21,0);ev(N('eat'),'wrong');
    return t=>{const i=P(t,-.3,.9,back),k=P(t,e0,.5,io);put(n,1,960,540+8*Math.sin(t*1.1),mix(mix(.9,1,i),.62,k),mix(-3,2.5,k)+.6*Math.sin(t*.9));show(c,t,N('seven')-.15,e0);at(pl,960,860,{o:k,s:mix(.8,1,k),calm:1});}});
  /* ── it makes a terrible blanket ──────── */
  film('white','bed',bl,ht+.2,track([[bl,6],[N('blanket')+.1,52],[ht+.3,92]]),{x:960,y:540});go(bl-.25,.5,360,852,44,180);ev(bl,'whoosh');
  /* ── and yet, somebody cooks you dinner ─ */
  ground('white',ht,.8,360,852);ev(ht,'whoosh');
  scene('dinner',ht-.1,s0+.2,s=>{
    const you=sp(s,'you',430),ck=sp(s,'baker',530),n=note(s,{w:300,size:110}),di=sp(s,'lunch',190,{flat:1}),hd=N('hand'),st=N('stranger'),di0=N('dinner'),yx=560,cx=1330;ev(hd+.25,'whoosh2');ev(di0-.05,'done');
    const w=tx(s,'Why?',960,110,230);const q=w.getBoundingClientRect();
    go(hd-.05,.5,1100,520,22,90);path(hd+.5,.01,k=>({x:1100,y:520,r:22}));go(why-.35,.5,960,920,44,130);ev(why,'pop');
    return t=>{const b=s0-.35;live(you,t,ht+.15,b,yx,880,{up:hop(t,di0,.5,1,40)});live(ck,t,ht+.3,b,cx,880,{up:hop(t,st+.1,.4,1,40)});
      const[x,y,p]=fly(t,hd,.6,yx+210,640,cx-240,620,160),gone=P(t,st+.55,.3,io);put(n,fade(t,ht+.45,b)*(1-gone),x,y+6*Math.sin(t*1.4),1,mix(-6,5,p));
      const[u,v,z]=fly(t,di0-.35,.6,cx-230,700,yx+260,730,150);at(di,u,v,{o:cl((t-di0+.4)/.12)*(1-P(t,b,.3)),calm:1});show(w,t,why-.1,b)}});
  /* ── because he believes the next one will take it ── */
  const T=(w,n)=>W('story',w,n), m0=T('money')-.35, h0=T('one')-.1, wk=T('and')-.3, q0=T('so')-.3, q1=T('and',2)-.2, f0=S('favour');
  open('sun',s0,960,920,46);
  scene('believe',s0+.1,m0+.3,s=>{
    const P_=['baker','farmer','teacher','builder','granny'],X=[250,605,960,1315,1670],e=P_.map(n=>sp(s,n,PH[n]*1.16)),n=note(s,{w:230,size:120}),t0=T('somebody')-.15,t1=m0-.35,J=.62;
    P_.forEach((_,i)=>i&&ev(t0+(i-1)*J+.3,'pop'));
    const pos=t=>{const k=cl((t-t0)/J,0,4),i=Math.min(3,Math.floor(k)),p=io(cl((k-i)*1.25));return[mix(X[i],X[i+1],p)+4,330-130*Math.sin(Math.PI*p)]};
    go(s0+.5,.5,X[0]+72,300,16,60);path(t0,4*J,k=>{const[x,y]=pos(t0+k*4*J);return{x:x+68,y:y-30,r:16}});
    return t=>{const b=m0-.35;e.forEach((q,i)=>live(q,t,s0+.2+i*.07,b,X[i],900,{up:hop(t,t0+(i-1)*J+.3,.4,1,i?36:0)}));const[x,y]=pos(t);put(n,fade(t,s0+.35,b),x,y+5*Math.sin(t*1.3),1,3*Math.sin(t*.9))}});
  ground('white',m0,.9,960,420);ev(m0,'whoosh');
  scene('word',m0-.1,wk+.3,s=>{const[,w]=word(s,'Money is a story',{size:220,y:360,t:T('story')-.12,b:wk-.05,arc:170}),c=lab(s,'the most successful one ever told',960,640,62);return t=>{w(t);show(c,t,T('most')-.25,wk-.05);c.style.opacity*=.7}});
  /* ── as long as we all believe it at once ─ */
  scene('crowd',wk-.1,f0+.2,s=>{
    const A=['granny','builder','farmer','minister','woman','teacher','shoemaker','banker'],F=['baker','you','kid','granny','builder','farmer','woman'],e=[...A.map((n,i)=>({x:190+i*220,y:720,k:.84,q:sp(s,n,PH[n]*.84),d:.02*i})),...F.map((n,i)=>({x:300+i*220,y:930,k:1.05,q:sp(s,n,PH[n]*1.05),d:.03*i+.1}))],al=T('all'),on=T('once');
    ev(al,'pop');ev(on+.02,'whoosh2');
    const a=tx(s,'So who’s writing it?',960,150,128),b=tx(s,'And what if they write too much?',960,150,118);go(wk-.1,.5,960,200,44,60);go(q0-.1,.4,a.getBoundingClientRect().right+46,262,20,70);go(q1-.1,.45,b.getBoundingClientRect().right+46,252,20,70);
    // while everybody believes, the dot floats above them
    return t=>{const z=f0-.35;e.forEach(({x,y,q,d},i)=>live(q,t,wk+.05+d,z,x,y,{up:hop(t,al-.02+d*.4,.36,1,34)+hop(t,on-.05,.42,1,64)}));show(a,t,q0-.05,q1-.25);show(b,t,q1,z)}});
});
