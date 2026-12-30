/**
 * The manuscript, live: a book of bending leaves on a dark table, lit through foliage.
 *
 * A leaf is a sheet that cannot stretch. Its section is a line of fixed length whose direction changes along the way: steep where it
 * comes out of the binding, level further out. Turning it leads those directions over from the right side to the left, the outer edge
 * first at the start and last at the end, the near corner a little before the far one. That is all there is to the bending.
 *
 * A page is painted from the same boxes the HTML pages are set with (folios.ts): paper with photograph and words, foil for the gold, and
 * the engraving by itself, which the material lets grow from its root. Everything is measured in page widths of 1.5; the table is at 0.
 */
import { BufferAttribute, BufferGeometry, CanvasTexture, DirectionalLight, DoubleSide, ExtrudeGeometry, FrontSide, Group, HemisphereLight, Mesh, MeshStandardMaterial, NeutralToneMapping, NoColorSpace, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, RepeatWrapping, Scene, Shape, SpotLight, SRGBColorSpace, WebGLRenderer, type Material, type Texture } from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { chance } from "./botany";
import { PAGE, type Box, type Pixels, type Sheet } from "./leaf-page";
import { specimens } from "./specimens";

const PW = 1.5, PH = 2.1, COVER = 0.045, GUTTER = COVER + 0.03, NX = 48, NZ = 18;
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (k: number) => { const c = clamp(k); return c * c * (3 - 2 * c); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/* ── Paper ─────────────────────────────────────────────────────────── */
/** The direction of a resting right-hand page at a distance from the binding. `corner` lifts its near outer corner. */
const lie = (s: number) => 1.15 * Math.exp(-s / 0.16) - 0.04 * smooth(s / 0.8);
const lifted = (s: number, near: number, corner: number) => corner * clamp((s / PW - 0.7) / 0.3) ** 2 * near ** 7;

type Angle = (s: number, near: number) => number;
/** Lays the points of a sheet: from the binding outwards, row by row from the far edge to the near one. */
function lay(p: Float32Array, angle: Angle, { reach = PW, depth = PH, lift = 0 } = {}) {
  const ds = reach / NX;
  for (let j = 0; j <= NZ; j++) {
    const near = j / NZ, z = (near - 0.5) * depth;
    let x = 0, y = GUTTER + lift;
    for (let i = 0; i <= NX; i++) {
      const k = (j * (NX + 1) + i) * 3, s = i * ds;
      p[k] = x; p[k + 1] = y + 0.004 * Math.sin(near * 9 + s * 2) * (s / PW); p[k + 2] = z;
      const a = angle(s + ds / 2, near); x += Math.cos(a) * ds; y += Math.sin(a) * ds;
    }
  }
}
/** `up`: the side that shows when the sheet lies on the right; otherwise the side that shows on the left. */
function sheetOf(position: BufferAttribute, up: boolean) {
  const g = new BufferGeometry(), uv = new Float32Array((NX + 1) * (NZ + 1) * 2), index: number[] = [];
  for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) { const k = (j * (NX + 1) + i) * 2; uv[k] = up ? i / NX : 1 - i / NX; uv[k + 1] = 1 - j / NZ; }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + NX + 1; if (up) index.push(a, b, b + 1, a, b + 1, a + 1); else index.push(a, b + 1, b, a, a + 1, b + 1); }
  g.setAttribute("position", position); g.setAttribute("uv", new BufferAttribute(uv, 2)); g.setIndex(index); g.computeVertexNormals();
  return g;
}
const points = () => new BufferAttribute(new Float32Array((NX + 1) * (NZ + 1) * 3), 3);

/** The block of leaves under a page: its near, far and outer faces, which show the edges of the sheets. */
function block(side: 1 | -1) {
  const n = 40, top: [number, number][] = [], ds = (PW - 0.004) / n; let x = 0, y = GUTTER - 0.006;
  for (let i = 0; i <= n; i++) { top.push([x, y]); const a = lie(i * ds); x += Math.cos(a) * ds; y += Math.sin(a) * ds; }
  const pos: number[] = [], uv: number[] = [], index: number[] = [], z = PH / 2 - 0.006, tall = Math.max(...top.map((t) => t[1])) - COVER;
  const quad = (a: number[], b: number[], c: number[], d: number[], ua: number[], ub: number[], uc: number[], ud: number[]) => { const o = pos.length / 3; pos.push(...a, ...b, ...c, ...d); uv.push(...ua, ...ub, ...uc, ...ud); index.push(o, o + 1, o + 2, o, o + 2, o + 3); };
  for (const f of [z, -z]) for (let i = 0; i < n; i++) { const [xa, ya] = top[i], [xb, yb] = top[i + 1], out = (k: number) => k * 0.05 * ((i + k) / n); quad([side * (xa + out(0)), COVER, f], [side * (xb + out(1)), COVER, f], [side * xb, yb, f], [side * xa, ya, f], [xa, 0], [xb, 0], [xb, (yb - COVER) / tall], [xa, (ya - COVER) / tall]); }
  const [xe, ye] = top[n]; quad([side * (xe + 0.05), COVER, z], [side * (xe + 0.05), COVER, -z], [side * xe, ye, -z], [side * xe, ye, z], [0, 0], [PH, 0], [PH, (ye - COVER) / tall], [0, (ye - COVER) / tall]);
  const g = new BufferGeometry().setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)).setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2));
  g.setIndex(index); g.computeVertexNormals();
  return g;
}

/* ── Painting ──────────────────────────────────────────────────────── */
const SCALE = 1.5, W = PAGE.w * SCALE, H = PAGE.h * SCALE;
const canvas = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")!] as const; };
/** Lets the browser do what is waiting, between two pieces of the preparation: scrolling and typing never wait for the book. */
const breath = () => new Promise<void>((done) => setTimeout(done));
function words(x: CanvasRenderingContext2D, text: string, [left, top, width]: Box | [number, number, number], font: string, leading: number, colour: string) {
  x.font = font; x.fillStyle = colour; x.textBaseline = "alphabetic";
  let line = "", y = top + leading * 0.78;
  for (const w of text.split(" ")) { const next = line ? `${line} ${w}` : w; if (line && x.measureText(next).width > width) { x.fillText(line, left, y); y += leading; line = w; } else line = next; }
  x.fillText(line, left, y);
}
type Pictures = { photo: Pixels; art: Pixels; corner: Pixels; paper: Pixels };
function gilding(x: CanvasRenderingContext2D, corner: Pixels, at: Sheet["corner"]) {
  x.strokeStyle = "#c7a45a"; x.lineWidth = 2.6; x.strokeRect(26, 26, PAGE.w - 52, PAGE.h - 52); x.lineWidth = 1.1; x.strokeRect(34, 34, PAGE.w - 68, PAGE.h - 68);
  if (!at) return;
  const right = at.endsWith("r"), low = at.startsWith("b"), s = 74;
  x.save(); x.translate(right ? PAGE.w - 40 : 40, low ? PAGE.h - 40 : 40); x.scale(right ? -1 : 1, low ? -1 : 1); x.drawImage(corner, 0, 0, s, s); x.restore();
}
async function paint(s: Sheet, { photo, art, corner, paper }: Pictures) {
  const [face, x] = canvas(W, H); x.scale(SCALE, SCALE);
  x.fillStyle = "#f8f1df"; x.fillRect(0, 0, PAGE.w, PAGE.h);
  x.globalCompositeOperation = "multiply"; x.fillStyle = x.createPattern(paper, "repeat")!; x.save(); x.scale(0.62, 0.62); x.fillRect(0, 0, PAGE.w / 0.62, PAGE.h / 0.62); x.restore();
  // Older towards the edges, where it has been touched.
  const age = x.createRadialGradient(PAGE.w / 2, PAGE.h / 2, PAGE.w * 0.42, PAGE.w / 2, PAGE.h / 2, PAGE.h * 0.68); age.addColorStop(0, "rgba(210,176,118,0)"); age.addColorStop(1, "rgba(196,154,92,.42)"); x.fillStyle = age; x.fillRect(0, 0, PAGE.w, PAGE.h);
  x.globalCompositeOperation = "source-over";
  gilding(x, corner, s.corner);
  const [bx, by, bw, bh] = s.photo.box, k = Math.max(bw / photo.width, bh / photo.height), sw = bw / k, sh = bh / k;
  x.save(); x.shadowColor = "rgba(60,40,14,.4)"; x.shadowBlur = 16; x.shadowOffsetY = 6; x.fillStyle = "#fffdf6"; x.fillRect(bx - 7, by - 7, bw + 14, bh + 14); x.restore();
  x.imageSmoothingQuality = "high"; x.drawImage(photo, (photo.width - sw) * s.photo.at[0], (photo.height - sh) * s.photo.at[1], sw, sh, bx, by, bw, bh);
  if (s.title) words(x, s.title.text, s.title.box, '600 46px "Fraunces Ayurveda", Georgia, serif', 51, "#174b37");
  words(x, s.text.text, s.text.box, '500 26px "Manrope Ayurveda", sans-serif', 39, "#20372b");
  if (s.name) words(x, s.name.text, [...s.name.at, 400], '600 24px "Manrope Ayurveda", sans-serif', 32, "#a65338");

  await breath();
  // Gold by itself: how smooth it is in the green, how metallic in the blue.
  const [foil, f] = canvas(W / 1.5, H / 1.5); f.scale(SCALE / 1.5, SCALE / 1.5); gilding(f, corner, s.corner);
  f.globalCompositeOperation = "source-in"; f.fillStyle = "rgb(0,92,200)"; f.fillRect(0, 0, PAGE.w, PAGE.h); f.globalCompositeOperation = "destination-over"; f.fillStyle = "rgb(0,236,0)"; f.fillRect(0, 0, PAGE.w, PAGE.h);

  await breath();
  const [ink, n] = canvas(W, H); n.scale(SCALE, SCALE); n.imageSmoothingQuality = "high";
  const [ax, ay, aw, ah] = s.art.box, fit = Math.min(aw / art.width, ah / art.height), w = art.width * fit, h = art.height * fit;
  n.drawImage(art, ax + (aw - w) / 2, ay + (ah - h) / 2, w, h);
  return { face, foil, ink };
}
/** The tooth of the paper and the pressed frame, for all pages. */
function relief(paper: Pixels) {
  const [c, x] = canvas(750, 1050); x.fillStyle = "#808080"; x.fillRect(0, 0, 750, 1050);
  x.globalAlpha = 0.9; x.filter = "contrast(3) brightness(.62) grayscale(1)"; x.fillStyle = x.createPattern(paper, "repeat")!; x.fillRect(0, 0, 750, 1050); x.filter = "none"; x.globalAlpha = 1;
  x.shadowColor = "#000"; x.shadowBlur = 5; x.strokeStyle = "#2c2c2c"; x.lineWidth = 3; x.strokeRect(26, 26, 698, 998); x.strokeStyle = "#e8e8e8"; x.lineWidth = 2; x.shadowBlur = 0; x.strokeRect(30, 30, 690, 990);
  return c;
}

/** Paper on which the engraving can grow: `grow` 0 is a blank sheet, 1 the finished plate. */
async function skin(s: Sheet, p: Pictures, bump: Texture, sharp: number) {
  const { face, foil, ink } = await paint(s, p), tex = (c: HTMLCanvasElement, colour: boolean) => { const t = new CanvasTexture(c); t.colorSpace = colour ? SRGBColorSpace : NoColorSpace; t.anisotropy = sharp; return t; };
  const map = tex(face, true), metal = tex(foil, false), plate = tex(ink, true), grow = { value: 0 };
  const m = new MeshStandardMaterial({ map, metalnessMap: metal, roughnessMap: metal, metalness: 1, roughness: 1, bumpMap: bump, bumpScale: 0.9, side: FrontSide, shadowSide: DoubleSide });
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uInk = { value: plate }; shader.uniforms.uGrow = grow; shader.uniforms.uFrom = { value: s.art.from };
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform sampler2D uInk; uniform float uGrow; uniform vec2 uFrom;")
      .replace("#include <map_fragment>", `#include <map_fragment>
        vec4 ink = texture2D(uInk, vMapUv);
        // It comes out of the paper from its root, a little unevenly, as ink takes.
        float way = distance(vMapUv * vec2(.714, 1.), uFrom * vec2(.714, 1.)) + .025 * sin(vMapUv.x * 47.) * sin(vMapUv.y * 39.);
        diffuseColor.rgb = mix(diffuseColor.rgb, ink.rgb, ink.a * smoothstep(way - .02, way + .1, uGrow * .95));`);
  };
  return { m, grow, textures: [map, metal, plate] };
}

/* ── Binding and table ─────────────────────────────────────────────── */
function board(w: number, h: number, x: number) {
  const r = 0.035, a = -w / 2, b = w / 2, c = -h / 2, d = h / 2, s = new Shape();
  s.moveTo(a + r, c); s.lineTo(b - r, c); s.quadraticCurveTo(b, c, b, c + r); s.lineTo(b, d - r); s.quadraticCurveTo(b, d, b - r, d); s.lineTo(a + r, d); s.quadraticCurveTo(a, d, a, d - r); s.lineTo(a, c + r); s.quadraticCurveTo(a, c, a + r, c);
  return new ExtrudeGeometry(s, { depth: COVER - 0.018, bevelEnabled: true, bevelThickness: 0.009, bevelSize: 0.009, bevelSegments: 3, curveSegments: 8 }).rotateX(-Math.PI / 2).translate(x, 0.009, 0);
}
/** The green of the table: brushed, uneven, never one colour. */
function table() {
  const [c, x] = canvas(1024, 1024), r = chance(15); x.fillStyle = "#174b37"; x.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 2600; i++) { const y = r() * 1024, l = r.of(120, 700), a = r.of(-0.02, 0.02), px = r.of(-200, 1024); x.strokeStyle = r() < 0.5 ? `rgba(8,47,37,${r.of(0.05, 0.2)})` : `rgba(58,116,86,${r.of(0.02, 0.09)})`; x.lineWidth = r.of(0.6, 3); for (const oy of [0, 1024, -1024]) { x.beginPath(); x.moveTo(px, y + oy); x.lineTo(px + l, y + oy + a * l); x.stroke(); } }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(3, 2.4); t.anisotropy = 8;
  return t;
}
function edges() {
  const [c, x] = canvas(256, 256), r = chance(21); x.fillStyle = "#e9ddc0"; x.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += r.of(2, 4.4)) { x.strokeStyle = r() < 0.7 ? `rgba(120,88,44,${r.of(0.2, 0.6)})` : "rgba(255,250,232,.8)"; x.lineWidth = r.of(0.6, 1.6); x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(80, y + r.of(-1.6, 1.6), 170, y + r.of(-1.6, 1.6), 256, y); x.stroke(); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(1, 0.45); t.anisotropy = 8;
  return t;
}

/** The corner, the paper, the foliage and the herbarium sheet, then each page's photograph and plate. */
export type Assets = Promise<Pixels[]>;
export type Options = { /** Called when the pages that lie open change, as they start to turn. */ turned?: (spread: number) => void; /** Called once, when it cannot be drawn fast enough. */ slow?: () => void };

export async function manuscript(el: HTMLCanvasElement, sheets: Sheet[], src: Assets, opts: Options = {}) {
  const [corner, paper, foliage, herbarium, ...rest] = await src;
  await Promise.all(['600 46px "Fraunces Ayurveda"', '500 26px "Manrope Ayurveda"', '600 24px "Manrope Ayurveda"'].map((f) => document.fonts.load(f, "Ayurveda")));
  await breath();

  const renderer = new WebGLRenderer({ canvas: el, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = NeutralToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.setClearColor("#082f25");
  const scene = new Scene(), camera = new PerspectiveCamera(26, 2, 0.5, 40), room = new RoomEnvironment(), pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(room, 0.04).texture; scene.environmentIntensity = 0.32; pmrem.dispose(); room.dispose();
  await breath();

  /* Light: the sun through leaves from the upper left, the sky, and a little warmth from the other side */
  const [shade, sx] = canvas(1024, 1024); sx.fillStyle = "#fff"; sx.fillRect(0, 0, 1024, 1024); sx.drawImage(foliage, 0, 0, 1024, 1024); sx.fillStyle = "rgba(255,250,236,.24)"; sx.fillRect(0, 0, 1024, 1024);
  const cookie = new CanvasTexture(shade); cookie.colorSpace = SRGBColorSpace;
  const sun = new SpotLight("#fff0d4", 2.4, 0, 0.76, 0.55, 0); sun.position.set(-2.7, 5.5, -1.5); sun.target.position.set(-0.25, 0, 0.05); sun.map = cookie;
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.near = 2; sun.shadow.camera.far = 12; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.012; sun.shadow.radius = 4;
  const warm = new DirectionalLight("#ffdca8", 0.34); warm.position.set(4, 3, 3);
  scene.add(sun, sun.target, new HemisphereLight("#e8f1e4", "#2c4a3a", 0.85), warm);

  /* Table and binding */
  const top = new Mesh(new PlaneGeometry(26, 20), new MeshStandardMaterial({ map: table(), roughness: 0.82 })); top.rotation.x = -Math.PI / 2; top.receiveShadow = true; scene.add(top);
  await breath();
  const book = new Group(); book.rotation.y = 0.02; scene.add(book);
  const add = <T extends Mesh>(m: T, casts = true) => { m.castShadow = casts; m.receiveShadow = true; book.add(m); return m; };
  const leather = new MeshStandardMaterial({ color: "#5c2f20", roughness: 0.58 }), gilt = new MeshStandardMaterial({ color: "#c7a45a", metalness: 0.9, roughness: 0.35 });
  for (const side of [-1, 1]) { add(new Mesh(board(PW + 0.05, PH + 0.13, side * (PW / 2 + 0.045)), leather)); const line = add(new Mesh(new PlaneGeometry(PW - 0.02, 0.007), gilt), false); line.rotation.x = -Math.PI / 2; line.position.set(side * (PW / 2 + 0.03), COVER + 0.002, PH / 2 + 0.034); }
  add(new Mesh(board(0.16, PH + 0.13, 0), leather));

  /* The leaves that lie still: the blocks, some loose sheets on them, and the two open pages */
  const edge = new MeshStandardMaterial({ map: edges(), roughness: 1, side: DoubleSide }), plain = new MeshStandardMaterial({ color: "#eee3c9", roughness: 0.96, side: DoubleSide }), r = chance(33);
  for (const side of [1, -1] as const) {
    add(new Mesh(block(side), edge));
    for (let i = 4; i > 0; i--) { /* Never above the open page: a sheet that rises through it would hide it. */ const p = points(), bend = -r.of(0, 0.004); lay(p.array as Float32Array, (s, near) => { const a = lie(s) + bend * near; return side > 0 ? a : Math.PI - a; }, { reach: PW + i * 0.009, depth: PH - 0.004 + r.of(-0.01, 0.004), lift: -0.0035 * i }); add(new Mesh(sheetOf(p, side > 0), plain)); }
  }
  const relievo = new CanvasTexture(relief(paper)); relievo.colorSpace = NoColorSpace; relievo.anisotropy = 4;
  const sharp = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const skins: Awaited<ReturnType<typeof skin>>[] = [];
  for (const [i, s] of sheets.entries()) {
    await breath();
    const k = await skin(s, { photo: rest[i * 2], art: rest[i * 2 + 1], corner, paper }, relievo, sharp); skins.push(k);
    // Handed to the graphics card one at a time, and not all of them in the first frame.
    for (const t of k.textures) { await breath(); renderer.initTexture(t); }
  }
  const spreads = sheets.length / 2;
  const right = add(new Mesh(sheetOf(points(), true), skins[1].m)), left = add(new Mesh(sheetOf(points(), false), skins[0].m));
  const settle = (m: Mesh, side: 1 | -1, corner: number) => { const p = m.geometry.getAttribute("position") as BufferAttribute; lay(p.array as Float32Array, (s, near) => { const a = lie(s) + lifted(s, near, corner); return side > 0 ? a : Math.PI - a; }); p.needsUpdate = true; m.geometry.computeVertexNormals(); };
  settle(right, 1, 0.12); settle(left, -1, 0.06);

  /* The leaf that turns: one sheet, a page on either side */
  const shared = points(), front = add(new Mesh(sheetOf(shared, true), skins[1].m)), back = add(new Mesh(sheetOf(shared, false), skins[2].m)); front.visible = back.visible = false; front.frustumCulled = back.frustumCulled = false; back.castShadow = false;
  const bend = (t: number) => {
    lay(shared.array as Float32Array, (s, near) => {
      const q = clamp(t * 1.14 - 0.14 * (1 - near)), u = Math.sin(Math.PI * q), e = clamp(q + u * (0.34 * Math.cos(Math.PI * q) - 0.1) * (s / PW)), a = lie(s) + lifted(s, near, 0.12 * (1 - q));
      return mix(a, Math.PI - lie(s) - lifted(s, near, 0.06 * q), e);
    }, { lift: 0.004 + 0.012 * Math.sin(Math.PI * t) });
    shared.needsUpdate = true; front.geometry.computeVertexNormals();
    const a = front.geometry.getAttribute("normal") as BufferAttribute, b = back.geometry.getAttribute("normal") as BufferAttribute;
    for (let i = 0; i < a.array.length; i++) (b.array as Float32Array)[i] = -a.array[i];
    b.needsUpdate = true;
  };

  /* A ribbon that marks the place */
  {
    const line: [number, number][] = [[-0.5, GUTTER + 0.05], [0.4, GUTTER + 0.05], [PH / 2 - 0.02, GUTTER + 0.045], [PH / 2 + 0.05, COVER + 0.03], [PH / 2 + 0.11, 0.03], [PH / 2 + 0.24, 0.012], [PH / 2 + 0.42, 0.016]], pos: number[] = [], index: number[] = [], uv: number[] = [];
    line.forEach(([z, y], i) => { const x = 0.012 + Math.max(0, i - 2) ** 1.6 * 0.02; pos.push(x - 0.028, y, z, x + 0.028, y, z); uv.push(0, i, 1, i); if (i) { const o = i * 2; index.push(o - 2, o, o + 1, o - 2, o + 1, o - 1); } });
    const g = new BufferGeometry().setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)).setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2)); g.setIndex(index); g.computeVertexNormals();
    add(new Mesh(g, new MeshStandardMaterial({ color: "#a65338", roughness: 0.6, side: DoubleSide })));
  }
  await breath();
  const around = specimens(herbarium); scene.add(around.all);
  await breath();

  /* ── State ── */
  let open = 0, clock = 0;
  /** `t` goes from 0, on the right, to 1, on the left; `to` is where it is going, `hand` while a pointer holds it. */
  let turn: { from: number; next: number; dir: 1 | -1; t: number; to: number; speed: number; hand: boolean } | undefined;
  const queue: (1 | -1)[] = [];
  const growing = new Set<number>([0, 1]);
  const aim = { x: 0, y: 0 }, now = { x: 0, y: 0 };
  let gone = 0, away = 0;

  function begin(dir: 1 | -1, hand = false) {
    if (turn) { if (!hand && queue.length < 2) queue.push(dir); return false; }
    const next = (open + dir + spreads) % spreads;
    turn = { from: open, next, dir, t: dir > 0 ? 0 : 1, to: dir > 0 ? 1 : 0, speed: 0, hand };
    const [stay, come] = dir > 0 ? [open, next] : [next, open];
    // Under the leaf lie the right page of where it goes and the left page of where it was, or the other way round.
    front.material = skins[stay * 2 + 1].m; back.material = skins[come * 2].m; right.material = skins[come * 2 + 1].m; left.material = skins[stay * 2].m;
    for (const i of [next * 2, next * 2 + 1]) { skins[i].grow.value = 0; growing.delete(i); }
    front.visible = back.visible = true; bend(turn.t);
    if (!hand) opts.turned?.(next);
    return true;
  }
  function finish() {
    const { from, next, dir, to } = turn!, done = (dir > 0) === (to === 1);
    if (done) { open = next; for (const i of [next * 2, next * 2 + 1]) growing.add(i); } else { open = from; }
    left.material = skins[open * 2].m; right.material = skins[open * 2 + 1].m; front.visible = back.visible = false; turn = undefined;
    const q = queue.shift(); if (q) begin(q);
  }

  function step(dt: number) {
    clock += dt;
    if (turn && !turn.hand) {
      // It is lifted, carried over and let down: speed follows the distance left, up to a limit.
      const left = turn.to - turn.t, want = Math.sign(left) * Math.min(0.78, 0.1 + Math.abs(left) * 2.6, 0.16 + Math.abs(turn.t - (1 - turn.to)) * 3.2);
      turn.speed += (want - turn.speed) * (1 - Math.exp(-dt * 7)); turn.t = clamp(turn.t + turn.speed * dt);
      const half = turn.dir > 0 ? turn.t : 1 - turn.t; if (half > 0.45 && turn.to === (turn.dir > 0 ? 1 : 0)) { growing.add(turn.next * 2); growing.add(turn.next * 2 + 1); }
      bend(turn.t);
      if (Math.abs(turn.to - turn.t) < 0.0015) finish();
    }
    for (const i of growing) { const g = skins[i].grow; g.value = Math.min(1.25, g.value + dt * 0.44); if (g.value >= 1.25) growing.delete(i); }
    const k = 1 - Math.exp(-dt * 2.8); now.x += (aim.x - now.x) * k; now.y += (aim.y - now.y) * k; away += (gone - away) * (1 - Math.exp(-dt * 6));
    around.breathe(clock);
    // The branches outside the window move a little, and their shadow with them.
    sun.position.set(-2.7 + Math.sin(clock * 0.31) * 0.1, 5.5, -1.5 + Math.sin(clock * 0.23 + 1) * 0.1);
    look();
  }

  /* ── Frame ── */
  let size = { w: 0, h: 0 }, ratio = clamp(devicePixelRatio, 1, 2), dist = 6;
  /** Where the middle of the book is, and half its width, in css pixels. */
  const spot = { x: 0, half: 1 };
  function look() {
    const up = 1.13 - now.y * 0.045 - away * 0.3, turnBy = now.x * 0.075, d = dist * (1 + away * 0.16);
    camera.position.set(Math.sin(turnBy) * Math.cos(up) * d, Math.sin(up) * d, Math.cos(turnBy) * Math.cos(up) * d); camera.lookAt(0, 0.08, 0.03 + away * 0.25);
  }
  function fit() {
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
    size = { w, h };
    // The book takes 57 of 100 parts of the width, its near edge a little more and its far one less, unless the page is too low for that.
    const seen = Math.max((2 * PW + 0.12) / 0.545, (2.55 * w) / h), share = (2 * PW + 0.12) / seen, middle = 1 - 0.05 - share / 2;
    dist = (seen * h) / w / 2 / Math.tan((camera.fov * Math.PI) / 360);
    camera.aspect = w / h; camera.setViewOffset(w, h, (0.5 - middle) * w, 0, w, h); camera.updateProjectionMatrix();
    spot.x = middle * w; spot.half = (share * w) / 2;
    renderer.setPixelRatio(ratio); renderer.setSize(w, h, false);
    look();
  }

  /* ── Running ── */
  let on = false, raf = 0, last = 0, warmup = 0, since = 0, frames = 0, lost = false;
  function judge(ms: number) {
    if (warmup++ < 12 || ms > 1200) return;
    since += ms; frames++; if (since < 900) return;
    const mean = since / frames; since = frames = 0;
    if (mean > 60 && ratio <= 1) { on = false; opts.slow?.(); return; }
    if (mean > 25 && ratio > 1) { ratio = Math.max(1, Math.round(ratio * 0.78 * 100) / 100); fit(); }
  }
  function tick(t: number) {
    raf = 0; const took = last ? t - last : 16; last = t;
    step(Math.min(0.05, took / 1000)); renderer.render(scene, camera); judge(took);
    if (on) raf = requestAnimationFrame(tick);
  }
  el.addEventListener("webglcontextlost", (e) => { e.preventDefault(); if (!lost) { lost = true; on = false; opts.slow?.(); } });
  fit(); step(0.001);
  for (const t of [cookie, relievo, top.material.map!, edge.map!]) { await breath(); renderer.initTexture(t); }
  await renderer.compileAsync(scene, camera); await breath();
  renderer.render(scene, camera);

  return {
    fit,
    get open() { return turn && !turn.hand ? turn.next : open; },
    get busy() { return !!turn; },
    turn: (dir: 1 | -1) => begin(dir),
    run(go: boolean) { if (go === on || lost) return; on = go; if (on) { last = 0; raf ||= requestAnimationFrame(tick); } else { cancelAnimationFrame(raf); raf = 0; } },
    /** The pointer, -1 to 1 from the middle of the hero. */
    point(x: number, y: number) { aim.x = x; aim.y = y; },
    /** How far the hero has been scrolled away, 0 to 1. */
    leave(k: number) { gone = k; },
    /** Which page is at a place in the canvas: 1 right, -1 left, 0 none. */
    page(x: number, y: number): 1 | -1 | 0 { return Math.abs(x - spot.x) > spot.half || y < size.h * 0.07 || y > size.h * 0.95 ? 0 : x > spot.x ? 1 : -1; },
    /** Takes hold of a page, moves it with the pointer by css pixels, and lets it go. */
    grab: (dir: 1 | -1) => begin(dir, true),
    drag(dx: number) { if (!turn?.hand) return; const k = clamp((turn.dir > 0 ? -dx : dx) / (spot.half * 1.7)); turn.t = turn.dir > 0 ? k : 1 - k; bend(turn.t); },
    drop(over?: boolean) { if (!turn?.hand) return; const k = turn.dir > 0 ? turn.t : 1 - turn.t, go = over ?? k > 0.28; turn.hand = false; turn.to = go === turn.dir > 0 ? 1 : 0; if (go) opts.turned?.(turn.next); },
    dispose() {
      on = false; cancelAnimationFrame(raf);
      scene.traverse((o) => { const m = o as Mesh; if (!m.isMesh) return; m.geometry.dispose(); for (const x of [m.material].flat() as Material[]) { const s = x as MeshStandardMaterial; s.map?.dispose(); x.dispose(); } });
      for (const s of skins) { s.textures.forEach((t) => t.dispose()); s.m.dispose(); }
      relievo.dispose(); cookie.dispose(); scene.environment?.dispose(); renderer.dispose(); renderer.forceContextLoss();
    },
  };
}
export type Manuscript = Awaited<ReturnType<typeof manuscript>>;
