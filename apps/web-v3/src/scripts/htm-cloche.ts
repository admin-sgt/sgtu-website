/**
 * The silver service: a cloche lifting off a salver to serve the world.
 *
 * Under the dome is a globe. Its land is drawn from the school's own placements
 * map (media/htm/world-map.svg, Equal Earth projection), turned back into a
 * sphere, with the countries SHTM students are placed in left in brass and a
 * route to each from Gurugram. The silver reflects a photograph of the school's
 * training restaurant, so the room in the metal is the real one.
 *
 * The caller sets where things should be (`to`) and the scene eases there.
 */
import {
  ACESFilmicToneMapping, BackSide, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, DirectionalLight, DoubleSide, Group, InstancedMesh, LatheGeometry,
  Matrix4, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, MirroredRepeatWrapping, OrthographicCamera, PerspectiveCamera, PlaneGeometry,
  PMREMGenerator, Scene, SphereGeometry, SRGBColorSpace, Texture, TorusGeometry, TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from "three";
import { worldMap, worldPoint } from "@/data/htm-world-map";

export type ServiceView = {
  /** 0 the lid is on the salver, 1 it is lifted clear */
  lift: number;
  /** the globe's turn, in radians: the longitude in the middle is -90° minus this */
  turn: number;
  /** the camera: how far, how high above the table, and round to the side */
  far: number;
  pitch: number;
  yaw: number;
  /** how much of each route is drawn, 0 to 1 */
  routes: number;
};

const HOME: [number, number] = [77.03, 28.46];
/** where SHTM students are placed or train, as the school lists them */
const PLACES: [number, number][] = [[2.4, 46.6], [7.45, 46.95], [55.3, 25.2], [-119.4, 36.8], [47.98, 29.37], [57.5, -20.2], [100.5, 13.75]];
const GLOBE = 0.66, GLOBE_Y = 0.86;
/** the dome: a full curve, a little squarer than a ball, as a service cloche is */
const DOME = { r: 1.25, h: 1.62, p: 2.35 };

const load = async (src: string) => { const i = new Image(); i.src = src; await i.decode(); return i; };
const onGlobe = ([lon, lat]: [number, number], r = 1) => {
  const a = (lon * Math.PI) / 180, b = (lat * Math.PI) / 180;
  return new Vector3(Math.cos(b) * Math.cos(a), Math.sin(b), -Math.cos(b) * Math.sin(a)).multiplyScalar(r);
};

/** The flat map read back into longitude and latitude: a colour picture, and one that says where the metal is. */
function globeMaps(map: HTMLImageElement, w: number) {
  const h = w / 2, scale = 2, flat = document.createElement("canvas");
  flat.width = worldMap.w * scale; flat.height = worldMap.h * scale;
  const f = flat.getContext("2d", { willReadFrequently: true })!;
  f.drawImage(map, 0, 0, flat.width, flat.height);
  const from = f.getImageData(0, 0, flat.width, flat.height).data;
  const colour = document.createElement("canvas"), finish = document.createElement("canvas");
  colour.width = finish.width = w; colour.height = finish.height = h;
  const c = colour.getContext("2d")!, m = finish.getContext("2d")!, ci = c.createImageData(w, h), mi = m.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    const lat = 90 - ((y + 0.5) / h) * 180, row = Math.floor(worldPoint(0, lat).y * scale), wide = (worldPoint(180, lat).x - worldMap.w / 2) * scale;
    for (let x = 0; x < w; x++) {
      const k = (y * w + x) * 4, at = Math.floor(flat.width / 2 + (((x + 0.5) / w) * 2 - 1) * wide);
      const i = (row * flat.width + at) * 4, inside = row >= 0 && row < flat.height && at >= 0 && at < flat.width, land = inside ? from[i + 3] / 255 : 0, brass = land > 0.5 && from[i + 2] < 150;
      const to = brass ? [238, 178, 74] : [214, 205, 184];
      ci.data[k] = 9 + (to[0] - 9) * land; ci.data[k + 1] = 66 + (to[1] - 66) * land; ci.data[k + 2] = 58 + (to[2] - 58) * land; ci.data[k + 3] = 255;
      // green is roughness, blue is metal; red doubles as height
      mi.data[k] = land * 255; mi.data[k + 1] = 255 * (0.2 + land * (brass ? 0.06 : 0.22)); mi.data[k + 2] = 255 * land * (brass ? 0.85 : 0.35); mi.data[k + 3] = 255;
    }
  }
  c.putImageData(ci, 0, 0); m.putImageData(mi, 0, 0);
  const a = new CanvasTexture(colour), b = new CanvasTexture(finish);
  a.colorSpace = SRGBColorSpace; a.anisotropy = b.anisotropy = 8;
  return { colour: a, finish: b };
}

const lathe = (points: [number, number][], n = 128) => new LatheGeometry(points.map(([x, y]) => new Vector2(x, y)), n);

function cloche(silver: MeshPhysicalMaterial, brass: MeshPhysicalMaterial) {
  const lid = new Group(), { r, h, p } = DOME;
  const side: [number, number][] = [[r + 0.09, 0], [r + 0.1, 0.018], [r + 0.075, 0.04], [r + 0.012, 0.05]];
  for (let i = 0; i <= 56; i++) { const a = (i / 56) * (Math.PI / 2); side.push([r * Math.cos(a) ** (2 / p), 0.05 + (h - 0.05) * Math.sin(a) ** (2 / p)]); }
  side[side.length - 1][0] = 0;
  lid.add(new Mesh(lathe(side), silver));
  const band = new Mesh(new TorusGeometry(r + 0.012, 0.016, 12, 160), brass);
  band.rotation.x = Math.PI / 2; band.position.y = 0.11; lid.add(band);
  const knob = new Mesh(lathe([[0.17, 0], [0.175, 0.02], [0.1, 0.045], [0.055, 0.085], [0.052, 0.12], [0.1, 0.16], [0.135, 0.215], [0.13, 0.27], [0.085, 0.315], [0, 0.33]], 64), brass);
  knob.position.y = h - 0.012; lid.add(knob);
  return lid;
}

function shade(size: number, stops: [number, string][]) {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d")!, r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  stops.forEach(([at, colour]) => r.addColorStop(at, colour)); g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
  return new Mesh(new PlaneGeometry(size, size), new MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
}

export async function service(canvas: HTMLCanvasElement, src: { map: string; room: string }, start: ServiceView, still = false) {
  const [map, room] = await Promise.all([load(src.map), load(src.room)]);
  const small = matchMedia("(max-width: 47.99rem)").matches;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setClearColor(0, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  /* The room the silver sees: the restaurant all round, its lights, and the dark table below */
  const studio = new Scene(), wall = new Texture(room);
  wall.colorSpace = SRGBColorSpace; wall.wrapS = MirroredRepeatWrapping; wall.repeat.set(2, 1); wall.needsUpdate = true;
  studio.add(new Mesh(new SphereGeometry(20, 48, 32), new MeshBasicMaterial({ map: wall, side: BackSide, color: new Color(0.85, 0.8, 0.74) })));
  const lamp = (x: number, y: number, z: number, w: number, h: number, k: number, warm = 1) => { const l = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(k, k * (0.8 + 0.2 * warm), k * (0.55 + 0.45 * warm)), side: DoubleSide })); l.position.set(x, y, z); l.lookAt(0, 0, 0); studio.add(l); };
  lamp(-11, 7, 9, 5, 11, 7); lamp(12, 5, 6, 2.2, 12, 6, 0.4); lamp(0, 15, 0, 12, 6, 5, 0.6); lamp(3, 5, -14, 12, 3, 4, 0.2);
  const table = new Mesh(new PlaneGeometry(60, 60), new MeshBasicMaterial({ color: new Color(0.035, 0.02, 0.014) }));
  table.rotation.x = -Math.PI / 2; table.position.y = -4; studio.add(table);
  const pmrem = new PMREMGenerator(renderer), environment = pmrem.fromScene(studio, 0.012, 0.1, 60).texture;
  pmrem.dispose();

  const silver = new MeshPhysicalMaterial({ color: "#f1eee8", metalness: 1, roughness: 0.075, side: DoubleSide, clearcoat: 0.4, clearcoatRoughness: 0.05 });
  const brass = new MeshPhysicalMaterial({ color: "#dfae57", metalness: 1, roughness: 0.17 });

  const scene = new Scene(), stage = new Group();
  scene.environment = environment;
  scene.add(stage);
  const sun = new DirectionalLight("#ffe2b5", 1.7); sun.position.set(-3, 5, 5); scene.add(sun);

  /* The salver: a dished plate with a beaded edge */
  const under = shade(5.2, [[0, "rgba(0,0,0,.85)"], [0.5, "rgba(0,0,0,.6)"], [1, "rgba(0,0,0,0)"]]);
  under.rotation.x = -Math.PI / 2; under.position.y = -0.1; stage.add(under);
  stage.add(new Mesh(lathe([[0, -0.09], [0.9, -0.09], [1.34, -0.06], [1.62, 0.035], [1.66, 0.06], [1.63, 0.075], [1.4, 0.012], [1.33, 0], [0, 0]], 160), silver));
  const beads = new InstancedMesh(new SphereGeometry(0.026, 12, 8), brass, 132), at = new Matrix4();
  for (let i = 0; i < 132; i++) { const a = (i / 132) * Math.PI * 2; beads.setMatrixAt(i, at.makeTranslation(Math.cos(a) * 1.645, 0.074, Math.sin(a) * 1.645)); }
  stage.add(beads);
  const contact = shade(1.9, [[0, "rgba(0,0,0,.75)"], [0.45, "rgba(0,0,0,.4)"], [1, "rgba(0,0,0,0)"]]);
  contact.rotation.x = -Math.PI / 2; contact.position.y = 0.006; stage.add(contact);
  // the globe's foot
  stage.add(new Mesh(lathe([[0.36, 0.004], [0.37, 0.03], [0.24, 0.055], [0.1, 0.1], [0.075, 0.16], [0.13, 0.205], [0.17, 0.235], [0, 0.235]], 72), brass));

  /* The globe and the routes from Gurugram */
  const skin = globeMaps(map, small ? 1024 : 2048), globe = new Group();
  globe.add(new Mesh(new SphereGeometry(GLOBE, 96, 64), new MeshStandardMaterial({ map: skin.colour, metalnessMap: skin.finish, roughnessMap: skin.finish, metalness: 1, roughness: 1, bumpMap: skin.finish, bumpScale: 1.4 })));
  const line = new MeshStandardMaterial({ color: "#ff6a3d", emissive: "#ff4f22", emissiveIntensity: 0.9, roughness: 0.4 });
  const home = onGlobe(HOME), routes: { geometry: BufferGeometry; count: number }[] = [];
  const pin = (v: Vector3, r: number) => { const m = new Mesh(new SphereGeometry(r, 16, 12), line); m.position.copy(v).multiplyScalar(GLOBE + r * 0.4); globe.add(m); };
  pin(home, 0.026);
  for (const p of PLACES) {
    const end = onGlobe(p), angle = home.angleTo(end), points: Vector3[] = [];
    for (let i = 0; i <= 28; i++) {
      const t = i / 28, s = Math.sin(angle);
      points.push(home.clone().multiplyScalar(Math.sin((1 - t) * angle) / s).addScaledVector(end, Math.sin(t * angle) / s).multiplyScalar(GLOBE * (1.004 + Math.sin(Math.PI * t) * 0.13 * Math.min(1.4, angle + 0.25))));
    }
    const geometry = new TubeGeometry(new CatmullRomCurve3(points), 64, 0.0075, 8);
    globe.add(new Mesh(geometry, line)); routes.push({ geometry, count: geometry.index!.count }); pin(end, 0.018);
  }
  const lean = new Group(); lean.position.y = GLOBE_Y; lean.rotation.set(0.3, 0, -0.1); lean.add(globe); stage.add(lean);

  /* The lid, and the warm light that comes out from under it */
  const lid = cloche(silver, brass); stage.add(lid);
  const glow = shade(3.6, [[0, "rgba(255,196,112,.55)"], [0.4, "rgba(255,160,80,.18)"], [1, "rgba(255,140,60,0)"]]);
  glow.position.set(0, 1, -1.1); stage.add(glow);

  /* A picture of the closed lid by itself, for the programmes and the journey further down the page */
  const portrait = document.createElement("canvas");
  {
    const alone = new Scene(), box = { w: 2.8, low: -0.06, high: 2.02 }, tall = box.high - box.low;
    alone.environment = environment; alone.add(cloche(silver, brass)); alone.add(sun.clone());
    portrait.width = 840; portrait.height = Math.round((840 * tall) / box.w);
    const eye = new OrthographicCamera(-box.w / 2, box.w / 2, box.high, box.low, 0.1, 20); eye.position.z = 8;
    renderer.setPixelRatio(1); renderer.setSize(portrait.width, portrait.height, false); renderer.render(alone, eye);
    portrait.getContext("2d")!.drawImage(canvas, 0, 0);
  }

  const camera = new PerspectiveCamera(27, 1, 0.1, 60);
  const now = { ...start }, to = { ...start }, hand = { follow: 0.05, sway: 0, nod: 0, idle: 1 };
  let raf = 0, last = 0, width = 0, height = 0, clock = 0, sway = 0, nod = 0;
  const draw = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (w !== width || h !== height) {
      width = w; height = h;
      renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.6 : 1.75)); renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    const l = now.lift, breath = Math.sin(clock * 0.9) * 0.018 * l;
    lid.position.set(l * 0.1, l * 1.6 + breath, -l * 0.12);
    lid.rotation.set(-0.05 * l, 0, -0.22 * l + breath * 0.4);
    glow.scale.setScalar(0.4 + l * 0.6); glow.visible = l > 0.05;
    globe.rotation.y = now.turn + Math.sin(clock * 0.16) * 0.62;
    routes.forEach((r, i) => { const k = Math.max(0, Math.min(1, now.routes * 1.8 - i * 0.12)); r.geometry.setDrawRange(0, Math.floor((r.count * k) / 48) * 48); });
    // a narrow screen stands further back, so the salver always fits
    const far = now.far * Math.max(1, 1.02 / camera.aspect), yaw = now.yaw + sway, pitch = now.pitch + nod, eye = 1.66;
    camera.position.set(Math.sin(yaw) * Math.cos(pitch) * far, eye + Math.sin(pitch) * far, Math.cos(yaw) * Math.cos(pitch) * far);
    camera.lookAt(0, eye, 0);
    renderer.render(scene, camera);
  };
  const step = (t: number) => {
    const dt = Math.min(64, t - last || 16.7), k = 1 - (1 - hand.follow) ** (dt / 16.7);
    last = t; clock += (dt / 1000) * hand.idle;
    for (const key of ["lift", "turn", "far", "pitch", "yaw", "routes"] as const) now[key] += (to[key] - now[key]) * k;
    sway += (hand.sway - sway) * 0.05; nod += (hand.nod - nod) * 0.05;
    draw();
    raf = requestAnimationFrame(step);
  };
  if (still) new ResizeObserver(draw).observe(canvas);
  else new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    else if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; }
  }).observe(canvas);
  draw();
  return { to, hand, portrait };
}
