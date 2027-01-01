// The studio: the same coloured grounds as the paper scenes, but with depth. Every picture is the sum of N exposures, each with its own
// light position, lens position and moment in time, so soft shadows, contact shadows, focus and motion blur all come from one sum.
import * as THREE from '/three.js';
export {THREE};
const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
const V3=(...a)=>new THREE.Vector3(...a), C3=c=>{const k=new THREE.Color();k.setStyle(c,THREE.LinearSRGBColorSpace);return k}; // sRGB numbers as they are
export const GROUND={sun:['#f4d487','#e9bd59','#cf9738',.5],teal:['#215556','#143f41','#092325',.48],ink:['#2b2f35','#1b1e22','#0e1013',.48],night:['#1d4a4e','#12343a','#081a1f',.5],white:['#fbfbfa','#efefed','#dededb',.55,.22,.82]};
const G={                                                              // shared by everything that is drawn
  keyM:{value:new THREE.Matrix4()},skyM:{value:new THREE.Matrix4()},keyT:{value:null},skyT:{value:null},keyD:{value:V3()},depth:{value:0},res:{value:new THREE.Vector2()},
  gA:{value:C3('#fff')},gB:{value:C3('#fff')},gC:{value:C3('#fff')},gk:{value:.5},gp:{value:new THREE.Vector2(.18,.95)},night:{value:0},nA:{value:C3(GROUND.night[0])},nB:{value:C3(GROUND.night[1])},nC:{value:C3(GROUND.night[2])},
  hT:{value:null},hN:{value:new THREE.Vector4(0,0,1,1)},hO:{value:new THREE.Vector4(0,0,0,0)},ring:{value:new THREE.Vector4(0,0,0,0)},seed:{value:0},reach:{value:9},nT:{value:null}};
{const a=new Uint8Array(64*64*4);let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<4096;i++){const q=R()*6.2832,r=Math.sqrt(R());a[i*4]=127.5+127.5*r*Math.cos(q);a[i*4+1]=127.5+127.5*r*Math.sin(q)}const t=new THREE.DataTexture(a,64,64,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.needsUpdate=true;G.nT.value=t}
const VS=`varying vec3 wp,wn,vn,vc;varying vec2 v;
#ifdef LOAF
attribute vec3 ball;varying vec3 lp;
#endif
void main(){v=uv;
#ifdef LOAF
  lp=ball;
#endif
#ifdef VC
  vc=color;
#else
  vc=vec3(1.);
#endif
  vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;wn=mat3(modelMatrix)*normal;vn=normalMatrix*normal;gl_Position=projectionMatrix*viewMatrix*w;}`;
const COMMON=`varying vec3 wp,wn,vn,vc;varying vec2 v;uniform sampler2D keyT,skyT,hT,map;uniform mat4 keyM,skyM;uniform vec3 keyD,gA,gB,gC,nA,nB,nC,col;uniform vec2 res,gp;uniform vec4 hN,hO,ring;uniform float depth,gk,night,op,spec;
vec3 lin(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}
uniform float seed,reach;uniform sampler2D nT;vec2 jit;void jitter(){jit=texture2D(nT,gl_FragCoord.xy/64.+seed).rg*2.-1.;}
float vis(sampler2D t,mat4 m,vec3 p,float b){vec3 q=(m*vec4(p,1.)).xyz*.5+.5;q.xy+=jit*(b>.001?.07:.022)/reach;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return 1.;return step(q.z-b,texture2D(t,q.xy).r);}
vec3 rad(vec3 a,vec3 b,vec3 c,float k){vec2 p=vec2(gl_FragCoord.x/res.x,1.-gl_FragCoord.y/res.y);float d=length((p-gp)/vec2(1.2,1.3));return d<k?mix(a,b,d/k):mix(b,c,min(1.,(d-k)/(1.-k)));}
vec3 ground(){return lin(mix(rad(gA,gB,gC,gk),rad(nA,nB,nC,.5),night));}`;
const FS={
  // the floor is exactly the colour of the paper scenes' ground; only shadows darken it. Holes sit on a grid: one cell, one hole
  floor:`float hole(vec2 p){vec2 c=(p-hO.xy)/hO.zw,i=floor(c+.5);vec2 n=i+floor(hN.xy*.5);if(hN.x<.5||n.x<0.||n.y<0.||n.x>=hN.x||n.y>=hN.y)return 0.;vec4 h=texture2D(hT,(n+.5)/hN.xy);vec2 d=p-(hO.xy+i*hO.zw+h.yz);return length(d)<h.x?1.:0.;}
  void main(){if(hole(wp.xz)>.5)discard;if(depth>.5){gl_FragColor=vec4(1.);return;}jitter();float l=.5*vis(keyT,keyM,wp,.0006)+.5*vis(skyT,skyM,wp,.0012);float w=0.;if(ring.w!=0.){float d=length(wp.xz-ring.xy);w=ring.w*exp(-pow((d-ring.z)/.16,2.));}gl_FragColor=vec4(0.,0.,0.,mix(1.-.84*op,1.,l)+w);}`,
  solid:`
#ifdef LOAF
varying vec3 lp;uniform vec3 p0,p1,p2,p3;uniform float half_,cut_;
vec3 crust(){float sx=sign(lp.x)*pow(abs(lp.x),.84),k=0.,y=lp.y,z=lp.z;if(half_!=0.&&(lp.x-cut_)*half_<0.){float e=length(lp.yz)/sqrt(1.-cut_*cut_);return mix(p3,p0,smoothstep(.86,1.,e)*.9)*(.95+.05*sin(z*31.+y*17.)*sin(y*43.-z*11.));}
  for(int i=0;i<3;i++){float d=(sx-(float(i)-1.)*.47+(z-.25)*.34)/.105;d*=d;k=max(k,exp(-d*d*1.3)*smoothstep(.98,.6,abs(z-.12))*smoothstep(.08,.42,y));}
  vec3 c=mix(p0,p1,max(0.,y)*.6);c=mix(c,p2,max(0.,1.-y*1.6)*.35);return mix(c,p3,k*(.86+.14*sin(z*19.+sx*5.)*.5));}
#endif
void main(){if(depth>.5){gl_FragColor=vec4(1.);return;}jitter();vec3 n=normalize(wn);if(!gl_FrontFacing)n=-n;
  #ifdef FLAT
    n=normalize(cross(dFdx(wp),dFdy(wp)));
  #endif
    vec3 a=lin(col*vc);
  #ifdef LOAF
    a=lin(crust());
  #endif
  #ifdef MAP
    a*=lin(texture2D(map,v).rgb);
  #endif
    float nl=dot(n,keyD),k=nl>0.?vis(keyT,keyM,wp+n*.012,.0006):0.,s=vis(skyT,skyM,wp+n*.03,.0012),up=n.y*.5+.5;vec3 e=normalize(cameraPosition-wp),h=normalize(e+keyD);
    vec3 L=max(0.,nl)*k*mix(vec3(.66,.645,.62),vec3(.16,.21,.27),night)+s*(.14+.30*up)*mix(vec3(1.),vec3(.42,.55,.62),night)+mix(vec3(.17),ground()*.42,.55*(1.-up)+.15);
    gl_FragColor=vec4(a*L+spec*k*pow(max(0.,dot(n,h)),42.)*mix(1.,.5,night),0.);}`,
  // the same ball as in every other scene
  dot:`uniform vec3 d0,d1,d2,d3;void main(){if(depth>.5){gl_FragColor=vec4(1.);return;}vec3 n=normalize(vn);float d=distance(vec2(.5+.5*n.x,.5-.5*n.y),vec2(.36,.28))/.963;vec3 c=d<.38?mix(d0,d1,d/.38):d<.72?mix(d1,d2,(d-.38)/.34):mix(d2,d3,min(1.,(d-.72)/.28));gl_FragColor=vec4(lin(c)*mix(1.,.82,night),0.);}`,
  // the inside of a hole: dark, with a little light on the edge that faces the lamp
  hollow:`void main(){if(depth>.5)discard;vec3 n=-normalize(wn);float e=smoothstep(.62,1.,v.y);gl_FragColor=vec4(lin(col)*(.34+1.5*e*e*max(0.,dot(n,keyD)+.25)),0.);}`,
  // a paper cut-out that stands in the picture; its own shading is already in it
  card:`void main(){vec4 c=texture2D(map,v);if(c.a*op<.5)discard;if(depth>.5){gl_FragColor=vec4(1.);return;}jitter();float k=vis(keyT,keyM,wp+vec3(0.,0.,.12),.0006);gl_FragColor=vec4(lin(min(vec3(1.),c.rgb/max(c.a,.01)))*col*mix(.8,1.,k)*mix(vec3(1.),vec3(.30,.40,.46),night),0.);}`,
  line:`void main(){if(depth>.5)discard;vec4 c=texture2D(map,v);if(c.a*op<.02)discard;gl_FragColor=vec4(lin(col)*1.,c.a*op);}`};
export function mat(kind,o={}){const u={...G,col:{value:C3(o.color||'#fff')},op:{value:1},spec:{value:o.spec||0},map:{value:o.map||null}};if(kind=='dot')Object.assign(u,{d0:{value:C3('#f8604b')},d1:{value:C3('#ea3a27')},d2:{value:C3('#d42615')},d3:{value:C3('#b01c0d')}});
  const d={};if(o.loaf){d.LOAF=1;const l=o.loaf.map(C3);Object.assign(u,{p0:{value:l[0]},p1:{value:l[1]},p2:{value:l[2]},p3:{value:l[3]},half_:{value:o.half||0},cut_:{value:o.cut||0}})}if(o.vc)d.VC=1;if(o.flat)d.FLAT=1;if(o.map)d.MAP=1;const m=new THREE.ShaderMaterial({uniforms:u,defines:d,vertexShader:VS,fragmentShader:COMMON+FS[kind],vertexColors:!!o.vc,side:kind=='hollow'?THREE.BackSide:kind=='card'||o.two?THREE.DoubleSide:THREE.FrontSide,transparent:kind=='line',depthWrite:kind!='line'});if(kind=='line')Object.assign(m,{blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor});return m}
export class Studio{
  constructor(canvas,w,h,N=16,kind='sun'){
    Object.assign(this,{N,w,h});const r=this.r=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});r.setPixelRatio(1);r.setSize(w,h,false);r.outputColorSpace=THREE.LinearSRGBColorSpace;r.autoClear=true;
    const T=(t,f,o={})=>new THREE.WebGLRenderTarget(w,h,{type:t,minFilter:f,magFilter:f,...o});
    this.one=T(THREE.HalfFloatType,THREE.NearestFilter);this.sum=T(THREE.HalfFloatType,THREE.NearestFilter,{depthBuffer:false});
    const D=n=>{const t=new THREE.WebGLRenderTarget(n,n);t.depthTexture=new THREE.DepthTexture(n,n,THREE.UnsignedIntType);return t};this.kt=D(2048);this.st=D(1024);G.keyT.value=this.kt.depthTexture;G.skyT.value=this.st.depthTexture;G.res.value.set(w,h);
    this.kc=new THREE.OrthographicCamera(-9,9,9,-9,1,80);this.sc=new THREE.OrthographicCamera(-9,9,9,-9,1,80);this.reach=9;
    const qv='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
    this.addM=new THREE.ShaderMaterial({uniforms:{t:{value:this.one.texture},k:{value:1}},vertexShader:qv,fragmentShader:'varying vec2 v;uniform sampler2D t;uniform float k;void main(){gl_FragColor=min(texture2D(t,v),vec4(4.))*k;}',blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendEquation:THREE.AddEquation,depthTest:false,depthWrite:false,transparent:true});
    this.outM=new THREE.ShaderMaterial({uniforms:{t:{value:this.sum.texture},...G},vertexShader:qv,fragmentShader:`uniform sampler2D t;${COMMON}float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      void main(){vec4 q=texture2D(t,v);vec3 c=q.rgb+q.a*ground();c=mix(c,.9+.1*(1.-exp(-(c-.9)/.1)),step(.9,c));c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/170.,1.);}`,depthTest:false,depthWrite:false});
    this.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.addM);this.quad.frustumCulled=false;this.qs=new THREE.Scene();this.qs.add(this.quad);this.qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
    this.scene=new THREE.Scene();this.cam=new THREE.PerspectiveCamera(26,w/h,.3,300);this.aim=V3();this.ap=.06;this.ctr=V3();this.keyPos=V3(-8,13,8.5);this.keySize=2.4;
    const f=new THREE.Mesh(new THREE.PlaneGeometry(600,600),mat('floor'));f.rotation.x=-Math.PI/2;f.renderOrder=9;this.scene.add(f);this.floor=f;this.ground(kind);
  }
  ground(k){const g=GROUND[k];G.gA.value=C3(g[0]);G.gB.value=C3(g[1]);G.gC.value=C3(g[2]);G.gk.value=g[3];G.gp.value.set(g[4]??.18,g[5]??.95)}
  set night(x){G.night.value=x}
  // holes on a grid nx × nz with cells dx × dz around (ox,oz); set(i,radius,shift x,shift z)
  holes(nx,nz,dx,dz,ox=0,oz=0){const a=new Float32Array(nx*nz*4),t=new THREE.DataTexture(a,nx,nz,THREE.RGBAFormat,THREE.FloatType);t.needsUpdate=true;G.hT.value=t;G.hN.value.set(nx,nz,1,1);G.hO.value.set(ox,oz,dx,dz);return{at:i=>[ox+(i%nx-Math.floor(nx/2))*dx,oz+(Math.floor(i/nx)-Math.floor(nz/2))*dz],set(i,r,x=0,z=0){a[i*4]=r;a[i*4+1]=x;a[i*4+2]=z;t.needsUpdate=true}}}
  ring(x,z,r,a){G.ring.value.set(x,z,r,a)}
  frame(t,place,{shutter=.5/30}={}){
    const {r,N,cam}=this;r.setRenderTarget(this.sum);r.setClearColor(0,0);r.clear();
    const b=this.reach;for(const c of[this.kc,this.sc]){c.left=c.bottom=-b;c.right=c.top=b;c.updateProjectionMatrix()}
    G.reach.value=b;for(let i=0;i<N;i++){
      G.seed.value=i*.137;const u=[2,3,5,7,11,13].map(q=>hal(i+1,q));place(t+(((i*7)%N+.5)/N-.5)*shutter);this.scene.updateMatrixWorld();
      const th=u[0]*6.2832,rr=Math.sqrt(u[1])*this.keySize;this.kc.position.copy(this.keyPos).add(this.ctr).add(V3(Math.cos(th)*rr,Math.sin(th)*rr*.6,Math.sin(th)*rr*.6));this.kc.lookAt(this.ctr);this.kc.updateMatrixWorld();G.keyD.value.copy(this.kc.position).sub(this.ctr).normalize();
      const ph=u[2]*6.2832,ct=Math.sqrt(1-u[3]*.94),st=Math.sqrt(1-ct*ct);this.sc.position.set(this.ctr.x+Math.cos(ph)*st*25,this.ctr.y+ct*25,this.ctr.z+Math.sin(ph)*st*25);this.sc.lookAt(this.ctr);this.sc.updateMatrixWorld();
      G.keyM.value.multiplyMatrices(this.kc.projectionMatrix,this.kc.matrixWorldInverse);G.skyM.value.multiplyMatrices(this.sc.projectionMatrix,this.sc.matrixWorldInverse);
      // while the depth pictures are made, nothing may read them
      G.depth.value=1;this.floor.visible=false;const k=G.keyT.value,s=G.skyT.value;G.keyT.value=G.skyT.value=null;r.setRenderTarget(this.kt);r.render(this.scene,this.kc);r.setRenderTarget(this.st);r.render(this.scene,this.sc);G.keyT.value=k;G.skyT.value=s;G.depth.value=0;this.floor.visible=true;
      const p0=cam.position.clone();cam.lookAt(this.aim);cam.updateMatrixWorld();
      if(this.ap){const q=u[4]*6.2832,ar=Math.sqrt(u[5])*this.ap*.6,rt=V3().setFromMatrixColumn(cam.matrixWorld,0),up=V3().setFromMatrixColumn(cam.matrixWorld,1);cam.position.addScaledVector(rt,Math.cos(q)*ar).addScaledVector(up,Math.sin(q)*ar);cam.lookAt(this.aim)}
      cam.updateProjectionMatrix();cam.updateMatrixWorld();cam.projectionMatrix.elements[8]+=(u[1]-.5)*2/this.w;cam.projectionMatrix.elements[9]+=(u[2]-.5)*2/this.h;
      r.setRenderTarget(this.one);r.setClearColor(0,1);r.render(this.scene,cam);r.setClearColor(0,0);cam.position.copy(p0);
      r.autoClear=false;this.addM.uniforms.k.value=1/N;this.quad.material=this.addM;r.setRenderTarget(this.sum);r.render(this.qs,this.qc);r.autoClear=true}
    this.quad.material=this.outM;r.setRenderTarget(null);r.render(this.qs,this.qc)}
}
// a loaf with three cuts in the crust, made of small flat pieces like folded paper. side: 0 = whole, ∓1 = the part to the left / right of the cut
export function loafGeo({L=.8,R=.37,H=.46,side=0,cut=0,nx=72,ny=40}={}){const g=new THREE.SphereGeometry(1,nx,ny),p=g.attributes.position;if(cut)g.rotateZ(Math.PI/2);g.setAttribute('ball',new THREE.BufferAttribute(p.array.slice(),3));
  for(let i=0;i<p.count;i++){const x=p.getX(i),f=side&&(x-cut)*side<0?Math.min(1,Math.sqrt((1-cut*cut)/Math.max(1e-6,1-x*x))):1,y=p.getY(i)*f,z=p.getZ(i)*f,sx=Math.sign(x)*Math.abs(x)**.84,yy=y>0?y**.9:-(1-(1+y)**3)*.13;let k=0;
    for(const u of[-.47,0,.47]){const d=(sx-u+(z-.25)*.34)/.105;k=Math.max(k,Math.exp(-(d**4)*1.3)*Math.max(0,1-(Math.abs(z-.12)/.86)**6)*Math.min(1,Math.max(0,y-.1)*3))}
    const s=1-.07*k+.26*k*(1-k),X=sx*L,off=side&&(x-cut)*side<0;p.setXYZ(i,off?Math.sign(cut)*Math.abs(cut)**.84*L:X,yy*s*H,z*R)}
  g.translate(0,.06,0);g.computeVertexNormals();
  // the cut face is flat
  if(side){const b=g.attributes.ball,n=g.attributes.normal;for(let i=0;i<p.count;i++)if((b.getX(i)-cut)*side<-1e-4)n.setXYZ(i,-side,0,0)}return g}
export function coinGeo(R=.34,T=.15){const b=.016,pts=[[0,-T/2],[R-b,-T/2],[R,-T/2+b],[R,T/2-b],[R-b,T/2],[R*.93,T/2],[R*.91,T/2-.012],[0,T/2-.012]].map(a=>new THREE.Vector2(...a));const g=new THREE.LatheGeometry(pts,64).toNonIndexed();g.computeVertexNormals();return g}
export function face(txt='$1',ink='#17191c',bg='#fbfaf7',sy=1.35){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,512,512);x.strokeStyle=ink+'33';x.lineWidth=14;x.beginPath();x.arc(256,256,236,0,7);x.stroke();x.fillStyle=ink;x.font='640 232px Mono';x.textAlign='center';x.textBaseline='alphabetic';if('letterSpacing'in x)x.letterSpacing='-22px';x.save();x.translate(256,256);x.scale(1,sy);x.fillText(txt,-11,84);x.restore();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.anisotropy=8;t.generateMipmaps=true;return t}
