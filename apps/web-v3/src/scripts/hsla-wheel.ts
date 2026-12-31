/**
 * The book wheel.
 *
 * In 1588 Agostino Ramelli drew a wheel that let a scholar keep many books open
 * at once: the wheel turns and every lectern on it stays upright. This is that
 * wheel, in walnut and brass, with one open book for each subject the school
 * teaches. On the right-hand page of each is a photograph of the school's
 * students; on the left, a passage from a work the subject is built on.
 *
 * The caller sets where things should be (`to`) and the scene eases there. The
 * wheel's side and one of its gears are also drawn once by themselves
 * (`portraits`), for the programmes and the journey further down the page.
 */
import {
  BoxGeometry, CanvasTexture, Color, CylinderGeometry, DirectionalLight, DoubleSide, ExtrudeGeometry, Fog, Group, LatheGeometry, Mesh, MeshBasicMaterial,
  MeshPhysicalMaterial, MeshStandardMaterial, NeutralToneMapping, OrthographicCamera, Path, PerspectiveCamera, PlaneGeometry, PMREMGenerator, RepeatWrapping,
  Scene, Shape, SRGBColorSpace, Vector2, WebGLRenderer,
} from "three";

export type Book = {
  /** the subject, as it heads the page */
  subject: string;
  /** a passage from a work the subject is built on, and where it is from */
  text: string;
  from: string;
  /** the photograph on the facing page */
  photo: string;
  cloth: string;
};
export type WheelView = {
  /** how far the wheel has turned, in books */
  turn: number;
  far: number;
  yaw: number;
  pitch: number;
  /** what the camera looks at */
  x: number;
  y: number;
};

const FONT = '"Alegreya HSLA", Georgia, serif';
/** the wheel's radius at the lecterns, and half the distance between its two sides */
const R = 2.15, SIDE = 1.68;
/** one page */
const W = 1.35, H = 0.93;
const PAGE = { w: 1200, h: Math.round((1200 * H) / W) };
/** photographs are drawn finer than type */
const FINE = 1.5;
const LAPIS = "#233f97", RUBRIC = "#c93a1c", INK = "#1b1a2b", PAPER = "#f6efdf";

const sheet = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
const texture = (c: HTMLCanvasElement) => { const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };

/** Walnut: long dark streaks that wander a little, running left to right. */
function walnut() {
  const c = sheet(1024, 256), g = c.getContext("2d")!;
  g.fillStyle = "#6b3f24"; g.fillRect(0, 0, 1024, 256);
  let seed = 7;
  const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 230; i++) {
    const y = random() * 256, swing = 2 + random() * 6, wave = 1 + Math.floor(random() * 3), phase = random() * 6.28;
    g.strokeStyle = random() > 0.45 ? `rgba(38,17,8,${0.08 + random() * 0.26})` : `rgba(176,112,66,${0.05 + random() * 0.17})`;
    g.lineWidth = 0.6 + random() * 2.6;
    g.beginPath();
    for (let x = 0; x <= 1024; x += 32) g.lineTo(x, y + Math.sin((x / 1024) * 6.2832 * wave + phase) * swing);
    g.stroke();
  }
  const t = texture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  return t;
}

/** A page of type: the subject in red, as a rubric, a lapis initial, the passage, and its source. */
function textPage(book: Book) {
  const c = sheet(PAGE.w, PAGE.h), g = c.getContext("2d")!, left = 96, right = PAGE.w - 120;
  g.fillStyle = PAPER; g.fillRect(0, 0, c.width, c.height);
  g.textBaseline = "alphabetic";
  g.fillStyle = RUBRIC; g.font = `700 84px ${FONT}`; g.fillText(book.subject, left, 142, right - left);

  const box = 150, top = 200, size = 60, line = 73;
  g.fillStyle = LAPIS; g.fillRect(left, top, box, box);
  g.strokeStyle = "#d9b767"; g.lineWidth = 7; g.strokeRect(left + 9, top + 9, box - 18, box - 18);
  g.fillStyle = "#fbe7b4"; g.font = `800 134px ${FONT}`; g.textAlign = "center"; g.fillText(book.text[0], left + box / 2, top + 119); g.textAlign = "left";

  g.fillStyle = INK; g.font = `500 ${size}px ${FONT}`;
  let x = left + box + 26, y = top + 56, start = x;
  // the first word goes on from the initial
  for (const word of book.text.slice(1).split(" ")) {
    const wide = g.measureText(word).width;
    if (x + wide > right && x > start) { y += line; start = x = y < top + box + 20 ? left + box + 26 : left; }
    g.fillText(word, x, y);
    x += wide + g.measureText(" ").width;
  }
  g.fillStyle = "#5c5667"; g.font = `500 42px ${FONT}`; g.fillText(book.from, left, PAGE.h - 66, right - left);
  gutter(g, "right");
  return texture(c);
}

/** The paper falls into shadow where the pages meet. */
function gutter(g: CanvasRenderingContext2D, side: "left" | "right") {
  const from = side === "left" ? 0 : PAGE.w, s = g.createLinearGradient(from, 0, side === "left" ? 150 : PAGE.w - 150, 0);
  s.addColorStop(0, "rgba(46,28,14,.55)"); s.addColorStop(0.35, "rgba(46,28,14,.16)"); s.addColorStop(1, "rgba(46,28,14,0)");
  g.fillStyle = s; g.fillRect(0, 0, PAGE.w, PAGE.h);
}

/** A photograph printed on the facing page, whole within its margins. */
async function platePage(src: string) {
  const photo = new Image();
  photo.src = src;
  await photo.decode();
  const c = sheet(PAGE.w * FINE, Math.round(PAGE.h * FINE)), g = c.getContext("2d")!, m = 40, w = PAGE.w - m * 2, h = PAGE.h - m * 2;
  g.scale(FINE, FINE); g.imageSmoothingQuality = "high";
  g.fillStyle = PAPER; g.fillRect(0, 0, PAGE.w, PAGE.h);
  const k = Math.max(w / photo.naturalWidth, h / photo.naturalHeight), sw = w / k, sh = h / k;
  // anything trimmed comes off the foot of the picture, not off the heads
  g.drawImage(photo, (photo.naturalWidth - sw) / 2, (photo.naturalHeight - sh) * 0.25, sw, sh, m, m, w, h);
  gutter(g, "left");
  return texture(c);
}

/** How high the page stands above the board, from the gutter (0) to the fore-edge (1). */
const swell = (u: number) => 0.014 + 0.125 * (1 - Math.exp(-9 * u)) * (1 - 0.5 * u * u);

function pageSurface(side: 1 | -1) {
  const g = new PlaneGeometry(W, H, 36, 1);
  g.translate((side * W) / 2, 0, 0);
  const p = g.getAttribute("position");
  for (let i = 0; i < p.count; i++) p.setZ(i, swell(Math.min(1, Math.abs(p.getX(i)) / W)) + 0.003);
  g.computeVertexNormals();
  return g;
}

function pageBlock() {
  const s = new Shape();
  s.moveTo(-W, 0);
  for (let i = 0; i <= 24; i++) s.lineTo(-W + (i / 24) * W, swell(1 - i / 24));
  for (let i = 1; i <= 24; i++) s.lineTo((i / 24) * W, swell(i / 24));
  s.lineTo(W, 0);
  const g = new ExtrudeGeometry(s, { depth: H, bevelEnabled: false });
  g.rotateX(Math.PI / 2); g.translate(0, H / 2, 0);
  return g;
}

/** A gear, flat to the viewer: square-shouldered teeth, a rim, and round windows. */
function gearShape(teeth: number, out: number, root: number) {
  const s = new Shape(), step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    for (const [at, r] of [[-0.27, root], [-0.14, out], [0.14, out], [0.27, root]] as const) {
      const x = Math.cos(a + at * step) * r, y = Math.sin(a + at * step) * r;
      if (i === 0 && at === -0.27) s.moveTo(x, y); else s.lineTo(x, y);
    }
  }
  s.closePath();
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2, h = new Path(); h.absarc(Math.cos(a) * root * 0.58, Math.sin(a) * root * 0.58, root * 0.19, 0, Math.PI * 2, true); s.holes.push(h); }
  const eye = new Path(); eye.absarc(0, 0, root * 0.13, 0, Math.PI * 2, true); s.holes.push(eye);
  return s;
}

export async function bookWheel(canvas: HTMLCanvasElement, books: Book[], start: WheelView, still = false) {
  const small = matchMedia("(max-width: 47.99rem)").matches;
  const n = books.length, step = (Math.PI * 2) / n;
  // the front three are ready before anything is shown; the rest follow
  const first = [0, n - 1, 1];
  const plates = books.map(() => null as null | Promise<CanvasTexture>);
  first.forEach((i) => { plates[i] = platePage(books[i].photo); });
  await Promise.all([...first.map((i) => plates[i]), ...[500, 700, 800].map((w) => document.fonts.load(`${w} 60px ${FONT}`).catch(() => []))]);

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setClearColor(0, 0);
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !small;

  /* What the brass and the polish reflect: a dark reading room with tall windows and a lamp */
  const room = new Scene();
  room.background = new Color("#10142c");
  const lamp = (x: number, y: number, z: number, w: number, h: number, colour: string, k: number) => {
    const l = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(colour).multiplyScalar(k), side: DoubleSide }));
    l.position.set(x, y, z); l.lookAt(0, 0, 0); room.add(l);
  };
  lamp(-9, 5, 8, 3, 10, "#ffe7c4", 7); lamp(-4, 6, 11, 2.4, 9, "#ffe7c4", 5); lamp(11, 3, 5, 2, 11, "#a9c0ff", 5); lamp(0, 13, 1, 12, 7, "#fff1dc", 3.4); lamp(4, -8, 6, 14, 5, "#6a3d22", 1.2);
  const pmrem = new PMREMGenerator(renderer), environment = pmrem.fromScene(room, 0.03, 0.1, 60).texture;
  pmrem.dispose();

  const grain = walnut(), long = grain.clone();
  long.repeat.set(7, 0.7); long.needsUpdate = true;
  const wood = new MeshPhysicalMaterial({ map: grain, roughness: 0.46, clearcoat: 0.35, clearcoatRoughness: 0.35 });
  const ringWood = new MeshPhysicalMaterial({ map: long, roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.3 });
  const brass = new MeshStandardMaterial({ color: "#dcae58", metalness: 1, roughness: 0.24 });
  const edge = new MeshStandardMaterial({ color: "#e6dabf", roughness: 0.9 });
  const ribbon = new MeshStandardMaterial({ color: "#ff5b35", roughness: 0.6, side: DoubleSide });

  /* One side of the wheel, in the plane x = 0: rim, spokes, hub, brass straps and the driving gear */
  const ring = (points: [number, number][], material: MeshStandardMaterial, segments = 128) => {
    const g = new LatheGeometry(points.map(([r, x]) => new Vector2(r, x)), segments);
    g.rotateZ(-Math.PI / 2);
    return new Mesh(g, material);
  };
  const gear = new ExtrudeGeometry(gearShape(28, 0.62, 0.53), { depth: 0.07, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 24 });
  gear.rotateY(Math.PI / 2);
  const spindle = new LatheGeometry([[0.055, 0], [0.06, 0.2], [0.095, 0.28], [0.095, 0.32], [0.05, 0.38], [0.062, 0.7], [0.085, 1], [0.062, 1.3], [0.05, 1.5], [0.09, 1.56], [0.09, 1.61], [0.055, 1.68], [0.055, 1.86]].map(([r, y]) => new Vector2(r, y)), 20);
  spindle.translate(0, 0.16, 0);
  const strap = new BoxGeometry(0.02, 0.27, 0.13), stud = new CylinderGeometry(0.022, 0.022, 0.03, 14);
  stud.rotateZ(Math.PI / 2);
  const side = () => {
    const s = new Group(), a = R - 0.17, b = R + 0.17;
    s.add(ring([[a, -0.06], [a + 0.025, -0.075], [b - 0.03, -0.075], [b, -0.05], [b, 0.05], [b - 0.03, 0.075], [a + 0.025, 0.075], [a, 0.06], [a, -0.06]], ringWood, 160));
    for (const x of [-0.078, 0.078]) s.add(ring([[b - 0.07, x - 0.006], [b - 0.045, x - 0.006], [b - 0.045, x + 0.006], [b - 0.07, x + 0.006], [b - 0.07, x - 0.006]], brass, 160));
    s.add(ring([[0, -0.13], [0.2, -0.13], [0.25, -0.09], [0.25, 0.09], [0.2, 0.13], [0, 0.13]], wood, 48));
    for (const x of [0.12, -0.19]) { const g = new Mesh(gear, brass); g.position.x = x; s.add(g); }
    for (let i = 0; i < 8; i++) {
      const arm = new Group(); arm.rotation.x = ((i + 0.5) / 8) * Math.PI * 2;
      arm.add(new Mesh(spindle, wood));
      for (const x of [-0.08, 0.08]) {
        const plate = new Mesh(strap, brass); plate.position.set(x, R, 0); arm.add(plate);
        for (const y of [-0.09, 0.09]) { const m = new Mesh(stud, brass); m.position.set(x * 1.12, R + y, 0); arm.add(m); }
      }
      s.add(arm);
    }
    return s;
  };

  const scene = new Scene();
  scene.environment = environment;
  scene.environmentIntensity = 0.62;
  scene.fog = new Fog("#1d2f7c", start.far - 0.2, start.far + 4.6);
  const sun = new DirectionalLight("#fff0d6", 2.3);
  sun.position.set(-3.4, 5.2, 7.5);
  sun.castShadow = !small;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -3.6, right: 3.6, top: 3.6, bottom: -3.6, near: 1, far: 18 });
  const moon = new DirectionalLight("#8ea8ff", 1.1);
  moon.position.set(6, 1.5, 2);
  scene.add(sun, moon);

  const wheel = new Group();
  for (const x of [-SIDE, SIDE]) { const s = side(); s.position.x = x; wheel.add(s); }
  const axle = new Mesh(new CylinderGeometry(0.1, 0.1, SIDE * 2, 24), wood);
  axle.rotation.z = Math.PI / 2; wheel.add(axle);
  scene.add(wheel);
  // the frame it stands in
  for (const x of [-1, 1]) {
    const post = new Mesh(new BoxGeometry(0.16, 5, 0.34), wood); post.position.set(x * (SIDE + 0.36), -2.32, 0); scene.add(post);
    const cap = new Mesh(new CylinderGeometry(0.13, 0.13, 0.62, 28), brass); cap.rotation.z = Math.PI / 2; cap.position.x = x * (SIDE + 0.3); scene.add(cap);
  }

  /* The lecterns, each with its open book */
  const board = new BoxGeometry(W * 2 + 0.24, H + 0.2, 0.05), lip = new BoxGeometry(W * 2 + 0.24, 0.07, 0.17), rod = new CylinderGeometry(0.045, 0.045, SIDE * 2 + 0.24, 20), knob = new CylinderGeometry(0.075, 0.075, 0.05, 24);
  rod.rotateZ(Math.PI / 2); knob.rotateZ(Math.PI / 2);
  const cover = new BoxGeometry(W * 2 + 0.09, H + 0.075, 0.028), block = pageBlock(), leftPage = pageSurface(-1), rightPage = pageSurface(1), tail = new BoxGeometry(0.05, 0.36, 0.006);
  const lecterns = books.map((book, i) => {
    const l = new Group(), desk = new Group();
    l.add(new Mesh(rod, brass));
    for (const x of [-1, 1]) { const k = new Mesh(knob, brass); k.position.x = x * (SIDE + 0.12); l.add(k); }
    // the desk leans back, and stays leaning back wherever the wheel has it
    desk.rotation.x = -0.4; desk.position.z = 0.07; l.add(desk);
    desk.add(new Mesh(board, wood));
    const rest = new Mesh(lip, wood); rest.position.set(0, -H / 2 - 0.075, 0.08); desk.add(rest);
    const open = new Group(); open.position.z = 0.055; desk.add(open);
    open.add(new Mesh(cover, new MeshStandardMaterial({ color: book.cloth, roughness: 0.82 })));
    const pages = new Group(); pages.position.z = 0.014; open.add(pages);
    pages.add(new Mesh(block, edge));
    const paper = () => new MeshStandardMaterial({ color: "#ffffff", roughness: 0.78, envMapIntensity: 0.7 });
    const said = paper(), shown = paper();
    said.map = textPage(book);
    pages.add(new Mesh(leftPage, said), new Mesh(rightPage, shown));
    shown.color.set(PAPER);
    (plates[i] ??= platePage(book.photo)).then((t) => { shown.map = shown.emissiveMap = t; shown.color.set("#ffffff"); shown.emissive.set("#ffffff"); shown.emissiveIntensity = 0.28; shown.needsUpdate = true; if (still) draw(); }).catch(() => {});
    const mark = new Mesh(tail, ribbon); mark.position.set(0.09, -H / 2 - 0.19, 0.17); mark.rotation.z = 0.05; desk.add(mark);
    scene.add(l);
    return l;
  });
  scene.traverse((o) => { if (o instanceof Mesh) { o.castShadow = true; o.receiveShadow = true; } });

  /* The wheel from the side, and a gear, by themselves */
  const alone = (what: Group | Mesh, half: number, size: number) => {
    const s = new Scene(), eye = new OrthographicCamera(-half, half, half, -half, 0.1, 20), out = sheet(size, size);
    s.environment = environment; s.add(what);
    const light = new DirectionalLight("#fff0d6", 2.6); light.position.set(6, 5, 4); s.add(light);
    eye.position.set(8, 0, 0); eye.lookAt(0, 0, 0);
    renderer.setPixelRatio(1); renderer.setSize(size, size, false); renderer.render(s, eye);
    out.getContext("2d")!.drawImage(canvas, 0, 0);
    return out;
  };
  const cog = new ExtrudeGeometry(gearShape(20, 1, 0.84), { depth: 0.16, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3, curveSegments: 28 });
  cog.rotateY(Math.PI / 2);
  const portraits = { wheel: alone(side(), RIM_HALF, small ? 900 : 1600), gear: alone(new Mesh(cog, brass), 1.04, 240) };

  const camera = new PerspectiveCamera(30, 1, 0.1, 60);
  const now = { ...start }, to = { ...start }, hand = { follow: 0.045, sway: 0, nod: 0 };
  let raf = 0, last = 0, width = 0, height = 0, sway = 0, nod = 0;
  function draw() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (w !== width || h !== height) {
      width = w; height = h;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    const turned = now.turn * step;
    wheel.rotation.x = -turned;
    lecterns.forEach((l, i) => { const a = turned - i * step; l.position.set(0, Math.sin(a) * R, Math.cos(a) * R); });
    // a narrow screen stands further back, so the front book always fits
    const far = now.far * Math.max(1, 1.02 / camera.aspect), yaw = now.yaw + sway, pitch = now.pitch + nod;
    const fog = scene.fog as Fog; fog.near = far - 0.2; fog.far = far + 4.6;
    camera.position.set(now.x + Math.sin(yaw) * Math.cos(pitch) * far, now.y + Math.sin(pitch) * far, Math.cos(yaw) * Math.cos(pitch) * far);
    camera.lookAt(now.x, now.y, 0);
    renderer.render(scene, camera);
  }
  const tick = (t: number) => {
    const k = 1 - (1 - hand.follow) ** (Math.min(64, t - last || 16.7) / 16.7);
    last = t;
    for (const key of ["turn", "far", "yaw", "pitch", "x", "y"] as const) now[key] += (to[key] - now[key]) * k;
    sway += (hand.sway - sway) * 0.05; nod += (hand.nod - nod) * 0.05;
    draw();
    raf = requestAnimationFrame(tick);
  };
  if (still) new ResizeObserver(draw).observe(canvas);
  else new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    else if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; }
  }).observe(canvas);
  draw();
  return { to, hand, portraits };
}

/** Half the width of the wheel's portrait; its lecterns hang at `R`, so at R / RIM_HALF of the way out. */
const RIM_HALF = R + 0.22;
