/** The computer that runs the kart's models: a graphics processor, its memory and the cooling it needs. y is up. */
import * as THREE from "three";
import { Part, box, capScrew, cyl, extrude, lathe, tube, type Mats, type V3 } from "./geometry";
import { canvasTexture, type Exploding } from "./kart";

const TAU = Math.PI * 2, flat: V3 = [-Math.PI / 2, 0, 0];
const L = 0.27, D = 0.118; // board length and depth
const rect = (w: number, d: number, r: number): THREE.Shape => { const s = new THREE.Shape(), x = w / 2, y = d / 2; s.moveTo(-x + r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false); s.absarc(x - r, y - r, r, 0, Math.PI / 2, false); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false); return s; };
const hole = (s: THREE.Shape, x: number, y: number, r: number) => { const h = new THREE.Path(); h.absarc(x, y, r, 0, TAU, true); s.holes.push(h); };

export function buildBrain(mats: Mats, lineMat: THREE.LineBasicMaterial) {
  const group = new THREE.Group(), layers: Exploding[] = [], named: Record<string, THREE.Object3D> = {}, fans: THREE.Object3D[] = [];
  const layer = (name: string, p: Part, y: number, out: number) => { const g = p.bake(mats, lineMat); g.position.y = y; group.add(g); named[name] = g; layers.push({ group: g, home: new THREE.Vector3(0, y, 0), out: new THREE.Vector3(0, out, 0) }); return g; };
  const mounts = [[-0.118, 0.046], [-0.118, -0.046], [0.118, 0.046], [0.118, -0.046]] as const;

  /* Backplate */
  const bp = new Part("backplate"), bs = rect(L, D, 0.005);
  for (let i = 0; i < 9; i++) { const h = new THREE.Path(), x = 0.062 + i * 0.0068; h.moveTo(x, -0.034); h.lineTo(x + 0.012, 0.034); h.lineTo(x + 0.0152, 0.034); h.lineTo(x + 0.0032, -0.034); h.closePath(); if (x < 0.112) bs.holes.push(h); }
  bp.add("anodised", extrude(bs, 0.0018, 0.0005, 2), [0, 0, 0], flat);
  for (const [x, z] of mounts) bp.add("brass", cyl(0.0034, 0.005, "y", 6), [x, 0.003, z]);
  layer("backplate", bp, -0.007, -0.205);

  /* Board */
  const b = new Part("board"), Y = 0.001, outline = rect(L - 0.004, D - 0.004, 0.003);
  for (const [x, z] of mounts) hole(outline, x, z, 0.0022);
  b.add("pcbBlack", extrude(outline, 0.0016, 0.0002, 1), [0, 0, 0], flat);
  b.add("pcbBlack", box(0.088, 0.0018, 0.012, 0.0003, 1), [-0.048, 0, 0.0625]); for (let i = 0; i < 41; i++) if (i !== 9) b.add("gold", box(0.0013, 0.0004, 0.0085, 0.0001, 1), [-0.09 + i * 0.0021, 0.0009, 0.0635]);
  // Processor: substrate, stiffener ring, bare die, edge capacitors
  b.add("substrate", box(0.05, 0.0018, 0.05, 0.0004, 1), [-0.022, Y + 0.0009, 0]);
  const ring = rect(0.049, 0.049, 0.002); ring.holes.push(new THREE.Path(rect(0.04, 0.04, 0.0015).getPoints(8).reverse())); b.add("nickel", extrude(ring, 0.0013, 0.0002, 1), [-0.022, Y + 0.0025, 0], flat);
  b.add("die", box(0.0255, 0.0014, 0.0275, 0.0002, 1), [-0.022, Y + 0.0025, 0]); b.add("epoxy", box(0.0272, 0.0006, 0.0292, 0.0002, 1), [-0.022, Y + 0.0021, 0]);
  for (let i = 0; i < 9; i++) for (const s of [1, -1]) { b.add("ceramic", box(0.0016, 0.0008, 0.0009, 0.0001, 1), [-0.022 - 0.014 + i * 0.0035, Y + 0.0022, 0.0172 * s]); b.add("ceramic", box(0.0009, 0.0008, 0.0016, 0.0001, 1), [-0.022 + 0.0165 * s, Y + 0.0022, -0.014 + i * 0.0035]); }
  // Memory around three sides
  for (const [x, z] of [[-0.066, -0.026], [-0.066, 0], [-0.066, 0.026], [0.022, -0.026], [0.022, 0], [0.022, 0.026], [-0.036, -0.043], [-0.008, -0.043]] as const) { const side = Math.abs(z) > 0.04; b.add("epoxy", box(side ? 0.0205 : 0.0145, 0.0016, side ? 0.0145 : 0.0205, 0.0002, 1), [x, Y + 0.0011, z]); b.add("chip", cyl(0.0006, 0.0002, "y", 10), [x - 0.0045, Y + 0.002, z - 0.0045]); }
  // Power stages: chokes, drivers, polymer capacitors
  for (let i = 0; i < 8; i++) { const z = -0.044 + i * 0.0122; b.add("ferrite", box(0.0102, 0.0068, 0.0102, 0.0008, 2), [0.052, Y + 0.0034, z]); b.add("tin", box(0.0112, 0.0012, 0.0042, 0.0002, 1), [0.052, Y + 0.0007, z]); b.add("epoxy", box(0.0062, 0.0011, 0.0072, 0.0002, 1), [0.0405, Y + 0.0006, z]); for (const x of [0.0655, 0.075]) { b.add("tin", cyl(0.0039, 0.0064, "y", 28), [x, Y + 0.0032, z]); b.add("chip", box(0.0042, 0.0001, 0.0022, 0.00005, 1), [x + 0.0016, Y + 0.00645, z]); } }
  b.add("plastic", box(0.026, 0.012, 0.013, 0.001), [0.099, Y + 0.006, -0.05]); for (let i = 0; i < 6; i++) for (const y of [0.004, 0.0088]) b.add("chip", box(0.0032, 0.0032, 0.0006, 0.0003, 1), [0.0885 + i * 0.0042, Y + y, -0.0567]);
  let seed = 23; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const busy = [[-0.022, 0, 0.029, 0.029], [-0.066, 0, 0.012, 0.04], [0.022, 0, 0.012, 0.04], [-0.022, -0.043, 0.028, 0.011], [0.06, 0, 0.027, 0.056], [0.099, -0.05, 0.018, 0.012]];
  for (let x = -0.126; x < 0.128; x += 0.0052) for (let z = -0.05; z < 0.052; z += 0.0044) { if (rnd() > 0.5 || busy.some(([a, c, w, d]) => Math.abs(x - a) < w && Math.abs(z - c) < d) || mounts.some(([a, c]) => Math.hypot(x - a, z - c) < 0.007)) continue; const big = rnd() > 0.93; b.add(rnd() > 0.45 ? "ceramic" : "chip", box(big ? 0.0034 : 0.0015, big ? 0.0011 : 0.0007, big ? 0.0026 : 0.0009, 0.0001, 1), [x, Y + 0.0004, z]); for (const s of [1, -1]) b.add("tin", box(0.0005, big ? 0.0011 : 0.0007, big ? 0.0027 : 0.00095, 0.0001, 1), [x + s * (big ? 0.0018 : 0.0009), Y + 0.0004, z]); }
  const board = layer("board", b, 0, -0.115);
  const M = "Menlo, Consolas, monospace";
  const print = (w: number, d: number, px: number, draw: (c: CanvasRenderingContext2D) => void, x: number, y: number, z: number) => { const [t] = canvasTexture(px, Math.round((px * d) / w), draw); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); board.add(m); return m; };
  const prints = [
    print(0.0255, 0.0275, 256, (c) => { c.fillStyle = "rgba(225,228,232,.6)"; c.font = `600 30px ${M}`; c.fillText("SGT AI", 26, 118); c.font = `500 20px ${M}`; c.fillText("EV LAB", 26, 148); }, -0.022, Y + 0.0033, 0),
    print(L, D, 2048, (c) => { const k = 2048 / L; c.fillStyle = "rgba(226,228,230,.85)"; c.font = `700 30px ${M}`; c.fillText("VISION COMPUTER", 60, (D / 2 + 0.04) * k); c.font = `500 20px ${M}`; for (let i = 0; i < 8; i++) c.fillText(`L${i + 1}`, (0.052 + L / 2 - 0.012) * k, (D / 2 - 0.0425 + i * 0.0122) * k); c.strokeStyle = "rgba(226,228,230,.7)"; c.lineWidth = 3; c.strokeRect((L / 2 - 0.022 - 0.0265) * k, (D / 2 - 0.0265) * k, 0.053 * k, 0.053 * k); }, 0, 0.0011, 0),
  ];

  /* Cooler: copper base, heat pipes, folded fins */
  const h = new Part("cooler");
  h.add("copperBase", box(0.062, 0.0045, 0.062, 0.0008, 2), [-0.022, 0.0022, 0]);
  for (let i = 0; i < 5; i++) { const z = -0.036 + i * 0.018, zi = -0.022 + i * 0.011; h.add("copperBase", tube([[-0.118, 0.018, z], [-0.075, 0.0165, z], [-0.052, 0.0075, zi], [-0.022, 0.0062, zi], [0.012, 0.0072, zi], [0.036, 0.0165, z], [0.12, 0.018, z]], 0.0032, 70, false, 0.5, 14)); h.add("copperBase", new THREE.SphereGeometry(0.0032, 14, 10), [0.12, 0.018, z]); h.add("copperBase", new THREE.SphereGeometry(0.0032, 14, 10), [-0.118, 0.018, z]); }
  for (let i = 0; i < 92; i++) { const x = -0.1145 + i * 0.00252, mid = x > -0.058 && x < 0.016; h.add("tin", new THREE.BoxGeometry(0.00042, mid ? 0.0165 : 0.0235, 0.102), [x, mid ? 0.0215 : 0.018, 0]); }
  for (const s of [1, -1]) h.add("tin", new THREE.BoxGeometry(0.2298, 0.0004, 0.0052), [0, 0.0299, 0.0484 * s]);
  layer("cooler", h, 0.0075, -0.015);

  /* Fans */
  const fx = [-0.066, 0.066], R = 0.049;
  const fanLayer = new THREE.Group(); fanLayer.position.y = 0.043;
  for (const [n, x] of fx.entries()) {
    const f = new Part("fan");
    for (let i = 0; i < 11; i++) {
      // Each blade sweeps back and twists from hub to tip.
      const pos: number[] = [], idx: number[] = [], U = 12, V = 6, a0 = (i / 11) * TAU;
      for (let u = 0; u <= U; u++) for (let v = 0; v <= V; v++) { const t = u / U, r = 0.0165 + t * (R - 0.0175), wide = 0.4 - t * 0.02, a = a0 + t * t * 0.42 + (v / V - 0.5) * wide * (n ? -1 : 1) * -1, pitch = 0.0095 - t * 0.0028; pos.push(Math.cos(a) * r, (v / V - 0.5) * pitch + Math.sin((v / V) * Math.PI) * 0.0012, Math.sin(a) * r); }
      for (let u = 0; u < U; u++) for (let v = 0; v < V; v++) { const q = u * (V + 1) + v; idx.push(q, q + 1, q + V + 1, q + 1, q + V + 2, q + V + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); f.add("plastic", g);
    }
    const hub = lathe([[0, 0.0066], [0.0135, 0.0066], [0.0168, 0.005], [0.0172, 0.003], [0.0172, -0.0055], [0.016, -0.0055]], 56); hub.rotateX(-Math.PI / 2); f.add("plastic", hub);
    const badge = lathe([[0, 0.0071], [0.0112, 0.0071], [0.0116, 0.0067]], 48); badge.rotateX(-Math.PI / 2); f.add("turned", badge);
    const hoop = lathe([[R - 0.0012, -0.003], [R - 0.0002, -0.003], [R - 0.0002, 0.003], [R - 0.0012, 0.003], [R - 0.0012, -0.003]], 80); hoop.rotateX(-Math.PI / 2); f.add("plastic", hoop);
    const g = f.bake(mats, null); g.position.x = x; fanLayer.add(g); fans.push(g);
  }
  group.add(fanLayer); named.fans = fanLayer; layers.push({ group: fanLayer, home: new THREE.Vector3(0, 0.043, 0), out: new THREE.Vector3(0, 0.085, 0) });

  /* Shroud */
  const sh = new Part("shroud"), top = rect(L + 0.004, D + 0.004, 0.009); for (const x of fx) hole(top, x, 0, R + 0.0018);
  sh.add("anodised", extrude(top, 0.0028, 0.001, 3), [0, 0, 0], flat);
  for (const x of fx) { const rim = lathe([[R + 0.0016, -0.013], [R + 0.0026, -0.013], [R + 0.0026, 0.0014], [R + 0.0052, 0.0022], [R + 0.0052, 0.003], [R + 0.0024, 0.0034], [R + 0.0016, 0.002]], 96); rim.rotateX(-Math.PI / 2); sh.add("turned", rim, [x, 0, 0]); }
  for (const s of [1, -1]) { sh.add("anodised", box(L - 0.016, 0.026, 0.0026, 0.0009, 2), [0, -0.0135, (D / 2 + 0.0006) * s]); sh.add("brass", box(0.058, 0.0024, 0.0008, 0.0003, 1), [-0.085, -0.008, (D / 2 + 0.0021) * s]); sh.add("anodised", box(0.0026, 0.011, D - 0.018, 0.0009, 2), [(L / 2 + 0.0006) * s, -0.006, 0]); }
  for (const x of [-0.128, 0, 0.128]) for (const z of [0.053, -0.053]) capScrew(sh, [x, 0.0022, z], flat, 0.0026, 0.006);
  layer("shroud", sh, 0.046, 0.185);
  return { group, layers, fans, named, prints };
}
