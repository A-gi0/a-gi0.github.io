chapters.push(()=>{
  /* ── it never stops borrowing ─────────── */
  const o0=S('owe'), O=(w,n)=>W('owe',w,n), bi=O('biggest')-.4, am=O('americas')-.35, pb=O('so',2)-.35, r0=S('retire'), R=(w,n)=>W('retire',w,n);
  open('ink',o0,1300,654,46,{arc:0}); label(o0+.3,'The debt that never ends',WHITE);
  // the whole machine in one picture
  scene('machine1',o0-.05,bi+.3,s=>{
    const X=[260,730,1200,1650],Y=690,b=sp(s,'bank',300),o=sp(s,'oven',320),K_=[...Array(6)].map(()=>coin(s,104,'$1')),L_=loaves(s,6,86),l=['the bank','new money','an oven','more bread'].map((x,i)=>lab(s,x,X[i],Y+40,50,WHITE)),ar=svg(s,`${[0,1,2].map(i=>`<path d="M${X[i]+[165,125,190][i]} ${Y-120}h${[120,110,90][i]}" />`).join('')}<path d="M1650 ${Y+130}V${Y+190}Q1650 ${Y+230} 1610 ${Y+230}H300Q260 ${Y+230} 260 ${Y+190}V${Y+140}" stroke-dasharray="2 20"/>`),pb_=lab(s,'paid back, with interest',955,Y+246,50,WHITE);ar.querySelectorAll('path').forEach(p=>{p.setAttribute('fill','none');p.setAttribute('stroke','#fff');p.setAttribute('stroke-width',8);p.setAttribute('stroke-linecap','round')});
    const Q_=ar.querySelectorAll('path')[3],LN=Q_.getTotalLength(),a=i=>o0+.25+i*.16;path(o0+.62,bi-o0-.55,k=>{const q=Q_.getPointAtLength(LN*io(k));return{x:q.x,y:q.y,r:mix(46,26,cl(k*6))}});[0,1,2,3].forEach(i=>ev(a(i)+.1,'pop'));
    return t=>{const z=bi;live(b,t,a(0),z,X[0],Y);K_.forEach((e,i)=>pop(e,t,a(1)+i*.03,z,{x:X[1]+[-52,52,-52,52,-52,52][i],y:Y-50-Math.floor(i/2)*76,r:i*23-50}));live(o,t,a(2),z,X[2],Y);L_.forEach((e,i)=>live(e,t,a(3)+i*.03,z,X[3]-76+(i%2)*152,Y-Math.floor(i/2)*84));l.forEach((e,i)=>{show(e,t,a(i)+.05,z);e.style.opacity*=.75});show(pb_,t,a(3)+.1,z);pb_.style.opacity*=.75;ar.style.opacity=.6*fade(t,a(1),z)}});
  scene('countries',bi-.05,am+.3,s=>{
    const I=[['gov',430,500],['bigben',640,1130],['pagoda',520,1590]].map(([n,h,x],i)=>({e:sp(s,n,h),x,a:bi+.05+i*.14}));go(bi,.5,960,130,46,60);I.forEach(q=>ev(q.a+.15,'pop'));
    return t=>I.forEach(({e,x,a})=>live(e,t,a,am,x,950))});
  // what a country makes in a year, and what its government owes
  scene('years',am-.05,pb+.3,s=>{
    const ja=O('japans')-.3,XA=590,XB=1260,px=128,H1=tx(s,'Makes in a year',XA+2*px-20,90,62,WHITE),H2=tx(s,'Owes',XB+2*px-20,90,62,WHITE),row=(name,y,n,a,ao)=>{const l=tx(s,name,270,y+118,66,WHITE),im=sp(s,name=='Japan'?'pagoda':'gov',name=='Japan'?230:210),S_=[...Array(10)].map((_,i)=>sp(s,'loaf',64,{flat:1,seed:i})),D=[...Array(Math.ceil(n))].map((_,i)=>sp(s,'loafw',68,{flat:1,seed:i}));S_.forEach((_,i)=>i%3||ev(a+.1+i*.03,'tick'));D.forEach((_,i)=>i%2||ev(ao+i*.05,'tick'));if(n%1)D.at(-1).b.style.clipPath=`inset(-5% ${100-100*(n%1)}% -5% -5%)`;
      return t=>{const z=pb-.14;show(l,t,a,z);live(im,t,a,z,270,y+100);S_.forEach((e,i)=>at(e,XA+(i%5)*px,y+66+Math.floor(i/5)*84,{o:P(t,a+.05+i*.03,.15)*(1-P(t,z,.3)),s:mix(.7,1,P(t,a+.05+i*.03,.3,back)),calm:1}));D.forEach((e,i)=>at(e,XB+(i%5)*px,y+68+Math.floor(i/5)*84,{o:P(t,ao+i*.05,.2)*(1-P(t,z,.3)),calm:1}))}};
    const A=row('America',250,12.7,am+.1,O('owes')-.35),J=row('Japan',610,20,ja,O('owes',2)-.3);go(am-.05,.5,H2.stop[0],H2.stop[1],H2.stop[2],80);
    return t=>{show(H1,t,am+.1,pb-.14);show(H2,t,am+.2,pb-.14);A(t);J(t)}});
  scene('never',pb-.05,r0+.25,s=>{
    const q=quest(s,'When is it paid back?',960,330,150,WHITE),pr=O('probably')-.2,[,w]=word(s,'Probably never',{size:210,y:360,t:O('never')-.05,b:r0-.35,color:WHITE,arc:120}),c=lab(s,'and that might be fine',960,640,64,WHITE);go(pb,.5,...q.pt,80);
    return t=>{show(q,t,pb+.18,pr);w(t);show(c,t,O('might')-.3,r0-.35);c.style.opacity*=.75}});
  /* ── a country never retires ──────────── */
  const ra0=S('race'), slip=(s,txt,w=300)=>mid(s,'paper mid big',`<span>${txt}</span>`,w,150,'border-radius:18px;font-size:60px');
  ground('ink',r0,0,0,0);
  scene('retire',r0-.05,ra0+.25,s=>{
    const y=sp(s,'you',520),o=sp(s,'old',570),sl=slip(s,'Your loan',330),ok=mid(s,'',tick(OK,84),84,84),st=R('stop')-.35,ba=R('back')-.2,co=R('a')-.3,ol=R('old')-.2,al=R('all')-.3,g=sp(s,'gov',470),K=[2026,2036,2046,2056].map(n=>slip(s,'Loan '+n,370)),v=svg(s,'<path d="M900 130V960" stroke="#fff" stroke-width=4 stroke-dasharray="4 18" stroke-linecap=round opacity=.4 />'),w=tx(s,'Only the interest',1400,74,92,WHITE);
    const T_=[co+.35,ol+.35,ol+1.25,ol+2.15];go(r0-.05,.5,606,170,20,60);ev(ba+.3,'done');ev(st+.3,'whoosh2');go(co+.1,.55,1560,255,20,120);go(al,.55,...w.stop,80);go(ra0-.5,.44,959,159,44,60);ev(al+.45,'done');T_.slice(1).forEach(a=>{ev(a,'whoosh2');ev(a+.3,'pop')});
    return t=>{const z=ra0-.35;live(y,t,r0+.05,st,470,940,{up:hop(t,ba+.1,.4,1,30)});live(o,t,st+.05,z,470,950);put(sl,fade(t,r0+.1,z),470,215,1,-3+1.5*Math.sin(t));pop(ok,t,ba+.2,z,{x:640,y:285});v.style.opacity=fade(t,co,z);live(g,t,co,z,1400,930);show(w,t,al,z);
      K.forEach((e,i)=>{const a=T_[i],b=T_[i+1]??1e9,k=P(t,a,.45,back),u=P(t,b-.02,.45,x=>x*x);put(e,cl((t-a)/.12)*(1-u)*(1-P(t,z,.3)),1400-420*u,mix(120,300,k)+120*u,1,2-22*u);e.style.zIndex=i})}});
  /* ── not a mountain, a race ───────────── */
  PART.race();PART.war();PART.tax();PART.spot();
  // every year, more of the bread is spoken for
  const f0=S('fact'), F_=(w,n)=>W('fact',w,n), G=(w,n)=>W('spot',w,n), c0=S('chair'), C=(w,n)=>W('chair',w,n);
  ground('ink',SH.spot.b,0,0,0);
  scene('spoken',SH.spot.b-.05,f0+.05,s=>{
    const a=SH.spot.b,X=i=>242+i*205,Y=640,L_=[...Array(8)].map((_,i)=>sp(s,'loaf',102,{seed:i,shade:0})),h=tx(s,'This year’s bread',960,130,116,WHITE),br=svg(s,'<path fill=none stroke="#e4311f" stroke-width=10 stroke-linecap=round stroke-linejoin=round />'),p=br.querySelector('path'),l1=lab(s,'goes to old promises',0,Y+112,58,WHITE),l2=lab(s,'left for everything else',0,Y+112,58,WHITE),T_=[a+.55,G('year')+.1,G('goes')-.3,G('old')-.1],N=kf(0,[[T_[0],.5,1],[T_[1],.5,3],[T_[2],.5,5],[T_[3],.5,6]]),yr=tx(s,'',960,290,70,WHITE),xe=t=>X(0)-102+N(t)*205;
    go(a+.05,.45,X(0)-102,Y+58,26,120);path(T_[0],T_[3]+.5-T_[0],k=>{const t=T_[0]+k*(T_[3]+.5-T_[0]);return{x:xe(t),y:Y+58,r:26}});T_.forEach((x,i)=>{ev(x+.1,'whoosh2');ev(x+.45,'tick')});
    return t=>{const z=f0-.3;show(h,t,a+.05,z);const n=1+T_.filter(x=>t>x+.2).length;const o=fade(t,a+.1,z);L_.forEach((e,i)=>{const k=cl(N(t)-i);live(e,t,a+.1+i*.03,z,X(i),Y,{o:1-.62*k})});p.setAttribute('d',`M${X(0)-97} ${Y+34}V${Y+58}H${Math.max(X(0)-91,xe(t)-6)}`);br.style.opacity=N(t)>.05?o:0;
      show(l1,t,T_[0]+.3,z);l1.style.left=Math.max(X(0)-97,(X(0)-102+xe(t))/2-l1.w/2)+'px';show(l2,t,T_[0]+.5,T_[3]-.1);l2.style.left=Math.min(1840-l2.w,(xe(t)+X(7)+102)/2-l2.w/2)+'px';l2.style.opacity*=.7}});
  PART.fact();
  ground('ink',SH.fact.b,0,0,0);
  scene('military',SH.fact.b-.05,c0+.25,s=>{
    const a=SH.fact.b,px=1560/1052,bar=(y,n,v,w,bg,col)=>{const e=add('abs',`<div class="abs big" style="left:44px;top:38px;font-size:74px">${n}</div><div class="abs" style="left:46px;top:128px;font:500 46px Mono;letter-spacing:-.05em;opacity:.8">${v}</div>`,`left:136px;top:${y}px;width:${w*px}px;height:210px;border-radius:26px;background:${bg};color:${col};box-shadow:0 16px 34px #0005;overflow:hidden;white-space:nowrap`,s);return e},mi=F_('military')-.5,al=F_('alone')-.5,mo=F_('more')-.3,b1=bar(290,'Interest','over $1 trillion a year',1052,'linear-gradient(150deg,#fff,#eae6de)',INK),b2=bar(700,'The whole military','a little under $1 trillion',965,'linear-gradient(150deg,#67737e,#47515b)','#fff'),tk=sp(s,'tank',190),C_=[...Array(5)].map(()=>coin(s,84,'$')),h=lab(s,'America, every year',0,120,60,WHITE);h.style.left='136px';
    const x1=136+1052*px,x2=136+965*px;path(al,.9,k=>({x:mix(136,x1,io(k)),y:395,r:38}));go(a+.05,.4,136,395,38,60);ev(al+.8,'done');ev(mi+.3,'whoosh2');
    return t=>{const z=c0-.35,u=P(t,al,.9,io),v=P(t,mi-.2,.8,io);show(h,t,a+.05,z);h.style.opacity*=.75;[[b1,u],[b2,v]].forEach(([b,k])=>{b.style.clipPath=`inset(0 ${100-100*k}% 0 0 round 26px)`;b.style.opacity=(k>0?1:0)*(1-P(t,z,.3))});live(tk,t,mi+.25,z,1330,704);C_.forEach((e,i)=>pop(e,t,al+.5+i*.06,z,{x:1180+i*92,y:395,r:i*17-30}))}});
  /* ── why? it spends more than it takes in ─ */
  const bu=C('but')-.35, ar=C('a')-.35, sx=C('sixty')-.35, l0=S('lunch');
  ground('ink',c0,0,0,0);
  scene('spends',c0-.05,bu+.3,s=>{
    const q=quest(s,'Why?',960,400,230,WHITE),a=C('mostly')-.3,sp_=C('spends')-.3,ta=C('takes')-.3,ne=C('nearly')-.35,g=sp(s,'gov',400),h1=tx(s,'Takes in',300,110,92,WHITE),h2=tx(s,'Spends',1600,110,92,WHITE),In=[...Array(10)].map(()=>coin(s,108,'$1')),Ou=[...Array(14)].map((_,i)=>i<10?coin(s,108,'$1'):mid(s,'mid big','$1',108,108,'border-radius:50%;border:5px dashed #fff;color:#fff;font-size:45px;box-sizing:border-box')),l=lab(s,'borrowed',1600,0,56,WHITE),cal=page_(s,250,'',62),PI=i=>[300+(i%2?60:-60),860-Math.floor(i/2)*118],PO=i=>i<12?[1600+(i%3-1)*118,860-Math.floor(i/3)*118]:[1600+(i==12?-59:59),860-4*118],yrs=t=>2002+Math.round(24*cl((t-ne-.3)/1.35));
    go(c0+.05,.5,...q.pt,90);go(sp_,.5,...h2.stop,120);go(ta,.5,...h1.stop,160);go(ne,.5,960,118,24,90);for(let i=0;i<10;i+=2){ev(ta+.1+i*.05,'tick');ev(sp_+.1+i*.06,'tick')}ev(sp_+.95,'wrong');for(let i=0;i<8;i++)ev(ne+.35+i*.17,'tick');l.style.top='252px';
    return t=>{const z=bu;show(q,t,c0+.05,a);live(g,t,a+.05,z,960,930);show(h2,t,sp_,z);show(h1,t,ta,z);Ou.forEach((e,i)=>{const b=sp_+.1+i*.06,[x,y,p]=fly(t,b,.5,960,700,...PO(i),150);put(e,cl((t-b)/.1)*(1-P(t,z,.3)),x,y,mix(.5,1,p))});In.forEach((e,i)=>{const b=ta+.05+i*.05;pop(e,t,b,z,{x:PI(i)[0],y:PI(i)[1]})});show(l,t,sp_+1,z);live(cal,t,ne,z,960,400);cal.t.textContent=yrs(t)}});
  // and the bread grows, but in smaller steps
  scene('slower',bu-.05,ar+.3,s=>{
    const H=[90,152,196,222,236],X=[140,378,724,1138,1590],L_=H.map((h,i)=>sp(s,'loaf',h,{seed:i,shade:0})),h=tx(s,'Growing, but more slowly',960,110,110,WHITE),v=svg(s,`<path d="${X.map((x,i)=>`${i?'L':'M'}${x} ${860-H[i]-40}`).join('')}" fill=none stroke="#fff" stroke-width=6 stroke-dasharray="3 18" stroke-linecap=round />`),gr=C('growing')-.9;
    go(bu,.5,X[0],860-H[0]-40,30,90);for(let i=1;i<5;i++){go(gr+.1+i*.34,.32,X[i],860-H[i]-40,30,60);ev(gr+.35+i*.34,'pop')}go(gr+2.0,.5,...h.stop,40);
    return t=>{const z=ar;show(h,t,gr+1.55,z);L_.forEach((e,i)=>live(e,t,bu+.05+(i?gr-bu+i*.34:0),z,X[i],860));v.style.opacity=.6*fade(t,gr+.5,z);v.style.clipPath=`inset(0 ${100-100*cl((t-gr-.1)/1.9)}% 0 0)`}});
  scene('people',ar-.05,sx+.3,s=>{
    const g=sp(s,'gov',470),o=sp(s,'old',470),gr=sp(s,'granny',440),d=sp(s,'holiday',330),it=C('its')-.35,l1=lab(s,'doesn’t retire',500,180,70,WHITE),l2=lab(s,'do',1420,180,70,WHITE),ok=ev(it+.3,'pop');go(ar,.5,500,330,40,60);go(it,.5,1400,330,40,140);l2.textContent='retire';l2.style.left=1400-wide(l2)/2+'px';
    return t=>{const z=sx;live(g,t,ar+.05,z,500,930,{o:1-.5*P(t,it+.1,.4)});show(l1,t,ar+.1,z);show(l2,t,it+.1,z);live(d,t,it+.05,z,1700,930);live(o,t,it+.1,z,1400,940);live(gr,t,it+.2,z,1120,940)}});
  /* ── fewer hands under the chair ──────── */
  scene('chair',sx-.05,l0+.25,s=>{
    const P5=['builder','teacher','you','farmer','woman'],e=P5.map(n=>sp(s,n,350*(PH[n]/345))),pl=mid(s,'paper','',1060,30,'border-radius:10px'),o=sp(s,'old',440),five=C('five')-.25,td=C('today')-.3,th=C('three')-.35,a=tx(s,'Sixty years ago',360,110,76,WHITE),b=tx(s,'Today',360,110,76,WHITE),n5=tx(s,'5+',1560,90,260,WHITE),n3=tx(s,'3',1560,90,260,WHITE),ln=lab(s,'of working age',1560,350,46,WHITE),l2=lab(s,'for each one over 65',1560,408,46,WHITE);
    go(sx+.15,.5,...a.stop,70);go(five,.5,...n5.stop,120);go(td,.5,...b.stop,120);go(th,.5,...n3.stop,120);P5.forEach((_,i)=>ev(five-.1+i*.07,'pop'));ev(td+.35,'whoosh2');ev(th+.4,'wrong');const X=[500,730,960,1190,1420].map(x=>x-100),X3=[600,0,860,0,1120],FY=990;
    return t=>{const z=l0-.35,k=P(t,td+.1,.7,io),sg=34*k,tl=k*1.3*Math.sin(t*2.4);show(a,t,sx+.22,td-.1);show(b,t,td,z);show(n5,t,five,td+.15);show(n3,t,th,z);show(ln,t,five+.2,z);show(l2,t,five+.35,z);ln.style.opacity*=.75;l2.style.opacity*=.75;
      e.forEach((q,i)=>{const gone=i%2,w=walk(t,td+.1,.9,X[i],i==1?-250:2150,5,26);if(gone)live(q,t,sx+.25+i*.06,z,t<td+.1?X[i]:w.x,FY,{up:w.up,r:w.r});else live(q,t,sx+.25+i*.06,z,mix(X[i],X3[i],k),FY,{sy:1-.06*k,up:k>.2&&k<1?Math.abs(Math.sin(t*18+i))*10:0})});
      const py=FY-382+sg;put(pl,fade(t,sx+.3,z),860,py,1,tl);live(o,t,sx+.4,z,860+tl*6,py-12,{r:tl})}});
  /* ── an oven or lunch ─────────────────── */
  const L=(w,n)=>W('lunch',w,n), u0=S('up');
  ground('ink',l0,0,0,0);
  scene('lunch',l0-.05,u0+1,s=>{
    const gr='radial-gradient(circle at 36% 28%,#7b848c,#434a51 60%,#2b3035)',ball=(d=130)=>{const e=dark(s,d);e.style.background=gr;return e},tt=tx(s,'What you borrow for',960,440,130,WHITE),h1=tx(s,'Can pay for itself',490,70,84,WHITE),h2=tx(s,'Can’t',1430,70,84,WHITE),v=svg(s,'<path d="M960 90V1000" stroke="#fff" stroke-width=4 stroke-dasharray="4 18" stroke-linecap=round opacity=.4 />');
    const ov=L('a')-.35,it=L('itself')-.5,lo=L('a',2)-.35,ca=L('cant')-.2,de=L('countries')-.35,pe=L('pensions')-.3,be=L('benefits')-.3,bl=L('everyday')-.3,no=L('nothing')-.35,bt=L('but')-.3,bk=L('bake')-.25,OX=330,OY=800;
    const o=sp(s,'oven',430),d1=ball(),ok=mid(s,'',tick(OK,110),110,110),lu=sp(s,'lunch',300,{flat:1}),pl=sp(s,'plate',300,{flat:1}),d2=ball(),LO=loaves(s,6,100);
    const R_=[['granny',250,'pensions',pe,430],['kid',210,'benefits',be,695],['lunch',170,'everyday bills',bl,960]].map(([n,h,w,a,y],i)=>({e:sp(s,n,h,{flat:n=='lunch'}),l:lab(s,w,0,y-118,62,WHITE),d:ball(96),a,y})),f1=lab(s,'bread tomorrow',490,900,58,WHITE),f2=lab(s,'no bread tomorrow',1430,900,58,WHITE),pl2=sp(s,'plate',330,{flat:1});R_.forEach(q=>{q.l.style.left='1270px';ev(q.a+.15,'pop')});
    go(l0,.5,...tt.stop,60);go(ov-.05,.5,...h1.stop,90);go(lo-.05,.5,...h2.stop,90);ev(ov+.15,'pop');ev(it+.5,'done');ev(lo+.15,'pop');ev(ca+.1,'wrong');ev(no+.4,'done');for(let i=0;i<6;i++)ev(bk+i*.1,'pop');go(bt+.35,.6,1430,598,50,110);ev(bt+.9,'tick');
    // at the end the dot waits where the next world opens
    return t=>{const z=1e9;show(tt,t,l0+.05,ov-.05);show(h1,t,ov,z);show(h2,t,lo,z);v.style.opacity=fade(t,ov,z);const pay=P(t,it,.55,io),di=1-.6*P(t,de,.4)+.6*P(t,bt,.4);
      live(o,t,ov,z,OX,OY,{o:di,up:hop(t,bk,.7,3,14)});put(d1,cl((t-ov-.15)/.15)*(pay>=1?0:1),740,620,(1-pay)*mix(.6,1,P(t,ov+.15,.4,back)));pop(ok,t,it+.45,bk-.1,{x:740,y:620});ok.style.opacity*=di;
      const eat=P(t,ca,.3);live(lu,t,lo,de,1290,760,{o:1-eat});at(pl,1290,760,{o:eat*(1-P(t,de,.3)),calm:1});put(d2,cl((t-lo-.15)/.15)*(1-P(t,de,.3)),1660,620,mix(.6,1,P(t,lo+.15,.4,back))*(1+.12*hop(t,ca+.1,.45,1,1)));
      R_.forEach((q,i)=>{live(q.e,t,q.a,bt,1120,q.y,{up:hop(t,no+i*.1,.45,1,26)});show(q.l,t,q.a+.05,bt);put(q.d,fade(t,q.a+.1,bt),1790,q.y-90,mix(.6,1,P(t,q.a+.1,.4,back)))});
      LO.forEach((e,i)=>{const a=bk+i*.1,[x,y]=fly(t,a,.5,OX,OY-100,640+(i%2)*170,OY-Math.floor(i/2)*96,160);at(e,x,y,{o:cl((t-a)/.1)})});show(f1,t,bk+.3,z);f1.style.opacity*=.75;at(pl2,1430,760,{o:fade(t,bt+.2,z),calm:1});show(f2,t,bt+.5,z);f2.style.opacity*=.75}});
});
