/**
 * The molecule, live. It is given a canvas and a formation, and keeps the
 * formation's frame exactly where the still picture of it lies, so the one can
 * take over from the other without anything moving. It stirs for a few seconds
 * when it comes on screen and then rests, drawing nothing, until a pointer, a
 * scroll or a choice wakes it. Light can be sent along its bonds, from one
 * atom to others. It gives up sharpness before it gives up smoothness, and says
 * so when a machine is too slow for either.
 */
import { CustomBlending, CylinderGeometry, GLSL3, InstancedBufferAttribute, InstancedBufferGeometry, LinearFilter, LinearMipmapLinearFilter, Mesh, NoColorSpace, OneFactor, OneMinusSrcAlphaFactor, PerspectiveCamera, Quaternion, Scene, ShaderMaterial, SphereGeometry, Texture, Vector2, Vector3, Vector4, WebGLRenderer, type BufferGeometry } from "three";
import { BOND, FAR, GAP, type Formation } from "./formations";
import { atomFragment, atomVertex, bondFragment, bondVertex, MAX_ATOMS, MAX_BONDS } from "./glass";

const ease = (k: number) => 1 - (1 - k) ** 3;
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (k: number) => { const c = clamp(k); return c * c * (3 - 2 * c); };
/** How long light takes along one bond, in seconds. */
const LAP = 0.42;

export type Spot = { x: number; y: number; r: number };
/** What a flask can be asked to become: how full, how brightly lit, the colour of what is in it, how much larger, and a photograph it opens on. */
export type State = { fill?: number; lit?: number; tint?: [number, number, number]; grow?: number; face?: number; open?: number };

export function molecule(canvas: HTMLCanvasElement, photos: TexImageSource & { width: number; height: number }, f: Formation, opts: { calm?: boolean; /** Called once, when it cannot be drawn fast enough. */ slow?: () => void } = {}) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setClearColor(0, 0);
  const [W, H] = f.frame, camera = new PerspectiveCamera((2 * Math.atan(H / 200 / FAR) * 180) / Math.PI, W / H, 1, 60), scene = new Scene();

  const texture = new Texture(photos as HTMLImageElement);
  texture.colorSpace = NoColorSpace; texture.minFilter = LinearMipmapLinearFilter; texture.magFilter = LinearFilter; texture.anisotropy = 4; texture.needsUpdate = true;
  const count = Math.round(photos.width / photos.height);

  const unit = (x: number, y: number, z: number) => new Vector3((x - W / 2) / 100, (H / 2 - y) / 100, z / 100);
  const pivot = unit(...f.pivot, 0);
  // It is looked at square on, so the round atoms stay round however far to the side of the page it stands.
  camera.position.set(pivot.x, pivot.y, FAR); camera.updateMatrixWorld();
  const shift = [f.pivot[0] - W / 2, f.pivot[1] - H / 2];
  const atoms = f.atoms.map((a) => ({ ...a, home: unit(...a.at).sub(pivot), now: new Vector3(), size: a.r / 100, hot: 0, want: 0, born: a.late === undefined ? 1 : 0, fill: a.fill ?? -0.02, wantFill: a.fill ?? -0.02, lit: 1, wantLit: 1, grow: 1, wantGrow: 1, face: 0, open: 0, wantOpen: 0, tone: new Vector3(...(a.tint ?? [1, 1, 1])), wantTone: new Vector3(...(a.tint ?? [1, 1, 1])) }));
  /** A double bond is two thinner rods. */
  const rods = f.bonds.flatMap((b, bond) => (b.double ? [-1, 1] : [0]).map((side) => ({ ...b, bond, side, r: (b.r ?? BOND) * (side ? 0.62 : 1), /** when light sets out along it, and from which end */ go: -9, back: false })));
  if (atoms.length > MAX_ATOMS || rods.length > MAX_BONDS) throw new Error("molecule: too many atoms or bonds");

  const vecs = (n: number) => Array.from({ length: n }, () => new Vector4());
  const uniforms = {
    uAtoms: { value: atoms.length }, uBonds: { value: rods.length },
    uAtom: { value: vecs(MAX_ATOMS) }, uLook: { value: vecs(MAX_ATOMS) }, uFrom: { value: vecs(MAX_BONDS) }, uTo: { value: vecs(MAX_BONDS) }, uEnds: { value: vecs(MAX_BONDS) },
    uPhotos: { value: texture }, uCount: { value: count }, uSize: { value: photos.height }, uPx: { value: 0.01 }, uFace: { value: Array.from({ length: MAX_ATOMS }, () => new Vector2()) }, uPeek: { value: new Vector2() }, uHot: { value: new Array(MAX_ATOMS).fill(0) }, uUp: { value: new Vector3(0, 1, 0) },
    uFill: { value: new Array(MAX_ATOMS).fill(-0.02) }, uLit: { value: new Array(MAX_ATOMS).fill(1) },
  };
  const look = () => atoms.forEach((a, i) => {
    if (a.kind === "photo") uniforms.uLook.value[i].set(a.photo ?? 0, 0, 0, 2); else uniforms.uLook.value[i].set(a.tone.x, a.tone.y, a.tone.z, a.kind === "flask" ? 1 : 0);
  });
  rods.forEach((b, j) => uniforms.uEnds.value[j].set(b.from, b.to, 0, 0));

  const many = (shape: BufferGeometry, n: number, vertexShader: string, fragmentShader: string) => {
    const g = new InstancedBufferGeometry(); g.index = shape.index; g.attributes = { ...shape.attributes } as typeof g.attributes; g.instanceCount = n;
    g.setAttribute("who", new InstancedBufferAttribute(Float32Array.from({ length: n }, (_, i) => i), 1));
    const m = new Mesh(g, new ShaderMaterial({ glslVersion: GLSL3, vertexShader, fragmentShader, uniforms, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor }));
    m.frustumCulled = false; scene.add(m); return m;
  };
  const meshes = [many(new SphereGeometry(1, 72, 48), atoms.length, atomVertex, atomFragment), many(new CylinderGeometry(1, 1, 1, 28, 1, true), rods.length, bondVertex, bondFragment)];

  /* ── Pose ── */
  const turn = new Quaternion(), qy = new Quaternion(), qx = new Quaternion(), X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1), dir = new Vector3(), off = new Vector3(), a3 = new Vector3(), b3 = new Vector3();
  const aim = { yaw: 0, pitch: 0 }, at = { yaw: 0, pitch: 0, slosh: 0, sway: 0 };
  /** How the whole of it is turned, and which part of the frame is looked at how closely. */
  const rest = { yaw: 0, pitch: 0, zoom: 1, x: W / 2, y: H / 2 }, eye = { ...rest }, wantEye = { ...rest };
  let gone = 0, clock = 0, woke = 0;
  /** One step. Says whether anything is still on its way. */
  function pose(dt: number) {
    clock += dt;
    const c = clock - woke;
    const k = 1 - Math.exp(-dt * 3.2), was = at.yaw;
    at.yaw += (aim.yaw - at.yaw) * k; at.pitch += (aim.pitch - at.pitch) * k;
    at.sway = opts.calm ? 0 : smooth(c / 1.2) * (1 - smooth((c - 2.4) / 2.4));
    const slow = opts.calm ? 1 : 1 - Math.exp(-dt * 2.6), quick = opts.calm ? 1 : 1 - Math.exp(-dt * 3.4);
    let turned = 0;
    for (const key of ["yaw", "pitch", "zoom", "x", "y"] as const) { const d = wantEye[key] - eye[key]; eye[key] += d * slow; turned += Math.abs(d); }
    if (turned > 1e-4) frameUp();
    const yaw = eye.yaw + at.yaw + at.sway * 0.05 * Math.sin(c * 0.8), pitch = eye.pitch + at.pitch + at.sway * 0.028 * Math.sin(c * 0.6) - gone * 0.38;
    turn.copy(qx.setFromAxisAngle(X, pitch)).multiply(qy.setFromAxisAngle(Y, yaw));
    // A liquid lags behind the glass that holds it.
    at.slosh += ((at.yaw - was) / Math.max(dt, 1e-3) * 0.32 - at.slosh) * Math.min(1, dt * 5);
    const lean = at.slosh + at.sway * 0.04 * Math.sin(c * 1.5);
    uniforms.uUp.value.set(Math.sin(lean), Math.cos(lean), 0.3).normalize();
    uniforms.uPeek.value.set(at.yaw * 3, -at.pitch * 3);
    let busy = at.sway > 0 || turned > 3e-3 || Math.abs(at.slosh) > 1e-3 || Math.abs(aim.yaw - at.yaw) + Math.abs(aim.pitch - at.pitch) > 3e-4;
    atoms.forEach((a, i) => {
      a.hot += (a.want - a.hot) * (1 - Math.exp(-dt * 8));
      a.fill += (a.wantFill - a.fill) * quick; a.lit += (a.wantLit - a.lit) * quick; a.tone.lerp(a.wantTone, quick); a.grow += (a.wantGrow - a.grow) * quick;
      // One that grows opens once it has begun to, and is shut before it has shrunk; one that is open already stays so.
      a.open += clamp((a.wantOpen > a.open && a.open < 0.05 && a.grow < 1 + (a.wantGrow - 1) * 0.4 ? 0 : a.wantOpen) - a.open, -dt * 2.4, dt * 1.5) * (opts.calm ? 99 : 1); a.open = clamp(a.open);
      busy ||= a.born < 1 || Math.abs(a.want - a.hot) > 5e-3 || Math.abs(a.wantFill - a.fill) + Math.abs(a.wantLit - a.lit) + Math.abs(a.wantGrow - a.grow) + Math.abs(a.wantOpen - a.open) > 3e-3 || a.tone.distanceToSquared(a.wantTone) > 1e-5;
      uniforms.uFill.value[i] = a.fill; uniforms.uLit.value[i] = a.lit; uniforms.uFace.value[i].set(a.face, smooth(a.open));
      if (a.born < 1 && a.late !== undefined && clock > a.late) a.born = Math.min(1, a.born + dt / 0.9);
      a.now.copy(a.home).applyQuaternion(turn).add(pivot);
      uniforms.uAtom.value[i].set(a.now.x, a.now.y, a.now.z, Math.max(1e-3, a.size * a.grow * ease(a.born) * (1 + 0.045 * a.hot)));
      uniforms.uHot.value[i] = a.hot;
    });
    look();
    rods.forEach((b, j) => {
      const p = atoms[b.from], q = atoms[b.to];
      dir.copy(q.now).sub(p.now); const len = dir.length(); dir.divideScalar(len);
      off.set(0, 0, 0);
      if (b.side) off.copy(dir).cross(Z).normalize().multiplyScalar(b.side * GAP);
      const lift = Math.abs(b.side) * GAP, ra = uniforms.uAtom.value[b.from].w, rb = uniforms.uAtom.value[b.to].w;
      a3.copy(p.now).add(off).addScaledVector(dir, Math.sqrt(Math.max(0, ra * ra - lift * lift)) * 0.985);
      b3.copy(q.now).add(off).addScaledVector(dir, -Math.sqrt(Math.max(0, rb * rb - lift * lift)) * 0.985);
      uniforms.uFrom.value[j].set(a3.x, a3.y, a3.z, b.r / 100);
      uniforms.uTo.value[j].set(b3.x, b3.y, b3.z, Math.min(1, ease(clamp(Math.min(p.born, q.born) * 1.6))));
      const on = (clock - b.go) / LAP; // where the light is, 0 to 1 along the bond
      uniforms.uEnds.value[j].set(b.from, b.to, b.back ? 1 - on : on, on > -0.2 && on < 1.2 ? 1 : 0);
      busy ||= on < 1.2;
    });
    return busy;
  }

  /* ── Where the frame lies in the canvas ── */
  let place = { x: 0, y: 0, width: W }, size = { w: 0, h: 0 }, ratio = clamp(devicePixelRatio, 1.5, 2);
  /** The frame as it is looked at now: drawn closer, with the point looked at in its middle. */
  const drawn = { x: 0, y: 0, width: W };
  function frameUp() {
    const k = place.width / W;
    drawn.width = place.width * eye.zoom; drawn.x = place.x + (W / 2 - eye.x * eye.zoom) * k; drawn.y = place.y + (H / 2 - eye.y * eye.zoom) * k;
    const s = drawn.width / W;
    uniforms.uPx.value = 0.01 / Math.max(1e-3, s * ratio);
    camera.setViewOffset(W * s, H * s, -drawn.x - shift[0] * s, -drawn.y - shift[1] * s, size.w, size.h);
  }
  function fit() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    size = { w, h };
    renderer.setPixelRatio(ratio); renderer.setSize(w, h, false);
    frameUp();
  }
  const spot = new Vector3();
  /** An atom's place and radius, in css pixels from the canvas's top left. */
  const where = (i: number): Spot => {
    const s = drawn.width / W, a = uniforms.uAtom.value[i];
    spot.set(a.x, a.y, a.z); const near = FAR / (FAR - a.z);
    spot.sub(pivot);
    return { x: drawn.x + (f.pivot[0] + spot.x * 100 * near) * s, y: drawn.y + (f.pivot[1] - spot.y * 100 * near) * s, r: a.w * 100 * near * s };
  };

  /* ── Running ── */
  let on = false, raf = 0, last = 0, each: (() => void) | undefined;
  const draw = () => renderer.render(scene, camera);
  const wake = () => { if (on && !raf) { last = 0; raf = requestAnimationFrame(tick); } };
  /** Judged by the clock, half a second at a time, so that a slow machine is found out at once and not after a number of slow frames. */
  let warm = 0, since = 0, frames = 0, most = 0;
  function judge(ms: number) {
    // The first ones are spent on making the shaders; after a very long one, the page had been away.
    if (warm++ < 3 || ms > 1500) return;
    since += ms; frames++; most = Math.max(most, ms);
    if (since < 500 || frames < 3) return;
    // The longest is left out: one pause, such as a look at another tab, is not a slow machine.
    const mean = (since - most) / (frames - 1); since = frames = most = 0;
    if (mean / ratio ** 2 > 45) { on = false; opts.slow?.(); return; }
    // At thirty frames a second it may be the browser that saves power, so then it stays fairly sharp.
    const least = mean < 36 ? 1.5 : 1;
    if (mean > 24 && ratio > least) { ratio = Math.max(least, Math.round(ratio * Math.sqrt(18 / mean) * 4) / 4); fit(); draw(); }
  }
  function tick(t: number) {
    raf = 0;
    const took = last ? t - last : 0; last = t;
    const busy = pose(Math.min(0.05, took ? took / 1000 : 1 / 60));
    draw(); each?.();
    if (took) judge(took);
    if (on && busy) raf = requestAnimationFrame(tick);
  }
  pose(0);

  return {
    /** Turns it, and goes up to a part of it: `x`, `y` in the frame come to the middle. Nothing given, nothing special. */
    view(v: Partial<typeof rest> = {}) { Object.assign(wantEye, rest, v); wake(); },
    /** What an atom is to become. */
    fill(i: number, to: State) { const a = atoms[i]; a.wantFill = to.fill ?? a.wantFill; a.wantLit = to.lit ?? a.wantLit; a.wantGrow = to.grow ?? a.wantGrow; a.wantOpen = to.open ?? a.wantOpen; if (to.face !== undefined) a.face = to.face; if (to.tint) a.wantTone.set(...to.tint); wake(); },
    /** Sends light from one atom along the bonds to others, by the shortest way, after a pause. */
    light(to: number[], from = 0, pause = 0) {
      if (opts.calm) return;
      const by = new Map([[from, { bond: -1, prev: -1, step: -1 }]]), line = [from];
      for (const i of line) f.bonds.forEach((b, bond) => { const o = b.from === i ? b.to : b.to === i ? b.from : -1; if (o >= 0 && !by.has(o)) { by.set(o, { bond, prev: i, step: by.get(i)!.step + 1 }); line.push(o); } });
      for (let i of to) while (i !== from && by.has(i)) { const w = by.get(i)!, end = i; for (const b of rods) if (b.bond === w.bond) { b.go = clock + pause + w.step * LAP * 0.86; b.back = b.to !== end; } i = w.prev; }
      wake();
    },
    atoms: f.atoms, where, uniforms,
    put(p: typeof place) { place = p; fit(); pose(0); draw(); each?.(); wake(); },
    run(go: boolean) { if (go === on) return; on = go; if (on) { woke = clock; wake(); } else { cancelAnimationFrame(raf); raf = 0; } },
    each(fn: () => void) { each = fn; },
    /** The pointer, -1..1 from the middle; the atom under it, if any. */
    point(x: number, y: number, over = -1) { aim.yaw = x * 0.16; aim.pitch = y * 0.1; atoms.forEach((a, i) => { a.want = i === over ? 1 : 0; }); wake(); },
    /** The atom at a place in the canvas, or -1. */
    over(x: number, y: number) { let best = -1, z = -1e9; atoms.forEach((_, i) => { const s = where(i), a = uniforms.uAtom.value[i]; if (Math.hypot(s.x - x, s.y - y) < s.r && a.z > z) { z = a.z; best = i; } }); return best; },
    /** How far the hero has been scrolled away, 0..1. */
    leave(k: number) { if (k === gone) return; gone = k; wake(); },
    dispose() { on = false; cancelAnimationFrame(raf); meshes.forEach((m) => { m.geometry.dispose(); m.material.dispose(); }); texture.dispose(); renderer.dispose(); renderer.forceContextLoss(); },
  };
}
export type Molecule = ReturnType<typeof molecule>;
