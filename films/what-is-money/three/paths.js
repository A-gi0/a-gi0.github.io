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
// late: how much later the same shot runs in another film whose pictures are used again, so that the camera sways in step with them
const camera=(start,M,sway=.12,late=0)=>{const f=chain(start,M);return t=>{const s=f(t),u=t+late;return[[s[0]+sway*Math.sin(u*.37),s[1]+sway*.5*Math.sin(u*.29+1),s[2]],[s[3],s[4],s[5]],s[6]||26]}};
const quint=x=>x<.5?16*x**5:1-(-2*x+2)**5/2;
// falls from height h and lands with one small bounce; below 0 = not there yet
const drop=(t,a,h=4,d=.4)=>{const p=(t-a)/d;if(p<0)return-1;if(p<1)return h*(1-p*p);const q=(t-a-d)/.24;return q<1?h*.045*4*q*(1-q):0};
const arc3=(t,a,d,A,B,h)=>{const p=cl((t-a)/d),k=p<.5?2*p*p:1-2*(1-p)*(1-p);const s=mix3(A,B,k);s[1]+=h*4*p*(1-p);return[s,p]};
const between=(t,a,b)=>t>=a&&t<b;
// a scene with depth in the film: its pictures lie under the words, the dot is the one in the picture until `hand`, then the flat one again.
// q.gap = [from, to]: ordinary scenes play in between. q.gaps = several of those: then q.parts is a list of functions, to be called in the
// order of the film, because what is created later lies on top.
function deep(n,kind){const q=SH[n],i0=Math.round(q.a*30),hand=Math.ceil((q.hand??q.b-.3)*30-1e-6)/30;q.cut=hand-.002;const f30=t=>Math.ceil(t*30-1e-6)/30,G=(q.gaps||(q.gap?[q.gap]:[])).map(g=>g.map(f30)),on=q.on??q.a,clip=(a,b)=>ground(kind,a,0,0,0,{name:n,t:q.a,out:b,map:t=>Math.round(t*30)-i0,max:Math.round(q.b*30)-i0-1});
  const part=(a,b)=>{if(q.flat)return;path(a,b-a,k=>{const t=a+k*(b-a),d=q.dot(t);return d?toPx(n,t,d,d[3]):{x:960,y:540,r:0}});hidden.push([a,b,1])};
  q.skip=t=>G.some(g=>t>g[0]+.55&&t<g[1]-.001);q.off=t=>t>q.cut||G.some(g=>t>g[0]-.002&&t<g[1]-.002);
  const A=[q.a,...G.map(g=>g[1])],B=[...G.map(g=>g[0]),q.b-.3],L=A.map((a,i)=>()=>{const last=i==G.length;clip(a,B[i]);part(i?a:on,last?hand:B[i]);if(!last)ground(kind,B[i]+.3,0,0,0)});
  if(q.gaps){q.gaps=G;q.parts=L}else{if(G[0])q.gap=G[0];L.forEach(f=>f())}}
// does this film have the scene? and when does the one after it start?
const has=id=>F.scenes.some(s=>s.id==id),next=id=>S(F.scenes[F.scenes.findIndex(s=>s.id==id)+1].id);
const PART={};

/* ── money and debt: a ball that leaves a hole exactly its own size ───────── */
PART.debt=()=>{
  const K=(w,n)=>W('key',w,n),V=(w,n)=>W('vanish',w,n),H=(w,n)=>W('house',w,n),R=.5;
  const T={a:K('it',2)-.35,hit:K('them',3)-.05,rise:K('them',3)+.12,roll:K('second')-.3,...(has('swapped')?{gaps:[[S('swapped'),H('that')-.4],[next('house'),S('vanish')-.05]]}:{gap:[S('house'),H('that')-.4]}),back:V('works')-.2,fall:V('disappears')-.3,gone:V('disappears',2)+.15,wide:V('so')-.45,pop:V('so')-.15,pay:V('back',2)-.35,stay:V('houses')-.1,b:S('promise')};
  const NX=9,NZ=5,DX=2.7,DZ=2.15,C0=Math.floor(NX/2)+NX*2,CASH=[11,16,28,41],ME=31; // ME = the red one among the few that are left
  const cam=camera([0,5.1,9.6,0,.25,0,26],[[T.a,9,[0,4.8,9.0,0,.3,0,26],0,lin],[T.wide,1.7,[0,14.2,24.2,0,.1,-.9,26],0,quint],[T.wide+1.7,7,[0,13.2,22.8,0,.1,-.9,26],0,lin]]);
  // how far the ball has come up through the ground (-R = just below it, R = lying on top)
  const up=(t,a,d=.75)=>mix(-R,R,P(t,a,d,back)),X0=-1.25;
  const one=t=>{if(t<T.rise)return null;if(t<T.roll)return[0,up(t,T.rise,.9),0,R];if(t<T.back)return[X0*P(t,T.roll,.75,io),R,0,R];if(t<T.fall)return[X0*(1-P(t,T.back,T.fall-T.back,x=>x<.5?2*x*x:1-2*(1-x)*(1-x))),R,0,R];if(t<T.gone)return[0,mix(R,-R,P(t,T.fall,T.gone-T.fall,x=>x*x)),0,R];return null};
  SH.debt={...T,R,NX,NZ,DX,DZ,C0,CASH,ME,cam,up,one,X0};
  const at_=i=>[(i%NX-Math.floor(NX/2))*DX,(Math.floor(i/NX)-Math.floor(NZ/2))*DZ];SH.debt.at=at_;
  SH.debt.dot=t=>{if(t<T.wide)return one(t);const[x,z]=at_(ME),y=drop(t,T.pop+.55,7,.5);return y<0?null:[x,y+R,z,R]};
  const q=SH.debt;q.town=['house','shop','house','school','house','bakery','house'].map((n,i)=>[n,[2.5,3.3,2.5,2.5,2.5,3.1,2.5][i],[-12.6,-9.2,-5.6,-.9,3.9,7.5,11.3][i],-6.6]);q.hand=S('promise')-.3;q.on=T.rise;deep('debt','teal');
  const first=q.gaps?q.gaps[0][0]:T.gap[0],again=q.gaps?q.gaps[0][1]:T.gap[1],words=(i,a,b)=>scene('debt'+(i||''),a,b,s=>{
    const kb=keys(s,['+ $10'],400,170),l1=tx(s,'$10 of money',0,0,72,WHITE),l2=tx(s,'$10 of debt',0,0,72,WHITE),l3=tx(s,'$300,000 of money',0,0,72,WHITE),l4=tx(s,'your mortgage',0,0,72,WHITE),l5=tx(s,'the money',0,0,72,WHITE),l6=tx(s,'the debt',0,0,72,WHITE),a=lab(s,'our money',0,905,60,WHITE),b=lab(s,'the debt behind it',0,905,60,WHITE),c1=mid(s,'','',54,54,'border-radius:50%;background:radial-gradient(circle at 36% 28%,#fff,#e9e5de 60%,#c9c3b9)'),c2=mid(s,'','',60,32,'border-radius:50%;background:radial-gradient(ellipse at 50% 90%,#0f3032,#061617 70%)'),KX=960,KY=890;
    const W0=54+22+a.w+110+60+22+b.w,x0=(1920-W0)/2;a.style.left=x0+76+'px';b.style.left=x0+76+a.w+110+82+'px';
    if(!i){go(T.a,.42,KX,KY-190,46,90);go(T.hit-.15,.15,KX,KY-96,46,0,x=>x*x);hide(T.hit+.04,T.hit+.3);ev(T.hit,'key');ev(T.rise+.1,'pop');ev(T.roll+.1,'whoosh2');ev(T.back+.1,'whoosh2');ev(T.gone-.1,'done');ev(T.wide,'whoosh');for(let i=0;i<9;i++){ev(T.pop+.15+i*.09,'pop');ev(T.pay+.4+i*.17,'pop')}}
    kb.k[0].cap.style.fontSize='72px';return t=>{const kk=P(t,T.a+.08,.4);put(kb,cl((t-T.a-.08)/.15)*(1-P(t,T.rise+.5,.35)),KX,KY+60*(1-kk));kb.k[0].press(t,T.hit);
      const m=q.dot(t),p=t<T.wide&&m?toPx('debt',t,[m[0],0,.5]):{x:-999,y:0},h=toPx('debt',t,[0,0,.5]);[l1,l3,l5].forEach(e=>{e.style.left=p.x-e.w/2-P(t,T.roll,.75,io)*(e==l3?215:90)+'px';e.style.top=p.y+56+'px'});[l2,l4,l6].forEach(e=>{e.style.left=h.x-e.w/2+P(t,T.roll,.75,io)*(e==l4?150:90)+'px';e.style.top=h.y+56+'px'});
      show(l1,t,T.rise+.95,first-.35,{d:.4});show(l2,t,K('debt')-.35,first-.35,{d:.4});show(l3,t,again+.1,i?i>1?-1:q.gaps[1][0]-.35:T.back-.35,{d:.4});show(l4,t,H('mortgage')-.45,i?i>1?-1:q.gaps[1][0]-.35:T.back-.35,{d:.4});
      if(i==2){show(l5,t,q.gaps[1][1]+.1,T.back-.1,{d:.4});show(l6,t,q.gaps[1][1]+.1,T.back-.1,{d:.4})}else l5.style.opacity=l6.style.opacity=0;
      const z=S('promise')-.45,u=fade(t,V('everybody')-.25,z);put(c1,u,x0+27,938);put(c2,u,x0+76+a.w+110+30,940);a.style.opacity=b.style.opacity=u*.9}});
  // in pieces: the same words over each of them
  if(!q.gaps)words(0,T.a-.1,T.b+.2);else{const f=q.parts,E=[[T.a-.1,q.gaps[0][0]+.3],[q.gaps[0][1]-.05,q.gaps[1][0]+.3],[q.gaps[1][1]-.05,T.b+.2]];q.parts=f.map((g,i)=>()=>{g();words(i,...E[i])});if(window.use)q.parts.forEach(g=>g())}
};

/* ── ten people, ten loaves, and ten new dollars ──────────────────────────── */
// how long the first slow camera move lasts before the night comes; the same in every film, so that finished pictures can be used again
const CAM0=6.9900;
PART.bread=()=>{
  const A=(w,n)=>W('ten',w,n),PD=sc('each').words.some(w=>w[0]=='pandemic'),TRY=sc('ten').words.some(w=>w[0]=='lets'),BE=next('each'),N=(w,n)=>W('night',w,n),R=(w,n)=>W('raise',w,n),C=(w,n)=>W('cheap',w,n),G=(w,n)=>W('again',w,n),B=(w,n)=>W('each',w,n),LT=.52; // LT = the top of a loaf
  const T={a:TRY?A('lets')-.1:A('ten')-.9,ppl:A('ten')-.2,coin:A('one')-.15,loaf:A('ten',2)-.35,buy:A('so',TRY?2:1)-.05,
    dusk:S('night')-.35,print:N('somebody')-.05,dawn:N('everybody')-.35,won:N('wonderful')-.1,run:N('run')-.3,bk:N('baker')-.35,only:N('ten',2)-.15,
    up1:R('baker')-.25,two:R('two')-.1,up2:R('and')-.05,
    nob:C('nobody')-.1,near:C('yesterday')-.1,split:C('half')-.5,inf:C('inflation')-.25,join:C('looks')-.35,grow:C('expensive')-.55,real:C('really')-.25,cheap:C('cheap')-.5,
    again:S('again'),ten:G('ten')-.3,oven:G('oven')-.35,tw:G('twenty')-.35,tl:G('twenty',2)-.55,so:G('so')-.05,one:G('one')-.15,
    each:S('each'),ea:B('so')-.45,per:B('each')-.3,tm:B('twice')-.3,hb:B('half')-.3,rise:B('rise')-.35,...(PD?{pan:B('in')-.35,more:B('handed')-.25,both:B('factories')-.2,jump:B('jumped')-.35}:{pan:1e9,more:1e9,both:1e9,jump:1e9}),b:BE+.35};
  const px=i=>(i-4.5)*1.16,PZ=-4.0,CZ=-3.15,lx=i=>(i%5-2)*2.1,lz=i=>i>4?1.3:-1.15;
  // the second ten loaves lie in two more rows in front
  const lz2=i=>i>4?5.9:3.6;
  const D0=[0,9.4,15.3,0,.1,-.55,26];
  const NEAR=[0,4.7,8.7,0,.05,1.7,26],WIDE=[1.5,14.6,22.6,1.5,.1,2.45,26],FZ=12,THREE_=[0,4.7,FZ+9.7,0,.0,FZ+.25,26],PX_=11,PAN=[PX_,4.3,FZ+11.2,PX_,.35,FZ-.3,26];
  const CA=TRY?T.a:T.dusk-CAM0,cam=camera(D0,[[CA,T.near-CA,[0,9.1,14.9,0,.1,-.5,26],0,lin],[T.near,1.25,NEAR,0,quint],[T.near+1.25,T.again-T.near-1.25,[0,4.55,8.35,0,.05,1.7,26],0,lin],[T.again-.1,1.3,D0,0,quint],[T.ten+.5,1.5,WIDE,0,quint],[T.ten+2,T.ea-T.ten-2,[1.5,14.2,22.0,1.5,.1,2.45,26],0,lin],[T.ea,1.5,THREE_,0,quint],[T.ea+1.5,Math.min(T.pan,T.b)-T.ea-1.5,[0,4.6,FZ+9.4,0,.0,FZ+.25,26],0,lin],...(PD?[[T.pan,1.5,PAN,0,quint],[T.pan+1.5,T.b-T.pan-1.5,[PX_,4.2,FZ+10.7,PX_,.35,FZ-.3,26],0,lin]]:[])],.12,TRY?0:9266/30);
  const night=t=>P(t,T.dusk,.7,io)*(1-P(t,T.dawn,.7,io));
  const q=SH.bread={...T,cam,night,px,PZ,CZ,lx,lz,lz2,LT,NB:7,FZ,PX_,F3:[-1.95,1.95,PX_]};
  // where people and their money are
  const run=t=>P(t,T.run,.6,io)*(1-P(t,T.again,.01));q.run=run;
  q.man=(i,t)=>[px(i)*mix(1,.97,run(t)),hop(t,T.won+(i%4)*.05,.42,1,.34)+hop(t,T.run+(i%3)*.03,.6,3,.16)+hop(t,T.only-.2+(i%4)*.07,.5,1,.14),mix(PZ,-2.75,run(t))];
  q.home=(i,t,lv)=>{const m=q.man(i,t);return[m[0],.075+lv*.15+m[1],mix(CZ,-2.1,run(t))]};
  q.on=T.a+.66;q.hand=BE-(PD?.45:.6);deep('bread','sun');
  q.PRESS=[0,0,3.7];q.BAKER=[6.3,0,-.5];q.OVEN=[8.75,0,-1.2];
  scene('bread',S('ten')-.05,T.b,s=>{
    const qn=TRY?quest(s,'Why not make more money?',960,420,130):0;if(qn){q.Q=qn.pt;go(S('ten')+.15,.5,...qn.pt,0)}
    const Y=880,w={one:tx(s,'1 loaf = $1',960,Y,112),two:tx(s,'1 loaf = $2',960,Y,112),half:tx(s,'$1 = half a loaf',960,Y,112),inf:tx(s,'Inflation',960,Y-60,190),exp:tx(s,'Bread has become expensive?',960,Y,96),cheap:tx(s,'Money has become cheap',960,Y,112),d10:lab(s,'10 dollars',420,Y+6,84,INK,'font-weight:560'),l10:lab(s,'10 loaves',1500,Y+6,84,INK,'font-weight:560'),d20:lab(s,'20 dollars',420,Y+6,84,INK,'font-weight:560'),l20:lab(s,'20 loaves',1500,Y+6,84,INK,'font-weight:560'),no:tx(s,'No inflation',960,Y-20,150)};q.w=w;
    const X=[-1.95,1.95].map(x=>toPx('bread',T.rise,[x,0,FZ]).x),L3=[['Twice the money',T.tm],['Half the bread',T.hb]].map(([a,t],i)=>[lab(s,a,X[i],Y-50,66,INK,'font-weight:560'),t]),PR=[0,1].map(i=>[lab(s,'$2 a loaf',X[i],Y+36,66),T.rise+i*.12]),P1=[0,1].map(i=>[lab(s,'$1 a loaf',X[i],Y+36,66),T.per+i*.12]);
    const pd=tx(s,'The pandemic',960,70,110),p1=lab(s,'More money',0,Y-40,66,INK,'font-weight:560'),p2=lab(s,'Less bread',0,Y-40,66,INK,'font-weight:560'),pj=tx(s,'Prices jumped',960,Y+46,100);p1.style.left=430-p1.w/2+'px';p2.style.left=1490-p2.w/2+'px';
    const fl=(k,t)=>floorPx('bread',t,...w[k].stop),at=(x,y,z,r=.34)=>[x,y+r,z,r],bob=t=>{const k=(t-T.print-.25)/.22;return k>0&&k<5?.3*Math.abs(Math.sin(Math.PI*k)):0};
    const land=toPx('bread',q.on,at(5.75,0,1.9),.34);go(T.a+.02,.64,land.x,land.y,land.r,170);const bd=chain(at(5.75,0,1.9),[[A('costs')-.2,.6,t=>fl('one',t),.9],[T.dusk,.01,t=>fl('one',t)],[T.print-.35,.55,t=>at(0,2.02+bob(t),3.7),2.2],[T.dawn-.15,.6,at(4.9,0,2.6),1],[T.up1-.1,.6,t=>fl('one',t),.9],[T.near-.1,.7,t=>floorPx('bread',t,1560,800,46),.5],[T.split+.15,.55,t=>fl('half',t),.8],[T.inf-.1,.5,t=>fl('inf',t),.7],[T.join,.6,t=>floorPx('bread',t,1610,760,46),.7],[T.cheap-.1,.6,t=>fl('cheap',t),.8],
      [T.again-.05,.9,at(5.3,0,2.6),1.2],[T.one-.1,.6,t=>fl('one',t),1],[T.each-.05,.55,t=>fl('no',t),.9],[T.ea-.1,.9,t=>floorPx('bread',t,1740,620,44),.9],...(PD?[[T.pan+.35,1.0,t=>floorPx('bread',t,...pd.stop),.9],[T.jump-.1,.5,t=>floorPx('bread',t,...pj.stop),.9]]:[])]);q.dot=t=>t<q.on?null:bd(t);
    for(let i=0;i<10;i++){ev(T.ppl+i*.06,'tick');ev(T.coin+.3+i*.06,'pop');ev(T.loaf+.3+i*.05,'pop');ev(T.buy+.45+i*.06,'tick');ev(T.print+.75+i*.1,'pop');ev(T.up1+.5+i*.08,'tick');ev(T.up2+.35+i*.06,'tick');ev(T.ten+.3+i*.07,'tick');ev(T.tl+.5+i*.06,'pop');ev(T.so+.5+i*.07,'tick')}
    ev(T.print+.15,'whoosh2');ev(T.dawn+.1,'whoosh2');ev(T.won+.1,'done');ev(T.two+.1,'done');ev(T.split+.35,'wrong');ev(T.inf+.35,'pop');ev(T.grow,'whoosh2');ev(T.cheap,'whoosh2');ev(T.oven+.2,'done');ev(T.one+.4,'done');ev(T.ea,'whoosh2');ev(T.tm+.35,'tick');ev(T.hb+.3,'wrong');if(PD){ev(T.more+.35,'tick');ev(T.more+.55,'tick');ev(T.both+.3,'wrong');ev(T.pan,'whoosh2');ev(T.jump+.3,'pop')}
    return t=>{if(qn)show(qn,t,S('ten')+.1,T.a-.02);const z=T.dusk+.15,S_=(k,a,b)=>show(w[k],t,a,b,{dy:26,oy:0});show(w.d10,t,t<T.again?T.coin+.3:T.again+1.1,t<T.again?T.buy-.1:T.tw-.15);show(w.l10,t,t<T.again?T.loaf+.3:T.again+1.1,t<T.again?T.buy-.1:T.tl-.05);
      S_('one',t<T.again?(t<T.dawn?A('costs')-.1:T.up1-.1):T.one-.05,t<T.again?(t<T.dawn?z:T.two-.3):T.each-.36);S_('two',T.two+.02,T.near);w.two.style.opacity*=t>=T.two?1:0;S_('half',T.split+.1,T.inf-.42);S_('inf',T.inf-.05,T.join);S_('exp',T.join+.3,T.real-.34);S_('cheap',T.real+.05,T.again-.1);S_('d20',T.tw,T.so+.9);S_('l20',T.tl+.1,T.so+.9);S_('no',T.each,T.ea-.1);P1.forEach(([e,a],i)=>show(e,t,a,(i?T.hb:T.tm)-.1,{oy:0}));show(pd,t,T.pan+.55,T.b-.75,{oy:0});show(p1,t,T.more+.1,T.b-.75,{oy:0});show(p2,t,T.both,T.b-.75,{oy:0});show(pj,t,T.jump,T.b-.75,{oy:0});
      const ze=Math.min(T.pan,T.b-.45);L3.forEach(([e,a])=>show(e,t,a,ze,{oy:0}));PR.forEach(([e,a],i)=>show(e,t,a,ze,{oy:0}))}});
};

/* ── promises run ahead, bread comes after ────────────────────────────────── */
// the two rows of the race: p(t) = how far the promises have come, b(t) = how far the bread has; D = the length of a loaf
const RACE=(T,p,b,I0,I1,D=1.75)=>{const when=(f,i)=>{for(let t=T.a-1;t<T.b+3;t+=1/120)if(f(t)>=i)return t;return 1e9},tp=[],tb=[];for(let i=I0;i<I1;i++){tp.push(when(p,i+.15));tb.push(when(b,i)+.12)}return{...T,s:D,I0,I1,p,bn:b,tp,tb,pile:[],help:[],made:[]}};
const lead_=(p,D)=>t=>{const x=p(t),f=x-Math.floor(x);return[x*D,.34+1.15*f*(1-f),0,.34]};
PART.race=()=>{
  const Q=(w,n)=>W('race',w,n),D=1.75,VEL=2.1;
  const T={a:S('race')-.05,in_:Q('isnt')-.1,go_:Q('race')-.45,pr:Q('promises')-.25,br:Q('bread')-.45,keep:Q('keeps'),b:S('war')+.05};
  const I0=-7,I1=60,soft=x=>x<0?0:x<1.2?x*x/2.4:x-.6,p=t=>7.6+VEL*soft(t-T.go_-.25),b=t=>p(t)-mix(p(t)-I0+1,3.2,P(t,T.br,2.0,io));
  const q=SH.race=RACE(T,p,b,I0,I1);let k=0;for(let r=0;r<5;r++)for(let c=0;c<5-r;c++)q.pile[k++]=[(c-(4-r)/2)*1.72,r*.66,r];
  const cx=t=>p(t)*D-4.3;
  q.cam=t=>{const m=P(t,T.go_-.1,1.5,io),c=mix(.0,cx(t),m),far=1.1*(1-cl((t-T.a)/(T.go_+1.4-T.a)));return[[c-mix(0,1.6,m),mix(3.3,4.6,m),mix(13.5+far,13.2,m)],[c,mix(1.1,.05,m),0],26]};
  // bread is everything we make: three of the loaves are a house, a haircut and a hospital bed
  q.made=[['house',1.5,'houses'],['barber',1.85,'haircuts'],['hospital',1.3,'hospital']].map(([n,h,w])=>[n,h,q.tb.findIndex(x=>x>Q(w)-.22)]);
  q.hand=T.b-.35;deep('race','ink');
  scene('race',T.a,T.b,s=>{
    const l1=tx(s,'Promises',0,0,92,WHITE),l2=tx(s,'Bread',0,0,92,WHITE),l3=tx(s,'Bread = everything we make',960,832,110,WHITE),e3=Q('everything')-.35,ld=lab(s,'the debt mountain',960,905,64,WHITE);l1.style.left=l2.style.left='0';l1.style.top=l2.style.top='0';
    q.dot=chain(t=>fromPx('race',t,960,160,44,.34),[[T.in_,.6,[0,5*.66+.42,0,.34],.5],[T.go_,1.25,lead_(p,D),1.2]]);
    ev(T.in_+.1,'pop');ev(T.go_+.1,'whoosh2');for(let i=8;i<46;i++){const t=q.tp[i-I0];if(t<T.b-.2)ev(t,'tick')}for(let i=I0;i<I1;i++){const t=q.tb[i-I0];if(t<T.b-.2&&i>p(t)-16)ev(t,'pop')}
    return t=>{const z=T.b-.4,y=840,d=toPx('race',t,[p(t)*D,0,0]),e=toPx('race',t,[Math.max(b(t)-1.5,p(t)-9)*D,0,0]);const aw=Q('as')-.15,off=1-Math.min(fade(t,e3-.3,9e9),1)*(1-fade(t,aw+.05,9e9));show(l3,t,e3,aw-.1);show(ld,t,T.in_+.5,T.go_-.05);ld.style.opacity*=.8;const o1=fade(t,T.pr,z)*off,o2=fade(t,T.br+.9,z)*off;put(l1,o1,Math.min(d.x-l1.w*.72,1900-l1.w),y);put(l2,o2,Math.max(110,Math.min(e.x-l2.w/2,d.x-l1.w*.72-l2.w-150)),y)}});
};
// … and the same race when the bread can't keep up: the gap between them is where the problem sits
PART.spot=()=>{
  const Q=(w,n)=>W('spot',w,n),D=1.75,VEL=2.1,T={a:S('spot')-.05,big:Q('big')-.35,ok:Q('trouble')-.15,out:Q('debt',2)-.35,b:Q('because')-.3},I0=-8,I1=60;
  const p=t=>12+VEL*(t-T.a),gap=t=>3.2+Math.max(0,t-T.a-.1)*.55+Math.max(0,t-T.out)**1.25*.34,b=t=>p(t)-gap(t),q=SH.spot=RACE(T,p,b,I0,I1);
  q.cam=t=>{const g=gap(t),c=(p(t)-g/2-.55)*D,z=(g+3.6)*D/2/.411;return[[c-1.1,z*.33,z],[c,.0,0],26]};
  q.hand=T.b-.35;deep('spot','ink');q.dot=lead_(p,D);q.gapX=t=>[toPx('spot',t,[(b(t)+.35)*D,0,0]),toPx('spot',t,[(p(t)-.25)*D,0,0])];
  scene('spot',T.a,T.b,s=>{
    const br=svg(s,`<path fill=none stroke="${RED}" stroke-width=9 stroke-linecap=round stroke-linejoin=round />`),pa=br.querySelector('path'),pr=lab(s,'the problem',0,0,72,WHITE,'font-weight:560'),l1=tx(s,'A big debt',500,110,96,WHITE),l2=tx(s,'A debt that outgrows the bread',1190,110,96,WHITE),ok=mid(s,'',tick(OK,80),80,80),no=mid(s,'',cross(RED,80),80,80);l1.style.left='136px';l2.style.left='136px';pr.style.left='0';pr.style.top='0';
    for(let i=I0;i<I1;i++){const t=q.tp[i-I0];if(t>T.a&&t<T.b-.2)ev(t,'tick');const u=q.tb[i-I0];if(u>T.a&&u<T.b-.2)ev(u,'pop')}ev(T.a+.55,'wrong');ev(T.ok+.1,'done');ev(T.b-.9,'wrong');
    return t=>{const z=T.b-.4,[A,B]=q.gapX(t),o=fade(t,T.a+.5,z),y=Math.max(A.y,B.y)+70,x0=Math.max(70,A.x),x1=B.x;pa.setAttribute('d',`M${x0} ${y-26}V${y}H${x1}V${y-26}`);br.style.opacity=o;put(pr,o,(x0+x1)/2-pr.w/2,y+30);show(l1,t,T.big,T.out-.15);show(l2,t,T.out+.1,z);pop(ok,t,T.ok,T.out-.15,{x:136+l1.w+70,y:160});pop(no,t,Q('faster')-.1,z,{x:136+l2.w+70,y:160})}});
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

/* ── the price of a promise: ten out, eleven back ─────────────────────────── */
PART.interest=()=>{
  const I=(w,n)=>W('interest',w,n),R=.42,T={a:S('interest')-.05,pop:I('borrows')-.35,out:I('ten')-.25,home:I('pays')-.05,red:I('eleven')-.1,near:I('extra')-.25,nm:I('called')-.15,...(has('picky')?{b:I('its')-.1}:{gap:[I('its')-.4,I('if')-.5],never:I('never')-.15,cover:I('cover')-.35,b:I('so')-.05})},OX=3.55,OZ=.95,DX=1.08;
  const at_=i=>[OX+(i%5-2)*DX,OZ+(Math.floor(i/5)-1)*DX],his=i=>[-6.5+(i%5)*DX,OZ+(Math.floor(i/5)-1)*DX+.2],FAR=[0,6.2,16.8,0,.75,0,26],END_=[OX,R,2.75,R];
  const cam=camera(FAR,[[T.a,T.near-T.a,[0,5.9,16.2,0,.75,0,26],0,lin],[T.near,1.1,[OX+.1,3.1,11.4,OX+.1,.15,1.0,26],0,quint],[T.near+1.1,3,[OX+.1,3.0,11.0,OX+.1,.15,1.0,26],0,lin],...(T.gap?[[T.gap[1]-.6,.01,FAR,0,lin],[T.gap[1],T.b-T.gap[1],[.5,5.7,15.9,.5,.75,0,26],0,lin]]:[])]);
  const q=SH.interest={...T,R,OX,OZ,DX,at:at_,his,cam,BH:3.5,BZ:-2.5};
  const roof=[OX,q.BH+R-.02,q.BZ,R],last=at_(7);q.lastIn=(T.cover??1e9)+1.05;
  const d1=chain(t=>fromPx('interest',t,960,150,44,R),[[T.a+.05,.8,[-4.2,R,2.9,R],1.1],[T.red,.95,END_,.9]]),d2=chain(roof,[[q.lastIn-.75,.75,[last[0],R,last[1],R],1.0]]);
  q.dot=t=>!T.gap||t<T.gap[0]+.5?d1(t):t<q.lastIn?d2(t):t<q.lastIn+.3?[last[0],mix(R,-R,P(t,q.lastIn,.3,x=>x*x)),last[1],R]:null;
  if(T.gap)q.hand=T.b-.3;deep('interest','teal');
  scene('interest3',T.a,T.b+.1,s=>{
    const a=tx(s,'$10 borrowed',0,900,84,WHITE),b=tx(s,'$11 paid back',0,900,84,WHITE),c=tx(s,'Interest',0,820,170,WHITE),d=tx(s,'never paid back',0,900,84,WHITE),e=tx(s,'paid by the bank itself',0,900,84,WHITE),X=w=>toPx('interest',T.near-.3,w).x;a.style.left=X([-4.2,0,1])-a.w/2+'px';b.style.left=X([OX,0,1])-b.w/2+'px';c.style.left=960-c.w/2+'px';const u=T.gap?toPx('interest',T.cover,[OX,0,1]).x:0;d.style.left=u-d.w/2+'px';e.style.left=u-e.w/2+'px';
    for(let i=0;i<10;i+=2){ev(T.pop+.15+i*.05,'pop');ev(T.home+.45+i*.05,'tick');if(T.gap)ev(T.cover+.5+i*.06,'tick')}ev(T.out+.1,'whoosh2');ev(T.home+.05,'whoosh2');ev(T.red+.9,'pop');ev(T.nm+.15,'done');if(T.gap){ev(T.never+.3,'wrong');ev(q.lastIn+.1,'pop')}
    return t=>{show(a,t,T.out+.1,T.near-.1);show(b,t,T.red+.35,T.near-.1);show(c,t,T.nm,T.gap?T.gap[0]-.1:T.b-.4);show(d,t,T.never??1e9,(T.cover??1e9)-.1);show(e,t,(T.cover??1e9)+.15,T.b-.4)}});
};
// … and when the baker never pays: the bank fills the ten holes out of its own pocket
PART.cover=()=>{
  const K=(w,n)=>W('picky',w,n),R=.42,T={a:K('because')-.45,never:K('never')-.15,cover:K('cover')-.35,b:K('so')-.05,late:1,out:1e9,pop:1e9,home:1e9},OX=3.55,OZ=.95,DX=1.08;
  const at_=i=>[OX+(i%5-2)*DX,OZ+(Math.floor(i/5)-1)*DX],his=i=>[-6.5+(i%5)*DX,OZ+(Math.floor(i/5)-1)*DX+.2];
  const cam=camera([0,6.2,16.8,0,.75,0,26],[[T.a,T.b-T.a,[.5,5.6,15.7,.5,.75,0,26],0,lin]]),q=SH.cover={...T,R,OX,OZ,DX,at:at_,his,cam,BH:3.5,BZ:-2.5},roof=[OX,q.BH+R-.02,q.BZ,R],last=at_(7);q.lastIn=T.cover+1.05;
  const d=chain(t=>fromPx('cover',t,960,150,44,R),[[T.a+.1,.8,roof,1.1],[q.lastIn-.75,.75,[last[0],R,last[1],R],1.0]]);
  q.dot=t=>t<q.lastIn?d(t):t<q.lastIn+.3?[last[0],mix(R,-R,P(t,q.lastIn,.3,x=>x*x)),last[1],R]:null;q.hand=T.b-.3;deep('cover','teal');
  scene('cover3',T.a,T.b+.1,s=>{
    const d=tx(s,'never paid back',0,900,84,WHITE),e=tx(s,'paid by the bank itself',0,900,84,WHITE),u=toPx('cover',T.cover,[OX,0,1]).x;d.style.left=u-d.w/2+'px';e.style.left=Math.min(1840-e.w,u-e.w/2)+'px';for(let i=0;i<10;i+=2)ev(T.cover+.5+i*.06,'tick');ev(T.never+.3,'wrong');ev(q.lastIn+.1,'pop');
    return t=>{show(d,t,T.never,T.cover-.1);show(e,t,T.cover+.15,T.b-.4)}});
};

/* ── where the extra dollar comes from ────────────────────────────────────── */
PART.extra=()=>{
  const X=(w,n)=>W('extra',w,n),T={a:S('extra')-.05,sell:(sc('extra').words.some(w=>w[0]=='selling')?X('selling'):X('in'))-.3,more:X('earns')-.3,wins:X('everybody')-.2,bad:X('earns',2)-.25,woe:X('trouble')-.3,b:next('extra')-.02},CS=1.9,CT=.15*CS,LX=-4.35,RX=4.25,Z0=.7;
  const cam=camera([0,4.5,17.9,0,1.65,0,26],[[T.a,T.b-T.a,[0,4.2,16.9,0,1.65,0,26],0,lin]]);
  // when each coin of the oven's stack arrives; after `bad` only seven of them are left
  const tc=[...Array(15)].map((_,i)=>i<5?T.sell+.45+i*.24:T.more+.1+(i-5)*.15),q=SH.extra={...T,CS,CT,LX,RX,Z0,tc,cam,top:10*CT+.84};
  q.dot=chain(t=>fromPx('extra',t,960,150,44,.42),[[T.a+.25,.85,[LX,10*CT+.42,Z0,.42],1.2],[next('extra')-.5,.5,t=>fromPx('extra',t,960,660,84,.42),.3]]);q.hand=next('extra')-.5;
  deep('extra','teal');
  scene('extra3',T.a,T.b,s=>{
    const a=tx(s,'The loan costs $11',0,930,76,WHITE),b=tx(s,'The oven earns $15',0,930,76,WHITE),c=tx(s,'The oven earns $7',0,930,76,WHITE),ln=svg(s,'<path fill=none stroke="#fff" stroke-width=5 stroke-dasharray="16 14" stroke-linecap=round />'),pa=ln.querySelector('path'),ok=mid(s,'',tick(OK,120),120,120),no=mid(s,'',cross(RED,120),120,120),x0=toPx('extra',T.more,[LX,0,Z0]).x,x1=toPx('extra',T.more,[RX,0,Z0]).x;a.style.left=x0-a.w/2+'px';b.style.left=Math.min(1840-b.w,x1-b.w/2)+'px';c.style.left=x1-c.w/2+'px';
    for(let i=0;i<10;i+=2)ev(T.a+.3+i*.05,'tick');tc.forEach((x,i)=>i%2||ev(x,'tick'));ev(T.wins+.1,'done');ev(T.bad+.1,'whoosh2');ev(T.woe+.1,'wrong');ev(T.a+1.1,'pop');go(next('extra')-.5,.48,960,660,84,120);
    return t=>{const z=next('extra')-.5,p=toPx('extra',t,[LX-1.2,q.top,Z0]),r=toPx('extra',t,[RX+1.5,q.top,Z0]),k=P(t,T.more-.2,.7,io);pa.setAttribute('d',`M${p.x} ${p.y}L${mix(p.x,r.x,k)} ${mix(p.y,r.y,k)}`);ln.style.opacity=.75*fade(t,T.more-.25,z);show(a,t,T.a+.9,z);show(b,t,T.more+.5,T.bad-.1);show(c,t,T.bad+.25,z);const m=toPx('extra',t,[RX-1.35,q.top+.1,Z0]);pop(ok,t,T.wins,T.bad-.05,{x:m.x,y:m.y-85});pop(no,t,T.woe,z,{x:m.x,y:m.y+110})}});
};

/* ── after the war: the bakery outgrew the debt ───────────────────────────── */
PART.war=()=>{
  const Q=(w,n)=>W('war',w,n),T={a:S('war')-.05,tank:Q('second')-.5,ball:Q('owed')-.5,bak:Q('everything')-.55,yrs:Q('thirty')-.3,more:Q('more',2)-.3,grow:Q('now')-.25,four:Q('four')-.3,hop:Q('grown')-.5,tag:Q('prices')-.25,light:Q('old')-.3,b:S('behind')+.05};
  // areas: the debt is a little more than the bakery in 1946, and a third of it in 1976
  const r=t=>.92*mix(1,1.45,P(t,T.more,1.3,io)),h=t=>1.62*mix(1,2.75,P(t,T.grow,1.4,io));
  const cam=camera([0,3.1,13.2,0,1.25,0,26],[[T.a,T.grow-T.a,[0,3.0,12.6,0,1.25,0,26],0,lin],[T.grow-.15,1.7,[.5,4.0,19.2,.5,1.55,0,26],0,quint],[T.grow+1.55,8,[.5,3.9,18.4,.5,1.55,0,26],0,lin]]);
  const q=SH.war={...T,r,h,cam,flat:1,BX:-2.7,KX:2.9};q.hand=T.b-.35;deep('war','ink');
  scene('war3',T.a,T.b,s=>{
    const yr=tx(s,'1946',0,70,150,WHITE),M=[...Array(12)].map((_,i)=>mid(s,'mid','JFMAMJJASOND'[i],92,92,'border-radius:20px;border:4px solid #ffffff55;color:#ffffff99;font-size:40px;font-weight:500')),O=[0,1].map(()=>mid(s,'mid','+',92,92,'border-radius:20px;border:4px dashed #ffffff99;color:#fff;font-size:52px;font-weight:500')),F_=[...Array(14)].map(()=>mid(s,'','',92,92,'border-radius:20px;background:linear-gradient(150deg,#7e8890,#4a525a)')),l=lab(s,'the debt, in months of work',0,838,50,WHITE),tg=tag(s,250,140,92),MX=i=>300+i*104+(i>11?16:0);l.style.left='254px';yr.style.left='136px';
    F_.forEach((e,i)=>e.style.zIndex=1);M.concat(O).forEach(e=>e.style.zIndex=2);const st=[136+yr.w+18,70+150-15,14];
    go(T.a+.3,.5,...st,90);go(T.four-.05,.6,MX(3)+74,988,18,120);go(Q('bakery')-.3,.55,...st,160);ev(T.tank+.1,'pop');ev(T.ball+.35,'wrong');ev(T.bak+.1,'pop');for(let i=0;i<12;i+=2)ev(T.bak+.5+i*.05,'tick');for(let i=0;i<10;i++)ev(T.yrs+.2+i*.11,'key');ev(T.more+.2,'whoosh2');ev(T.grow+.2,'whoosh2');ev(T.four+.3,'done');ev(T.hop+.1,'pop');ev(T.tag+.1,'pop');ev(T.tag+.9,'tick');ev(T.light+.1,'whoosh2');
    return t=>{const z=T.b-.4;show(yr,t,T.a+.35,z);const y=1946+Math.round(30*P(t,T.yrs+.1,1.3,lin));if(yr._y!==y){yr._y=y;yr.firstChild.textContent=y}show(l,t,T.bak+.55,z);l.style.opacity*=.8;
      M.forEach((e,i)=>put(e,fade(t,T.bak+.4+i*.03,z),MX(i),952));O.forEach((e,i)=>put(e,fade(t,T.bak+1.0+i*.08,T.grow),MX(12+i),952));
      F_.forEach((e,i)=>{const on=P(t,T.bak+.55+i*.05,.25),off=i>3?P(t,T.grow+.25+(13-i)*.09,.25):0;put(e,.95*on*(1-off)*(1-P(t,z,.3)),MX(i),952,mix(.6,1,on))});
      const c=toPx('war',t,[q.KX,h(t),-.4]);tg.set(t<T.tag+.85?'$1':'$3');pop(tg,t,T.tag,z,{x:c.x+250,y:c.y+40,r:3*Math.sin(t*2)})}});
};

/* ── ten loaves of tax, and the share that goes to old promises ───────────── */
PART.tax=()=>{
  const Q=(w,n)=>W('behind',w,n),T={a:S('behind')-.05,ask:Q('debt')-.3,ten:Q('ten')-.35,vil:Q('village')-.25,k:[Q('goes')-.35,Q('two')-.45,Q('three')-.3],less:Q('less')-.2,sch:Q('school')-.2,doc:Q('doctor')-.2,more:Q('even')-.35,pay:Q('pay')-.3,self:Q('debt',2)-.2,b:S('spot')+.0};
  const steps=[T.k[0]+.2,T.k[1]+.2,T.k[2]+.2,T.more+.5,T.pay+.5],r=t=>.85+.18*P(t,T.ask,1.2,io)+steps.reduce((a,x)=>a+.17*P(t,x,.5,back),0)+1.55*P(t,T.self,2.2,x=>x*x*(3-2*x));
  const cam=camera([0,5.4,18.6,0,1.2,0,26],[[T.a,T.self-T.a,[0,5.1,17.4,0,1.2,0,26],0,lin],[T.self,2.6,[-.72,5.3,20.2,-.72,1.55,0,26],0,io]]);
  const S0=.84,lx=i=>-1.35+(i%5)*1.58,lz=i=>i<5?2.9:1.15,ORDER=[0,5,1],q=SH.tax={...T,r,cam,flat:1,S0,lx,lz,ORDER,BX:-4.9,steps};q.hand=T.b-.3;deep('tax','ink');
  scene('tax3',T.a,T.b,s=>{
    const w=quest(s,'What if the debt grows faster?',960,80,110,WHITE),y=tx(s,'Year 3',960,80,120,WHITE),g=tx(s,'The debt grows all by itself',960,905,110,WHITE),u=x=>toPx('tax',T.less,x),a=lab(s,'for old promises',u([-4.9,0,0]).x,950,62,WHITE),b=lab(s,'for the school and the doctor',u([2.3,0,3]).x,950,62,WHITE),c=lab(s,'the debt',0,0,50,WHITE),x=lab(s,'ten loaves in tax',u([2.3,0,3]).x,950,62,WHITE);c.style.left='0';c.style.top='0';
    go(T.a+.2,.5,...w.pt,90);go(T.k[0]-.05,.5,...y.stop,90);go(T.self-.1,.55,...g.stop,110);go(T.b-.55,.52,1528,472,52,60);for(let i=0;i<10;i+=2)ev(T.ten+.3+i*.05,'pop');T.k.forEach(a=>{ev(a+.55,'pop');ev(a+.1,'whoosh2')});ev(T.sch+.1,'wrong');ev(T.doc+.1,'wrong');ev(T.more+.45,'pop');ev(T.pay+.45,'pop');ev(T.self+.2,'whoosh');
    return t=>{const z=T.b-.35,k=T.k.findLastIndex(a=>t>=a-.05);show(w,t,T.a+.15,T.vil);show(x,t,T.ten+.1,T.k[0]-.1);if(k>=0&&y._k!==k){y._k=k;y.firstChild.textContent='Year '+(k+1)}show(y,t,T.k[0]-.05,T.self-.1);show(g,t,T.self+.3,z);show(a,t,T.k[0]+.3,T.self-.1);show(b,t,T.k[0]+.3,T.self-.1);
      const p=toPx('tax',t,[q.BX,2*r(t),-1.2]);put(c,fade(t,T.ask+.2,T.self-.3)*.85,p.x-c.w/2,p.y-72)}});
};

/* ── since the year 2000: three times the bread, seven times the promises ─── */
PART.fact=()=>{
  const Q=(w,n)=>W('fact',w,n),T={a:S('fact')-.05,one:Q('america')-.35,mk:Q('makes')-.3,three:Q('three')-.55,ow:Q('owes')-.35,seven:Q('seven')-.95,b:Q('and')-.25},X0=-5.5,DX=1.84;
  const cam=camera([0,21.4,34.4,0,.25,.5,13.4],[[T.a,T.b-T.a,[0,20.6,33.1,0,.25,.5,13.4],0,lin]]),q=SH.fact={...T,X0,DX,Z:[-2.1,2.9],cam,flat:1};q.hand=T.b-.3;deep('fact','ink');
  scene('fact3',T.a,T.b,s=>{
    const h=quest(s,'Which one is winning?',960,70,110,WHITE),y=tx(s,'America since the year 2000',960,70,96,WHITE),u=(z,y_)=>toPx('fact',T.three,[X0-.85,y_,z]),A=u(q.Z[0],1.5),B=u(q.Z[1],1.45),a=lab(s,'What it makes in a year',0,A.y-40,56,WHITE),b=lab(s,'What its government owes',0,B.y-40,56,WHITE),p=i=>toPx('fact',T.seven+1.5,[X0+i*DX,.3,q.Z[i==2.95?0:1]]),c=tx(s,'3×',0,0,150,WHITE),d=tx(s,'7×',0,0,150,WHITE);a.style.left=b.style.left=A.x+'px';b.style.left=B.x+'px';
    const pc=toPx('fact',T.three+1,[X0+2*DX+1.9,.3,q.Z[0]]),pd={x:1668,y:B.y-20};const put_=(e,x,y)=>{e.style.left=x-e.w/2+'px';e.style.top=y-75+'px';e.stop=[x+e.w/2+18,y+75-22,13]};put_(c,pc.x,pc.y);put_(d,pd.x,pd.y);
    go(T.a+.2,.5,...h.pt,90);go(T.one-.1,.5,...y.stop,70);go(T.three+.2,.55,...c.stop,150);go(T.seven+.9,.6,...d.stop,110);ev(T.one+.45,'pop');ev(T.three+.35,'pop');ev(T.three+.65,'pop');for(let i=1;i<7;i++)ev(T.seven+.1+i*.19,'tick');ev(T.three+.7,'done');ev(T.seven+1.45,'wrong');
    return t=>{const z=T.b-.35;show(h,t,T.a+.15,T.one-.15);show(y,t,T.one,z);show(a,t,T.mk,z);show(b,t,T.ow-.3,z);show(c,t,T.three+.35,z);show(d,t,T.seven+1.05,z)}});
};

/* ── a hundred shares between ten people ──────────────────────────────────── */
PART.shares=()=>{
  const Q=(w,n)=>W('rich',w,n),T={a:Q('if')-.35,ppl:Q('american')-.2,hun:Q('hundred',2)-.45,top:Q('richest')-.15,mid:Q('eightyeight')+.75,poor:Q('poorer')-.25,one:Q('one')-.5,b:S('trap')+.02},px=i=>-5.9+i*1.14,TH=.052;
  const cam=camera([-.1,8.6,17.6,.4,.5,-.3,26],[[T.a,T.top-T.a,[-.1,8.2,16.8,.4,.5,-.3,26],0,lin],[T.top,1.5,[.6,5.0,18.6,.6,1.75,-1.2,26],0,quint],[T.top+1.5,T.b-T.top-1.5,[.6,4.8,17.9,.6,1.75,-1.2,26],0,lin]],.12,sc('ten').words.some(w=>w[0]=='lets')?0:13175/30);
  const q=SH.shares={...T,px,TH,PZ:-3,SX:6.35,SZ:-1.5,MID:[5,6,7,8],NM:[2,2,3,4],cam,flat:1};q.hand=T.b-.3;deep('shares','ink');
  scene('shares3',T.a,T.b,s=>{
    const h=tx(s,'100 shares',0,90,110,WHITE),a=tx(s,'88',0,0,170,WHITE),b=tx(s,'not even one',0,0,76,WHITE),la=lab(s,'the richest tenth',0,960,54,WHITE),lb=lab(s,'the poorer half',0,960,54,WHITE),e=T.poor+1,A=toPx('shares',e,[q.SX,88*TH,q.SZ]),L=toPx('shares',e,[(px(0)+px(4))/2,0,-1.2]),M=toPx('shares',e,[6,0,-1.2]),lb0=T.b-.35;h.style.left='136px';h.stop=[136+h.w+14,190,10];a.style.left=A.x-210-a.w+'px';a.style.top=A.y+20+'px';a.stop=[A.x-210+20,A.y+20+155,15];la.style.left=Math.min(1880-la.w,M.x-la.w/2)+'px';lb.style.left=L.x-lb.w/2+'px';la.style.top=lb.style.top=L.y+64+'px';b.style.left=L.x-b.w/2+'px';b.style.top=toPx('shares',e,[0,2.2,-3]).y-130+'px';{const y=parseFloat(b.style.top);b.stop=[L.x+b.w/2+12,y+68,8]}
    go(T.a+.3,.5,...h.stop,90);go(T.top+.9,.6,...a.stop,140);go(T.one-.1,.6,...b.stop,160);for(let i=0;i<10;i++){ev(T.hun+.1+i*.05,'tick');ev(T.top+.5+i*.09,'tick')}ev(T.top+1.5,'pop');ev(T.mid+.5,'tick');ev(T.one+.4,'wrong');
    return t=>{show(h,t,T.hun-.1,T.top+.4);show(a,t,T.top+1.0,lb0);show(la,t,T.top+.9,lb0);show(lb,t,T.poor+.1,lb0);show(b,t,T.one,lb0)}});
};

/* ── ten tickets, eight loaves ────────────────────────────────────────────── */
PART.tickets=()=>{
  const Q=(w,n)=>W('eight',w,n),T={a:Q('say')-.4,tk:Q('ten')-.4,lo:Q('eight')-.45,som:Q('somebody',2)-.3,qu:Q('only',2)-.3,who:Q('who',2)-.35,b:S('who')+.02},px=i=>(i-4.5)*1.3;
  // the two that go without move along the row: loaves hop into the empty places
  const MV=[[3,2],[6,7],[4,3],[8,6],[1,4],[9,8],[0,1],[5,9]],d=(T.b-.75-T.qu)/MV.length,pos=[0,1,3,4,5,6,8,9].map(i=>[[0,i]]);MV.forEach(([a,b],k)=>{const j=pos.findIndex(p=>p.at(-1)[1]==a);pos[j].push([T.qu+k*d,b])});
  const empty=k=>{const e=new Set([2,7]);MV.slice(0,k).forEach(([a,b])=>{e.delete(b);e.add(a)});return[...e]};
  const cam=camera([0,6.0,16.4,0,.75,-1.9,26],[[T.a,T.b-T.a,[0,5.6,15.0,0,.75,-1.9,26],0,lin]]),q=SH.tickets={...T,px,pos,MV,d,empty,PZ:-3.7,LZ:-1.3,cam};
  const over=i=>[px(i),2.62,-3.7,.34];q.dot=chain(t=>fromPx('tickets',t,960,150,40,.34),[[T.som-.1,.7,over(2),.6],...MV.map(([a],k)=>[T.qu+k*d+.04,d*.86,over(a),.5])]);
  q.hand=T.b-.35;deep('tickets','ink');
  scene('tickets3',T.a,T.b,s=>{
    const a=tx(s,'10 tickets',480,70,110,WHITE),b=tx(s,'8 loaves',1440,70,110,WHITE),w=quest(s,'Who gets less?',960,860,140,WHITE);for(let i=0;i<10;i+=2)ev(T.tk+.25+i*.05,'tick');for(let i=0;i<8;i++)ev(T.lo+.3+i*.06,'pop');ev(T.som+.5,'wrong');MV.forEach((_,k)=>ev(T.qu+k*d+d*.8,'tick'));
    return t=>{const z=T.b-.4;show(a,t,T.tk,T.qu);show(b,t,T.lo,T.qu);show(w,t,T.who-.5,z)}});
};
