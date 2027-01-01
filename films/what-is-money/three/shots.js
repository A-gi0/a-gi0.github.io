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
const BREAD=[['#c07a38','#d99a55','#a25c27','#f7e6c4'],['#cb8a45','#e0a865','#ac672e','#fbeed2'],['#b56d30','#cd8b48','#95521f','#f3ddb4']];
export const SHOTS={
  debt:{kind:'teal',make(S){
    const q=SH.debt,{R,NX,NZ,DX,DZ,C0,CASH,ME}=q,cam=look(S,'debt'),red=ball(S,R,mat('dot')),wm=mat('solid',{color:'#f6f3ee',spec:.1}),H=S.holes(NX,NZ,DX,DZ),bowl=new THREE.SphereGeometry(1,40,20,0,Math.PI*2,Math.PI/2,Math.PI/2),bm=mat('hollow',{color:'#0b2224'});
    const N=NX*NZ,B=[...Array(N)].map((_,i)=>i==ME?null:ball(S,R,wm)),D=[...Array(N)].map(()=>{const o=mesh(S,bowl,bm);o.position.y=-.001;return o}),A=[...Array(N)].map((_,i)=>q.at(i));
    const hole=(i,r,x=0)=>{H.set(i,r,x,0);const o=D[i];o.visible=r>.004;o.position.x=A[i][0]+x;o.position.z=A[i][1];o.scale.setScalar(Math.max(r,.004))};
    const cut=c=>Math.sqrt(Math.max(0,R*R-Math.min(0,c)**2));
    const rnd_=A.map((_,i)=>rnd(i+3)),S0=.62;
    return t=>{cam(t);S.ctr.set(0,0,0);S.reach=t<q.wide?7:17;S.ap=t<q.wide?.05:.08;
      if(t<q.wide){for(let i=0;i<N;i++){if(B[i])B[i].visible=false;hole(i,0)}show3(red,q.one(t),R);
        if(t>q.rise&&t<q.gone){const c=q.one(t)[1];hole(C0,t<q.roll?cut(c):t<q.fall?R:cut(c))}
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
    const F3=[-2.35,0,2.35],FZ=q.FZ,L3=K.map(i=>mesh(S,lg,lm[i])),H3=[half(15,-1),half(15,1),half(17,-1,CT),half(17,1,CT)],C3_=K.map(mk),D3=[mk(),mk()];
    const top=(i,lv,X=lx,Z=lz)=>()=>[X(i),LT+.075+lv*.15,Z(i)];
    // in the close-up: the loaf that is cut in two, and the two coins that lie on it
    const ap=t=>P(t,q.split+.2,.6,io)*(1-P(t,q.join,.45,io)),side=t=>P(t,q.join+.15,.6,io)*(1-P(t,q.again,.8,io));
    const ra=A.map((o,i)=>{const near=i==NB;return route(o,[[q.coin+i*.06,.38,t=>q.home(i,t,0),4],[q.buy+i*.06,.5,top(i,0),1.25],[q.dusk+.1+i*.03,.5,t=>q.home(i,t,0),1.25],[q.up1+i*.08,.5,top(i,0),1.1],...(near?[[q.split,.45,t=>[-.95,LT+.045,lz(i)],.55,0]]:[]),[q.again+.75+i*.03,.6,t=>q.home(i,t,0),1.6],[q.so+i*.06,.55,top(i,0),1.5]])});
    const rb=B.map((o,i)=>{const near=i==NB;return route(o,[[q.print+.3+i*.1,.01,()=>[.55,1.25,3.62],0],[q.print+.31+i*.1,.62,t=>q.home(i,t,1),2.6,2],[q.up2-.15+i*.07,.5,top(i,1),1.1],...(near?[[q.split+.06,.45,()=>[.95,LT+.045,lz(i)],.55,0]]:[])])});
    const rc=B.map((o,i)=>route(o,[[q.ten+i*.07,.4,()=>[5.25,.075+i*.15,.75],5],[q.oven+.05+(9-i)*.045,.6,t=>q.home(i,t,1),1.7],[q.so+.25+i*.06,.55,top(i,0,lx,lz2),1.8]]));
    return t=>{cam(t);const n=q.night(t),far=P(t,q.ten+.5,1.5,io)*(1-P(t,q.ea,1.2,io)),end=P(t,q.ea,1.3,io);S.night=n;S.ctr.set(far*1.2,0,mix(mix(0,2.2,far),q.FZ,end));S.reach=mix(9,13.5,far);S.ap=mix(.07,.16,P(t,q.near,1.2,io)*(1-P(t,q.again,1,io))+end);show3(red,(t>q.cut?null:q.dot(t)),.34);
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
      const late=t>q.ea-.2;if(late){const gone=P(t,q.ea+.55,.6,io);[...M,...L,...A,...B,baker,oven].forEach(o=>{if(gone>=1)o.visible=false;else if(gone>0)o.scale.multiplyScalar(1-gone)})}
      L3.forEach((o,i)=>{const a=q.ea+.55+i*.1,y=drop(t,a,4,.4),cut=i&&t>=(i==1?q.hb:q.both)+.2;o.visible=late&&y>=0&&!cut;if(y>=0)o.position.set(F3[i],y,FZ)});
      C3_.forEach((o,i)=>{const y=late?drop(t,q.ea+.9+i*.1,4,.4):-1,h=i?P(t,(i==1?q.hb:q.both)+.1,.45,io):0;o.visible=y>=0;o.scale.setScalar(1);o.rotation.set(0,0,0);o.position.set(F3[i]-(i==2?.12:.36)*h,LT+.075+y-(i==2?0:.03)*h+.25*Math.sin(Math.PI*h),FZ)});
      D3.forEach((o,i)=>{const y=late?drop(t,i?q.both+.55:q.tm+.05,4,.4):-1;o.visible=y>=0;o.scale.setScalar(1);o.rotation.set(0,0,0);o.position.set(F3[i*2]-(i?.12:0),LT+.225+y,FZ)});
      // half of the bread is not there any more
      H3.forEach((o,i)=>{const j=i>>1,a=j?q.both:q.hb,k=P(t,a+.2,.55,x=>x*x);o.visible=late&&t>=a+.2&&(i%2==0||k<1);o.position.set(F3[j+1]+(i%2?1.1*k:0),0,FZ);o.scale.setScalar(i%2?1-k:1)})}}},
  race:{kind:'ink',async make(S){
    const q=SH.race,cam=look(S,'race'),red=ball(S,.34,mat('dot')),{I0,I1,s:D,tp,tb,pile}=q,n=I1-I0;
    // the outline of a loaf that is promised but not baked
    const c=document.createElement('canvas');c.width=1120;c.height=480;const x=c.getContext('2d');x.translate(560,420);x.scale(560,560);x.beginPath();for(let k=0;k<=60;k++){const a=Math.PI*(1-k/60),u=Math.cos(a),v=Math.sin(a);x.lineTo(Math.sign(u)*Math.abs(u)**.84*.84,-(v**.9*.5+.08))}x.quadraticCurveTo(.85,.005,.66,.005);x.lineTo(-.66,.005);x.quadraticCurveTo(-.85,.005,-.84,-.08);x.closePath();x.lineWidth=.034;x.lineCap='round';x.setLineDash([.085,.078]);x.strokeStyle='#fff';x.stroke();const t_=new THREE.CanvasTexture(c);t_.colorSpace=THREE.NoColorSpace;t_.anisotropy=8;
    const og=new THREE.PlaneGeometry(2,2*480/1120);og.translate(0,2*480/1120/2-.107,0);const O=[...Array(n)].map(()=>mesh(S,og,mat('line',{map:t_,color:'#ffffff'}))),lg=loafGeo(),lm=BREAD.map(l=>mat('solid',{loaf:l})),L=[...Array(n)].map((_,i)=>mesh(S,lg,lm[(i*7+(i>>2))%3]));
    const H=await Promise.all(q.help.map(h=>card(S,h[0],h[1])));
    return t=>{cam(t);const[p,a]=SH.race.cam(t);S.ctr.set(a[0],0,0);S.reach=11;S.ap=.09;show3(red,(t>q.cut?null:q.dot(t)),.34);
      for(let k=0;k<n;k++){const i=k+I0,X=i*D,near=Math.abs(X-a[0])<15,o=O[k],l=L[k],m=pile[k],y=drop(t,tb[k]-.3,2.6,.3);
        l.visible=near&&y>=0;if(y>=0){l.position.set(X,y,0);l.rotation.y=.1*Math.sin(i*7.3);const sq=cl(1-Math.abs(t-tb[k]-.02)/.09)*.1;l.scale.set(1+sq,1-sq,1+sq)}
        const u=o.material.uniforms.op;if(m){const g=P(t,q.go_+k*.012,.75,io),b=q.in_+m[2]*.11+(k%5)*.02,e=P(t,b,.35,back);o.visible=t>b&&near&&t<tb[k]+.1;o.position.set(mix(m[0],X,g),mix(m[1],0,g)+1.1*Math.sin(Math.PI*g)*(1-m[2]/8),.0);o.scale.setScalar(mix(.5,1,e));u.value=cl((t-b)/.15)*(1-P(t,tb[k]-.06,.14))}
        else{const e=P(t,tp[k],.3,back);o.visible=t>tp[k]&&near&&t<tb[k]+.1;o.position.set(X,0,0);o.scale.setScalar(mix(.6,1,e));u.value=cl((t-tp[k])/.1)*(1-P(t,tb[k]-.06,.14))}}
      H.forEach((o,i)=>{const[,,hx,a]=q.help[i];o.position.set(hx,.005+hop(t,a+.5+(i%3)*.1,2.4,6,.1)*(q.help[i][1]<2.2?1:0),-2.1-(i%2)*.35);o.stand(t,a);if(Math.abs(hx-SH.race.cam(t)[1][0])>14)o.visible=false})}}},
  // the twenty-dollar note: a sheet that bends a little in the air, and then lies on a plate
  bill:{kind:'white',async make(S){
    const q=SH.bill,cam=look(S,'bill'),red=ball(S,.36,mat('dot')),tx=await TL.loadAsync('/art/bill20.jpg');tx.colorSpace=THREE.NoColorSpace;tx.anisotropy=16;
    const g=new THREE.PlaneGeometry(q.w,q.h,72,28),P0=g.attributes.position.array.slice(),m=mat('solid',{map:tx,two:1,spec:.05}),n=mesh(S,g,m);
    const wm=mat('solid',{color:'#f8f7f4',spec:.16}),pts=[[0,.06],[2.35,.06],[2.55,.1],[2.8,.24],[3.55,.42],[3.62,.44],[3.62,.39],[2.9,.16],[2.5,0],[0,0]].map(a=>new THREE.Vector2(...a)),pl=mesh(S,new THREE.LatheGeometry(pts,96),mat('solid',{color:'#fbfaf7',spec:.16,two:1}));
    // a fork and a knife, cut from the same white
    const bar=(w,l,x,z,rx=.5)=>{const s=new THREE.Shape(),a=w/2,b=l/2,c=Math.min(a*.98,rx);s.moveTo(-a+c,-b);s.lineTo(a-c,-b);s.quadraticCurveTo(a,-b,a,-b+c);s.lineTo(a,b-c);s.quadraticCurveTo(a,b,a-c,b);s.lineTo(-a+c,b);s.quadraticCurveTo(-a,b,-a,b-c);s.lineTo(-a,-b+c);s.quadraticCurveTo(-a,-b,-a+c,-b);const o=mesh(S,new THREE.ExtrudeGeometry(s,{depth:.08,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2}),wm);o.rotation.x=-Math.PI/2;o.position.set(x,.03,z);return o};
    bar(.24,3.0,-4.75,1.25);bar(.72,.62,-4.75,-.55);[-.27,-.09,.09,.27].forEach(x=>bar(.1,1.5,-4.75+x,-1.35));bar(.25,2.7,4.75,1.35);bar(.42,3.0,4.79,-1.25,.2);
    return t=>{cam(t);const s=q.note(t);S.ctr.set(s.p[0],Math.max(0,s.p[1]-1.5)*(1-s.k),0);S.reach=6.5;S.ap=.05;n.position.set(...s.p);n.rotation.set(s.r[0],s.r[1],s.r[2],'YXZ');
      const a=g.attributes.position.array,c=s.bend;for(let i=0;i<a.length;i+=3){const x=P0[i],y=P0[i+1],u=x*c;a[i]=Math.abs(c)>1e-4?Math.sin(u)/c:x;a[i+1]=y;a[i+2]=(Math.abs(c)>1e-4?(1-Math.cos(u))/c*s.sgn:0)+s.wave*(Math.sin(x*1.05+t*1.5)*.5+.35*Math.sin(x*.6+y*1.4-t*1.1))+s.lie*.05*Math.sin(x*1.4+.6)*Math.cos(y*1.2)}g.attributes.position.needsUpdate=true;g.computeVertexNormals();
      show3(red,(t>q.cut?null:q.dot(t)),.36)}}},
  // what is left when prices fall: the bank still takes one coin
  fall:{kind:'teal',async make(S){
    const q=SH.fall,cam=look(S,'fall'),red=ball(S,.34,mat('dot')),b=await card(S,'baker',2.7),k=await card(S,'bank',2.7),mk=coins(S),K=1.75,C=[...Array(5)].map(mk),{XA,XB,Z}=q;
    const at=(x,lv,z)=>()=>[x,(.075+lv*.15)*K,z],R=C.map((o,i)=>{const d=i>2?1:0,j=d?i-3:i,last=j==(d?1:2);return route(o,[[(d?q.e1:q.e0)+j*.13,.36,at(XA,j,Z[d]),4.5],...(last?[[d?q.w0:q.g0,.6,at(XB,0,Z[d]),1.7]]:[])])});
    return t=>{cam(t);S.ctr.set(1,0,0);S.reach=8;S.ap=.06;b.position.set(XA,.005+hop(t,q.e0+.2,.45,1,.2),-2.5);b.stand(t,q.a+.1);k.position.set(XB,.005,-2.6);k.stand(t,q.a+.22);R.forEach((f,i)=>{f(t);C[i].scale.setScalar(K)});show3(red,(t>q.cut?null:q.dot(t)),.34)}}},
};
