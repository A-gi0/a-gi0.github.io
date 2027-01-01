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
  const T=(w,n)=>W('story',w,n), m0=T('and')-.3, yb=T('the',4)-.3, vt=T('stranger')-.75, it=T('it',2)-.3, v0=S('vault'), V=(w,n)=>W('vault',w,n), n0=V('theres',2)-.35;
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
  const vz=.16,zz=t=>1+vz*cl((t-vt)/(n0-vt));film('white','vault',vt,n0+.35,track([[vt,0],[it-.15,26],[it+.55,66],[it+1.2,92],[v0+.3,106],[n0+.4,120]]),{x:1290,y:700,zoom:0,d:.8});ev(vt,'whoosh');ev(it+.1,'whoosh2');label(vt+.3,'The money in your bank');
  grounds.at(-1).e.firstChild.style.transformOrigin='940px 540px';draws.push(t=>{if(t>=vt&&t<n0+1)grounds.find(g=>g.t==vt).e.firstChild.firstChild.style.transform=`scale(${zz(t)})`});
  {const q=chain([640,948,46],[[it+.75,.6,[940,668,34],-150],[V('no')-.1,.45,[800,583,28],-90],[V('with')-.05,.45,[985,494,28],-70],[V('name')-.05,.5,[860,395,28],-90]]);go(vt+.05,.5,640,948,46,160);path(vt+.55,n0-vt-.6,k=>{const t=vt+.55+k*(n0-vt-.6),[x,y,r]=q(t),z=zz(t);return{x:940+(x-940)*z,y:540+(y-540)*z,r:r*z}});[it+1.3,V('no')+.3,V('with')+.35,V('name')+.4].forEach(a=>ev(a,'tick'))}
  /* ── a number on a screen ─────────────── */
  const ny=V('your',2)-.35, br=V('in')-.35, l0=S('layers');
  open('teal',n0,960,789,30);
  scene('screens',n0-.05,br+.9,s=>{
    const A=phone(s,'Your account',640),B=phone(s,'Your neighbour’s',640),me=sp(s,'you',430),nb=sp(s,'farmer',520),nu=V('number')-.25,hv=V('one')-.25,f=(x,t,a)=>{const k=cl((t-a)/.5),d=[...x];return'$'+d.map((c,i)=>/\d/.test(c)?k*d.length>i?c:String(Math.floor(rnd(Math.floor(t*22)+i*7)*10)):c).join('')};
    for(let i=0;i<7;i++){ev(nu+i*.07,'key');ev(hv+i*.07,'key')}const X=640,XB=1280;go(ny,.6,X,789,A.br,0);
    return t=>{iris(s,t,n0,.95,960,789);const k=P(t,ny,.6,io),i=P(t,n0+.05,.5,back);put(A,cl((t-n0-.05)/.12),mix(960,X,k),520,mix(.9,1,i));A.set(t<nu?'':f('2,418.07',t,nu));put(B,cl((t-ny-.1)/.15),XB+260*(1-P(t,ny+.05,.6)),520,1);B.set(t<hv?'':f('9,105.60',t,hv));live(me,t,ny+.15,1e9,300,920);live(nb,t,ny+.25,1e9,1640,920,{up:hop(t,hv,.4,1,26)})}});
  /* ── three in a hundred ───────────────── */
  open('sun',br,640,789,27,{arc:0});
  scene('hundred',br-.05,l0+.9,s=>{
    const h=tx(s,'Every £100 in Britain',960,80,96),a=tx(s,'3 you can hold',470,880,84),b=tx(s,'97 are only numbers',1330,880,84),C=[...Array(100)].map((_,i)=>{const x=124+(i%20)*88,y=300+Math.floor(i/20)*112,c=coin(s,76,'£1'),n=i<3?null:mid(s,'mid','1',70,84,'border-radius:16px;background:linear-gradient(160deg,#2b3036,#121417);color:#fff;font:600 44px Mono');return{x,y,c,n,d:(i%20)*.018+Math.floor(i/20)*.03}}),no=V('three')-.15,al=V('all')-.3;
    go(br+.35,.5,...h.stop,90);go(no,.5,...a.stop,140);go(al,.5,...b.stop,120);for(let i=0;i<8;i++){ev(br+.35+i*.06,'tick');ev(al+.1+i*.06,'key')}ev(no+.45,'pop');
    return t=>{iris(s,t,br,.95,640,789);show(h,t,br+.15);show(a,t,no);show(b,t,al);C.forEach((q,i)=>{const e=br+.3+q.d,o=cl((t-e)/.1),k=P(t,al+.05+q.d,.36,lin),s=mix(.5,1,P(t,e,.4,back)),y=q.y-(i<3?hop(t,no+i*.08,.45,1,40):0);q.c.style.opacity=i<3||k<.5?o:0;q.c.style.transform=`translate(${q.x}px,${y}px) scale(${s*(i<3?1:Math.max(.001,1-2*k))},${s})`;if(i<3&&t>al)q.c.style.boxShadow='0 0 0 7px #e4311f,0 10px 18px #0003';else if(i<3)q.c.style.boxShadow='';if(q.n){q.n.style.opacity=k>=.5?1:0;q.n.style.transform=`translate(${q.x}px,${q.y}px) scale(${Math.max(.001,2*k-1)},1)`}})}});
  /* ── what is under the number? ────────── */
  const L=(w,n)=>W('layers',w,n), d1=L('its')-.35, d2=L('and')-.1, d3=L('you',4)-.35, so=L('so',2)-.35, f0=S('favour');
  ground('white',l0,.9,960,300);ev(l0,'whoosh');
  scene('layers',l0-.05,so+.9,s=>{
    const gd=L('gold')-.35,bo=L('what',2)-.25,gu=L('somebody')-.3,ba=L('bake')-.3,look=kf(505,[[d1,1.0,1110],[d2+.1,1.5,1880],[d3,1.1,2560]]),dy=kf(666,[[d1,.75,1100,x=>x*x],[d2+.2,1.35,1880],[d3+.05,.9,2560,x=>x*x]]),dr=kf(17.6,[[d1,.5,52]]);
    const e=layers(s,t=>[look(t),1+.024*P(t,l0,so+.9-l0,lin)],t=>t<d1?0:dy(t)),q=e.T('What is it?',380,120,INK);go(l0+.1,.5,960,666+35,17.6,120);path(l0+.6,so-l0-.6,k=>{const t=l0+.6+k*(so-l0-.6),p=e.px(t,960,dy(t));return{...p,r:dr(t)}});ev(d1+.7,'pop');for(let i=0;i<6;i++)ev(d2+.3+i*.2,'tick');ev(d3+.85,'pop');ev(gd+.35,'wrong');ev(ba+.3,'done');
    q.style.left='1160px';return t=>{iris(s,t,l0,.9,960,300);e.draw(t);show(q,t,l0+.35,d1-.05);live(e.bank,t,d1+.35,1e9,560,1370);show(e.d1,t,d1+.45);show(e.d2,t,bo);e.d2.style.opacity*=.8;
      e.gold.forEach((c,i)=>{const a=d2+1.0+i*.05;put(c,cl((t-a)/.12)*(1-.72*P(t,gd+.1,.35)),560+((i*37)%15-7),2010-i*c.k-60*(1-P(t,a,.3)));c.style.zIndex=i});e.no.style.zIndex=9;pop(e.no,t,gd+.1,1e9,{x:560,y:1940});show(e.g1,t,gd);e.g2.style.opacity=0;
      show(e.p1,t,d3+.5);show(e.p2,t,gu);e.p2.style.opacity*=.8;live(e.bk,t,gu,1e9,560,2860,{up:hop(t,L('up')-.1,.45,1,40)});put(e.ck,cl((t-L('tomorrow')+.3)/.2),1190,2790,mix(.8,1,P(t,L('tomorrow')-.3,.45,back)));e.lo.forEach((l,i)=>at(l,e.X[i],2850,{o:cl((t-ba-i*.1)/.2),s:mix(.8,1,P(t,ba+i*.1,.4,back)),calm:1}))}});
  /* ── more promises than bread? ────────── */
  open('ink',so,960,420,50,{arc:120});
  scene('more',so-.05,f0+.2,s=>{
    const q=quest(s,'What if we promise more than we can bake?',960,130,88,WHITE),D=loaves(s,10,90,'loafw'),F=loaves(s,6,85),mo=L('promise',2)-.35,ca=L('can')-.55,l1=lab(s,'promised',960,420,64,WHITE),l2=lab(s,'baked',960,700,64,WHITE);go(so+.15,.5,...q.pt,90);D.forEach((_,i)=>ev(mo+i*.06,'tick'));F.forEach((_,i)=>ev(ca+i*.07,'pop'));l1.style.left=l2.style.left='100px';
    return t=>{iris(s,t,so,.95,960,420);const z=f0-.35,X=i=>177+i*174;show(q,t,so+.1,z);show(l1,t,mo-.05,z);show(l2,t,ca-.05,z);D.forEach((e,i)=>at(e,X(i),612,{o:P(t,mo+i*.06,.2)*(1-P(t,z,.3)),s:mix(.8,1,P(t,mo+i*.06,.35,back)),calm:1}));F.forEach((e,i)=>live(e,t,ca+i*.07,z,X(i),890))}});
});
