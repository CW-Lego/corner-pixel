import {THREE,clamp,ss,lerp,rng,makeRenderer,env,run} from './common.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {ConvexGeometry} from 'three/examples/jsm/geometries/ConvexGeometry.js';
/* A round brilliant described by its real facets, then ray traced inside the shader. */
const PL=(()=>{const o=[],D=Math.PI/180,add=(tilt,th,px,py,s)=>{const n=[Math.cos(th)*Math.sin(tilt*D),s*Math.cos(tilt*D),Math.sin(th)*Math.sin(tilt*D)];o.push(new THREE.Vector4(...n,Math.sin(tilt*D)*px+n[1]*py))};
  o.push(new THREE.Vector4(0,1,0,.322));for(let i=0;i<8;i++){const a=i*Math.PI/4;add(34.5,a,1,.02,1);add(20,a+Math.PI/8,.56*Math.cos(Math.PI/8),.322,1);add(40.8,a,1,-.02,-1)}
  for(let i=0;i<16;i++){const a=(i+.5)*Math.PI/8;add(40.5,a,.985,.02,1);add(42.6,a,.985,-.02,-1)}return o})();
const GEM=(()=>{const v=[],N=PL.length,seen=new Set();for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++){const a=PL[i],b=PL[j],c=PL[k];
    const bx=b.y*c.z-b.z*c.y,by=b.z*c.x-b.x*c.z,bz=b.x*c.y-b.y*c.x,d=a.x*bx+a.y*by+a.z*bz;if(Math.abs(d)<1e-5)continue;
    const x=(a.w*bx+(b.z*c.w-b.w*c.z)*0+a.y*(b.z*c.w-b.w*c.z)+a.z*(b.w*c.y-b.y*c.w))/d,y=(a.w*by+a.z*(b.x*c.w-b.w*c.x)+a.x*(b.w*c.z-b.z*c.w))/d,z=(a.w*bz+a.x*(b.y*c.w-b.w*c.y)+a.y*(b.w*c.x-b.x*c.w))/d;
    if(PL.every(p=>p.x*x+p.y*y+p.z*z<=p.w+1e-4)){const q=[x,y,z].map(t=>t.toFixed(3)).join();if(!seen.has(q)){seen.add(q);v.push(new THREE.Vector3(x,y,z))}}}
  return new ConvexGeometry(v)})();
const gemMat=(tint='#ffffff')=>new THREE.ShaderMaterial({uniforms:{P:{value:PL},T:{value:new THREE.Color(tint)},E:{value:1.3}},
 vertexShader:`varying vec3 vP,vO;varying mat3 vM;void main(){vP=position;vO=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;vM=mat3(modelMatrix);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`precision highp float;varying vec3 vP,vO;varying mat3 vM;uniform vec4 P[${PL.length}];uniform vec3 T;uniform float E;
 float L(vec3 d,vec3 l,float k){return pow(max(dot(d,normalize(l)),0.),k);}
 vec3 sky(vec3 d){d=normalize(vM*d);float u=d.y*.5+.5;vec3 c=mix(vec3(.05,.07,.13),vec3(.62,.70,.86),smoothstep(.35,.95,u));
  c*=.45+.75*smoothstep(-.15,.25,sin(atan(d.z,d.x)*3.+d.y*2.));
  c+=vec3(1.,.97,.92)*(L(d,vec3(-.5,.8,.5),26.)*2.2+L(d,vec3(.7,.55,.35),90.)*5.+L(d,vec3(-.8,.25,.6),160.)*6.+L(d,vec3(.1,.95,-.3),60.)*3.+L(d,vec3(.3,.35,.95),220.)*7.+L(d,vec3(-.2,.6,-.9),120.)*4.+L(d,vec3(.95,.1,-.2),200.)*5.);return c;}
 void main(){vec3 rd=normalize(vP-vO),N=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(N,rd)>0.)N=-N;float c=-dot(N,rd),F=.17+.83*pow(1.-c,5.);
  vec3 col=sky(reflect(rd,N))*F,d=refract(rd,N,1./2.42),o=vP;vec3 a=vec3(1.-F);
  for(int b=0;b<4;b++){float t=1e3;vec3 n=vec3(0.,1.,0.);for(int i=0;i<${PL.length};i++){float q=dot(P[i].xyz,d);if(q>1e-4){float s=(P[i].w-dot(P[i].xyz,o))/q;if(s<t&&s>1e-4){t=s;n=P[i].xyz;}}}
   o+=d*t;vec3 r=refract(d,-n,2.40);if(dot(r,r)>.01){float k=dot(r,n),f=.17+.83*pow(1.-clamp(k,0.,1.),5.);vec3 g=refract(d,-n,2.425),v=refract(d,-n,2.45);if(dot(v,v)<.01)v=r;if(dot(g,g)<.01)g=r;
     col+=a*(1.-f)*vec3(sky(r).r,sky(g).g,sky(v).b);a*=f;}d=reflect(d,n);}
  col+=a*sky(d)*.35;col=col*T*E;col=col/(1.+col*.28);gl_FragColor=vec4(pow(clamp(col*1.12,0.,1.),vec3(1./2.2)),1.);}`});
const GM=gemMat(),YG=new THREE.MeshStandardMaterial({color:'#edbf68',metalness:1,roughness:.17,envMapIntensity:1.25}),PT=new THREE.MeshStandardMaterial({color:'#e8ebf0',metalness:1,roughness:.13,envMapIntensity:1.2});
const sh=o=>{o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});return o};
const gem=(r,m=GM)=>{const g=new THREE.Mesh(GEM,m);g.scale.setScalar(r);return g};
/* a stone in a claw setting, base at y=0 pointing up */
function setting(r,metal,claws=6){const g=new THREE.Group(),s=gem(r);s.position.y=r*.92;g.add(s);
  for(const[y,q]of[[.62,.70],[.26,.40]]){const t=new THREE.Mesh(new THREE.TorusGeometry(r*q,r*.055,12,48).rotateX(Math.PI/2),metal);t.position.y=r*y;g.add(t)}
  for(let i=0;i<claws;i++){const a=(i+.5)/claws*Math.PI*2,c=Math.cos(a),z=Math.sin(a),p=[[.28,-.05],[.62,.42],[1.0,.88],[1.03,1.0],[.90,1.10]].map(([q,y])=>new THREE.Vector3(c*q*r,y*r,z*q*r));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),14,r*.062,10),metal));const b=new THREE.Mesh(new THREE.SphereGeometry(r*.075,12,10),metal);b.position.copy(p[4]);g.add(b)}return g}
function band(R,w,h,metal){const s=[],n=20;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),q=Math.sin(a);s.push(new THREE.Vector2(R+Math.sign(q)*Math.pow(Math.abs(q),.8)*h/2,Math.sign(c)*Math.pow(Math.abs(c),.6)*w/2))}
  return new THREE.Mesh(new THREE.LatheGeometry(s,140).rotateX(Math.PI/2),metal)}
const ring=(metal=YG,r=.30)=>{const g=new THREE.Group(),b=band(.8,.13,.11,metal),h=setting(r,metal===YG?PT:metal);h.position.y=.83;g.add(b,h);return sh(g)};
const trilogy=()=>{const g=new THREE.Group();g.add(band(.8,.14,.11,PT));[[0,.27],[-.46,.19],[.46,.19]].forEach(([a,r])=>{const p=new THREE.Group(),h=setting(r,PT,4);h.position.y=.83;p.add(h);p.rotation.z=a;g.add(p)});return sh(g)};
const eternity=()=>{const g=new THREE.Group();g.add(band(.8,.20,.10,PT));for(let i=0;i<30;i++){const p=new THREE.Group(),s=gem(.082);s.position.y=.875;p.add(s);p.rotation.z=i/30*Math.PI*2;g.add(p);const q=new THREE.Group();for(const z of[-.075,.075]){const b=new THREE.Mesh(new THREE.SphereGeometry(.020,8,8),PT);b.position.set(0,.885,z);q.add(b)}q.rotation.z=(i+.5)/30*Math.PI*2;g.add(q)}return sh(g)};
const wedding=()=>{const g=new THREE.Group();const a=band(.8,.30,.12,YG);const b=band(.68,.22,.11,PT);b.position.set(.95,-.10,.35);b.rotation.y=.7;g.add(a,b);return sh(g)};
const stud=()=>{const g=new THREE.Group(),s=setting(.36,PT,4);s.rotation.x=Math.PI/2;g.add(s);const p=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.5,10).rotateX(Math.PI/2),PT);p.position.z=-.22;g.add(p);return sh(g)};
function chain(pts,metal,n,r=.026){const c=new THREE.CatmullRomCurve3(pts),g=new THREE.Group(),geo=new THREE.TorusGeometry(r*1.5,r*.42,8,18),im=new THREE.InstancedMesh(geo,metal,n),o=new THREE.Object3D();for(let i=0;i<n;i++){const t=i/(n-1),p=c.getPointAt(t),d=c.getTangentAt(t);o.position.copy(p);o.up.set(0,0,1);o.lookAt(p.clone().add(d));o.rotateZ(i%2?Math.PI/2:0);o.rotateY(Math.PI/2);o.scale.set(1.35,1,1);o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.castShadow=true;g.add(im);return g}
const pendant=()=>{const g=new THREE.Group(),s=setting(.30,YG,4);s.rotation.x=Math.PI/2;s.position.z=-.18;g.add(s);const b=new THREE.Mesh(new THREE.TorusGeometry(.09,.026,12,30),YG);b.position.set(0,.42,-.02);b.rotation.y=Math.PI/2;g.add(b);
  const P=(a)=>a.map(p=>new THREE.Vector3(...p));g.add(chain(P([[0,.46,-.02],[.42,.95,-.02],[.75,1.5,-.02],[.85,2.1,-.02]]),YG,58),chain(P([[0,.46,-.02],[-.42,.95,-.02],[-.75,1.5,-.02],[-.85,2.1,-.02]]),YG,58));return sh(g)};
const tennis=()=>{const g=new THREE.Group(),n=44;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,h=setting(.088,PT,4),p=new THREE.Group();h.rotation.x=Math.PI/2;h.position.z=1.2;p.add(h);p.rotation.y=a;g.add(p)}const w=new THREE.Mesh(new THREE.TorusGeometry(1.2,.022,8,120).rotateX(Math.PI/2),PT);g.add(w);g.scale.set(1.06,1,.92);return sh(g)};
const watch=()=>{const g=new THREE.Group(),st=PT,cy=(r,h,m,y,r2=r)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r2,r,h,80),m);c.position.y=y;g.add(c);return c};cy(.80,.16,st,.10);cy(.80,.06,st,.21,.74);cy(.715,.02,new THREE.MeshPhysicalMaterial({color:'#1c2d5e',roughness:.35,clearcoat:1,metalness:.4}),.235);
  for(let i=0;i<12;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(i%3?.022:.04,.014,i%3?.10:.15),YG),p=new THREE.Group();m.position.set(0,.255,-.59);p.add(m);p.rotation.y=i*Math.PI/6;g.add(p)}
  [[.42,.045,-1.02],[.58,.03,1.05]].forEach(([l,w,a],i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,.014,l),YG),p=new THREE.Group();m.position.z=-l/2+.05;p.position.y=.268+i*.012;p.rotation.y=-a;p.add(m);g.add(p)});cy(.035,.04,YG,.275);const cr=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.12,24).rotateZ(Math.PI/2),st);cr.position.set(.88,.11,0);g.add(cr);
  const le=new THREE.MeshStandardMaterial({color:'#70462c',roughness:.62});for(const s of[-1,1]){const n=16,geo=new THREE.BoxGeometry(.62,.07,1.75,6,1,n),p=geo.attributes.position;for(let i=0;i<p.count;i++){const t=(p.getZ(i)/1.75+.5);p.setX(i,p.getX(i)*lerp(1.05,.82,t));p.setY(i,p.getY(i)+.10-.10*t*t+Math.sin(t*3)*.02)}geo.computeVertexNormals();const m=new THREE.Mesh(geo,le);m.position.set(0,0,s*(.70+.875));if(s<0)m.rotation.y=Math.PI;g.add(m)}return sh(g)};
const VEL=new THREE.MeshPhysicalMaterial({color:'#17265c',roughness:.95,sheen:.7,sheenColor:new THREE.Color('#4a63b8'),sheenRoughness:.45,envMapIntensity:.4}),SAT=new THREE.MeshPhysicalMaterial({color:'#f3eee6',roughness:.55,sheen:.6,sheenColor:new THREE.Color('#fff'),envMapIntensity:.6});
function box(w,hb,hl){const g=new THREE.Group(),rb=(a,b,c,m,x,y,z,r=.09)=>{const o=new THREE.Mesh(new RoundedBoxGeometry(a,b,c,5,Math.min(r,a/2.01,b/2.01,c/2.01)),m);o.position.set(x,y,z);return o};
  g.add(rb(w,hb,w,VEL,0,hb/2,0,.12),rb(w*1.0+.012,.035,w+.012,YG,0,hb-.01,0,.017),rb(w*.88,.26,w*.88,SAT,0,hb-.02,0,.11));
  const lid=new THREE.Group();lid.position.set(0,hb+.012,-w/2);const T=.09,add=(...a)=>lid.add(rb(...a));add(w,T,w,VEL,0,hl-T/2,w/2,.045);add(w-.2,.05,w-.2,SAT,0,hl-T-.02,w/2,.02);
  add(w,hl,T,VEL,0,hl/2,T/2,.045);add(w,hl,T,VEL,0,hl/2,w-T/2,.045);add(T,hl,w,VEL,-w/2+T/2,hl/2,w/2,.045);add(T,hl,w,VEL,w/2-T/2,hl/2,w/2,.045);
  add(w-.18,hl-.12,.03,SAT,0,hl/2,T+.015,.014);add(w-.18,hl-.12,.03,SAT,0,hl/2,w-T-.015,.014);add(.03,hl-.12,w-.18,SAT,-w/2+T+.015,hl/2,w/2,.014);add(.03,hl-.12,w-.18,SAT,w/2-T-.015,hl/2,w/2,.014);g.add(lid);sh(g);g.userData.lid=lid;return g}
function light(scene,small){const k=new THREE.DirectionalLight('#fff6ea',1.55);k.position.set(-3.5,6.5,4);k.castShadow=true;k.shadow.mapSize.setScalar(small?1024:2048);k.shadow.radius=7;k.shadow.bias=-.0004;k.shadow.normalBias=.012;const c=k.shadow.camera;c.left=-5;c.right=5;c.top=5;c.bottom=-5;c.far=20;scene.add(k);const r=new THREE.DirectionalLight('#bcd0ff',.6);r.position.set(4,3,-4);scene.add(r)}
const BG='#cbd7ef';
function hero(){const cv=document.getElementById('scene'),section=document.getElementById('box'),small=innerWidth<700,r=makeRenderer(cv),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.05,60);
  scene.background=new THREE.Color(BG);scene.fog=new THREE.Fog(BG,11,24);env(r,scene,.34);YG.envMap=PT.envMap=scene.environment;r.toneMapping=THREE.NoToneMapping;light(scene,small);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(80,80).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#bccbea',roughness:.95}));fl.receiveShadow=true;scene.add(fl);
  const A=box(2.3,.95,1.68);scene.add(A);const R=ring(YG,.32);scene.add(R);
  const B=box(1.7,.6,.8);B.position.set(2.2,0,-.6);B.rotation.y=-.42;scene.add(B);B.userData.lid.rotation.x=-1.9;const s1=stud(),s2=stud();[s1,s2].forEach((s,i)=>{s.rotation.x=-Math.PI/2+.45;s.position.set(i?.33:-.33,.80,.05);s.scale.setScalar(.8);B.add(s)});
  const C=box(1.7,.6,.8);C.position.set(-2.2,0,-.55);C.rotation.y=.45;scene.add(C);C.userData.lid.rotation.x=-1.9;const pd=pendant();pd.scale.setScalar(.55);pd.rotation.x=-Math.PI/2+.38;pd.position.set(0,.80,.42);C.add(pd);
  let asp=1;function draw(p){const op=ss(.06,.30,p),up=ss(.30,.48,p)*(1-ss(.70,.84,p)),far=ss(.70,.92,p);
    A.userData.lid.rotation.x=-op*1.95;const home=.95+.12+.17;R.position.set(0,home+up*1.9,.05);R.rotation.set(up*.42,.35+p*2.4+up*2.2,up*-.10);
    A.rotation.y=-.35+.35*op;B.visible=C.visible=p>.5;const slide=1-ss(.66,.86,p);B.position.x=2.2+slide*5;C.position.x=-2.2-slide*5;
    const m=asp<.8?1.45:asp<1.2?1.15:1,d=lerp(lerp(lerp(9.6,8.9,op),5.6,up),13*(asp<.8?1.12:1),far)*m,h=lerp(lerp(lerp(2.6,3.4,op),3.7,up),4.1,far),ty=lerp(lerp(lerp(1.25,1.5,op),3.15,up),1.1,far);
    cam.position.set(Math.sin(-.25+p*.5)*d,h,Math.cos(-.25+p*.5)*d);scene.fog.near=d+2.5;scene.fog.far=d+15;cam.lookAt(0,ty+(asp<.8?.45*up:0),0);r.render(scene,cam);window.onScene&&window.onScene(p)}
  const go=()=>run({section,canvas:cv,renderer:r,draw,resize(w,h){asp=w/h;cam.aspect=asp;cam.clearViewOffset();if(asp>=1.2)cam.setViewOffset(w,h,-w*.19,0,w,h);else cam.setViewOffset(w,h,0,h*(asp<.8?.16:.1),w,h);cam.updateProjectionMatrix()}});r.compileAsync(scene,cam).then(go,go)}
function still(k){const cv=document.getElementById('scene'),r=makeRenderer(cv),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(24,1,.05,40);r.setPixelRatio(1);r.setSize(900,900,false);scene.background=new THREE.Color('#d7deec');env(r,scene,.36);YG.envMap=PT.envMap=scene.environment;r.toneMapping=THREE.NoToneMapping;light(scene);
  const f=new THREE.Mesh(new THREE.PlaneGeometry(40,40).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#d5deef',roughness:.9}));f.receiveShadow=true;scene.add(f);let o,y=.86;
  const V={solitaire:()=>ring(YG,.32),trilogy,eternity,wedding,studs:()=>{const g=new THREE.Group();[-1,1].forEach(s=>{const a=stud();a.position.set(s*.52,.0,s*.12);a.rotation.x=-.75;a.rotation.y=s*.12;g.add(a)});y=.5;return g},pendant:()=>{const p=pendant();p.rotation.x=-Math.PI/2+.12;p.position.z=.95;y=.24;const g=new THREE.Group();g.add(p);return g},tennis:()=>{y=.12;return tennis()},watch:()=>{y=.05;const w=watch();w.rotation.y=.5;return w}};
  o=V[k]();o.position.y=y;if(/solitaire|trilogy|eternity|wedding/.test(k)){o.rotation.y=.55;if(k==='wedding')o.position.x=-.62}scene.add(o);
  const L={studs:[4.6,2.6,.5],pendant:[5.4,4.6,.2],tennis:[6.0,4.4,.1],watch:[7.6,6.6,.1]}[k]||[5.9,2.6,.98];cam.position.set(.5,L[1],L[0]);cam.lookAt(0,L[2],0);r.render(scene,cam)}
if(window.__still)still(window.__still);else try{hero()}catch(e){document.documentElement.classList.add('nogl');console.warn(e)}
