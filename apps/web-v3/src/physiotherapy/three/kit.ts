/** The workshop: the shapes and surfaces the machines are built from. One unit is one metre, y is up. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export type V = [number, number, number];
export type P = [number, number];
const v3 = ([x, y, z]: V) => new THREE.Vector3(x, y, z);

/** Draws a small tiling texture. */
function tile(size: number, draw: (g: CanvasRenderingContext2D, rnd: () => number) => void, repeat = 1) {
  const c = document.createElement("canvas"); c.width = c.height = size; let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  draw(c.getContext("2d")!, rnd); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.setScalar(repeat); t.anisotropy = 8; return t;
}
const hide = () => tile(512, (g, rnd) => {
  g.fillStyle = "#9a9a9a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5200; i++) { const x = rnd() * 512, y = rnd() * 512, r = 2 + rnd() * 5; g.strokeStyle = `rgba(20,20,20,${0.1 + rnd() * 0.22})`; g.lineWidth = 0.7; g.beginPath(); g.ellipse(x, y, r, r * (0.5 + rnd() * 0.5), rnd() * 3, 0, 5); g.stroke(); }
}, 5);
const brush = () => tile(512, (g, rnd) => {
  g.fillStyle = "#808080"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2400; i++) { g.strokeStyle = `rgba(${rnd() > 0.5 ? "255,255,255" : "0,0,0"},${0.03 + rnd() * 0.07})`; g.lineWidth = 0.6 + rnd() * 0.7; const y = rnd() * 512, x = rnd() * 512 - 200; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 120 + rnd() * 300, y); g.stroke(); }
}, 3);
const weave = () => tile(64, (g) => { g.fillStyle = "#777"; g.fillRect(0, 0, 64, 64); for (let y = 0; y < 64; y += 8) for (let x = 0; x < 64; x += 8) { g.fillStyle = (x + y) % 16 ? "#aaa" : "#444"; g.fillRect(x, y, 7, 7); } }, 14);

/** The unevenness of a wiped surface: it shows only in what the enamel mirrors. */
const wiped = () => tile(512, (g, rnd) => {
  g.fillStyle = "#b8b8b8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) { const x = rnd() * 512, y = rnd() * 512, r = 30 + rnd() * 90, f = g.createRadialGradient(x, y, 0, x, y, r), k = rnd() > 0.5 ? "255,255,255" : "90,90,90"; f.addColorStop(0, `rgba(${k},.1)`); f.addColorStop(1, `rgba(${k},0)`); g.fillStyle = f; g.fillRect(x - r, y - r, r * 2, r * 2); }
});
/** Quilted cloth: a fine weave under rows of stitched channels. */
const quilt = () => tile(512, (g) => {
  const d = g.createImageData(512, 512); for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { const u = ((x + y) % 128) / 128, w = ((x - y + 512) % 128) / 128, puff = Math.sqrt(Math.sin(u * Math.PI) * Math.sin(w * Math.PI)), k = 70 + puff * 130 + ((x >> 1) + (y >> 1)) % 2 * 26, i = (y * 512 + x) * 4; d.data[i] = d.data[i + 1] = d.data[i + 2] = k; d.data[i + 3] = 255; } g.putImageData(d, 0, 0);
});
/** Every surface once, shared by all three machines, so the graphics card learns each only once. */
export function surfaces() {
  const phys = (o: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial(o), skin = hide(), lines = brush(), cloth = weave(), smear = wiped(), channels = quilt(); channels.repeat.set(5, 2);
  return {
    enamel: phys({ color: "#dee3e7", roughness: 0.64, clearcoat: 0.28, clearcoatRoughness: 0.32, clearcoatRoughnessMap: smear, roughnessMap: smear }),
    quilt: phys({ color: "#475765", roughness: 0.95, bumpMap: channels, bumpScale: 1.15, side: THREE.DoubleSide, sheen: 0.5, sheenRoughness: 0.55, sheenColor: new THREE.Color("#86a29f") }),
    thread: phys({ color: "#81959d", roughness: 0.8 }),
    stone: phys({ color: "#778692", metalness: 0.45, roughness: 0.44, clearcoat: 0.35, clearcoatRoughness: 0.3 }),
    coal: phys({ color: "#303c46", roughness: 0.56, clearcoat: 0.18, clearcoatRoughness: 0.45 }),
    rubber: phys({ color: "#1b2026", roughness: 0.78, bumpMap: cloth, bumpScale: 0.08 }),
    accent: phys({ color: "#aa2817", roughness: 0.4, clearcoat: 0.8, clearcoatRoughness: 0.14 }),
    leather: phys({ color: "#234557", roughness: 0.51, bumpMap: skin, bumpScale: 0.38, sheen: 0.18, sheenRoughness: 0.45, sheenColor: new THREE.Color("#87aab7") }),
    piping: phys({ color: "#102431", roughness: 0.55 }),
    webbing: phys({ color: "#20292b", roughness: 0.92, bumpMap: cloth, bumpScale: 0.6, side: THREE.DoubleSide, sheen: 0.4, sheenRoughness: 0.6, sheenColor: new THREE.Color("#7f9a98") }),
    chrome: phys({ color: "#d9dcda", metalness: 1, roughness: 0.13 }),
    steel: phys({ color: "#c3cad1", metalness: 1, roughness: 0.42, roughnessMap: lines, bumpMap: lines, bumpScale: 0.1 }),
    lamp: phys({ color: "#0b1a16", emissive: "#7fe0b4", emissiveIntensity: 1.6, roughness: 0.3 }),
  };
}
export type Surfaces = ReturnType<typeof surfaces>;

const solid = <T extends THREE.BufferGeometry>(g: T, m: THREE.Material, at: V = [0, 0, 0]) => { const o = new THREE.Mesh(g, m); o.position.set(...at); o.castShadow = o.receiveShadow = true; return o; };
/** A moulded block with eased edges. */
export const block = (w: number, h: number, d: number, r: number, m: THREE.Material, at?: V) => solid(new RoundedBoxGeometry(w, h, d, 5, r), m, at);
/** A turned part. `axis` is the way its length runs. */
export function turned(profile: P[], m: THREE.Material, at: V = [0, 0, 0], axis: "x" | "y" | "z" = "y", round = 56) {
  const o = solid(new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.00001), y)), round), m, at);
  if (axis === "x") o.rotation.z = -Math.PI / 2; if (axis === "z") o.rotation.x = Math.PI / 2; return o;
}
/** A plain drum with eased rims, centred on its place. Each ring is given twice, which keeps the flat faces flat. */
export function drum(r: number, h: number, m: THREE.Material, at?: V, axis?: "x" | "y" | "z", ease = Math.min(r, h) * 0.18) {
  const a = -h / 2, b = h / 2, e = ease, arc = (cx: number, cy: number, from: number) => Array.from({ length: 6 }, (_, i): P => { const t = from + (i / 5) * (Math.PI / 2); return [cx + Math.cos(t) * e, cy + Math.sin(t) * e]; });
  return turned([[0, a], [r - e - 0.0002, a], ...arc(r - e, a + e, -Math.PI / 2), ...arc(r - e, b - e, 0), [r - e - 0.0002, b], [0, b]], m, at, axis, r > 0.05 ? 72 : 32);
}
/** Bent tube: straight runs between the points, with a true bend of the given radius at each corner. */
export function pipe(points: V[], r: number, m: THREE.Material, bend = 0.06, closed = false) {
  const p = points.map(v3), path = new THREE.CurvePath<THREE.Vector3>(); let from = p[0]!;
  for (let i = 1; i < p.length; i++) {
    const to = p[i]!, next = p[i + 1]; if (!next) { path.add(new THREE.LineCurve3(from, to)); break; }
    const k = Math.min(bend, from.distanceTo(to) * 0.48, to.distanceTo(next) * 0.48), a = to.clone().lerp(from, k / to.distanceTo(from)), b = to.clone().lerp(next, k / to.distanceTo(next));
    path.add(new THREE.LineCurve3(from, a)); path.add(new THREE.QuadraticBezierCurve3(a, to, b)); from = b;
  }
  const n = Math.min(220, Math.max(8, Math.round(path.getLength() / 0.02))); return solid(new THREE.TubeGeometry(path, points.length === 2 ? 1 : n, r, r > 0.012 ? 20 : 10, closed), m);
}
/** A soft line through the points: a cable or a hose. */
export const cable = (points: V[], r: number, m: THREE.Material, n = 90) => solid(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(v3)), n, r, 10), m);
/** A panel cut from an outline in x and y and given a thickness along z, its edges eased. */
export function cut(outline: P[] | THREE.Shape, thick: number, edge: number, m: THREE.Material, at?: V, holes: THREE.Path[] = []) {
  const s = outline instanceof THREE.Shape ? outline : new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y))); s.holes.push(...holes);
  const g = new THREE.ExtrudeGeometry(s, { depth: thick - edge * 2, bevelThickness: edge, bevelSize: edge, bevelOffset: -edge, bevelSegments: 4, curveSegments: 28 }); g.translate(0, 0, edge - thick / 2); return solid(g, m, at);
}
/** An outline with every corner rounded. */
export function rounded(points: P[], radius: number | number[]) {
  const s = new THREE.Shape(), n = points.length, at = (i: number) => new THREE.Vector2(...points[(i + n) % n]!);
  for (let i = 0; i < n; i++) { const c = at(i), a = at(i - 1), b = at(i + 1), r = Array.isArray(radius) ? radius[i]! : radius, p = c.clone().lerp(a, Math.min(0.5, r / c.distanceTo(a))), q = c.clone().lerp(b, Math.min(0.5, r / c.distanceTo(b))); if (i) s.lineTo(p.x, p.y); else s.moveTo(p.x, p.y); s.quadraticCurveTo(c.x, c.y, q.x, q.y); }
  s.closePath(); return s;
}
/** A row of thread round the side of a pad. */
function stitches(w: number, d: number, e: number, y: number, m: THREE.Material) {
  const path = rounded([[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]], e), n = Math.round(path.getLength() / 0.0095), all: THREE.BufferGeometry[] = [];
  for (let i = 0; i < n; i++) { const p = path.getPointAt(i / n), t = path.getTangentAt(i / n), g = new THREE.BoxGeometry(0.0056, 0.0017, 0.0024); g.rotateY(-Math.atan2(t.y, t.x)); g.translate(p.x, y, p.y); all.push(g); } return solid(mergeGeometries(all), m);
}
/** An upholstered pad lying flat: full in the middle, tight at the edges, with piping round its seam. */
export function pad(w: number, h: number, d: number, r: number, puff: number, s: Surfaces, m: THREE.Material = s.leather) {
  const size = [w, h, d], segs = [30, 12, 30], g = new THREE.BoxGeometry(1, 1, 1, 30, 12, 30), p = g.attributes.position!, nn = g.attributes.normal!, uv = g.attributes.uv!, q = new THREE.Vector3(), c = new THREE.Vector3();
  const place = (t: number, a: number) => { const n = segs[a]!, i = Math.round((t + 0.5) * n), k = 5, half = size[a]! / 2, e = Math.min(r, half * 0.98); return i <= k ? -half + (e * i) / k : i >= n - k ? half - (e * (n - i)) / k : -half + e + ((i - k) / (n - 2 * k)) * (2 * half - 2 * e); };
  for (let i = 0; i < p.count; i++) {
    q.set(place(p.getX(i), 0), place(p.getY(i), 1), place(p.getZ(i), 2)); c.copy(q); for (const [a, k] of (["x", "y", "z"] as const).entries()) { const l = size[a]! / 2 - Math.min(r, (size[a]! / 2) * 0.98); c[k] = Math.max(-l, Math.min(l, q[k])); }
    const n = q.sub(c).normalize(), x = c.x + n.x * r, z = c.z + n.z * r, ux = (2 * x) / w, uz = (2 * z) / d, top = Math.max(0, n.y), fx = Math.max(0, 1 - ux * ux), fz = Math.max(0, 1 - uz * uz), y = c.y + n.y * Math.min(r, (h / 2) * 0.98) + puff * Math.sqrt(fx * fz) * fx ** 0.2 * top;
    p.setXYZ(i, x, y, z); uv.setXY(i, top > 0.5 || n.y < -0.5 ? x : x + z, top > 0.5 || n.y < -0.5 ? z : y); n.x += puff * 2.2 * ux * fz * top * (2 / w) * 0.5; n.z += puff * 2.2 * uz * fx * top * (2 / d) * 0.5; n.normalize(); nn.setXYZ(i, n.x, n.y, n.z);
  }
  const o = new THREE.Group(), seam = (y: number) => { const a = w / 2 + 0.001, b = d / 2 + 0.001, e = Math.min(r * 1.3, a * 0.6, b * 0.6); return pipe([[0, y, b], [a, y, b], [a, y, -b], [-a, y, -b], [-a, y, b], [0, y, b]], 0.0042, s.piping, e); };
  o.add(solid(g, m), seam(h / 2 - r * 0.92), stitches(w, d, Math.min(r * 1.3, w * 0.3, d * 0.3), h / 2 - r * 0.92 - 0.0095, s.thread)); return o;
}
/** A strap: a flat band that follows the points. `across` is the way its width lies. */
export function strap(points: V[], width: number, across: V, m: THREE.Material, thick = 0.004) {
  const path = new THREE.CatmullRomCurve3(points.map(v3)), n = 64, side = v3(across).normalize(), pos: number[] = [], uv: number[] = [], idx: number[] = [], len = path.getLength();
  const corner: P[] = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
  for (let f = 0; f < 4; f++) { const a = corner[f]!, b = corner[(f + 1) % 4]!, base = pos.length / 3; for (let i = 0; i <= n; i++) { const c = path.getPointAt(i / n), t = path.getTangentAt(i / n), up = t.clone().cross(side).normalize(); for (const [k, [u, h]] of [a, b].entries()) { const q = c.clone().addScaledVector(side, (u * width) / 2).addScaledVector(up, (h * thick) / 2); pos.push(q.x, q.y, q.z); uv.push((i / n) * len, k * width); } if (i < n) { const j = base + i * 2; idx.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return solid(g, m);
}
/** Bolt heads. */
export const bolts = (at: V[], m: THREE.Material, axis: "x" | "y" | "z", r = 0.007) => at.map((p) => {
  const head = new THREE.Group();
  head.position.set(...p);
  head.add(drum(r * 1.36, 0.002, m), drum(r, 0.006, m));
  const socket = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.52, r * 0.52, 0.0064, 6), socketFinish);
  head.add(socket);
  if (axis === "x") head.rotation.z = -Math.PI / 2;
  if (axis === "z") head.rotation.x = Math.PI / 2;
  return head;
});
const socketFinish = new THREE.MeshStandardMaterial({ color: "#16191c" });
/** A castor: a wheel in a fork under a swivel. */
export function castor(s: Surfaces, x: number, z: number, turn = 0.4) {
  const g = new THREE.Group(), r = 0.045; g.position.set(x, 0, z); g.rotation.y = turn;
  g.add(drum(r, 0.026, s.rubber, [0.018, r, 0], "z", 0.008), drum(r * 0.62, 0.03, s.stone, [0.018, r, 0], "z"), drum(0.008, 0.05, s.chrome, [0.018, r, 0], "z"), drum(0.02, 0.022, s.chrome, [0, 0.112, 0]));
  for (const k of [-1, 1]) g.add(cut(rounded([[-0.02, 0.105], [0.018, 0.105], [0.034, r - 0.014], [0.004, r - 0.014]], 0.008), 0.004, 0.001, s.coal, [0, 0, k * 0.021])); g.add(block(0.045, 0.01, 0.05, 0.004, s.coal, [0, 0.1, 0])); return g;
}
/** A lit screen with a picture drawn on it many times a second. */
export class Screen {
  readonly mesh: THREE.Mesh; private g: CanvasRenderingContext2D; private map: THREE.CanvasTexture; private last = -1;
  constructor(w: number, h: number, private paint: (g: CanvasRenderingContext2D, w: number, h: number, t: number) => void, px = 640) {
    const c = document.createElement("canvas"); c.width = px; c.height = Math.round((px * h) / w); this.g = c.getContext("2d")!; this.map = new THREE.CanvasTexture(c); this.map.colorSpace = THREE.SRGBColorSpace; this.map.anisotropy = 8;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshPhysicalMaterial({ color: "#020505", emissive: "#fff", emissiveMap: this.map, emissiveIntensity: 0.95, roughness: 0.16, clearcoat: 0.5, clearcoatRoughness: 0.05 })); this.draw(0);
  }
  draw(t: number) { if (this.last >= 0 && Math.abs(t - this.last) < 0.045) return; this.last = t; const { width: w, height: h } = this.g.canvas; this.g.fillStyle = "#06191b"; this.g.fillRect(0, 0, w, h); this.paint(this.g, w, h, t); this.map.needsUpdate = true; }
}
/** Lettering or a sign printed on a part: a thin film just over the surface, facing +z. */
export function print(w: number, h: number, paint: (g: CanvasRenderingContext2D, w: number, h: number) => void, at: V, turn: V = [0, 0, 0], px = 1400) {
  const c = document.createElement("canvas"); c.width = Math.round(w * px); c.height = Math.round(h * px); paint(c.getContext("2d")!, c.width, c.height); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshPhysicalMaterial({ map: t, transparent: true, depthWrite: false, roughness: 0.4, polygonOffset: true, polygonOffsetFactor: -3 })); o.position.set(...at); o.rotation.set(...turn); o.receiveShadow = true; o.userData.own = true; return o;
}
/** Marks a group that moves on its own, so it is not joined to the rest. */
export const free = <T extends THREE.Object3D>(o: T) => { o.userData.free = true; return o; };
/** Joins all still parts of one material into one mesh: hundreds of parts, a handful of drawing calls. */
export function weld(root: THREE.Object3D) {
  root.updateMatrixWorld(true); const back = root.matrixWorld.clone().invert(), by = new Map<THREE.Material, THREE.BufferGeometry[]>(), apart: THREE.Object3D[] = [], gone: THREE.Object3D[] = [];
  const walk = (o: THREE.Object3D) => { for (const c of o.children) { if (c.userData.free) { apart.push(c); continue; } if (c instanceof THREE.Mesh && !(c.material as THREE.MeshPhysicalMaterial).emissiveMap && !c.userData.own) { const g = (c.geometry as THREE.BufferGeometry).index ? c.geometry.toNonIndexed() : c.geometry.clone(); g.clearGroups(); g.applyMatrix4(back.clone().multiply(c.matrixWorld)); const m = c.material as THREE.Material; by.set(m, [...(by.get(m) ?? []), g]); gone.push(c); } walk(c); } };
  walk(root); for (const c of gone) c.removeFromParent(); for (const [m, all] of by) root.add(solid(mergeGeometries(all), m)); apart.forEach(weld); return root;
}
