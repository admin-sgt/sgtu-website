/**
 * The board behind the students in the hero: the split-flap board of an exchange, on the day a
 * company is listed and its people stand in front of it. Here it lists what the school teaches,
 * one programme at a time: the degree on white flaps, the subject under it. After every second
 * programme the whole board turns into a rising chart (it stands for no figures).
 *
 * Every flap is a real one: the upper half falls over the lower half, and brings the next
 * character with it. Flaps near the mouse turn over too. Between two changes nothing is drawn.
 */
import { CanvasTexture, Color, DirectionalLight, DynamicDrawUsage, ExtrudeGeometry, HemisphereLight, InstancedBufferAttribute, InstancedMesh, BoxGeometry, Matrix4, MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, Scene, Shape, SRGBColorSpace, WebGLRenderer } from "three";

const calm = matchMedia("(prefers-reduced-motion: reduce)");
export type Listed = { degree: string; subject: string };
/** The board is bent round the students a little: the radius, in flaps. */
const BEND = 40;
/** One place on the board, and the flap in it. */
const PX = 1, PY = 1.68, W = 0.955, H = 1.63, THICK = 0.045;
const FOV = 20;
/** Seconds a picture stays; how long the wave takes to cross; how long one flap falls. */
const STAYS = 5.6, WAVE = 1.25, FALL = 0.105;
const WALL = new Color("#1273bd"), WHITE = new Color("#ffffff"), PALE = new Color("#5fa9de"), GLINT = new Color("#3d96d6"), CASE = new Color("#0d5a9a");
const CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz&.-()0123456789";
/** The atlas: characters across and down. */
const AX = 12, AY = 6;

const cut = (text: string, most: number) => text.split(" ").reduce<string[]>((rows, word) => {
  const last = rows.at(-1);
  if (last !== undefined && last.length + 1 + word.length <= most) rows[rows.length - 1] = `${last} ${word}`; else rows.push(word);
  return rows;
}, []);

function letters() {
  const c = document.createElement("canvas"), w = 160, h = Math.round((w * H) / W); c.width = w * AX; c.height = h * AY;
  const g = c.getContext("2d")!, family = getComputedStyle(document.body).fontFamily;
  g.fillStyle = "#000"; g.fillRect(0, 0, c.width, c.height); g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.font = `600 ${h * 0.7}px ${family}`;
  [...CHARS].forEach((ch, i) => { const wide = g.measureText(ch).width, k = Math.min(1, (w * 0.94) / Math.max(1, wide)); g.save(); g.translate(((i % AX) + 0.5) * w, ((i / AX) | 0) * h + h * 0.75); g.scale(k, 1); g.fillText(ch, 0, 0); g.restore(); });
  const t = new CanvasTexture(c); t.flipY = false; t.anisotropy = 8; return t;
}

/** The upper half of a flap: round corners above, and cut in at the axle. The lower half is the same one, turned round. */
function half() {
  const s = new Shape(), x = W / 2, y0 = 0.007, y = H / 2, r = 0.06, n = 0.02, m = 0.09;
  s.moveTo(-x + n, y0); s.lineTo(x - n, y0); s.lineTo(x - n, m); s.lineTo(x, m); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, m); s.lineTo(-x + n, m); s.closePath();
  return new ExtrudeGeometry(s, { depth: THICK, bevelEnabled: false, curveSegments: 3 });
}

export async function listingBoard(stage: HTMLElement, list: Listed[], first = 0) {
  const canvas = stage.querySelector("canvas")!;
  await document.fonts.load("600 40px " + getComputedStyle(document.body).fontFamily).catch(() => {});
  const small = canvas.clientWidth < 600, COLS = small ? 21 : 29, ROWS = small ? 13 : 15, SHOWN = small ? 9 : 12, MOST = small ? 19 : 25;
  const gl = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  gl.outputColorSpace = SRGBColorSpace; gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap; gl.setClearColor(0, 0);
  const scene = new Scene(), camera = new PerspectiveCamera(FOV, 1, 1, 200), count = COLS * ROWS;

  // The flaps: for every place an upper half, a lower half and the one that falls.
  const shape = half(), atlas = letters(), mark = new InstancedBufferAttribute(new Float32Array(count * 3 * 2), 2).setUsage(DynamicDrawUsage);
  shape.setAttribute("mark", mark);
  const paint = new MeshStandardMaterial({ roughness: 0.62, metalness: 0 });
  paint.onBeforeCompile = (s) => {
    s.uniforms.atlas = { value: atlas };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec2 mark; varying vec2 vCell; varying float vFace; varying float vMark; varying vec2 vWall;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>\nvCell = position.xy * (mark.y > 0.5 ? -1.0 : 1.0) / vec2(${W}, ${H}) + 0.5; vFace = step(0.5, normal.z); vMark = mark.x; vWall = (instanceMatrix * vec4(position, 1.0)).xy;`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D atlas; varying vec2 vCell; varying float vFace; varying float vMark; varying vec2 vWall;")
      .replace("#include <color_fragment>", `#include <color_fragment>
        { float m = floor(vMark + 0.5); vec2 at = vec2(mod(m, ${AX}.0), floor(m / ${AX}.0)); vec2 uvA = (at + vec2(vCell.x, 1.0 - vCell.y)) / vec2(${AX}.0, ${AY}.0);
          float ink = texture2D(atlas, uvA).r * vFace; vec3 letter = diffuseColor.r < 0.6 ? vec3(1.0) : vec3(0.004, 0.1, 0.32);
          diffuseColor.rgb = mix(diffuseColor.rgb, letter, ink); diffuseColor.rgb *= 1.0 - 0.06 * smoothstep(0.05, 0.0, abs(vCell.y - 0.5));
          // The light comes from the upper left, and the wall goes darker away from it.
          diffuseColor.rgb *= 1.12 - 0.42 * smoothstep(4.0, 27.0, distance(vWall, vec2(-9.0, 9.0))); }`);
  };
  const flaps = new InstancedMesh(shape, paint, count * 3); flaps.castShadow = flaps.receiveShadow = true; flaps.frustumCulled = false; flaps.instanceMatrix.setUsage(DynamicDrawUsage); scene.add(flaps);

  // Where each column stands, on the bend.
  const mid = (COLS - 1) / 2, top = (ROWS * PY) / 2, turn = new Matrix4(), columns = Array.from({ length: COLS + 1 }, (_, c) => {
    const a = ((c - mid) * PX) / BEND; return new Matrix4().makeTranslation(BEND * Math.sin(a), 0, BEND - BEND * Math.cos(a)).multiply(turn.makeRotationY(-a));
  });
  // Its case: a back and a rim for every column, and a post at the left end.
  const box = new BoxGeometry(1, 1, 1), wood = new MeshStandardMaterial({ color: CASE, roughness: 0.8 }), rim = new MeshStandardMaterial({ color: "#f6f1e6", roughness: 0.7 }), piece = new Matrix4();
  const backs = new InstancedMesh(box, wood, COLS), rims = new InstancedMesh(box, rim, COLS * 2 + 1);
  for (let c = 0; c < COLS; c++) {
    backs.setMatrixAt(c, piece.copy(columns[c]).multiply(turn.makeTranslation(0, 0, -0.2)).multiply(turn.makeScale(PX * 1.02, ROWS * PY, 0.2)));
    [1, -1].forEach((s, i) => rims.setMatrixAt(c * 2 + i, piece.copy(columns[c]).multiply(turn.makeTranslation(0, s * (top + 0.16), 0)).multiply(turn.makeScale(PX * 1.02, 0.32, 0.9))));
  }
  rims.setMatrixAt(COLS * 2, piece.copy(columns[0]).multiply(turn.makeTranslation(-PX / 2 - 0.16, 0, 0)).multiply(turn.makeScale(0.32, ROWS * PY + 0.64, 0.9)));
  for (const m of [backs, rims]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); }

  const sky = new HemisphereLight("#ffffff", "#e6e1d8", 2.15), sun = new DirectionalLight("#fffaf2", 1.45);
  sun.position.set(-9, 19, 17); sun.castShadow = true; sun.shadow.mapSize.set(4096, 2048); sun.shadow.radius = 2.5; sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 17, bottom: -15, near: 1, far: 60 }); scene.add(sky, sun, sun.target);

  // What each place shows, what is on its way, and how far the falling half has come (0 to 1).
  type Look = { ch: number; tone: Color };
  const blank: Look = { ch: 0, tone: WALL };
  const cells = Array.from({ length: count }, (_, n) => ({ c: n % COLS, r: (n / COLS) | 0, now: blank, next: blank, way: [] as Look[], t: 1, wait: 0, rest: 0, dirty: true }));
  let frame = 0, last = 0, seen = true, gone = false, step = 0, mouse: { x: number; y: number } | undefined, lean = 0, rise = 0, eyeZ = 60, aimX = 0, aimY = 0, timer = 0;

  /** Programme, programme, chart. The order jumps, so that B.Com., BBA, MBA and Ph.D. follow one another. */
  const picture = (k: number): Look[] => {
    const looks: Look[] = Array.from({ length: count }, () => blank);
    if (k % 3 === 2) {
      const kind = ((k / 3) | 0) % 2, lead = kind ? 4 : 6;
      // Bars two flaps wide, with an empty one between; the white one leads.
      for (let c = 0; c < COLS; c++) {
        if (c % 3 === 2) continue;
        const bar = (c / 3) | 0, s = (bar * 3) / (COLS - 1), part = bar === lead ? 0.93 : kind ? 0.55 + 0.24 * s + 0.1 * Math.sin(bar * 2.1) : 0.42 + 0.46 * s, tall = ROWS - SHOWN + Math.min(SHOWN - 1, Math.round(SHOWN * part));
        for (let r = ROWS - tall; r < ROWS; r++) looks[r * COLS + c] = { ch: 0, tone: bar === lead ? WHITE : PALE };
      }
      return looks;
    }
    const at = first + ((k / 3) | 0) * 2 + (k % 3), { degree, subject } = list[(at * 5) % list.length];
    const put = (text: string, row: number, tone: Color) => [...text].forEach((ch, i) => { looks[row * COLS + 1 + i] = { ch: Math.max(0, CHARS.indexOf(ch)), tone }; });
    put(degree, 0, WHITE); cut(subject, MOST).slice(0, 3).forEach((line, i) => put(line, 1 + i, WALL));
    return looks;
  };
  const some = () => 1 + Math.floor(Math.random() * (CHARS.length - 1));
  const turnTo = (looks: Look[], all: boolean) => cells.forEach((cell, n) => {
    const goal = looks[n], old = cell.way.at(-1) ?? cell.next, same = goal.ch === old.ch && goal.tone === old.tone;
    if (same && !all && Math.random() > 0.16) return;
    // A letter comes after a few others, as on a real board; an empty flap only turns over.
    cell.way = goal.ch || (old.ch && !same) ? [...Array.from({ length: 2 + Math.floor(Math.random() * 4) }, () => ({ ch: some(), tone: Math.random() < 0.5 ? old.tone : goal.tone })), goal] : all && Math.random() < 0.55 ? [{ ch: 0, tone: Math.random() < 0.25 ? PALE : GLINT }, goal] : [goal];
    cell.wait = (cell.c / COLS) * WAVE + (cell.r / ROWS) * 0.35 + Math.random() * 0.12;
  });

  const place = new Matrix4(), tilt = new Matrix4(), round = new Matrix4().makeRotationZ(Math.PI);
  const write = (all = false) => {
    let any = false;
    cells.forEach((cell, n) => {
      if (!cell.dirty && !all) return;
      cell.dirty = false; any = true;
      const moving = cell.t < 1, y = top - (cell.r + 0.5) * PY, angle = cell.t * Math.PI, over = angle > Math.PI / 2;
      const set = (k: number, look: Look, low: boolean, a: number, z: number) => {
        place.copy(columns[cell.c]).multiply(tilt.makeTranslation(0, y, z)); if (a) place.multiply(tilt.makeRotationX(a));
        // Turned round in its own plane, the lower half faces the same way.
        if (low) place.multiply(round);
        const i = n * 3 + k; flaps.setMatrixAt(i, place); flaps.setColorAt(i, look.tone); mark.setXY(i, look.ch, low ? 1 : 0);
      };
      set(0, cell.next, false, 0, 0); set(1, moving ? cell.now : cell.next, true, 0, 0);
      if (moving) set(2, over ? cell.next : cell.now, over, over ? angle - Math.PI : angle, THICK * 1.1);
      else { flaps.setMatrixAt(n * 3 + 2, place.makeScale(0, 0, 0)); }
    });
    if (any) { flaps.instanceMatrix.needsUpdate = true; if (flaps.instanceColor) flaps.instanceColor.needsUpdate = true; mark.needsUpdate = true; }
  };
  const look = () => {
    camera.position.set(aimX + lean * 2.4 - 3.4, aimY + rise * 1.1 - 0.6, eyeZ); camera.lookAt(aimX, aimY, 0); camera.updateMatrixWorld();
  };
  const move = (dt: number) => {
    let busy = false;
    for (const cell of cells) {
      cell.rest = Math.max(0, cell.rest - dt);
      if (cell.wait > 0) { cell.wait -= dt; busy = true; if (cell.t === 1) continue; }
      if (cell.t === 1 && cell.way.length) { cell.now = cell.next; cell.next = cell.way.shift()!; cell.t = 0; }
      if (cell.t < 1) {
        // It tips over slowly and comes down fast; the last one of a row of them takes its time.
        const long = cell.way.length ? FALL : FALL * 2.1;
        cell.t = Math.min(1, cell.t + (dt / long) * (0.35 + 1.9 * cell.t)); cell.dirty = busy = true;
      }
    }
    const lx = mouse?.x ?? 0, ly = mouse?.y ?? 0, k = 1 - Math.exp(-dt * 3);
    if (Math.abs(lx - lean) + Math.abs(ly - rise) > 0.004) { lean += (lx - lean) * k; rise += (ly - rise) * k; busy = true; look(); }
    return busy;
  };
  const draw = (all = false) => { write(all); gl.render(scene, camera); };
  const tick = (t: number) => {
    frame = 0;
    const dt = Math.min(0.05, Math.max(0, last ? (t - last) / 1000 : 0.016)); last = t;
    if (move(dt)) { draw(); ask(); } else last = 0;
  };
  const ask = () => { if (!frame && seen && !gone && !calm.matches) frame = requestAnimationFrame(tick); };

  const fit = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    gl.setPixelRatio(Math.min(2, devicePixelRatio)); gl.setSize(w, h, false);
    // The board runs out of the picture at the right and below; its left end and its top are in it.
    const style = getComputedStyle(stage), left = parseFloat(style.getPropertyValue("--left")) || 0, over = parseFloat(style.getPropertyValue("--over")) || 0;
    const across = COLS / (1 - left), tall = (across * h) / w;
    eyeZ = tall / 2 / Math.tan((FOV * Math.PI) / 360); aimX = COLS / 2 - across / 2; aimY = top + 0.32 + over * across - tall / 2;
    camera.aspect = w / h; camera.updateProjectionMatrix(); look();
  };
  const show = (k: number, now = false) => {
    const looks = picture(k);
    if (now) cells.forEach((cell, n) => { cell.now = cell.next = looks[n]; cell.t = 1; cell.way = []; cell.dirty = true; }); else turnTo(looks, k === 0 || k % 3 === 2 || k % 3 === 0);
  };
  fit(); if (calm.matches) show(0, true); draw(true);
  const ro = new ResizeObserver(() => { fit(); draw(); }); ro.observe(canvas);
  const io = new IntersectionObserver((es) => { seen = es.at(-1)!.isIntersecting; last = 0; ask(); }); io.observe(canvas);
  const area = stage.closest<HTMLElement>("section") ?? stage;
  const follow = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || calm.matches) return;
    const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; mouse = { x: x * 2 - 1, y: 1 - y * 2 };
    // The flaps the mouse goes over turn once.
    const wide = COLS / (1 - (parseFloat(getComputedStyle(stage).getPropertyValue("--left")) || 0)), c = x * wide - (wide - COLS) - 0.5, row = (y * ((wide * r.height) / r.width) - (parseFloat(getComputedStyle(stage).getPropertyValue("--over")) || 0) * wide - 0.32) / PY - 0.5;
    for (const cell of cells) if (!cell.way.length && cell.t === 1 && !cell.rest && (cell.c - c) ** 2 + ((cell.r - row) * 1.5) ** 2 < 3.2) { cell.way = [cell.next]; cell.wait = Math.random() * 0.12; cell.rest = 0.9; }
    ask();
  }, leave = () => { mouse = undefined; ask(); };
  area.addEventListener("pointermove", follow); area.addEventListener("pointerleave", leave);
  const start = () => {
    if (calm.matches || timer) return;
    show(0); ask();
    timer = window.setInterval(() => { if (!seen || document.hidden) return; show(++step); ask(); }, STAYS * 1000);
  };
  const dispose = () => { gone = true; cancelAnimationFrame(frame); clearInterval(timer); ro.disconnect(); io.disconnect(); area.removeEventListener("pointermove", follow); area.removeEventListener("pointerleave", leave); [shape, box, paint, wood, rim, atlas, flaps, backs, rims].forEach((x) => x.dispose()); gl.dispose(); };
  canvas.addEventListener("webglcontextlost", () => { dispose(); canvas.dispatchEvent(new CustomEvent("room-lost")); }, { once: true });
  return { start, dispose, /** For the stills: this picture, at once. */ still: (k: number) => { show(k, true); draw(true); } };
}
