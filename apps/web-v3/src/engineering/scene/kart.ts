/**
 * The electric kart: an original model, built in code from the proportions of
 * the kart students work on in the EV Lab (orange pods, tall seat, steel tube
 * frame). x is forward, y up, z to the driver's right. Units are metres.
 *
 * Every assembly is its own group so the page can take the machine apart:
 * `parts` for the whole kart, `motor`, `ecu`, `cockpit` and `sensor` in detail.
 */
import * as THREE from "three";
import { buildBrain } from "./brain";
import { buildCockpit } from "./cockpit";
import { buildEcu } from "./ecu";
import { buildMotor, sprocket } from "./motor";
import { finish } from "./surface";
import { Part, box, cyl, extrude, lathe, loft, tube, type Mats, type V3 } from "./geometry";

export type Exploding = { group: THREE.Group; home: THREE.Vector3; out: THREE.Vector3; spin?: V3 };
export type Kart = {
  root: THREE.Group;
  parts: Record<string, Exploding>;
  motor: ReturnType<typeof buildMotor>;
  ecu: ReturnType<typeof buildEcu>;
  brain: ReturnType<typeof buildBrain>;
  cockpit: ReturnType<typeof buildCockpit>;
  sensor: { group: THREE.Group; head: THREE.Object3D };
  wheels: { spin: THREE.Object3D; steer: THREE.Object3D; front: boolean }[];
  mats: Mats;
  lineMat: THREE.LineBasicMaterial;
};

const ORANGE = 0xff4a12;

export function makeMaterials(): Mats {
  const std = (o: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial(o);
  const two = THREE.DoubleSide;
  return {
    // Bodywork and running gear
    orange: finish(std({ color: ORANGE, roughness: 0.36, clearcoat: 1, clearcoatRoughness: 0.1 }), "painted"),
    white: finish(std({ color: 0xe4e6e8, roughness: 0.36, clearcoat: 1, clearcoatRoughness: 0.1 }), "painted"),
    black: finish(std({ color: 0x121315, roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.4 }), "moulded"),
    seat: finish(std({ color: 0x17181a, roughness: 0.68, sheen: 0.5, sheenRoughness: 0.5, side: two }), "moulded"),
    rubber: finish(std({ color: 0x101112, roughness: 0.88 }), "moulded"),
    frame: finish(std({ color: 0x25292f, metalness: 0.35, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3 }), "painted"),
    cable: finish(std({ color: 0xe8590c, roughness: 0.52 }), "moulded"),
    blue: std({ color: 0x1c46ff, roughness: 0.35, clearcoat: 0.8 }),
    lens: std({ color: 0x1a1030, roughness: 0.05, metalness: 0.4, clearcoat: 1, emissive: 0x3a0a14, emissiveIntensity: 0.3 }),
    // Metals, by how they were worked
    cast: finish(std({ color: 0x9b9e9f, metalness: 0.92, roughness: 0.56, side: two }), "cast"),
    turned: finish(std({ color: 0xc6c7c6, metalness: 1, roughness: 0.27, side: two }), "turned"),
    brushed: finish(std({ color: 0xb9bcbe, metalness: 1, roughness: 0.36, side: two }), "brushed"),
    lam: finish(std({ color: 0x74787c, metalness: 0.95, roughness: 0.46, side: two }), "laminated"),
    alu: finish(std({ color: 0xaaadaf, metalness: 1, roughness: 0.4, side: two }), "turned"),
    steel: std({ color: 0xc4c6c8, metalness: 1, roughness: 0.22, side: two }),
    polish: std({ color: 0xd8dadb, metalness: 1, roughness: 0.17, side: two }),
    nickel: finish(std({ color: 0xa9a59c, metalness: 1, roughness: 0.3 }), "brushed"),
    zinc: finish(std({ color: 0xb9b08f, metalness: 1, roughness: 0.38, side: two }), "turned"),
    dark: finish(std({ color: 0x33363a, metalness: 0.85, roughness: 0.5, side: two }), "cast"),
    screw: std({ color: 0x1d1e20, metalness: 0.8, roughness: 0.4, side: two }),
    brass: std({ color: 0xc09a4d, metalness: 1, roughness: 0.3 }),
    copper: std({ color: 0xc5673a, metalness: 1, roughness: 0.3 }),
    gold: std({ color: 0xd6ab58, metalness: 1, roughness: 0.28 }),
    tin: std({ color: 0xc9cbcb, metalness: 1, roughness: 0.34, side: two }),
    anodised: finish(std({ color: 0x1b1c1f, metalness: 0.75, roughness: 0.42 }), "brushed"),
    // Electrical
    enamel: std({ color: 0x9c3f17, metalness: 0.75, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.18 }),
    paper: finish(std({ color: 0xd9cfb4, roughness: 0.82 }), "moulded"),
    pcb: std({ color: 0x06402a, roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.22 }),
    pcbBlack: std({ color: 0x0b1210, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.25 }),
    substrate: std({ color: 0x24402c, roughness: 0.45, clearcoat: 0.4 }),
    die: std({ color: 0x4c5058, metalness: 0.95, roughness: 0.07, clearcoat: 1 }),
    copperBase: finish(std({ color: 0xc06a42, metalness: 1, roughness: 0.27, side: two }), "brushed"),
    trace: std({ color: 0x127048, roughness: 0.4, metalness: 0.25, clearcoat: 0.6, clearcoatRoughness: 0.22 }),
    epoxy: finish(std({ color: 0x18191b, roughness: 0.62 }), "moulded"),
    chip: std({ color: 0x0b0c0d, roughness: 0.7 }),
    ceramic: std({ color: 0xb79f7c, roughness: 0.6 }),
    ferrite: std({ color: 0x2f3330, roughness: 0.75 }),
    sleeve: std({ color: 0x15171c, roughness: 0.34, clearcoat: 0.4, side: two }),
    pad: finish(std({ color: 0xa8b0b8, roughness: 0.92 }), "moulded"),
    // Mouldings and trim
    plastic: finish(std({ color: 0x17181a, roughness: 0.58, side: two }), "moulded"),
    enamelled: finish(std({ color: 0x1a1c1f, metalness: 0.2, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3, side: two }), "painted"),
    gasket: finish(std({ color: 0xb23a1d, roughness: 0.72 }), "moulded"),
    orangeLeather: finish(std({ color: 0x7c2d12, roughness: 0.62, sheen: 0.4 }), "moulded"),
    button: std({ color: 0xd8330a, roughness: 0.35, clearcoat: 0.6, side: two }), buttonB: std({ color: 0x1b48c9, roughness: 0.35, clearcoat: 0.6, side: two }),
  };
}

const TAU = Math.PI * 2;

function wheel(front: boolean): { spin: THREE.Group; part: Part } {
  const w = front ? 0.125 : 0.2, R = front ? 0.132 : 0.142, r = 0.07, h = w / 2;
  const p = new Part("wheel");
  // Slick tyre: flat tread, rounded shoulder, bulged sidewall.
  p.add("rubber", lathe([[r, -h * 0.82], [r + 0.012, -h * 0.98], [R * 0.78, -h * 1.02], [R * 0.93, -h * 0.93], [R * 0.985, -h * 0.76], [R, -h * 0.5], [R, h * 0.5], [R * 0.985, h * 0.76], [R * 0.93, h * 0.93], [R * 0.78, h * 1.02], [r + 0.012, h * 0.98], [r, h * 0.82]], 72));
  // Rim: barrel with lips.
  p.add("orange", lathe([[r - 0.012, -h * 0.7], [r - 0.004, -h * 0.94], [r + 0.006, -h * 0.98], [r + 0.006, -h * 0.86], [r, -h * 0.7], [r, h * 0.7], [r + 0.006, h * 0.86], [r + 0.006, h * 0.98], [r - 0.004, h * 0.94], [r - 0.012, h * 0.7], [r - 0.012, -h * 0.7]], 56));
  const s = new THREE.Shape();
  s.moveTo(-0.012, 0.018); s.lineTo(-0.007, r - 0.008); s.lineTo(0.007, r - 0.008); s.lineTo(0.012, 0.018); s.closePath();
  const spoke = extrude(s, 0.008, 0.0025, 2);
  for (const z of [h * 0.55, -h * 0.55]) for (let i = 0; i < 6; i++) p.add("orange", spoke, [0, 0, z], [0, 0, (i / 6) * TAU]);
  p.add("alu", cyl(0.024, w * 0.86, "z", 32));
  p.add("dark", cyl(0.012, w * 1.0, "z", 6));
  for (const z of [h * 0.86, -h * 0.86]) for (let i = 0; i < 3; i++) p.add("steel", cyl(0.0042, 0.012, "z", 6), [Math.cos((i / 3) * TAU) * 0.0165, Math.sin((i / 3) * TAU) * 0.0165, z * 0.52]);
  const spin = new THREE.Group();
  return { spin, part: p };
}

function seatShell(): Part {
  // A profile up the backrest; the edges wrap towards the driver.
  const prof = [ // x, y, half-width, wrap
    [0.12, 0.13, 0.135, 0.03], [0.06, 0.085, 0.155, 0.05], [-0.06, 0.062, 0.165, 0.075], [-0.17, 0.08, 0.17, 0.11],
    [-0.25, 0.17, 0.172, 0.135], [-0.3, 0.3, 0.168, 0.12], [-0.345, 0.45, 0.158, 0.085], [-0.385, 0.6, 0.138, 0.05], [-0.415, 0.72, 0.112, 0.028], [-0.43, 0.775, 0.085, 0.014],
  ];
  const sp = new THREE.CatmullRomCurve3(prof.map((p) => new THREE.Vector3(p[0], p[1], 0)));
  const curves = [2, 3].map((k) => new THREE.CatmullRomCurve3(prof.map((r, i) => new THREE.Vector3(i, r[k], 0))));
  const lerpCol = (t: number, k: number) => curves[k - 2].getPoint(t).y;
  const at = (u: number, v: number, off = 0): THREE.Vector3 => {
    const p = sp.getPoint(v), t = sp.getTangent(v);
    const n = new THREE.Vector3(t.y, -t.x, 0); // towards the driver
    if (n.x < 0 && v > 0.4) n.negate();
    if (n.y < 0 && v <= 0.4) n.negate();
    const wrap = Math.abs(u) ** 2.6 * lerpCol(v, 3) + off;
    return p.addScaledVector(n, wrap).setZ(u * lerpCol(v, 2) * (1 - 0.06 * Math.abs(u) ** 4));
  };
  const surf = (off: number) => {
    const U = 36, V = 64, pos: number[] = [], idx: number[] = [];
    for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) { const q = at((i / U) * 2 - 1, j / V, off); pos.push(q.x, q.y, q.z); }
    for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) { const a = j * (U + 1) + i; idx.push(a, a + 1, a + U + 1, a + 1, a + U + 2, a + U + 1); }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const L: number[] = [];
    for (let j = 0; j <= V; j += 8) for (let i = 0; i < U; i++) L.push(...at((i / U) * 2 - 1, j / V).toArray(), ...at(((i + 1) / U) * 2 - 1, j / V).toArray());
    for (let i = 0; i <= U; i += 6) for (let j = 0; j < V; j++) L.push(...at((i / U) * 2 - 1, j / V).toArray(), ...at((i / U) * 2 - 1, (j + 1) / V).toArray());
    g.userData.lines = off ? [] : L;
    return g;
  };
  const p = new Part("seat");
  p.add("seat", surf(0)); p.add("black", surf(-0.012));
  const rim: V3[] = [];
  for (let j = 0; j <= 40; j++) rim.push(at(-1, j / 40, -0.006).toArray() as V3);
  for (let i = 1; i < 12; i++) rim.push(at((i / 12) * 2 - 1, 1, -0.006).toArray() as V3);
  for (let j = 40; j >= 0; j--) rim.push(at(1, j / 40, -0.006).toArray() as V3);
  for (let i = 11; i > 0; i--) rim.push(at((i / 12) * 2 - 1, 0, -0.006).toArray() as V3);
  p.add("orange", tube(rim, 0.0085, 240, true, 0.5));
  // Pads and stitched channels.
  for (const v of [0.5, 0.6, 0.7, 0.8]) p.add("black", tube([-0.55, -0.3, 0, 0.3, 0.55].map((u) => at(u, v, 0.007).toArray() as V3), 0.009, 20));
  return p;
}

/** Draws text and lines on a canvas and returns it as a texture. */
export function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void): [THREE.CanvasTexture, HTMLCanvasElement] {
  const el = document.createElement("canvas"); el.width = w; el.height = h;
  draw(el.getContext("2d")!);
  const t = new THREE.CanvasTexture(el); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return [t, el];
}

export function buildKart(): Kart {
  const mats = makeMaterials();
  const lineMat = new THREE.LineBasicMaterial({ color: 0x9db4ff, transparent: true, opacity: 0.62 });
  const root = new THREE.Group();
  const parts: Kart["parts"] = {};
  const place = (name: string, g: THREE.Group, home: V3, out: V3, spin?: V3) => {
    g.position.set(...home); root.add(g);
    parts[name] = { group: g, home: new THREE.Vector3(...home), out: new THREE.Vector3(...out), spin };
    return g;
  };

  /* ── Frame: bent steel tube, welded cross-members, floor pan ─────── */
  const f = new Part("frame"), y = 0.075, R = 0.0155;
  for (const s of [1, -1]) {
    f.add("frame", tube([[-0.72, y + 0.05, 0.3 * s], [-0.5, y + 0.03, 0.31 * s], [-0.36, y, 0.3 * s], [0.1, y, 0.285 * s], [0.36, y, 0.25 * s], [0.52, y + 0.012, 0.31 * s], [0.6, y + 0.015, 0.34 * s]], R, 80));
    f.add("frame", tube([[0.36, y, 0.25 * s], [0.62, y, 0.2 * s], [0.86, y, 0.17 * s], [0.93, y, 0.1 * s], [0.945, y, 0]], R, 50));
    // Side bars that carry the pods
    f.add("frame", tube([[-0.34, y, 0.3 * s], [-0.33, y + 0.005, 0.42 * s], [-0.26, y + 0.01, 0.5 * s], [0.06, y + 0.01, 0.5 * s], [0.13, y + 0.005, 0.43 * s], [0.14, y, 0.285 * s]], 0.0105, 70));
    f.add("frame", tube([[-0.3, y, 0.28 * s], [-0.33, 0.3, 0.2 * s], [-0.36, 0.42, 0.17 * s]], 0.0095, 24));
    f.add("dark", box(0.06, 0.07, 0.014, 0.006), [-0.5, 0.118, 0.255 * s]);
    f.add("dark", box(0.06, 0.07, 0.014, 0.006), [-0.5, 0.118, 0.1 * s]);
    f.add("steel", lathe([[0.014, -0.012], [0.03, -0.012], [0.033, -0.006], [0.033, 0.006], [0.03, 0.012], [0.014, 0.012]], 36), [-0.5, 0.142, 0.255 * s]);
  }
  for (const [x, w] of [[-0.62, 0.61], [-0.36, 0.6], [0.1, 0.57], [0.36, 0.5]] as const) f.add("frame", cyl(R, w, "z", 18), [x, x < -0.6 ? y + 0.045 : y, 0]);
  f.add("frame", tube([[0.36, y, -0.06], [0.42, 0.2, -0.05], [0.43, 0.24, 0], [0.42, 0.2, 0.05], [0.36, y, 0.06]], 0.009, 40)); // column hoop
  const pan = new THREE.Shape();
  pan.moveTo(0.1, -0.27); pan.lineTo(0.36, -0.235); pan.lineTo(0.84, -0.155); pan.lineTo(0.9, -0.08); pan.lineTo(0.9, 0.08); pan.lineTo(0.84, 0.155); pan.lineTo(0.36, 0.235); pan.lineTo(0.1, 0.27); pan.closePath();
  f.add("alu", extrude(pan, 0.003, 0.001, 1), [0, y - 0.018, 0], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 7; i++) f.add("dark", box(0.012, 0.003, 0.2 - i * 0.004, 0.001), [0.4 + i * 0.06, y - 0.013, 0]);
  place("frame", f.bake(mats, lineMat), [0, 0, 0], [0, 0, 0]);

  /* ── Rear bumper ─────────────────────────────────────────────────── */
  const rb = new Part("bumper");
  rb.add("frame", tube([[-0.66, 0.12, 0.3], [-0.78, 0.13, 0.34], [-0.84, 0.13, 0.28], [-0.85, 0.13, 0], [-0.84, 0.13, -0.28], [-0.78, 0.13, -0.34], [-0.66, 0.12, -0.3]], 0.013, 90));
  rb.add("frame", tube([[-0.8, 0.13, 0.3], [-0.83, 0.2, 0.26], [-0.84, 0.21, 0], [-0.83, 0.2, -0.26], [-0.8, 0.13, -0.3]], 0.011, 70));
  rb.add("black", loft([{ x: -0.3, y: 0, z: 0, h: 0.03, w: 0.02 }, { x: -0.27, y: 0, z: 0, h: 0.075, w: 0.03 }, { x: 0, y: 0, z: 0, h: 0.085, w: 0.034 }, { x: 0.27, y: 0, z: 0, h: 0.075, w: 0.03 }, { x: 0.3, y: 0, z: 0, h: 0.03, w: 0.02 }], 32), [-0.865, 0.165, 0], [0, Math.PI / 2, 0]);
  place("bumper", rb.bake(mats, lineMat), [0, 0, 0], [-0.55, 0.02, 0]);

  /* ── Bodywork ────────────────────────────────────────────────────── */
  for (const s of [1, -1]) {
    const pod = new Part("pod");
    pod.add("orange", loft([
      { x: 0.33, y: 0.115, z: 0.43 * s, h: 0.02, w: 0.02, n: 2.4 }, { x: 0.31, y: 0.122, z: 0.445 * s, h: 0.085, w: 0.12, n: 2.8 },
      { x: 0.2, y: 0.138, z: 0.475 * s, h: 0.15, w: 0.19, n: 3.4, lean: 0.12 }, { x: 0.02, y: 0.146, z: 0.488 * s, h: 0.172, w: 0.205, n: 3.8, lean: 0.12 },
      { x: -0.18, y: 0.15, z: 0.482 * s, h: 0.175, w: 0.185, n: 3.8, lean: 0.1 }, { x: -0.29, y: 0.145, z: 0.47 * s, h: 0.15, w: 0.15, n: 3.2 }, { x: -0.315, y: 0.14, z: 0.465 * s, h: 0.05, w: 0.05, n: 2.4 },
    ], 56, 10));
    // Inlet and a white flash along the shoulder
    pod.add("black", loft([{ x: 0.2, y: 0.16, z: 0.571 * s, h: 0.006, w: 0.01, n: 2 }, { x: 0.12, y: 0.162, z: 0.583 * s, h: 0.05, w: 0.02, n: 2.6 }, { x: -0.06, y: 0.168, z: 0.587 * s, h: 0.062, w: 0.018, n: 3 }, { x: -0.17, y: 0.17, z: 0.577 * s, h: 0.012, w: 0.012, n: 2 }], 24));
    for (let i = 0; i < 4; i++) pod.add("orange", box(0.012, 0.062, 0.018, 0.003), [0.075 - i * 0.045, 0.167, 0.589 * s], [0, 0, -0.45]);
    place(s > 0 ? "podR" : "podL", pod.bake(mats, lineMat), [0, 0, 0], [0.04, 0.03, 0.55 * s]);
  }
  const nose = new Part("nose");
  // Bumper: a wide, low front that sweeps back at the tips.
  nose.add("orange", loft([
    { x: -0.53, y: 0.1, z: -0.17, h: 0.03, w: 0.03, n: 2.4 }, { x: -0.5, y: 0.104, z: -0.14, h: 0.1, w: 0.08, n: 2.8 }, { x: -0.36, y: 0.108, z: -0.05, h: 0.135, w: 0.12, n: 3 }, { x: -0.18, y: 0.112, z: 0.01, h: 0.145, w: 0.135, n: 3 },
    { x: 0, y: 0.114, z: 0.03, h: 0.15, w: 0.14, n: 3 }, { x: 0.18, y: 0.112, z: 0.01, h: 0.145, w: 0.135, n: 3 }, { x: 0.36, y: 0.108, z: -0.05, h: 0.135, w: 0.12, n: 3 }, { x: 0.5, y: 0.104, z: -0.14, h: 0.1, w: 0.08, n: 2.8 }, { x: 0.53, y: 0.1, z: -0.17, h: 0.03, w: 0.03, n: 2.4 },
  ], 44, 8), [0.955, 0, 0], [0, Math.PI / 2, 0]);
  nose.add("black", box(0.02, 0.05, 0.3, 0.012), [1.058, 0.112, 0]);
  for (let i = 0; i < 6; i++) nose.add("dark", box(0.01, 0.04, 0.006, 0.002), [1.069, 0.112, -0.11 + i * 0.044]);
  place("nose", nose.bake(mats, lineMat), [0, 0, 0], [0.6, 0.02, 0]);
  const fair = new Part("fairing");
  // Front fairing: a shield rising from the nose to the wheel.
  fair.add("white", loft([
    { x: 0.98, y: 0.175, z: 0, h: 0.02, w: 0.12, n: 2.6 }, { x: 0.93, y: 0.2, z: 0, h: 0.045, w: 0.26, n: 3 }, { x: 0.8, y: 0.265, z: 0, h: 0.04, w: 0.29, n: 3.4 }, { x: 0.68, y: 0.35, z: 0, h: 0.036, w: 0.26, n: 3.4 },
    { x: 0.6, y: 0.43, z: 0, h: 0.034, w: 0.235, n: 3.2 }, { x: 0.565, y: 0.485, z: 0, h: 0.03, w: 0.2, n: 3 }, { x: 0.555, y: 0.505, z: 0, h: 0.01, w: 0.12, n: 2.4 },
  ], 56, 10));
  fair.add("orange", loft([{ x: 0.945, y: 0.222, z: 0, h: 0.012, w: 0.03, n: 2.6 }, { x: 0.8, y: 0.288, z: 0, h: 0.012, w: 0.07, n: 3 }, { x: 0.68, y: 0.37, z: 0, h: 0.012, w: 0.085, n: 3 }, { x: 0.6, y: 0.449, z: 0, h: 0.012, w: 0.09, n: 3 }], 28));
  for (const s of [1, -1]) fair.add("frame", tube([[0.86, 0.09, 0.09 * s], [0.8, 0.18, 0.09 * s], [0.68, 0.32, 0.08 * s]], 0.007, 24));
  place("fairing", fair.bake(mats, lineMat), [0, 0, 0], [0.42, 0.5, 0]);

  /* ── Seat ────────────────────────────────────────────────────────── */
  place("seat", seatShell().bake(mats, lineMat), [0.02, 0.02, 0], [-0.12, 0.62, 0]);

  /* ── Wheels ──────────────────────────────────────────────────────── */
  const wheels: Kart["wheels"] = [];
  for (const [front, s] of [[true, 1], [true, -1], [false, 1], [false, -1]] as const) {
    const { spin, part } = wheel(front);
    spin.add(part.bake(mats, lineMat));
    const steer = new THREE.Group(); steer.add(spin);
    place(`wheel${front ? "F" : "R"}${s > 0 ? "R" : "L"}`, steer, [front ? 0.62 : -0.5, front ? 0.132 : 0.142, (front ? 0.49 : 0.5) * s], [front ? 0.1 : -0.1, 0, 0.42 * s]);
    wheels.push({ spin, steer, front });
  }
  const hubs = new Part("hubs");
  for (const s of [1, -1]) {
    hubs.add("dark", cyl(0.013, 0.13, "z"), [0.62, 0.132, 0.4 * s]);
    hubs.add("alu", box(0.05, 0.085, 0.035, 0.008), [0.612, 0.125, 0.365 * s]);
    hubs.add("steel", cyl(0.009, 0.12, "y"), [0.612, 0.125, 0.365 * s]);
    hubs.add("steel", tube([[0.565, 0.115, 0.35 * s], [0.5, 0.13, 0.18 * s], [0.44, 0.15, 0.03 * s]], 0.006, 20)); // tie rod
    for (const [x, yy, z] of [[0.565, 0.115, 0.35], [0.44, 0.15, 0.03]]) hubs.add("gold", new THREE.SphereGeometry(0.0105, 20, 14), [x, yy, z * s]);
  }
  place("hubs", hubs.bake(mats, lineMat), [0, 0, 0], [0.12, 0.13, 0]);

  /* ── Rear axle, brake and sprocket ───────────────────────────────── */
  const ax = new Part("axle");
  ax.add("steel", cyl(0.0125, 0.94, "z", 28));
  ax.add("steel", lathe([[0.03, -0.004], [0.088, -0.004], [0.088, 0.004], [0.03, 0.004], [0.03, -0.004]], 64), [0, 0, -0.17]);
  for (let i = 0; i < 24; i++) ax.add("chip", cyl(0.0045, 0.0095, "z", 10), [Math.cos((i / 24) * TAU) * (0.058 + (i % 3) * 0.009), Math.sin((i / 24) * TAU) * (0.058 + (i % 3) * 0.009), -0.17]);
  ax.add("orange", box(0.06, 0.05, 0.05, 0.01), [0.055, 0.045, -0.17], [0, 0, 0.7]);
  ax.add("zinc", extrude(sprocket(40, 0.082), 0.004, 0.0006, 1), [0, 0, 0.17]);
  ax.add("alu", cyl(0.026, 0.04, "z", 28), [0, 0, 0.17]); ax.add("alu", cyl(0.026, 0.04, "z", 28), [0, 0, -0.17]);
  place("axle", ax.bake(mats, lineMat), [-0.5, 0.142, 0], [-0.32, 0.08, 0]);

  /* ── Battery ─────────────────────────────────────────────────────── */
  const bat = new Part("battery");
  bat.add("black", box(0.3, 0.12, 0.14, 0.012));
  bat.add("alu", box(0.31, 0.012, 0.15, 0.005), [0, 0.066, 0]);
  for (let i = 0; i < 9; i++) bat.add("dark", box(0.018, 0.1, 0.146, 0.004), [-0.125 + i * 0.031, -0.002, 0]);
  bat.add("orange", box(0.07, 0.02, 0.045, 0.006), [0.09, 0.08, 0.03]);
  bat.add("cable", tube([[0.12, 0.085, 0.03], [0.19, 0.12, 0.03], [0.21, 0.05, 0.06], [0.19, -0.02, 0.1]], 0.008, 40));
  place("battery", bat.bake(mats, lineMat), [-0.12, 0.165, -0.32], [0.02, 0.42, -0.34]);

  /* ── Motor, control unit and cockpit: see motor.ts, ecu.ts, cockpit.ts ── */
  const motor = buildMotor(mats, lineMat);
  place("motor", motor.group, [-0.24, 0.17, 0.066], [-0.16, 0.36, 0.36]);

  const chain = new Part("chain");
  {
    const a = new THREE.Vector2(-0.24, 0.17), b = new THREE.Vector2(-0.5, 0.142), ra = 0.031, rb2 = 0.085, pts: V3[] = [];
    const base = Math.atan2(b.y - a.y, b.x - a.x);
    const off = Math.acos((ra - rb2) / a.distanceTo(b));
    for (let i = 0; i <= 8; i++) { const t = base + off + (i / 8) * (TAU - 2 * off); pts.push([a.x + Math.cos(t) * ra, a.y + Math.sin(t) * ra, 0]); }
    for (let i = 0; i <= 16; i++) { const t = base - off + (i / 16) * 2 * off; pts.push([b.x + Math.cos(t) * rb2, b.y + Math.sin(t) * rb2, 0]); }
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), true, "catmullrom", 0.2);
    const n = 78; for (let i = 0; i < n; i++) { const p = c.getPointAt(i / n), t = c.getTangentAt(i / n); chain.add(i % 2 ? "steel" : "dark", box(0.0145, 0.0075, i % 2 ? 0.0075 : 0.011, 0.002, 1), [p.x, p.y, 0], [0, 0, Math.atan2(t.y, t.x)]); }
  }
  place("chain", chain.bake(mats, null), [0, 0, 0.17], [-0.24, 0.2, 0.2]);

  const ecu = buildEcu(mats, lineMat);
  place("ecu", ecu.group, [-0.1, 0.2, 0.345], [0.34, 0.62, 0.5]);
  const brain = buildBrain(mats, lineMat); // smaller on the kart than on the bench
  place("brain", brain.group, [-0.36, 0.31, 0], [-0.2, 0.42, -0.3]);
  const cockpit = buildCockpit(mats, lineMat);
  cockpit.group.rotation.set(0, -Math.PI / 2, 0, "YXZ"); cockpit.group.rotation.x = -0.72;
  place("cockpit", cockpit.group, [0.3, 0.41, 0], [0.14, 0.52, 0]);

  /* ── Sensor mast ─────────────────────────────────────────────────── */
  const sen = new THREE.Group(); const mast = new Part("mast");
  mast.add("frame", tube([[-0.16, -0.74, -0.2], [-0.1, -0.44, -0.17], [-0.03, -0.14, -0.11], [0, -0.02, -0.05], [0, 0, 0], [0, -0.02, 0.05], [-0.03, -0.14, 0.11], [-0.1, -0.44, 0.17], [-0.16, -0.74, 0.2]], 0.0095, 90));
  mast.add("black", cyl(0.043, 0.012, "y", 48), [0, 0.012, 0]);
  mast.add("alu", cyl(0.041, 0.012, "y", 48), [0, 0.066, 0]);
  mast.add("lens", cyl(0.039, 0.042, "y", 64), [0, 0.039, 0]);
  sen.add(mast.bake(mats, lineMat));
  const hd = new Part("head"); hd.add("orange", box(0.02, 0.01, 0.05, 0.004), [0.02, 0.078, 0]); hd.add("alu", cyl(0.026, 0.01, "y", 40), [0, 0.076, 0]);
  const head = hd.bake(mats, null); sen.add(head);
  place("sensor", sen, [-0.46, 0.86, 0], [-0.26, 0.55, 0]);

  return { root, parts, motor, ecu, brain, cockpit, sensor: { group: sen, head }, wheels, mats, lineMat };
}

export function dotTexture(): THREE.CanvasTexture {
  const [t] = canvasTexture(64, 64, (c) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "#fff"); g.addColorStop(0.35, "rgba(255,255,255,.75)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 64, 64); });
  return t;
}
