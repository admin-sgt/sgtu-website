/** Small geometry toolkit for the kart: lofted bodywork, tubes, and a part
 *  builder that merges everything a part needs into one mesh per material. */
import * as THREE from "three";
import { mergeGeometries, toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type V3 = [number, number, number];

/** A cross-section: a superellipse in the y–z plane at `x`. `n` 2 = ellipse, higher = boxier. */
export type Ring = { x: number; y: number; z: number; h: number; w: number; n?: number; lean?: number };

/** Skin a smooth body through a row of cross-sections, closing both ends. */
export function loft(rings: Ring[], around = 48, between = 8): THREE.BufferGeometry {
  // Resample the rings along a spline so the skin is smooth lengthways too.
  const pick = (k: keyof Ring, d = 0) => rings.map((r) => (r[k] as number | undefined) ?? d);
  const spline = (vals: number[]) => {
    return (t: number) => {
      const i = Math.min(vals.length - 2, Math.floor(t)), f = t - i;
      const p = [vals[Math.max(0, i - 1)], vals[i], vals[i + 1], vals[Math.min(vals.length - 1, i + 2)]];
      const m1 = (p[2] - p[0]) / 2, m2 = (p[3] - p[1]) / 2;
      return (2 * f ** 3 - 3 * f ** 2 + 1) * p[1] + (f ** 3 - 2 * f ** 2 + f) * m1 + (-2 * f ** 3 + 3 * f ** 2) * p[2] + (f ** 3 - f ** 2) * m2;
    };
  };
  const f = { x: spline(pick("x")), y: spline(pick("y")), z: spline(pick("z")), h: spline(pick("h")), w: spline(pick("w")), n: spline(pick("n", 3)), lean: spline(pick("lean")) };
  const rows = (rings.length - 1) * between;
  const pos: number[] = [], idx: number[] = [];
  const sgn = (v: number, e: number) => Math.sign(v) * Math.abs(v) ** e;
  for (let r = 0; r <= rows; r++) {
    const t = r / between, e = 2 / Math.max(1.2, f.n(t));
    const h = Math.max(0.0005, f.h(t)) / 2, w = Math.max(0.0005, f.w(t)) / 2;
    for (let a = 0; a < around; a++) {
      const th = (a / around) * Math.PI * 2;
      const dy = sgn(Math.sin(th), e) * h, dz = sgn(Math.cos(th), e) * w;
      pos.push(f.x(t) - dy * f.lean(t), f.y(t) + dy, f.z(t) + dz);
    }
  }
  for (let r = 0; r < rows; r++) for (let a = 0; a < around; a++) {
    const b = (a + 1) % around, i = r * around;
    idx.push(i + a, i + around + a, i + b, i + b, i + around + a, i + around + b);
  }
  for (const [row, flip] of [[0, true], [rows, false]] as const) {
    const c = pos.length / 3, t = row / between;
    pos.push(f.x(t), f.y(t), f.z(t));
    for (let a = 0; a < around; a++) {
      const i = row * around + a, j = row * around + ((a + 1) % around);
      if (flip) idx.push(c, i, j); else idx.push(c, j, i);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  // Drawing lines: every other source ring, plus eight lines along the body.
  const lines: number[] = [];
  const at = (r: number, a: number) => { const i = (r * around + (a % around)) * 3; return [pos[i], pos[i + 1], pos[i + 2]]; };
  for (let r = 0; r <= rows; r += between / 2) for (let a = 0; a < around; a++) lines.push(...at(r, a), ...at(r, a + 1));
  for (let k = 0; k < 8; k++) for (let r = 0; r < rows; r++) lines.push(...at(r, Math.round((k * around) / 8)), ...at(r + 1, Math.round((k * around) / 8)));
  g.userData.lines = lines;
  return g;
}

/** A bent tube through points; corners are softened by the spline. */
export function tube(points: V3[], radius: number, segments = 64, closed = false, tension = 0.35, around = 14): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), closed, "catmullrom", tension);
  const g = new THREE.TubeGeometry(curve, segments, radius, around, closed);
  const lines: number[] = [];
  const pts = curve.getPoints(segments);
  for (const o of [radius, -radius]) for (let i = 0; i < pts.length - 1; i++) lines.push(pts[i].x, pts[i].y + o, pts[i].z, pts[i + 1].x, pts[i + 1].y + o, pts[i + 1].z);
  g.userData.lines = lines;
  return g;
}

export const box = (x: number, y: number, z: number, r = 0.01, s = 3) => new RoundedBoxGeometry(x, y, z, s, Math.min(r, x / 2.01, y / 2.01, z / 2.01));
/** Cylinder along x, y or z. */
export function cyl(r: number, len: number, axis: "x" | "y" | "z" = "y", seg = 40, r2 = r): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(r2, r, len, seg);
  if (axis === "x") g.rotateZ(-Math.PI / 2);
  if (axis === "z") g.rotateX(Math.PI / 2);
  return g;
}
/** Lathe a [radius, z] profile around the z axis. */
export function lathe(profile: [number, number][], seg = 64): THREE.BufferGeometry {
  const g = new THREE.LatheGeometry(profile.map(([r, z]) => new THREE.Vector2(r, z)), seg);
  g.rotateX(Math.PI / 2);
  return toCreasedNormals(g, 0.5); // machined edges stay crisp instead of melting into each other
}
export function extrude(shape: THREE.Shape, depth: number, bevel = 0.006, seg = 3): THREE.BufferGeometry {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: seg, curveSegments: 20 });
  g.translate(0, 0, -depth / 2);
  return g;
}

export type Mats = Record<string, THREE.Material>;

/** Collects geometry by material, then bakes to one mesh each plus one line set. */
export class Part {
  readonly group = new THREE.Group();
  private bins = new Map<string, THREE.BufferGeometry[]>();
  private lines: number[] = [];
  constructor(name: string) { this.group.name = name; }
  add(mat: string, g: THREE.BufferGeometry, p: V3 = [0, 0, 0], r: V3 = [0, 0, 0], s: V3 = [1, 1, 1]): this {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(...s));
    let src = g.userData.lines as number[] | undefined;
    if (!src) {
      const e = new THREE.EdgesGeometry(g, 24);
      src = Array.from(e.getAttribute("position").array);
      e.dispose();
    }
    const v = new THREE.Vector3();
    for (let i = 0; i < src.length; i += 3) { v.set(src[i], src[i + 1], src[i + 2]).applyMatrix4(m); this.lines.push(v.x, v.y, v.z); }
    const c = g.index ? g.toNonIndexed() : g.clone();
    for (const k of Object.keys(c.attributes)) if (k !== "position" && k !== "normal") c.deleteAttribute(k);
    c.applyMatrix4(m);
    if (!this.bins.has(mat)) this.bins.set(mat, []);
    this.bins.get(mat)!.push(c);
    return this;
  }
  bake(mats: Mats, lineMat: THREE.Material | null, shadows = true): THREE.Group {
    for (const [k, gs] of this.bins) {
      const mesh = new THREE.Mesh(mergeGeometries(gs)!, mats[k]);
      mesh.castShadow = mesh.receiveShadow = shadows;
      this.group.add(mesh);
      gs.forEach((g) => g.dispose());
    }
    if (lineMat && this.lines.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(this.lines, 3));
      const l = new THREE.LineSegments(g, lineMat);
      l.userData.drawing = true;
      this.group.add(l);
    }
    this.bins.clear();
    return this.group;
  }
}

/** A socket-head cap screw pointing out along z: knurled head, hex socket, threaded shank. */
export function capScrew(p: Part, at: V3, rot: V3, r: number, shank: number): void {
  const h = r * 1.15, m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rot));
  const put = (mat: string, g: THREE.BufferGeometry, z: number) => { const v = new THREE.Vector3(0, 0, z).applyMatrix4(m); p.add(mat, g, [at[0] + v.x, at[1] + v.y, at[2] + v.z], rot); };
  put("screw", lathe([[0, 0], [r, 0], [r, h * 0.86], [r * 0.88, h], [r * 0.56, h], [r * 0.56, h * 0.45]], 28), 0);
  put("chip", cyl(r * 0.57, r * 0.1, "z", 6), h * 0.45);
  const t: [number, number][] = [], n = Math.round(shank / 0.0011); for (let i = 0; i <= n; i++) t.push([r * (i % 2 ? 0.52 : 0.6), -(i / n) * shank]); t.push([0, -shank]);
  put("screw", lathe(t, 16), 0);
}
