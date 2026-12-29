/**
 * One sheet of card that refolds into a form for each design subject.
 * Loaded only when the programmes come near the screen; draws only while
 * something moves. The line drawing underneath (Wire.astro) stays as the
 * fallback when WebGL is missing or the visitor is saving data.
 */
import {
  AmbientLight, CanvasTexture, Color, DirectionalLight, DoubleSide, BufferAttribute, BufferGeometry, Mesh, MeshStandardMaterial,
  PCFShadowMap, PerspectiveCamera, PlaneGeometry, Scene, ShadowMaterial, SRGBColorSpace, Vector3, WebGLRenderer,
} from "three";
import { flat, form, formIds, pose, type FormId } from "./forms";
import { reach } from "./headphones";
import { headphones } from "./headphones-gl";

/** Points across the sheet. 180 puts one on every crease of the leaflet. */
const NU = 180, NV = 96;
export const stock: Record<FormId, string> = { fashion: "#fdda24", communication: "#0063a8", interior: "#cda673", product: "#dc3a66", animation: "#0b1a24" };

/** What is printed on the sheet: each subject's own working marks. */
function print(id: FormId) {
  // Finer along the sheet than down it on large screens: most forms wrap that way, so only part of the length faces you.
  const S = 1024, c = document.createElement("canvas"), fine = matchMedia("(min-width: 64rem)").matches ? 2 : 1;
  c.width = S * fine; c.height = S;
  const g = c.getContext("2d")!;
  g.scale(fine, 1);
  g.fillStyle = stock[id]; g.fillRect(0, 0, S, S);
  const line = (x0: number, y0: number, x1: number, y1: number) => { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
  if (id === "fashion") {
    g.strokeStyle = "#0b1a24"; g.lineWidth = 2.5;
    g.setLineDash([12, 9]);
    for (let i = 0; i < 12; i++) line((i / 12) * S, S * 0.4, (i / 12) * S, S);
    g.lineWidth = 4; line(0, S * 0.36, S, S * 0.36); line(0, S * 0.965, S, S * 0.965);
    g.setLineDash([]); g.lineWidth = 2; line(0, S * 0.02, S, S * 0.02);
  } else if (id === "communication") {
    g.strokeStyle = "rgb(255 255 255 / .28)"; g.lineWidth = 1.5;
    for (let i = 1; i < 24; i++) line(0, (i / 24) * S, S, (i / 24) * S);
    g.fillStyle = "#fdda24"; g.fillRect(S * 0.667, 0, S / 6, S * 0.5);
    g.fillStyle = "#fff"; g.font = `900 ${S * 0.66}px "Fraunces Variable", Georgia, serif`; g.textBaseline = "alphabetic";
    g.save(); g.translate(S * 0.03, S * 0.74); g.scale(0.92, 1); g.fillText("Aa", 0, 0); g.restore();
    g.fillRect(S * 0.7, S * 0.8, S * 0.26, 10); g.fillRect(S * 0.7, S * 0.84, S * 0.26, 10); g.fillRect(S * 0.7, S * 0.88, S * 0.16, 10);
  } else if (id === "interior") {
    g.strokeStyle = "rgb(70 38 12 / .26)"; g.lineWidth = 2;
    for (let i = 0; i < 46; i++) {
      g.beginPath();
      for (let y = 0; y <= S; y += 16) g.lineTo((i / 46) * S + Math.sin(y * 0.006 + i * 0.35) * 9 + Math.sin(y * 0.017 + i) * 3, y);
      g.stroke();
    }
  } else if (id === "product") {
    // Covered on top, padded underneath, and stitched along both edges.
    g.fillStyle = "#15232d"; g.fillRect(0, 0, S, S * 0.27); g.fillRect(0, S * 0.73, S, S * 0.27);
    g.strokeStyle = "rgb(255 255 255 / .85)"; g.lineWidth = 5; g.setLineDash([9, 6]);
    line(0, S * 0.34, S, S * 0.34); line(0, S * 0.66, S, S * 0.66);
  } else {
    const n = 12, w = S / n;
    for (let i = 0; i < n; i++) {
      g.fillStyle = "#f5f5f2"; g.fillRect(i * w + 3, S * 0.15, w - 6, S * 0.7);
      for (let k = 0; k < 3; k++) { g.fillRect(i * w + w * (0.12 + k * 0.32), S * 0.045, w * 0.13, S * 0.055); g.fillRect(i * w + w * (0.12 + k * 0.32), S * 0.9, w * 0.13, S * 0.055); }
      // A ball bouncing, one frame at a time: squashed as it lands.
      const t = (i / n) * 3, b = Math.abs(Math.sin(t * Math.PI)), squash = 1 - 0.4 * (1 - b) ** 4;
      g.fillStyle = "#ef426f"; g.beginPath(); g.ellipse(i * w + w / 2, S * (0.76 - 0.46 * b), w * 0.15 / squash, S * 0.075 * squash, 0, 0, 7); g.fill();
    }
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export function foldingSheet(host: HTMLElement, first: FormId) {
  const canvas = host.querySelector("canvas")!;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene(), camera = new PerspectiveCamera(27, 1, 0.1, 30);
  camera.position.set(0, 0.55, 6.1); camera.lookAt(0, -0.06, 0);
  scene.add(new AmbientLight(new Color("#ffffff"), 2.3));
  const sun = new DirectionalLight(new Color("#fffaf0"), 2.9);
  sun.position.set(-2.6, 4.4, 3.6); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 7; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 1, far: 12 });
  scene.add(sun);
  const fill = new DirectionalLight(new Color("#ffffff"), 0.6); fill.position.set(4, 1, 2); scene.add(fill);
  const floor = new Mesh(new PlaneGeometry(14, 14), new ShadowMaterial({ opacity: 0.2, color: new Color("#002c4a") }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  /* The sheet: one grid of points, and where each point goes in every form. */
  const count = (NU + 1) * (NV + 1);
  const places = (f: (u: number, v: number) => number[]) => {
    const a = new Float32Array(count * 3);
    for (let j = 0, k = 0; j <= NV; j++) for (let i = 0; i <= NU; i++, k += 3) a.set(f(i / NU, j / NV), k);
    return a;
  };
  const targets = {} as Record<FormId, Float32Array>;
  const target = (id: FormId) => (targets[id] ??= places((u, v) => form(id, u, v)));
  const sheet = places(flat), uv = new Float32Array(count * 2), index: number[] = [];
  for (let j = 0, k = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { uv[k++] = i / NU; uv[k++] = 1 - j / NV; }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + NU + 1; index.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new BufferGeometry();
  const pos = new BufferAttribute(new Float32Array(target(first)), 3);
  geo.setAttribute("position", pos); geo.setAttribute("uv", new BufferAttribute(uv, 2)); geo.setIndex(index); geo.computeVertexNormals();
  const prints = {} as Record<FormId, CanvasTexture>;
  const paper = new MeshStandardMaterial({ map: (prints[first] = print(first)), side: DoubleSide, roughness: 0.82, metalness: 0 });
  const mesh = new Mesh(geo, paper);
  mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false;
  scene.add(mesh);

  let now: FormId = first, from = new Float32Array(target(first)), t = 1, last = 0, frame = 0, seen = false, dirty = true;
  const turn = { y: pose[first][0], ty: pose[first][0], px: 0 };

  /* Product design is the one form with more to it than the sheet, which is the band of its headphones. The rest is made ready
     while nothing else is going on. `stage` is how far it has come: 0 is not there, 1 is put together, 2 is taken apart. */
  let phones: ReturnType<typeof headphones> | undefined, stage = 0;
  const makePhones = () => {
    if (phones) return;
    scene.add((phones = headphones(renderer)).all);
    phones.set(stage);
    renderer.compileAsync(scene, camera).catch(() => {});
  };

  /* Every form is framed to fill the host, whatever its proportions: how far to zoom in, how far to slide the picture, and
     where the ground is. The canvas may be larger than the host, to the right and below, so that shadows are not cut off. */
  type Frame = [zoom: number, x: number, y: number, ground: number];
  const SWAY = { fashion: 0.45, communication: 0.45, interior: 0.45, product: 0.3, animation: 0.45 }, TOP = 0.03, BOTTOM = 0.075, SIDE = 0.03;
  let frames: Partial<Record<FormId, Frame>> = {}, view: Frame = [1, 0, 0, -1], held: Frame = view;
  const q = new Vector3();
  /** Where a point of the sheet lands on the canvas, -1 to 1 each way, once the sheet is turned by `a`. */
  const land = (x: number, y: number, z: number, a: number) => q.set(x * Math.cos(a) + z * Math.sin(a), y, z * Math.cos(a) - x * Math.sin(a)).project(camera);
  const framed = (id: FormId): Frame => {
    if (frames[id]) return frames[id];
    camera.zoom = 1; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    let l = Infinity, r = -Infinity, b = Infinity, t = -Infinity, low = 0;
    // Room for the form as the mouse turns it from side to side.
    const points = id === "product" ? [...reach] : [];
    for (let j = 0; j <= 16; j++) for (let i = 0; i <= 48; i++) points.push(form(id, i / 48, j / 16));
    for (const by of [-SWAY[id], 0, SWAY[id]]) for (const at of points) {
      land(...at, pose[id][0] + by);
      low = Math.min(low, at[1]);
      l = Math.min(l, q.x); r = Math.max(r, q.x); b = Math.min(b, q.y); t = Math.max(t, q.y);
    }
    const w = host.clientWidth / canvas.clientWidth, h = host.clientHeight / canvas.clientHeight;
    const zoom = Math.min((h * (2 - 2 * TOP - 2 * BOTTOM)) / (t - b), (w * (2 - 4 * SIDE)) / (r - l));
    return (frames[id] = [zoom, w - 1 - (zoom * (l + r)) / 2, 1 - h + h * (BOTTOM - TOP) - (zoom * (t + b)) / 2, low - 0.03]);
  };
  const aim = () => {
    camera.zoom = view[0]; camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8] -= view[1]; camera.projectionMatrix.elements[9] -= view[2];
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    floor.position.y = view[3];
  };
  const fit = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h, false); camera.aspect = w / h; frames = {}; held = view = framed(now); aim(); dirty = true; ask(); };
  const ask = () => { if (!frame && seen) frame = requestAnimationFrame(tick); };
  function tick(time: number) {
    frame = 0;
    const dt = Math.min(0.05, (time - last) / 1000 || 0.016); last = time;
    const goal = turn.ty + turn.px * SWAY[now], due = now === "product" && t > 0.58 ? 2 : 0;
    if (Math.abs(goal - turn.y) > 0.0008) { turn.y += (goal - turn.y) * (1 - Math.exp(-dt * 5)); dirty = true; }
    if (t < 1) {
      t = Math.min(1, t + dt / 1.15);
      const b = target(now), p = pos.array as Float32Array;
      for (let k = 0, n = 0; n < count; n++, k += 3) {
        // The fold travels down the sheet; halfway, every form is nearly the plain sheet again.
        const d = (n / count) * 0.28, s = Math.min(1, Math.max(0, (t * 1.28 - d))), e = s * s * (3 - 2 * s), f = Math.sin(Math.PI * e) * 0.72;
        for (let c = k; c < k + 3; c++) { const m = from[c] + (b[c] - from[c]) * e; p[c] = m + (sheet[c] - m) * f; }
      }
      if (t > 0.42 && paper.map !== prints[now]) { paper.map = prints[now] ??= print(now); paper.needsUpdate = true; }
      pos.needsUpdate = true; geo.computeVertexNormals(); dirty = true;
      const to = framed(now), e = t * t * (3 - 2 * t);
      view = to.map((n, i) => held[i] + (n - held[i]) * e) as Frame;
      aim();
      // Half open, the sheet is larger than either form: step back just enough to keep its corners in the picture.
      let reach = 0, low = view[3];
      for (let j = 0; j <= NV; j += 8) for (let i = 0; i <= NU; i += 10) {
        const k = (j * (NU + 1) + i) * 3;
        land(p[k], p[k + 1], p[k + 2], turn.y);
        reach = Math.max(reach, Math.abs(q.x), Math.abs(q.y)); low = Math.min(low, p[k + 1]);
      }
      const back = Math.min(1, 0.96 / reach);
      view = [view[0] * back, view[1] * back, view[2] * back, low];
      aim();
    }
    if (stage !== due) {
      if (due) makePhones();
      stage = still ? due : due ? Math.min(due, stage + dt * (stage < 1 ? 2.2 : 0.95)) : Math.max(0, stage - dt * 5);
      phones!.set(stage); dirty = true;
    }
    if (dirty) { mesh.rotation.y = turn.y; if (phones) phones.all.rotation.y = turn.y; renderer.render(scene, camera); dirty = false; }
    if (t < 1 || stage !== due || Math.abs(goal - turn.y) > 0.0008) ask(); else last = 0;
  }
  const show = (id: FormId) => {
    if (id === now) return;
    prints[id] ??= print(id);
    from = new Float32Array(pos.array as Float32Array); held = view; now = id; t = still ? 0.999 : 0; turn.ty = pose[id][0];
    if (still) turn.y = turn.ty;
    ask();
  };
  if (!still) host.closest("section")?.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; turn.px = (e.clientX / innerWidth - 0.5) * 2; ask(); }, { passive: true });
  const ro = new ResizeObserver(fit); ro.observe(host);
  const io = new IntersectionObserver((es) => { const e = es.at(-1)!; seen = e.isIntersecting; if (seen) { dirty = true; ask(); } }); io.observe(host);
  canvas.addEventListener("webglcontextlost", () => { delete host.dataset.gl; });
  addEventListener("pagehide", (e) => {
    if (e.persisted) return;
    ro.disconnect(); io.disconnect(); cancelAnimationFrame(frame);
    phones?.dispose(); geo.dispose(); paper.dispose(); formIds.forEach((i) => prints[i]?.dispose()); renderer.dispose();
  });
  fit();
  (window.requestIdleCallback ?? ((f: () => void) => setTimeout(f, 600)))(makePhones);
  return show;
}
