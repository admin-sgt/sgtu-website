/** Three machines of the physiotherapy department, built here to life size: a gait trainer, an isokinetic dynamometer and a shortwave diathermy unit. */
import * as THREE from "three";
import { block, bolts, cable, castor, cut, drum, free, pad, pipe, print, rounded, Screen, strap, turned, weld, type P, type Surfaces, type V } from "./kit";

/** `spots` are the parts that the page points at, in the machine's own space, at a given moment. */
export type Machine = { body: THREE.Group; run: (t: number) => void; spots?: (t: number) => V[] };
const TAU = Math.PI * 2, mint = "#8fe3c0", bone = "#f3ecdd", dim = "rgba(143,227,192,.2)";
const type = (g: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, color = bone, weight = 560, align: CanvasTextAlign = "left") => { g.font = `${weight} ${size}px "Libre Franklin Variable", Arial, sans-serif`; g.textAlign = align; g.fillStyle = color; g.fillText(text, x, y); };
const grid = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, nx: number, ny: number) => { g.strokeStyle = dim; g.lineWidth = 1; g.beginPath(); for (let i = 0; i <= nx; i++) { g.moveTo(x + (i / nx) * w, y); g.lineTo(x + (i / nx) * w, y + h); } for (let i = 0; i <= ny; i++) { g.moveTo(x, y + (i / ny) * h); g.lineTo(x + w, y + (i / ny) * h); } g.stroke(); };
/** A curve that is written from left to right, over and over, with a bright point at its tip. */
const trace = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, t: number, f: (u: number) => number, color: string, seconds = 4) => {
  const now = (t / seconds) % 1; g.strokeStyle = color; g.lineWidth = 4; g.lineJoin = "round";
  for (const [a, b, k] of [[0, now, 1], [Math.min(1, now + 0.05), 1, 0.32]] as const) { if (b <= a) continue; g.globalAlpha = k; g.beginPath(); for (let i = 0; i <= 120; i++) { const u = a + ((b - a) * i) / 120, py = y + h - f(u) * h; if (i) g.lineTo(x + u * w, py); else g.moveTo(x + u * w, py); } g.stroke(); }
  g.globalAlpha = 1; g.fillStyle = color; g.beginPath(); g.arc(x + now * w, y + h - f(now) * h, 7, 0, 7); g.fill();
};
/** A mushroom-headed stop button on its yellow collar. */
const stop = (s: Surfaces, at: V, axis: "x" | "y" | "z") => { const g = new THREE.Group(); g.add(drum(0.026, 0.012, s.coal, [0, 0, 0], axis), turned([[0.012, 0], [0.012, 0.015], [0.02, 0.018], [0.022, 0.024], [0.02, 0.03], [0.012, 0.0335], [0, 0.034]], s.accent, [0, 0, 0], axis)); g.position.set(...at); return g; };

const letters = (text: string, color = "#2a3433") => (g: CanvasRenderingContext2D, w: number, h: number) => { g.letterSpacing = `${h * 0.09}px`; g.textBaseline = "middle"; type(g, text, w * 0.02, h * 0.54, h * 0.74, color, 640); };
/** The yellow triangle and two lines of small type that every powered machine carries. */
const notice = (a: string, b: string) => (g: CanvasRenderingContext2D, w: number, h: number) => {
  g.fillStyle = "#f2f2ea"; g.beginPath(); g.roundRect(1, 1, w - 2, h - 2, h * 0.1); g.fill(); g.fillStyle = "#e3b21c"; g.strokeStyle = "#1a1a16"; g.lineWidth = h * 0.05; g.lineJoin = "round"; g.beginPath(); g.moveTo(h * 0.5, h * 0.16); g.lineTo(h * 0.88, h * 0.82); g.lineTo(h * 0.12, h * 0.82); g.closePath(); g.fill(); g.stroke(); type(g, "!", h * 0.5, h * 0.75, h * 0.46, "#1a1a16", 800, "center"); type(g, a, h * 1.05, h * 0.45, h * 0.27, "#1a1a16", 700); type(g, b, h * 1.05, h * 0.78, h * 0.22, "#1a1a16", 480);
};

/** The rubber belt: a loop round two rollers, its tread running past. */
function belt(length: number, width: number, r: number) {
  const pts: { x: number; y: number; nx: number; ny: number; s: number }[] = [], half = length / 2; let s = 0;
  const add = (x: number, y: number, nx: number, ny: number) => { const l = pts.at(-1); if (l) s += Math.hypot(x - l.x, y - l.y); pts.push({ x, y, nx, ny, s }); };
  for (let i = 0; i <= 24; i++) add(-half + (length * i) / 24, r, 0, 1); for (let i = 1; i <= 16; i++) { const a = Math.PI / 2 - (i / 16) * Math.PI; add(half + Math.cos(a) * r, Math.sin(a) * r, Math.cos(a), Math.sin(a)); }
  for (let i = 1; i <= 24; i++) add(half - (length * i) / 24, -r, 0, -1); for (let i = 1; i <= 16; i++) { const a = -Math.PI / 2 - (i / 16) * Math.PI; add(-half + Math.cos(a) * r, Math.sin(a) * r, Math.cos(a), Math.sin(a)); }
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = []; pts.forEach((p, i) => { for (const k of [-1, 1]) { pos.push(p.x, p.y, (k * width) / 2); nor.push(p.nx, p.ny, 0); uv.push((p.s / s) * 6, (k + 1) / 2); } if (i) { const j = i * 2; idx.push(j - 2, j - 1, j, j - 1, j + 1, j); } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  const draw = (bump: boolean) => { const c = document.createElement("canvas"); c.width = c.height = 512; const q = c.getContext("2d")!; q.fillStyle = bump ? "#888" : "#191d1e"; q.fillRect(0, 0, 512, 512); q.strokeStyle = bump ? "#444" : "#0e1112"; q.lineWidth = 3; for (let i = -512; i < 1024; i += 16) { q.beginPath(); q.moveTo(i, 0); q.lineTo(i + 512, 512); q.moveTo(i, 512); q.lineTo(i + 512, 0); q.stroke(); } if (!bump) { q.fillStyle = "#c9cdc6"; for (const y of [26, 474]) q.fillRect(0, y, 300, 12); q.fillStyle = "#a8382b"; q.fillRect(380, 22, 60, 20); q.fillRect(380, 470, 60, 20); } const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.anisotropy = 16; if (!bump) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const map = draw(false), bumpMap = draw(true), o = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ map, bumpMap, bumpScale: 0.8, roughness: 0.78, side: THREE.DoubleSide })); o.receiveShadow = true; o.userData.own = true;
  return { mesh: o, roll: (metres: number) => { const u = -((metres / s) * 6) % 1; map.offset.x = bumpMap.offset.x = u; } };
}

/** A treadmill under a lifting frame: the harness takes part of the walker's weight. The walker faces -x. */
export function gaitTrainer(s: Surfaces): Machine {
  const g = new THREE.Group(), W = 0.41;
  // The bed
  g.add(block(1.96, 0.07, 0.6, 0.02, s.coal, [0.02, 0.115, 0]));
  for (const k of [-1, 1]) {
    g.add(block(1.98, 0.15, 0.13, 0.012, s.enamel, [0.05, 0.155, k * W]), block(1.5, 0.012, 0.098, 0.005, s.rubber, [0.2, 0.233, k * W]), block(1.7, 0.009, 0.004, 0.0015, s.steel, [0.12, 0.125, k * (W + 0.0655)]));
    for (let i = 0; i < 30; i++) g.add(block(0.016, 0.005, 0.082, 0.002, s.coal, [-0.5 + i * 0.048, 0.2405, k * W]));
    g.add(block(0.1, 0.165, 0.142, 0.036, s.coal, [1.035, 0.153, k * W]), ...bolts([[1.02, 0.18, k * (W + 0.072)], [1.02, 0.125, k * (W + 0.072)]], s.chrome, "z"));
    for (const x of [-0.8, 0.85]) g.add(drum(0.034, 0.03, s.rubber, [x, 0.016, k * W]), drum(0.012, 0.08, s.chrome, [x, 0.06, k * W]));
  }
  const run = belt(1.78, 0.62, 0.05); run.mesh.position.set(0.1, 0.18, 0); g.add(run.mesh, drum(0.047, 0.64, s.steel, [0.99, 0.18, 0], "z"));
  // The motor hood, one sweep from the floor to the belt
  const hood = new THREE.Shape(); hood.moveTo(-1.16, 0.07); hood.lineTo(-0.66, 0.07); hood.lineTo(-0.66, 0.225); hood.quadraticCurveTo(-0.67, 0.262, -0.72, 0.285); hood.bezierCurveTo(-0.84, 0.335, -0.9, 0.4, -1.02, 0.405); hood.bezierCurveTo(-1.12, 0.41, -1.165, 0.34, -1.17, 0.24); hood.closePath();
  g.add(cut(hood, 0.95, 0.014, s.enamel)); for (let i = 0; i < 7; i++) g.add(block(0.012, 0.075, 0.006, 0.002, s.coal, [-1.08 + i * 0.028, 0.2, 0.4745]), block(0.012, 0.075, 0.006, 0.002, s.coal, [-1.08 + i * 0.028, 0.2, -0.4745]));
  g.add(print(0.36, 0.034, letters("GAIT TRAINER"), [-0.33, 0.186, W + 0.0657]), print(0.185, 0.05, notice("Keep hands clear", "of the moving belt"), [-0.885, 0.275, 0.4757]));
  // Uprights, handrails and grips
  for (const k of [-1, 1]) {
    const post = cut(rounded([[-0.99, 0.3], [-0.87, 0.3], [-0.735, 1.19], [-0.82, 1.19]], [0.02, 0.02, 0.03, 0.03]), 0.055, 0.012, s.enamel, [0, 0, k * W]); g.add(post, cut(rounded([[-0.955, 0.42], [-0.945, 0.42], [-0.8, 1.12], [-0.81, 1.12]], 0.003), 0.004, 0.001, s.steel, [0, 0, k * (W + 0.028)]));
    g.add(pipe([[-0.8, 1.04, k * W], [0.42, 1.0, k * W], [0.56, 0.24, k * W]], 0.019, s.chrome, 0.16), pipe([[-0.86, 0.62, k * W], [0.494, 0.6, k * W]], 0.014, s.chrome), pipe([[-0.48, 1.0295, k * W], [0.22, 1.0065, k * W]], 0.0255, s.rubber));
    for (const x of [-0.485, 0.225]) g.add(drum(0.0285, 0.016, s.coal, [x, 1.0295 - (x + 0.48) * 0.0329, k * W], "x")); g.add(drum(0.036, 0.02, s.coal, [0.558, 0.246, k * W])); 
  }
  g.add(pipe([[-0.79, 1.1, -W], [-0.79, 1.1, W]], 0.02, s.stone));
  // The console
  const head = new THREE.Group(); head.position.set(-0.8, 1.27, 0); head.rotation.z = 0.3;
  const face = new Screen(0.44, 0.235, (c, w, h, t) => {
    type(c, "Speed", 32, 50, 24, mint, 500); type(c, "1.8", 28, 142, 98); type(c, "km/h", 176, 142, 28, mint, 500); type(c, "Support", 32, 212, 24, mint, 500); type(c, "30%", 28, 284, 62);
    grid(c, 290, 34, 318, 252, 8, 6); const step = (o: number) => (u: number) => { const p = (u * 3 + o) % 1; return p < 0.62 ? 0.12 + 0.72 * Math.sin((p / 0.62) * Math.PI) ** 0.6 * (1 - 0.24 * Math.exp(-(((p - 0.31) / 0.1) ** 2))) : 0.12; };
    trace(c, 290, 34, 318, 252, t, step(0), mint); trace(c, 290, 34, 318, 252, t, step(0.5), "#ef9a83");
  });
  face.mesh.rotation.y = Math.PI / 2; face.mesh.position.set(0.0335, 0.045, 0);
  head.add(block(0.062, 0.37, 0.66, 0.014, s.coal), block(0.012, 0.272, 0.49, 0.006, s.coal, [0.027, 0.045, 0]), face.mesh, block(0.05, 0.3, 0.5, 0.02, s.stone, [-0.022, 0, 0]));
  for (let i = 0; i < 6; i++) head.add(drum(0.0135, 0.012, i === 3 ? s.lamp : s.stone, [0.033, -0.133, -0.17 + i * 0.05], "x")); head.add(stop(s, [0.032, -0.133, 0.215], "x")); g.add(head);
  g.add(cable([[-0.785, 1.12, 0.22], [-0.73, 0.98, 0.2], [-0.7, 0.86, 0.1], [-0.73, 0.93, 0.02], [-0.785, 1.115, -0.02]], 0.0035, s.accent), cable([[-0.83, 1.2, -0.12], [-0.93, 1.04, -0.12], [-1.04, 0.86, -0.08], [-1.13, 0.66, -0.04], [-1.12, 0.44, 0], [-1.06, 0.36, 0.02]], 0.0095, s.rubber));
  // The lifting frame: a column behind the hood and one curved boom over the belt
  g.add(block(0.4, 0.07, 0.94, 0.03, s.stone, [-1.36, 0.055, 0]), block(0.17, 2.0, 0.2, 0.014, s.enamel, [-1.33, 1.05, 0]), block(0.02, 1.35, 0.05, 0.008, s.coal, [-1.245, 1.15, 0]), drum(0.019, 1.2, s.chrome, [-1.225, 1.2, 0]), block(0.05, 0.12, 0.09, 0.015, s.coal, [-1.225, 1.72, 0]), block(0.05, 0.12, 0.09, 0.015, s.coal, [-1.225, 0.62, 0]));
  // Reinforced mast foot, channel covers and pendant lead.
  g.add(block(0.22, 0.16, 0.24, 0.012, s.coal, [-1.33, 0.15, 0]),
    block(0.19, 0.044, 0.212, 0.007, s.steel, [-1.33, 1.94, 0]),
    cable([[-1.33, 1.25, 0.112], [-1.34, 1.08, 0.14], [-1.41, 0.97, 0.135], [-1.46, 1.09, 0.09], [-1.414, 1.22, 0.05]], 0.005, s.rubber));
  for (const k of [-1, 1]) {
    g.add(block(0.006, 1.65, 0.004, 0.001, s.stone, [-1.387, 1.07, k * 0.1]),
      block(1.79, 0.035, 0.128, 0.006, s.coal, [0.09, 0.078, k * W]),
      block(0.094, 0.015, 0.1, 0.004, s.steel, [0.557, 0.244, k * W]),
      ...bolts([-0.57, 0.54, 0.91].map(x => [x, 0.163, k * 0.476] as V), s.steel, "z", 0.009),
      ...bolts([[-0.59, 2.452, k * 0.076], [0.098, 2.45, k * 0.076]], s.chrome, "z", 0.01));
    const sleeve = block(0.057, 0.15, 0.054, 0.014, s.coal, [0.537, 0.373, k * W]);
    sleeve.rotation.z = 0.182;
    g.add(sleeve, drum(0.019, 0.036, s.steel, [0.537, 0.373, k * 0.444], "z"));
  }
  // A hand control for the lift on the side of the column
  g.add(block(0.088, 0.19, 0.014, 0.006, s.coal, [-1.33, 1.34, 0.105]), ...[0, 1].map((i) => block(0.046, 0.046, 0.01, 0.0045, s.stone, [-1.33, 1.38 - i * 0.062, 0.113])), drum(0.007, 0.006, s.lamp, [-1.33, 1.268, 0.114], "z"), print(0.04, 0.104, (c, w, h) => { c.fillStyle = "#141a1a"; for (const [y, k] of [[h * 0.2, 1], [h * 0.8, -1]] as const) { c.beginPath(); c.moveTo(w * 0.5, y - k * w * 0.2); c.lineTo(w * 0.76, y + k * w * 0.18); c.lineTo(w * 0.24, y + k * w * 0.18); c.fill(); } }, [-1.33, 1.349, 0.1183]), drum(0.0835, 0.004, s.coal, [-1.33, 1.9, 0]));
  const boom = new THREE.Shape(); boom.moveTo(-1.412, 1.9); boom.bezierCurveTo(-1.412, 2.34, -1.22, 2.5, -0.86, 2.5); boom.lineTo(0.2, 2.47); boom.quadraticCurveTo(0.27, 2.465, 0.27, 2.42); boom.quadraticCurveTo(0.27, 2.38, 0.2, 2.377); boom.lineTo(-0.82, 2.345); boom.bezierCurveTo(-1.1, 2.34, -1.248, 2.2, -1.248, 1.9); boom.closePath();
  g.add(cut(boom, 0.15, 0.012, s.enamel)); for (const k of [-1, 1]) g.add(cut(rounded([[-0.78, 2.436], [0.12, 2.424], [0.12, 2.41], [-0.78, 2.418]], 0.004), 0.004, 0.001, s.steel, [0, 0, k * 0.0755])); g.add(...bolts([[-1.33, 1.82, 0.101], [-1.33, 1.74, 0.101], [-1.33, 0.2, 0.101], [-1.33, 0.28, 0.101]], s.chrome, "z", 0.011));
  g.add(drum(0.05, 0.035, s.steel, [0.1, 2.36, 0], "z"), block(0.1, 0.07, 0.062, 0.015, s.coal, [0.1, 2.382, 0]));
  // The harness hangs from the pulley and swings a little
  const hang = free(new THREE.Group()); hang.position.set(0.1, 2.33, 0); const y = (n: number) => n - 2.33;
  hang.add(pipe([[0, 0, 0], [0, y(2.07), 0]], 0.0045, s.steel), drum(0.02, 0.05, s.chrome, [0, y(2.055), 0]), pipe([[0, y(1.985), -0.27], [0, y(2.03), -0.2], [0, y(2.03), 0.2], [0, y(1.985), 0.27]], 0.016, s.enamel, 0.05));
  // The vest: two padded shells with a waist between them, laced by belts, as wide across (z) as a chest
  const wall: P[] = [[0.142, 1.0], [0.15, 0.992], [0.158, 1.0], [0.163, 1.04], [0.158, 1.1], [0.15, 1.17], [0.152, 1.24], [0.162, 1.32], [0.169, 1.4], [0.167, 1.455], [0.16, 1.467], [0.152, 1.455]], round = (o: THREE.Mesh) => { o.scale.set(0.76, 1, 1.18); return o; };
  const skin = new THREE.SplineCurve(wall.map(([a, b]) => new THREE.Vector2(a, b))).getPoints(48).map((q): P => [q.x, y(q.y)]); for (const [h, a] of [[0.995, 0.15], [1.464, 0.16]] as const) hang.add(round(turned(Array.from({ length: 13 }, (_, i): P => { const t = (i / 12) * TAU; return [a + Math.cos(t) * 0.0105, y(h) + Math.sin(t) * 0.0075]; }), s.rubber, [0, 0, 0], "y", 80)));
  hang.add(round(turned(skin, s.quilt, [0, 0, 0], "y", 80)), round(turned(skin.map(([a, b]): P => [a - 0.012, b]).reverse(), s.webbing, [0, 0, 0], "y", 80)));
  for (const [h, a] of [[1.06, 0.1635], [1.2, 0.1535], [1.38, 0.1695]] as const) { hang.add(round(turned([[a - 0.004, y(h - 0.02)], [a + 0.002, y(h - 0.0195)], [a + 0.003, y(h)], [a + 0.002, y(h + 0.0195)], [a - 0.004, y(h + 0.02)]], s.webbing, [0, 0, 0], "y", 80)), block(0.014, 0.05, 0.062, 0.005, s.coal, [(a + 0.004) * 0.76, y(h), 0]), block(0.006, 0.026, 0.03, 0.002, s.chrome, [(a + 0.012) * 0.76, y(h), 0])); }
  for (const k of [-1, 1]) {
    hang.add(drum(0.02, 0.05, s.coal, [0, y(1.975), k * 0.272]), pipe([[-0.055, y(1.9), k * 0.27], [0, y(1.955), k * 0.272], [0.055, y(1.9), k * 0.27]], 0.006, s.chrome, 0.03));
    for (const q of [-1, 1]) hang.add(strap([[q * 0.052, y(1.9), k * 0.27], [q * 0.056, y(1.75), k * 0.252], [q * 0.066, y(1.56), k * 0.196], [q * 0.076, y(1.45), k * 0.163], [q * 0.079, y(1.36), k * 0.158]], 0.036, [1, 0, -k * q * 0.35], s.webbing, 0.006), block(0.05, 0.034, 0.012, 0.004, s.chrome, [q * 0.057, y(1.73), k * 0.248]));
    hang.add(strap([[0.105, y(1.05), k * 0.09], [0.115, y(0.93), k * 0.115], [0.04, y(0.79), k * 0.125], [-0.06, y(0.83), k * 0.12], [-0.105, y(1.05), k * 0.09]], 0.055, [0, 0.12, 1], s.webbing, 0.012));
  }
  g.add(hang); weld(g);
  return { body: g, run: (t) => { run.roll(t * 0.5); hang.rotation.z = Math.sin(t * 2.1) * 0.022; hang.rotation.x = Math.sin(t * 1.05) * 0.018; face.draw(t); } };
}

/** A chair with a motor at the knee: the lever moves at one speed however hard it is pushed. The sitter faces +x. */
export function dynamometer(s: Surfaces): Machine {
  const g = new THREE.Group(), axle: V = [0.4, 0.66, 0.42];
  // Base
  g.add(block(1.62, 0.085, 0.34, 0.009, s.enamel, [0.02, 0.085, 0]), block(0.26, 0.075, 1.2, 0.009, s.enamel, [0.4, 0.08, 0.06]), block(0.22, 0.075, 0.86, 0.009, s.enamel, [-0.68, 0.08, 0]), block(1.2, 0.01, 0.07, 0.004, s.steel, [0.05, 0.131, 0]), block(0.09, 0.012, 1.05, 0.004, s.steel, [0.4, 0.121, 0.06]));
  for (const [x, z] of [[0.4, 0.6], [0.4, -0.48], [-0.68, 0.38], [-0.68, -0.38]] as const) g.add(drum(0.036, 0.028, s.rubber, [x, 0.014, z]), drum(0.014, 0.06, s.chrome, [x, 0.04, z]));
  g.add(print(0.34, 0.03, letters("DYNAMOMETER"), [-0.34, 0.086, 0.1705]), print(0.185, 0.05, notice("Set the end stops", "before every use"), [0.11, 0.086, 0.1705]));
  // The column under the seat, in a pleated sleeve
  const folds: P[] = []; for (let i = 0; i <= 18; i++) folds.push([i % 2 ? 0.112 : 0.134, 0.17 + i * 0.0148]); g.add(turned(folds, s.rubber, [-0.1, 0, 0]), block(0.36, 0.06, 0.32, 0.02, s.stone, [-0.1, 0.15, 0]), block(0.56, 0.05, 0.44, 0.018, s.coal, [-0.06, 0.462, 0]), cut(rounded([[-0.35, 0.44], [0.2, 0.44], [0.24, 0.5], [-0.36, 0.5]], 0.02), 0.47, 0.01, s.enamel));
  // Seat and back
  const seat = pad(0.62, 0.125, 0.5, 0.045, 0.022, s); seat.position.set(-0.03, 0.56, 0); seat.rotation.z = 0.05; g.add(seat);
  const back = new THREE.Group(); back.position.set(-0.32, 0.57, 0); back.rotation.z = 0.27; const up = (w: number, h: number, d: number, y: number, puff: number, r = 0.042) => { const p = pad(h, d, w, r, puff, s); p.rotation.z = -Math.PI / 2; p.position.set(0.01, y, 0); return p; };
  back.add(up(0.47, 0.3, 0.11, 0.2, 0.026), up(0.5, 0.36, 0.105, 0.535, 0.022), up(0.29, 0.17, 0.09, 0.86, 0.018, 0.036), cut(rounded([[-0.07, 0.02], [-0.04, 0.02], [-0.04, 0.72], [-0.07, 0.72]], 0.012), 0.42, 0.008, s.enamel), cut(rounded([[-0.13, -0.08], [-0.05, -0.08], [-0.05, 0.5], [-0.1, 0.42]], 0.02), 0.09, 0.012, s.coal));
  for (const k of [-1, 1]) back.add(drum(0.0085, 0.24, s.chrome, [-0.035, 0.77, k * 0.07]));
  // The belts across the chest and the lap
  for (const k of [-1, 1]) back.add(strap([[-0.04, 0.72, k * 0.13], [0.04, 0.728, k * 0.13], [0.088, 0.68, k * 0.115], [0.094, 0.52, k * 0.04], [0.094, 0.44, 0], [0.095, 0.3, -k * 0.1], [0.075, 0.14, -k * 0.2], [0.02, 0.08, -k * 0.245]], 0.042, [0, 0.45, 1], s.webbing, 0.006)); back.add(block(0.022, 0.07, 0.085, 0.008, s.coal, [0.1, 0.45, 0]), block(0.012, 0.024, 0.03, 0.004, s.accent, [0.111, 0.45, 0])); g.add(back);
  g.add(strap([[0.02, 0.52, 0.262], [0.02, 0.6, 0.258], [0.02, 0.648, 0.17], [0.02, 0.655, 0], [0.02, 0.648, -0.17], [0.02, 0.6, -0.258], [0.02, 0.52, -0.262]], 0.05, [1, 0.05, 0], s.webbing, 0.006), block(0.09, 0.016, 0.062, 0.006, s.coal, [0.02, 0.664, 0.04]));
  // Handles at the seat
  for (const k of [-1, 1]) g.add(pipe([[-0.2, 0.47, k * 0.2], [-0.2, 0.47, k * 0.305], [-0.13, 0.72, k * 0.305]], 0.014, s.chrome, 0.05), pipe([[-0.166, 0.59, k * 0.305], [-0.127, 0.73, k * 0.305]], 0.02, s.rubber), drum(0.021, 0.012, s.coal, [-0.126, 0.735, k * 0.305]));
  // The motor on its pillar
  const [ax, ay, az] = axle; g.add(block(0.2, 0.06, 0.2, 0.02, s.coal, [ax, 0.15, az + 0.1]), block(0.12, 0.34, 0.12, 0.022, s.enamel, [ax, 0.32, az + 0.1]), drum(0.038, 0.12, s.chrome, [ax, 0.5, az + 0.1]), drum(0.07, 0.03, s.coal, [ax, 0.49, az + 0.1]), turned([[0, 0], [0.03, 0], [0.034, 0.05], [0.03, 0.09], [0, 0.092]], s.coal, [ax + 0.06, 0.36, az + 0.1], "x"));
  g.add(turned([[0, -0.15], [0.09, -0.15], [0.124, -0.146], [0.146, -0.13], [0.156, -0.1], [0.158, -0.02], [0.158, 0.1], [0.152, 0.135], [0.13, 0.16], [0.1, 0.168], [0.1, 0.168], [0, 0.168]], s.enamel, [ax, ay, az + 0.13], "z", 96), turned([[0.1575, 0.0], [0.1615, 0.004], [0.1615, 0.032], [0.1575, 0.036]], s.steel, [ax, ay, az + 0.13], "z", 96), drum(0.094, 0.014, s.coal, [ax, ay, az + 0.3], "z"), turned([[0.094, 0], [0.1, 0.002], [0.1, 0.008], [0.094, 0.01]], s.chrome, [ax, ay, az + 0.295], "z", 96));
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, v = block(0.036, 0.006, 0.006, 0.002, s.rubber, [ax + Math.cos(a) * 0.06, ay + Math.sin(a) * 0.06, az + 0.308]); v.rotation.z = a; g.add(v); } for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + 0.3; g.add(...bolts([[ax + Math.cos(a) * 0.115, ay + Math.sin(a) * 0.115, az + 0.294]], s.chrome, "z", 0.006)); }
  g.add(cable([[ax - 0.06, ay - 0.09, az + 0.27], [ax - 0.08, ay - 0.2, az + 0.33], [ax - 0.09, 0.3, az + 0.24], [ax - 0.13, 0.155, az + 0.1], [ax - 0.16, 0.135, az - 0.1], [ax - 0.2, 0.12, 0.17], [ax - 0.22, 0.1, 0.12]], 0.009, s.rubber), drum(0.05, 0.05, s.chrome, [ax, ay, az - 0.035], "z"), pipe([[ax - 0.07, ay + 0.14, az + 0.07], [ax - 0.07, ay + 0.2, az + 0.07], [ax - 0.07, ay + 0.2, az + 0.19], [ax - 0.07, ay + 0.14, az + 0.19]], 0.009, s.chrome, 0.03));
  // Tilt locks at the seat hinge and parallel runners for the carriage.
  for (const k of [-1, 1]) {
    g.add(block(1.46, 0.018, 0.037, 0.004, s.steel, [0.02, 0.132, k * 0.115]),
      block(0.39, 0.055, 0.058, 0.006, s.coal, [-0.08, 0.16, k * 0.115]),
      block(0.28, 0.085, 0.023, 0.008, s.stone, [-0.225, 0.503, k * 0.253]),
      drum(0.057, 0.038, s.coal, [-0.323, 0.525, k * 0.263], "z"),
      drum(0.037, 0.012, s.steel, [-0.323, 0.525, k * 0.284], "z"),
      ...bolts([[-0.323, 0.525, k * 0.291], [-0.13, 0.505, k * 0.266]], s.chrome, "z", 0.012));
  }
  g.add(drum(0.027, 0.01, s.steel, [ax, ay, az + 0.308], "z"),
    block(0.136, 0.038, 0.136, 0.005, s.steel, [ax, 0.44, az + 0.1]),
    cable([[-0.44, 1.48, -0.39], [-0.7, 1.29, -0.4], [-0.725, 0.84, -0.36], [-0.724, 0.19, -0.36], [-0.69, 0.12, -0.27]], 0.006, s.rubber));
  // The lever: hub, slotted blade with its scale, and the cuff for the shin
  const lever = free(new THREE.Group()); lever.position.set(ax, ay, az - 0.075); const slot = new THREE.Path(); slot.absarc(0.3, 0, 0.009, -Math.PI / 2, Math.PI / 2, false); slot.absarc(0.13, 0, 0.009, Math.PI / 2, Math.PI * 1.5, false);
  lever.add(cut(rounded([[-0.05, -0.034], [0.4, -0.023], [0.4, 0.023], [-0.05, 0.034]], [0.03, 0.012, 0.012, 0.03]), 0.018, 0.004, s.steel, [0, 0, 0], [slot]), drum(0.056, 0.036, s.coal, [0, 0, 0], "z"), drum(0.024, 0.05, s.chrome, [0, 0, 0], "z"));
  for (let i = 0; i < 18; i++) for (const k of [-1, 1]) lever.add(block(0.0014, i % 3 ? 0.006 : 0.01, 0.001, 0.0004, s.rubber, [0.12 + i * 0.011, 0.0155, k * 0.0092]));
  lever.add(block(0.05, 0.068, 0.045, 0.01, s.coal, [0.33, 0, 0]), turned([[0, 0], [0.02, 0], [0.023, 0.014], [0.02, 0.026], [0, 0.028]], s.accent, [0.33, 0, 0.022], "z"), pipe([[0.33, 0, -0.02], [0.33, 0, -0.33]], 0.0115, s.chrome));
  const shin = pad(0.15, 0.06, 0.23, 0.027, 0.012, s); shin.position.set(0.33, 0.045, -0.2); lever.add(shin, block(0.13, 0.016, 0.2, 0.006, s.coal, [0.33, 0.014, -0.2]), strap([[0.33, 0.012, -0.075], [0.33, 0.07, -0.076], [0.33, 0.16, -0.12], [0.33, 0.19, -0.2], [0.33, 0.16, -0.28], [0.33, 0.07, -0.324], [0.33, 0.012, -0.325]], 0.05, [1, 0, 0], s.webbing, 0.006)); g.add(lever);
  // The screen on its arm
  const angle = (t: number) => -1.36 + 1.2 * (0.5 - 0.5 * Math.cos((t / 4) * TAU));
  g.add(pipe([[-0.7, 0.1, -0.36], [-0.7, 1.36, -0.36], [-0.42, 1.5, -0.36]], 0.019, s.stone, 0.14), drum(0.032, 0.05, s.coal, [-0.7, 0.13, -0.36]), drum(0.03, 0.05, s.coal, [-0.42, 1.5, -0.36], "z"));
  const panel = new THREE.Group(); panel.position.set(-0.4, 1.5, -0.32); panel.rotation.set(-0.05, 0.42, 0);
  const shown = new Screen(0.5, 0.29, (c, w, h, t) => { type(c, "Knee extension", 30, 48, 27, mint, 520); type(c, "60°/s", w - 30, 48, 27, bone, 520, "right"); grid(c, 30, 72, w - 60, h - 156, 10, 5); trace(c, 30, 78, w - 60, h - 168, t, (u) => { const p = (u * 2) % 1; return p < 0.5 ? 0.06 + 0.86 * Math.sin(p * TAU) ** 0.8 : 0.06 + 0.5 * Math.sin((p - 0.5) * TAU) ** 0.9; }, mint, 8); type(c, `${Math.round(90 + (angle(t) + 1.57) * -57.3)}°`, 30, h - 26, 46); type(c, "Joint angle", 128, h - 30, 24, mint, 500); type(c, `Set ${1 + (Math.floor(t / 16) % 3)} of 3`, w - 30, h - 30, 24, bone, 520, "right"); });
  shown.mesh.position.z = 0.0215; panel.add(block(0.55, 0.345, 0.04, 0.016, s.coal), block(0.36, 0.22, 0.04, 0.016, s.stone, [0, 0, -0.025]), shown.mesh); g.add(panel); weld(g);
  return { body: g, run: (t) => { lever.rotation.z = angle(t); shown.draw(t); }, spots: (t) => [[-0.145, 1.668, -0.4], [ax, ay + 0.02, az + 0.31], [ax + Math.cos(angle(t)) * 0.4, ay + Math.sin(angle(t)) * 0.4 + 0.06, 0.15]] };
}

/** A cabinet on castors with two jointed arms, whose drum electrodes pass deep heat through the joint placed between them. */
export function diathermy(s: Surfaces): Machine {
  const g = new THREE.Group(); for (const [x, z, a] of [[-0.19, 0.18, 0.5], [0.19, 0.18, -0.7], [-0.19, -0.18, 1.9], [0.19, -0.18, 2.6]] as const) g.add(castor(s, x, z, a));
  g.add(block(0.52, 0.07, 0.5, 0.03, s.coal, [0, 0.155, 0]), block(0.48, 0.66, 0.45, 0.016, s.enamel, [0, 0.5, 0]), block(0.385, 0.42, 0.012, 0.005, s.stone, [0, 0.5, 0.222]), block(0.37, 0.405, 0.014, 0.006, s.enamel, [0, 0.5, 0.2235]), block(0.12, 0.014, 0.02, 0.006, s.chrome, [0, 0.655, 0.233]), block(0.484, 0.008, 0.454, 0.003, s.coal, [0, 0.765, 0]));
  for (let i = 0; i < 9; i++) g.add(block(0.2, 0.006, 0.004, 0.0015, s.coal, [0, 0.33 + i * 0.016, 0.2305])); for (const k of [-1, 1]) { for (let i = 0; i < 9; i++) g.add(block(0.004, 0.09, 0.008, 0.0015, s.coal, [k * 0.2405, 0.36, -0.1 + i * 0.024])); g.add(...bolts([[k * 0.17, 0.685, 0.2305], [k * 0.17, 0.315, 0.2305]], s.chrome, "z", 0.006)); }
  g.add(print(0.27, 0.024, letters("SHORTWAVE THERAPY"), [-0.025, 0.612, 0.231]), print(0.17, 0.046, notice("Radio frequency", "Remove all metal"), [-0.079, 0.55, 0.231]));
  // The desk with its dial and screen
  const desk = new THREE.Shape(); desk.moveTo(-0.225, 0.775); desk.lineTo(0.232, 0.775); desk.quadraticCurveTo(0.25, 0.78, 0.245, 0.805); desk.lineTo(0.02, 1.075); desk.quadraticCurveTo(0.0, 1.095, -0.03, 1.095); desk.lineTo(-0.17, 1.095); desk.quadraticCurveTo(-0.225, 1.095, -0.225, 1.04); desk.closePath();
  const wedge = cut(desk, 0.48, 0.012, s.enamel); wedge.rotation.y = -Math.PI / 2; g.add(wedge);
  const top = new THREE.Group(); top.position.set(0, 0.9395, 0.1335); top.rotation.x = -Math.atan2(0.225, 0.27); const show = new Screen(0.25, 0.168, (c, w, h, t) => { const left = 900 - (Math.floor(t) % 900); type(c, "Treatment time", 34, 58, 30, mint, 500); type(c, `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`, 28, 176, 118); type(c, "27.12 MHz", w - 34, 58, 30, bone, 520, "right"); grid(c, 34, 226, w - 68, h - 262, 12, 3); trace(c, 34, 236, w - 68, h - 282, t, (u) => (((u * 8) % 1) < 0.42 ? 0.9 : 0.08), mint, 5); });
  show.mesh.position.set(-0.075, 0.018, 0.0085); top.add(block(0.42, 0.275, 0.012, 0.005, s.coal), show.mesh, turned([[0.047, 0], [0.047, 0.004], [0.041, 0.008], [0.037, 0.046], [0.03, 0.05], [0, 0.05]], s.steel, [0.13, 0.04, 0.006], "z"), turned([[0.0475, 0.002], [0.053, 0.004], [0.053, 0.008], [0.0475, 0.01]], s.lamp, [0.13, 0.04, 0.002], "z"), block(0.004, 0.022, 0.002, 0.0008, s.accent, [0.13, 0.062, 0.0565]), stop(s, [0.13, -0.078, 0.006], "z"));
  for (let i = 0; i < 5; i++) top.add(block(0.036, 0.022, 0.012, 0.005, i ? s.stone : s.lamp, [-0.175 + i * 0.05, -0.105, 0.007])); g.add(top, pipe([[-0.17, 0.98, -0.215], [-0.17, 1.03, -0.29], [0.17, 1.03, -0.29], [0.17, 0.98, -0.215]], 0.013, s.chrome, 0.05));
  // Two arms, each with three joints, a drum at its end and a heavy lead
  const arms = ([-1, 1] as const).map((k) => {
    const arm = free(new THREE.Group()); arm.position.set(k * 0.245, 0.9, -0.09); const at = (x: number, y: number, z: number): V => [k * x, y, z]; const joint = (p: V) => [drum(0.031, 0.062, s.coal, p, "z"), drum(0.018, 0.07, s.chrome, p, "z")];
    arm.add(drum(0.045, 0.035, s.coal, at(0.012, 0, 0), "x"), drum(0.022, 0.07, s.chrome, at(0.035, 0, 0), "x"), ...joint(at(0.075, 0, 0)), pipe([at(0.075, 0.02, 0), at(0.21, 0.4, 0.02)], 0.0165, s.enamel), ...joint(at(0.217, 0.42, 0.02)), pipe([at(0.217, 0.435, 0.02), at(0.13, 0.76, 0.07)], 0.0145, s.enamel), ...joint(at(0.127, 0.775, 0.07)), pipe([at(0.127, 0.775, 0.07), at(0.07, 0.775, 0.13), at(0.055, 0.775, 0.17)], 0.012, s.chrome, 0.03));
    // Parallel links, pivot fasteners and the sliding counterbalance.
    for (const [x, y, z] of [[0.075, 0, 0], [0.217, 0.42, 0.02], [0.127, 0.775, 0.07]] as const) {
      arm.add(...bolts([at(x, y, z + 0.036), at(x, y, z - 0.036)], s.steel, "z", 0.009));
    }
    arm.add(pipe([at(0.062, 0.015, 0.015), at(0.196, 0.413, 0.035)], 0.006, s.chrome),
      pipe([at(0.197, 0.426, 0.035), at(0.108, 0.769, 0.085)], 0.006, s.chrome),
      pipe([at(0.084, 0.045, 0), at(0.15, 0.235, 0.012)], 0.021, s.steel),
      pipe([at(0.146, 0.22, 0.011), at(0.153, 0.24, 0.012)], 0.023, s.coal),
      drum(0.019, 0.05, s.steel, at(0.122, 0.769, 0.17), "x"));
    arm.add(turned([[0, -0.034], [0.09, -0.034], [0.116, -0.03], [0.128, -0.018], [0.131, 0], [0.13, 0.008]], s.enamel, at(0.045, 0.775, 0.17), "x", 80), turned([[0.13, 0.006], [0.135, 0.008], [0.135, 0.018], [0.13, 0.02]], s.steel, at(0.045, 0.775, 0.17), "x", 80), turned([[0.13, 0.018], [0.127, 0.03], [0.112, 0.037], [0, 0.04]], s.stone, at(0.045, 0.775, 0.17), "x", 80));
    const disc = arm.children.slice(-3); if (k > 0) for (const d of disc) d.rotation.z = Math.PI / 2; const hub = drum(0.034, 0.04, s.coal, at(0.09, 0.775, 0.17), "x"); arm.add(hub);
    arm.add(cable([at(0.1, 0.77, 0.17), at(0.17, 0.72, 0.17), at(0.27, 0.5, 0.12), at(0.29, 0.2, 0.08), at(0.2, -0.12, 0.08), at(0.07, -0.21, 0.07), at(0.0, -0.2, 0.06)], 0.0105, s.rubber), drum(0.02, 0.03, s.coal, at(0.012, -0.2, 0.06), "x")); g.add(arm); return arm;
  });
  weld(g); return { body: g, spots: () => [[0.3, 1.69, 0.13], [0.13, 1.0, 0.16], [0.03, 0.905, 0.19], [-0.29, 1.68, 0.08]], run: (t) => { arms.forEach((a, i) => { const k = i ? 1 : -1; a.rotation.z = -k * 0.035 * (0.5 - 0.5 * Math.cos(t * 0.9)); }); show.draw(t); } };
}
