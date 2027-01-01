// Where the camera, the dot and the things are in the scenes with depth. Used both by the studio, which makes the pictures, and by the
// film itself, which puts words on top of them and lets its flat dot take over where the one in the picture stops.
const SH={};
const dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],sub3=(a,b)=>a.map((x,i)=>x-b[i]),nor3=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)},crs3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mix3=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k));
const eye=(n,t)=>{const[p,a,f]=SH[n].cam(t),F_=nor3(sub3(a,p)),R=nor3(crs3(F_,[0,1,0])),U=crs3(R,F_);return{p,F_,R,U,T:Math.tan((f||26)*Math.PI/360)}};
// a point in the room -> a point in the picture, and the size of a ball there
const toPx=(n,t,w,r=0)=>{const e=eye(n,t),d=sub3(w,e.p),z=dot3(d,e.F_);return{x:960+540*dot3(d,e.R)/(z*e.T),y:540-540*dot3(d,e.U)/(z*e.T),r:r*540/(z*e.T)}};
// the other way round: a ball of radius r that looks rp wide at (x,y) …
const fromPx=(n,t,x,y,rp,r)=>{const e=eye(n,t),z=r*540/(e.T*rp),a=(x-960)/540*e.T*z,b=(540-y)/540*e.T*z;return[...e.p.map((v,i)=>v+e.F_[i]*z+e.R[i]*a+e.U[i]*b),r]};
// … or a ball that lies on the ground there
const floorPx=(n,t,x,y,rp)=>{const e=eye(n,t),a=(x-960)/540*e.T,b=(540-y)/540*e.T,d=e.F_.map((v,i)=>v+e.R[i]*a+e.U[i]*b),z=e.p[1]/(rp*e.T/540-d[1]);return[...e.p.map((v,i)=>v+d[i]*z),rp*e.T*z/540]};
// one move after another: [time, length, goal (or a function that gives it), arc]
const chain=(start,M)=>t=>{let s=typeof start=='function'?start(t):start;for(const[a,d,to,arc=0,e=io]of M){if(t<a)break;const p=cl((t-a)/d),g=typeof to=='function'?to(t):to;s=mix3(s,g,e(p));s[1]+=arc*Math.sin(Math.PI*e(p))}return s};
const camera=(start,M,sway=.12)=>{const f=chain(start,M);return t=>{const s=f(t);return[[s[0]+sway*Math.sin(t*.37),s[1]+sway*.5*Math.sin(t*.29+1),s[2]],[s[3],s[4],s[5]],s[6]||26]}};
const quint=x=>x<.5?16*x**5:1-(-2*x+2)**5/2;
// falls from height h and lands with one small bounce; below 0 = not there yet
const drop=(t,a,h=4,d=.4)=>{const p=(t-a)/d;if(p<0)return-1;if(p<1)return h*(1-p*p);const q=(t-a-d)/.24;return q<1?h*.045*4*q*(1-q):0};
const arc3=(t,a,d,A,B,h)=>{const p=cl((t-a)/d),k=p<.5?2*p*p:1-2*(1-p)*(1-p);const s=mix3(A,B,k);s[1]+=h*4*p*(1-p);return[s,p]};
const between=(t,a,b)=>t>=a&&t<b;
// a scene with depth in the film: its pictures lie under the words, the dot is the one in the picture until `hand`, then the flat one again
function deep(n,kind){const q=SH[n],i0=Math.round(q.a*30),hand=Math.ceil((q.hand??q.b-.3)*30-1e-6)/30;q.cut=hand-.002;ground(kind,q.a,0,0,0,{name:n,t:q.a,out:q.b-.3,map:t=>Math.round(t*30)-i0,max:Math.round(q.b*30)-i0-1});
  path(q.on??q.a,hand-(q.on??q.a),k=>{const t=(q.on??q.a)+k*(hand-(q.on??q.a)),d=q.dot(t);return d?toPx(n,t,d,d[3]):{x:960,y:540,r:0}});hidden.push([q.on??q.a,hand,1])}
const PART={};

/* ── money and debt: a ball that leaves a hole exactly its own size ───────── */
PART.debt=()=>{
  const K=(w,n)=>W('key',w,n),V=(w,n)=>W('vanish',w,n),R=.5;
  const T={a:K('it',2)-.35,hit:K('them')-.05,rise:K('them')+.12,roll:K('second')-.3,back:V('back')-.45,fall:V('both')-.1,gone:V('disappear')+.15,wide:V('so')-.35,pop:V('so')-.05,pay:V('everything')-.45,left:V('hardly')-.35,b:S('promise')};
  const NX=9,NZ=5,DX=2.7,DZ=2.15,C0=Math.floor(NX/2)+NX*2,CASH=[11,16,28,41],ME=31; // ME = the red one among the few that are left
  const cam=camera([0,5.1,9.6,0,.25,0,26],[[T.a,9,[0,4.8,9.0,0,.3,0,26],0,lin],[T.wide,1.9,[0,15.5,22.5,0,-.2,.9,26],0,quint],[T.wide+1.9,7,[0,14.4,21.0,0,-.2,.9,26],0,lin]]);
  // how far the ball has come up through the ground (-R = just below it, R = lying on top)
  const up=(t,a,d=.75)=>mix(-R,R,P(t,a,d,back)),X0=-1.25;
  const one=t=>{if(t<T.rise)return null;if(t<T.roll)return[0,up(t,T.rise,.9),0,R];if(t<T.back)return[X0*P(t,T.roll,.75,io),R,0,R];if(t<T.fall)return[X0*(1-P(t,T.back,T.fall-T.back,x=>x<.5?2*x*x:1-2*(1-x)*(1-x))),R,0,R];if(t<T.gone)return[0,mix(R,-R,P(t,T.fall,T.gone-T.fall,x=>x*x)),0,R];return null};
  SH.debt={...T,R,NX,NZ,DX,DZ,C0,CASH,ME,cam,up,one,X0};
  const at_=i=>[(i%NX-Math.floor(NX/2))*DX,(Math.floor(i/NX)-Math.floor(NZ/2))*DZ];SH.debt.at=at_;
  SH.debt.dot=t=>{if(t<T.wide)return one(t);const[x,z]=at_(ME),y=drop(t,T.pop+.55,7,.5);return y<0?null:[x,y+R,z,R]};
  const q=SH.debt;q.hand=S('promise')-.3;q.on=T.rise;deep('debt','teal');
  scene('debt',T.a-.1,T.b+.2,s=>{
    const kb=keys(s,['+ $10'],400,170),l1=tx(s,'$10 of money',0,0,72,WHITE),l2=tx(s,'$10 of debt',0,0,72,WHITE),a=lab(s,'our money',0,905,60,WHITE),b=lab(s,'the debt behind it',0,905,60,WHITE),c1=mid(s,'','',54,54,'border-radius:50%;background:radial-gradient(circle at 36% 28%,#fff,#e9e5de 60%,#c9c3b9)'),c2=mid(s,'','',60,32,'border-radius:50%;background:radial-gradient(ellipse at 50% 90%,#0f3032,#061617 70%)'),KX=960,KY=890;
    const W0=54+22+a.w+110+60+22+b.w,x0=(1920-W0)/2;a.style.left=x0+76+'px';b.style.left=x0+76+a.w+110+82+'px';
    go(T.a,.42,KX,KY-190,46,90);go(T.hit-.15,.15,KX,KY-96,46,0,x=>x*x);hide(T.hit+.04,T.hit+.3);ev(T.hit,'key');ev(T.rise+.1,'pop');ev(T.roll+.1,'whoosh2');ev(T.back+.1,'whoosh2');ev(T.gone-.1,'done');ev(T.wide,'whoosh');for(let i=0;i<9;i++){ev(T.pop+.15+i*.09,'pop');ev(T.pay+.4+i*.17,'pop')}
    return t=>{const kk=P(t,T.a+.08,.4);put(kb,cl((t-T.a-.08)/.15)*(1-P(t,T.rise+.5,.35)),KX,KY+60*(1-kk));kb.k[0].press(t,T.hit);
      const m=q.dot(t),p=t<T.wide&&m?toPx('debt',t,[m[0],0,.5]):{x:-999,y:0},h=toPx('debt',t,[0,0,.5]);l1.style.left=p.x-l1.w/2-(P(t,T.roll,.75,io)*90)+'px';l1.style.top=p.y+56+'px';l2.style.left=h.x-l2.w/2+(P(t,T.roll,.75,io)*90)+'px';l2.style.top=h.y+56+'px';
      show(l1,t,T.rise+.95,T.back+.02,{d:.4});show(l2,t,T.roll+.45,T.back+.02,{d:.4});
      const z=S('promise')-.45,u=fade(t,V('debt')-.5,z);put(c1,u,x0+27,938);put(c2,u,x0+76+a.w+110+30,940);a.style.opacity=b.style.opacity=u*.9}});
};

/* ── ten people, ten loaves, and ten new dollars ──────────────────────────── */
PART.bread=()=>{
  const A=(w,n)=>W('ten',w,n),N=(w,n)=>W('night',w,n),R=(w,n)=>W('raise',w,n),C=(w,n)=>W('cheap',w,n),G=(w,n)=>W('again',w,n),B=(w,n)=>W('each',w,n),LT=.52; // LT = the top of a loaf
  const T={a:A('lets')-.1,ppl:A('ten')-.2,coin:A('one')-.15,loaf:A('ten',2)-.35,buy:A('so',2)-.05,
    dusk:S('night')-.35,print:N('somebody')-.05,dawn:N('everybody')-.35,won:N('wonderful')-.1,run:N('run')-.3,bk:N('baker')-.35,only:N('ten',2)-.15,
    up1:R('raises')-.25,up2:R('fits')-.1,two:R('two')-.2,
    nob:C('nobody')-.1,near:C('yesterday')-.1,split:C('half')-.5,inf:C('inflation')-.25,join:C('looks')-.35,grow:C('expensive')-.55,real:C('really')-.25,cheap:C('cheap')-.5,
    again:S('again'),ten:G('ten')-.3,oven:G('oven')-.35,tw:G('twenty')-.35,tl:G('twenty',2)-.55,so:G('so')-.05,one:G('one')-.15,
    each:S('each'),ea:B('its')-.5,tm:B('twice')-.35,hb:B('half')-.3,rise:B('rise')-.35,y20:B('2020')-.3,both:B('both')-1.15,b:S('lever')+.35};
  const px=i=>(i-4.5)*1.16,PZ=-4.0,CZ=-3.15,lx=i=>(i%5-2)*2.1,lz=i=>i>4?1.3:-1.15;
  // the second ten loaves lie in two more rows in front
  const lz2=i=>i>4?5.9:3.6;
  const D0=[0,9.4,15.3,0,.1,-.55,26];
  const NEAR=[0,4.7,8.7,0,.05,1.7,26],WIDE=[1.5,14.6,22.6,1.5,.1,2.45,26],FZ=12,THREE_=[.3,4.7,FZ+9.7,.3,.0,FZ+.25,26];
  const cam=camera(D0,[[T.a,T.near-T.a,[0,9.1,14.9,0,.1,-.5,26],0,lin],[T.near,1.25,NEAR,0,quint],[T.near+1.25,T.again-T.near-1.25,[0,4.55,8.35,0,.05,1.7,26],0,lin],[T.again-.1,1.3,D0,0,quint],[T.ten+.5,1.5,WIDE,0,quint],[T.ten+2,T.ea-T.ten-2,[1.5,14.2,22.0,1.5,.1,2.45,26],0,lin],[T.ea,1.5,THREE_,0,quint],[T.ea+1.5,T.b-T.ea-1.5,[.3,4.6,FZ+9.35,.3,.0,FZ+.25,26],0,lin]]);
  const night=t=>P(t,T.dusk,.7,io)*(1-P(t,T.dawn,.7,io));
  const q=SH.bread={...T,cam,night,px,PZ,CZ,lx,lz,lz2,LT,NB:7,FZ};
  // where people and their money are
  const run=t=>P(t,T.run,.6,io)*(1-P(t,T.again,.01));q.run=run;
  q.man=(i,t)=>[px(i)*mix(1,.97,run(t)),hop(t,T.won+(i%4)*.05,.42,1,.34)+hop(t,T.run+(i%3)*.03,.6,3,.16)+hop(t,T.only-.2+(i%4)*.07,.5,1,.14),mix(PZ,-2.75,run(t))];
  q.home=(i,t,lv)=>{const m=q.man(i,t);return[m[0],.075+lv*.15+m[1],mix(CZ,-2.1,run(t))]};
  q.hand=S('lever')-.32;deep('bread','sun');
  q.PRESS=[0,0,3.7];q.BAKER=[6.3,0,-.5];q.OVEN=[8.75,0,-1.2];
  scene('bread',S('ten')-.05,T.b,s=>{
    const qn=quest(s,'Why not make more money?',960,420,130);q.Q=qn.pt;go(S('ten')+.15,.5,...qn.pt,0);
    const Y=880,w={one:tx(s,'1 loaf = $1',960,Y,112),two:tx(s,'1 loaf = $2',960,Y,112),half:tx(s,'$1 = half a loaf',960,Y,112),inf:tx(s,'Inflation',960,Y-60,190),exp:tx(s,'Bread has become expensive?',960,Y,96),cheap:tx(s,'Money has become cheap',960,Y,112),d10:lab(s,'10 dollars',420,Y+6,84,INK,'font-weight:560'),l10:lab(s,'10 loaves',1500,Y+6,84,INK,'font-weight:560'),d20:lab(s,'20 dollars',420,Y+6,84,INK,'font-weight:560'),l20:lab(s,'20 loaves',1500,Y+6,84,INK,'font-weight:560'),no:tx(s,'No inflation',960,Y-20,150)};q.w=w;
    const X=[-2.35,0,2.35].map(x=>toPx('bread',T.rise+1,[x,0,FZ]).x),L3=[['Twice the money',T.tm],['Half the bread',T.hb],['A bit of both',T.y20+.6]].map(([a,t],i)=>[lab(s,a,X[i],Y-50,62,INK,'font-weight:560'),t]),PR=['$2 a loaf','$2 a loaf','2020 and 2021'].map((a,i)=>[lab(s,a,X[i],Y+36,62),i<2?T.rise+i*.12:T.y20]);
    const fl=(k,t)=>floorPx('bread',t,...w[k].stop),at=(x,y,z,r=.34)=>[x,y+r,z,r],bob=t=>{const k=(t-T.print-.25)/.22;return k>0&&k<5?.3*Math.abs(Math.sin(Math.PI*k)):0};
    q.dot=chain(t=>fromPx('bread',t,...q.Q,.34),[[T.a,.7,at(5.75,0,1.9),1.1],[A('costs')-.2,.6,t=>fl('one',t),.9],[T.dusk,.01,t=>fl('one',t)],[T.print-.35,.55,t=>at(0,2.02+bob(t),3.7),2.2],[T.dawn-.15,.6,at(4.9,0,2.6),1],[T.up1-.1,.6,t=>fl('one',t),.9],[T.near-.1,.7,t=>floorPx('bread',t,1560,800,46),.5],[T.split+.15,.55,t=>fl('half',t),.8],[T.inf-.1,.5,t=>fl('inf',t),.7],[T.join,.6,t=>floorPx('bread',t,1610,760,46),.7],[T.cheap-.1,.6,t=>fl('cheap',t),.8],
      [T.again-.05,.9,at(5.3,0,2.6),1.2],[T.one-.1,.6,t=>fl('one',t),1],[T.each-.05,.55,t=>fl('no',t),.9],[T.ea-.1,.9,t=>floorPx('bread',t,1740,560,40),.9]]);
    for(let i=0;i<10;i++){ev(T.ppl+i*.06,'tick');ev(T.coin+.3+i*.06,'pop');ev(T.loaf+.3+i*.05,'pop');ev(T.buy+.45+i*.06,'tick');ev(T.print+.75+i*.1,'pop');ev(T.up1+.5+i*.08,'tick');ev(T.up2+.35+i*.06,'tick');ev(T.ten+.3+i*.07,'tick');ev(T.tl+.5+i*.06,'pop');ev(T.so+.5+i*.07,'tick')}
    ev(T.print+.15,'whoosh2');ev(T.dawn+.1,'whoosh2');ev(T.won+.1,'done');ev(T.two+.1,'done');ev(T.split+.35,'wrong');ev(T.inf+.35,'pop');ev(T.grow,'whoosh2');ev(T.cheap,'whoosh2');ev(T.oven+.2,'done');ev(T.one+.4,'done');ev(T.ea,'whoosh2');ev(T.tm+.35,'tick');ev(T.hb+.3,'wrong');ev(T.both+.3,'tick');
    return t=>{show(qn,t,S('ten')+.1,T.a-.02);const z=T.dusk+.15,S_=(k,a,b)=>show(w[k],t,a,b,{dy:26,oy:0});show(w.d10,t,t<T.again?T.coin+.3:T.again+1.1,t<T.again?T.buy-.1:T.tw-.15);show(w.l10,t,t<T.again?T.loaf+.3:T.again+1.1,t<T.again?T.buy-.1:T.tl-.05);
      S_('one',t<T.again?(t<T.dawn?A('costs')-.1:T.up1-.1):T.one-.05,t<T.again?(t<T.dawn?z:T.two):T.each-.1);S_('two',T.two+.02,T.near);w.two.style.opacity*=t>=T.two?1:0;S_('half',T.split+.1,T.inf-.15);S_('inf',T.inf-.05,T.join);S_('exp',T.join+.3,T.real-.1);S_('cheap',T.real+.05,T.again-.1);S_('d20',T.tw,T.so+.9);S_('l20',T.tl+.1,T.so+.9);S_('no',T.each,T.ea-.1);
      L3.forEach(([e,a])=>show(e,t,a,T.b-.45,{oy:0}));PR.forEach(([e,a],i)=>show(e,t,a,T.b-.45,{oy:0}))}});
};

/* ── promises run ahead, bread comes after ────────────────────────────────── */
PART.race=()=>{
  const Q=(w,n)=>W('race',w,n),C=(w,n)=>W('chair',w,n),D=1.75,VEL=2.1;
  const T={a:S('race')-.05,in_:Q('isnt')-.1,go_:Q('race')-.45,pr:Q('promises')-.25,br:Q('bread')-.45,keep:Q('keeps'),ppl:Q('people')-.5,ma:Q('machines')-.5,slow:C('bread')-.15,b:C('sixty')-.1};
  const I0=-7,I1=60,soft=x=>x<0?0:x<1.2?x*x/2.4:x-.6,p=t=>7.6+VEL*soft(t-T.go_-.25);
  // how many loaves the bread is behind
  const gap=t=>{const g=mix(p(t)-I0+1,3.2,P(t,T.br,2.0,io));return g-1.1*P(t,T.ma,1.2,io)+Math.max(0,t-T.slow)**1.35*2.35},b=t=>p(t)-gap(t);
  const when=(f,i)=>{for(let t=T.a-1;t<T.b+3;t+=1/120)if(f(t)>=i)return t;return 1e9},tp=[],tb=[],pile=[];
  let k=0;for(let r=0;r<5;r++)for(let c=0;c<5-r;c++)pile[k++]=[(c-(4-r)/2)*1.72,r*.66,r];
  for(let i=I0;i<I1;i++){tp.push(when(p,i+.15));tb.push(when(b,i)+.12)}
  const wide=t=>P(t,T.slow+.2,1.9,io),cx=t=>p(t)*D-4.3-1.3*wide(t);
  const cam=t=>{const m=P(t,T.go_-.1,1.5,io),w=wide(t),c=mix(.0,cx(t),m);return[[c-mix(0,1.6,m),mix(3.3,4.6,m)+1.0*w,mix(13.5,13.2,m)+2.6*w],[c,mix(1.1,.05,m)-.1*w,0],26]};
  const help=[];['farmer','you','builder','teacher','shoemaker','granny','woman'].forEach((n,i)=>{const a=T.ppl+i*.1;help.push([n,PH[n]/345*1.95,cx(a)-4.5+i*1.75,a])});['oven','press','robot'].forEach((n,i)=>{const a=T.ma+i*.14;help.push([n,n=='robot'?2.5:2.45,cx(a)+5.6+i*3.3,a])});
  const q=SH.race={...T,s:D,I0,I1,p,bn:b,tp,tb,pile,cam,help};
  deep('race','ink');
  scene('race',T.a,T.b,s=>{
    const l1=tx(s,'Promises',0,0,92,WHITE),l2=tx(s,'Bread',0,0,92,WHITE),ld=lab(s,'the debt mountain',960,905,64,WHITE);l1.style.left=l2.style.left='0';l1.style.top=l2.style.top='0';
    q.dot=chain(t=>fromPx('race',t,960,160,44,.34),[[T.in_,.6,[0,5*.66+.42,0,.34],.5],[T.go_,1.25,t=>{const x=p(t),f=x-Math.floor(x);return[x*D,.34+1.15*f*(1-f),0,.34]},1.2]]);
    ev(T.in_+.1,'pop');ev(T.go_+.1,'whoosh2');for(let i=8;i<46;i++){const t=tp[i-I0];if(t<T.b-.2)ev(t,'tick')}for(let i=I0;i<I1;i++){const t=tb[i-I0];if(t<T.b-.2&&i>p(t)-16)ev(t,'pop')}[T.ppl,T.ma].forEach(a=>ev(a+.2,'pop'));ev(T.slow+1,'wrong');
    return t=>{const z=T.b-.35,y=840,d=toPx('race',t,[p(t)*D,0,0]),e=toPx('race',t,[Math.max(b(t)-1.5,p(t)-9)*D,0,0]);show(ld,t,T.in_+.5,T.go_-.05);ld.style.opacity*=.8;const o1=fade(t,T.pr,z),o2=fade(t,T.br+.9,z);put(l1,o1,Math.min(d.x-l1.w*.72,1900-l1.w),y);put(l2,o2,Math.max(110,Math.min(e.x-l2.w/2,d.x-l1.w*.72-l2.w-150)),y)}});
};

/* ── the note: seven cents, and no good as dinner ─────────────────────────── */
PART.bill=()=>{
  const N=(w,n)=>W('note',w,n),w=6.8,h=w*.4286,bl=N('makes')-.3,T={a:0,eat:N('eat')-.62,hand:bl-.27,b:bl+1.1};
  const k=t=>P(t,T.eat,.62,x=>x*x*(3-2*x)),Y0=6.2;
  const cam=t=>{const u=P(t,.1,2.3,io),v=P(t,T.eat-.05,.8,io);const p=mix3(mix3([-1.9,Y0+.75,5.0],[0,Y0+.1,13.4-.12*t],u),[.0,10.6,8.6],v),a=mix3(mix3([-1.35,Y0+.42,0],[0,Y0-.45,0],u),[.15,.1,.35],v);return[p,a,26]};
  const note=t=>{const q=k(t),f=q*q;return{k:q,p:[.1*Math.sin(t*.8)*(1-q),mix(Y0+.1*Math.sin(t*1.15),.24,f),0],r:[mix(-.06+.05*Math.sin(t*.9),-Math.PI/2,q),mix(-.22+.16*Math.sin(t*.55+.3),0,q),mix(.02*Math.sin(t*.7),.07,q)],bend:mix(.085+.03*Math.sin(t*.8),.05,q),sgn:1,wave:.16*(1-q),lie:q}};
  // the dot sits in the middle of the rosette; on the plate it rolls off and lies there like a tomato
  const on=t=>{const s=note(t),n=[Math.sin(s.r[1])*Math.cos(s.r[0]),-Math.sin(s.r[0]),Math.cos(s.r[1])*Math.cos(s.r[0])],r=.36;return[...s.p.map((v,i)=>v+n[i]*(r+.04)),r]};
  const q=SH.bill={...T,w,h,cam,note};
  q.dot=chain(t=>fromPx('bill',t,2100,1180,60,.36),[[.35,.62,on,.5,out],[T.eat+.5,.42,[1.75,.36+.07,1.98,.36],.75]]);
  deep('bill','white');
  scene('bill',0,T.b,s=>{const c=tx(s,'Costs 7¢ to print',960,880,104),a=N('seven')-.15;ev(.9,'pop');ev(a+.05,'tick');ev(T.eat,'whoosh2');ev(T.eat+.55,'wrong');ev(T.eat+.92,'pop');return t=>show(c,t,a,T.eat-.1)});
};

/* ── three coins a day, and one of them is the bank's ─────────────────────── */
PART.fall=()=>{
  const A=(w,n)=>W('fall',w,n),T={a:A('ask')-.3,e0:A('earns')-.3,g0:A('goes')-.35,n0:A('now')-.1,e1:A('earns',2)-.25,w0:A('wants')-.55,b:S('home')+.05},XA=-.75,XB=3.05,Z=[-.35,2.35];
  const cam=camera([.4,6.6,13.6,.4,.7,.3,26],[[T.a,13,[.4,6.4,12.9,.4,.7,.35,26],0,lin]],.08),q=SH.fall={...T,cam,XA,XB,Z},c=(.15*1.75);
  deep('fall','teal');
  scene('coins',T.a-.05,T.b,s=>{
    const px=z=>toPx('fall',T.e1,[XA,.3,z]),y0=px(Z[0]).y,y1=px(Z[1]).y,r1=tx(s,'Earns $3',330,y0-46,84,WHITE),r2=tx(s,'Earns $2',330,y1-46,84,WHITE),ar=lab(s,'prices fell by a third',330,y1+52,50,WHITE),rx=toPx('fall',T.e1,[XA+.62,.3,Z[0]]).x,k1=lab(s,'2 left',0,y0-24,56,WHITE),k2=lab(s,'1 left',0,y1-24,56,WHITE),hb=lab(s,'the bank’s',0,y0-24,56,WHITE),h2=lab(s,'the bank’s',0,y1-24,56,WHITE);
    const bx=toPx('fall',T.e1,[XB+.62,.3,Z[0]]).x;[[k1,rx],[k2,toPx('fall',T.e1,[XA+.62,.3,Z[1]]).x],[hb,bx],[h2,toPx('fall',T.e1,[XB+.62,.3,Z[1]]).x]].forEach(([e,x])=>e.style.left=x+14+'px');
    q.dot=chain(t=>fromPx('fall',t,960,120,40,.34),[[T.a,.7,[1.2,.34,-.2,.34],1.0],[T.g0+.25,.55,[XB-1.0,.34,Z[0]+.15,.34],1.5],[T.n0,.6,[1.2,.34,1.3,.34],.8],[T.w0+.3,.55,[XB-1.0,.34,Z[1]+.1,.34],1.5]]);
    [0,1,2].forEach(i=>ev(T.e0+.33+i*.13,'tick'));[0,1].forEach(i=>ev(T.e1+.33+i*.13,'tick'));ev(T.g0+.58,'tick');ev(T.w0+.58,'tick');ev(T.g0+.8,'pop');ev(T.w0+.85,'pop');ev(T.n0+.1,'whoosh2');
    return t=>{const z=T.b-.4;show(r1,t,T.e0-.05,z);show(r2,t,T.e1-.1,z);show(ar,t,T.n0+.5,z);ar.style.opacity*=.75;[[k1,T.g0+.5],[hb,T.g0+.6],[k2,T.w0+.5],[h2,T.w0+.6]].forEach(([e,a])=>{show(e,t,a,z);e.style.opacity*=.85})}});
};
