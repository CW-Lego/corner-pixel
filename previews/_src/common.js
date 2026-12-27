import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
export { THREE };
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const lerp=(a,b,t)=>a+(b-a)*t;
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]}
export function tex(c,srgb=true){const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
export function makeRenderer(cv,alpha){
  const r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:!!alpha,powerPreference:'high-performance',preserveDrawingBuffer:!!window.__still});
  r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;
  r.toneMapping=THREE.ACESFilmicToneMapping;return r}
export function env(r,scene,i){const p=new THREE.PMREMGenerator(r);scene.environment=p.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=i;p.dispose()}
export function wood(base,dark,seed,w=1024,h=1024){
  const[c,g]=canvas(w,h),R=rng(seed);g.fillStyle=base;g.fillRect(0,0,w,h);
  for(let i=0;i<260;i++){const x=R()*w,a=R()*14+3,p=R()*6;g.strokeStyle=dark;g.globalAlpha=R()*.16+.03;g.lineWidth=R()*3+.4;g.beginPath();
    for(let y=-10;y<=h+10;y+=20)g.lineTo(x+Math.sin(y/h*3+p)*a+Math.sin(y/90+p)*1.5,y);g.stroke()}
  g.globalAlpha=1;return tex(c)}
/* runs a scroll-driven scene: only draws while on screen, eases towards the scroll position */
export function run({section,canvas:cv,renderer,resize,draw,still}){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let p=0,on=true,raf=0,last=-1,W=0,H=0,t0=performance.now();
  const stage=cv.parentElement,off=()=>parseFloat(getComputedStyle(stage).top)||0;
  const target=()=>{const b=section.getBoundingClientRect(),o=off();return clamp((o-b.top)/(b.height-stage.clientHeight))};
  function size(){const w=cv.clientWidth,h=cv.clientHeight;if(w===W&&h===H)return;W=w;H=h;
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,w<700?1.75:2));renderer.setSize(w,h,false);resize(w,h);last=-1}
  function frame(now){raf=0;const dt=Math.min(.05,(now-t0)/1000);t0=now;const t=target();
    p=reduce?t:p+(t-p)*(1-Math.exp(-dt*7));if(Math.abs(t-p)<.0002)p=t;
    if(p!==last){draw(p);last=p}
    if(on&&!document.hidden&&!window.__manual)raf=requestAnimationFrame(frame)}
  const kick=()=>{if(!raf){t0=performance.now();raf=requestAnimationFrame(frame)}};
  new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)kick()}).observe(section);
  addEventListener('resize',()=>{size();kick()});document.addEventListener('visibilitychange',kick);
  size();p=target();draw(p);cv.classList.add('ready');kick();
  window.__set=x=>{on=false;p=x;draw(x)};
}
