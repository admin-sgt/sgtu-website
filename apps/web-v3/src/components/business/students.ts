/**
 * The students on the chairs: sixteen drawn figures in the school's uniform.
 * They are portraits of nobody. Where they come from is in data/schools/README.md.
 *
 * All of them are one mesh with one long list of joints, so a frame costs two
 * draws however many sit at the table. Each has four ways of sitting: two for
 * every day, one for when they have the floor, and one that is only passed
 * through, with the hands drawn in, by those who turn round on their chair. Who looks where is worked out
 * here, from where everybody sits.
 */
import {
  Bone, BufferAttribute, BufferGeometry, DoubleSide, Group, MeshStandardMaterial, Skeleton, SkinnedMesh, SRGBColorSpace, TextureLoader,
  type Texture,
} from "three";
import type { Pose } from "./plans";

/* ── The file ──────────────────────────────────────────────────────── */
type Piece = { p?: Float32Array; n?: Float32Array; u: Float32Array; j: Uint8Array; w: Uint8Array; i: Uint32Array; faces?: Record<string, { p: Float32Array; n: Float32Array }> };
type Who = { face: string; eyes: string; sex: "f" | "m"; wear: string; hair: number | "turban"; glasses: string | null; cell: [number, number] };
type Head = {
  unit: number; fine: number; cell: [number, number]; bones: string[]; parent: number[]; joints: Record<"f" | "m", number[][]>; hip: number[][][]; high: number[]; who: Who[];
  parts: { name: string; n: number; t: number; faces?: string[] }[];
};
export type Cast = { head: Head; pieces: Map<string, Piece>; turns: Float32Array; skin: Texture; hair: Texture };

/** Reads what tools packed: every column as the difference from the number before it, low halves first, then high halves. */
function unpack(buffer: ArrayBuffer) {
  const size = new DataView(buffer).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, size))) as Head, b = new Uint8Array(buffer, 4 + size);
  let at = 0;
  const bytes = (n: number) => b.subarray(at, (at += n));
  const wide = (n: number) => { const lo = bytes(n), hi = bytes(n), out = new Uint16Array(n); for (let i = 0; i < n; i++) out[i] = lo[i] | (hi[i] << 8); return out; };
  const steps = (n: number, columns: number, scale: number, base?: Float32Array) => {
    const out = new Float32Array(n * columns);
    for (let c = 0; c < columns; c++) {
      const d = wide(n); let v = 0;
      for (let i = 0; i < n; i++) { v = (v + (d[i] & 1 ? -(d[i] + 1) / 2 : d[i] / 2)) & 0xffff; out[i * columns + c] = (v > 32767 ? v - 65536 : v) * scale + (base ? base[i * columns + c] : 0); }
    }
    return out;
  };
  const places = (n: number) => steps(n, 2, 1 / head.fine);
  const index = (n: number) => { const d = wide(n), out = new Uint32Array(n); let top = 0; for (let i = 0; i < n; i++) { out[i] = top - (d[i] > 32767 ? d[i] - 65536 : d[i]); top = Math.max(top, out[i] + 1); } return out; };
  const facing = (n: number) => {
    const a = bytes(n), c = bytes(n), out = new Float32Array(n * 3), whole = (v: number) => (v > 127 ? v - 256 : v) / 127;
    for (let i = 0; i < n; i++) {
      let x = whole(a[i]), y = whole(c[i]); const z = 1 - Math.abs(x) - Math.abs(y);
      if (z < 0) [x, y] = [(1 - Math.abs(y)) * (x < 0 ? -1 : 1), (1 - Math.abs(x)) * (y < 0 ? -1 : 1)];
      const l = Math.hypot(x, y, z) || 1; out[i * 3] = x / l; out[i * 3 + 1] = y / l; out[i * 3 + 2] = z / l;
    }
    return out;
  };
  const fours = (n: number) => { const c = [bytes(n), bytes(n), bytes(n), bytes(n)], out = new Uint8Array(n * 4); for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) out[i * 4 + k] = c[k][i]; return out; };
  const pieces = new Map<string, Piece>(), mm = 1 / head.unit;
  for (const { name, n, t, faces } of head.parts) {
    const i = index(t * 3);
    if (!faces) { const p = steps(n, 3, mm), nn = facing(n), u = places(n); pieces.set(name, { i, p, n: nn, u, j: fours(n), w: fours(n) }); continue; }
    const u = places(n), j = fours(n), w = fours(n), of: Piece["faces"] = {};
    let first: Float32Array | undefined;
    for (const f of faces) { const p = steps(n, 3, mm, first); first ??= p; of[f] = { p, n: facing(n) }; }
    pieces.set(name, { i, u, j, w, faces: of });
  }
  return { head, pieces, turns: steps((b.length - at) / 8, 4, 1 / 32767) };
}

/** Fetches the figures and their two pictures. Throws where a browser cannot unpack them; the still stays then. */
export async function students(file: string, skin: string, hair: string): Promise<Cast> {
  const r = await fetch(file);
  if (!r.ok || !r.body) throw new Error("no students");
  const [raw, a, b] = await Promise.all([new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(), ...[skin, hair].map((u) => new TextureLoader().loadAsync(u))]);
  for (const t of [a, b]) { t.flipY = false; t.colorSpace = SRGBColorSpace; t.anisotropy = 4; }
  return { ...unpack(raw), skin: a, hair: b };
}

/* ── Turning ───────────────────────────────────────────────────────── */
type Q = Float32Array | number[];
/** c = a then, inside it, b. */
function times(a: Q, ai: number, b: Q, bi: number, c: Q, ci: number) {
  const ax = a[ai], ay = a[ai + 1], az = a[ai + 2], aw = a[ai + 3], bx = b[bi], by = b[bi + 1], bz = b[bi + 2], bw = b[bi + 3];
  c[ci] = aw * bx + ax * bw + ay * bz - az * by; c[ci + 1] = aw * by - ax * bz + ay * bw + az * bx;
  c[ci + 2] = aw * bz + ax * by - ay * bx + az * bw; c[ci + 3] = aw * bw - ax * bx - ay * by - az * bz;
}
/** Part of the way from one turn to another. */
function between(a: Q, ai: number, b: Q, bi: number, k: number, c: Q, ci: number) {
  const s = a[ai] * b[bi] + a[ai + 1] * b[bi + 1] + a[ai + 2] * b[bi + 2] + a[ai + 3] * b[bi + 3] < 0 ? -1 : 1; let l = 0;
  for (let n = 0; n < 4; n++) { c[ci + n] = a[ai + n] + (b[bi + n] * s - a[ai + n]) * k; l += c[ci + n] ** 2; }
  l = Math.sqrt(l) || 1; for (let n = 0; n < 4; n++) c[ci + n] /= l;
}
const smooth = (t: number) => { const c = Math.min(1, Math.max(0, t)); return c * c * c * (c * (c * 6 - 15) + 10); };
const wrap = (a: number) => a - Math.round(a / (2 * Math.PI)) * 2 * Math.PI;

/** The joints of everyone at the table, written by hand instead of by a tree of objects. */
class Joints extends Skeleton {
  constructor(n: number) { super(Array<Bone>(n).fill(new Bone())); this.boneMatrices = new Float32Array(n * 16); }
  /** Asked for anew each time: the first frame puts a list of its own in the place of this one. */
  get all() { return this.boneMatrices as Float32Array; }
  override update() { /* write() has done it */ }
}

/** How far someone on a chair has to turn, and look up or down, to face a point in the room. */
export function toward({ x, z, r }: Pose, [px, py, pz]: [number, number, number], most = 1.15): Gaze {
  const dx = px - x, dz = pz - z, yaw = wrap(Math.atan2(-dx, -dz) - r);
  return { yaw: Math.max(-most, Math.min(most, yaw)), pitch: -Math.atan2(py - 1.2, Math.hypot(dx, dz)) };
}

/** Which of a student's ways of sitting. */
export const EVERYDAY = 0, SHIFTED = 1, FLOOR = 2;
const DRAWN = 3, WAYS = 4;
/** Where someone looks: to their left and down, in radians, measured from straight ahead; and how far they tilt their head. */
export type Gaze = { yaw: number; pitch: number; tilt?: number };
/** … and how much of the body goes along. */
type Look = Required<Gaze> & { sway: number };
/** `round`: the chair turns too, so the hands come in to the body first and go to their new place last. */
type Way = { pose: number; gaze: Gaze; wait: number; take: number; round?: boolean };

export class Students {
  readonly group = new Group();
  readonly count: number;
  private readonly joints: Joints;
  private readonly n: number;
  /** Where everyone is in a movement: from, to and now, joint after joint. */
  private readonly from: Float32Array; private readonly to: Float32Array; private readonly now: Float32Array;
  private readonly hips: { from: number[]; to: number[]; now: number[] }[];
  private readonly looks: { from: Look; to: Look; now: Look }[];
  private readonly time: { t: number; wait: number; take: number; pose: number; round: boolean }[];
  private readonly seats: Pose[];
  private readonly at: { hip: number; low: number; chest: number; neck: number; head: number };
  /** Who is not there: their joints are folded away to nothing. */
  private readonly away = new Set<number>();
  /** How soon each joint sets off: the head first, then the back, then the arms. */
  private readonly lag: Float32Array;
  /** Which joints belong to the arms. */
  private readonly arm: boolean[];
  private readonly things: { dispose(): void }[] = [];

  constructor(private readonly cast: Cast, tint: (i: number) => [number, number, number] = () => [1, 1, 1]) {
    const { head } = cast, bones = head.bones, n = (this.n = bones.length), count = (this.count = head.who.length), find = (s: string) => bones.indexOf(s);
    this.at = { hip: find("pelvis"), low: find("spine_02"), chest: find("spine_03"), neck: find("neck_01"), head: find("head") };
    this.lag = Float32Array.from(bones, (b) => (/head|neck/.test(b) ? 0 : /spine|pelvis/.test(b) ? 0.1 : /clavicle|upperarm|lowerarm/.test(b) ? 0.22 : /thigh|calf|foot|ball/.test(b) ? 0.16 : 0.3));
    this.arm = bones.map((b) => /clavicle|arm|hand|thumb|index|middle|ring|pinky/.test(b));
    this.joints = new Joints(n * count);
    [this.from, this.to, this.now] = [0, 0, 0].map(() => new Float32Array(n * count * 4));
    this.hips = head.hip.map((h) => ({ from: [...h[0]], to: [...h[0]], now: [...h[0]] }));
    this.looks = head.who.map(() => { const l = { yaw: 0, pitch: 0, tilt: 0, sway: 1 }; return { from: l, to: l, now: { ...l } }; });
    this.time = head.who.map(() => ({ t: 1, wait: 0, take: 1, pose: EVERYDAY, round: false }));
    this.seats = head.who.map(() => ({ x: 0, z: 0, r: 0 }));
    // A little light of their own keeps faces from going grey in the shade. Each pass of the room adds it again.
    const plain = new MeshStandardMaterial({ map: cast.skin, roughness: 0.82, emissive: 0xffffff, emissiveMap: cast.skin, emissiveIntensity: 0.035 }), hair = new MeshStandardMaterial({ map: cast.hair, roughness: 0.62, alphaTest: 0.5, side: DoubleSide, vertexColors: true });
    const body: Piece[][] = head.who.map((w) => this.dress(w)), hairs = head.who.map((w) => (w.hair === "turban" ? [] : [cast.pieces.get(`hair:${w.hair}`)!]));
    for (const [sets, m] of [[body, plain], [hairs, hair]] as const) {
      const g = this.weave(sets, m === hair ? tint : undefined), mesh = new SkinnedMesh(g, m);
      mesh.bind(this.joints, mesh.matrixWorld); mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true;
      this.group.add(mesh); this.things.push(g, m);
    }
    this.things.push(cast.skin, cast.hair, this.joints);
    head.who.forEach((_, i) => this.jump(i, EVERYDAY, { yaw: 0, pitch: 0.1 }));
  }

  /** Everything one student is made of, except the hair. The places on a face's picture are moved to their own. */
  private dress(w: Who): Piece[] {
    const { pieces, head } = this.cast, get = (k: string) => pieces.get(k)!, h = get("head"), own = (p: Piece): Piece => ({ ...p, u: p.u.map((v, i) => w.cell[i % 2] + v * head.cell[i % 2]) });
    return [own({ ...h, ...h.faces![w.face] }), own(get(`hands:${w.sex}`)), get(`${w.wear}:${w.sex}`), get(`shoes:${w.sex}`), get(`eyes:${w.eyes}`), ...(w.glasses ? [get(`glasses:${w.glasses}`)] : []), ...(w.hair === "turban" ? [get("hair:turban")] : [])];
  }

  /** One mesh out of all the pieces of everybody. */
  private weave(sets: readonly Piece[][], tint?: (i: number) => [number, number, number]) {
    const all = sets.flatMap((s, i) => s.map((p) => ({ p, i }))), points = all.reduce((s, { p }) => s + p.p!.length / 3, 0), corners = all.reduce((s, { p }) => s + p.i.length, 0);
    const P = new Float32Array(points * 3), N = new Float32Array(points * 3), U = new Float32Array(points * 2), J = new Uint16Array(points * 4), W = new Uint8Array(points * 4), I = new Uint32Array(corners), C = tint && new Float32Array(points * 3);
    let v = 0, c = 0;
    for (const { p, i } of all) {
      const n = p.p!.length / 3;
      P.set(p.p!, v * 3); N.set(p.n!, v * 3); U.set(p.u, v * 2); W.set(p.w, v * 4);
      for (let k = 0; k < n * 4; k++) J[v * 4 + k] = p.j[k] + i * this.n;
      for (let k = 0; k < p.i.length; k++) I[c + k] = p.i[k] + v;
      if (C) for (let k = 0, t = tint(i); k < n; k++) C.set(t, (v + k) * 3);
      v += n; c += p.i.length;
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(P, 3)).setAttribute("normal", new BufferAttribute(N, 3)).setAttribute("uv", new BufferAttribute(U, 2));
    g.setAttribute("skinIndex", new BufferAttribute(J, 4)).setAttribute("skinWeight", new BufferAttribute(W, 4, true)).setIndex(new BufferAttribute(I, 1));
    if (C) g.setAttribute("color", new BufferAttribute(C, 3));
    return g;
  }

  /** Leaves a chair free. */
  leave(i: number) { this.away.add(i); }
  /** Moves a student along with the chair they sit on. */
  place(i: number, seat: Pose) { Object.assign(this.seats[i], seat); }
  poseOf(i: number) { return this.time[i].pose; }

  /** Lets a student change how they sit and where they look: after `wait` seconds, over `take`. */
  go(i: number, { pose, gaze, wait, take, round = false }: Way) {
    const { n, from, now, to, cast } = this, a = i * n * 4, h = this.hips[i], l = this.looks[i];
    from.set(now.subarray(a, a + n * 4), a); to.set(cast.turns.subarray((i * WAYS + pose) * n * 4, (i * WAYS + pose + 1) * n * 4), a);
    h.from = [...h.now]; h.to = [...cast.head.hip[i][pose]]; l.from = { ...l.now }; l.to = { tilt: 0, ...gaze, sway: pose === FLOOR ? 0 : 1 };
    this.time[i] = { t: 0, wait, take, pose, round };
  }
  jump(i: number, pose: number, gaze: Gaze) { this.go(i, { pose, gaze, wait: 0, take: 0 }); this.move(0); }

  /** Moves everyone on a little; false once all of them sit still. */
  move(dt: number) {
    let moving = false;
    for (let i = 0; i < this.count; i++) {
      const s = this.time[i];
      if (s.t >= 1) continue;
      moving = true;
      if ((s.wait -= dt) > 0) continue;
      s.t = s.take ? Math.min(1, s.t + dt / s.take) : 1;
      const { n } = this, a = i * n * 4, h = this.hips[i], l = this.looks[i], part = (lag: number) => smooth(s.t >= 1 ? 1 : (s.t * 1.3 - lag));
      const inward = smooth(s.t / 0.42), outward = smooth((s.t - 0.36) / 0.6), via = (i * WAYS + DRAWN) * n * 4;
      for (let b = 0; b < n; b++) {
        const c = a + b * 4;
        if (!s.round || !this.arm[b] || s.t >= 1) { between(this.from, c, this.to, c, part(this.lag[b]), this.now, c); continue; }
        between(this.from, c, this.cast.turns, via + b * 4, inward, this.now, c); between(this.now, c, this.to, c, outward, this.now, c);
      }
      const k = part(0.1), q = part(0);
      for (let c = 0; c < 3; c++) h.now[c] = h.from[c] + (h.to[c] - h.from[c]) * k;
      for (const c of ["yaw", "pitch", "tilt"] as const) l.now[c] = l.from[c] + (l.to[c] - l.from[c]) * q;
      l.now.sway = l.from.sway + (l.to.sway - l.from.sway) * k;
    }
    return moving;
  }

  private readonly g = new Float32Array(64 * 4); private readonly o = new Float32Array(64 * 3);
  /** Writes where every joint is, for the graphics card. */
  write() {
    const { n, g, o, at, joints: { all: M }, cast: { head } } = this, q = [0, 0, 0, 0], y = [0, 0, 0, 0], back = [0, 0, 0, 0], face = [0, 0, 0, 0];
    for (let i = 0; i < this.count; i++) {
      if (this.away.has(i)) { M.fill(0, i * n * 16, (i + 1) * n * 16); continue; }
      const s = this.seats[i], J = head.joints[head.who[i].sex], look = this.looks[i].now, hip = this.hips[i].now, a = i * n * 4;
      // The body turns a little towards where the eyes go.
      const lean = Math.max(-0.5, Math.min(0.5, look.yaw)) * 0.16 * look.sway;
      y[1] = Math.sin(lean / 2); y[3] = Math.cos(lean / 2);
      for (let b = 0; b < n; b++) {
        const p = head.parent[b];
        if (p < 0) { g[b * 4] = g[b * 4 + 1] = g[b * 4 + 2] = 0; g[b * 4 + 3] = 1; o[b * 3] = J[b][0] / 1e4; o[b * 3 + 1] = J[b][1] / 1e4; o[b * 3 + 2] = J[b][2] / 1e4; continue; }
        times(g, p * 4, this.now, a + b * 4, q, 0);
        if (b === at.low || b === at.chest) times(y, 0, [...q], 0, q, 0);
        if (b === at.neck || b === at.head) {
          if (b === at.neck) {
            for (let c = 0; c < 4; c++) back[c] = g[p * 4 + c];
            const cy = Math.cos(look.yaw / 2), sy = Math.sin(look.yaw / 2), cx = Math.cos(-look.pitch / 2), sx = Math.sin(-look.pitch / 2);
            times([0, sy, 0, cy], 0, [sx, 0, 0, cx], 0, q, 0); times(q, 0, [0, 0, Math.sin(look.tilt / 2), Math.cos(look.tilt / 2)], 0, face, 0);
          }
          if (b === at.neck) between(back, 0, face, 0, 0.45, q, 0); else for (let c = 0; c < 4; c++) q[c] = face[c];
        }
        g.set(q, b * 4);
        // Where the joint is: from its parent's, along the bone, as that one has turned.
        const vx = (J[b][0] - J[p][0]) / 1e4, vy = (J[b][1] - J[p][1]) / 1e4, vz = (J[b][2] - J[p][2]) / 1e4, X = g[p * 4], Y = g[p * 4 + 1], Z = g[p * 4 + 2], w = g[p * 4 + 3];
        const tx = 2 * (Y * vz - Z * vy), ty = 2 * (Z * vx - X * vz), tz = 2 * (X * vy - Y * vx);
        if (b === at.hip) o.set(hip.map((v) => v / 1e4), b * 3);
        else { o[b * 3] = o[p * 3] + vx + w * tx + Y * tz - Z * ty; o[b * 3 + 1] = o[p * 3 + 1] + vy + w * ty + Z * tx - X * tz; o[b * 3 + 2] = o[p * 3 + 2] + vz + w * tz + X * ty - Y * tx; }
      }
      const cr = Math.cos(s.r), sr = Math.sin(s.r);
      for (let b = 0; b < n; b++) {
        const X = g[b * 4], Y = g[b * 4 + 1], Z = g[b * 4 + 2], w = g[b * 4 + 3], jx = J[b][0] / 1e4, jy = J[b][1] / 1e4, jz = J[b][2] / 1e4, m = (i * n + b) * 16;
        const r = [1 - 2 * (Y * Y + Z * Z), 2 * (X * Y + Z * w), 2 * (X * Z - Y * w), 2 * (X * Y - Z * w), 1 - 2 * (X * X + Z * Z), 2 * (Y * Z + X * w), 2 * (X * Z + Y * w), 2 * (Y * Z - X * w), 1 - 2 * (X * X + Y * Y)];
        const px = o[b * 3] - (r[0] * jx + r[3] * jy + r[6] * jz), py = o[b * 3 + 1] - (r[1] * jx + r[4] * jy + r[7] * jz), pz = o[b * 3 + 2] - (r[2] * jx + r[5] * jy + r[8] * jz);
        for (let c = 0; c < 3; c++) { const rx = r[c * 3], ry = r[c * 3 + 1], rz = r[c * 3 + 2]; M[m + c * 4] = cr * rx + sr * rz; M[m + c * 4 + 1] = ry; M[m + c * 4 + 2] = -sr * rx + cr * rz; M[m + c * 4 + 3] = 0; }
        M[m + 12] = cr * px + sr * pz + s.x; M[m + 13] = py; M[m + 14] = -sr * px + cr * pz + s.z; M[m + 15] = 1;
      }
    }
    if (this.joints.boneTexture) this.joints.boneTexture.needsUpdate = true;
  }

  /** How high whoever has the floor reaches: the top of their head, or of the hand they raise. */
  high(i: number) { return this.cast.head.high[i] / 1e4; }

  dispose() { this.things.forEach((t) => t.dispose()); }
}
