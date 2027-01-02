// The scenes with depth. Each one sets up its things once and returns place(t), which puts everything where it is at second t.
import {THREE,Studio,mat,loafGeo,coinGeo,face} from './studio.js';
const mesh=(S,g,m,p)=>{const o=new THREE.Mesh(g,m);(p||S.scene).add(o);return o};
const ball=(S,r,m)=>mesh(S,new THREE.SphereGeometry(r,48,32),m);
const look=(S,n)=>t=>{const[p,a,f]=SH[n].cam(t);S.cam.position.set(...p);S.aim.set(...a);S.cam.fov=f};
const show3=(o,s,r)=>{o.visible=!!s;if(s){o.position.set(s[0],s[1],s[2]);if(r)o.scale.setScalar(s[3]/r)}};
const TL=new THREE.TextureLoader(),tex=async n=>{const t=await TL.loadAsync(`/art/${n}.png`);t.colorSpace=THREE.NoColorSpace;t.anisotropy=8;return t};
// a paper cut-out that folds up from the ground, like in a pop-up book; h = its height in the room
const card=async(S,n,h)=>{const t=await tex(n),w=h*t.image.width/t.image.height,g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const o=mesh(S,g,mat('card',{map:t}));o.h=h;o.w=w;
  o.stand=(t,a,b=1e9,d=.42)=>{const k=P(t,a,d,back)*(1-P(t,b,.3,x=>x*x));o.visible=t>a&&t<b+.3;o.rotation.x=-(1-k)*1.55;return o};return o};
// $1, lying down, with its face up
const coins=S=>{const g=coinGeo(),m=mat('solid',{color:'#fbfaf7',spec:.1}),f=new THREE.CircleGeometry(.309,64),fm=mat('solid',{map:face(),spec:.04}),back=mat('solid',{color:'#f3f0ea'});return()=>{const o=new THREE.Group();mesh(S,g,m,o);const a=mesh(S,f,fm,o);a.rotation.x=-Math.PI/2;a.position.y=.0642;const b=mesh(S,f,back,o);b.rotation.x=Math.PI/2;b.position.y=-.0752;S.scene.add(o);return o}};
// a thing that goes from place to place: [when, how long, where (a function of time), how high]; the first one drops in from above
const route=(o,L)=>t=>{let s=null,r=0,k;for(const[a,d,to,h=1,n=1]of L){if(t<a)break;const g=to(t);if(!s){const y=drop(t,a,h,d);s=[g[0],g[1]+y,g[2]];r=0}else{const p=cl((t-a)/d);k=p<.5?2*p*p:1-2*(1-p)*(1-p);s=mix3(s,g,k);s[1]+=h*4*p*(1-p);r=p<1?n*2*Math.PI*p:0}}o.visible=!!s;if(s){o.position.set(...s);o.rotation.set(r,0,0);o.scale.setScalar(1)}return s};
// the outline of a loaf that is promised but not baked
const outline=S=>{const c=document.createElement('canvas');c.width=1120;c.height=480;const x=c.getContext('2d');x.translate(560,420);x.scale(560,560);x.beginPath();for(let k=0;k<=60;k++){const a=Math.PI*(1-k/60),u=Math.cos(a),v=Math.sin(a);x.lineTo(Math.sign(u)*Math.abs(u)**.84*.84,-(v**.9*.5+.08))}x.quadraticCurveTo(.85,.005,.66,.005);x.lineTo(-.66,.005);x.quadraticCurveTo(-.85,.005,-.84,-.08);x.closePath();x.lineWidth=.034;x.lineCap='round';x.setLineDash([.085,.078]);x.strokeStyle='#fff';x.stroke();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.anisotropy=8;
  const g=new THREE.PlaneGeometry(2,2*480/1120);g.translate(0,2*480/1120/2-.107,0);return()=>mesh(S,g,mat('line',{map:t,color:'#ffffff'}))};
const tint=(o,k)=>o.material.uniforms.col.value.setScalar(k);           // how bright a cut-out is
const aside=R=>c=>Math.sqrt(Math.max(0,R*R-Math.min(0,c)**2));           // the hole a ball needs when its middle is at height c
const grey=()=>mat('solid',{color:'#77828c',spec:.3});
// promises run ahead and bread comes after: used twice, once where the bread keeps up and once where it doesn't
const racer=name=>({kind:'ink',async make(S){
    const q=SH[name],cam=look(S,name),red=ball(S,.34,mat('dot')),{I0,I1,s:D,tp,tb,pile}=q,n=I1-I0,ol=outline(S);
    const O=[...Array(n)].map(ol),lg=loafGeo(),lm=BREAD.map(l=>mat('solid',{loaf:l})),L=[...Array(n)].map((_,i)=>mesh(S,lg,lm[(i*7+(i>>2))%3]));
    const MK=await Promise.all(q.made.map(h=>card(S,h[0],h[1]))),mk=q.made.map(h=>h[2]);
    return t=>{cam(t);const[,a]=q.cam(t);S.ctr.set(a[0],0,0);S.reach=name=='spot'?15:11;S.ap=.09;show3(red,(t>q.cut?null:q.dot(t)),.34);
      for(let k=0;k<n;k++){const i=k+I0,X=i*D,near=Math.abs(X-a[0])<(name=='spot'?20:15),o=O[k],l=L[k],m=pile[k],y=drop(t,tb[k]-.3,name=='spot'?1.5:2.6,.3);
        l.visible=near&&y>=0;if(y>=0){l.position.set(X,y,0);l.rotation.y=.1*Math.sin(i*7.3);const sq=cl(1-Math.abs(t-tb[k]-.02)/.09)*.1;l.scale.set(1+sq,1-sq,1+sq);const j=mk.indexOf(k);if(j>=0){l.visible=false;const c=MK[j];c.visible=near;c.position.set(X,y+.005,.05);c.scale.set(1+sq,1-sq,1)}}else if(mk.includes(k))MK[mk.indexOf(k)].visible=false;
        const u=o.material.uniforms.op;if(m){const g=P(t,q.go_+k*.012,.75,io),b=q.in_+m[2]*.11+(k%5)*.02,e=P(t,b,.35,back);o.visible=t>b&&near&&t<tb[k]+.1;o.position.set(mix(m[0],X,g),mix(m[1],0,g)+1.1*Math.sin(Math.PI*g)*(1-m[2]/8),.0);o.scale.setScalar(mix(.5,1,e));u.value=cl((t-b)/.15)*(1-P(t,tb[k]-.06,.14))}
        else{const e=P(t,tp[k],.3,back);o.visible=t>tp[k]&&near&&t<tb[k]+.1;o.position.set(X,0,0);o.scale.setScalar(mix(.6,1,e));u.value=cl((t-tp[k])/.1)*(1-P(t,tb[k]-.06,.14))}}}}});
const BREAD=[['#c07a38','#d99a55','#a25c27','#f7e6c4'],['#cb8a45','#e0a865','#ac672e','#fbeed2'],['#b56d30','#cd8b48','#95521f','#f3ddb4']];
// the bank lends ten dollars (interest), and the same place when they never come back (cover)
const lend=name=>({kind:'teal',async make(S){
    const q=SH[name],{R,OX,OZ,DX}=q,cam=look(S,name),red=ball(S,R,mat('dot')),wm=mat('solid',{color:'#f6f3ee',spec:.1}),H=S.holes(5,2,DX,DX,OX,OZ),bowl=new THREE.SphereGeometry(1,40,20,0,Math.PI*2,Math.PI/2,Math.PI/2),bm=mat('hollow',{color:'#0b2224'}),cut=aside(R);
    const B=[...Array(10)].map(()=>ball(S,R,wm)),D=B.map((_,i)=>{const o=mesh(S,bowl,bm);o.position.set(q.at(i)[0],-.001,q.at(i)[1]);return o}),hole=(i,r)=>{H.set(i,r);D[i].visible=r>.004;D[i].scale.setScalar(Math.max(r,.004))};
    const bank=await card(S,'bank',q.BH),baker=await card(S,'baker',2.5),oven=await card(S,'oven',2.5),roll=x=>x<.5?2*x*x:1-2*(1-x)*(1-x);
    return t=>{cam(t);S.ctr.set(0,0,0);S.reach=9.5;S.ap=.06;show3(red,q.off(t)?null:q.dot(t),R);const late=q.late||q.gap&&t>q.gap[0]+.5;
      bank.position.set(OX,.005,q.BZ);bank.stand(t,late?-9:q.a+.1);baker.position.set(-3.1,.005+hop(t,q.out+.75,.4,1,.18),-1.9);baker.stand(t,late?-9:q.a+.22);oven.position.set(-5.6,.005,-2.3);oven.stand(t,late?-9:q.out+.95);tint(baker,late?1-.5*P(t,q.never,.5):1);tint(oven,late?1-.5*P(t,q.never,.5):1);
      B.forEach((o,i)=>{const[x,z]=q.at(i),[hx,hz]=q.his(i),d=(i%5)*.045+(i>4?.03:0);
        if(late){const a=q.cover+.1+i*.075,p=cl((t-a)/.55);if(t<a||i==7){hole(i,i==7?(t<q.lastIn?R:cut(mix(R,-R,P(t,q.lastIn,.3,x=>x*x)))):R);o.visible=false;return}const[c]=arc3(t,a,.55,[OX,.9,q.BZ+.3],[x,R,z],1.5),f=P(t,a+.55,.28,x=>x*x);if(f>0)c[1]=mix(R,-R,f);o.visible=f<1;o.position.set(...c);hole(i,f>=1?0:f>0?cut(c[1]):R);return}
        const a=q.pop+d,u=P(t,a,.55,back),g=P(t,q.out+d,.85,roll),b=P(t,q.home+d,.85,roll),f=P(t,q.home+d+.82,.3,x=>x*x),c=f>0?mix(R,-R,f):mix(-R,R,u),k=g-b;
        o.visible=t>a&&f<1;o.position.set(mix(x,hx,k),c,mix(z,hz,k));hole(i,t<a||f>=1?0:cut(c))})}}});
export const SHOTS={
  debt:{kind:'teal',async make(S){
    const q=SH.debt,{R,NX,NZ,DX,DZ,C0,CASH,ME}=q,cam=look(S,'debt'),red=ball(S,R,mat('dot')),wm=mat('solid',{color:'#f6f3ee',spec:.1}),H=S.holes(NX,NZ,DX,DZ),bowl=new THREE.SphereGeometry(1,40,20,0,Math.PI*2,Math.PI/2,Math.PI/2),bm=mat('hollow',{color:'#0b2224'});
    const N=NX*NZ,B=[...Array(N)].map((_,i)=>i==ME?null:ball(S,R,wm)),D=[...Array(N)].map(()=>{const o=mesh(S,bowl,bm);o.position.y=-.001;return o}),A=[...Array(N)].map((_,i)=>q.at(i));
    const hole=(i,r,x=0)=>{H.set(i,r,x,0);const o=D[i];o.visible=r>.004;o.position.x=A[i][0]+x;o.position.z=A[i][1];o.scale.setScalar(Math.max(r,.004))};
    const cut=c=>Math.sqrt(Math.max(0,R*R-Math.min(0,c)**2));
    const rnd_=A.map((_,i)=>rnd(i+3)),S0=.62,V=await Promise.all(q.town.map(v=>card(S,v[0],v[1])));
    return t=>{cam(t);V.forEach((o,i)=>{const[,,x,z]=q.town[i];o.stand(t,q.wide+.55+i*.07);o.position.set(x,.005+hop(t,q.stay+i*.05,.42,1,.42),z)});S.ctr.set(0,0,0);S.reach=t<q.wide?7:17;S.ap=t<q.wide?.05:.08;
      if(t<q.wide){for(let i=0;i<N;i++){if(B[i])B[i].visible=false;hole(i,0)}show3(red,q.off(t)?null:q.one(t),R);
        if(t>q.rise&&t<q.gone){const c=q.one(t)[1];hole(C0,(t<q.roll?cut(c):t<q.fall?R:cut(c))*(q.gaps||[]).reduce((m,g)=>t>=g[1]-.01?m*P(t,g[1],.4):m,1))}
        const k=cl((t-q.gone+.05)/.8),k2=cl((t-q.rise)/.9);S.ring(0,0,k>0&&k<1?.4+2.6*out(k):.3+2.2*out(k2),k>0&&k<1?.5*(1-k)**2:k2>0&&k2<1?.35*(1-k2)**2:0);return}
      S.ring(0,0,0,0);show3(red,(t>q.cut?null:q.dot(t)),R);
      for(let i=0;i<N;i++){const[x,z]=A[i],cash=CASH.includes(i);if(i==ME){hole(i,0);continue}
        if(cash){const y=drop(t,q.pop+.5+rnd_[i]*.5,7,.5);show3(B[i],y<0?null:[x,y+R,z,R],R);hole(i,0);continue}
        // up through the ground, a step to the side … and back into the hole, which closes over it
        const a=q.pop+.12*Math.hypot(x/DX,z/DZ)+rnd_[i]*.18,s=P(t,a+.34,.5,io),b=q.pay+rnd_[i]*1.35+.25*(x/DX+4)/8,r=P(t,b,.34,x=>x*x),f=P(t,b+.3,.3,x=>x*x);
        const c=f>0?mix(R,-R,f):q.up(t,a,.55),X=mix(mix(0,-S0,s),S0,r),hx=mix(0,S0,s);
        if(t<a||f>=1){B[i].visible=false;hole(i,0);continue}
        show3(B[i],[x+X,c,z,R],R);hole(i,cut(c),hx)}}}},
  bread:{kind:'sun',async make(S){
    const q=SH.bread,cam=look(S,'bread'),red=ball(S,.34,mat('dot')),{PZ,CZ,lx,lz,lz2,LT,NB}=q;
    const TEN=['you','shoemaker','granny','builder','teacher','farmer','minister','kid','banker','woman'],M=await Promise.all(TEN.map(n=>card(S,n,PH[n]/345*1.72))),baker=await card(S,'baker',2.35),oven=await card(S,'oven',2.9),press=await card(S,'press',2.05);
    const lg=loafGeo(),hl=loafGeo({side:-1}),hr=loafGeo({side:1}),lm=BREAD.map(l=>mat('solid',{loaf:l})),L=[...Array(20)].map((_,i)=>{const o=mesh(S,lg,lm[(i*7+(i>>2))%3]);o.ry=.1*Math.sin(i*7.3);return o});
    const pal=i=>BREAD[(i*7+(i>>2))%3],CT=.42,half=(i,s,c=0)=>mesh(S,c?loafGeo({side:s,cut:c}):s<0?hl:hr,mat('solid',{loaf:pal(i),half:s,cut:c}));const Hn=[half(NB,-1),half(NB,1)];
    const mk=coins(S),A=[...Array(10)].map(mk),B=[...Array(10)].map(mk),K=q.K3=[0,1,2];
    // the three loaves at the end, far in front, where nothing else is
    const F3=q.F3,FZ=q.FZ,gov=await card(S,'gov',2.45),fac=await card(S,'factory',2.75),XP=q.PX_,L3=K.map(i=>mesh(S,lg,lm[i])),H3=[half(15,-1),half(15,1),half(17,-1,CT),half(17,1,CT)],C3_=K.map(mk),D3=[mk(),mk(),mk()];
    const top=(i,lv,X=lx,Z=lz)=>()=>[X(i),LT+.075+lv*.15,Z(i)];
    // in the close-up: the loaf that is cut in two, and the two coins that lie on it
    const ap=t=>P(t,q.split+.2,.6,io)*(1-P(t,q.join,.45,io)),side=t=>P(t,q.join+.15,.6,io)*(1-P(t,q.again,.8,io));
    const ra=A.map((o,i)=>{const near=i==NB;return route(o,[[q.coin+i*.06,.38,t=>q.home(i,t,0),4],[q.buy+i*.06,.5,top(i,0),1.25],[q.dusk+.1+i*.03,.5,t=>q.home(i,t,0),1.25],[q.up1+i*.08,.5,top(i,0),1.1],...(near?[[q.split,.45,t=>[-.95,LT+.045,lz(i)],.55,0]]:[]),[q.again+.75+i*.03,.6,t=>q.home(i,t,0),1.6],[q.so+i*.06,.55,top(i,0),1.5]])});
    const rb=B.map((o,i)=>{const near=i==NB;return route(o,[[q.print+.3+i*.1,.01,()=>[.55,1.25,3.62],0],[q.print+.31+i*.1,.62,t=>q.home(i,t,1),2.6,2],[q.up2-.15+i*.07,.5,top(i,1),1.1],...(near?[[q.split+.06,.45,()=>[.95,LT+.045,lz(i)],.55,0]]:[])])});
    const rc=B.map((o,i)=>route(o,[[q.ten+i*.07,.4,()=>[5.25,.075+i*.15,.75],5],[q.oven+.05+(9-i)*.045,.6,t=>q.home(i,t,1),1.7],[q.so+.25+i*.06,.55,top(i,0,lx,lz2),1.8]]));
    return t=>{cam(t);const n=q.night(t),far=P(t,q.ten+.5,1.5,io)*(1-P(t,q.ea,1.2,io)),end=P(t,q.ea,1.3,io);S.night=n;S.ctr.set(far*1.2+XP*P(t,q.pan,1.5,quint),0,mix(mix(0,2.2,far),q.FZ,end));gov.position.set(XP-3.05,.005+hop(t,q.more-.1,.4,1,.14),FZ-2.3);gov.stand(t,q.pan+.35);fac.position.set(XP+3.05,.005,FZ-2.3);fac.stand(t,q.pan+.5);tint(fac,1-.6*P(t,q.both,.6));S.reach=mix(9,13.5,far);S.ap=mix(.07,.16,P(t,q.near,1.2,io)*(1-P(t,q.again,1,io))+end);show3(red,(t>q.cut?null:q.dot(t)),.34);
      const close=t>q.near&&t<q.again,away=P(t,q.near+.3,.5,x=>x*x),again=q.again+.3;
      M.forEach((o,i)=>{const m=q.man(i,t);o.position.set(m[0],m[1]+.005,m[2]);t<q.again?o.stand(t,q.ppl+i*.06,q.near+.15+i*.02):o.stand(t,again+i*.035)});
      baker.position.set(...q.BAKER);baker.position.y=.005+hop(t,q.up1-.2,.4,1,.2)+hop(t,q.oven+.5,.45,1,.3);t<q.again?baker.stand(t,q.bk,q.near+.2):baker.stand(t,q.ten-.75);oven.position.set(...q.OVEN);oven.stand(t,q.oven+.15,1e9,.55);
      press.position.set(...q.PRESS);press.stand(t,q.print-.55,q.dawn-.15);press.scale.setScalar(1);if(t>q.print+.2&&t<q.print+1.35)press.scale.y=1-.05*Math.abs(Math.sin((t-q.print-.25)/.1*Math.PI/2));
      L.forEach((o,i)=>{const nb=i==NB,a=i<10?(t<q.again?q.loaf+(i%5)*.07+(i>4?.16:0):q.again+(nb?-9:.5+i*.03)):0;let x,y,z,s=1;
        if(i<10){x=lx(i);z=lz(i);y=drop(t,a,4,.36);if(nb&&t>q.again)y=0;y+=y>=0?hop(t,q.only+.1+i*.06,.34,1,.24):0;if(close&&!nb)s=1-away}
        else{const j=i-10,a=q.tl-.25+j*.07,p=cl((t-a)/.62),c=arc3(t,a,.62,[8.5,.55,-.9],[lx(j),0,lz2(j)],2.1);if(t>a){[x,y,z]=c[0];s=mix(.35,1,Math.min(1,p*1.6));o.rotation.z=(1-p)*.8}else y=-1}
        if(nb){const cut=t>=q.split+.16&&t<q.join+.45;x-=1.05*side(t);s*=1+.5*P(t,q.grow,.75,io)*(1-P(t,q.real,.5,io));if(cut)y=-1}
        o.visible=y>=0&&s>.01;if(o.visible){o.position.set(x,y,z);o.rotation.y=o.ry;const sq=i<10?cl(1-Math.abs(t-a-.41)/.09)*.1:0;o.scale.set(s*(1+sq),s*(1-sq),s*(1+sq))}});
      Hn.forEach((o,i)=>{o.visible=t>=q.split+.16&&t<q.join+.45;o.position.set((i?1:-1)*.56*ap(t)-1.05*side(t),0,lz(NB));o.rotation.y=L[NB].ry});
      ra.forEach((f,i)=>{const s=f(t),o=A[i];if(close&&i!=NB&&s){o.scale.setScalar(Math.max(.001,1-away));if(away>=1)o.visible=false}
        // the one that is left stands up and turns its face to us, and then it shrinks
        if(i==NB&&t>q.join&&t<q.again+1.4){const k=P(t,q.join,.6,io)*(1-P(t,q.again+.1,.7,io)),c=P(t,q.cheap,.95,io)*(1-P(t,q.again+.1,.7,io)),r=mix(1,1.95,k)*(1-.62*c*k);o.scale.setScalar(r);o.position.set(mix(o.position.x,1.35,k),mix(o.position.y,.34*r,k)+.5*Math.sin(Math.PI*cl((t-q.join)/.6)),mix(o.position.z,lz(NB)+.15,k));if(k>.001)o.rotation.set(mix(0,Math.PI/2-.18,k),0,0)}});
      if(t<q.again)rb.forEach((f,i)=>{const s=f(t),o=B[i];if(close&&s){const k=i==NB?P(t,q.join-.05,.3,x=>x*x):away;o.scale.setScalar(Math.max(.001,1-k));if(k>=1)o.visible=false}});else rc.forEach(f=>f(t));
      // three loaves with their money
      const late=t>q.ea-.2;if(late){const gone=P(t,q.ea+.55,.6,io);[...M,...L,...A,...B,baker,oven].forEach(o=>{if(gone>=1||t>q.pan)o.visible=false;else if(gone>0)o.scale.multiplyScalar(1-gone)})}
      L3.forEach((o,i)=>{const a=q.ea+.55+i*.1,y=drop(t,a,4,.4),cut=i&&t>=(i==1?q.hb:q.both)+.2;o.visible=late&&y>=0&&!cut;if(y>=0)o.position.set(F3[i],y,FZ)});
      C3_.forEach((o,i)=>{const y=late?drop(t,q.ea+.9+i*.1,4,.4):-1,h=i?P(t,(i==1?q.hb:q.both)+.1,.45,io):0;o.visible=y>=0;o.scale.setScalar(1);o.rotation.set(0,0,0);o.position.set(F3[i]-(i==2?.12:.36)*h,LT+.075+y-(i==2?0:.03)*h+.25*Math.sin(Math.PI*h),FZ)});
      // the new money: one coin for the first loaf, and two that come from the government to the last one
      D3.forEach((o,i)=>{const h=i?P(t,q.both+.1,.45,io):0,Y=LT+.225+(i==2?.15:0)-.03*h;o.scale.setScalar(1);o.rotation.set(0,0,0);if(!i){const y=late?drop(t,q.tm+.05,4,.4):-1;o.visible=y>=0;o.position.set(F3[0],Y+y,FZ);return}
        const a=q.more+(i-1)*.22,[c,p]=arc3(t,a,.6,[XP-3.05,1.1,FZ-2.1],[F3[2],Y,FZ],1.5);o.visible=t>a;o.position.set(c[0]-.12*h,c[1]+.25*Math.sin(Math.PI*h),c[2]);if(p<1)o.rotation.x=2*Math.PI*p});
      // half of the bread is not there any more
      H3.forEach((o,i)=>{const j=i>>1,a=j?q.both:q.hb,k=P(t,a+.2,.55,x=>x*x);o.visible=late&&t>=a+.2&&(i%2==0||k<1);o.position.set(F3[j+1]+(i%2?1.1*k:0),0,FZ);o.scale.setScalar(i%2?1-k:1)})}}},
  race:racer('race'),spot:racer('spot'),
  // the twenty-dollar note: a sheet that bends a little in the air, and then lies on a plate
  bill:{kind:'white',async make(S){
    const q=SH.bill,cam=look(S,'bill'),red=ball(S,.36,mat('dot')),tx=await TL.loadAsync('/art/bill20.jpg');tx.colorSpace=THREE.NoColorSpace;tx.anisotropy=16;
    const g=new THREE.PlaneGeometry(q.w,q.h,72,28),P0=g.attributes.position.array.slice(),m=mat('solid',{map:tx,two:1,spec:.05}),n=mesh(S,g,m);
    const wm=mat('solid',{color:'#f8f7f4',spec:.16}),pts=[[0,.06],[2.35,.06],[2.55,.1],[2.8,.24],[3.55,.42],[3.62,.44],[3.62,.39],[2.9,.16],[2.5,0],[0,0]].map(a=>new THREE.Vector2(...a)),pl=mesh(S,new THREE.LatheGeometry(pts,96),mat('solid',{color:'#fbfaf7',spec:.16,two:1}));
    // a fork and a knife, cut from the same white
    const bar=(w,l,x,z,rx=.5)=>{const s=new THREE.Shape(),a=w/2,b=l/2,c=Math.min(a*.98,rx);s.moveTo(-a+c,-b);s.lineTo(a-c,-b);s.quadraticCurveTo(a,-b,a,-b+c);s.lineTo(a,b-c);s.quadraticCurveTo(a,b,a-c,b);s.lineTo(-a+c,b);s.quadraticCurveTo(-a,b,-a,b-c);s.lineTo(-a,-b+c);s.quadraticCurveTo(-a,-b,-a+c,-b);const o=mesh(S,new THREE.ExtrudeGeometry(s,{depth:.08,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2}),wm);o.rotation.x=-Math.PI/2;o.position.set(x,.03,z);return o};
    bar(.24,3.0,-4.75,1.25);bar(.72,.62,-4.75,-.55);[-.27,-.09,.09,.27].forEach(x=>bar(.1,1.5,-4.75+x,-1.35));bar(.25,2.7,4.75,1.35);bar(.42,3.0,4.79,-1.25,.2);
    return t=>{cam(t);const s=q.note(t);S.floor.material.uniforms.op.value=P(t,q.eat,.3);S.ctr.set(s.p[0],Math.max(0,s.p[1]-1.5)*(1-s.k),0);S.reach=6.5;S.ap=.05;n.position.set(...s.p);n.rotation.set(s.r[0],s.r[1],s.r[2],'YXZ');
      const a=g.attributes.position.array,c=s.bend;for(let i=0;i<a.length;i+=3){const x=P0[i],y=P0[i+1],u=x*c;a[i]=Math.abs(c)>1e-4?Math.sin(u)/c:x;a[i+1]=y;a[i+2]=(Math.abs(c)>1e-4?(1-Math.cos(u))/c*s.sgn:0)+s.wave*(Math.sin(x*1.05+t*1.5)*.5+.35*Math.sin(x*.6+y*1.4-t*1.1))+s.lie*.05*Math.sin(x*1.4+.6)*Math.cos(y*1.2)}g.attributes.position.needsUpdate=true;g.computeVertexNormals();
      show3(red,(t>q.cut?null:q.dot(t)),.36)}}},

  // ten dollars leave ten holes in front of the bank. They come back and close them, and one more comes along: the interest
  interest:lend('interest'),cover:lend('cover'),
  // the oven's loaves turn into coins, next to what the loan costs
  extra:{kind:'teal',async make(S){
    const q=SH.extra,{CS,CT,LX,RX,Z0,tc}=q,cam=look(S,'extra'),red=ball(S,.42,mat('dot')),mk=coins(S),A=[...Array(10)].map(mk),C=tc.map(mk),lg=loafGeo(),L=tc.map((_,i)=>mesh(S,lg,mat('solid',{loaf:BREAD[i%3]}))),oven=await card(S,'oven',2.9),baker=await card(S,'baker',2.35),jig=i=>[.05*Math.sin(i*5.1),.05*Math.cos(i*3.7)];
    return t=>{cam(t);S.ctr.set(0,1,0);S.reach=9;S.ap=.06;show3(red,t>q.cut?null:q.dot(t),.42);const busy=P(t,q.sell,.1)*(1-P(t,tc.at(-1),.2));
      oven.position.set(.75,.005,-1.7);oven.stand(t,q.a+.15);oven.scale.y=1+.018*busy*Math.sin(t*13);baker.position.set(-1.75,.005+hop(t,q.wins+.05,.8,2,.3),-1.7);baker.stand(t,q.a+.3);tint(baker,1-.45*P(t,q.woe,.5));
      A.forEach((o,i)=>{const y=drop(t,q.a+.1+i*.05,5,.38),[x,z]=jig(i);o.visible=y>=0;o.scale.setScalar(CS);o.position.set(LX+x,.075*CS+i*CT+y,Z0+z)});
      C.forEach((o,i)=>{const a=tc[i]-.62,[x,z]=jig(i+20),y0=.075*CS+i*CT,[c,p]=arc3(t,a,.62,[.75,.75,-1.3],[RX+x,y0,Z0+z],1.9-.06*i),l=L[i],coin=p>.52,off=i>6?P(t,q.bad+(14-i)*.06,.4,x=>x*x):0;
        l.visible=t>a&&!coin;if(l.visible){l.position.set(...c);l.rotation.set(0,.5*p,-.9*p);l.scale.setScalar(mix(.4,1.15,Math.min(1,p*2.4))*(1-P(p,.42,.1,lin)*.5))}
        o.visible=coin&&off<1;if(o.visible){const q_=P(p,.5,.14,lin);o.position.set(c[0]+off*2.2,c[1]+off*(1-off)*3-off*(c[1]-.2)*.9,c[2]+off*1.4);o.rotation.set(p<1?(1-p)*4*Math.PI:0,0,-off*2.5);o.scale.setScalar(CS*mix(.55,1,q_)*(1-off))}})}}},
  // 1946 and 1976: the ball of debt hardly grows, the bakery does
  war:{kind:'ink',async make(S){
    const q=SH.war,cam=look(S,'war'),b=ball(S,1,grey()),tank=await card(S,'tank',2.0),small=await card(S,'bakery',1),big=await card(S,'bigbakery',1),SW=q.grow+.62;
    return t=>{cam(t);S.ctr.set(0,1,0);S.reach=9;S.ap=.06;tank.position.set(-4.9,.005,-1.9);tank.stand(t,q.tank,q.grow-.1);tank.position.x+=.5*P(t,q.tank,3,out);
      const y=drop(t,q.ball-.05,6,.45),r=q.r(t),sq=cl(1-Math.abs(t-q.ball-.42)/.1)*.07;b.visible=y>=0;b.position.set(q.BX,r*(1-sq)+y,0);b.scale.set(r*(1+sq),r*(1-sq),r*(1+sq));
      const h=q.h(t),j=.005+hop(t,q.hop,.42,1,.22);small.position.set(q.KX,j,-.3);big.position.set(q.KX,j,-.3);small.stand(t,q.bak);small.scale.setScalar(h);small.visible&&=t<SW;big.rotation.x=0;big.visible=t>=SW;big.scale.setScalar(h);
      // the old dollars weigh less: the ball lifts a little, as if it were hollow
      const f=P(t,q.light,.9,io);b.position.y+=f*(.16+.1*Math.sin((t-q.light)*2.2))}}},
  // ten loaves of tax; more and more of them go to the ball of old promises
  tax:{kind:'ink',async make(S){
    const q=SH.tax,{S0,lx,lz,ORDER,BX}=q,cam=look(S,'tax'),b=ball(S,1,grey()),lg=loafGeo(),L=[...Array(10)].map((_,i)=>mesh(S,lg,mat('solid',{loaf:BREAD[(i*7+(i>>2))%3]}))),school=await card(S,'school',2.45),doc=await card(S,'doctor',2.15);
    return t=>{cam(t);S.ctr.set(0,.5,0);S.reach=10;S.ap=.06;const r=q.r(t),y=drop(t,q.ask-.25,6,.45),near=Math.max(0,...q.steps.map(a=>cl(1-Math.abs(t-a-.08)/.12)))*.05;b.visible=y>=0;b.position.set(BX,r*(1-near)+y,-1.2);b.scale.set(r*(1+near),r*(1-near),r*(1+near));
      school.position.set(1.25,.005,-1.7);school.stand(t,q.ten+.5);tint(school,1-.55*P(t,q.sch,.5));doc.position.set(4.95,.005,-1.5);doc.stand(t,q.ten+.62);tint(doc,1-.55*P(t,q.doc,.5));
      L.forEach((o,i)=>{const a=q.ten+.05+i*.05,d=drop(t,a,4,.36),k=ORDER.indexOf(i),X=lx(i),Z=lz(i);o.visible=d>=0;o.rotation.set(0,.1*Math.sin(i*7.3),0);o.scale.setScalar(S0);o.position.set(X,Math.max(0,d)+hop(t,q.less+.05+i*.03,.34,1,.2),Z);
        if(k>=0&&t>q.k[k]){const p=cl((t-q.k[k])/.75),[c]=arc3(t,q.k[k],.75,[X,0,Z],[BX+.35,r*1.15,-1.2+r*.55],1.3);o.position.set(...c);o.scale.setScalar(S0*(1-.75*P(p,.6,.4,lin)));o.rotation.z=.6*p;o.visible=p<1}})}}},
  // since the year 2000: bread in one row, promises in the other
  fact:{kind:'ink',make(S){
    const q=SH.fact,{X0,DX,Z}=q,cam=look(S,'fact'),lg=loafGeo(),L=[0,1,2].map(i=>mesh(S,lg,mat('solid',{loaf:BREAD[i]}))),ol=outline(S),O=[...Array(7)].map(ol);
    return t=>{cam(t);S.ctr.set(0,0,0);S.reach=10;S.ap=.05;
      L.forEach((o,i)=>{const a=i?q.three+.05+i*.25:q.one+.1,y=drop(t,a,4,.38),sq=cl(1-Math.abs(t-a-.4)/.09)*.1;o.visible=y>=0;o.position.set(X0+i*DX,y,Z[0]);o.rotation.y=.1*Math.sin(i*7.3);o.scale.set(1+sq,1-sq,1+sq)});
      O.forEach((o,i)=>{const a=i?q.seven-.1+i*.19:q.ow,e=P(t,a,.35,back);o.visible=t>a;o.position.set(X0+i*DX,0,Z[1]);o.scale.setScalar(mix(.5,1,e));o.material.uniforms.op.value=cl((t-a)/.12)})}}},
  // a hundred shares find their owners
  shares:{kind:'ink',async make(S){
    const q=SH.shares,{px,TH,PZ,SX,SZ,MID,NM}=q,cam=look(S,'shares'),g=new THREE.CylinderGeometry(.5,.5,TH*.84,48),m=[mat('solid',{color:'#fbfaf7',spec:.1}),mat('solid',{color:'#e6e0d4',spec:.1})],N=['builder','granny','you','teacher','farmer','shoemaker','minister','woman','hired','banker'],M=await Promise.all(N.map(n=>card(S,n,PH[n]/345*1.75)));
    const D=[...Array(100)].map((_,i)=>mesh(S,g,m[i%2])),part=mesh(S,new THREE.CylinderGeometry(.5,.5,TH*.84,40,1,false,-Math.PI/2-.45,2*Math.PI*.4),m[0]),G=i=>[(i%10-4.5)*1.18,TH/2,-1.25+Math.floor(i/10)*.62];
    // where each one ends: 88 with the richest, then 2, 2, 3 and 4. What is left is less than one
    const end=[];for(let i=0;i<88;i++)end.push([SX+.03*Math.sin(i*2.1),TH*(i+.5),SZ+.03*Math.cos(i*1.7)]);MID.forEach((p,k)=>{for(let j=0;j<NM[k];j++)end.push([px(p),TH*(j+.5),-1.55])});
    return t=>{cam(t);S.ctr.set(.4,1,0);S.reach=10;S.ap=.06;
      M.forEach((o,i)=>{o.position.set(px(i)+(i==9?.35:0),.005+(i==9?hop(t,q.top+.9,.8,2,.25):0),PZ);o.stand(t,q.ppl+i*.05);tint(o,i<5?1-.35*P(t,q.one,.5):1)});
      D.forEach((o,i)=>{const a=q.hun+(i%10)*.03+Math.floor(i/10)*.035,y=drop(t,a,3,.34),s=G(i),j=(i*37)%100;if(!o._m)o._m=o.material=m[(i%10+Math.floor(i/10))%2];o.visible=y>=0;let c=[s[0],s[1]+y,s[2]];
        if(j==99){o.visible&&=t<q.one;const k=P(t,q.poor,.7,io);c=mix3(c,[(px(0)+px(4))/2,TH/2,-1.35],k);c[1]+=.9*Math.sin(Math.PI*k)}
        else{const b=j<88?q.top+.1+j*.0145:q.mid+(j-88)*.05,e=end[j];if(t>b){const d=.62;c=arc3(t,b,d,[s[0],s[1],s[2]],e,1.2+(j<88?1.1*j/88:0))[0]}}o.position.set(...c)});
      // the last one is cut: the poorer half doesn't get all of it
      part.visible=t>=q.one;part.position.set((px(0)+px(4))/2,TH/2,-1.35);part.scale.setScalar(1+.15*Math.sin(Math.PI*cl((t-q.one)/.4)))}}},
  // ten tickets, eight loaves
  tickets:{kind:'ink',async make(S){
    const q=SH.tickets,{px,pos,MV,d,PZ,LZ}=q,cam=look(S,'tickets'),red=ball(S,.34,mat('dot')),N=['farmer','kid','teacher','builder','granny','you','woman','shoemaker','minister','hired'],M=await Promise.all(N.map(n=>card(S,n,PH[n]/345*1.85))),lg=loafGeo(),L=pos.map((_,i)=>mesh(S,lg,mat('solid',{loaf:BREAD[(i*7+(i>>2))%3]})));
    const c=document.createElement('canvas');c.width=680;c.height=380;const x=c.getContext('2d');x.scale(4,4);x.fillStyle='#fffdf8';x.beginPath();x.moveTo(10,0);x.lineTo(160,0);x.quadraticCurveTo(170,0,170,10);x.lineTo(170,33);x.arc(170,48,15,-Math.PI/2,Math.PI/2,true);x.lineTo(170,85);x.quadraticCurveTo(170,95,160,95);x.lineTo(10,95);x.quadraticCurveTo(0,95,0,85);x.lineTo(0,63);x.arc(0,48,15,Math.PI/2,-Math.PI/2,true);x.lineTo(0,10);x.quadraticCurveTo(0,0,10,0);x.fill();x.fillStyle='#17191c';x.font='560 38px Outfit';x.textAlign='center';x.fillText('1 loaf',85,61);const tt=new THREE.CanvasTexture(c);tt.colorSpace=THREE.NoColorSpace;tt.anisotropy=8;
    const tg=new THREE.PlaneGeometry(1.06,.592),K=N.map(()=>mesh(S,tg,mat('card',{map:tt})));
    return t=>{cam(t);S.ctr.set(0,.5,-1);S.reach=9;S.ap=.06;show3(red,t>q.cut?null:q.dot(t),.34);
      // who stands without a loaf at second t?
      const none=i=>{let k=i==2||i==7?P(t,q.som,.4):0;MV.forEach(([a,b],j)=>{const u=q.qu+j*d;if(a==i)k=Math.max(k,P(t,u+d*.55,.3));if(b==i&&t>u+d*.55)k=1-P(t,u+d*.55,.3)});return k};
      M.forEach((o,i)=>{o.position.set(px(i),.005+hop(t,q.tk+.1+i*.05,.34,1,.12),PZ);o.stand(t,q.a+.1+i*.04);tint(o,1-.5*none(i))});
      K.forEach((o,i)=>{const k=P(t,q.tk+.1+i*.05,.4,back);o.visible=t>q.tk+.1+i*.05;o.position.set(px(i),.62+.5*(1-k),PZ+.75);o.scale.setScalar(Math.max(.01,k));o.rotation.x=-.16;tint(o,1-.35*none(i))});
      L.forEach((o,j)=>{const a=q.lo+.02+j*.06,y=drop(t,a,4,.36);let X=px(pos[j][0][1]),h=Math.max(0,y);for(let k=1;k<pos[j].length;k++){const[u,to]=pos[j][k],p=cl((t-u-.05)/(d*.8)),from=px(pos[j][k-1][1]);if(t>u+.05){X=mix(from,px(to),p<.5?2*p*p:1-2*(1-p)*(1-p));h=Math.sin(Math.PI*p)*(.5+.16*Math.abs(px(to)-from))}}
        o.visible=y>=0;o.position.set(X,h,LZ);o.rotation.y=.1*Math.sin(j*7.3);o.scale.setScalar(.74)})}}},
};
