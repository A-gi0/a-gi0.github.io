chapters.push(()=>{
  // ten people, ten loaves and ten new dollars: the whole of it is one long shot, see three/paths.js
  const a0=S('ten'), l0=S('lever'), f0=S('street'), Q=(w,n)=>W('lever',w,n);
  open('sun',a0,1270,710,95,{arc:0}); label(a0+.3,'Inflation');PART.bread();nights.push([SH.bread.dusk+.2,SH.bread.dawn+.4]);
  /* ── the central bank ─────────────────── */
  film('sun','lever',l0,f0-.1,track([[l0,0],[Q('steer')-.1,10],[Q('cheap')+.6,70],[Q('expensive')+1,112],[f0,120]]),{max:120,x:960,y:540,d:.9,early:.1});ev(l0,'whoosh');
  scene('lever',l0-.05,f0+.1,s=>{
    const w=tx(s,'The central<br>bank',0,90,104,INK,'line-height:1.02'),lo=sp(s,'loafo',150,{flat:1}),no=mid(s,'',cross(RED,90),90,90),r=[['Cheap loans','more money',Q('cheap')-.2],['Expensive loans','less money',Q('expensive')-.2]].map(([a,b,t],i)=>[tx(s,a,0,450+i*230,66),lab(s,b,0,450+i*230+76,50),t]),cb=Q('central')-.3,ck=Q('bake')-.3,cs=Q('but')-.1;const LX=100;w.style.left=LX+'px';{const q=w.querySelector('b.e').getBoundingClientRect();w.stop=[q.left+14,q.bottom-9,9]}r.forEach(q=>{q[0].style.left=q[1].style.left=LX+'px';q[0].s=[LX+q[0].w+8,q[0].stop[1]-1];ev(q[2]+.1,'pop')});
    go(l0-.3,.5,500,560,50,90);go(cb,.5,...w.stop,80);go(ck,.5,330,420,36,50);ev(ck+.5,'wrong');go(r[0][2]-.1,.5,r[0][0].s[0],r[0][0].s[1],9,60);go(r[1][2]-.1,.5,r[1][0].s[0],r[1][0].s[1],9,60);
    return t=>{const z=f0-.35;show(w,t,cb,z);at(lo,330,760,{o:fade(t,ck-.1,cs),calm:1});pop(no,t,ck+.45,cs,{x:330,y:690});r.forEach(([a,b,k])=>{show(a,t,k,z);show(b,t,k+.25,z);b.style.opacity*=.75})}});
});
