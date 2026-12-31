// Corner Pixel: shared 3D hero object for preview pages.
// Usage: import {mount} from '../_3d/hero3d.js'; mount({kind:'ring', ...options});
import * as THREE from 'three';
import {RoomEnvironment} from './RoomEnvironment.js';
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js';

const css = (n, d) => (getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d);
const col = (c) => new THREE.Color(c);
const std = (c, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({color: col(c), roughness: .6, metalness: 0}, o));
const metal = (c, r = .18) => new THREE.MeshPhysicalMaterial({color: col(c), metalness: 1, roughness: r, clearcoat: .3, clearcoatRoughness: .2});
const glass = (c = '#ffffff', o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({color: col(c), metalness: 0, roughness: .02, transmission: 1, thickness: .3, ior: 1.5, transparent: true}, o));
const fabric = (c) => new THREE.MeshPhysicalMaterial({color: col(c), roughness: .92, sheen: 1, sheenRoughness: .6, sheenColor: col(c).lerp(new THREE.Color('#ffffff'), .35)});
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); return o; };
const rbox = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 4, r);
function rand(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

const B = {};

B.ring = (o) => {
  const g = new THREE.Group();
  const m = metal(o.metal || '#e6c47c', .16);
  g.add(mesh(new THREE.TorusGeometry(1, .13, 48, 160), m));
  g.add(mesh(new THREE.CylinderGeometry(.2, .12, .22, 24), m, 0, 1.16, 0));
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * Math.PI * 2 + Math.PI / 4;
    const p = mesh(new THREE.CylinderGeometry(.025, .03, .42, 10), m, Math.cos(a) * .22, 1.38, Math.sin(a) * .22);
    p.rotation.z = -Math.cos(a) * .25; p.rotation.x = Math.sin(a) * .25; g.add(p);
  }
  const prof = [[.001, -.32], [.34, 0], [.36, .04], [.22, .2], [.001, .2]].map(v => new THREE.Vector2(...v));
  const gem = new THREE.MeshPhysicalMaterial({color: col(o.gem || '#ffffff'), roughness: 0, transmission: 1, thickness: .6, ior: 2.42, dispersion: 5, envMapIntensity: 2.2, flatShading: true});
  g.add(mesh(new THREE.LatheGeometry(prof, 16), gem, 0, 1.5, 0));
  g.rotation.x = .35; g.position.y = -.35;
  return {obj: g, size: 1.9};
};

B.jar = (o) => {
  const g = new THREE.Group();
  const prof = [[0, 0], [.85, 0], [.95, .1], [.95, 1.9], [.75, 2.1], [.7, 2.3], [0, 2.3]].map(v => new THREE.Vector2(...v));
  const jar = mesh(new THREE.LatheGeometry(prof, 48), glass('#ffffff', {thickness: .15, side: THREE.DoubleSide, opacity: .9}));
  g.add(jar);
  g.add(mesh(new THREE.CylinderGeometry(.8, .8, .28, 48), std(o.a, {roughness: .35}), 0, 2.42, 0));
  const r = rand(7), cols = [o.a, o.b, '#ffd24a', '#7ad66a', '#ff8a3d', '#ffffff'];
  for (let i = 0; i < 70; i++) {
    const rr = Math.sqrt(r()) * .72, a = r() * Math.PI * 2, y = .15 + r() * 1.55;
    const c = cols[i % cols.length];
    const geo = i % 3 === 0 ? new THREE.CapsuleGeometry(.07, .18, 4, 8) : new THREE.SphereGeometry(.11 + r() * .05, 16, 12);
    const s = mesh(geo, std(c, {roughness: .25, clearcoat: 1}), Math.cos(a) * rr, y, Math.sin(a) * rr);
    s.rotation.set(r() * 3, r() * 3, r() * 3); g.add(s);
  }
  g.position.y = -1.2;
  return {obj: g, size: 2.4};
};

B.bed = (o) => {
  const g = new THREE.Group();
  const base = fabric(o.a), white = std('#f6f3ee', {roughness: .85, sheen: .6, sheenColor: col('#ffffff')});
  g.add(mesh(rbox(2.6, .5, 3.4, .08), base, 0, .45, 0));
  for (const x of [-1.15, 1.15]) for (const z of [-1.55, 1.55]) g.add(mesh(new THREE.CylinderGeometry(.06, .06, .22, 12), metal('#c8c8c8', .3), x, .11, z));
  g.add(mesh(rbox(2.5, .42, 3.3, .16), white, 0, .92, 0));
  const head = mesh(rbox(2.8, 1.5, .25, .1), base, 0, 1.2, -1.75); g.add(head);
  for (let i = 0; i < 5; i++) g.add(mesh(new THREE.BoxGeometry(.03, 1.2, .02), fabric(new THREE.Color(o.a).multiplyScalar(.8).getStyle()), -1.1 + i * .55, 1.2, -1.62));
  for (const x of [-.6, .6]) { const p = mesh(rbox(1.0, .26, .55, .12), white, x, 1.26, -1.25); p.rotation.x = -.25; g.add(p); }
  const throwB = mesh(rbox(2.56, .06, .9, .03), fabric(o.b), 0, 1.15, .95); g.add(throwB);
  g.rotation.y = .7; g.position.y = -.75;
  return {obj: g, size: 2.6, swing: true};
};

B.sofa = (o) => {
  const g = new THREE.Group(), f = fabric(o.a), leg = std('#5a3b22', {roughness: .5});
  const seats = o.single ? 1 : 3, w = seats * 1.0 + .6;
  g.add(mesh(rbox(w, .45, 1.4, .1), f, 0, .55, 0));
  for (let i = 0; i < seats; i++) {
    const x = (i - (seats - 1) / 2) * 1.0;
    g.add(mesh(rbox(.96, .28, 1.15, .12), f, x, .92, .1));
    const b = mesh(rbox(.96, .8, .3, .14), f, x, 1.35, -.48); b.rotation.x = -.12; g.add(b);
  }
  for (const s of [-1, 1]) g.add(mesh(rbox(.32, .75, 1.4, .14), f, s * (w / 2 - .16), .85, 0));
  for (const x of [-w / 2 + .15, w / 2 - .15]) for (const z of [-.55, .55]) g.add(mesh(new THREE.CylinderGeometry(.05, .035, .32, 12), leg, x, .16, z));
  if (!o.single) { const c = mesh(rbox(.55, .5, .14, .12), fabric(o.b), -.9, 1.25, -.25); c.rotation.set(-.2, .3, .1); g.add(c); }
  g.rotation.y = -.45; g.position.y = -.85;
  return {obj: g, size: o.single ? 1.7 : 2.6, swing: true};
};

B.plant = (o) => {
  const g = new THREE.Group();
  const prof = [[0, 0], [.55, 0], [.62, .05], [.8, 1.0], [.9, 1.02], [.9, 1.15], [.82, 1.15], [.8, 1.1], [0, 1.1]].map(v => new THREE.Vector2(...v));
  g.add(mesh(new THREE.LatheGeometry(prof, 48), std('#b8643c', {roughness: .85})));
  g.add(mesh(new THREE.CylinderGeometry(.78, .78, .05, 40), std('#3a2a1e', {roughness: 1}), 0, 1.08, 0));
  const r = rand(11), leafM = std(o.leaf || '#3f7a3a', {roughness: .55, side: THREE.DoubleSide});
  const leafG = new THREE.SphereGeometry(.5, 20, 12); leafG.scale(.32, .04, 1);
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2 + r() * .4, tilt = .55 + r() * .55, len = .9 + r() * .6;
    const pivot = new THREE.Group(); pivot.position.y = 1.1; pivot.rotation.y = a;
    const l = mesh(leafG, i % 2 ? leafM : std(new THREE.Color(o.leaf || '#3f7a3a').offsetHSL(0, 0, .08).getStyle(), {roughness: .55, side: THREE.DoubleSide}));
    l.scale.setScalar(len); l.position.set(0, .35 * len, .42 * len); l.rotation.x = -tilt;
    pivot.add(l); g.add(pivot);
  }
  if (o.flowers) {
    for (let i = 0; i < 9; i++) {
      const a = r() * Math.PI * 2, rr = .25 + r() * .55;
      const cl = new THREE.Group(); cl.position.set(Math.cos(a) * rr, 1.75 + r() * .55, Math.sin(a) * rr);
      for (let k = 0; k < 6; k++) cl.add(mesh(new THREE.SphereGeometry(.09, 12, 10), std(o.flowers, {roughness: .5}), (r() - .5) * .22, (r() - .5) * .16, (r() - .5) * .22));
      g.add(cl);
    }
  }
  g.position.y = -1.25;
  return {obj: g, size: 2.4};
};

B.pie = (o) => {
  const g = new THREE.Group(), crust = std('#d79a4e', {roughness: .7}), dark = std('#a8692e', {roughness: .75});
  const prof = [[0, 0], [1.05, 0], [1.25, .45], [1.35, .5], [0, .5]].map(v => new THREE.Vector2(...v));
  g.add(mesh(new THREE.LatheGeometry(prof, 64), std('#8a7f72', {roughness: .35})));
  const top = new THREE.SphereGeometry(1.25, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2); top.scale(1, .34, 1);
  g.add(mesh(top, crust, 0, .5, 0));
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; const c = mesh(new THREE.SphereGeometry(.11, 10, 8), i % 2 ? crust : dark, Math.cos(a) * 1.24, .54, Math.sin(a) * 1.24); c.scale.set(1, .7, 1.4); c.rotation.y = -a; g.add(c); }
  for (let i = 0; i < 3; i++) { const s = mesh(new THREE.BoxGeometry(.06, .02, .35), dark, 0, .86, 0); s.rotation.y = i * Math.PI / 3; g.add(s); }
  g.rotation.x = .75; g.position.y = -.3;
  return {obj: g, size: 2.6, swing: true};
};

B.gift = (o) => {
  const g = new THREE.Group(), box = std(o.a, {roughness: .45, clearcoat: .5}), rib = std(o.b, {roughness: .3, metalness: .2, sheen: 1});
  g.add(mesh(rbox(1.6, 1.3, 1.6, .04), box, 0, .65, 0));
  g.add(mesh(rbox(1.72, .3, 1.72, .04), box, 0, 1.38, 0));
  g.add(mesh(new THREE.BoxGeometry(.22, 1.56, 1.74), rib, 0, .78, 0));
  g.add(mesh(new THREE.BoxGeometry(1.74, 1.56, .22), rib, 0, .78, 0));
  for (const s of [-1, 1]) { const t = mesh(new THREE.TorusGeometry(.28, .08, 12, 32), rib, s * .3, 1.75, 0); t.rotation.set(0, Math.PI / 2, s * .6); t.scale.set(1, 1, .7); g.add(t); }
  g.add(mesh(new THREE.SphereGeometry(.12, 16, 12), rib, 0, 1.6, 0));
  g.rotation.y = .5; g.position.y = -1.0;
  return {obj: g, size: 2.2, swing: true};
};

B.key = (o) => {
  const g = new THREE.Group(), m = metal(o.metal || '#c9a24a', .22);
  const bow = mesh(new THREE.TorusGeometry(.45, .12, 20, 64), m, 0, 1.1, 0); g.add(bow);
  g.add(mesh(new THREE.CylinderGeometry(.09, .09, 2.1, 20), m, 0, -.15, 0));
  g.add(mesh(new THREE.CylinderGeometry(.16, .16, .14, 20), m, 0, .55, 0));
  for (const [y, w] of [[-.85, .45], [-1.05, .32], [-.65, .25]]) g.add(mesh(new THREE.BoxGeometry(w, .14, .08), m, w / 2, y, 0));
  g.rotation.z = .5;
  return {obj: g, size: 2.4};
};

B.handle = (o) => {
  const g = new THREE.Group(), m = metal(o.metal || '#cfa65a', .2);
  g.add(mesh(rbox(.5, 1.9, .08, .04), m, 0, 0, -.05));
  const rose = mesh(new THREE.CylinderGeometry(.24, .26, .12, 32), m, 0, .55, .06); rose.rotation.x = Math.PI / 2; g.add(rose);
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, .55, .1), new THREE.Vector3(0, .55, .45), new THREE.Vector3(.35, .55, .55), new THREE.Vector3(1.6, .5, .55)]);
  g.add(mesh(new THREE.TubeGeometry(curve, 40, .09, 16, false), m));
  g.add(mesh(new THREE.SphereGeometry(.1, 16, 12), m, 1.6, .5, .55));
  const ke = mesh(new THREE.CylinderGeometry(.12, .12, .1, 24), m, 0, -.6, .02); ke.rotation.x = Math.PI / 2; g.add(ke);
  g.add(mesh(new THREE.BoxGeometry(.06, .2, .1), std('#1a1a1a'), 0, -.6, .06));
  g.rotation.y = .35; g.position.x = -.4;
  return {obj: g, size: 2.2, swing: true};
};

B.yarn = (o) => {
  const g = new THREE.Group(), m = std(o.a, {roughness: .95, sheen: 1, sheenColor: col('#ffffff')});
  g.add(mesh(new THREE.SphereGeometry(.92, 32, 24), m));
  const r = rand(5);
  for (let i = 0; i < 26; i++) {
    const axis = new THREE.Vector3(r() - .5, r() - .5, r() - .5).normalize(), pts = [];
    const u = new THREE.Vector3(1, 0, 0).cross(axis).normalize(), v = axis.clone().cross(u);
    for (let k = 0; k <= 64; k++) { const t = k / 64 * Math.PI * 2; pts.push(u.clone().multiplyScalar(Math.cos(t)).add(v.clone().multiplyScalar(Math.sin(t))).multiplyScalar(.97)); }
    g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 80, .035, 6, true), m));
  }
  const tail = new THREE.CatmullRomCurve3([new THREE.Vector3(.6, -.7, .4), new THREE.Vector3(1.2, -1.0, .6), new THREE.Vector3(1.8, -.95, .2), new THREE.Vector3(2.3, -1.05, .5)]);
  g.add(mesh(new THREE.TubeGeometry(tail, 40, .035, 6, false), m));
  const needle = std(o.b, {roughness: .3});
  for (const s of [-1, 1]) { const n = mesh(new THREE.CylinderGeometry(.04, .04, 2.6, 12), needle, s * .15, .2, .1); n.rotation.z = s * .7; g.add(n); g.add(mesh(new THREE.SphereGeometry(.09, 12, 10), needle, Math.sin(s * .7) * -1.3 + s * .15, Math.cos(s * .7) * 1.3 + .2, .1)); }
  g.position.y = -.1;
  return {obj: g, size: 2.0};
};

B.bottle = (o) => {
  const g = new THREE.Group();
  const prof = [[0, 0], [.42, 0], [.45, .05], [.45, 1.5], [.4, 1.75], [.16, 2.1], [.15, 2.7], [.17, 2.75], [.17, 2.85], [0, 2.85]].map(v => new THREE.Vector2(...v));
  g.add(mesh(new THREE.LatheGeometry(prof, 48), glass(o.glass || '#1f4a2a', {transmission: .6, roughness: .08, thickness: .5, opacity: 1})));
  g.add(mesh(new THREE.CylinderGeometry(.455, .455, .7, 48, 1, true), std(o.label || '#f4ede0', {roughness: .7, side: THREE.DoubleSide}), 0, .8, 0));
  g.add(mesh(new THREE.CylinderGeometry(.18, .18, .3, 24), std(o.a || '#7a2e2a', {roughness: .5}), 0, 2.72, 0));
  g.position.y = -1.3;
  return {obj: g, size: 2.6};
};

export function mount(opt = {}) {
  const stage = document.getElementById('stage'), zoom = document.getElementById('zoomer'), hero = document.getElementById('top');
  if (!stage || !zoom || !B[opt.kind]) return;
  const a = opt.a || css('--acc', '#555'), b = opt.b || css('--acc2', '#ccc');
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2';
  let renderer;
  try { renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true}); }
  catch (e) { return; }
  zoom.appendChild(canvas);
  document.documentElement.classList.add('has3d');
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 100); cam.position.set(0, .3, 9);
  const key = new THREE.SpotLight(0xfff1d6, 70, 30, .5, .6); key.position.set(3, 6, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xc8d8ff, 2); rim.position.set(-4, 2, -3); scene.add(rim);
  scene.add(new THREE.AmbientLight(0xffffff, .25));
  const built = B[opt.kind](Object.assign({a, b}, opt));
  const holder = new THREE.Group(); holder.add(built.obj); scene.add(holder);
  // soft studio pool of light under the object
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d'), gr = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, 'rgba(255,240,210,.32)'); gr.addColorStop(1, 'rgba(255,240,210,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false}));
  pool.rotation.x = -Math.PI / 2; scene.add(pool);

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let narrow = false, baseX = 0;
  const box = new THREE.Box3().setFromObject(built.obj), bmin = box.min.y, bmax = box.max.y;
  function size() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    narrow = w / h < 1;
    const halfH = Math.tan(15 * Math.PI / 180) * 9, halfW = halfH * cam.aspect;
    const sr = stage.getBoundingClientRect(), word = document.getElementById('word');
    let wordTop = h * .5;
    if (word) { const r = word.getBoundingClientRect(); if (r.height) wordTop = r.top - sr.top + r.height * .1; }
    const hdr = document.querySelector('header'); const hb = hdr ? Math.max(0, hdr.getBoundingClientRect().bottom - sr.top) : h * .12;
    const topLimit = hb + h * (narrow ? .09 : .05), bottomLimit = wordTop - h * .045;
    const avail = Math.max(.2, (bottomLimit - topLimit) / h * 2 * halfH) * .9;
    let s = (narrow ? 1.2 : 1.35) / built.size;
    s = Math.min(s, avail / (bmax - bmin));
    holder.scale.setScalar(s);
    const rad = s * Math.max(box.max.x, -box.min.x, box.max.z, -box.min.z);
    baseX = narrow ? 0 : Math.max(0, Math.min(2.6, halfW * .6, halfW * .94 - rad));
    const worldBottom = (1 - 2 * bottomLimit / h) * halfH + cam.position.y;
    holder.position.y = worldBottom - s * bmin;
    pool.position.y = holder.position.y + s * bmin - .05; pool.scale.setScalar(s * 1.2);
  }
  addEventListener('resize', () => setTimeout(size, 60)); size(); setTimeout(size, 400); setTimeout(size, 1500); if (document.fonts) document.fonts.ready.then(() => setTimeout(size, 50));
  let visible = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(stage);
  const t0 = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const hp = Math.min(1, Math.max(0, scrollY / Math.max(1, hero.offsetHeight - innerHeight)));
    const idle = reduce ? 0 : (now - t0) * .00018;
    holder.rotation.y = built.swing ? Math.sin(idle * 2.2 + hp * Math.PI) * .55 : hp * Math.PI * 1.6 + idle;
    holder.position.x = baseX; pool.position.x = baseX;
    key.position.x = 3 + Math.sin(hp * Math.PI * 2) * 2;
    renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
  window.__hero3d = true;
}
