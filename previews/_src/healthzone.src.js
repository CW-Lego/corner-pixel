import {THREE,clamp,ss,lerp,rng,canvas,tex,makeRenderer,env,wood,run} from './common.js';
/* Two shelves in a health shop. The sun crosses them, the shop shuts, the lamps come on. */
const M=(o)=>new THREE.MeshStandardMaterial(o),P=o=>new THREE.MeshPhysicalMaterial(o);
const AMBER=()=>P({color:'#8a3a0a',roughness:.16,clearcoat:1,clearcoatRoughness:.08,sheen:0,emissive:'#3a1200',emissiveIntensity:.35});
function label(w,h,bg,fg,big,small,acc){const S=512,[c,g]=canvas(S,Math.round(S*h/w)),H=c.height;g.fillStyle=bg;g.fillRect(0,0,S,H);
  g.fillStyle=acc;g.fillRect(0,H*.80,S,H*.20);g.fillStyle=fg;g.textAlign='center';let f=Math.min(92,H*.27);const ls=big.split('|');
  do{f-=2;g.font=`700 ${f}px "Schibsted Grotesk",sans-serif`}while(Math.max(...ls.map(l=>g.measureText(l).width))>S*(w>.5?.60:.80));
  const y0=H*.40-(ls.length-1)*f*.52;ls.forEach((l,i)=>g.fillText(l,S/2,y0+i*f*1.02+f*.3));const k=Math.min(40,H*.14);g.font=`600 ${k}px "Schibsted Grotesk",sans-serif`;g.fillStyle='#fff';g.fillText(small,S/2,H*.90+k*.35);return tex(c)}
const lathe=(pts,m,n=56)=>new THREE.Mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),n),m);
const wrap=(r,h,y,map,arc=2.7)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,48,1,true,-arc/2,arc),M({map,roughness:.62,side:THREE.DoubleSide}));m.position.y=y;return m};
const cyl=(r,h,y,m,r2=r)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r2,r,h,48),m);o.position.y=y+h/2;return o};
const G=(...a)=>{const g=new THREE.Group();g.add(...a);g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});return g};
const CR='#fbf7ee',INK='#123b3d',TEAL='#0b7f83',OR='#e8651a';
const pills=(r,h,big,small,acc)=>()=>G(lathe([[0,0],[r*.94,0],[r,.03],[r,h*.70],[r*.97,h*.76],[r*.66,h*.84],[r*.66,h*.88],[0,h*.88]],AMBER()),cyl(r*.76,h*.17,h*.84,M({color:'#f4f1ea',roughness:.5})),wrap(r+.006,h*.5,h*.38,label(r*2.7,h*.5,CR,INK,big,small,acc)));
const ITEMS={
 d3:()=>{const r=.19;return G(lathe([[0,0],[r*.95,0],[r,.02],[r,.40],[r*.9,.47],[r*.45,.53],[r*.45,.57],[0,.57]],AMBER()),cyl(.105,.14,.55,M({color:'#1d2b2c',roughness:.5})),lathe([[.06,.68],[.075,.72],[.07,.84],[.045,.90],[0,.91]],M({color:'#26393a',roughness:.6}),24),wrap(r+.006,.29,.22,label(r*2.7,.29,CR,INK,'Vitamin|D3 drops','15 ml',OR)))},
 vitc:pills(.27,.86,'Vitamin C','60 tablets',OR),
 mag:pills(.25,.72,'Magnesium','90 tablets',TEAL),
 cream:()=>{const m=P({color:'#dfeae4',roughness:.35,clearcoat:.4}),g=new THREE.CylinderGeometry(.19,.21,.72,40,14);const p=g.attributes.position;for(let i=0;i<p.count;i++){const k=clamp((p.getY(i)+.36)/.72);p.setZ(i,p.getZ(i)*lerp(1,.06,k*k));p.setX(i,p.getX(i)*lerp(1,1.22,k))}g.computeVertexNormals();const b=new THREE.Mesh(g,m);b.position.y=.52;
   const l=new THREE.Mesh(new THREE.PlaneGeometry(.34,.42),M({map:label(.34,.42,'#dfeae4',INK,'Hand|cream','75 ml',TEAL),roughness:.5}));l.position.set(0,.50,.172);l.rotation.x=-.17;return G(b,cyl(.17,.17,0,M({color:TEAL,roughness:.45})),l)},
 shea:()=>G(lathe([[0,0],[.30,0],[.32,.03],[.32,.26],[.30,.28],[0,.28]],P({color:'#f3efe6',roughness:.25,clearcoat:.6})),cyl(.335,.15,.28,M({color:'#c79b62',roughness:.6})),wrap(.326,.2,.14,label(.95,.2,CR,INK,'Shea butter','200 g',OR),2.9)),
 soap:()=>{const g=new THREE.Group();[['#dfe6d2',0,.05],['#ecd3ba',.17,-.09],['#cfdfe0',.34,.06]].forEach(([c,y,r])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.62,.155,.40),M({color:c,roughness:.7}));b.position.y=y+.08;b.rotation.y=r;const w=new THREE.Mesh(new THREE.BoxGeometry(.26,.159,.404),M({color:CR,roughness:.8}));w.position.copy(b.position);w.rotation.y=r;g.add(b,w)});return G(g)},
 oil:()=>G(lathe([[0,0],[.21,0],[.22,.02],[.22,.60],[.17,.68],[.09,.71],[.09,.75],[0,.75]],AMBER()),cyl(.1,.08,.74,M({color:'#1d2b2c',roughness:.4})),cyl(.025,.14,.82,M({color:'#1d2b2c'})),(()=>{const n=new THREE.Mesh(new THREE.BoxGeometry(.26,.05,.09),M({color:'#1d2b2c',roughness:.4}));n.position.set(-.07,.97,0);return n})(),wrap(.226,.38,.33,label(.6,.38,CR,INK,'Body oil','250 ml',TEAL))),
 tea:()=>G(cyl(.29,.74,0,M({color:'#0f6f6f',roughness:.42,metalness:.25})),cyl(.30,.14,.72,M({color:'#d9a441',metalness:.85,roughness:.32})),wrap(.294,.44,.37,label(.78,.44,CR,INK,'Chamomile|tea','40 bags',OR))),
 honey:()=>G(lathe([[0,0],[.27,0],[.30,.03],[.30,.46],[.26,.53],[.24,.55],[0,.55]],P({color:'#d8850f',roughness:.1,clearcoat:1,emissive:'#7a3a00',emissiveIntensity:.35})),cyl(.26,.13,.54,M({color:'#f4f1ea',roughness:.55})),wrap(.306,.27,.25,label(.82,.27,CR,INK,'Raw honey','340 g',OR))),
 oats:()=>{const b=new THREE.BoxGeometry(.62,.92,.34,6,8,4),p=b.attributes.position;for(let i=0;i<p.count;i++){const k=clamp((p.getY(i)+.46)/.92);p.setZ(i,p.getZ(i)*lerp(1.05,.35,k*k*k));p.setX(i,p.getX(i)*(1-.03*Math.sin(k*9)))}b.computeVertexNormals();const m=new THREE.Mesh(b,M({color:'#c99a63',roughness:.9}));m.position.y=.46;
   const f=new THREE.Mesh(new THREE.BoxGeometry(.60,.12,.17),M({color:'#b98850',roughness:.9}));f.position.y=.95;const l=new THREE.Mesh(new THREE.PlaneGeometry(.44,.42),M({map:label(.44,.42,CR,INK,'Porridge|oats','500 g',TEAL),roughness:.7}));l.position.set(0,.40,.183);l.rotation.x=-.045;return G(m,f,l)}};
const ROWS=[['vitc','d3','mag','oil','cream'],['oats','honey','tea','shea','soap']];
function bag(){const g=new THREE.Group(),k=M({color:'#d3a670',roughness:.92,side:THREE.DoubleSide}),w=1.7,h=1.55,d=.85;
  const pl=(a,b,x,y,z,r)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(a,b),k);m.position.set(x,y,z);m.rotation.y=r;g.add(m)};pl(w,h,0,h/2,d/2,0);pl(w,h+.12,0,h/2+.06,-d/2,0);pl(d,h,-w/2,h/2,0,Math.PI/2);pl(d,h,w/2,h/2,0,Math.PI/2);
  const[c,x]=canvas(512,512);x.fillStyle=TEAL;x.beginPath();x.arc(256,256,250,0,7);x.fill();x.fillStyle='#fff';x.textAlign='center';x.font='700 84px "Schibsted Grotesk",sans-serif';x.fillText('Ready to',256,240);x.fillText('collect',256,332);
  const s=new THREE.Mesh(new THREE.CircleGeometry(.44,56),M({map:tex(c),transparent:true,roughness:.6}));s.position.set(0,.82,d/2+.004);g.add(s);g.traverse(o=>{o.castShadow=o.receiveShadow=true});return g}
const C=(a,b,t)=>new THREE.Color(a).lerp(new THREE.Color(b),t);
function hero(){
  const cv=document.getElementById('scene'),section=document.getElementById('day'),small=innerWidth<700;
  const r=makeRenderer(cv),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,60);env(r,scene,.5);r.toneMappingExposure=.95;
  const wallM=M({color:'#4fa3a0',roughness:.95}),wall=new THREE.Mesh(new THREE.PlaneGeometry(40,24),wallM);wall.position.z=-.62;wall.receiveShadow=true;scene.add(wall);
  const wd=wood('#c4935c','#5f3515',9);wd.rotation=Math.PI/2;wd.center.set(.5,.5);const wm=M({map:wd,roughness:.66});
  const SH=[0,-1.72];for(const y of SH){const s=new THREE.Mesh(new THREE.BoxGeometry(16,.13,1.1),wm);s.position.set(2,y-.065,-.07);s.castShadow=s.receiveShadow=true;scene.add(s)}
  const ct=new THREE.Mesh(new THREE.BoxGeometry(24,.5,3),wm);ct.position.set(0,-4.15,.9);ct.receiveShadow=true;scene.add(ct);
  const items={};ROWS.forEach((row,j)=>row.forEach((k,i)=>{const o=ITEMS[k]();o.position.set((i-2)*.86+(j?.04:0),SH[j],.06);o.rotation.y=[.10,-.06,.04,-.08,.07][i];o.userData.home=o.position.clone();o.userData.ry=o.rotation.y;items[k]=o;scene.add(o)}));
  /* quiet neighbours fill the shelf out to the right and left on wide screens */
  if(!small)[['vitc',2.62,0],['d3',3.3,0],['oats',2.7,1],['honey',3.5,1],['shea',4.2,0],['tea',4.4,1],['mag',5.1,0],['soap',5.3,1]].forEach(([k,x,j])=>{const o=ITEMS[k]();o.position.set(x,SH[j],.04);o.rotation.y=x%.3;scene.add(o)});
  const bg=bag();bg.position.set(0,-3.9,.95);bg.rotation.y=-.14;scene.add(bg);
  const sun=new THREE.DirectionalLight('#fff',3);sun.castShadow=true;sun.shadow.mapSize.setScalar(small?1024:2048);sun.shadow.radius=5;sun.shadow.bias=-.0005;sun.shadow.normalBias=.015;{const c=sun.shadow.camera;c.left=-5;c.right=5;c.top=5;c.bottom=-5;c.near=.5;c.far=22}scene.add(sun,sun.target);
  const bars=new THREE.Group(),bm=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false});[[-1.9,0,.16,9],[0,0,.13,9],[1.9,0,.16,9],[0,1.35,9,.13],[0,-1.5,9,.13],[-5.2,0,5,12],[5.2,0,5,12]].forEach(([x,y,w,h])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,.05),bm);b.position.set(x,y,0);b.castShadow=true;bars.add(b)});scene.add(bars);
  const lamps=SH.map(y=>{const l=new THREE.PointLight('#ffb765',0,6,1.7);l.position.set(0,y+1.42,1.0);scene.add(l);const l2=new THREE.PointLight('#ffb765',0,5,1.8);l2.position.set(2.7,y+1.42,.9);scene.add(l2);return[l,l2]}).flat();
  const down=new THREE.SpotLight('#ffc27a',0,9,.62,.7,1.4);down.position.set(-.3,-.2,3.4);down.target.position.set(0,-3.4,.9);scene.add(down,down.target);
  const rim=new THREE.DirectionalLight('#ffd9b0',0);rim.position.set(3,3,4);scene.add(rim);
  const PICK=[['d3',-.42],['honey',.40],['tea',0]];let asp=1;
  function draw(p){
    const dusk=ss(.20,.46,p),night=ss(.40,.60,p),day=1-dusk;
    const az=lerp(-1.05,.55,ss(0,.5,p)),el=lerp(.72,.20,dusk),v=new THREE.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));
    sun.target.position.set(.2,-.7,0);sun.position.copy(sun.target.position).addScaledVector(v,10);sun.color.copy(night>0?C('#ff8a3c','#7fa6ff',night):C('#fff2df','#ff8a3c',dusk));sun.intensity=lerp(lerp(4.0,3.4,dusk),.28,night);
    bars.position.copy(sun.target.position).addScaledVector(v,3.2);bars.lookAt(sun.position);
    scene.environmentIntensity=lerp(lerp(.62,.34,dusk),.10,night);wallM.color.copy(C('#5fb0ab','#2b7f80',Math.max(dusk*.6,night)));
    lamps.forEach(l=>l.intensity=night*4.6);down.intensity=night*34*ss(.55,.75,p);rim.intensity=night*.22;scene.background=C('#5fb0ab','#0a2e33',night);
    const fall=ss(.60,.72,p);
    PICK.forEach(([k,bx],i)=>{const o=items[k],h=o.userData.home,t=clamp((p-.60-i*.075)/.20);const out=ss(0,.30,t),drop=ss(.28,1,t),q=drop*drop;
      o.position.set(lerp(h.x,bx,ss(.12,.62,t)),h.y+Math.sin(out*Math.PI)*.12+lerp(0,-3.86-h.y+(i===2?.62:.55),q),lerp(h.z,.95+(i===2?-.12:.05),out));o.rotation.set(Math.sin(t*Math.PI)*.35,o.userData.ry+t*Math.PI*2,Math.sin(t*Math.PI)*[.3,-.3,.2][i])});
    const cy=lerp(-.62,-2.95,ss(.62,.90,p)),d=asp<.8?11.6:asp<1.2?8.2:7.9;
    cam.position.set(lerp(-.7,.5,p),cy+lerp(.35,.75,p),d);cam.lookAt(0,cy,0);r.render(scene,cam);window.onScene&&window.onScene(p,night)}
  run({section,canvas:cv,renderer:r,draw,resize(w,h){asp=w/h;cam.aspect=asp;cam.clearViewOffset();if(asp>=1.2)cam.setViewOffset(w,h,-w*.23,0,w,h);else cam.setViewOffset(w,h,0,h*(asp<.8?.17:.1),w,h);cam.updateProjectionMatrix()}});
  document.fonts&&document.fonts.ready.then(()=>{})}
function still(kind){const cv=document.getElementById('scene'),r=makeRenderer(cv,true),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(20,.8,.1,40);r.setPixelRatio(1);r.setSize(720,900,false);r.setClearColor(0,0);env(r,scene,.75);r.toneMappingExposure=.9;
  const k=new THREE.DirectionalLight('#fff3e2',2.4);k.position.set(-3,4,4);k.castShadow=true;k.shadow.bias=-.001;k.shadow.normalBias=.02;scene.add(k);const o=ITEMS[kind]();o.rotation.y=-.12;scene.add(o);
  cam.position.set(0,.72,3.75);cam.lookAt(0,.53,0);r.render(scene,cam)}
const go=()=>{if(window.__still)still(window.__still);else try{hero()}catch(e){document.documentElement.classList.add('nogl');console.warn(e)}};
if(document.fonts&&!window.__still)Promise.race([document.fonts.load('700 40px "Schibsted Grotesk"'),new Promise(r=>setTimeout(r,1500))]).then(go,go);else go();
