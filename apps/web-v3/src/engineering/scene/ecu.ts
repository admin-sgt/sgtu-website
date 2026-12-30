/** The motor's control unit: a sealed aluminium housing around a populated circuit board. y is up. */
import * as THREE from "three";
import { Part, box, capScrew, cyl, extrude, lathe, tube, type Mats, type V3 } from "./geometry";
import { canvasTexture, dotTexture, type Exploding } from "./kart";

const TAU = Math.PI * 2;
const plate = (w: number, d: number, r: number): THREE.Shape => { const s = new THREE.Shape(), x = w / 2, y = d / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2, false); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false); return s; };
const frame = (w: number, d: number, r: number, t: number) => { const s = plate(w, d, r); s.holes.push(new THREE.Path(plate(w - 2 * t, d - 2 * t, Math.max(0.001, r - t)).getPoints(10).reverse())); return s; };
const flat: V3 = [-Math.PI / 2, 0, 0];

export function buildEcu(mats: Mats, lineMat: THREE.LineBasicMaterial) {
  const group = new THREE.Group(), layers: Exploding[] = [], named: Record<string, THREE.Object3D> = {};
  const layer = (name: string, p: Part, y: number, out: number) => { const g = p.bake(mats, lineMat); g.position.y = y; group.add(g); named[name] = g; layers.push({ group: g, home: new THREE.Vector3(0, y, 0), out: new THREE.Vector3(0, out, 0) }); return g; };
  const corners = [[1, 1], [1, -1], [-1, 1], [-1, -1]] as const;

  /* Tray: a casting with bosses, floor ribs, mounting ears and a mouth for the connector */
  const tray = new Part("tray");
  tray.add("cast", extrude(plate(0.25, 0.17, 0.012), 0.006, 0.0008, 2), [0, -0.0255, 0], flat);
  const wall = 0.034;
  for (const s of [1, -1]) tray.add("cast", box(0.226, wall, 0.006, 0.0012, 2), [0, -0.0065, 0.082 * s]);
  tray.add("cast", box(0.006, wall, 0.146, 0.0012, 2), [0.122, -0.0065, 0]);
  for (const s of [1, -1]) tray.add("cast", box(0.006, wall, 0.036, 0.0012, 2), [-0.122, -0.0065, 0.056 * s]);
  tray.add("cast", box(0.006, 0.008, 0.08, 0.001, 2), [-0.122, -0.0185, 0]);
  for (const [x, z] of corners) {
    const g = lathe([[0.006, -wall / 2], [0.0125, -wall / 2], [0.0125, wall / 2], [0.0042, wall / 2], [0.0042, 0]], 32); g.rotateX(-Math.PI / 2); tray.add("cast", g, [0.1125 * x, -0.0065, 0.0725 * z]);
    tray.add("turned", cyl(0.0085, 0.0005, "y", 28), [0.1125 * x, 0.0107, 0.0725 * z]); tray.add("chip", cyl(0.0024, 0.0006, "y", 16), [0.1125 * x, 0.0109, 0.0725 * z]);
    tray.add("cast", box(0.022, 0.007, 0.03, 0.0035), [0.134 * x, -0.0245, 0.05 * z]); tray.add("chip", cyl(0.0038, 0.0073, "y", 20), [0.137 * x, -0.0245, 0.05 * z]);
    tray.add("brass", cyl(0.0036, 0.012, "y", 6), [0.092 * x, -0.0165, 0.058 * z]);
  }
  for (let i = 0; i < 5; i++) tray.add("cast", box(0.2, 0.004, 0.0024, 0.0008, 1), [0, -0.0208, -0.048 + i * 0.024]);
  layer("tray", tray, 0, -0.2);

  /* Moulded silicone seal */
  const seal = new Part("seal");
  seal.add("gasket", extrude(frame(0.247, 0.167, 0.011, 0.0052), 0.0016, 0.0005, 2), [0, 0, 0], flat);
  seal.add("gasket", extrude(frame(0.2445, 0.1645, 0.0098, 0.0022), 0.0034, 0.0006, 2), [0, 0, 0], flat);
  layer("seal", seal, 0.0125, -0.118);

  /* The board */
  const b = new Part("board"), Y = 0.0016;
  const outline = plate(0.218, 0.146, 0.004); for (const [x, z] of corners) { const h = new THREE.Path(); h.absarc(0.092 * x, 0.058 * z, 0.0026, 0, TAU, true); outline.holes.push(h); }
  b.add("pcb", extrude(outline, 0.0026, 0.0003, 1), [0, 0, 0], flat);
  for (const [x, z] of corners) { const g = lathe([[0.0027, -0.0019], [0.0056, -0.0019], [0.0056, 0.0019], [0.0027, 0.0019]], 28); g.rotateX(Math.PI / 2); b.add("tin", g, [0.092 * x, 0, 0.058 * z]); }
  // Gull-wing leads down two or four sides of a package.
  const chip = (x: number, z: number, w: number, d: number, pins: number, h: number, quad = false) => {
    b.add("epoxy", box(w, h, d, 0.0006, 2), [x, Y + 0.0008 + h / 2, z]); b.add("chip", cyl(0.0008, 0.0002, "y", 12), [x - w / 2 + 0.0025, Y + 0.0009 + h, z - d / 2 + 0.0025]);
    const lead = (px: number, pz: number, dx: number, dz: number, pw: number) => {
      const sx = dx ? 0.0016 : pw, sz = dz ? 0.0016 : pw;
      b.add("tin", box(sx, 0.0004, sz, 0.0001, 1), [px + dx * 0.0006, Y + 0.0008 + h * 0.45, pz + dz * 0.0006]); b.add("tin", box(dx ? 0.0004 : pw, h * 0.45, dz ? 0.0004 : pw, 0.0001, 1), [px + dx * 0.0014, Y + 0.0006 + h * 0.22, pz + dz * 0.0014]); b.add("tin", box(sx, 0.0004, sz, 0.0001, 1), [px + dx * 0.0021, Y + 0.0003, pz + dz * 0.0021]);
    };
    for (let i = 0; i < pins; i++) { const u = ((i + 0.5) / pins - 0.5) * 0.92; for (const s of [1, -1]) { lead(x + u * w, z + (s * d) / 2, 0, s, (w / pins) * 0.45); if (quad) lead(x + (s * w) / 2, z + u * d, s, 0, (d / pins) * 0.45); } }
  };
  chip(0.012, 0.006, 0.036, 0.036, 22, 0.0034, true); // processor
  chip(-0.047, 0.03, 0.022, 0.0125, 10, 0.0026); chip(-0.047, 0.006, 0.022, 0.0125, 10, 0.0026); chip(0.066, 0.036, 0.015, 0.015, 9, 0.0022, true); chip(0.066, 0.008, 0.017, 0.0095, 8, 0.0024);
  b.add("steel", box(0.0115, 0.0036, 0.0046, 0.0018, 3), [0.012, Y + 0.0018, 0.037]); // crystal
  // Power stage: six transistors with tinned tabs along the front edge
  for (let i = 0; i < 6; i++) { const x = -0.03 + i * 0.0205; b.add("epoxy", box(0.0102, 0.0044, 0.0092, 0.0005, 2), [x, Y + 0.0024, 0.056]); b.add("tin", box(0.0108, 0.0013, 0.0052, 0.0003, 1), [x, Y + 0.0008, 0.0632]); for (const d of [-0.0028, 0, 0.0028]) b.add("tin", box(0.0012, 0.0008, 0.0046, 0.0002, 1), [x + d, Y + 0.0005, 0.0496]); }
  // Bulk capacitors: sleeved cans with vented tops
  for (let i = 0; i < 5; i++) {
    const x = -0.082 + i * 0.0208, z = -0.05, H = 0.0215;
    const can = lathe([[0, 0], [0.0088, 0], [0.0094, 0.0006], [0.0094, 0.0028], [0.0088, 0.0036], [0.0094, 0.0045], [0.0094, H - 0.0008], [0.0086, H]], 48); can.rotateX(-Math.PI / 2); b.add("sleeve", can, [x, Y, z]);
    b.add("tin", cyl(0.0083, 0.0005, "y", 40), [x, Y + H - 0.0003, z]); for (const r of [0, Math.PI / 2]) b.add("dark", box(0.0125, 0.0002, 0.0005, 0.0001, 1), [x, Y + H + 0.00005, z], [0, r + 0.4, 0]);
    b.add("tin", box(0.0032, H * 0.72, 0.0003, 0.0001, 1), [x, Y + H * 0.52, z + 0.0095]);
  }
  // Wound inductors on ferrite rings
  for (let i = 0; i < 3; i++) {
    const x = 0.031 + i * 0.0275, z = -0.05, t = lathe([[0.0052, -0.0036], [0.0096, -0.0036], [0.0104, -0.0028], [0.0104, 0.0028], [0.0096, 0.0036], [0.0052, 0.0036], [0.0052, -0.0036]], 40); t.rotateX(Math.PI / 2); b.add("ferrite", t, [x, Y + 0.0056, z]);
    for (let k = 0; k < 17; k++) { const a = (k / 19) * TAU; const q: V3[] = []; for (let j = 0; j < 8; j++) { const u = (j / 8) * TAU; q.push([0.0078 + Math.sign(Math.cos(u)) * Math.abs(Math.cos(u)) ** 0.5 * 0.0036, Math.sign(Math.sin(u)) * Math.abs(Math.sin(u)) ** 0.5 * 0.0046, 0]); } b.add("enamel", tube(q, 0.00072, 20, true, 0.5, 6), [x, Y + 0.0056, z], [0, a, 0]); }
  }
  // Sealed 24-way connector
  b.add("plastic", box(0.03, 0.0215, 0.072, 0.0022), [-0.106, 0.0125, 0]); b.add("plastic", box(0.008, 0.026, 0.08, 0.002), [-0.1115, 0.0125, 0]);
  b.add("chip", box(0.001, 0.0165, 0.066, 0.0004, 1), [-0.1212, 0.0125, 0]); for (const s of [1, -1]) b.add("plastic", box(0.012, 0.004, 0.01, 0.001), [-0.115, 0.0265, 0.02 * s]);
  for (let i = 0; i < 12; i++) for (const y of [0.008, 0.0165]) b.add("gold", box(0.007, 0.0016, 0.0016, 0.0003, 1), [-0.1235, y, -0.0286 + i * 0.0052]);
  // Bus bars and the current shunt
  for (const s of [1, -1]) { b.add("copper", box(0.016, 0.0018, 0.0085, 0.0005, 1), [0.098, Y + 0.0045, -0.012 * s - 0.004]); b.add("brass", cyl(0.0034, 0.012, "y", 24), [0.1, Y + 0.0065, -0.012 * s - 0.004]); b.add("tin", cyl(0.0062, 0.0032, "y", 6), [0.1, Y + 0.0068, -0.012 * s - 0.004]); }
  // Small parts, in the neat rows a placement machine leaves
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const busy = [[0.012, 0.006, 0.026, 0.026], [-0.047, 0.03, 0.016, 0.012], [-0.047, 0.006, 0.016, 0.012], [0.066, 0.036, 0.013, 0.013], [0.066, 0.008, 0.013, 0.01], [0.012, 0.037, 0.008, 0.005], [0.098, -0.004, 0.012, 0.022], [-0.106, 0, 0.022, 0.046]];
  for (let gx = -0.088; gx < 0.09; gx += 0.0062) for (let gz = -0.034; gz < 0.045; gz += 0.0052) {
    if (rnd() > 0.62 || busy.some(([x, z, w, d]) => Math.abs(gx - x) < w && Math.abs(gz - z) < d)) continue;
    const t = rnd(), L = t > 0.5 ? 0.0032 : 0.0022, W = L * 0.52, turn = rnd() > 0.7 ? Math.PI / 2 : 0, h = t > 0.75 ? 0.0014 : 0.0008;
    b.add(t > 0.75 ? "ceramic" : t > 0.5 ? "chip" : "ceramic", box(L * 0.62, h, W, 0.0001, 1), [gx, Y + h / 2, gz], [0, turn, 0]);
    for (const s of [1, -1]) b.add("tin", box(L * 0.2, h * 1.04, W * 1.03, 0.0001, 1), [gx + (turn ? 0 : s * L * 0.41), Y + h / 2, gz - (turn ? s * L * 0.41 : 0)], [0, turn, 0]);
  }
  const boardG = layer("board", b, -0.006, -0.035);

  // Tracks run under the solder mask, so they are the board's own green, only lighter; pulses follow them.
  const paths: THREE.Vector3[][] = [];
  const route = (x0: number, z0: number, x1: number, z1: number, first: "x" | "z") => {
    const dx = x1 - x0, dz = z1 - z0, d = Math.min(Math.abs(dx), Math.abs(dz)), h = 0.0019;
    const mid = first === "x" ? [x1 - Math.sign(dx) * d, z0] : [x0, z1 - Math.sign(dz) * d];
    paths.push([new THREE.Vector3(x0, h, z0), new THREE.Vector3(mid[0], h, mid[1]), new THREE.Vector3(x1, h, z1)]);
  };
  for (let i = 0; i < 12; i++) { route(-0.008, -0.009 + i * 0.0027, -0.09, -0.028 + i * 0.005, "x"); route(0.032, -0.009 + i * 0.0027, 0.09, -0.026 + i * 0.0052, "x"); route(-0.003 + i * 0.0028, -0.014, -0.082 + i * 0.015, -0.038, "z"); route(-0.004 + i * 0.0028, 0.026, -0.034 + i * 0.0098, 0.048, "z"); }
  const tr = new Part("traces");
  for (const p of paths) { for (let i = 0; i < 2; i++) { const a = p[i], c = p[i + 1], L = a.distanceTo(c); if (L < 1e-4) continue; tr.add("trace", new THREE.BoxGeometry(L + 0.0005, 0.0003, 0.0009), [(a.x + c.x) / 2, 0.0016, (a.z + c.z) / 2], [0, -Math.atan2(c.z - a.z, c.x - a.x), 0]); } const via = lathe([[0.0004, 0.0003], [0.0011, 0.0003], [0.0011, -0.0003]], 12); via.rotateX(-Math.PI / 2); tr.add("tin", via, [p[2].x, 0.0016, p[2].z]); }
  boardG.add(tr.bake(mats, null, false));

  // Printed legend and laser marking
  const print = (w: number, d: number, px: number, draw: (c: CanvasRenderingContext2D, W: number, H: number) => void, x: number, y: number, z: number) => {
    const [t] = canvasTexture(px, Math.round((px * d) / w), (c) => draw(c, px, Math.round((px * d) / w)));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); boardG.add(m); return m;
  };
  const M = "Menlo, Consolas, monospace";
  const prints = [
    print(0.218, 0.146, 2048, (c, W, H) => {
      const k = W / 0.218, X = (x: number) => (x + 0.109) * k, Z = (z: number) => (z + 0.073) * k; c.strokeStyle = c.fillStyle = "rgba(236,244,238,.92)"; c.lineWidth = 3;
      for (const [x, z, w, d] of [[0.012, 0.006, 0.043, 0.043], [-0.047, 0.03, 0.026, 0.019], [-0.047, 0.006, 0.026, 0.019], [0.066, 0.036, 0.021, 0.021], [0.066, 0.008, 0.021, 0.016]]) c.strokeRect(X(x - w / 2), Z(z - d / 2), w * k, d * k);
      for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(X(-0.082 + i * 0.0208), Z(-0.05), 0.0101 * k, 0, 7); c.stroke(); }
      c.font = `600 24px ${M}`; const T: [string, number, number][] = [["U1", -0.013, -0.0175], ["U2", -0.061, 0.0185], ["U3", -0.061, -0.0055], ["U4", 0.0545, 0.0235], ["U5", 0.0545, -0.0015], ["Y1", 0.021, 0.0385], ["J1", -0.089, 0.043]]; for (const [s, x, z] of T) c.fillText(s, X(x), Z(z));
      for (let i = 0; i < 6; i++) c.fillText(`Q${i + 1}`, X(-0.034 + i * 0.0205), Z(0.0715)); for (let i = 0; i < 5; i++) c.fillText(`C${i + 1}`, X(-0.085 + i * 0.0208), Z(-0.0628)); for (let i = 0; i < 3; i++) c.fillText(`L${i + 1}`, X(0.028 + i * 0.0275), Z(-0.0642));
      c.font = `700 34px ${M}`; c.fillText("MOTOR CONTROL", X(-0.0865), Z(0.0585)); c.font = `500 22px ${M}`; c.fillText("SGT EV LAB", X(-0.0865), Z(0.0645)); void H;
    }, 0, 0.0018, 0),
    print(0.03, 0.03, 256, (c) => { c.fillStyle = "rgba(196,200,205,.75)"; c.font = `600 30px ${M}`; c.fillText("SGT", 26, 112); c.font = `500 23px ${M}`; c.fillText("MCU 32-BIT", 26, 148); c.fillText("EV LAB", 26, 180); }, 0.012, 0.0062, 0.006),
  ];
  const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(paths.length * 3), 3));
  const pulses = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xa8ffd2, size: 0.0036, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: dotTexture() }));
  pulses.frustumCulled = false; pulses.visible = false; boardG.add(pulses);

  /* Thermal pads, lid, screws */
  const pad = new Part("pad");
  pad.add("pad", box(0.128, 0.0026, 0.024, 0.0008, 2), [0.02, 0, 0.056]); pad.add("pad", box(0.04, 0.0026, 0.04, 0.0008, 2), [0.012, 0, 0.004]);
  layer("pad", pad, 0.0105, 0.06);
  const lid = new Part("lid");
  lid.add("brushed", extrude(plate(0.25, 0.17, 0.012), 0.0055, 0.0008, 2), [0, 0, 0], flat);
  for (let i = 0; i < 19; i++) { const z = -0.063 + i * 0.007, fin = new THREE.Shape(); fin.moveTo(-0.00105, 0); fin.lineTo(0.00105, 0); fin.lineTo(0.00062, 0.0235); fin.lineTo(-0.00062, 0.0235); fin.closePath(); lid.add("brushed", extrude(fin, 0.196, 0.0002, 1), [0, 0.0025, z], [0, Math.PI / 2, 0]); }
  lid.add("brushed", box(0.112, 0.005, 0.02, 0.001, 1), [0.02, -0.004, 0.056]);
  for (const [x, z] of corners) lid.add("chip", cyl(0.0034, 0.0004, "y", 24), [0.1125 * x, 0.0036, 0.0725 * z]);
  layer("lid", lid, 0.0185, 0.155);
  const sc = new Part("screws"); for (const [x, z] of corners) { capScrew(sc, [0.1125 * x, 0, 0.0725 * z], [-Math.PI / 2, 0, 0], 0.0044, 0.02); sc.add("steel", cyl(0.0068, 0.0009, "y", 28), [0.1125 * x, -0.0005, 0.0725 * z]); }
  layer("screws", sc, 0.0225, 0.225);
  return { group, layers, pulses, paths, named, prints };
}
