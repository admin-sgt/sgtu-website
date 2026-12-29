/** Three instruments, built to scale here from plates, turned profiles and engraving. One unit is ten centimetres. */
import * as THREE from "three";
import { calm, lights, studio, turnable, View } from "./studio";

type P = [number, number];
/** Glass over dark drape: nearly nothing face on, pale and green where the wall is seen edgeways, with the softbox lying over it. */
function clear() {
  const m = new THREE.MeshPhysicalMaterial({ color: "#000", roughness: 0.03, metalness: 0, ior: 1.52, transparent: true, premultipliedAlpha: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: false });
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", `float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.4);vec3 shine=min(totalSpecular,vec3(3.));float body=mix(.05,.62,edge);
      float a=clamp(body+dot(shine,vec3(.33))*.55,0.,1.);gl_FragColor=vec4((mix(vec3(.16,.24,.215),vec3(.42,.56,.51),edge)*body+shine*.6)/a,a);`);
  };
  return m;
}
/** Brushed metal: fine scratches along one direction, as a small tiling texture. */
function brushed(w: number, h: number, along: number) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d")!; g.fillStyle = "#808080"; g.fillRect(0, 0, w, h);
  let r = 7; const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 2600; i++) { g.strokeStyle = `rgba(${rnd() > 0.5 ? "255,255,255" : "0,0,0"},${0.03 + rnd() * 0.07})`; g.lineWidth = 0.5 + rnd() * 0.8; const y = rnd() * h, x = rnd() * w - along; g.beginPath(); g.moveTo(x, y); g.lineTo(x + along * (0.4 + rnd()), y); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
const steel = (rough = 0.3, color = "#a9aeac", repeat = 0.5) => { const t = brushed(512, 512, 300); t.repeat.setScalar(repeat); return new THREE.MeshPhysicalMaterial({ color, metalness: 1, roughness: rough * 1.7, roughnessMap: t, bumpMap: t, bumpScale: 0.35 }); };
const outline = (pts: P[]) => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
const ring = (r: number, x = 0) => new THREE.Path().absarc(x, 0, r, 0, Math.PI * 2, true);
/** A plate cut from an outline, its edges eased. */
function plate(s: THREE.Shape, thick: number, edge: number, m: THREE.Material) {
  const g = new THREE.ExtrudeGeometry(s, { depth: thick - edge * 2, bevelThickness: edge, bevelSize: edge, bevelOffset: -edge, bevelSegments: 5, curveSegments: 64 }); g.translate(0, 0, -thick / 2 + edge); const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o;
}
const curve = (pts: P[]) => { const s = new THREE.Shape(); const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, "catmullrom", 0.5).getPoints(220); s.setFromPoints(c.slice(0, -1).map((p) => new THREE.Vector2(p.x, p.y))); return s; };
const drum = (r: number, h: number, m: THREE.Material, z: number) => { const e = Math.min(h, r) * 0.22, pts = [[0, 0], [r - e, 0], [r - e * 0.3, e * 0.3], [r, e], [r, h - e], [r - e * 0.3, h - e * 0.3], [r - e, h], [0, h]].map(([x, y]) => new THREE.Vector2(x, y)); const o = new THREE.Mesh(new THREE.LatheGeometry(pts, 72), m); o.rotation.x = Math.PI / 2; o.position.z = z; o.castShadow = o.receiveShadow = true; return o; };

/** The scale, engraved: a line to each degree, longer at fives and tens, numbered from 0 to 180 both ways. */
function dial() {
  const n = matchMedia("(max-width: 47.99rem)").matches ? 1024 : 2048, c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d")!, k = n / 2; g.translate(k, k); g.strokeStyle = g.fillStyle = "#101715"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `600 ${n * 0.043}px "Libre Franklin Variable", Arial, sans-serif`;
  for (let d = 0; d < 360; d++) { if (d > 170 && d < 190) continue; const a = (-d * Math.PI) / 180, l = d % 10 === 0 ? 0.15 : d % 5 === 0 ? 0.11 : 0.07; g.lineWidth = n * (d % 10 === 0 ? 0.0026 : 0.0015); g.beginPath(); g.moveTo(Math.cos(a) * k * 0.965, Math.sin(a) * k * 0.965); g.lineTo(Math.cos(a) * k * (0.965 - l), Math.sin(a) * k * (0.965 - l)); g.stroke(); if (d % 20 === 0) { g.save(); g.rotate(a + Math.PI / 2); g.fillText(String(d <= 180 ? d : 360 - d), 0, -k * 0.735); g.restore(); } }
  g.lineWidth = n * 0.0018; for (const r of [0.985, 0.63]) { g.beginPath(); g.arc(0, 0, k * r, 0, Math.PI * 2); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; const m = new THREE.Mesh(new THREE.CircleGeometry(1, 96), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 })); return m;
}

function goniometer() {
  const g = new THREE.Group(), m = steel(0.26), th = 0.055, disc = new THREE.Shape().absarc(0, 0, 1, 0, Math.PI * 2, false); disc.holes.push(ring(0.09));
  const face = plate(disc, th, 0.01, m), marks = dial(); marks.position.z = th / 2 + 0.001;
  const back = new THREE.Shape(); back.moveTo(-0.8, -0.17); back.lineTo(-3.3, -0.17); back.absarc(-3.3, 0, 0.17, -Math.PI / 2, Math.PI / 2, true); back.lineTo(-0.8, 0.17); const fixed = plate(back, th * 0.8, 0.009, m); fixed.position.z = -th * 0.08;
  const s = new THREE.Shape(); s.moveTo(0, -0.17); s.lineTo(3.25, -0.17); s.lineTo(3.5, 0); s.lineTo(3.25, 0.17); s.lineTo(0, 0.17); s.absarc(0, 0, 0.17, Math.PI / 2, Math.PI * 1.5, false);
  const slot = new THREE.Path(); slot.absarc(0.92, 0, 0.075, -Math.PI / 2, Math.PI / 2, false); slot.absarc(0.6, 0, 0.075, Math.PI / 2, Math.PI * 1.5, false); s.holes.push(slot, ring(0.09));
  const arm = new THREE.Group(), blade = plate(s, th, 0.01, m), line = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.009), new THREE.MeshStandardMaterial({ color: "#101715", roughness: 0.7 })); line.position.set(2.2, 0, th / 2 + 0.002); arm.add(blade, line); arm.position.z = th + 0.004; arm.rotation.z = (52 * Math.PI) / 180;
  g.add(face, marks, fixed, arm, drum(0.2, 0.06, steel(0.2, "#b0b5b2"), th * 1.55), drum(0.085, 0.1, steel(0.12, "#dfe2e0"), th * 1.55)); g.position.set(-0.05, -0.55, 0.04); g.userData.parts = [arm]; return g;
}
function blades() {
  const g = new THREE.Group(), m = steel(0.15, "#b4b9b7", 0.35);
  const put = (pts: P[], th: number, x: number, y: number, a: number) => { const b = plate(curve(pts), th, th * 0.42, m); b.position.set(x, y, th / 2 + 0.004); b.rotation.z = a; g.add(b); ((g.userData.parts ??= []) as THREE.Object3D[]).push(b); };
  put([[-1.9, 0.55], [-1.2, 0.12], [0, -0.08], [1.2, 0.12], [1.9, 0.55], [2.0, 0.86], [1.72, 0.92], [1.05, 0.62], [0, 0.46], [-1.05, 0.62], [-1.72, 0.92], [-2.0, 0.86]], 0.1, -0.15, 0.55, 0.1);
  put([[-1.6, -0.16], [-0.6, -0.13], [0.4, -0.13], [1.1, -0.26], [1.66, -0.2], [1.82, 0.08], [1.6, 0.34], [1.05, 0.26], [0.4, 0.13], [-0.6, 0.13], [-1.6, 0.17], [-1.8, 0]], 0.095, -0.45, -0.45, -0.08);
  put([[-0.72, -0.2], [0, -0.3], [0.72, -0.2], [0.86, 0.1], [0.5, 0.26], [0, 0.2], [-0.5, 0.26], [-0.86, 0.1]], 0.095, 1.5, -1.2, 0.3); return g;
}
function cups() {
  const g = new THREE.Group(), glass = clear();
  const wall = (h: number): P[] => [[0.001, h], [0.18, h], [0.34, h * 0.965], [0.47, h * 0.86], [0.535, h * 0.68], [0.54, h * 0.42], [0.515, h * 0.2], [0.53, 0.09], [0.565, 0.045], [0.55, 0.004], [0.51, 0.004], [0.478, 0.05], [0.465, h * 0.2], [0.487, h * 0.42], [0.482, h * 0.66], [0.42, h * 0.82], [0.3, h * 0.905], [0.16, h * 0.93], [0.001, h * 0.93]];
  const cup = (x: number, y: number, k: number, h: number) => { const o = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(wall(h).map(([a, b]) => new THREE.Vector2(a * k, b * k))).getPoints(140).map((p) => new THREE.Vector2(Math.max(0.0005, p.x), p.y)), 120), glass); o.rotation.x = Math.PI / 2; o.position.z = 0.002; o.castShadow = true; const knob = drum(0.13 * k, 0.13 * k, glass, h * k + 0.075 * k), neck = drum(0.075 * k, 0.1 * k, glass, h * k - 0.01); const one = new THREE.Group(); one.position.set(x, y, 0); one.add(o, neck, knob); g.add(one); ((g.userData.parts ??= []) as THREE.Object3D[]).push(one); };
  cup(-1.3, 0.25, 1.28, 1.25); cup(0.2, -0.3, 1, 1.2); cup(1.35, 0.35, 0.78, 1.15); return g;
}
/** What each tool does, as a loop: `t` is in seconds and `rest` holds how every part lay at first. */
type Play = (parts: THREE.Object3D[], rest: { p: THREE.Vector3; r: THREE.Euler }[], t: number) => number | void;
const ease = (u: number) => u * u * (3 - 2 * u), stops = [52, 12, 38, 62, 24];
/** The arm opens to an angle, waits to be read, and goes on to the next. */
const measure: Play = ([arm], _, t) => { const k = t / 2.8, i = Math.floor(k), a = stops[i % stops.length]!, b = stops[(i + 1) % stops.length]!, d = a + (b - a) * ease(Math.min(1, (k - i) / 0.62)); arm!.rotation.z = (d * Math.PI) / 180; return Math.round(d); };
/** One after another the parts are taken up, used and laid down again. */
const inTurn = (each: number, use: (o: THREE.Object3D, r: { p: THREE.Vector3; r: THREE.Euler }, held: number, u: number) => void): Play => (parts, rest, t) => { const k = (t / each) % parts.length; parts.forEach((o, i) => { const u = k - i; use(o, rest[i]!, u > 0 && u < 1 ? Math.min(1, Math.sin(Math.PI * u) * 1.6) : 0, Math.min(1, Math.max(0, u))); }); };
const stroke = inTurn(3.4, (o, { p, r }, held, u) => { const h = ease(held); o.position.set(p.x + Math.sin(u * Math.PI * 4) * 0.2 * h, p.y - 0.12 * h, p.z + 0.26 * h); o.rotation.set(r.x + 0.16 * h, r.y, r.z); });
const lift = inTurn(2.8, (o, { p, r }, held) => { const h = ease(held); o.position.z = p.z + 0.42 * h; o.rotation.set(r.x + 0.1 * h, r.y - 0.13 * h, r.z); });

const tools = {
  goniometer: { make: goniometer, eye: [0, -8.2, 7.0], at: [0.05, 0, 0.1], fov: 18.5, shape: 2.1, base: -8, play: measure },
  blades: { make: blades, eye: [0, -7.4, 5.8], at: [0.1, -0.15, 0.05], fov: 21.5, shape: 1.72, base: 6, play: stroke },
  cups: { make: cups, eye: [0, -9.5, 3.4], at: [0, 0, 0.72], fov: 17, shape: 1.5, base: 0, play: lift },
} as const;

export async function instrument(canvas: HTMLCanvasElement, id: keyof typeof tools, title: string, told?: (n: number) => void) {
  // Built lying on a table with z up; the group stands it in the studio's y-up space.
  const t = tools[id], v = new View(canvas, t.fov), hold = new THREE.Group(), table = new THREE.Group(), up = ([x, y, z]: readonly [number, number, number]) => new THREE.Vector3(x, z, -y), at = up(t.at);
  table.rotation.x = -Math.PI / 2; const tool = t.make(); table.add(tool); hold.add(table); const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: id === "cups" ? 0.13 : 0.4, color: "#0c1c19" })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  v.scene.add(hold, floor, lights(5, at, { key: 2.2, rim: 1.2, shadow: 7 })); v.scene.environment = studio().bench; v.scene.environmentIntensity = 1.15; v.camera.position.copy(up(t.eye)); v.camera.lookAt(at); v.widen(t.shape);
  const hand = turnable(v, hold, (t.base * Math.PI) / 180, { label: title, tilt: 0 }); const parts = tool.userData.parts as THREE.Object3D[], rest = parts.map((o) => ({ p: o.position.clone(), r: o.rotation.clone() }));
  let time = 0, said = -1; const play = () => { const n = (t.play as Play)(parts, rest, time); if (typeof n === "number" && n !== said) told?.((said = n)); }; play();
  v.tick = (dt) => { const more = hand.step(dt); if (calm) return more; time += dt; play(); return true; };
  await v.warm();
  return { view: v, enter: () => hand.enter(-0.7) };
}
