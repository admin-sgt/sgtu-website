/**
 * The SMCF hero's 3D film strip (three.js). A strip of film ribbons through
 * space on a rising S-curve, twisting as it goes, and runs slowly through the
 * gate; its frames are the school's own photos, painted with sprocket holes
 * and edge numbers onto one canvas texture. Dust drifts in the light. The
 * pointer tilts the scene; scrolling the hero away pulls the camera back.
 * Loaded on demand by pages/masscomm.astro; it never runs for reduced motion.
 */
import * as THREE from "three";

export type RibbonFrame = { src: string; label: string };

// Texture layout, in canvas pixels: each frame is FRAME_W wide; PERF is each sprocket band.
const FRAME_W = 540;
const FRAME_H = 360;
const PERF = 46;
const STRIP_WIDTH = 2.75; // world units across the film
const SPEED = 0.018; // texture widths per second

export async function createRibbon(canvas: HTMLCanvasElement, frames: RibbonFrame[]) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 12);
  const look = new THREE.Vector3(0.4, 0, 0);

  const strip = await paintStrip(frames);
  const texture = new THREE.CanvasTexture(strip);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  // Rises from below the copy on the left, through the right half, out at the top.
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-11, -5.5, -7),
    new THREE.Vector3(-3, -3.6, -0.5),
    new THREE.Vector3(2.5, -0.9, 1.4),
    new THREE.Vector3(6, 1.7, -0.5),
    new THREE.Vector3(12, 4.8, -6),
  ]);
  // keep the frames' aspect: one texture width covers (strip width / strip height) * texture aspect
  texture.repeat.x = curve.getLength() / (STRIP_WIDTH * (strip.width / strip.height));

  const group = new THREE.Group();
  group.add(new THREE.Mesh(ribbon(curve, STRIP_WIDTH, 420), new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide })));
  const dust = makeDust(420);
  group.add(dust);
  scene.add(group);

  /* ── Input: pointer tilt and scroll pull-back ── */
  const target = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    target.x = (e.clientX / innerWidth - 0.5) * 2;
    target.y = (e.clientY / innerHeight - 0.5) * 2;
  };
  addEventListener("pointermove", onPointer, { passive: true });

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement!;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // narrow screens: step back so the strip still crosses the frame
    camera.position.z = w / h < 1 ? 15 : 11;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement!);
  resize();

  const t0 = performance.now();
  let last = t0;
  let running = false;
  let raf = 0;
  const frame = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const t = (now - t0) / 1000;
    texture.offset.x -= SPEED * dt;
    // ease towards the pointer, plus a slow drift so it never sits still
    group.rotation.y += ((target.x * 0.18 + Math.sin(t * 0.25) * 0.05) - group.rotation.y) * 0.05;
    group.rotation.x += ((target.y * 0.1) - group.rotation.x) * 0.05;
    const rect = canvas.getBoundingClientRect();
    const away = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
    camera.position.y = -away * 1.5;
    camera.lookAt(look.x, look.y - away * 1.5, look.z);
    group.position.z = -away * 4;
    driftDust(dust, dt);
    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  };

  return {
    start() {
      if (running) return;
      running = true;
      last = performance.now(); // no jump after a pause
      raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    destroy() {
      this.stop();
      ro.disconnect();
      removeEventListener("pointermove", onPointer);
      texture.dispose();
      renderer.dispose();
    },
  };
}

/** A flat ribbon along the curve, twisting gently about its own length. u runs along, v across. */
function ribbon(curve: THREE.Curve<THREE.Vector3>, width: number, segments: number) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  const side = new THREE.Vector3();
  const across = new THREE.Vector3();
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t);
    side.crossVectors(tangent, up).normalize();
    across.crossVectors(side, tangent).normalize();
    const twist = Math.sin(t * Math.PI * 2.2) * 0.75;
    across.multiplyScalar(Math.cos(twist)).addScaledVector(side, Math.sin(twist)).multiplyScalar(width / 2);
    positions.push(p.x + across.x, p.y + across.y, p.z + across.z, p.x - across.x, p.y - across.y, p.z - across.z);
    uvs.push(t, 1, t, 0);
    if (i < segments) {
      const a = i * 2;
      index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(index);
  return g;
}

/** Paint the film: base, sprocket holes, edge numbers and each photo as a frame. */
async function paintStrip(frames: RibbonFrame[]) {
  const c = document.createElement("canvas");
  c.width = frames.length * FRAME_W;
  c.height = FRAME_H + PERF * 2;
  const g = c.getContext("2d")!;
  g.fillStyle = "#14100c";
  g.fillRect(0, 0, c.width, c.height);

  // sprocket holes, top and bottom
  g.fillStyle = "#efe8da";
  for (let x = 10; x < c.width; x += 36) {
    roundRect(g, x, PERF / 2 - 11, 18, 22, 4);
    roundRect(g, x, c.height - PERF / 2 - 11, 18, 22, 4);
  }

  try {
    await document.fonts.load('800 34px "Big Shoulders Display"');
  } catch {
    /* falls back to the system face */
  }
  const images = await Promise.all(frames.map((f) => loadImage(f.src)));
  images.forEach((img, i) => {
    const x = i * FRAME_W + 18;
    const y = PERF + 10;
    const w = FRAME_W - 36;
    const h = FRAME_H - 20;
    g.save();
    g.beginPath();
    g.roundRect(x, y, w, h, 14);
    g.clip();
    if (img) {
      // cover-fit
      const s = Math.max(w / img.width, h / img.height);
      g.drawImage(img, x + (w - img.width * s) / 2, y + (h - img.height * s) / 2, img.width * s, img.height * s);
    } else {
      g.fillStyle = "#2a2340";
      g.fillRect(x, y, w, h);
    }
    // a soft shade under the label
    const shade = g.createLinearGradient(0, y + h * 0.55, 0, y + h);
    shade.addColorStop(0, "rgba(12,10,29,0)");
    shade.addColorStop(1, "rgba(12,10,29,0.85)");
    g.fillStyle = shade;
    g.fillRect(x, y, w, h);
    g.restore();

    // scene number chip and label
    g.fillStyle = "#ffb62e";
    g.fillRect(x + 18, y + h - 52, 74, 30);
    g.fillStyle = "#0c0a1d";
    g.font = "700 18px ui-monospace, Menlo, monospace";
    g.fillText(`SC ${String(i + 1).padStart(2, "0")}`, x + 26, y + h - 31);
    g.fillStyle = "#ffffff";
    g.font = '800 34px "Big Shoulders Display", "Arial Narrow", sans-serif';
    g.fillText(frames[i].label.toUpperCase(), x + 104, y + h - 26);

    // edge numbers in the sprocket band, as printed on film stock
    g.fillStyle = "#ff9d2e";
    g.font = "700 15px ui-monospace, Menlo, monospace";
    g.fillText(`SMCF ▸ ${String(i + 1).padStart(2, "0")}A`, i * FRAME_W + 24, c.height - 5);
    g.fillText(`SGTU  ${String(i + 1).padStart(2, "0")}`, i * FRAME_W + FRAME_W / 2, 15);
  });
  return c;
}

function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/** Specks of dust in the light: small, warm, drifting up and wrapping round. */
function makeDust(count: number) {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 22;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ color: "#ffd9a0", size: 0.045, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
  return new THREE.Points(g, m);
}

function driftDust(dust: THREE.Points, dt: number) {
  const a = dust.geometry.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < a.count; i++) {
    let y = a.getY(i) + dt * (0.12 + (i % 7) * 0.02);
    if (y > 6) y = -6;
    a.setY(i, y);
  }
  a.needsUpdate = true;
}
