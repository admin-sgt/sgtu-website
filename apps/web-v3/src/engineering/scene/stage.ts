/**
 * The machine: one canvas that stays put while the hero and five department
 * chapters scroll behind it. Each chapter's own background colour passes
 * underneath, and the scroll position decides which assembly is in view.
 *
 *   0 hero · 1 taken apart · 2 motor · 3 control unit · 4 computer · 5 display · 6 bridge
 */
import * as THREE from "three";
import { buildKart, type Exploding } from "./kart";
import { buildBridge, buildFloor, studio } from "./world";
import { callouts } from "./callouts";
import { drawScreens } from "./screens";

type View = { pos: [number, number, number]; at: [number, number, number]; fov: number; shift: [number, number] };
const B = { motor: [0, 6, 0], ecu: [0, 6, 3.4], brain: [0, 6, -3.4], cockpit: [0, 6, -6.8] } as const;

const WIDE: View[] = [
  { pos: [2.75, 0.86, 2.5], at: [0.06, 0.3, 0], fov: 27, shift: [0.075, 0.13] },
  { pos: [2.9, 2.15, 3.5], at: [0.04, 0.5, 0.04], fov: 32, shift: [0.17, 0.02] },
  { pos: [2.2, 6.12, 0], at: [0, 6, 0], fov: 26, shift: [0.205, 0.045] },
  { pos: [1.36, 6.0, 3.4], at: [0, 6, 3.4], fov: 26, shift: [0.245, -0.01] },
  { pos: [1.42, 6.0, -3.4], at: [0, 6, -3.4], fov: 26, shift: [0.245, -0.01] },
  { pos: [2.15, 6.0, -6.8], at: [0, 6, -6.8], fov: 26, shift: [0.27, -0.055] },
  { pos: [11, 1.6, 27], at: [0, 1.6, 0], fov: 33, shift: [0.1, 0.225] },
];
const TALL: View[] = [
  { pos: [4.6, 1.5, 4.3], at: [0.06, 0.32, 0], fov: 31, shift: [0, 0.0] },
  { pos: [5.4, 3.7, 6.1], at: [0.04, 0.5, 0], fov: 34, shift: [0, -0.17] },
  { pos: [3.7, 6.1, 0], at: [0, 6, 0], fov: 28, shift: [0, -0.2] },
  { pos: [2.6, 6.0, 3.4], at: [0, 6, 3.4], fov: 26, shift: [0, -0.2] },
  { pos: [2.8, 6.0, -3.4], at: [0, 6, -3.4], fov: 26, shift: [0, -0.2] },
  { pos: [3.6, 6.0, -6.8], at: [0, 6, -6.8], fov: 28, shift: [0, -0.2] },
  { pos: [18, 4.6, 34], at: [0, 1.4, 0], fov: 36, shift: [0, -0.14] },
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ss = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function startStage(section: HTMLElement, canvas: HTMLCanvasElement) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = matchMedia("(pointer: coarse)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.localClippingEnabled = true;
  let dpr = Math.min(devicePixelRatio, coarse ? 1.5 : 1.75);

  const scene = new THREE.Scene();
  scene.environment = studio(renderer); scene.environmentIntensity = 0.95;
  const cam = new THREE.PerspectiveCamera(28, 1, 0.05, 120);
  const key = new THREE.DirectionalLight(0xffffff, 2.3); key.castShadow = true;
  key.shadow.mapSize.setScalar(coarse ? 1024 : 2048); key.shadow.radius = 5; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.008;
  const rim = new THREE.DirectionalLight(0x7f9cff, 1.6);
  scene.add(key, key.target, rim, rim.target);
  const shadowBox = (s: number) => { const c = key.shadow.camera; if (c.right === s) return; c.left = c.bottom = -s; c.right = c.top = s; c.near = 0.5; c.far = 60; c.updateProjectionMatrix(); };

  const kart = buildKart(), bridge = buildBridge(), floor = buildFloor();
  scene.add(kart.root, bridge.group, floor.grid, floor.shadow);

  // Every bench part has a name tag, drawn in HTML over the canvas.
  const layerEl = section.querySelector<HTMLElement>(".tags")!;
  const calls = callouts(kart, bridge.group).map((c) => {
    const el = document.createElement("span"); el.className = `call c-${c.state}${c.key ? " is-key" : ""}`; el.innerHTML = "<i></i><u></u><b></b>"; el.lastElementChild!.textContent = c.text; layerEl.append(el);
    return { ...c, el, line: el.children[1] as HTMLElement, box: el.children[2] as HTMLElement, w: 0 };
  });
  const RIM = [0x9fb0ff, 0x9fb0ff, 0xffe6d6, 0x8fe6c2, 0xffb0ba, 0xffffff, 0xffffff].map((c) => new THREE.Color(c));

  // Drawing → solid: material shows ahead of the plane, line work behind it.
  const solid = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0), drawn = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
  for (const m of Object.values(kart.mats)) { m.clippingPlanes = [solid]; m.clipShadows = true; }
  kart.lineMat.clippingPlanes = [drawn];
  const drawings: THREE.Object3D[] = []; kart.root.traverse((o) => { if (o.userData.drawing) drawings.push(o); });
  const gate = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([[-0.72, 0], [-0.72, 1.0], [0.72, 1.0], [0.72, 0]].map(([z, y]) => new THREE.Vector3(0, y, z))), new THREE.LineBasicMaterial({ color: 0xffc62e, transparent: true }));
  scene.add(gate);

  const chapters = Array.from(section.querySelectorAll<HTMLElement>("[data-state]"));
  const tags = Array.from(section.querySelectorAll<HTMLElement>("[data-part]"));
  let W = 1, H = 1, top = 0, tall = false; // top: where the stage sticks, under the masthead and subheader
  const resize = () => {
    W = canvas.clientWidth || 1; H = canvas.clientHeight || 1; tall = W / H < 0.9;
    top = parseFloat(getComputedStyle(canvas.closest(".stage")!).top) || 0;
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
  };
  new ResizeObserver(resize).observe(canvas); resize();

  /** Where the page is: `p` runs 0–6 across chapters, `q` is progress within each. */
  const read = () => {
    let p = 0; const q: number[] = [], lift: number[] = [];
    chapters.forEach((c, i) => {
      const r = c.getBoundingClientRect(), y = r.top - top;
      if (i) p += ss(0.98, 0.22, y / H);
      lift[i] = i > 1 ? clamp(y / H, -1.3, 0) : 0; // phones: the part leaves with its chapter
      q[i] = clamp((H * 0.55 - y) / Math.max(1, r.height - H * 0.45));
    });
    return { p, q, lift };
  };

  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  if (!coarse && !still) addEventListener("pointermove", (e) => { ptr.tx = (e.clientX / innerWidth) * 2 - 1; ptr.ty = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });

  const api = { sweep: still ? 1 : 0, ready: false, onSweep: (_: number) => {} };
  let touched = false;
  const setSweep = (v: number) => { touched = true; api.sweep = clamp(v); };

  const vA = new THREE.Vector3(), vB = new THREE.Vector3(), v = new THREE.Vector3(), base = new THREE.Vector3();
  const qA = new THREE.Quaternion(), qB = new THREE.Quaternion(), eu = new THREE.Euler();
  const spread = (ls: Exploding[], t: number, stagger = 0) => ls.forEach((l, i) => l.group.position.copy(l.home).addScaledVector(l.out, stagger ? ss(i * stagger, 1, t) : t));

  let cur = read(), sp = cur.p, sq = [...cur.q], time = 0, travel = 0, last = performance.now(), intro = 0, frames = 0, slow = 0, tex = 0;
  const homeQ = new Map(Object.entries(kart.parts).map(([k, a]) => [k, a.group.quaternion.clone()]));

  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!still) time += dt;
    cur = read();
    const k = still ? 1 : 1 - Math.exp(-dt * 7);
    sp = still ? Math.round(cur.p) : sp + (cur.p - sp) * k; sq = sq.map((x, i) => x + (cur.q[i] - x) * k);
    ptr.x += (ptr.tx - ptr.x) * (1 - Math.exp(-dt * 4)); ptr.y += (ptr.ty - ptr.y) * (1 - Math.exp(-dt * 4));
    const w = (i: number) => clamp(1 - Math.abs(sp - i)); // how much of chapter i is showing
    const e = (x: number) => ss(0, 1, x);

    /* Opening: the drawing becomes the machine */
    if (!touched && !still) { intro += dt; api.sweep = ss(0.7, 3.1, intro); if (intro < 3.4) api.onSweep(api.sweep); }
    const away = ss(0, 0.45, sp), s = mix(mix(1.25, -1.1, api.sweep), -1.1, away);
    const done = s < -1.05;
    solid.constant = done ? 1e4 : -s; drawn.constant = done ? -1e4 : s;
    drawings.forEach((d) => (d.visible = !done));
    gate.visible = !done && s < 1.2; gate.position.x = s;

    /* Which parts are where */
    const ex = sp <= 1 ? e(sp) : sp <= 5 ? 1 : 1 - e(clamp(sp - 5));
    const drive = w(6);
    const bench: Record<string, number> = { motor: e(w(2)), ecu: e(w(3)), brain: e(w(4)), cockpit: e(w(5)) };
    for (const [name, a] of Object.entries(kart.parts)) {
      v.copy(a.home).addScaledVector(a.out, ex);
      const b = bench[name] ?? 0;
      a.group.quaternion.copy(homeQ.get(name)!);
      if (b > 0) {
        const [bx, by, bz] = B[name as keyof typeof B];
        v.lerp(vB.set(bx, by, bz), b);
        const bob = still ? 0 : Math.sin(time * 0.6) * 0.03;
        if (name === "motor") eu.set(0.74 + ptr.y * 0.1, -0.7 + bob + ptr.x * 0.2, 0.1, "XYZ");
        if (name === "brain") eu.set(0, Math.PI / 2 + 0.6 + bob + ptr.x * 0.25, 0, "XYZ");
        if (name === "ecu") eu.set(0.0, Math.PI / 2 + 0.55 + bob + ptr.x * 0.25, 0.0, "XYZ");
        if (name === "cockpit") eu.set(0, Math.PI / 2 - 0.5 + bob + ptr.x * 0.2, 0, "XYZ");
        qB.setFromEuler(eu);
        if (name === "ecu" || name === "brain") qB.premultiply(qA.setFromEuler(new THREE.Euler(0, 0, -0.62 - ptr.y * 0.1)));
        if (name === "cockpit") qB.premultiply(qA.setFromEuler(new THREE.Euler(0, 0, -0.6 - ptr.y * 0.1)));
        a.group.quaternion.slerp(qB, b);
      }
      a.group.position.copy(v);
      if (name === "brain") a.group.scale.setScalar(mix(0.62, 1, b));
    }
    const mq = still ? 1 : e(clamp(sq[2] * 1.7));
    spread(kart.motor.layers, bench.motor * mix(0.25, 1, mq) + (1 - bench.motor) * 0);
    // Centre the exploded stack on the bench.
    kart.motor.group.translateZ(-kart.motor.centre * bench.motor * mix(0.25, 1, mq));
    kart.motor.rotor.forEach((r) => (r.rotation.z = time * (1.2 + drive * 10)));
    const eq = still ? 1 : e(clamp(sq[3] * 1.7));
    spread(kart.ecu.layers, bench.ecu * mix(0.2, 1, eq));
    const pu = kart.ecu.pulses; pu.visible = bench.ecu > 0.5;
    if (pu.visible) {
      const pos = pu.geometry.getAttribute("position") as THREE.BufferAttribute;
      kart.ecu.paths.forEach((pth, i) => { const u = (time * 0.55 + i * 0.37) % 1, l1 = pth[0].distanceTo(pth[1]), l2 = pth[1].distanceTo(pth[2]), d = u * (l1 + l2); if (d < l1) v.lerpVectors(pth[0], pth[1], d / l1); else v.lerpVectors(pth[1], pth[2], (d - l1) / l2); pos.setXYZ(i, v.x, v.y + 0.001, v.z); });
      pos.needsUpdate = true;
    }
    const gq = still ? 1 : e(clamp(sq[4] * 1.7));
    spread(kart.brain.layers, bench.brain * mix(0.2, 1, gq));
    kart.brain.fans.forEach((f, i) => (f.rotation.y = (i ? 1 : -1) * time * 2.4));
    const cq = still ? 1 : e(clamp(sq[5] * 1.7)), apart = bench.cockpit * cq;
    spread(kart.cockpit.layers, apart); spread(kart.cockpit.hard, apart);
    kart.cockpit.layers.forEach((l, i) => l.group.scale.setScalar(1 + apart * [0.5, 0.42, 0.34][i]));
    if (now - tex > 45) { tex = now; drawScreens(kart.cockpit.canvases, time, apart); kart.cockpit.screens.forEach((t, i) => { if (i === 0 || apart > 0.02) t.needsUpdate = true; }); }
    kart.cockpit.layers.forEach((l, i) => (l.group.visible = done && (i === 0 || apart > 0.02)));
    kart.sensor.head.rotation.y = -time * 4;

    /* Motion: rolling wheels, street, bridge */
    travel += dt * (still ? 0 : 3.2) * drive;
    kart.wheels.forEach((wh) => { wh.spin.rotation.z = -travel / 0.135; if (wh.front) wh.steer.rotation.y = (still ? 0 : ptr.x * -0.28 * w(0)) + Math.sin(time * 0.8) * 0.05 * drive; });
    const bq = still ? 1 : clamp(sq[6] * 1.35 + (sp > 5.6 ? 0.12 : 0));
    bridge.group.visible = sp > 5.35; if (bridge.group.visible) bridge.set(ss(0, 1, bq) * ss(5.35, 6, sp));
    kart.root.position.x = sp > 5.35 ? mix(-9, 9, still ? 0.5 : sq[6]) * ss(5.35, 6, sp) : 0;
    kart.root.rotation.y = still ? 0 : (ptr.x * 0.16 + Math.sin(time * 0.25) * 0.04) * clamp(w(0) + w(1));
    floor.set(ss(0.45, 1, w(0) + w(1)));

    /* Camera */
    const V = tall ? TALL : WIDE, i = clamp(Math.floor(sp), 0, 5), f = e(sp - i), a = V[i], b = V[i + 1];
    vA.set(...a.pos).lerp(vB.set(...b.pos), f); base.set(...a.at).lerp(vB.set(...b.at), f);
    if (sp < 1 && !still) vA.multiplyScalar(1 + (1 - ss(0, 3.4, intro)) * 0.12);
    vA.x += ptr.x * 0.1; vA.y -= ptr.y * 0.06;
    cam.position.copy(vA); cam.fov = mix(a.fov, b.fov, f); cam.aspect = W / H; cam.lookAt(base);
    cam.setViewOffset(W, H, -mix(a.shift[0], b.shift[0], f) * W, -(mix(a.shift[1], b.shift[1], f) + (tall ? mix(cur.lift[i], cur.lift[i + 1], f) : 0)) * H, W, H);
    const big = sp > 5.5, onBenchNow = sp > 1.5 && !big;
    // Departments keep to their half of the screen: nothing passes behind the text.
    canvas.style.setProperty("--cut", tall ? "0" : String(ss(1.3, 1.8, sp)));
    key.target.position.copy(base); key.position.copy(base).add(big ? v.set(-8, 20, 10) : v.set(1.6, 4.2, 1.5)); shadowBox(big ? 16 : onBenchNow ? 0.62 : 1.9);
    rim.target.position.copy(base); rim.position.copy(base).add(v.set(-3, 1.6, -3));
    const onBench = clamp(w(2) + w(3) + w(4) + w(5)); // each bench is edge-lit by its own ground colour
    rim.color.copy(RIM[i]).lerp(RIM[i + 1], f); rim.intensity = mix(1.4, 1.1, onBench); key.intensity = mix(2.3, 3.4, onBench);
    scene.environmentIntensity = mix(0.95, 1.75, onBench);

    section.classList.toggle("is-tall", tall && sp > 0.6);

    /* Labels */
    const show = ss(0.72, 0.98, sp) * (1 - ss(1.04, 1.3, sp));
    for (const t of tags) {
      const g = t.dataset.part === "deck" ? floor.grid : kart.parts[t.dataset.part!].group;
      if (t.dataset.part === "deck") v.set(tall ? 0.6 : 0.35, 0, 1.3); else g.getWorldPosition(v);
      cam.updateMatrixWorld(); v.project(cam);
      t.style.transform = `translate(${((v.x + 1) / 2) * W}px, ${((1 - v.y) / 2) * H}px)`;
      t.style.opacity = String(show); t.style.visibility = show > 0.05 ? "visible" : "hidden";
    }
    const said = calls.filter((c) => {
      const on = c.state === 6 ? bq * 1.6 - 0.6 : [0, 0, mq, eq, gq, cq][c.state], o = ss(0.82, 0.98, w(c.state)) * (tall ? ss(0.05, 0.3, on) : ss(0.55, 0.95, on)) * (tall && !c.key ? 0 : 1);
      c.el.style.opacity = String(o); c.el.style.visibility = o > 0.02 ? "visible" : "hidden"; return o > 0.02;
    }).map((c) => {
      c.w ||= c.box.offsetWidth; v.set(...c.p); c.obj.updateWorldMatrix(true, false); c.obj.localToWorld(v).project(cam);
      const x = ((v.x + 1) / 2) * W, y = ((1 - v.y) / 2) * H, right = c.o[0] >= 0, U = Math.min(H, W * 0.55), min = tall ? 8 : W * (c.state === 6 ? 0.46 : 0.515);
      const l = Math.min(W - 12 - c.w, Math.max(min, x + c.o[0] * U - (right ? 0 : c.w)));
      return { c, x, y, l, t: Math.min(H - 84, Math.max(16, y + c.o[1] * U)), right };
    }).filter((a) => { const off = a.y < 4 || a.y > H; if (off) a.c.el.style.visibility = "hidden"; return !off; }).sort((a, b) => a.t - b.t);
    // Tags that would touch are pushed apart.
    said.forEach((a, i) => { for (const b of said.slice(0, i)) if (a.t - b.t < 30 && a.l < b.l + b.c.w + 8 && b.l < a.l + a.c.w + 8) a.t = b.t + 30; });
    for (const { c, x, y, l, t } of said) {
      const ex = x < l ? l : x > l + c.w ? l + c.w : x, dx = ex - x, dy = t - y;
      c.el.style.transform = `translate(${x}px, ${y}px)`; c.box.style.transform = `translate(${l - x}px, ${dy}px) translateY(-50%)`;
      c.line.style.width = `${Math.hypot(dx, dy)}px`; c.line.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
    }
    renderer.render(scene, cam);
    if (!api.ready) { api.ready = true; section.classList.add("is-live"); }
    // If the device can't keep up, render fewer pixels rather than fewer frames.
    if (++frames > 30 && frames < 240) { if (dt > 0.026) slow++; if (slow > 40 && dpr > 1) { dpr = Math.max(1, dpr - 0.4); slow = 0; resize(); } }
  }

  let raf = 0, seen = false;
  const loop = (n: number) => { raf = requestAnimationFrame(loop); frame(n); };
  const run = () => { const on = seen && !document.hidden; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } else if (!on && raf) { cancelAnimationFrame(raf); raf = 0; } };
  new IntersectionObserver(([x]) => { seen = x.isIntersecting; run(); }).observe(section);
  document.addEventListener("visibilitychange", run);
  canvas.addEventListener("webglcontextlost", (ev) => { ev.preventDefault(); section.classList.remove("is-live"); section.classList.add("no-3d"); });
  return { setSweep, onSweep: (fn: (v: number) => void) => { api.onSweep = fn; if (still) fn(1); } };
}
