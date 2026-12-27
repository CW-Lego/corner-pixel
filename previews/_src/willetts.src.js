import {THREE,clamp,ss,lerp,rng,canvas,tex,makeRenderer,env,wood,run} from './common.js';
/* A block of sirloin, drawn in code, cut by hand into four thicknesses. */
const W=2.7,H=1.42;
const outline=a=>{const c=Math.cos(a),s=Math.sin(a);
  const e=Math.pow(Math.pow(Math.abs(c),2.7)+Math.pow(Math.abs(s),2.7),-1/2.7);
  const bump=1+.045*Math.sin(a*3+.6)+.03*Math.sin(a*5+2)-.09*Math.exp(-Math.pow((a-5.1)/.35,2));
  return[c*e*bump*W/2,s*e*bump*H/2]};
function meat(seed,pal){
  const S=1024,[c,g]=canvas(S,S),R=rng(seed),X=x=>(x/(W*1.12)+.5)*S,Y=y=>(.5-y/(H*1.12))*S;
  g.fillStyle=pal.fat;g.fillRect(0,0,S,S);
  const path=k=>{g.beginPath();for(let i=0;i<=120;i++){const a=i/120*Math.PI*2,[x,y]=outline(a);
      const cap=Math.max(0,Math.sin(a))**.7*pal.cap;const q=k-cap/ (H/2)*.9-.018-.012*Math.sin(a*9+1);g.lineTo(X(x*q),Y(y*q-cap*.12))}g.closePath()};
  path(1);g.save();g.clip();
  const gr=g.createRadialGradient(S*.45,S*.6,40,S*.5,S*.55,S*.6);gr.addColorStop(0,pal.a);gr.addColorStop(1,pal.b);g.fillStyle=gr;g.fillRect(0,0,S,S);
  for(let i=0;i<2600;i++){g.fillStyle=R()<.5?pal.c:pal.b;g.globalAlpha=.07;const x=R()*S,y=R()*S;g.beginPath();g.ellipse(x,y,3+R()*16,1+R()*4,.5+R()*.5,0,7);g.fill()}
  const[lc,lg]=canvas(S,S);{lg.lineCap='round';lg.strokeStyle=pal.vein;lg.fillStyle=pal.vein;}
  const G=lg;
  const vein=(x,y,a,w,n)=>{for(let i=0;i<n;i++){const nx=x+Math.cos(a)*7,ny=y+Math.sin(a)*7*1.4;G.lineWidth=Math.max(.5,w*(.6+.6*R())*(1-i/n*.7));G.globalAlpha=.55+.4*R();
      G.beginPath();G.moveTo(x,y);G.lineTo(nx,ny);G.stroke();x=nx;y=ny;a+=(R()-.5)*.85;if(w>1.4&&R()<.09)vein(x,y,a+(R()<.5?-1:1)*(.6+R()*.7),w*.55,n*.5|0)}};
  for(let i=0;i<pal.n;i++)vein(R()*S,R()*S,.55+(R()-.5)*1.5+(R()<.5?Math.PI:0),1+R()*R()*pal.w,10+R()*30|0);
  for(let i=0;i<pal.n*5;i++){G.globalAlpha=.25+.6*R();G.save();G.translate(R()*S,R()*S);G.rotate(.6+(R()-.5)*1.6);G.beginPath();G.ellipse(0,0,2+R()*R()*pal.w*2.6,.7+R()*pal.w*.35,0,0,7);G.fill();G.restore()}
  g.filter='blur(5px)';g.globalAlpha=.55;g.drawImage(lc,0,0);g.filter='blur(1.3px)';g.globalAlpha=.92;g.drawImage(lc,0,0);g.filter='none';g.strokeStyle=pal.vein;
  if(pal.seam){g.globalAlpha=.95;g.lineWidth=15;g.filter='blur(1.5px)';g.beginPath();g.moveTo(X(.62),Y(.6));g.bezierCurveTo(X(.5),Y(.2),X(.95),Y(-.1),X(.7),Y(-.7));g.stroke();g.filter='none'}
  g.restore();g.globalAlpha=.5;g.strokeStyle=pal.skin;g.lineWidth=3;path(1);g.stroke();g.globalAlpha=1;return tex(c)}
const BEEF={fat:'#ecd3bd',a:'#a8262d',b:'#7d1620',c:'#c4444a',vein:'#f1d3c8',skin:'#d9a99a',cap:.15,n:120,w:9,seam:1};
const PORK={fat:'#f7ebe2',a:'#e09a92',b:'#cf7f79',c:'#eebbb2',vein:'#fbe9e1',skin:'#e6b9ad',cap:.24,n:46,w:6,seam:1};
/* slab with enough vertices to drape */
function slab(t,wave,seed){
  const RI=9,SE=72,pos=[],uv=[],idx=[],mor=[],R=rng(seed),p1=R()*6,p2=R()*6;
  const w=(x,y)=>wave*(Math.sin(x*2.6+p1)*.6+Math.sin(y*4.2+x*1.3+p2)*.4);
  const put=(x,y,z)=>{pos.push(x,y,z);uv.push(x/(W*1.12)+.5,y/(H*1.12)+.5);mor.push(x,y,z+w(x,y))};
  for(const z of[t,0]){for(let r=0;r<=RI;r++)for(let s=0;s<SE;s++){const[x,y]=outline(s/SE*Math.PI*2),k=Math.max(.001,r/RI);const q=r===RI?1:k;put(x*q,y*q,z+(r===RI?(z?-1:1)*Math.min(t*.3,.02):0))}}
  const N=(RI+1)*SE;
  for(let f=0;f<2;f++)for(let r=0;r<RI;r++)for(let s=0;s<SE;s++){const a=f*N+r*SE+s,b=f*N+r*SE+(s+1)%SE,c=a+SE,d=b+SE;f?idx.push(a,b,c,b,d,c):idx.push(a,c,b,b,c,d)}
  const e0=pos.length/3;for(const f of[0,1])for(let s=0;s<SE;s++){const i=(f*N+RI*SE+s)*3;const x=pos[i],y=pos[i+1];put(x,y,pos[i+2]);const j=uv.length-2;uv[j]=.5+(uv[j]-.5)*.985;uv[j+1]=.5+(uv[j+1]-.5)*.985}
  for(let s=0;s<SE;s++){const a=e0+s,b=e0+(s+1)%SE,c=a+SE,d=b+SE;idx.push(a,c,b,b,c,d)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const m=g.clone();m.setAttribute('position',new THREE.Float32BufferAttribute(mor,3));m.computeVertexNormals();
  g.morphAttributes.position=[m.attributes.position];g.morphAttributes.normal=[m.attributes.normal];return g}
const flesh=map=>new THREE.MeshPhysicalMaterial({map,bumpMap:map,bumpScale:1.1,roughness:.55,clearcoat:.22,clearcoatRoughness:.4,envMapIntensity:.7,side:THREE.DoubleSide});
function knife(){const k=new THREE.Group(),s=new THREE.Shape();s.moveTo(-2.05,.40);s.quadraticCurveTo(-1.9,.05,-1.35,0);s.lineTo(1.75,0);s.lineTo(1.75,.44);s.lineTo(-2.0,.44);s.closePath();
  const b=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.02,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),new THREE.MeshStandardMaterial({color:'#dfe5e8',metalness:1,roughness:.2}));
  const f=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.22,24).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:'#c9a045',metalness:1,roughness:.3}));f.position.set(1.85,.24,.01);
  const h=new THREE.Mesh(new THREE.CylinderGeometry(.14,.12,1.35,24).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:'#2b1712',roughness:.55}));h.position.set(2.62,.24,.01);
  k.add(b,f,h);k.traverse(o=>o.castShadow=true);return k}
function lights(scene,q=2048){const k=new THREE.DirectionalLight('#fff0dd',3.1);k.position.set(-3.2,6,2.2);k.castShadow=true;k.shadow.mapSize.set(q,q);k.shadow.radius=6;k.shadow.bias=-.0006;k.shadow.normalBias=.012;
  const c=k.shadow.camera;c.left=-4;c.right=4;c.top=4;c.bottom=-4;c.far=16;scene.add(k,k.target);const r=new THREE.DirectionalLight('#ffb9a0',1.1);r.position.set(4,2.5,-4);scene.add(r);return k}

export const T=[.026,.05,.085,.15];
function hero(){
  const cv=document.getElementById('scene'),section=document.getElementById('cuts');
  const r=makeRenderer(cv),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.1,60);
  scene.background=new THREE.Color('#4a1318');scene.fog=new THREE.Fog('#4a1318',8.5,17);env(r,scene,.42);r.toneMappingExposure=1.02;
  const key=lights(scene,innerWidth<700?1024:2048);
  const table=new THREE.Mesh(new THREE.PlaneGeometry(60,60).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#3d0e13',roughness:.9}));table.position.y=-.24;table.receiveShadow=true;scene.add(table);
  const wt=wood('#dcbd92','#8a5a2c',7);wt.rotation=0;
  const board=new THREE.Mesh(new THREE.BoxGeometry(4.3,.24,8.4),new THREE.MeshStandardMaterial({map:wt,roughness:.72}));board.position.set(0,-.12,-.7);board.receiveShadow=board.castShadow=true;scene.add(board);
  const maps=[meat(11,BEEF),meat(29,BEEF),meat(47,BEEF)],mats=maps.map(flesh);
  const block=new THREE.Mesh(slab(4.6,0,1),mats[0]);block.castShadow=block.receiveShadow=true;scene.add(block);
  const slices=[];for(let i=0;i<12;i++){const t=T[i/3|0],m=new THREE.Mesh(slab(t,[.075,.05,.026,.01][i/3|0],i+3),mats[i%3]);m.castShadow=m.receiveShadow=true;m.morphTargetInfluences=[0];m.frustumCulled=false;scene.add(m);slices.push(m)}
  const kn=knife();scene.add(kn);
  const A=.10,B=.97,step=(B-A)/12,base=H/2;let asp=1;
  function draw(p){
    const u=clamp((p-A)/step,0,12),k=Math.min(11,Math.floor(u)),f=u>=12?1:u-k,t=T[k/3|0];
    /* block feeds forward by one slice between cuts */
    block.position.set(0,base,-4.6);
    slices.forEach((m,i)=>{const c=i/3|0,j=i%3,ti=T[c];let local=u-i;
      if(local<=0){m.visible=i===k||(i===k+1&&f>.86);const feed=i===k?1:ss(.86,1,f);m.position.set(0,base,lerp(-ti-.001,.001,feed));m.rotation.set(0,0,0);m.morphTargetInfluences[0]=0;if(i!==k)m.visible=feed>0;return}
      m.visible=true;const tip=ss(.40,.80,local);const ang=tip*Math.PI/2*(1-.0);
      /* pivot on the lower edge, then settle on the board overlapping the slice before */
      const land=[1.42,1.0,.58][j],y=[0,1,2][j]*ti*1.1+.012+[.075,.05,.026,.01][c];const lean=j?-.055-.02*ti:0;
      const z0=lerp(.004,land,ss(.46,.86,local)),lift=Math.sin(tip*Math.PI)*.10;
      const a=ang+lean*ss(.6,.9,local);
      m.rotation.set(a,0,lerp(0,[.05,-.04,.03][j],tip));
      m.position.set([.05,-.06,.03][j]*tip,Math.cos(a)*base+y*tip+lift+(j?.075*tip:0),z0+Math.sin(a)*base);
      m.morphTargetInfluences[0]=ss(.5,.92,local);
      /* the finished portion is carried away before the next cut starts */
      const done=u-(c*3+3);if(c<3&&done>-.06){const o=ss(-.06,.34,done);m.position.x+=o*6.2;m.position.y+=Math.sin(o*Math.PI)*.35;m.visible=o<.995}
    });
    const down=ss(.04,.40,f),up=ss(.44,.72,f),idle=u<=0?1:0;
    const y=lerp(2.05,.0,down)+up*2.05;kn.visible=u<12;
    kn.position.set(lerp(.75,-.35,ss(.06,.4,f))+up*1.1+idle*.0,y+(u>=12?3:0),t*.0+.004-.02);
    kn.rotation.set(0,0,lerp(-.10,.0,down)-up*.1);
    if(u<=0){const q=ss(0,A,p);kn.position.set(lerp(1.9,.75,q),lerp(2.5,2.05,q),-.016);kn.rotation.z=-.16+.06*q}
    if(u>=12)kn.visible=false;
    const o=(p-.5)*.34,d=asp<.8?12.2:asp<1.2?7.8:6.9,q=ss(0,.12,p);
    cam.position.set(Math.sin(o-.10)*d*.72,lerp(2.5,4.1,q)*(asp<.8?1.25:1),Math.cos(o)*d*.80);cam.lookAt(0,lerp(.55,.25,q),lerp(.1,.72,q));
    r.render(scene,cam);window.onScene&&window.onScene(p,u)}
  run({section,canvas:cv,renderer:r,draw,resize(w,h){asp=w/h;cam.aspect=asp;cam.clearViewOffset();
    if(asp>=1.2)cam.setViewOffset(w,h,-w*.17,0,w,h);else cam.setViewOffset(w,h,0,h*(asp<.8?.13:.08),w,h);cam.updateProjectionMatrix()}})}

/* product pictures, rendered once with the same models */
function still(kind){
  const cv=document.getElementById('scene'),r=makeRenderer(cv),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(27,1.25,.1,40);
  r.setPixelRatio(1);r.setSize(1000,800,false);scene.background=new THREE.Color('#d3dadd');env(r,scene,.38);lights(scene);r.toneMappingExposure=.74;
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(40,40).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#d6dde0',roughness:.8}));fl.position.y=-.1;fl.receiveShadow=true;scene.add(fl);
  const sl=new THREE.Mesh(new THREE.BoxGeometry(4.4,.1,3.3),new THREE.MeshStandardMaterial(/dorayaki|chashu|dice/.test(kind)?{map:wood('#dcbd92','#8a5a2c',5),roughness:.7}:{color:'#2c2f33',roughness:.62}));sl.position.y=-.05;sl.castShadow=sl.receiveShadow=true;scene.add(sl);
  const add=m=>{m.castShadow=m.receiveShadow=true;scene.add(m);return m},R=rng(kind.length*77);
  const lay=(pal,t,wave,n)=>{const G=new THREE.Group();G.rotation.y=.42;scene.add(G);for(let i=0;i<n;i++){const m=add(new THREE.Mesh(slab(t,wave,i*9+2),flesh(meat(60+i*13,pal))));G.add(m);m.morphTargetInfluences=[1];m.scale.set(.98,1.02,1);
      m.rotation.set(Math.PI/2-(i?.13+t*.5:0),0,[.04,-.05,.03,-.03][i]);m.position.set([.06,-.07,.05,-.04][i],.02+wave+t+i*(t*.9+.012)+(i?.07:0),(n-1)*.27-i*.54)}};
  if(kind==='beef-shabu')lay(BEEF,.026,.085,4);if(kind==='beef-suki')lay(BEEF,.05,.055,4);if(kind==='beef-yaki')lay(BEEF,.17,.012,3);
  if(kind==='pork-shabu')lay(PORK,.026,.085,4);if(kind==='pork-shoga')lay(PORK,.075,.03,4);if(kind==='chashu'){const m=add(new THREE.Mesh(slab(2.1,0,5),flesh(meat(88,PORK))));m.scale.set(.8,.95,1);m.position.set(-.35,.68,-1.25);m.rotation.y=.5}
  if(kind==='dice'){const[c,g]=canvas(256,256);const bands=['#f7ebe2','#d98f87','#f5e4da','#cf7c75','#f3ded3'];let y=0;[.2,.24,.14,.28,.14].forEach((h,i)=>{g.fillStyle=bands[i];g.fillRect(0,y*256,256,h*256+1);y+=h});
    const q=rng(4);for(let i=0;i<500;i++){g.globalAlpha=.15;g.fillStyle=q()<.5?'#fff':'#b86a63';g.fillRect(q()*256,q()*256,q()*20,2)}const m=new THREE.MeshPhysicalMaterial({map:tex(c),roughness:.45,clearcoat:.3});
    for(let i=0;i<19;i++){const ring=i<10?0:i<16?1:2,a=i*2.4,rad=[1.15,.62,.18][ring]*(.75+.3*R());const b=add(new THREE.Mesh(new THREE.BoxGeometry(.52,.5,.52,4,4,4),m));b.position.set(Math.cos(a)*rad*1.15,.25+ring*.42,Math.sin(a)*rad*.8);b.rotation.set((R()-.5)*.5*ring,R()*3,(R()-.5)*.5*ring)}}
  if(kind==='dorayaki'){const prof=[];for(let i=0;i<=14;i++){const a=i/14*Math.PI/2;prof.push(new THREE.Vector2(Math.cos(a)*.72,Math.sin(a)*.25))}
    const top=new THREE.MeshStandardMaterial({color:'#8c4a1e',roughness:.6}),edge=new THREE.MeshStandardMaterial({color:'#e2b266',roughness:.8});
    const one=()=>{const g=new THREE.Group();for(const s of[1,-1]){const d=new THREE.Mesh(new THREE.LatheGeometry(prof,56),top);d.scale.y=s;d.position.y=s*.075;top.side=THREE.DoubleSide;const e=new THREE.Mesh(new THREE.TorusGeometry(.70,.055,14,60).rotateX(Math.PI/2),edge);e.position.y=s*.085;g.add(d,e)}
      const f=new THREE.Mesh(new THREE.CylinderGeometry(.66,.66,.13,48),new THREE.MeshStandardMaterial({color:'#4a1a18',roughness:.7}));g.add(f);g.traverse(o=>{o.castShadow=o.receiveShadow=true});scene.add(g);return g};
    const a=one();a.position.set(-.85,.33,.1);const b=one();b.position.set(.72,.33,.25);const c=one();c.position.set(.05,.80,-.35);c.rotation.set(.42,0,.12)}
  cam.position.set(.4,6.3,6.2);cam.lookAt(0,.05,.05);r.render(scene,cam);window.__done=true}
if(window.__still)still(window.__still);else try{hero()}catch(e){document.documentElement.classList.add('nogl');console.warn(e)}
