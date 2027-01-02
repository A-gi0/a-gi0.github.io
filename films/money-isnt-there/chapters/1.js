chapters.push(()=>{
  /* ── a twenty-dollar note ─────────────── */
  const N=(w,n)=>W('note',w,n), bl=N('makes')-.3, ht=N('and',2)-.35, why=N('why'), s0=S('story');
  PART.bill();
  /* ── it makes a terrible blanket ──────── */
  film('white','bed',bl,ht+.2,track([[bl,6],[N('blanket')+.1,52],[ht+.3,92]]),{x:960,y:540});go(bl-.25,.5,360,852,44,180);ev(bl,'whoosh');
  /* ── and yet, somebody cooks you dinner ─ */
  ground('white',ht,.8,360,852);ev(ht,'whoosh');
  scene('dinner',ht-.1,s0+.2,s=>{
    const you=sp(s,'you',520),ck=sp(s,'baker',640),n=note(s,{w:330}),di=sp(s,'lunch',230,{flat:1}),hd=N('hand'),st=N('stranger'),di0=N('dinner'),yx=480,cx=1420;ev(hd+.25,'whoosh2');ev(di0-.05,'done');
    const w=quest(s,'Why?',945,90,230);
    go(hd-.1,.55,960,930,40,60);go(why-.35,.5,...w.pt,130);ev(why,'pop');
    return t=>{const b=s0-.35;live(you,t,ht+.15,b,yx,920,{up:hop(t,di0,.5,1,40)});live(ck,t,ht+.3,b,cx,920,{up:hop(t,st+.1,.4,1,40)});
      const[x,y,p]=fly(t,hd,.6,yx+290,600,cx-300,600,160),gone=P(t,st+.55,.3,io);put(n,fade(t,ht+.45,b)*(1-gone),x,y+6*Math.sin(t*1.4),1,mix(-6,5,p));
      const[u,v,z]=fly(t,di0-.35,.6,cx-290,720,yx+320,770,150);at(di,u,v,{o:cl((t-di0+.4)/.12)*(1-P(t,b,.3)),calm:1});show(w,t,why-.1,b)}});
  /* ── because he believes the next one will take it ── */
  const T=(w,n)=>W('story',w,n), m0=T('and')-.3, yb=T('the',4)-.3, vt=T('stranger')-.75, it=T('it',2)-.3, f0=S('favour');
  open('sun',s0,960,920,46);
  scene('believe',s0+.1,m0+.3,s=>{
    const P_=['baker','farmer','teacher','builder','granny'],X=[250,605,960,1315,1670],e=P_.map(n=>sp(s,n,PH[n]*1.42)),n=note(s,{w:290}),t0=T('somebody')-.15,t1=m0-.35,J=.55;
    P_.forEach((_,i)=>i&&ev(t0+(i-1)*J+.3,'pop'));
    const pos=t=>{const k=cl((t-t0)/J,0,4),i=Math.min(3,Math.floor(k)),p=io(cl((k-i)*1.25));return[mix(X[i],X[i+1],p)+4,250-120*Math.sin(Math.PI*p)]};
    go(s0+.5,.5,X[0]+4,250,17,60);path(t0,4*J,k=>{const[x,y]=pos(t0+k*4*J);return{x,y,r:17}});
    return t=>{const b=m0-.35;e.forEach((q,i)=>live(q,t,s0+.2+i*.07,b,X[i],900,{up:hop(t,t0+(i-1)*J+.3,.4,1,i?36:0)}));const[x,y]=pos(t);put(n,fade(t,s0+.35,b),x,y+5*Math.sin(t*1.3),1,3*Math.sin(t*.9))}});
  /* ── the money you can hold, and the money in the bank ── */
  ground('white',m0,.9,960,420);ev(m0,'whoosh');
  scene('hold',m0-.1,vt+1,s=>{
    const you=sp(s,'you',560),n=note(s,{w:640}),bk=sp(s,'bank',640);go(m0,.5,1180,430,40,90);go(yb-.05,.5,1290,700,34,60);ev(T('hold')+.05,'pop');
    return t=>{const k=P(t,yb-.05,.55,io),o=1-P(t,yb-.05,.35,io);live(you,t,m0+.15,1e9,mix(700,430,k),930,{up:hop(t,T('hold'),.4,1,34)});put(n,fade(t,m0+.2,yb-.05),1180-60*k,430+10*Math.sin(t*1.3),mix(1,.8,k),-5+1.5*Math.sin(t*.9));live(bk,t,yb+.05,1e9,1290,930)}});
  // the door of the bank: behind it, a vault with nothing in it
  const vz=.16,zz=t=>1+vz*cl((t-vt)/(f0-vt));film('white','vault',vt,f0+.3,track([[vt,0],[it-.15,26],[it+.55,66],[it+1.2,92],[f0+.4,104]]),{x:1290,y:700,zoom:0,d:.8});ev(vt,'whoosh');ev(it+.1,'whoosh2');label(vt+.3,'The money in your bank',INK,2.6);
  grounds.at(-1).e.firstChild.style.transformOrigin='940px 540px';draws.push(t=>{if(t>=vt&&t<f0+1)grounds.find(g=>g.t==vt).e.firstChild.firstChild.style.transform=`scale(${zz(t)})`});
  // the dot looks in: there is nothing there
  {const q=chain([640,948,46],[[it+.75,.6,[940,668,34],-150]]);go(vt+.05,.5,640,948,46,160);path(vt+.55,f0-.4-vt-.55,k=>{const t=vt+.55+k*(f0-.4-vt-.55),[x,y,r]=q(t),z=zz(t);return{x:940+(x-940)*z,y:540+(y-540)*z,r:r*z}});ev(it+1.3,'tick')}
});
