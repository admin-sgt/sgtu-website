/** The steering wheel and its display, taken apart as far as the software behind the glass. z faces the driver. */
import * as THREE from "three";
import { Part, box, capScrew, cyl, extrude, lathe, tube, type Mats, type V3 } from "./geometry";
import { canvasTexture, type Exploding } from "./kart";

const TAU = Math.PI * 2;
const rr = (w: number, h: number, r: number): THREE.Shape => { const s = new THREE.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false); s.absarc(x - r, y - r, r, 0, Math.PI / 2, false); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false); return s; };

export function buildCockpit(mats: Mats, lineMat: THREE.LineBasicMaterial) {
  const group = new THREE.Group(), named: Record<string, THREE.Object3D> = {}, hard: Exploding[] = [], layers: Exploding[] = [];
  const layer = (name: string, p: Part, z: number, out: number) => { const g = p.bake(mats, lineMat); g.position.z = z; group.add(g); named[name] = g; hard.push({ group: g, home: new THREE.Vector3(0, 0, z), out: new THREE.Vector3(0, 0, out) }); };

  /* Column and quick-release hub */
  const col = new Part("column");
  col.add("turned", lathe([[0, -0.5], [0.0095, -0.5], [0.0095, -0.012], [0.012, -0.011], [0.012, 0], [0, 0]], 40)); for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; col.add("turned", box(0.0016, 0.0016, 0.018, 0.0004, 1), [Math.cos(a) * 0.0122, Math.sin(a) * 0.0122, -0.004]); }
  layer("column", col, -0.034, -0.16);
  const hub = new Part("hub");
  hub.add("turned", lathe([[0.0126, -0.012], [0.024, -0.012], [0.0255, -0.0105], [0.0255, -0.003], [0.022, -0.002], [0.022, 0.004], [0.034, 0.005], [0.035, 0.006], [0.035, 0.0105], [0.034, 0.0115], [0.0126, 0.0115], [0.0126, -0.012]], 72));
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; capScrew(hub, [Math.cos(a) * 0.0285, Math.sin(a) * 0.0285, 0.0115], [0, 0, 0], 0.0032, 0.004); }
  layer("hub", hub, -0.02, -0.072);

  /* Wheel: machined plate, wrapped rim, stitching, grips, switches */
  const w = new Part("wheel");
  const rim = (a: number): V3 => { const c = Math.cos(a), s = Math.sin(a); return [c * 0.155, Math.max(s, -0.72) * 0.125 + (s > 0.86 ? -(s - 0.86) * 0.1 : 0), 0]; };
  const rimPts: V3[] = []; for (let i = 0; i < 48; i++) rimPts.push(rim((i / 48) * TAU));
  w.add("seat", tube(rimPts, 0.0142, 200, true, 0.5, 20));
  const seam = new THREE.CatmullRomCurve3(rimPts.map((p) => new THREE.Vector3(...p)), true, "catmullrom", 0.5);
  for (let i = 0; i < 150; i++) { const p = seam.getPointAt(i / 150), t = seam.getTangentAt(i / 150), n = new THREE.Vector3(-t.y, t.x, 0); w.add("cable", box(0.0036, 0.0008, 0.0008, 0.0003, 1), [p.x + n.x * 0.0142 * 0.72, p.y + n.y * 0.0142 * 0.72, 0.0101], [0, 0, Math.atan2(t.y, t.x) + 0.5]); }
  for (const s of [1, -1]) {
    w.add("orangeLeather", tube([[0.1505 * s, 0.058, 0], [0.155 * s, 0.03, 0], [0.1565 * s, 0, 0], [0.153 * s, -0.03, 0], [0.144 * s, -0.055, 0]], 0.0153, 40, false, 0.5, 20));
    const arm = new THREE.Shape(); arm.moveTo(0.02, 0.028); arm.lineTo(0.07, 0.017); arm.lineTo(0.143, 0.02); arm.lineTo(0.143, -0.02); arm.lineTo(0.07, -0.017); arm.lineTo(0.02, -0.028); arm.closePath(); for (const x of [0.088, 0.105, 0.121]) { const h = new THREE.Path(); h.absarc(x, 0, 0.0058, 0, TAU, true); arm.holes.push(h); }
    w.add("anodised", extrude(arm, 0.0045, 0.0005, 2), [0, 0, -0.004], [0, s > 0 ? 0 : Math.PI, 0]);
    for (const y of [0.034, -0.034]) { w.add("plastic", cyl(0.0098, 0.005, "z", 32), [0.086 * s, y, 0.001]); w.add("turned", lathe([[0.0066, 0.0025], [0.0086, 0.0025], [0.0086, 0.0045], [0.0066, 0.0045]], 32), [0.086 * s, y, 0.001]); w.add(y > 0 ? "button" : "buttonB", lathe([[0, 0.0062], [0.005, 0.0058], [0.0063, 0.0048], [0.0063, 0.002]], 32), [0.086 * s, y, 0.001]); }
  }
  w.add("anodised", extrude(rr(0.118, 0.098, 0.012), 0.0045, 0.0005, 2), [0, 0, -0.004]); w.add("anodised", box(0.03, 0.05, 0.0045, 0.001), [0, -0.068, -0.004]);
  layer("wheel", w, 0, 0);

  /* Display unit: rear housing, board with its processor, bezel and glass */
  const sh = new Part("shell");
  sh.add("plastic", extrude(rr(0.142, 0.1, 0.009), 0.0045, 0.0012, 3), [0, 0.004, -0.0015]);
  for (let i = 0; i < 9; i++) sh.add("chip", box(0.0024, 0.05, 0.0006, 0.0003, 1), [-0.032 + i * 0.008, 0.004, -0.0044]);
  for (const x of [1, -1]) for (const y of [1, -1]) { sh.add("plastic", cyl(0.0042, 0.007, "z", 20), [0.063 * x, 0.004 + 0.042 * y, 0.0025]); sh.add("brass", cyl(0.0024, 0.0074, "z", 16), [0.063 * x, 0.004 + 0.042 * y, 0.0027]); }
  layer("shell", sh, 0.004, 0.09);
  const pcb = new Part("pcb");
  pcb.add("pcb", extrude(rr(0.128, 0.086, 0.004), 0.0012, 0.0002, 1), [0, 0.004, 0]);
  pcb.add("steel", box(0.034, 0.03, 0.0022, 0.0007, 1), [-0.022, 0.012, 0.0014]); pcb.add("epoxy", box(0.019, 0.019, 0.0018, 0.0004, 1), [0.022, 0.016, 0.0013]); pcb.add("epoxy", box(0.012, 0.016, 0.0014, 0.0003, 1), [0.045, 0.016, 0.0012]); pcb.add("epoxy", box(0.012, 0.009, 0.0014, 0.0003, 1), [0.022, -0.008, 0.0012]);
  pcb.add("ceramic", box(0.03, 0.0052, 0.0024, 0.0006, 1), [-0.02, -0.028, 0.0014]); for (let i = 0; i < 20; i++) pcb.add("gold", box(0.0007, 0.004, 0.0004, 0.0001, 1), [-0.0335 + i * 0.0014, -0.0305, 0.0009]);
  for (let i = 0; i < 40; i++) { const x = 0.004 + (i % 10) * 0.0055, y = -0.018 - Math.floor(i / 10) * 0.0048; pcb.add(i % 3 ? "ceramic" : "chip", box(0.0019, 0.0011, 0.0008, 0.0001, 1), [x, y, 0.001]); }
  layer("pcb", pcb, 0.006, 0.17);
  const bz = new Part("bezel"), f = rr(0.146, 0.104, 0.011); f.holes.push(new THREE.Path(rr(0.1255, 0.082, 0.003).getPoints(8).reverse()));
  bz.add("plastic", extrude(f, 0.0046, 0.0008, 3), [0, 0.004, 0]); for (const x of [1, -1]) for (const y of [1, -1]) capScrew(bz, [0.0665 * x, 0.004 + 0.0455 * y, 0.0026], [0, 0, 0], 0.0022, 0.004);
  layer("bezel", bz, 0.0095, 0.255);

  /* Software: data, logic, interface */
  const screens: THREE.CanvasTexture[] = [], canvases: HTMLCanvasElement[] = [];
  for (let i = 0; i < 3; i++) {
    const [t, el] = canvasTexture(1280, 840, () => {}); screens.push(t); canvases.push(el);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.126, 0.0826), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, side: THREE.DoubleSide }));
    const g = new THREE.Group(); g.add(m); const z = 0.0125 - i * 0.0004; g.position.set(0, 0.004, z); m.renderOrder = 3 - i;
    group.add(g); named[["interface", "logic", "data"][i]] = g; layers.push({ group: g, home: new THREE.Vector3(0, 0.004, z), out: new THREE.Vector3(0, 0, [0.56, 0.44, 0.335][i]) });
  }
  return { group, layers, hard, screens, canvases, named };
}
