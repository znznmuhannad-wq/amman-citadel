/* Illustrative 3D diorama of Citadel Hill (Jabal al-Qal'a), drawn by the project team with three.js.
   Positions are approximate, placed from published descriptions (Umayyad complex on the north,
   temple and Ayyubid tower on the south, church ESE of the mosque, cistern east of the palace).
   It is a visual guide, not a survey plan. */
window.CitadelMap=function(host,opts){
  const T=THREE, C={bark:0x371F17,leather:0x5E3E2E,birch:0xF6F0E6,river:0x5F6D6C,logs:0x936538,sand:0xBDAE8F,ever:0x6D6A46,forest:0x403F34,stone:0xD9C7A6,stone2:0xCBB590,dome:0x7E8C8C};
  const W=()=>host.clientWidth,H=()=>host.clientHeight;
  const r=new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(W(),H());
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  host.appendChild(r.domElement);
  const scene=new T.Scene();
  const cam=new T.PerspectiveCamera(34,W()/H(),1,4000);cam.position.set(330,300,360);
  const ctl=new T.OrbitControls(cam,r.domElement);ctl.target.set(10,0,10);ctl.enableDamping=true;ctl.dampingFactor=.07;
  ctl.minDistance=180;ctl.maxDistance=900;ctl.maxPolarAngle=Math.PI*0.44;ctl.autoRotate=!opts.reduce;ctl.autoRotateSpeed=.45;ctl.enablePan=false;
  // light
  scene.add(new T.HemisphereLight(0xFFF1DC,0x5E3E2E,.5));
  const sun=new T.DirectionalLight(0xFFE2B8,1.15);sun.position.set(-220,380,160);sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-320,right:320,top:320,bottom:-320,near:10,far:1200});sun.shadow.bias=-.0008;scene.add(sun);
  const M=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.92,metalness:0,flatShading:true},o));
  const add=(g,m,x,y,z,ry=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry;o.castShadow=true;o.receiveShadow=true;scene.add(o);return o};

  // ---- base plinth with woven edge (sadu stripes) ----
  const base=add(new T.BoxGeometry(620,14,620),M(C.leather),0,-31,10);base.castShadow=false;
  add(new T.BoxGeometry(624,4,624),M(0xD9CBB0),0,-22,10).castShadow=false;
  // city below: low blocks of Amman around the hill
  const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(7);
  const city=M(C.birch),city2=M(0xE9DDC8);
  for(let i=0;i<260;i++){const a=rnd()*Math.PI*2,d=190+rnd()*110;const x=Math.cos(a)*d*1.05,z=Math.sin(a)*d+10;
    if(Math.abs(x)>298||Math.abs(z-10)>298)continue;const h=6+rnd()*16,w=8+rnd()*12;add(new T.BoxGeometry(w,h,w*(.7+rnd()*.6)),rnd()>.5?city:city2,x,-24+h/2,z,rnd()*.4);}
  // ---- the L-shaped hill: stacked terraces ----
  function slab(pts,h,y,mat){const s=new T.Shape(pts.map(p=>new T.Vector2(p[0],-p[1])));const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:3,bevelThickness:2,bevelSegments:1});g.rotateX(-Math.PI/2);return add(g,mat,0,y,0);}
  const L=[[-75,-150],[55,-160],[80,-60],[90,40],[175,60],[185,165],[40,170],[-20,120],[-70,20]];
  slab(L.map(([x,z])=>[x*1.18,z*1.12]),10,-24,M(0xA88B62));
  slab(L.map(([x,z])=>[x*1.08,z*1.05]),14,-14,M(0xBFA47A));
  slab(L,16,0,M(0xD6C29E));
  // paths
  const pathM=M(0xEFE3CC);[[[-10,-110],[0,140]],[[0,40],[120,100]]].forEach(([a,b])=>{const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);add(new T.BoxGeometry(7,1,len),pathM,(a[0]+b[0])/2,16.6,(a[1]+b[1])/2,Math.atan2(dx,dz)).castShadow=false;});
  // trees (pines/olives along paths)
  const leaf=M(C.ever),trunk=M(C.leather);
  [[-50,-60],[-55,60],[-30,95],[70,20],[20,-130],[100,80],[140,140],[-60,-10],[60,-100]].forEach(([x,z])=>{add(new T.CylinderGeometry(.9,1.2,6,5),trunk,x,19,z);add(new T.ConeGeometry(5.5,14,6),leaf,x,29,z);});
  const stoneM=M(C.stone2),wallM=M(0xC9B48F),colM=M(0xEADBC0);
  // ---- monuments ----
  const G={};
  // Great Temple ("Temple of Hercules") — podium + two standing columns + architrave + fallen drums
  G.temple=(()=>{const g=new T.Group();const pod=new T.Mesh(new T.BoxGeometry(27,6,43),stoneM);pod.position.y=3;g.add(pod);
    [[-6,0],[6,0]].forEach(([x])=>{const c=new T.Mesh(new T.CylinderGeometry(1.7,1.9,30,10),colM);c.position.set(x,21,-17);g.add(c);const cap=new T.Mesh(new T.BoxGeometry(5,3,5),colM);cap.position.set(x,37,-17);g.add(cap);});
    const ar=new T.Mesh(new T.BoxGeometry(18,3.5,4),colM);ar.position.set(0,40,-17);g.add(ar);
    for(let i=0;i<7;i++){const d=new T.Mesh(new T.CylinderGeometry(1.8,1.8,4,10),colM);d.rotation.z=Math.PI/2;d.position.set(-10+i*3.5,7.6,8+((i*7)%5));g.add(d);}
    g.traverse(o=>{o.castShadow=o.receiveShadow=true});g.position.set(55,16,92);g.rotation.y=.12;scene.add(g);return g})();
  // temenos courtyard outline
  (()=>{const m=M(0xE6D6B8);const pts=[[20,52],[100,52],[100,140],[20,140]];for(let i=0;i<4;i++){const a=pts[i],b=pts[(i+1)%4];const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);add(new T.BoxGeometry(2.5,4,len),m,(a[0]+b[0])/2,18,(a[1]+b[1])/2,Math.atan2(dx,dz));}})();
  // Temenos gate — semicircular
  G.gate=add(new T.CylinderGeometry(9,9,7,16,1,true,0,Math.PI),wallM,100,19.5,140,Math.PI);G.gate.material.side=T.DoubleSide;
  // colossal statue fragments
  G.hand=add(new T.BoxGeometry(6,4,3),M(0xF2E9DA),30,18,80,.4);
  // Ayyubid watchtower on the southern wall
  G.tower=(()=>{const g=new T.Group();const b=new T.Mesh(new T.BoxGeometry(12,16,10),wallM);b.position.y=8;g.add(b);for(let i=0;i<4;i++){const m=new T.Mesh(new T.BoxGeometry(2.2,2.5,2.2),wallM);m.position.set(-4.5+i*3,17.2,-3.9);g.add(m);const n=m.clone();n.position.z=3.9;g.add(n);}g.traverse(o=>{o.castShadow=o.receiveShadow=true});g.position.set(70,16,152);scene.add(g);return g})();
  // Museum (1951) — low modern block
  G.museum=add(new T.BoxGeometry(34,9,20),M(0xF1E8D8),-22,20.5,28,.05);add(new T.BoxGeometry(36,1.2,22),M(0xCFC2AA),-22,25.6,28,.05);
  // sculpture garden
  G.garden=add(new T.BoxGeometry(5,3,2.5),M(0x8C8478),-48,17.5,52);
  // Byzantine church — basilica walls, apse
  G.church=(()=>{const g=new T.Group();const wl=(w,d,x,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,4,d),wallM);m.position.set(x,2,z);g.add(m)};
    wl(22,1.5,0,-12);wl(22,1.5,0,12);wl(1.5,24,-11,0);const ap=new T.Mesh(new T.CylinderGeometry(6,6,4,12,1,true,0,Math.PI),wallM);ap.material=wallM;ap.position.set(11,2,0);ap.rotation.y=-Math.PI/2;g.add(ap);
    for(let i=0;i<4;i++)for(const z of[-4,4]){const c=new T.Mesh(new T.CylinderGeometry(.8,.8,6,8),colM);c.position.set(-7+i*4.5,3,z);g.add(c);}
    g.traverse(o=>{o.castShadow=o.receiveShadow=true});g.position.set(38,16,-24);scene.add(g);return g})();
  // Byzantine houses (SW of church)
  G.houses=(()=>{const g=new T.Group();[[0,0],[7,0],[0,7]].forEach(([x,z])=>{const m=new T.Mesh(new T.BoxGeometry(6,3,6),wallM);m.position.set(x,1.5,z);g.add(m)});g.traverse(o=>{o.castShadow=o.receiveShadow=true});g.position.set(14,16,-4);scene.add(g);return g})();
  // Umayyad mosque — hypostyle
  G.mosque=(()=>{const g=new T.Group();const f=new T.Mesh(new T.BoxGeometry(30,1,22),M(0xE8DBC2));f.position.y=.5;g.add(f);
    for(let i=0;i<6;i++)for(let j=0;j<3;j++){const c=new T.Mesh(new T.CylinderGeometry(.7,.7,6,8),colM);c.position.set(-12.5+i*5,3.5,-6+j*6);g.add(c);}
    g.traverse(o=>{o.castShadow=o.receiveShadow=true});g.position.set(-24,16,-50);scene.add(g);return g})();
  // Audience hall with the reconstructed (1990s) dome
  G.palace=(()=>{const g=new T.Group();const b=new T.Mesh(new T.BoxGeometry(18,13,18),M(0xD8C39E));b.position.y=6.5;g.add(b);
    const d=new T.Mesh(new T.SphereGeometry(8.5,20,10,0,Math.PI*2,0,Math.PI/2),M(C.dome,{flatShading:false,roughness:.6}));d.position.y=13;g.add(d);
    const door=new T.Mesh(new T.BoxGeometry(5,8,1),M(C.leather));door.position.set(0,4,9.1);g.add(door);
    g.traverse(o=>{o.castShadow=o.receiveShadow=true});g.position.set(-8,16,-98);scene.add(g);return g})();
  // colonnaded street north of the hall
  for(let i=0;i<9;i++)for(const x of[-14,-2])add(new T.CylinderGeometry(.8,.8,7,8),colM,x,19.5,-120-i*4.2);
  // Umayyad cistern — circular, 16 m across
  G.cistern=(()=>{const g=new T.Group();const ring=new T.Mesh(new T.TorusGeometry(8,1.3,6,28),wallM);ring.rotation.x=Math.PI/2;ring.position.y=1;g.add(ring);
    const water=new T.Mesh(new T.CircleGeometry(7.2,28),M(C.river,{flatShading:false,roughness:.35}));water.rotation.x=-Math.PI/2;water.position.y=.2;g.add(water);g.traverse(o=>{o.receiveShadow=true});g.position.set(36,16,-80);scene.add(g);return g})();

  // north marker
  (()=>{const g=new T.Group();const s=new T.Shape();s.moveTo(0,-14);s.lineTo(8,10);s.lineTo(0,4);s.lineTo(-8,10);s.lineTo(0,-14);const me=new T.Mesh(new T.ExtrudeGeometry(s,{depth:2,bevelEnabled:false}),M(C.bark));me.rotation.x=Math.PI/2;g.add(me);g.position.set(-270,-17,-250);scene.add(g);})();
  // ---- pins ----
  const pins=(opts.pins||[]).map(p=>{const o=G[p.key];const v=new T.Vector3();o.updateWorldMatrix(true,false);new T.Box3().setFromObject(o).getCenter(v);v.y=new T.Box3().setFromObject(o).max.y+10;
    const el=document.createElement('button');el.type='button';el.className='pin';el.innerHTML=`<b>${p.n}</b>`;el.setAttribute('aria-label',p.label);el.title=p.label;
    el.addEventListener('click',e=>{e.stopPropagation();opts.onPick&&opts.onPick(p.i);focus(o)});host.appendChild(el);return{el,v,o,p}});
  let flyT=null;function focus(o){const v=new T.Vector3();new T.Box3().setFromObject(o).getCenter(v);flyT={from:ctl.target.clone(),to:v,t:0};ctl.autoRotate=false;}
  // ---- loop ----
  const tmp=new T.Vector3();let running=true;
  function frame(){if(!running)return;requestAnimationFrame(frame);
    if(flyT){flyT.t=Math.min(1,flyT.t+.035);const k=1-Math.pow(1-flyT.t,3);ctl.target.lerpVectors(flyT.from,flyT.to,k);if(flyT.t>=1)flyT=null;}
    ctl.update();r.render(scene,cam);
    const w=W(),h=H();pins.forEach(({el,v})=>{tmp.copy(v).project(cam);const vis=tmp.z<1;el.style.transform=`translate(${(tmp.x*.5+.5)*w}px,${(-tmp.y*.5+.5)*h}px) translate(-50%,-100%)`;el.style.opacity=vis?1:0;});}
  frame();
  const ro=new ResizeObserver(()=>{r.setSize(W(),H());cam.aspect=W()/H();cam.updateProjectionMatrix();});ro.observe(host);
  r.domElement.addEventListener('pointerdown',()=>{ctl.autoRotate=false});
  return{focus:i=>{const p=pins.find(q=>q.p.i===i);if(p)focus(p.o)},labels:(fn)=>pins.forEach(q=>{const l=fn(q.p.i);q.el.setAttribute('aria-label',l);q.el.title=l;}),
    reset:()=>{flyT={from:ctl.target.clone(),to:new T.Vector3(10,0,10),t:0};},stop:()=>{running=false}};
};
