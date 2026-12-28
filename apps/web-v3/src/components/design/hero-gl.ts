/**
 * The hero picture, from sketch to finished piece. One shader draws every bay
 * three ways. The photograph becomes a pencil drawing and a cloth-and-mesh
 * toile; each piece (subjects.ts) goes from its line drawing to a white model
 * to the made object. `--cut` on the stage says where "made" begins; the tape
 * measure (a range input) moves it. Nothing is drawn unless something changed.
 *
 * Without WebGL 2 the stage keeps its CSS version, which follows the same `--cut`.
 */
import { shader } from "./gl";

const frag = (n: number) => `#version 300 es
#define N ${n}
precision highp float;
precision highp sampler2DArray;
uniform sampler2D t;
uniform sampler2DArray s;
uniform vec2 res, scale, offset;
uniform float cut, band, lod, dpr, side;
uniform vec4 lens, bay[N], pic[N];
uniform vec3 paper, wall[N], ground[N];
in vec2 p; out vec4 o;

float hash(vec2 q){ q=fract(q*vec2(123.34,456.21)); q+=dot(q,q+45.32); return fract(q.x*q.y); }
float noise(vec2 q){ vec2 i=floor(q), f=fract(q); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
const vec3 GREY = vec3(.299,.587,.114), INK = vec3(.03,.10,.17), BLUE = vec3(0.,.388,.659);
float lum(vec2 u,float l){ return dot(textureLod(t,u,l).rgb, GREY); }

/* Pencil: hatching in one direction for shade, a second where it is darkest, then the lines. */
vec3 pencil(vec2 px, float s1, float s2, float line){
  float tooth = .72 + .28*noise(px*.85);
  float h1 = abs(fract((px.x+px.y)/7.5 + noise(px*.02)*.6)-.5)*2.;
  float h2 = abs(fract((px.x-px.y*.8)/8.5)-.5)*2.;
  vec3 col = mix(paper, BLUE, smoothstep(.45,.95,h1)*s1*.34*tooth);
  col = mix(col, BLUE, smoothstep(.5,.95,h2)*s2*.3*tooth);
  return mix(col, INK, clamp(line,0.,1.)*.86*tooth);
}
/* A hand never draws a perfectly true line. */
vec2 hand(vec2 px){ return (vec2(noise(px*.03), noise(px*.03+40.))-.5) * 2.4; }

vec3 sketch(vec2 u, vec2 px){
  float a = lum(u,lod+.6), b = lum(u,lod+3.2), c = lum(u,lod+2.2), d = lum(u,lod+5.);
  float fine = smoothstep(.70,.96, a/(b+.03));
  float form = smoothstep(.55,.98, c/(d+.03));
  return pencil(px, 1.-smoothstep(.12,.5,b), 1.-smoothstep(.04,.2,b), 1. - fine*mix(1.,form,.55));
}

vec3 toile(vec2 u, vec2 px){
  float l = lum(u,lod+1.5), s = lum(u,lod+4.);
  vec3 col = mix(vec3(.70,.72,.72), vec3(.985,.985,.97), smoothstep(.02,.85,l));
  // A mesh laid over the picture; light and dark push it up and down, so it follows the form.
  vec2 g = px/21. + vec2((s-.5)*1.4,(s-.5)*3.2);
  vec2 w = fwidth(g), e = abs(fract(g-.5)-.5)/max(w,vec2(1e-4));
  float m = 1.-min(min(e.x,e.y),1.);
  col = mix(col, BLUE, m*.62*(1.-smoothstep(.6,1.6,max(w.x,w.y)*6.)));
  return col;
}

/* One stage of a piece; clear outside its picture. */
vec4 stage(vec2 q, float layer, float l){
  vec2 k = step(vec2(0.),q)*step(q,vec2(1.));
  return textureLod(s, vec3(q,layer), l)*k.x*k.y;
}

void main(){
  vec2 px = p*res/dpr;
  int b = -1;
  for (int i=0;i<N;i++) if (px.x>=bay[i].x && px.x<bay[i].x+bay[i].z && px.y>=bay[i].y && px.y<bay[i].y+bay[i].w) b = i;
  vec4 B = b<0 ? vec4(0.,0.,1.,1.) : bay[b], P = b<0 ? vec4(0.,0.,1.,-1.) : pic[b];
  vec2 u = (px-B.xy)/B.zw*scale+offset;
  vec3 draw, made, done, cloth = toile(u,px);
  if (P.w < 0.) {
    draw = sketch(u + hand(px)/B.zw*scale, px);
    made = cloth;
    done = textureLod(t,u,max(0.,lod-.4)).rgb;
  } else {
    float l = max(0., log2(side/(P.z*dpr))-.3);
    vec2 q = (px-P.xy)/P.z;
    vec4 line = stage(q+hand(px)/P.z, P.w, l), model = stage(q, P.w+1., l), piece = stage(q, P.w+2., l);
    float tone = dot(model.rgb, GREY) + 1. - model.a;
    draw = pencil(px, 1.-smoothstep(.5,.84,tone), 1.-smoothstep(.28,.6,tone), line.a*1.15);
    made = vec3(.985,.985,.97)*(1.-model.a) + model.rgb;
    // The wall behind the piece, and the ground it stands on.
    float up = (B.y+B.w-px.y)/P.z;
    vec3 back = mix(ground[b], wall[b], smoothstep(-.6*dpr,.6*dpr,(up-.2)*P.z*dpr));
    done = back*(1.-piece.a) + piece.rgb;
  }
  float n = noise(px*.012)-.5;
  float edge = p.x - cut - .010*sin(p.y*6.5+cut*9.) - .004*sin(p.y*17.);
  float k2 = smoothstep(-.6,.6, edge*res.x/dpr);
  float k1 = smoothstep(-.05,.05, edge + band + n*.09);
  float d = distance(px, lens.xy) + n*46. + noise(px*.06)*14.;
  float m = (1.-smoothstep(lens.z-10.,lens.z,d))*lens.w;
  made *= 1.-.34*exp(-max(-edge,0.)*res.x/dpr/13.);
  vec3 col = mix(mix(draw,made,k1), done, k2);
  col = mix(col, mix(done,draw,k2), m);
  o = vec4(b<0 ? paper : col, 1.);
}`;

type Stage = HTMLElement;

export function heroPicture(stage: Stage) {
  const img = stage.querySelector<HTMLImageElement>(".hero-photo .hero-img");
  const range = stage.querySelector<HTMLInputElement>("input[type=range]");
  const canvas = stage.querySelector<HTMLCanvasElement>("canvas");
  if (!img || !range || !canvas) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* The tape works with or without WebGL: it only moves --cut. */
  let cut = 0.5, redraw = () => {};
  const thumb = 44;
  /* Under the handle; at either end, just past the edge of the picture, so all of it is drawn or all of it is finished. */
  const place = () => {
    const v = +range.value / 100, w = range.clientWidth || 1, k = 2 * v - 1;
    return (thumb / 2 + v * (w - thumb)) / w + (thumb / 2 / w + 0.016) * Math.sign(k) * k ** 8;
  };
  const set = (c: number) => { cut = c; stage.style.setProperty("--cut", `${(c * 100).toFixed(2)}%`); redraw(); };
  range.disabled = false;
  range.addEventListener("input", () => { intro = 0; set(place()); });
  addEventListener("resize", () => set(place()), { passive: true });

  /* On arrival, once: everything drawn, then everything finished, then back to where the two can be compared. */
  const rest = +range.value;
  let intro = 0;
  const develop = () => {
    const start = performance.now(), id = ++intro || 1;
    intro = id;
    const step = (now: number) => {
      if (intro !== id) return;
      const t = Math.min(1, (now - start) / 3600), a = Math.min(1, t / 0.66), b = Math.max(0, (t - 0.66) / 0.34);
      range.value = String(100 * (1 - a) ** 3 + rest * b * b * (3 - 2 * b));
      set(place());
      if (t < 1) requestAnimationFrame(step);
      else { range.value = String(rest); set(place()); intro = 0; }
    };
    requestAnimationFrame(step);
  };

  const loaded = (i: HTMLImageElement) => (i.complete ? Promise.resolve() : new Promise<void>((ok) => { i.addEventListener("load", () => ok(), { once: true }); i.addEventListener("error", () => ok(), { once: true }); }));
  Promise.all([...stage.querySelectorAll<HTMLImageElement>("img")].map(loaded)).then(async () => {
    const draw = await start(canvas, img, () => cut, stage).catch(() => null);
    if (draw) { redraw = draw; stage.dataset.gl = ""; }
    if (!still && scrollY < innerHeight / 2) develop(); else set(place());
  });
}

async function start(canvas: HTMLCanvasElement, img: HTMLImageElement, cut: () => number, stage: HTMLElement) {
  /* The pieces, three stages each, all brought to one size before anything is drawn. */
  const bays = [...stage.querySelectorAll<HTMLElement>(".hero-photo .bay")];
  const side = innerWidth < 768 ? 448 : 768;
  const model = async (src: string) => { const i = new Image(); i.src = src; await i.decode(); return i; };
  const layers = await Promise.all(bays.filter((b) => b.dataset.model).flatMap((b) => [
    stage.querySelector<HTMLImageElement>(`.hero-sketch [data-bay="${b.dataset.bay}"] img`)!,
    model(b.dataset.model!),
    b.querySelector("img")!,
  ]).map(async (i) => createImageBitmap(await i, { resizeWidth: side, resizeHeight: side, resizeQuality: "high", premultiplyAlpha: "premultiply" })));

  if (layers.some((l) => l.width !== side || l.height !== side)) return null; // the browser could not resize them
  const s = shader(canvas, frag(bays.length));
  if (!s) return null;
  const { gl } = s;
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, gl.createTexture());
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY, Math.floor(Math.log2(side)) + 1, gl.RGBA8, side, side, Math.max(1, layers.length));
  layers.forEach((l, i) => { gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, side, side, 1, gl.RGBA, gl.UNSIGNED_BYTE, l); l.close(); });
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  /* Uploading a canvas copy keeps the texture's size known: the browser may hand over a density-corrected image. */
  const w = Math.min(img.naturalWidth || 1600, 2048), h = Math.round((w * img.naturalHeight) / img.naturalWidth);
  const copy = document.createElement("canvas");
  copy.width = w; copy.height = h;
  copy.getContext("2d")!.drawImage(img, 0, 0, w, h);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, copy);
  gl.generateMipmap(gl.TEXTURE_2D);
  const u = { res: s.at("res"), scale: s.at("scale"), offset: s.at("offset"), cut: s.at("cut"), band: s.at("band"), lod: s.at("lod"), dpr: s.at("dpr"), lens: s.at("lens"), paper: s.at("paper"), side: s.at("side"), bay: s.at("bay"), pic: s.at("pic"), wall: s.at("wall"), ground: s.at("ground") };
  const rgb = (el: Element, name: string) => getComputedStyle(el).getPropertyValue(name).trim().match(/[\da-f]{2}/gi)?.slice(0, 3).map((x) => parseInt(x, 16) / 255) ?? [0.96, 0.96, 0.95];
  gl.uniform1i(s.at("t"), 0); gl.uniform1i(s.at("s"), 1);
  gl.uniform1f(u.side, side);
  gl.uniform3fv(u.paper, rgb(stage, "--paper"));
  gl.uniform3fv(u.wall, bays.flatMap((b) => rgb(b, "--wall")));
  gl.uniform3fv(u.ground, bays.flatMap((b) => rgb(b, "--ground")));

  let dpr = 1, dirty = true, seen = true, frame = 0;
  const lens = { x: 0, y: 0, on: 0, tx: 0, ty: 0, to: 0 };
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 1.75);
    const cw = canvas.clientWidth;
    if (!s.fit(dpr)) return;
    /* Where each bay and its picture are, as the page has laid them out. */
    const at = canvas.getBoundingClientRect(), box = (e: Element) => { const r = e.getBoundingClientRect(); return [r.left - at.left, r.top - at.top, r.width, r.height]; };
    let layer = 0;
    gl.uniform4fv(u.bay, bays.flatMap(box));
    gl.uniform4fv(u.pic, bays.flatMap((b) => { if (!b.dataset.model) return [0, 0, 1, -1]; const [x, y, size] = box(b.querySelector("img")!); layer += 3; return [x, y, size, layer - 3]; }));
    // The photograph has the same crop as its <img>: object-fit cover with its object-position.
    const [fx, fy] = getComputedStyle(img).objectPosition.split(" ").map((x) => parseFloat(x) / 100);
    const [, , pw, ph] = box(img), k = Math.max(pw / w, ph / h), sx = pw / (w * k), sy = ph / (h * k);
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform2f(u.scale, sx, sy);
    gl.uniform2f(u.offset, (1 - sx) * fx, (1 - sy) * fy);
    gl.uniform1f(u.dpr, dpr);
    gl.uniform1f(u.lod, Math.max(0, Math.log2(1 / (k * dpr))));
    gl.uniform1f(u.band, cw < 768 ? 0.2 : 0.14);
    dirty = true; ask();
  };
  const paint = () => {
    frame = 0;
    if (!seen) return;
    const still = Math.abs(lens.to - lens.on) < 0.004 && Math.hypot(lens.tx - lens.x, lens.ty - lens.y) < 0.4;
    if (!still) { lens.x += (lens.tx - lens.x) * 0.16; lens.y += (lens.ty - lens.y) * 0.16; lens.on += (lens.to - lens.on) * 0.12; dirty = true; }
    if (dirty) {
      gl.uniform1f(u.cut, cut());
      gl.uniform4f(u.lens, lens.x, lens.y, 118, lens.on);
      s.draw();
      dirty = false;
    }
    if (!still) ask();
  };
  const ask = () => { if (!frame) frame = requestAnimationFrame(paint); };

  /* A pointer looks through to the other state: the drawing under the photograph, or the photograph under the drawing. */
  if (matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
    const area = canvas.parentElement!;
    area.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      lens.tx = e.clientX - r.left; lens.ty = e.clientY - r.top;
      if (lens.ty > r.height) { lens.to = 0; ask(); return; } // on the tape
      if (lens.on < 0.02) { lens.x = lens.tx; lens.y = lens.ty; }
      lens.to = 1; ask();
    });
    area.addEventListener("pointerleave", () => { lens.to = 0; ask(); });
  }
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); delete stage.dataset.gl; seen = false; });
  new IntersectionObserver((es) => { const e = es.at(-1)!; seen = e.isIntersecting; if (seen) { dirty = true; ask(); } }).observe(canvas);
  new ResizeObserver(size).observe(canvas);
  size();
  return () => { dirty = true; ask(); };
}
