/** What lies on the table round the manuscript: a living sprig, amla, dried roots, a brass mortar, a herbarium sheet. All of it is modelled here; nothing is loaded but the drawing on the sheet. */
import { BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, DoubleSide, Group, LatheGeometry, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, Quaternion, SphereGeometry, SRGBColorSpace, TubeGeometry, Vector2, Vector3 } from "three";
import { chance } from "./botany";

type P3 = [number, number, number];
const cast = <T extends Mesh>(m: T) => { m.castShadow = m.receiveShadow = true; return m; };

/** A tube that gets thinner, with the unevenness of something grown. */
function grown(points: P3[], from: number, to: number, seed: number, rough = 0.06) {
  const r = chance(seed), curve = new CatmullRomCurve3(points.map((p) => new Vector3(...p))), seg = 48, sides = 10, g = new TubeGeometry(curve, seg, 1, sides), p = g.getAttribute("position") as BufferAttribute, c = new Vector3(), v = new Vector3();
  const wob = Array.from({ length: seg + 1 }, () => 1 + (r() * 2 - 1) * rough);
  for (let i = 0; i <= seg; i++) { const u = i / seg, w = (from + (to - from) * u) * wob[i]; curve.getPointAt(u, c); for (let j = 0; j <= sides; j++) { const k = i * (sides + 1) + j; v.fromBufferAttribute(p, k).sub(c).multiplyScalar(w).add(c); p.setXYZ(k, v.x, v.y, v.z); } }
  g.computeVertexNormals();
  return { g, curve };
}

/* ── Leaves ── */
function blade(length: number, width: number, curl: number, fold: number, wave: number) {
  const NX = 16, NZ = 8, pos: number[] = [], uv: number[] = [], index: number[] = [];
  let x = 0, y = 0;
  for (let i = 0; i <= NX; i++) {
    const s = i / NX, a = 0.35 - curl * s, half = width * Math.pow(Math.max(0, s), 0.62) * Math.pow(Math.max(0, 1 - s), 0.86) * 1.95;
    for (let j = 0; j <= NZ; j++) { const v = (j / NZ) * 2 - 1, o = v * half; pos.push(x, y + Math.abs(o) * Math.sin(fold) + Math.sin(s * 11 + v * 2.2) * wave * Math.abs(v), o * Math.cos(fold)); uv.push(s, j / NZ); }
    x += (Math.cos(a) * length) / NX; y += (Math.sin(a) * length) / NX;
  }
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { const a = i * (NZ + 1) + j, b = a + NZ + 1; index.push(a, a + 1, b + 1, a, b + 1, b); }
  const g = new BufferGeometry().setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)).setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2));
  g.setIndex(index); g.computeVertexNormals();
  return g;
}
function leafSkin() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 256;
  const x = c.getContext("2d")!, g = x.createLinearGradient(0, 0, 512, 0);
  g.addColorStop(0, "#7d9c62"); g.addColorStop(0.5, "#557f52"); g.addColorStop(1, "#3f6a48");
  x.fillStyle = g; x.fillRect(0, 0, 512, 256);
  x.fillStyle = "rgba(16,52,38,.2)"; x.fillRect(0, 128, 512, 128);
  for (let i = 0; i < 15; i++) for (const k of [-1, 1]) {
    const s = 14 + i * 32;
    x.strokeStyle = "rgba(214,226,184,.62)"; x.lineWidth = 2.2; x.beginPath(); x.moveTo(s, 128); x.quadraticCurveTo(s + 34, 128 + k * 56, s + 96, 128 + k * 124); x.stroke();
    x.strokeStyle = "rgba(20,54,38,.3)"; x.lineWidth = 1;
    for (let j = 1; j < 5; j++) { x.beginPath(); x.moveTo(s + j * 6.4, 128); x.quadraticCurveTo(s + 34 + j * 6.4, 128 + k * 56, s + 96 + j * 6.4, 128 + k * 120); x.stroke(); }
  }
  x.strokeStyle = "#dbe5bd"; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 128); x.lineTo(512, 128); x.stroke();
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function specimens(sheet?: CanvasImageSource) {
  const all = new Group(), sway: { m: Mesh; base: Quaternion; phase: number; much: number }[] = [], r = chance(404);

  /* A sprig in front, to the left of the book */
  const green = new MeshStandardMaterial({ map: leafSkin(), side: DoubleSide, roughness: 0.52 }), bark = new MeshStandardMaterial({ color: "#77824f", roughness: 0.7 });
  const twig = grown([[-0.92, 0.1, 1.95], [-1.36, 0.15, 1.46], [-1.78, 0.19, 1.12], [-2.3, 0.22, 0.92], [-2.78, 0.25, 0.86]], 0.026, 0.01, 3);
  all.add(cast(new Mesh(twig.g, bark)));
  const X = new Vector3(), Y = new Vector3(), Z = new Vector3(), basis = new Matrix4();
  const put = (u: number, turn: number, length: number, up: number) => {
    const at = twig.curve.getPointAt(u), along = twig.curve.getTangentAt(u), a = Math.atan2(along.z, along.x) + turn;
    X.set(Math.cos(a) * Math.cos(up), Math.sin(up), Math.sin(a) * Math.cos(up)).normalize(); Z.crossVectors(X, new Vector3(0, 1, 0)).normalize(); Y.crossVectors(Z, X).normalize();
    const m = cast(new Mesh(blade(length, length * 0.2, r.of(0.5, 1.05), r.of(0.16, 0.4), length * 0.022), green));
    m.position.copy(at); m.quaternion.setFromRotationMatrix(basis.makeBasis(X, Y, Z)); all.add(m);
    sway.push({ m, base: m.quaternion.clone(), phase: r.of(0, 6), much: r.of(0.02, 0.05) });
  };
  for (const [u, turn, len, up] of [[0.3, 0.95, 0.44, 0.1], [0.36, -1.05, 0.46, 0.16], [0.54, 0.86, 0.5, 0.06], [0.6, -0.95, 0.48, 0.2], [0.76, 0.8, 0.46, 0.1], [0.82, -0.85, 0.44, 0.16], [0.95, 0.55, 0.38, 0.12], [1, -0.22, 0.44, 0.1]] as const) put(u, turn, len, up);

  /* Amla in front, to the right */
  const skin = new MeshStandardMaterial({ color: "#aeb96a", roughness: 0.42 });
  for (const [x, z, s, tilt] of [[1.12, 1.3, 0.1, 0.4], [1.44, 1.27, 0.115, -0.5], [1.3, 1.45, 0.095, 1]] as const) {
    const g = new SphereGeometry(s, 40, 28), p = g.getAttribute("position") as BufferAttribute;
    for (let i = 0; i < p.count; i++) { const px = p.getX(i), py = p.getY(i), pz = p.getZ(i), rib = 1 - 0.05 * Math.pow(Math.abs(Math.cos(Math.atan2(pz, px) * 3)), 16), dip = 1 - 0.16 * Math.exp(-((s - Math.abs(py)) / (s * 0.12))); p.setXYZ(i, px * rib, py * 0.92 * dip, pz * rib); }
    g.computeVertexNormals();
    const m = cast(new Mesh(g, skin)); m.position.set(x, s * 0.9, z); m.rotation.set(tilt, tilt * 2, tilt * 0.6); all.add(m);
  }

  /* Dried roots behind the left page */
  const dry = new MeshStandardMaterial({ color: "#b28757", roughness: 0.88 });
  for (const [pts, w, seed] of [[[[-1.42, 0.05, -1.24], [-1.08, 0.06, -1.32], [-0.7, 0.05, -1.27], [-0.3, 0.03, -1.36]], 0.052, 8], [[[-1.2, 0.045, -1.42], [-0.86, 0.12, -1.33], [-0.5, 0.11, -1.4], [-0.16, 0.04, -1.3]], 0.045, 9]] as [P3[], number, number][]) all.add(cast(new Mesh(grown(pts, w, 0.012, seed, 0.12).g, dry)));

  /* A brass mortar at the back, to the right */
  const brass = new MeshStandardMaterial({ color: "#b8924c", metalness: 0.92, roughness: 0.34, side: DoubleSide });
  const cup = [[0, 0], [0.17, 0], [0.175, 0.02], [0.13, 0.045], [0.12, 0.07], [0.2, 0.14], [0.245, 0.24], [0.26, 0.34], [0.285, 0.36], [0.285, 0.378], [0.25, 0.38], [0.238, 0.34], [0.22, 0.24], [0.17, 0.15], [0, 0.11]].map(([a, b]) => new Vector2(a, b));
  const bowl = cast(new Mesh(new LatheGeometry(cup, 56), brass)); bowl.position.set(1.28, 0, -1.42); all.add(bowl);
  const rod = [[0, 0], [0.05, 0.012], [0.062, 0.05], [0.045, 0.1], [0.026, 0.16], [0.022, 0.42], [0.034, 0.46], [0.03, 0.5], [0, 0.515]].map(([a, b]) => new Vector2(a, b));
  const pestle = cast(new Mesh(new LatheGeometry(rod, 28), brass)); pestle.position.set(1.22, 0.14, -1.4); pestle.rotation.set(0.25, 0, -0.62); all.add(pestle);

  /* A herbarium sheet under the far edge of the book */
  if (sheet) {
    const c = document.createElement("canvas"); c.width = 760; c.height = 840;
    const x = c.getContext("2d")!; x.fillStyle = "#d8cdb0"; x.fillRect(0, 0, 760, 840); x.strokeStyle = "rgba(110,84,40,.5)"; x.lineWidth = 2; x.strokeRect(24, 24, 712, 792); x.globalAlpha = 0.75; x.drawImage(sheet, 40, 20, 680, 752);
    const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
    const m = new Mesh(new PlaneGeometry(1.5, 1.66), new MeshStandardMaterial({ map: t, roughness: 0.95 })); m.rotation.set(-Math.PI / 2, 0, -0.16); m.position.set(1.02, 0.006, -0.86); m.receiveShadow = true; all.add(m);
  }

  const q = new Quaternion(), axis = new Vector3(0, 0, 1);
  return { all, /** Air moves the leaves of the sprig. */ breathe(t: number) { for (const s of sway) s.m.quaternion.copy(s.base).multiply(q.setFromAxisAngle(axis, Math.sin(t * 0.9 + s.phase) * s.much + Math.sin(t * 0.37 + s.phase * 2) * s.much * 0.6)); } };
}
