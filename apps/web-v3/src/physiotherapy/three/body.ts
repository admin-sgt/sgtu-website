/**
 * The body: human-muscle-rig (c) 2026 Robin Neubauer, adapted from BodyParts3D (c) The Database Center for Life
 * Science, both CC BY 4.0. The page shows this credit beneath the departments. rig.json holds what the page needs
 * of the rig's own description: each structure's name and number, and the axes every joint turns about.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import bodyUrl from "../media/model/body.glb?url";
import rigData from "./rig.json";
import { finder, tissue, type Kind, type State } from "./tissue";

type Dof = Record<string, [number, number, number]>;
const rig = rigData as unknown as { parts: Record<string, [string, ...number[]]>; dof: Record<string, Dof>; ease: Record<string, { of: string; share: number }> };
export type Pose = Record<string, Record<string, number>>;
export const partNames = Object.keys(rig.parts);

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
type Piece = { kind: Kind; geometry: THREE.BufferGeometry };
type Bind = { name: string; parent: number; at: THREE.Vector3 };
const layers: Kind[] = ["muscles", "bones", "connective", "shell"];

/** Finds each structure's long axis, so that fibre can run along it, and marks its two ends as tendon. */
function grain(g: THREE.BufferGeometry, ends: boolean) {
  const p = g.getAttribute("position"), uv = g.getAttribute("uv"), n = p.count, fib = new Float32Array(n * 3), tip = new Float32Array(n), groups = new Map<number, number[]>();
  // A patch of another cell belongs to the structure it covers.
  for (let i = 0; i < n; i++) { const c = owner.get(Math.floor(uv.getX(i) * 512)) ?? Math.floor(uv.getX(i) * 512); (groups.get(c) ?? groups.set(c, []).get(c)!).push(i); }
  for (const ids of groups.values()) {
    const m = [0, 0, 0], c = [0, 0, 0, 0, 0, 0];
    for (const i of ids) { m[0]! += p.getX(i); m[1]! += p.getY(i); m[2]! += p.getZ(i); }
    m.forEach((v, k) => (m[k] = v / ids.length));
    for (const i of ids) { const x = p.getX(i) - m[0]!, y = p.getY(i) - m[1]!, z = p.getZ(i) - m[2]!; c[0]! += x * x; c[1]! += x * y; c[2]! += x * z; c[3]! += y * y; c[4]! += y * z; c[5]! += z * z; }
    let a = new THREE.Vector3(0.3, 1, 0.2).normalize(); // power iteration: the axis the points spread along most
    for (let k = 0; k < 40; k++) a.set(c[0]! * a.x + c[1]! * a.y + c[2]! * a.z, c[1]! * a.x + c[3]! * a.y + c[4]! * a.z, c[2]! * a.x + c[4]! * a.y + c[5]! * a.z).normalize();
    const u = new THREE.Vector3(Math.abs(a.x) < 0.7 ? 1 : 0, Math.abs(a.x) < 0.7 ? 0 : 1, 0).cross(a).normalize(), v = new THREE.Vector3().crossVectors(a, u), q = new THREE.Vector3(); let lo = 1e9, hi = -1e9;
    for (const i of ids) { q.set(p.getX(i) - m[0]!, p.getY(i) - m[1]!, p.getZ(i) - m[2]!); const t = q.dot(a); lo = Math.min(lo, t); hi = Math.max(hi, t); fib[i * 3] = q.dot(u) + m[0]! * 3; fib[i * 3 + 1] = q.dot(v) + m[1]! * 3; fib[i * 3 + 2] = t + m[2]! * 3; }
    if (ends) for (const i of ids) { const t = (fib[i * 3 + 2]! - m[2]! * 3 - lo) / Math.max(hi - lo, 1e-6); tip[i] = Math.max(0, 1 - t / 0.13, 1 - (1 - t) / 0.17); }
  }
  g.setAttribute("fib", new THREE.BufferAttribute(fib, 3)); g.setAttribute("tip", new THREE.BufferAttribute(tip, 1));
}
const owner = new Map<number, number>(), label = new Map<number, string>([[490, "Brain"], [491, "Spinal cord"], [492, "Heart and great vessels"], [493, "Trachea and bronchi"], [494, "Diaphragm"]]);
for (const [en, first, ...more] of Object.values(rig.parts)) { label.set(first!, en); for (const c of more) { owner.set(c, first!); label.set(c, en); } }
export const nameOf = (cell: number) => label.get(cell);

/** Loosened from the file's compact numbers to metres, so shader and skeleton share one space. */
function metres(src: THREE.BufferGeometry, m: THREE.Matrix4) {
  const g = new THREE.BufferGeometry(), f = (name: string, size: number) => { const a = src.getAttribute(name), o = new Float32Array(a.count * size); for (let i = 0; i < a.count; i++) for (let k = 0; k < size; k++) o[i * size + k] = a.getComponent(i, k); return new THREE.BufferAttribute(o, size); };
  g.setIndex(src.getIndex()); g.setAttribute("position", f("position", 3)); g.setAttribute("normal", src.getAttribute("normal")); g.setAttribute("uv", f("uv", 2));
  g.getAttribute("position").applyMatrix4(m);
  if (src.getAttribute("skinIndex")) { g.setAttribute("skinIndex", src.getAttribute("skinIndex")); g.setAttribute("skinWeight", src.getAttribute("skinWeight")); }
  return g;
}

let whole: Promise<{ pieces: Piece[]; bind: Bind[] }> | undefined;
export const loadBody = () => (whole ??= loader.loadAsync(bodyUrl).then((file) => {
  file.scene.updateMatrixWorld(true); const pieces: Piece[] = []; let bind: Bind[] = [];
  file.scene.traverse((o) => {
    const s = o as THREE.SkinnedMesh; if (!s.isSkinnedMesh) return; const { bones, boneInverses } = s.skeleton;
    // The body arrives at rest, so any joint takes a vertex to its place at rest.
    const rest = bones[0]!.matrixWorld.clone().multiply(boneInverses[0]!).multiply(s.bindMatrix), kind = layers[pieces.length]!, geometry = metres(s.geometry, rest);
    grain(geometry, kind === "muscles"); pieces.push({ kind, geometry });
    if (!bind.length) bind = bones.map((b) => ({ name: b.name, parent: bones.indexOf(b.parent as THREE.Bone), at: new THREE.Vector3().setFromMatrixPosition(b.matrixWorld) }));
  });
  return { pieces, bind };
}));

/** What a structure is made of, by its number: the packed files keep no other name. */
const kindOf = (cell: number): Kind => ({ 490: "brain", 491: "cord", 492: "heart", 493: "airway", 494: "dia" } as Record<number, Kind>)[cell] ?? (cell < 112 ? "bones" : "muscles");

/** Loads one of the packed models that have no joints: the brain, the chest organs, the pelvis. */
export const loadStill = async (url: string): Promise<Piece[]> => {
  const file = await loader.loadAsync(url), out: Piece[] = []; file.scene.updateMatrixWorld(true);
  file.scene.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh) return; const geometry = metres(m.geometry, m.matrixWorld), kind = kindOf(Math.floor(geometry.getAttribute("uv").getX(0) * 512)); grain(geometry, kind === "muscles"); out.push({ kind, geometry }); });
  return out;
};

const CARTILAGE = new Set(["intervertebral_discs", "costal_cartilage_r", "costal_cartilage_l", "larynx", "nasal_cartilages", "eyeball_r", "eyeball_l"]);
export class Figure {
  readonly root = new THREE.Group(); readonly state: State; private bones: THREE.Bone[] = []; private by = new Map<string, THREE.Bone>(); private bind: Bind[] = []; private meshes: { mesh: THREE.Mesh; look: THREE.Material; find: THREE.Material }[] = [];
  private data = new Uint8Array(512 * 4);
  constructor() { const map = new THREE.DataTexture(this.data, 512, 1); map.minFilter = map.magFilter = THREE.NearestFilter; this.state = { map: { value: map }, hot: { value: -1 }, wipe: { value: 99 }, shade: { value: 1 } }; this.show(() => true); }
  /** Which structures are there, and which are opened down the middle. */
  show(keep: (id: string) => boolean, cut: (id: string) => boolean = () => false) {
    for (const [id, [, ...cells]] of Object.entries(rig.parts)) for (const c of cells) this.data.set([keep(id) ? 255 : 0, 0, cut(id) ? 255 : 0, CARTILAGE.has(id) ? 0 : 255], c * 4);
    for (let c = 490; c < 495; c++) this.data.set([255, 0, 0, 255], c * 4);
    this.state.map.value.needsUpdate = true;
  }
  jointed({ pieces, bind }: { pieces: Piece[]; bind: Bind[] }) {
    this.bind = bind; this.bones = bind.map((b) => { const o = new THREE.Bone(); o.name = b.name; this.by.set(b.name, o); return o; });
    bind.forEach((b, i) => { const o = this.bones[i]!; if (b.parent < 0) { o.position.copy(b.at); this.root.add(o); } else { o.position.copy(b.at).sub(bind[b.parent]!.at); this.bones[b.parent]!.add(o); } });
    const skeleton = new THREE.Skeleton(this.bones, bind.map((b) => new THREE.Matrix4().makeTranslation(-b.at.x, -b.at.y, -b.at.z)));
    for (const p of pieces) { const m = this.put(p, (g, l) => new THREE.SkinnedMesh(g, l)) as THREE.SkinnedMesh; m.bind(skeleton, new THREE.Matrix4()); }
    return this;
  }
  still(pieces: Piece[]) { for (const p of pieces) this.put(p, (g, l) => new THREE.Mesh(g, l)); return this; }
  private put({ kind, geometry }: Piece, make: (g: THREE.BufferGeometry, l: THREE.Material) => THREE.Mesh) {
    const { look, shadow } = tissue(kind, this.state), mesh = make(geometry, look); mesh.customDepthMaterial = shadow; mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; this.root.add(mesh); this.meshes.push({ mesh, look, find: finder(kind, this.state) }); return mesh;
  }
  finding(on: boolean) { for (const m of this.meshes) m.mesh.material = on ? m.find : m.look; }
  bone(name: string) { return this.by.get(name)!; }
  /** Bends the joints, in degrees about each joint's own axes. */
  pose(p: Pose) {
    const turn = (name: string, share = 1) => { const q = new THREE.Quaternion(), axes = rig.dof[name]; if (axes) for (const [d, ax] of Object.entries(axes)) { const v = p[name]?.[d]; if (v) q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(...ax).normalize(), (v * Math.PI) / 180)); } return share === 1 ? q : new THREE.Quaternion().slerp(q, share); };
    this.bones.forEach((b) => { const e = rig.ease[b.name]; b.quaternion.copy(e ? turn(e.of, e.share) : turn(b.name)); });
    this.root.updateMatrixWorld(true); return this;
  }
  /** Where a joint is, in the figure's own space. */
  joint(name: string) { return this.root.worldToLocal(this.by.get(name)!.getWorldPosition(new THREE.Vector3())); }
}
/** Between two poses, joint by joint. */
export function between(a: Pose, b: Pose, t: number): Pose {
  const o: Pose = {}; for (const j of new Set([...Object.keys(a), ...Object.keys(b)])) { o[j] = {}; for (const d of new Set([...Object.keys(a[j] ?? {}), ...Object.keys(b[j] ?? {})])) o[j]![d] = (a[j]?.[d] ?? 0) * (1 - t) + (b[j]?.[d] ?? 0) * t; } return o;
}
