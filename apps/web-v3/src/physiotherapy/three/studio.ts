/**
 * One renderer for every model on the page. It draws off-screen and hands each picture to the canvas that asked
 * for it, so the page holds a single WebGL context, and a model that is still or out of sight costs nothing.
 */
import * as THREE from "three";

const phone = matchMedia("(max-width: 47.99rem)").matches;
export const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const views = new Set<View>();
let shared: { gl: THREE.WebGLRenderer; room: THREE.Texture; bench: THREE.Texture; clinic: THREE.Texture } | undefined;
/** Softboxes in a dark room, which is what the wet highlights on muscle and the edges of steel reflect. */
function room(gl: THREE.WebGLRenderer, bright = false) {
  const s = new THREE.Scene(); s.background = bright ? new THREE.Color(0.42, 0.45, 0.44) : new THREE.Color(0.075, 0.095, 0.092);
  const box = (x: number, y: number, z: number, w: number, h: number, c: [number, number, number], k: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(...c).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  // Over the instruments hangs one long softbox with dark flags beside it: steel is only as good as what it mirrors.
  if (bright) { s.background = new THREE.Color(0.2, 0.215, 0.21); box(-3.2, 6, -6, 3.4, 4, [1, 0.99, 0.96], 4.2); box(2.2, 6.4, -5, 1.3, 5, [1, 1, 1], 3); box(5, 5, -4, 1.6, 6, [0.1, 0.12, 0.12], 1); box(-7, 3, 1, 3, 6, [1, 0.96, 0.9], 2.6); box(6.5, 2.5, 3, 3, 5, [0.92, 0.97, 1], 2); box(0, 7, 3, 9, 2.4, [0.16, 0.18, 0.18], 1); }
  else { box(-4.5, 4.5, 5, 4.2, 4.2, [1, 0.93, 0.84], 9); box(6, 3, -3.5, 3, 5, [0.86, 0.94, 1], 11); box(-6, 1.5, -4.5, 1.6, 6, [0.86, 0.95, 1], 6); box(4.5, -0.5, 6.5, 2.4, 2.4, [1, 0.92, 0.84], 1.6); box(0, 8, 0, 5, 5, [1, 1, 1], 2.4); box(0, -6, 0, 9, 9, [0.75, 0.86, 0.82], 0.35); }
  const p = new THREE.PMREMGenerator(gl), t = p.fromScene(s, 0.02).texture; p.dispose(); return t;
}
/** A treatment room by day: panels in the ceiling, tall windows on one side and a door-dark end. White enamel shows all of it. */
function clinic(gl: THREE.WebGLRenderer) {
  const s = new THREE.Scene(), add = (w: number, h: number, d: number, x: number, y: number, z: number, c: string, k: number, side: THREE.Side = THREE.DoubleSide) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side })); m.position.set(x, y, z); s.add(m); };
  add(14, 7, 16, 0, 2.5, 0, "#8fa8a2", 0.34, THREE.BackSide); add(14, 0.1, 16, 0, -0.95, 0, "#24443f", 0.35);
  for (const x of [-3.6, 0, 3.6]) for (const z of [-4.5, 0, 4.5]) add(1.1, 0.1, 3.2, x, 5.9, z, "#fffaf0", 6.5);
  for (const z of [-4.6, -1.4, 1.8, 5]) add(0.1, 3.8, 2.3, -6.9, 2.6, z, "#f4f8ff", 5.2); add(0.1, 5, 3, 6.9, 1.6, 2.4, "#10201e", 0.4); add(5, 3, 0.1, 2.5, 2.8, 7.9, "#fff1dd", 2.4); add(3, 5, 0.1, -3.6, 1.6, 7.9, "#0e1b19", 0.4); add(0.1, 1.6, 6, 6.9, 3.4, -3.5, "#e6f1ff", 4);
  const p = new THREE.PMREMGenerator(gl), t = p.fromScene(s, 0.008).texture; p.dispose(); return t;
}
/** The renderer, or nothing where the browser has no WebGL. */
export function studio() {
  if (shared) return shared;
  const gl = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
  gl.setClearColor(0, 0); gl.toneMapping = THREE.AgXToneMapping; gl.toneMappingExposure = 1.5;
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap; gl.setPixelRatio(1); gl.autoClear = true;
  const make = () => ({ gl, room: room(gl), bench: room(gl, true), clinic: clinic(gl) }); shared = make();
  // If the browser takes the context away, each canvas keeps its last picture. When it returns, the lights are made again.
  gl.domElement.addEventListener("webglcontextrestored", () => {
    const old = shared!; shared = make();
    for (const v of views) { v.scene.environment = v.scene.environment === old.bench ? shared.bench : v.scene.environment === old.clinic ? shared.clinic : shared.room; v.draw(); }
  });
  return shared;
}

export function lights(size: number, at: THREE.Vector3, o: { key?: number; rim?: number; shadow?: number; anatomy?: "standing" | "detail" } = {}) {
  const g = new THREE.Group(), key = new THREE.DirectionalLight("#ffe9cf", o.key ?? 3.3), rim = new THREE.DirectionalLight("#d6ebff", o.rim ?? 2.3), low = new THREE.DirectionalLight("#ffe6cf", 0.35);
  if (o.anatomy) key.position.set(-1.1, o.anatomy === "standing" ? 1.7 : 0.82, 0.61).multiplyScalar(size * 1.65).add(at);
  else key.position.set(-0.62, 0.95, 0.8).multiplyScalar(size * 2).add(at);
  rim.position.set(0.9, 0.7, -0.9).multiplyScalar(size * 2).add(at); low.position.set(0.8, -0.1, 1).multiplyScalar(size * 2).add(at);
  for (const l of [key, rim, low]) { l.target.position.copy(at); g.add(l, l.target); }
  key.castShadow = true; const c = key.shadow.camera, r = size * 0.72; c.left = c.bottom = -r; c.right = c.top = r; c.near = size * 0.2; c.far = size * 5;
  key.shadow.mapSize.setScalar(phone ? 1024 : 2048); key.shadow.radius = o.shadow ?? 3.5; key.shadow.normalBias = size * (o.anatomy ? 0.0009 : 0.0016); key.shadow.bias = o.anatomy ? -0.00019 : -0.0004;
  return g;
}

/** Raking light across fibres, with a softer edge for the figure on the floor. */
export function anatomyLights(size: number, at: THREE.Vector3, standing = false) {
  return lights(size, at, { anatomy: standing ? "standing" : "detail", key: 3.95, rim: 1.85, shadow: standing ? 9 : 5 });
}

export class View {
  readonly scene = new THREE.Scene(); readonly camera: THREE.PerspectiveCamera; readonly canvas: HTMLCanvasElement;
  private out: CanvasRenderingContext2D; private frame = 0; private seen = false; private dirty = true;
  /** Draws the picture in place of the plain way, for a model with a finish of its own. */
  paint?: (w: number, h: number) => void;
  /** Runs before each picture; return true to keep moving. */
  tick?: (dt: number) => boolean | void; private last = 0;
  /** `most` is the finest the canvas gets, in pixels to a CSS pixel; soft pictures need less. */
  constructor(canvas: HTMLCanvasElement, fov: number, private most = 2) {
    this.canvas = canvas; this.out = canvas.getContext("2d")!; this.camera = new THREE.PerspectiveCamera(fov, 1, 0.02, 200);
    this.scene.environment = studio().room; this.scene.environmentIntensity = 0.62;
    new ResizeObserver(() => this.fit()).observe(canvas); new IntersectionObserver(([e]) => { this.seen = e!.isIntersecting; if (this.seen && this.dirty) this.draw(); }, { rootMargin: "60px" }).observe(canvas);
    views.add(this); this.fit();
  }
  get visible() { return this.seen; }
  private fit() {
    const k = Math.min(devicePixelRatio || 1, phone ? Math.min(1.75, this.most) : this.most), w = Math.round(this.canvas.clientWidth * k), h = Math.round(this.canvas.clientHeight * k);
    if (!w || !h || (w === this.canvas.width && h === this.canvas.height)) return;
    this.canvas.width = w; this.canvas.height = h; this.camera.aspect = w / h; this.widen(); this.render();
  }
  /** On a canvas narrower than this shape the view draws back, so nothing is cut off at the sides. */
  widen(shape = this.shape) { this.shape = shape; this.camera.zoom = shape ? Math.min(1, this.camera.aspect / shape) : 1; this.camera.updateProjectionMatrix(); }
  private shape = 0;
  /** Asks for a new picture; many requests in one frame make one. */
  draw() { this.dirty = true; if (!this.frame && this.seen) this.frame = requestAnimationFrame(this.step); }
  private step = (now: number) => {
    this.frame = 0; const dt = Math.min(0.05, this.last ? (now - this.last) / 1000 : 0.016), more = this.tick?.(dt);
    this.render(); this.last = more ? now : 0; if (more) this.draw();
  };
  render() {
    const { width: w, height: h } = this.canvas; if (!w || !h) return;
    const { gl } = studio(), d = gl.domElement; if (gl.getContext().isContextLost()) return;
    if (d.width < w || d.height < h) gl.setSize(Math.max(d.width, w), Math.max(d.height, h), false);
    gl.setViewport(0, 0, w, h); gl.setScissor(0, 0, w, h); gl.setScissorTest(true); if (this.paint) this.paint(w, h); else gl.render(this.scene, this.camera);
    this.out.clearRect(0, 0, w, h); this.out.drawImage(d, 0, d.height - h, w, h, 0, 0, w, h); this.dirty = false;
  }
  /** Builds the materials off the main thread, so the first picture does not hold up a scroll. */
  warm() { return studio().gl.compileAsync(this.scene, this.camera); }
  /** Takes one step and draws at once, seen or not. */
  settle() { this.tick?.(0.016); this.render(); this.dirty = true; }
  /** Reads one pixel of a special pass: the structure under a point of the canvas (0 to 1 each way), or -1. */
  probe(x: number, y: number, swap: (on: boolean) => void) {
    const { gl } = studio(), { width: w, height: h } = this.canvas, t = (this.eye ??= new THREE.WebGLRenderTarget(1, 1)), px = new Uint8Array(4), shadows = gl.shadowMap.enabled, env = this.scene.environment;
    this.camera.setViewOffset(w, h, Math.floor(x * w), Math.floor(y * h), 1, 1); swap(true); gl.shadowMap.enabled = false; this.scene.environment = null; gl.setScissorTest(false);
    gl.setRenderTarget(t); gl.clear(); gl.render(this.scene, this.camera); gl.readRenderTargetPixels(t, 0, 0, 1, 1, px); gl.setRenderTarget(null);
    this.camera.clearViewOffset(); swap(false); gl.shadowMap.enabled = shadows; this.scene.environment = env;
    return px[2]! > 200 ? px[0]! + px[1]! * 256 : -1;
  }
  private eye?: THREE.WebGLRenderTarget;
}

/** Turning a model by hand: drag sideways or use the arrow keys. A touch that moves up or down still scrolls the page. */
export function turnable(view: View, model: THREE.Object3D, base: number, o: { tilt?: number; label: string }) {
  const c = view.canvas, step = Math.PI / 18; let to = base, tip = 0, down = false, x = 0, y = 0, moved = 0, speed = 0, pace = 0, rest = 0, gone = 0;
  model.rotation.order = "XYZ"; c.tabIndex = 0; c.setAttribute("role", "img"); c.setAttribute("aria-label", `${o.label}. Turn it with the arrow keys.`); c.style.touchAction = "pan-y"; c.style.cursor = "grab";
  c.addEventListener("pointerdown", (e) => { down = true; moved = 0; x = e.clientX; y = e.clientY; c.setPointerCapture(e.pointerId); c.style.cursor = "grabbing"; });
  c.addEventListener("pointermove", (e) => {
    if (!down) return; const dx = e.clientX - x, dy = e.clientY - y; moved += Math.abs(dx) + Math.abs(dy); x = e.clientX; y = e.clientY;
    to += (dx / c.clientWidth) * Math.PI * 1.3; if (e.pointerType === "mouse") tip = Math.max(-(o.tilt ?? 0.35), Math.min(o.tilt ?? 0.35, tip + (dy / c.clientHeight) * 1.2)); view.draw();
  });
  const up = () => { if (down) rest = 1.2; down = false; c.style.cursor = "grab"; }; c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
  c.addEventListener("keydown", (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); rest = 2.5; to += d * step; view.draw(); } });
  return {
    get dragging() { return down && moved > 4; }, get moved() { return moved; },
    /** Turns the model on its own, in radians a second; 0 stops it. A hand on it, or `wait`, holds it for a while. */
    spin(v: number) { speed = calm ? 0 : v; view.draw(); }, wait(s: number) { rest = s; },
    get waiting() { return !speed || rest > 0 || down; }, /** How far the last step turned it on its own. */ get gone() { return gone; },
    /** Sets where the model starts and lets it swing to its rest. */
    enter(from: number) { model.rotation.y = calm ? base : base + from; model.rotation.x = 0; to = base; tip = 0; pace = rest = 0; view.draw(); },
    step(dt: number) {
      if (rest > 0 && !down) rest -= dt;
      pace += ((rest > 0 || down ? 0 : speed) - pace) * (1 - Math.exp(-dt * 4)); gone = down ? 0 : pace * dt; to += gone;
      const k = calm ? 1 : 1 - Math.exp(-dt * 7), dy = to - model.rotation.y, dx = tip - model.rotation.x; model.rotation.y += dy * k; model.rotation.x += dx * k; if (!speed && pace < 0.002 && Math.abs(dy) + Math.abs(dx) < 0.0008) { pace = 0; model.rotation.y = to; model.rotation.x = tip; return false; } return true;
    },
  };
}
