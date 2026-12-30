/**
 * The room: the school's desks and chairs, one chair for every programme it
 * teaches. How they stand is in plans.ts; who sits on them and what lies on the
 * table is brought in from students.ts and tableware.ts.
 *
 * Light is added up, not faked. While anything moves, a frame is lit from a few
 * fixed directions. Once it stops, more directions are added over the next
 * second or so, until the shadows are as soft as daylight makes them. After
 * that nothing runs until something changes.
 *
 * The canvas is clear except for what stands in the room and its shadows, so the wall and
 * the floor are the page itself.
 */
import {
  AddEquation, BoxGeometry, BufferAttribute, BufferGeometry, Color, CustomBlending, CylinderGeometry, DirectionalLight, Float32BufferAttribute, HalfFloatType,
  HemisphereLight, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, NoBlending, OneFactor, OrthographicCamera, PCFShadowMap, PerspectiveCamera, PlaneGeometry,
  Quaternion, Scene, ShaderMaterial, ShadowMaterial, Vector2, Vector3, WebGLRenderer, WebGLRenderTarget, type Camera, type Material, type Object3D,
} from "three";
import { mergeGeometries, toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import { DESK, type Plan, type Pose } from "./plans";

/* ── Furniture ─────────────────────────────────────────────────────── */
const UP = new Vector3(0, 1, 0);
type P3 = [number, number, number];

/** A round rail between two points. */
function rail(a: P3, b: P3, ra: number, rb: number) {
  const A = new Vector3(...a), B = new Vector3(...b), along = B.clone().sub(A);
  const g = new CylinderGeometry(rb, ra, along.length(), 12, 1).toNonIndexed();
  g.applyQuaternion(new Quaternion().setFromUnitVectors(UP, along.clone().normalize()));
  return g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
}

/** A board with rounded corners and eased edges, lying flat. Its long edges carry enough points to be bent. */
function board(w: number, d: number, thick: number, corner: number, edge: number) {
  const x = w / 2 - edge - corner, z = d / 2 - edge - corner, up = thick / 2 - edge, turn = (i: number) => (i * Math.PI) / 24;
  // Half the outline, from left to right: a corner, the long edge, a corner. Each point knows its way out.
  const half: [x: number, z: number, ox: number, oz: number][] = [];
  const point = (cx: number, ox: number, oz: number) => half.push([cx + ox * corner, z + oz * corner, ox, oz]);
  for (let i = 0; i <= 12; i++) point(-x, -Math.cos(turn(i)), Math.sin(turn(i)));
  for (let i = 1; i < 16; i++) point(-x + (x * i) / 8, 0, 1);
  for (let i = 0; i <= 12; i++) point(x, Math.sin(turn(i)), Math.cos(turn(i)));
  const line = [...half, ...half.map(([a, b, ox, oz]): (typeof half)[0] => [a, -b, ox, -oz]).reverse()], all = line.length;
  // The same outline at eight heights: drawn in at the bottom, full in the middle, drawn in again at the top.
  const rings = [0, 1, 2, 3, 3, 2, 1, 0].map((k, i) => [(i < 4 ? -1 : 1) * (up + edge * Math.cos(turn(4 * k))), edge * Math.sin(turn(4 * k))]);
  const at = (r: number, i: number): P3 => { const [a, b, ox, oz] = line[i % all], [y, out] = rings[r]; return [a + ox * out, y, b + oz * out]; };
  const p: number[] = [], quad = (a: P3, b: P3, c: P3, e: P3) => p.push(...a, ...b, ...c, ...a, ...c, ...e);
  for (let r = 0; r < 7; r++) for (let i = 0; i < all; i++) quad(at(r, i), at(r, i + 1), at(r + 1, i + 1), at(r + 1, i));
  // The two faces, in strips from edge to edge, so they bend with it.
  for (let i = 0; i < half.length - 1; i++) { const j = all - 1 - i; quad(at(7, i), at(7, i + 1), at(7, j - 1), at(7, j)); quad(at(0, j), at(0, j - 1), at(0, i + 1), at(0, i)); }
  const g = new BufferGeometry().setAttribute("position", new Float32BufferAttribute(p, 3));
  g.computeVertexNormals();
  return g;
}

const each = (g: BufferGeometry, move: (v: Vector3) => void) => {
  const p = g.getAttribute("position") as BufferAttribute, v = new Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); move(v); p.setXYZ(i, v.x, v.y, v.z); }
  return g;
};
const join = (parts: BufferGeometry[]) => {
  parts.forEach((g) => { for (const name of Object.keys(g.attributes)) if (name !== "position" && name !== "normal") g.deleteAttribute(name); });
  return toCreasedNormals(mergeGeometries(parts)!, 0.6);
};

/** A plain wooden chair, as at home in a class as at a board table. It faces -z. */
function chairShape() {
  const seat = each(board(0.44, 0.43, 0.034, 0.07, 0.01), (v) => {
    // Dished a little, and narrower at the back.
    const fx = v.x / 0.22, fz = v.z / 0.215;
    v.x *= 1 - 0.05 * fz;
    if (v.y > 0) v.y -= 0.011 * Math.max(0, 1 - fx * fx) * Math.max(0, 1 - fz * fz);
    v.y += 0.452;
  });
  const R = 0.46;
  const back = each(board(0.45, 0.25, 0.018, 0.075, 0.007).rotateX(Math.PI / 2), (v) => {
    const a = v.x / R, lift = v.y;
    v.x = Math.sin(a) * (R + v.z);
    v.z = Math.cos(a) * (R + v.z) - R + 0.262 + lift * 0.16;
    v.y = lift + 0.715;
  });
  const legs = [-1, 1].flatMap((s) => [
    rail([s * 0.205, 0, -0.2], [s * 0.178, 0.445, -0.168], 0.0105, 0.0165),
    rail([s * 0.205, 0, 0.245], [s * 0.172, 0.45, 0.176], 0.0105, 0.0165),
    rail([s * 0.172, 0.45, 0.176], [s * 0.165, 0.79, 0.236], 0.0165, 0.012),
    rail([s * 0.178, 0.418, -0.168], [s * 0.172, 0.418, 0.18], 0.011, 0.011),
  ]);
  return join([seat, back, ...legs, rail([-0.178, 0.418, -0.168], [0.178, 0.418, -0.168], 0.011, 0.011), rail([-0.172, 0.418, 0.178], [0.172, 0.418, 0.178], 0.011, 0.011)].map((g) => (g.index ? g.toNonIndexed() : g)));
}

function frameShape() {
  const { w, d, h } = DESK, x = w / 2 - 0.07, z = d / 2 - 0.055, t = 0.026;
  const bar = (sx: number, sy: number, sz: number, px: number, py: number, pz: number) => new BoxGeometry(sx, sy, sz).toNonIndexed().translate(px, py, pz);
  const top = h - 0.034 - t / 2;
  return join([
    ...[-1, 1].flatMap((a) => [-1, 1].map((b) => bar(t, top, t, a * x, top / 2, b * z))),
    ...[-1, 1].map((a) => bar(t, t, 2 * z, a * x, top, 0)),
    ...[-1, 1].map((b) => bar(2 * x, t, t, 0, top, b * z)),
  ]);
}

/* ── Light ─────────────────────────────────────────────────────────── */
/** Evenly scattered numbers whose first few are already well apart. */
const scatter = (i: number, base: number) => { let f = 1, r = 0; for (let n = i + 1; n > 0; n = Math.floor(n / base)) { f /= base; r += f * (n % base); } return r; };

export type Look = {
  sun: { from: P3; colour: string; strength: number; size: number };
  /** Light from the whole sky, brighter towards `window`. */
  sky: { colour: string; strength: number; window: P3; more: number };
  bounce: { colour: string; strength: number };
  shade: { colour: string; sun: number; sky: number };
  rule: { colour: string; strength: number };
  wood: [dark: string, light: string];
  chair: string; frame: string; chosen: string;
  exposure: number;
  /** A trace of noise that keeps soft shade from banding. */
  grain: number;
};

export const daylight: Look = {
  sun: { from: [-6.2, 6.4, 4.4], colour: "#fff0d8", strength: 3.6, size: 0.05 },
  sky: { colour: "#e9f0f7", strength: 3.4, window: [-0.8, 0.5, 0.3], more: 1.5 },
  bounce: { colour: "#efe6d6", strength: 0.75 },
  shade: { colour: "#231f1e", sun: 0.26, sky: 0.6 },
  rule: { colour: "#0b1a2a", strength: 0.09 },
  wood: ["#43260f", "#875530"],
  chair: "#14273d", frame: "#1b1f24", chosen: "#005a9f",
  exposure: 1, grain: 1,
};

const FRESH = /* glsl */ `
  float hash(vec2 q){ q = fract(q*vec2(123.34,456.21)); q += dot(q,q+45.32); return fract(q.x*q.y); }
  float noise(vec2 q){ vec2 i=floor(q), f=fract(q); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
  float fbm(vec2 q){ return .5*noise(q)+.25*noise(q*2.03+7.)+.125*noise(q*4.1+3.)+.0625*noise(q*8.3+1.); }
  float rule(float v, float w){ float px = fwidth(v); return 1.-smoothstep(w-.5, w+.5, abs(fract(v-.5)-.5)/px); }`;

/** How to look at the room. `front` keeps the wall square, as a building photographer's lens would. */
export type View =
  | { kind: "front"; scale: number; x: number; y: number; eye: number; far: number }
  | { kind: "look"; from: P3; at: P3; fov: number; shiftX?: number; shiftY?: number };

const SKY = 3, REST = 56;

export class Room {
  readonly camera = new PerspectiveCamera(30, 1, 0.1, 60);
  /** Called on every frame that is drawn; says whether anything is still moving. */
  step?: (dt: number) => boolean;
  /** Called once a frame is on the canvas. */
  drawn?: () => void;
  private readonly gl: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly lamp: DirectionalLight;
  private readonly chairs: InstancedMesh; private readonly tops: InstancedMesh; private readonly frames: InstancedMesh;
  private readonly pass: WebGLRenderTarget; private readonly live: WebGLRenderTarget; private readonly sum: WebGLRenderTarget;
  private readonly add: ShaderMaterial; private readonly show: ShaderMaterial; private readonly quad: Mesh;
  private readonly flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly wall: Mesh; private readonly floor: Mesh;
  private readonly weight = { value: 0 };
  private readonly tints: number[];
  private readonly from = new Color(); private readonly to = new Color(); private readonly mixed = new Color();
  private view: View = { kind: "front", scale: 100, x: 0, y: 0, eye: 2.4, far: 10 };
  private w = 0; private h = 0; private dpr = 1;
  private frame = 0; private last = 0; private blocks = 0; private dirty = true; private seen = true; private gone = false;
  private able = false; private shown = false; private later = 0; private late = 0;
  private slow = 0;
  /** What is left of the soft picture as a movement begins, and of how many passes it was made. */
  private soft = { k: 0, n: 1 };
  /** Whether the soft picture is still in its buffer. */
  private kept = false;
  /** Set for a room that moves every few seconds: it keeps its buffers while it is in view. */
  lively = false;
  private readonly watchers: (() => void)[] = [];
  private readonly things: { dispose(): void }[] = [];
  /** What the light falls on: its middle and how far it reaches. */
  private reach = { x: 0, z: 2.4, r: 6 };

  constructor(readonly canvas: HTMLCanvasElement, count: { seats: number; desks: number }, readonly look: Look = daylight) {
    this.gl = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
    const { gl, scene } = this;
    gl.autoClear = false;
    gl.setClearColor(0x000000, 0);
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = PCFShadowMap;
    const target = (samples = 0) => new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples, depthBuffer: samples > 0 });
    this.pass = target(4); this.live = target(); this.sum = target();

    this.lamp = new DirectionalLight(0xffffff, 1);
    this.lamp.castShadow = true;
    this.lamp.shadow.mapSize.set(2048, 2048);
    this.lamp.shadow.bias = -0.0004; this.lamp.shadow.normalBias = 0.012;
    scene.add(this.lamp, this.lamp.target);
    // Every pass gets its share of the light that comes back off the floor and walls.
    scene.add(new HemisphereLight(new Color(look.sky.colour), new Color(look.bounce.colour), look.bounce.strength / (1 + SKY)));

    const chair = chairShape(), top = board(DESK.w, DESK.d, 0.034, 0.008, 0.005).translate(0, DESK.h - 0.017, 0), frame = frameShape();
    const lacquer = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
    const metal = new MeshStandardMaterial({ color: new Color(look.frame), roughness: 0.55, metalness: 0.3 });
    const wood = this.wood();
    const many = (g: BufferGeometry, m: Material, n: number) => { const mesh = new InstancedMesh(g, m, n); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; scene.add(mesh); return mesh; };
    this.chairs = many(chair, lacquer, count.seats);
    this.tops = many(top, wood, count.desks);
    this.frames = many(frame, metal, count.desks);
    this.tints = Array(count.seats).fill(0);
    this.from.set(look.chair); this.to.set(look.chosen);
    this.tints.forEach((_, i) => this.chairs.setColorAt(i, this.from));

    const ground = this.catcher(true), behind = this.catcher(false);
    const floor = new Mesh(new PlaneGeometry(80, 40), ground); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
    const wall = new Mesh(new PlaneGeometry(80, 20), behind); wall.position.y = 10; wall.receiveShadow = true;
    scene.add(floor, wall);
    this.wall = wall; this.floor = floor;

    const cover = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";
    this.add = new ShaderMaterial({ vertexShader: cover, fragmentShader: "uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = texture2D(t, vUv); }", uniforms: { t: { value: this.pass.texture } }, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneFactor, depthTest: false, depthWrite: false, transparent: true });
    this.show = new ShaderMaterial({
      vertexShader: cover, blending: NoBlending, depthTest: false, depthWrite: false,
      uniforms: { live: { value: this.live.texture }, sum: { value: this.sum.texture }, n: { value: 0 }, k: { value: 0 }, exposure: { value: look.exposure }, noise: { value: look.grain / 255 } },
      fragmentShader: /* glsl */ `
        uniform sampler2D live, sum; uniform float n, k, exposure, noise; varying vec2 vUv;
        float grain(vec2 q){ return fract(sin(dot(q, vec2(12.9898, 78.233)))*43758.5453) - .5; }
        void main(){
          vec4 c = texture2D(live, vUv);
          if (k > 0.) c = mix(c, texture2D(sum, vUv)/n, k);
          c.a /= ${(1 + SKY).toFixed(1)};
          vec3 rgb = max(vec3(0.), c.rgb/max(c.a, 1e-4)*exposure);
          rgb = rgb*(1.+rgb/7.)/(1.+rgb*.55);
          rgb = mix(rgb*12.92, 1.055*pow(max(rgb, vec3(1e-5)), vec3(1./2.4))-.055, step(.0031308, rgb));
          // The faintest shade fades out altogether, so the picture has no edge.
          c.a *= c.a/(c.a + .03)*1.03;
          c.a = clamp(c.a + grain(gl_FragCoord.xy)*noise*step(.002, c.a), 0., 1.);
          gl_FragColor = vec4(clamp(rgb + grain(gl_FragCoord.yx)*noise, 0., 1.)*c.a, c.a);
        }`,
    });
    this.quad = new Mesh(new PlaneGeometry(2, 2), this.add);
    this.quad.frustumCulled = false;
    this.things.push(chair, top, frame, lacquer, metal, wood, ground, behind, floor.geometry, wall.geometry, this.add, this.show, this.quad.geometry, this.pass, this.live, this.sum, this.lamp, this.chairs, this.tops, this.frames);

    const lost = (e: Event) => { e.preventDefault(); this.lose(); };
    canvas.addEventListener("webglcontextlost", lost);
    // A room out of sight keeps its picture while the window is being resized, and takes its new size once that is over.
    const ro = new ResizeObserver(() => { clearTimeout(this.later); if (this.seen) this.fit(); else this.later = window.setTimeout(() => this.fit(), 250); }); ro.observe(canvas);
    const io = new IntersectionObserver((es) => { this.seen = es.at(-1)!.isIntersecting; if (this.seen) { this.fit(); this.ask(); } else if (this.lively) { this.rest(); if (this.blocks < REST) this.dirty = true; } }, { rootMargin: "80px 0px" }); io.observe(canvas);
    this.watchers.push(() => clearTimeout(this.later), () => ro.disconnect(), () => io.disconnect(), () => canvas.removeEventListener("webglcontextlost", lost));
  }

  /** Walnut. The grain runs the length of each desk, and no two desks are cut alike. */
  private wood() {
    const m = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.42 }), [dark, light] = this.look.wood.map((c) => new Color(c));
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { dark: { value: dark }, light: { value: light } });
      s.vertexShader = s.vertexShader.replace("void main() {", "varying vec3 vAt; varying float vOne;\nvoid main() { vAt = position; vOne = float(gl_InstanceID);");
      s.fragmentShader = s.fragmentShader.replace("void main() {", `uniform vec3 dark, light; varying vec3 vAt; varying float vOne;${FRESH}\nvoid main() {`)
        .replace("#include <color_fragment>", /* glsl */ `#include <color_fragment>
          vec2 g = vec2(vAt.x*.7 + vOne*5.17, vAt.z*5. + vOne*3.31);
          float bend = fbm(g), wide = fbm(g*vec2(.6,.35) + 11.);
          float ring = .5+.5*sin((vAt.z*9. + bend*5. + vOne*2.)*6.2832);
          float fine = noise(vec2(vAt.x*3. + vOne, vAt.z*160.)), pore = noise(vec2(vAt.x*22. + vOne, vAt.z*620.));
          float near = 1.-smoothstep(.3, 1.4, fwidth(vAt.z)*160.);
          diffuseColor.rgb = mix(dark, light, clamp(.12 + .62*wide + .16*(ring*ring-.3) + near*(.2*(fine-.5) - .16*step(.8, pore)), 0., 1.));`);
    };
    return m;
  }

  /** The floor and the wall: clear, but for the shade that falls on them. */
  private catcher(floor: boolean) {
    const { shade, rule } = this.look;
    const m = new ShadowMaterial({ color: new Color(shade.colour), transparent: true });
    m.depthWrite = false;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { weight: this.weight, ink: { value: new Color(rule.colour) } });
      s.vertexShader = s.vertexShader.replace("void main() {", "varying vec3 vAt;\nvoid main() { vAt = (modelMatrix*vec4(position,1.)).xyz;");
      s.fragmentShader = s.fragmentShader.replace("void main() {", `uniform float weight; uniform vec3 ink; varying vec3 vAt;${FRESH}\nvoid main() {`)
        .replace("gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );", /* glsl */ `
          float a = weight*(1.-getShadowMask())*${(1 + SKY).toFixed(1)};
          float line = ${floor && rule.strength ? `rule(vAt.x, .5)*${rule.strength.toFixed(3)}*(1.-smoothstep(5., 16., vAt.z))` : "0."};
          float all = a + line;
          gl_FragColor = vec4(mix(color, ink, line/max(all, 1e-5)), all);`);
    };
    return m;
  }

  private readonly m = new Matrix4(); private readonly q = new Quaternion(); private readonly p = new Vector3(); private readonly one = new Vector3(1, 1, 1);
  private put(mesh: InstancedMesh, i: number, { x, z, r }: Pose, y = 0) { mesh.setMatrixAt(i, this.m.compose(this.p.set(x, y, z), this.q.setFromAxisAngle(UP, r), this.one)); mesh.instanceMatrix.needsUpdate = true; }

  /** Stands the furniture where a plan says. */
  arrange(plan: Plan) {
    plan.desks.forEach((d, i) => { this.put(this.tops, i, d); this.put(this.frames, i, d); });
    plan.seats.forEach((s, i) => this.put(this.chairs, i, s));
    this.dirty = true;
  }
  /** 0 is a chair like the others, 1 the one that is chosen. */
  tint(i: number, k: number) {
    if (this.tints[i] === k) return;
    this.tints[i] = k;
    this.chairs.setColorAt(i, this.mixed.copy(this.from).lerp(this.to, k)); this.chairs.instanceColor!.needsUpdate = true;
    this.dirty = true;
  }
  /** Brings something else in: people, what lies on the table. Whoever brings it also takes it away. */
  bring(...what: Object3D[]) { this.scene.add(...what); this.dirty = true; }
  /** Where the light should fall: the middle of the furniture, and how far it spreads. */
  lightOn(x: number, z: number, r: number) { this.reach = { x, z, r }; this.dirty = true; }

  /** Seen square on, the room has a wall behind it; seen from anywhere else, only a floor. */
  see(view: View) {
    this.view = view;
    this.wall.visible = view.kind === "front"; this.floor.position.z = this.wall.visible ? 19.9 : 0;
    this.aim(); this.dirty = true;
  }
  private aim() {
    const { view: v, camera: c, w, h } = this;
    if (!w || !h) return;
    if (v.kind === "front") {
      const n = 0.4, k = n / (v.far * v.scale);
      c.position.set(0, v.eye, v.far); c.quaternion.identity();
      c.projectionMatrix.makePerspective(-v.x * k, (w - v.x) * k, v.y * k, -(h - v.y) * k, n, 50, c.coordinateSystem);
    } else {
      c.position.set(...v.from); c.lookAt(...v.at);
      c.fov = v.fov; c.aspect = w / h; c.near = 0.4; c.far = 60; c.updateProjectionMatrix();
      c.projectionMatrix.elements[8] -= v.shiftX ?? 0; c.projectionMatrix.elements[9] -= v.shiftY ?? 0;
    }
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    c.updateMatrixWorld();
  }
  /** Where a point in the room is on the canvas, in CSS pixels. */
  project(x: number, y: number, z: number): [number, number] {
    this.p.set(x, y, z).project(this.camera);
    return [((this.p.x + 1) / 2) * this.w, ((1 - this.p.y) / 2) * this.h];
  }

  fit() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (this.gone || w < 16 || h < 16 || (w === this.w && h === this.h)) return;
    // Sharp enough for the screen, within what a laptop's graphics can fill several times a frame.
    this.dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.8e6 / (w * h)));
    this.w = w; this.h = h;
    this.gl.setPixelRatio(this.dpr); this.gl.setSize(w, h, false);
    const W = Math.floor(w * this.dpr), H = Math.floor(h * this.dpr);
    for (const t of [this.pass, this.live, this.sum]) t.setSize(W, H);
    this.kept = false;
    this.canvas.dispatchEvent(new CustomEvent("room-size"));
    this.aim(); this.dirty = true;
    // A canvas is emptied when its size changes. Fill it again before anyone sees that.
    if (this.shown) { this.soft.k = 0; this.draft(); this.present(); this.ask(); }
  }

  /** Lights the room from one direction and adds the result to `into`. */
  private lit(sun: boolean, i: number, soft: number, into: WebGLRenderTarget, first: boolean) {
    const { gl, lamp, look, reach } = this, d = this.p, live = into === this.live;
    if (sun) {
      const [x, y, z] = look.sun.from;
      d.set(x, y, z).normalize();
      if (i >= 0) { const a = scatter(i, 2) * Math.PI * 2, r = Math.sqrt(scatter(i, 3)) * look.sun.size; d.x += Math.cos(a) * r; d.y += Math.sin(a) * r * 0.6; d.z += Math.sin(a) * r; d.normalize(); }
      lamp.color.set(look.sun.colour); lamp.intensity = look.sun.strength;
      this.weight.value = look.shade.sun;
    } else {
      // The few used while things move come from high up, where their shadows are short.
      const y = live ? 0.56 + 0.4 * scatter(i, 2) : 0.16 + 0.84 * scatter(i, 2), a = scatter(i, 3) * Math.PI * 2, r = Math.sqrt(1 - y * y);
      d.set(Math.cos(a) * r, y, Math.sin(a) * r);
      const [x, wy, z] = look.sky.window, toward = Math.max(0, (d.x * x + d.y * wy + d.z * z) / Math.hypot(x, wy, z));
      lamp.color.set(look.sky.colour); lamp.intensity = (look.sky.strength * (1 + look.sky.more * toward * toward)) / SKY;
      this.weight.value = (look.shade.sky * y * (live ? 1.1 : 1.7)) / SKY;
    }
    const far = reach.r + 4;
    lamp.target.position.set(reach.x, 0.4, reach.z); lamp.position.copy(d).multiplyScalar(far).add(lamp.target.position);
    const s = lamp.shadow.camera;
    if (s.right !== reach.r) { s.left = s.bottom = -reach.r; s.right = s.top = reach.r; s.near = 0.5; s.far = far * 2; s.updateProjectionMatrix(); }
    lamp.shadow.radius = soft;
    // The softer the edge, the further a surface has to be kept from shading itself.
    lamp.shadow.normalBias = soft > 10 ? 0.045 : soft > 3 ? 0.024 : 0.012;
    gl.setRenderTarget(this.pass); gl.clear(); gl.render(this.scene, this.camera);
    this.quad.material = this.add;
    gl.setRenderTarget(into); if (first) gl.clear();
    gl.render(this.quad, this.flat);
  }

  /** A picture lit from only a few directions: quick, and good enough while things move. */
  private draft() {
    this.dirty = false; this.blocks = 0;
    this.lit(true, -1, 5, this.live, true);
    for (let i = 0; i < SKY; i++) this.lit(false, i, 16, this.live, false);
  }

  private present() {
    const u = this.show.uniforms, t = this.blocks / REST, fading = this.soft.k > 0 && !this.blocks;
    u.n.value = fading ? this.soft.n : Math.max(1, this.blocks); u.k.value = fading ? this.soft.k : this.blocks < 4 ? 0 : t * t * (3 - 2 * t);
    this.quad.material = this.show;
    this.gl.setRenderTarget(null); this.gl.clear(); this.gl.render(this.quad, this.flat);
    this.shown = true;
    this.drawn?.();
  }

  private readonly jitter = new Vector2();
  private tick = (now: number) => {
    this.frame = 0;
    if (this.gone || !this.seen || !this.w) { this.last = 0; return; }
    const gap = this.last ? now - this.last : 16, dt = Math.min(0.25, gap / 1000); this.last = now;
    // Ten frames in a row at under ten a second: this machine is better off with the still.
    this.late = gap > 100 ? this.late + 1 : 0;
    if (this.late > 9) return this.lose();
    const moving = this.step?.(dt) ?? false;
    if (moving || this.dirty) {
      if (this.blocks > 3 && this.kept) { const t = this.blocks / REST; this.soft = { k: t * t * (3 - 2 * t), n: this.blocks }; }
      else this.soft.k = Math.max(0, this.soft.k - dt / 0.24);
      this.draft();
    }
    else if (this.blocks >= REST) {
      // Back on screen with nothing changed: what was drawn is still there.
      this.last = 0; return;
    } else {
      // At rest. A machine that is slow to draw gets fewer passes a frame, not fewer passes.
      this.slow += ((gap > 24 ? 1 : 0) - this.slow) * 0.2;
      const e = this.camera.projectionMatrix.elements, [x, y] = [e[8], e[9]];
      for (let n = this.slow > 0.5 ? 1 : 2; n-- && this.blocks < REST; this.blocks++) {
        const b = this.blocks;
        this.jitter.set(scatter(b, 2) - 0.5, scatter(b, 3) - 0.5).multiplyScalar(2);
        e[8] = x + this.jitter.x / (this.w * this.dpr); e[9] = y + this.jitter.y / (this.h * this.dpr);
        this.lit(true, b, 1.2, this.sum, b === 0); this.kept = true;
        for (let i = 0; i < SKY; i++) this.lit(false, b * SKY + i, 2.5, this.sum, false);
      }
      e[8] = x; e[9] = y;
    }
    this.present();
    if (moving || this.blocks < REST) return this.ask();
    this.last = 0;
    if (!this.lively) this.rest();
  };
  /** Settled, or out of sight. The buffers come back by themselves when something moves again. */
  private rest() { this.soft.k = 0; this.kept = false; for (const t of [this.pass, this.live, this.sum]) t.dispose(); }
  /** Prepares the room without holding up the page. Resolves when it can be drawn. */
  async ready() {
    this.fit();
    // A program is made for the buffer it draws into. Prepared for another one it would be made again at the first frame, and the page would stand still for over a second.
    const { gl, quad } = this, make = (into: WebGLRenderTarget | null, scene: Object3D, camera: Camera) => { gl.setRenderTarget(into); return gl.compileAsync(scene, camera); };
    const waits = [make(this.pass, this.scene, this.camera)];
    quad.material = this.add; waits.push(make(this.live, quad, this.flat));
    quad.material = this.show; waits.push(make(null, quad, this.flat));
    await Promise.all(waits);
    // The shadows' programs are only made when something is drawn. So each thing is drawn once by itself, unseen, and the page gets a turn in between.
    const things: Object3D[] = [];
    this.scene.traverseVisible((o) => { if (o instanceof Mesh) things.push(o); });
    for (const one of things) {
      if (this.gone) return;
      things.forEach((o) => { o.visible = o === one; });
      gl.setRenderTarget(this.pass); gl.render(this.scene, this.camera); gl.setRenderTarget(null);
      things.forEach((o) => { o.visible = true; });
      await new Promise((next) => setTimeout(next));
    }
    this.able = true;
  }
  /** Something may have changed: draw, and keep drawing until it settles. */
  ask() { if (this.able && !this.frame && this.seen && !this.gone) this.frame = requestAnimationFrame(this.tick); }
  touch() { this.dirty = true; this.ask(); }

  /** Gives the room up. The page puts the still in its place. */
  private lose() { this.dispose(); this.canvas.dispatchEvent(new CustomEvent("room-lost")); }

  dispose() {
    if (this.gone) return;
    this.gone = true; cancelAnimationFrame(this.frame);
    this.watchers.forEach((f) => f()); this.things.forEach((t) => t.dispose()); this.gl.dispose();
  }
}
