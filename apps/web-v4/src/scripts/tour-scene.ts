/**
 * The 3D campus for the virtual tour (three.js). Prototype geometry: simple
 * blocks laid out from data/campus.ts. When the 3D artist's model (glTF)
 * arrives, load it here in place of buildCampus() and keep the label anchors.
 *
 * createScene() returns { focus, dispose }. dispose() stops the render loop,
 * removes every listener, observer and label, and frees the GPU resources, so
 * a React effect can call it on unmount.
 */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { TourBlock } from "./tour-types";

type Options = {
  canvas: HTMLCanvasElement;
  labels: HTMLElement;
  blocks: TourBlock[];
  onSelect: (id: string) => void;
};

const css = (name: string, fallback: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

/** Small deterministic random, so trees land in the same place every visit. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/** A facade texture: rows of windows, a few of them lit. */
function windowTexture(lit: string) {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const g = c.getContext("2d")!;
  g.fillStyle = "#f3ece1";
  g.fillRect(0, 0, 128, 128);
  const rand = seeded(7);
  for (let y = 10; y < 128; y += 32) {
    for (let x = 8; x < 128; x += 30) {
      g.fillStyle = rand() > 0.82 ? lit : "#6f8296";
      g.fillRect(x, y, 18, 16);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

export function createScene({ canvas, labels, blocks, onSelect }: Options) {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Every listener below is registered with this signal, so dispose() removes them all.
  const listeners = new AbortController();
  const { signal } = listeners;
  const accents: Record<string, string> = {
    mint: css("--color-mint", "#7fd6b4"),
    sky: css("--color-sky", "#8ccbf2"),
    gold: css("--color-gold", "#f3c34f"),
    magenta: css("--color-magenta", "#e0679f"),
    blue: css("--color-blue", "#0063a8"),
    cyan: css("--color-cyan", "#00aeef"),
    pesto: css("--color-pesto", "#b9efa3"),
  };

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const haze = new THREE.Color("#f5dfc0");
  scene.background = haze;
  scene.fog = new THREE.Fog(haze, 360, 900);

  const camera = new THREE.PerspectiveCamera(38, 1, 1, 2500);
  const home = { pos: new THREE.Vector3(250, 250, 360), target: new THREE.Vector3(0, 0, 0) };
  camera.position.copy(home.pos);

  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(home.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.maxPolarAngle = 1.22;
  controls.minDistance = 90;
  controls.maxDistance = 760;
  controls.screenSpacePanning = false;
  controls.autoRotate = !reduceMotion;
  controls.autoRotateSpeed = 0.35;
  controls.addEventListener("start", () => { controls.autoRotate = false; flight = null; });

  /* ── Light: late-afternoon sun ── */
  scene.add(new THREE.HemisphereLight("#fff2dc", "#8f7c66", 1.1));
  const sun = new THREE.DirectionalLight("#ffd39c", 2.4);
  sun.position.set(-260, 300, 160);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 10, far: 900 });
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  /* ── Ground, lawns and roads ── */
  const flat = (w: number, d: number, color: string, y = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ color }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = y;
    m.receiveShadow = true;
    scene.add(m);
    return m;
  };
  flat(2400, 2400, "#e6d2b3");
  flat(470, 370, "#b8c493", 0.05);
  const road = "#dccdb4";
  flat(16, 340, road, 0.1); // central avenue
  flat(440, 12, road, 0.1).position.z = 108;
  flat(440, 12, road, 0.1).position.z = -102;
  for (const x of [-125, 125]) flat(12, 220, road, 0.1).position.x = x;

  /* ── Blocks ── */
  const pickable: THREE.Object3D[] = [];
  const roofs = new Map<string, THREE.MeshLambertMaterial[]>();
  const anchors = new Map<string, THREE.Vector3>();
  const lit = "#ffd57d";

  for (const b of blocks) {
    const [cx, cz] = b.at;
    const [w, d] = b.size;
    const roofMat = new THREE.MeshLambertMaterial({ color: accents[b.accent] ?? accents.blue });
    roofs.set(b.id, [roofMat]);
    const add = (mesh: THREE.Mesh) => {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData.id = b.id;
      pickable.push(mesh);
      scene.add(mesh);
    };

    if (b.shape === "field") {
      const track = flat(w + 18, d + 18, "#c9784f", 0.12);
      track.position.set(cx, 0.12, cz);
      const pitch = flat(w, d, "#77a861", 0.16);
      pitch.position.set(cx, 0.16, cz);
      const line = new THREE.Mesh(new THREE.RingGeometry(7, 7.6, 32), new THREE.MeshBasicMaterial({ color: "#f4f1e8" }));
      line.rotation.x = -Math.PI / 2;
      line.position.set(cx, 0.2, cz);
      scene.add(line);
      for (const [dx, cw] of [[w / 2 + 34, 20], [w / 2 + 62, 20]] as const) {
        const court = flat(cw, 30, "#d9a35c", 0.15);
        court.position.set(cx + dx, 0.15, cz);
      }
      track.userData.id = pitch.userData.id = b.id;
      pickable.push(track, pitch);
      anchors.set(b.id, new THREE.Vector3(cx, 12, cz));
      continue;
    }

    if (b.shape === "gate") {
      const mat = new THREE.MeshLambertMaterial({ color: accents.blue });
      for (const dx of [-w / 2, w / 2]) {
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(5, b.height, 5), mat);
        pillar.position.set(cx + dx, b.height / 2, cz);
        add(pillar);
      }
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(w + 6, 3, 6), roofMat);
      lintel.position.set(cx, b.height, cz);
      add(lintel);
      anchors.set(b.id, new THREE.Vector3(cx, b.height + 10, cz));
      continue;
    }

    if (b.shape === "round") {
      const r = w / 2;
      const tex = windowTexture(lit);
      tex.repeat.set(6, b.height / 10);
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(r, r, b.height, 40),
        [new THREE.MeshLambertMaterial({ map: tex }), roofMat, roofMat],
      );
      body.position.set(cx, b.height / 2, cz);
      add(body);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(r * 0.7, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), roofMat);
      dome.position.set(cx, b.height, cz);
      add(dome);
      anchors.set(b.id, new THREE.Vector3(cx, b.height + r * 0.7 + 10, cz));
      continue;
    }

    const count = b.count ?? 1;
    const gap = 12;
    const span = count * w + (count - 1) * gap;
    for (let i = 0; i < count; i++) {
      const x = cx - span / 2 + w / 2 + i * (w + gap);
      const front = windowTexture(lit);
      front.repeat.set(w / 14, b.height / 9);
      const side = windowTexture(lit);
      side.repeat.set(d / 14, b.height / 9);
      const wallF = new THREE.MeshLambertMaterial({ map: front });
      const wallS = new THREE.MeshLambertMaterial({ map: side });
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, b.height, d), [wallS, wallS, roofMat, wallF, wallF, wallF]);
      body.position.set(x, b.height / 2, cz);
      add(body);
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(w + 1.5, 1.6, d + 1.5), roofMat);
      parapet.position.set(x, b.height + 0.8, cz);
      add(parapet);
    }
    anchors.set(b.id, new THREE.Vector3(cx, b.height + 12, cz));
  }

  /* ── Trees, kept clear of the blocks ── */
  const rand = seeded(42);
  const clear = (x: number, z: number) =>
    blocks.every((b) => {
      const span = (b.count ?? 1) * b.size[0] + ((b.count ?? 1) - 1) * 12;
      const pad = b.shape === "field" ? 80 : 14;
      return Math.abs(x - b.at[0]) > span / 2 + pad || Math.abs(z - b.at[1]) > b.size[1] / 2 + pad;
    }) && Math.abs(x) > 12 && Math.abs(z - 108) > 9 && Math.abs(z + 102) > 9 && Math.abs(Math.abs(x) - 125) > 9;
  const spots: [number, number][] = [];
  for (let z = -160; z <= 140; z += 22) spots.push([-16, z], [16, z]);
  for (let i = 0; spots.length < 150 && i < 4000; i++) {
    const x = (rand() - 0.5) * 460;
    const z = (rand() - 0.5) * 360;
    if (clear(x, z)) spots.push([x, z]);
  }
  const usable = spots.filter(([x, z]) => clear(x, z) || Math.abs(x) === 16);
  const crowns = new THREE.InstancedMesh(new THREE.ConeGeometry(4, 11, 7), new THREE.MeshLambertMaterial({ color: "#4d7560" }), usable.length);
  const m = new THREE.Matrix4();
  usable.forEach(([x, z], i) => {
    const s = 0.75 + rand() * 0.6;
    m.compose(new THREE.Vector3(x, 6.5 * s, z), new THREE.Quaternion(), new THREE.Vector3(s, s, s));
    crowns.setMatrixAt(i, m);
  });
  crowns.castShadow = true;
  scene.add(crowns);

  /* ── Labels: real buttons, pinned to points in the scene ── */
  const pins = new Map<string, HTMLButtonElement>();
  for (const b of blocks) {
    const pin = document.createElement("button");
    pin.type = "button";
    pin.className = "pin";
    pin.dataset.id = b.id;
    pin.dataset.accent = b.accent;
    const name = document.createElement("span");
    name.className = "pin-name";
    name.textContent = b.name;
    const kind = document.createElement("span");
    kind.className = "pin-kind";
    kind.textContent = b.kind;
    pin.append(name, kind);
    pin.addEventListener("click", () => onSelect(b.id), { signal });
    labels.append(pin);
    pins.set(b.id, pin);
  }

  /* ── Picking buildings with the pointer ── */
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let down: { x: number; y: number } | null = null;
  canvas.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY }; }, { signal });
  canvas.addEventListener("pointerup", (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) return;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickable, false)[0];
    if (hit?.object.userData.id) onSelect(hit.object.userData.id);
  }, { signal });
  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    canvas.style.cursor = ray.intersectObjects(pickable, false).length ? "pointer" : "grab";
  }, { signal });

  /* ── Flying the camera to a block ── */
  let flight: { from: [THREE.Vector3, THREE.Vector3]; to: [THREE.Vector3, THREE.Vector3]; t: number } | null = null;
  const flyTo = (pos: THREE.Vector3, target: THREE.Vector3) => {
    controls.autoRotate = false;
    if (reduceMotion) {
      camera.position.copy(pos);
      controls.target.copy(target);
      return;
    }
    flight = { from: [camera.position.clone(), controls.target.clone()], to: [pos, target], t: 0 };
  };

  let selected: string | null = null;
  const focus = (id: string | null) => {
    if (selected) roofs.get(selected)?.forEach((mat) => mat.emissive.setHex(0x000000));
    pins.forEach((p, key) => p.classList.toggle("is-active", key === id));
    selected = id;
    if (!id) return flyTo(home.pos.clone(), home.target.clone());
    roofs.get(id)?.forEach((mat) => mat.emissive.set("#3a2a00"));
    const a = anchors.get(id)!;
    const dir = camera.position.clone().sub(controls.target).setY(0).normalize();
    const target = new THREE.Vector3(a.x, 0, a.z);
    // With the details panel open on a wide screen, shift the view so the
    // block sits in the uncovered part of the stage.
    if (stage.clientWidth >= 768) target.add(new THREE.Vector3(dir.z, 0, -dir.x).multiplyScalar(60));
    flyTo(target.clone().add(dir.multiplyScalar(150)).setY(175), target);
  };

  /* ── Size, visibility and the render loop ── */
  const stage = canvas.parentElement!;
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = stage;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  resize();

  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(stage);

  const v = new THREE.Vector3();
  const ease = (t: number) => 1 - Math.pow(1 - t, 3);
  renderer.setAnimationLoop(() => {
    if (!visible || document.hidden) return;
    if (flight) {
      flight.t = Math.min(1, flight.t + 1 / 55);
      const k = ease(flight.t);
      camera.position.lerpVectors(flight.from[0], flight.to[0], k);
      controls.target.lerpVectors(flight.from[1], flight.to[1], k);
      if (flight.t >= 1) flight = null;
    }
    controls.update();
    renderer.render(scene, camera);

    const { clientWidth: w, clientHeight: h } = stage;
    for (const [id, pin] of pins) {
      v.copy(anchors.get(id)!).project(camera);
      const show = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
      pin.style.visibility = show ? "visible" : "hidden";
      if (show) pin.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px)`;
      pin.style.zIndex = String(Math.round((1 - v.z) * 10000));
    }
  });

  /** Free everything: the loop, listeners, observers, labels and GPU resources. */
  let disposed = false;
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    renderer.setAnimationLoop(null);
    flight = null;
    ro.disconnect();
    io.disconnect();
    listeners.abort();
    controls.dispose();
    pins.forEach((pin) => pin.remove());
    pins.clear();
    canvas.style.cursor = "";

    const materials = new Set<THREE.Material>();
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.geometry.dispose();
      for (const mat of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) materials.add(mat);
      if (o instanceof THREE.InstancedMesh) o.dispose();
    });
    for (const mat of materials) {
      (mat as THREE.MeshLambertMaterial).map?.dispose();
      mat.dispose();
    }
    sun.shadow.dispose();
    scene.clear();
    pickable.length = 0;
    renderer.renderLists.dispose();
    renderer.dispose();
  };

  return { focus, dispose };
}
