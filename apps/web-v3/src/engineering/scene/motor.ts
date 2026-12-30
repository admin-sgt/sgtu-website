/** The drive motor, as it comes apart on a workshop bench. The shaft runs along z; + is the drive end. */
import * as THREE from "three";
import { Part, box, capScrew, cyl, extrude, lathe, tube, type Mats, type V3 } from "./geometry";
import type { Exploding } from "./kart";

const TAU = Math.PI * 2;
const at = (r: number, a: number, z = 0): V3 => [Math.cos(a) * r, Math.sin(a) * r, z];

/** A roller-chain sprocket: rounded tooth gaps, lightening holes. */
export function sprocket(n: number, r: number, holes = 6): THREE.Shape {
  const s = new THREE.Shape(), k = 10;
  for (let i = 0; i < n * k; i++) { const u = (i % k) / k, a = (i / (n * k)) * TAU, q = r + 0.0062 * Math.max(0, Math.sin(u * Math.PI)) ** 0.55 - 0.0012; if (i) s.lineTo(Math.cos(a) * q, Math.sin(a) * q); else s.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
  s.closePath();
  for (let i = 0; i < holes; i++) { const h = new THREE.Path(), a = (i / holes) * TAU; h.absarc(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, r * 0.17, 0, TAU, true); s.holes.push(h); }
  return s;
}

export function buildMotor(mats: Mats, lineMat: THREE.LineBasicMaterial) {
  const group = new THREE.Group(), layers: Exploding[] = [], rotor: THREE.Object3D[] = [];
  const named: Record<string, THREE.Object3D> = {};
  /** `z` is where the part sits in the closed motor, `apart` where its centre goes on the bench. */
  const layer = (name: string, p: Part, z: number, apart: number, spin = false, up = 0) => {
    const g = p.bake(mats, lineMat); g.position.z = z; group.add(g); named[name] = g;
    layers.push({ group: g, home: new THREE.Vector3(0, 0, z), out: new THREE.Vector3(0, up, apart - z) });
    if (spin) rotor.push(g);
  };

  /* Housing: cast barrel, cooling fins, flanges with bolt bosses, feet */
  const cs = new Part("case");
  cs.add("turned", lathe([[0.0725, -0.06], [0.0735, -0.0605], [0.0815, -0.0605], [0.0815, -0.052], [0.079, -0.05]], 96));
  cs.add("turned", lathe([[0.079, 0.05], [0.0815, 0.052], [0.0815, 0.0605], [0.0735, 0.0605], [0.0725, 0.06]], 96));
  cs.add("cast", lathe([[0.079, -0.05], [0.079, 0.05]], 96)); cs.add("turned", lathe([[0.0725, 0.06], [0.0725, -0.06]], 96));
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * TAU, d = Math.abs(((a - Math.PI / 2 + Math.PI * 3) % TAU) - Math.PI), foot = Math.abs(Math.cos(a)) < 0.72 && Math.sin(a) < 0;
    if (d < 0.5 || foot) continue;
    const fin = new THREE.Shape(); fin.moveTo(0, -0.0016); fin.lineTo(0.0165, -0.0008); fin.lineTo(0.0165, 0.0008); fin.lineTo(0, 0.0016); fin.closePath();
    cs.add("cast", extrude(fin, 0.1, 0.0004, 1), at(0.0785, a), [0, 0, a]);
  }
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + TAU / 16; cs.add("cast", cyl(0.0068, 0.118, "z", 20), at(0.0835, a)); for (const s of [1, -1]) cs.add("chip", cyl(0.0027, 0.001, "z", 14), at(0.0845, a, 0.0594 * s)); }
  for (const s of [1, -1]) {
    cs.add("cast", box(0.022, 0.034, 0.1, 0.003), [0.05 * s, -0.081, 0]); cs.add("cast", box(0.052, 0.011, 0.112, 0.003), [0.064 * s, -0.099, 0]);
    for (const z of [0.038, -0.038]) { cs.add("steel", cyl(0.0085, 0.0014, "y", 28), [0.075 * s, -0.0932, z]); cs.add("screw", cyl(0.0056, 0.005, "y", 6), [0.075 * s, -0.0905, z]); }
  }
  cs.add("cast", box(0.066, 0.02, 0.074, 0.004), [0, 0.0835, 0]);
  cs.add("turned", box(0.06, 0.0012, 0.068, 0.0005, 1), [0, 0.0938, 0]);
  layer("case", cs, 0, -0.1);

  /* Terminal box: gasket, studs with lugs, three phase leads, glands */
  const tb = new Part("terminal");
  tb.add("gasket", box(0.064, 0.0022, 0.072, 0.001, 1), [0, 0.0954, 0]);
  tb.add("cast", box(0.066, 0.03, 0.074, 0.004), [0, 0.1115, 0]); tb.add("cast", box(0.07, 0.0055, 0.078, 0.002), [0, 0.1292, 0]);
  for (const x of [1, -1]) for (const z of [1, -1]) capScrew(tb, [0.028 * x, 0.132, 0.032 * z], [-Math.PI / 2, 0, 0], 0.0033, 0.006);
  for (const z of [-0.023, 0, 0.023]) {
    tb.add("screw", cyl(0.0098, 0.007, "x", 6), [0.0365, 0.112, z]); tb.add("plastic", cyl(0.0082, 0.012, "x", 28), [0.045, 0.112, z]);
    tb.add("cable", tube([[0.048, 0.112, z], [0.075, 0.113, z], [0.1, 0.125, z * 1.1], [0.115, 0.155, z * 1.15], [0.118, 0.182, z * 1.2]], 0.0052, 40));
    tb.add("plastic", tube([[0.117, 0.168, z * 1.18], [0.118, 0.185, z * 1.2]], 0.0058, 8)); tb.add("copper", cyl(0.0036, 0.012, "y", 16), [0.118, 0.19, z * 1.2]); tb.add("copper", box(0.0022, 0.018, 0.012, 0.0008, 1), [0.118, 0.203, z * 1.2]);
  }
  layer("terminal", tb, 0, -0.1, false, 0.075);

  /* Stator: laminated core, slot paper, end windings laced with cord */
  const st = new Part("stator"), slots = 24;
  st.add("lam", lathe([[0.0575, -0.045], [0.0718, -0.045], [0.0718, 0.045], [0.0575, 0.045], [0.0575, -0.045]], 96));
  for (let i = 0; i < slots; i++) {
    const a = ((i + 0.5) / slots) * TAU;
    st.add("lam", box(0.02, 0.0052, 0.09, 0.0004, 1), at(0.0485, a), [0, 0, a]); st.add("lam", box(0.0022, 0.009, 0.09, 0.0004, 1), at(0.0389, a), [0, 0, a]);
    st.add("paper", box(0.0165, 0.0062, 0.098, 0.0006, 1), at(0.0485, (i / slots) * TAU), [0, 0, (i / slots) * TAU]);
  }
  for (const s of [1, -1]) for (let i = 0; i < slots; i++) for (let k = 0; k < 6; k++) {
    const pts: V3[] = [], r0 = 0.0425 + (k % 3) * 0.0042, hgt = 0.0125 + (k > 2 ? 0.0055 : 0) + (i % 3) * 0.0012;
    for (let j = 0; j <= 6; j++) { const u = j / 6, a = ((i + u * 5) / slots) * TAU; pts.push(at(r0 + Math.sin(u * Math.PI) * 0.0062 + (u > 0.5 ? 0.0012 : 0), a, s * (0.047 + Math.sin(u * Math.PI) ** 0.6 * hgt))); }
    st.add("enamel", tube(pts, 0.00155, 14, false, 0.5, 6));
  }
  for (const s of [1, -1]) for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; st.add("paper", tube([at(0.041, a, 0.052 * s), at(0.048, a, 0.0685 * s), at(0.0592, a, 0.06 * s), at(0.0595, a, 0.051 * s)], 0.0011, 12, false, 0.5, 6)); }
  layer("stator", st, 0, 0.12);

  /* Rotor: laminated core, nickel-plated magnets, balancing holes, stepped shaft */
  const ro = new Part("rotor");
  ro.add("lam", lathe([[0.012, -0.044], [0.031, -0.044], [0.031, 0.044], [0.012, 0.044]], 72));
  for (let i = 0; i < 10; i++) {
    const a0 = (i / 10) * TAU + 0.035, a1 = ((i + 1) / 10) * TAU - 0.035, m = new THREE.Shape(); m.absarc(0, 0, 0.0362, a0, a1, false); m.absarc(0, 0, 0.0306, a1, a0, true); m.closePath();
    ro.add("nickel", extrude(m, 0.083, 0.0004, 1)); ro.add("chip", cyl(0.0024, 0.0006, "z", 16), at(0.0225, a0, 0.0442));
  }
  for (const s of [1, -1]) ro.add("turned", lathe([[0.012, 0.0438 * s], [0.0285, 0.0438 * s], [0.0285, 0.0462 * s], [0.012, 0.0475 * s]], 64));
  ro.add("turned", lathe([[0, -0.104], [0.0072, -0.104], [0.008, -0.103], [0.008, -0.078], [0.0098, -0.077], [0.0098, -0.056], [0.0135, -0.055], [0.0135, 0.055], [0.0098, 0.056], [0.0098, 0.08], [0.0088, 0.081], [0.0088, 0.122], [0.0078, 0.1232], [0.0062, 0.1235], [0.0062, 0.1395], [0.0054, 0.1405], [0, 0.1405]], 56));
  for (let i = 0; i < 9; i++) ro.add("screw", lathe([[0.006, -0.0004], [0.0067, 0], [0.006, 0.0004]], 28), [0, 0, 0.1255 + i * 0.0015]);
  ro.add("steel", box(0.005, 0.0042, 0.024, 0.0018), [0, 0.0088, 0.1]);
  layer("rotor", ro, 0, 0.35, true);

  /* Deep-groove ball bearings */
  const bearing = () => {
    const b = new Part("bearing");
    b.add("polish", lathe([[0.0165, -0.0062], [0.0205, -0.0062], [0.0212, -0.0055], [0.0212, 0.0055], [0.0205, 0.0062], [0.0165, 0.0062], [0.0176, 0], [0.0165, -0.0062]], 72));
    b.add("polish", lathe([[0.0098, -0.0062], [0.0134, -0.0062], [0.0124, 0], [0.0134, 0.0062], [0.0098, 0.0062], [0.0098, -0.0062]], 72));
    for (let i = 0; i < 9; i++) { b.add("polish", new THREE.SphereGeometry(0.0031, 24, 16), at(0.015, (i / 9) * TAU)); b.add("gold", box(0.0024, 0.0042, 0.0052, 0.0006, 1), at(0.015, ((i + 0.5) / 9) * TAU), [0, 0, ((i + 0.5) / 9) * TAU]); }
    return b;
  };
  layer("bearingF", bearing(), 0.068, 0.51); layer("bearingR", bearing(), -0.067, -0.24);

  /* End shields: ribbed castings with machined spigots and a bearing seat */
  const shield = (s: 1 | -1) => {
    const e = new Part("shield"), hub = s > 0 ? 0.03 : 0.028, f: V3 = s > 0 ? [0, 0, 0] : [Math.PI, 0, 0];
    e.add("turned", lathe([[0.0705, -0.006], [0.0722, -0.0055], [0.0722, 0], [0.0905, 0], [0.0915, 0.001], [0.0915, 0.0065], [0.0905, 0.0075], [0.081, 0.0075]], 96), [0, 0, 0], f);
    e.add("cast", lathe([[0.081, 0.0075], [0.076, 0.0058], [0.046, 0.0085], [hub + 0.004, 0.012], [hub, 0.02]], 96), [0, 0, 0], f);
    e.add("turned", lathe([[hub, 0.02], [hub - 0.001, 0.0212], [0.0165, 0.0212], [0.0165, 0.017], [0.0135, 0.017], [0.0135, 0.004], [0.0212, 0.004], [0.0212, -0.005], [0.026, -0.005], [0.03, 0.002]], 96), [0, 0, 0], f); e.add("cast", lathe([[0.03, 0.002], [0.0705, 0.001], [0.0705, -0.006]], 96), [0, 0, 0], f);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU, rib = new THREE.Shape(); rib.moveTo(0.027, 0.006); rib.lineTo(0.029, 0.0185); rib.lineTo(0.078, 0.0085); rib.lineTo(0.078, 0.004); rib.closePath();
      const g = extrude(rib, 0.0036, 0.0007, 2); g.rotateX(Math.PI / 2); e.add("cast", g, [0, 0, 0], [s > 0 ? 0 : Math.PI, 0, a], [1, 1, 1]);
      const b = a + TAU / 16; e.add("cast", cyl(0.0078, 0.0085, "z", 24), at(0.0845, b, 0.0043 * s)); e.add("turned", cyl(0.0066, 0.0006, "z", 24), at(0.0845, b, 0.0087 * s)); e.add("chip", cyl(0.0028, 0.0007, "z", 16), at(0.0845, b, 0.0089 * s));
    }
    return e;
  };
  layer("shieldF", shield(1), 0.061, 0.585); layer("shieldR", shield(-1), -0.061, -0.325);

  /* The screws that hold each shield on */
  const screws = (s: 1 | -1) => { const b = new Part("screws"); for (let i = 0; i < 8; i++) capScrew(b, at(0.0845, (i / 8) * TAU + TAU / 16, 0), [s > 0 ? 0 : Math.PI, 0, 0], 0.0047, 0.022); return b; };
  layer("screwsF", screws(1), 0.07, 0.672); layer("screwsR", screws(-1), -0.07, -0.405);

  /* Fan and its pressed-steel cover */
  const fan = new Part("fan");
  fan.add("plastic", lathe([[0.0082, -0.013], [0.0155, -0.013], [0.017, 0.004], [0.066, 0.006], [0.0665, 0.0085], [0.0082, 0.0085], [0.0082, -0.013]], 72));
  for (let i = 0; i < 11; i++) { const a = (i / 11) * TAU, b = new THREE.Shape(); b.moveTo(0.015, 0.006); b.lineTo(0.068, 0.006); b.lineTo(0.0715, -0.004); b.lineTo(0.064, -0.0145); b.lineTo(0.03, -0.012); b.lineTo(0.015, -0.005); b.closePath(); const g = extrude(b, 0.0022, 0.0005, 2); g.rotateX(Math.PI / 2); fan.add("plastic", g, [0, 0, 0], [0, 0, a]); }
  layer("fan", fan, -0.092, -0.475, true);
  const cover = new Part("cover");
  cover.add("enamelled", lathe([[0.0935, 0.03], [0.095, 0.03], [0.095, -0.012], [0.091, -0.0195], [0.084, -0.022], [0.0835, -0.0208], [0.0898, -0.0185], [0.0935, -0.0115], [0.0935, 0.03]], 96));
  for (const r of [0.016, 0.0245, 0.033, 0.0415, 0.05, 0.0585, 0.067, 0.0755]) cover.add("enamelled", lathe([[r - 0.0014, -0.0215], [r, -0.0232], [r + 0.0014, -0.0215], [r, -0.0203], [r - 0.0014, -0.0215]], 72));
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; cover.add("enamelled", box(0.074, 0.0042, 0.0016, 0.0005, 1), at(0.05, a, -0.0212), [0, 0, a]); }
  cover.add("enamelled", cyl(0.0165, 0.0018, "z", 40), [0, 0, -0.0214]);
  for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + TAU / 8; cover.add("steel", cyl(0.0042, 0.003, "x", 6), at(0.0965, a, 0.022), [0, 0, a]); }
  layer("cover", cover, -0.1, -0.585);

  /* Drive sprocket, washer and lock nut */
  const sp = new Part("sprocket");
  sp.add("zinc", extrude(sprocket(14, 0.03, 0), 0.0058, 0.0008, 2)); sp.add("turned", lathe([[0.009, -0.012], [0.0165, -0.012], [0.0172, -0.0112], [0.0172, 0.0112], [0.0165, 0.012], [0.009, 0.012], [0.009, -0.012]], 48));
  for (let i = 0; i < 5; i++) sp.add("chip", cyl(0.0026, 0.0078, "z", 18), at(0.0232, (i / 5) * TAU));
  sp.add("screw", cyl(0.0022, 0.0012, "y", 6), [0, 0.0172, 0.0075]);
  layer("sprocket", sp, 0.104, 0.745, true);
  const nut = new Part("nut");
  nut.add("steel", lathe([[0.0066, -0.0062], [0.0125, -0.0062], [0.0125, -0.0046], [0.0066, -0.0046], [0.0066, -0.0062]], 40));
  const hex = new THREE.Shape(); for (let i = 0; i < 6; i++) { const [x, y] = at(0.0112, (i / 6) * TAU); if (i) hex.lineTo(x, y); else hex.moveTo(x, y); } hex.closePath(); const bore = new THREE.Path(); bore.absarc(0, 0, 0.0063, 0, TAU, true); hex.holes.push(bore);
  nut.add("zinc", extrude(hex, 0.0075, 0.0008, 2));
  layer("nut", nut, 0.123, 0.805, true);

  return { group, layers, rotor, named, centre: 0.06 };
}
