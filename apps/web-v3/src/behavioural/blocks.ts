/**
 * Nine painted wooden cubes in a tray: the block design test. Each cube has red sides, white
 * sides and sides halved corner to corner; a design is made by choosing which side is up.
 * Rendered only while something moves.
 */
import { CanvasTexture, DirectionalLight, HemisphereLight, Mesh, MeshStandardMaterial, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry, Quaternion, Raycaster, Scene, ShadowMaterial, SRGBColorSpace, Vector2, Vector3, WebGLRenderer } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { designs } from "./blocks-designs";

const RED = "#b3301a", WHITE = "#f2eadb";
function side(kind: "r" | "w" | "h", seed: number) {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = kind === "r" ? RED : WHITE; g.fillRect(0, 0, 256, 256);
  if (kind === "h") { g.fillStyle = RED; g.beginPath(); g.moveTo(0, 0); g.lineTo(256, 0); g.lineTo(0, 256); g.fill(); }
  // Grain showing through the paint, and a little wear at the edges.
  let s = seed; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${r() > 0.5 ? "60,20,8" : "255,240,215"},${0.03 + r() * 0.05})`; g.lineWidth = 0.6 + r() * 1.8; const y = r() * 256; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(80, y + r() * 9 - 4, 170, y + r() * 9 - 4, 256, y + r() * 8 - 4); g.stroke(); }
  g.strokeStyle = "rgba(214,170,115,.5)"; g.lineWidth = 3; for (let i = 0; i < 9; i++) { const e = Math.floor(r() * 4), a = r() * 220, n = 8 + r() * 26; g.beginPath(); if (e < 2) { g.moveTo(a, e * 256); g.lineTo(a + n, e * 256); } else { g.moveTo((e - 2) * 256, a); g.lineTo((e - 2) * 256, a + n); } g.stroke(); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  return t;
}

const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1);
const turn = (axis: Vector3, quarter: number) => new Quaternion().setFromAxisAngle(axis, (quarter * Math.PI) / 2);
/** The cube is made with halves on top and bottom, red on left and right, white on front and back. */
const pose = (k: string) => {
  if (k === "r") return turn(Z, 1);
  if (k === "w") return turn(X, -1);
  return turn(Y, -"abcd".indexOf(k));
};

export function makeBlocks(canvas: HTMLCanvasElement, onTurn: () => void, onLost: (lost: boolean) => void = () => {}) {
  const gl = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  gl.shadowMap.enabled = true; gl.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene(), cam = new PerspectiveCamera(27, 1, 0.1, 60);
  scene.add(new HemisphereLight("#fff3e2", "#b88a66", 1.9));
  const sun = new DirectionalLight("#fff0da", 3.1);
  sun.position.set(-4.5, 7, 1.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 18 }); sun.shadow.normalBias = 0.02;
  scene.add(sun);
  const floor = new Mesh(new PlaneGeometry(30, 30), new ShadowMaterial({ opacity: 0.42, color: "#2a0f05" }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.5; floor.receiveShadow = true; scene.add(floor);

  const box = new RoundedBoxGeometry(1, 1, 1, 4, 0.045);
  const paint = (k: "r" | "w" | "h", n: number) => new MeshStandardMaterial({ map: side(k, n), roughness: 0.48 });
  const red = [paint("r", 11), paint("r", 77)], white = [paint("w", 31), paint("w", 93)], half = [paint("h", 53), paint("h", 21)];
  const cubes = Array.from({ length: 9 }, (_, i) => {
    const m = new Mesh(box, [red[i % 2], red[(i + 1) % 2], half[i % 2], half[(i + 1) % 2], white[i % 2], white[(i + 1) % 2]]);
    m.castShadow = m.receiveShadow = true;
    m.position.set(((i % 3) - 1) * 1.035, 0, (Math.floor(i / 3) - 1) * 1.035);
    scene.add(m);
    return { m, from: new Quaternion(), to: new Quaternion(), t: 1, wait: 0, kind: "a" };
  });

  let last = 0, raf = 0, lean = 0, wantLean = 0;
  const place = () => { cam.position.set(Math.sin(lean) * 1.6 + 0.5, 8.6, 5.4); cam.lookAt(0, -0.25, 0.05); };
  const draw = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    let busy = false;
    for (const c of cubes) {
      if (c.wait > 0) { c.wait -= dt; busy = true; continue; }
      if (c.t >= 1) continue;
      c.t = Math.min(1, c.t + dt / 0.62); busy = true;
      const e = c.t < 0.5 ? 4 * c.t ** 3 : 1 - (-2 * c.t + 2) ** 3 / 2;
      c.m.quaternion.slerpQuaternions(c.from, c.to, e);
      c.m.position.y = Math.sin(Math.PI * c.t) * 1.05;
    }
    if (Math.abs(wantLean - lean) > 0.002) { lean += (wantLean - lean) * 0.08; busy = true; }
    place(); gl.render(scene, cam);
    raf = busy ? requestAnimationFrame(draw) : 0;
  };
  const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(draw); } };
  const set = (i: number, kind: string, wait = 0, instant = false) => {
    const c = cubes[i]; c.kind = kind; c.from.copy(c.m.quaternion); c.to.copy(pose(kind)); c.wait = wait; c.t = instant ? 1 : 0;
    if (instant) { c.m.quaternion.copy(c.to); c.m.position.y = 0; }
  };
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); go(); };
  new ResizeObserver(size).observe(canvas);
  // If the browser takes the drawing away, the printed design comes back until it can be drawn again.
  canvas.addEventListener("webglcontextlost", () => { cancelAnimationFrame(raf); raf = 0; onLost(true); });
  canvas.addEventListener("webglcontextrestored", () => { onLost(false); go(); });

  const ray = new Raycaster(), at = new Vector2();
  const hit = (e: PointerEvent | MouseEvent) => { const r = canvas.getBoundingClientRect(); at.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2); ray.setFromCamera(at, cam); const h = ray.intersectObjects(cubes.map((c) => c.m))[0]; return h ? cubes.findIndex((c) => c.m === h.object) : -1; };
  canvas.addEventListener("click", (e) => { const i = hit(e); if (i >= 0 && cubes[i].t === 1) { set(i, "rwabcd"[("rwabcd".indexOf(cubes[i].kind) + 1) % 6]); onTurn(); go(); } });
  canvas.addEventListener("pointermove", (e) => { canvas.style.cursor = hit(e) >= 0 ? "pointer" : ""; const r = canvas.getBoundingClientRect(); wantLean = ((e.clientX - r.left) / r.width - 0.5) * 0.7; go(); });
  canvas.addEventListener("pointerleave", () => { wantLean = 0; go(); });
  return {
    show(name: string, instant = false) { [...designs[name]].forEach((k, i) => { if (instant || cubes[i].kind !== k) set(i, k, ((i % 3) + Math.floor(i / 3)) * 0.07, instant); }); go(); },
    now: () => cubes.map((c) => c.kind).join(""),
  };
}
