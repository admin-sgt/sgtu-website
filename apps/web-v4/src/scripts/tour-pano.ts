/**
 * 360° viewer for the virtual tour (three.js). Shows a full equirectangular
 * panorama (hfov 360) or, until those are shot, a still photo wrapped on part
 * of a sphere (hfov < 360) with the view clamped to the photo's edges.
 * Drag, arrow keys, the wheel or a pinch to look around and zoom.
 *
 * createPano() returns { show, stop, dispose }. dispose() removes every
 * listener and observer and frees the GPU resources, so a React effect can
 * call it on unmount.
 */
import * as THREE from "three";

const RAD = Math.PI / 180;

export function createPano(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#0b1720");
  const camera = new THREE.PerspectiveCamera(70, 1, 0.1, 1100);
  camera.rotation.order = "YXZ";

  let mesh: THREE.Mesh | null = null;
  let phiLen = Math.PI * 2;
  let thetaLen = Math.PI;
  let yaw = 0;
  let pitch = 0;
  let fov = 70;
  let running = false;
  let disposed = false;
  // Every listener below is registered with this signal, so dispose() removes them all.
  const listeners = new AbortController();
  const { signal } = listeners;

  const full = () => phiLen >= Math.PI * 2 - 1e-3;
  const maxFov = () => {
    if (full()) return 80;
    const byH = (2 * Math.atan(Math.tan((phiLen * 0.98) / 2) / camera.aspect)) / RAD;
    return Math.min(80, (thetaLen / RAD) * 0.98, byH);
  };
  const clamp = () => {
    fov = Math.min(Math.max(fov, 30), maxFov());
    const v = fov * RAD;
    const h = 2 * Math.atan(Math.tan(v / 2) * camera.aspect);
    const pitchMax = Math.max(0, (thetaLen - v) / 2);
    pitch = Math.min(Math.max(pitch, -pitchMax), pitchMax);
    if (!full()) {
      const yawMax = Math.max(0, (phiLen - h) / 2);
      yaw = Math.min(Math.max(yaw, -yawMax), yawMax);
    }
  };
  const draw = () => {
    clamp();
    camera.fov = fov;
    camera.updateProjectionMatrix();
    camera.rotation.set(pitch, -yaw, 0);
    renderer.render(scene, camera);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement!;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    draw();
  };
  const ro = new ResizeObserver(resize);

  /* ── Input ── */
  const pointers = new Map<number, { x: number; y: number }>();
  let pinch = 0;
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  }, { signal });
  canvas.addEventListener("pointermove", (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const before = Math.hypot(a.x - b.x, a.y - b.y);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const [c, d] = [...pointers.values()];
      const after = Math.hypot(c.x - d.x, c.y - d.y);
      if (pinch) fov *= before / after;
      pinch = after;
      return draw();
    }
    const k = (fov * RAD) / canvas.clientHeight;
    yaw -= (e.clientX - p.x) * k;
    pitch += (e.clientY - p.y) * k;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    draw();
  }, { signal });
  const up = (e: PointerEvent) => { pointers.delete(e.pointerId); pinch = 0; };
  canvas.addEventListener("pointerup", up, { signal });
  canvas.addEventListener("pointercancel", up, { signal });
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); fov *= e.deltaY > 0 ? 1.08 : 0.92; draw(); }, { passive: false, signal });
  canvas.addEventListener("keydown", (e) => {
    const step = 5 * RAD;
    const keys: Record<string, () => void> = {
      ArrowLeft: () => (yaw -= step), ArrowRight: () => (yaw += step),
      ArrowUp: () => (pitch += step), ArrowDown: () => (pitch -= step),
      "+": () => (fov *= 0.9), "=": () => (fov *= 0.9), "-": () => (fov *= 1.1),
    };
    if (keys[e.key]) { e.preventDefault(); keys[e.key](); draw(); }
  }, { signal });

  const clear = () => {
    if (!mesh) return;
    scene.remove(mesh);
    mesh.geometry.dispose();
    const old = mesh.material as THREE.MeshBasicMaterial;
    old.map?.dispose();
    old.dispose();
    mesh = null;
  };

  return {
    async show(src: string, hfov: number, w: number, h: number) {
      phiLen = Math.min(360, hfov) * RAD;
      thetaLen = full() ? Math.PI : Math.min(Math.PI, (phiLen * h) / w);
      const texture = await new THREE.TextureLoader().loadAsync(src);
      if (disposed) return texture.dispose();
      texture.colorSpace = THREE.SRGBColorSpace;
      const geometry = full()
        ? new THREE.SphereGeometry(500, 64, 32)
        : new THREE.SphereGeometry(500, 48, 24, (3 * Math.PI) / 2 - phiLen / 2, phiLen, Math.PI / 2 - thetaLen / 2, thetaLen);
      geometry.scale(-1, 1, 1);
      clear();
      mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ map: texture }));
      scene.add(mesh);
      yaw = 0;
      pitch = 0;
      if (!running) { ro.observe(canvas.parentElement!); running = true; }
      fov = 80;
      resize();
      // Start a little zoomed in, so there is room to look around a still photo.
      fov = full() ? 75 : maxFov() * 0.72;
      draw();
    },
    stop() {
      if (running) { ro.disconnect(); running = false; }
    },
    /** Free everything: listeners, the observer, the photo and the renderer. */
    dispose() {
      if (disposed) return;
      disposed = true;
      ro.disconnect();
      running = false;
      listeners.abort();
      pointers.clear();
      clear();
      renderer.renderLists.dispose();
      renderer.dispose();
    },
  };
}
