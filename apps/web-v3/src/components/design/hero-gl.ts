/**
 * The hero picture, from sketch to photograph. One shader draws the real photo
 * three ways: as a pencil drawing, as a cloth-and-mesh toile, and as itself.
 * `--cut` on the stage says where the finished photograph begins; the tape
 * measure (a range input) moves it. Nothing is drawn unless something changed.
 *
 * Without WebGL 2 the stage keeps its CSS version, which follows the same `--cut`.
 */
const VERT = `#version 300 es
in vec2 a; out vec2 p;
void main(){ p = vec2(a.x*.5+.5, .5-a.y*.5); gl_Position = vec4(a,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D t;
uniform vec2 res, scale, offset;
uniform float cut, band, lod, dpr;
uniform vec4 lens;
uniform vec3 paper;
in vec2 p; out vec4 o;

float hash(vec2 q){ q=fract(q*vec2(123.34,456.21)); q+=dot(q,q+45.32); return fract(q.x*q.y); }
float noise(vec2 q){ vec2 i=floor(q), f=fract(q); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float lum(vec2 u,float l){ return dot(textureLod(t,u,l).rgb, vec3(.299,.587,.114)); }

const vec3 INK = vec3(.03,.10,.17), BLUE = vec3(0.,.388,.659);

vec3 sketch(vec2 u, vec2 px){
  // A hand never draws a perfectly true line.
  u += (vec2(noise(px*.03), noise(px*.03+40.))-.5) * 2.4 * dpr / res * scale;
  float a = lum(u,lod+.6), b = lum(u,lod+3.2), c = lum(u,lod+2.2), d = lum(u,lod+5.);
  float fine = smoothstep(.70,.96, a/(b+.03));
  float form = smoothstep(.55,.98, c/(d+.03));
  float line = 1. - fine*mix(1.,form,.55);
  float tooth = .72 + .28*noise(px*.85);
  vec3 col = paper;
  // Hatching: one direction for shade, a second where it is darkest.
  float h1 = abs(fract((px.x+px.y)/7.5 + noise(px*.02)*.6)-.5)*2.;
  float h2 = abs(fract((px.x-px.y*.8)/8.5)-.5)*2.;
  float s1 = (1.-smoothstep(.12,.5,b)), s2 = (1.-smoothstep(.04,.2,b));
  col = mix(col, BLUE, smoothstep(.45,.95,h1)*s1*.34*tooth);
  col = mix(col, BLUE, smoothstep(.5,.95,h2)*s2*.3*tooth);
  col = mix(col, INK, clamp(line,0.,1.)*.86*tooth);
  return col;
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

void main(){
  vec2 px = p*res/dpr, u = p*scale+offset;
  float n = noise(px*.012)-.5;
  float edge = p.x - cut - .010*sin(p.y*6.5+cut*9.) - .004*sin(p.y*17.);
  float k2 = smoothstep(-.6,.6, edge*res.x/dpr);
  float k1 = smoothstep(-.05,.05, edge + band + n*.09);
  float d = distance(px, lens.xy) + n*46. + noise(px*.06)*14.;
  float m = (1.-smoothstep(lens.z-10.,lens.z,d))*lens.w;
  vec3 photo = texture(t,u).rgb;
  vec3 draw = sketch(u,px);
  vec3 made = toile(u,px) * (1.-.34*exp(-max(-edge,0.)*res.x/dpr/13.));
  vec3 col = mix(mix(draw,made,k1), photo, k2);
  col = mix(col, mix(photo,draw,k2), m);
  o = vec4(col,1.);
}`;

type Stage = HTMLElement;

export function heroPicture(stage: Stage) {
  const img = stage.querySelector<HTMLImageElement>(".hero-photo img");
  const range = stage.querySelector<HTMLInputElement>("input[type=range]");
  const canvas = stage.querySelector<HTMLCanvasElement>("canvas");
  if (!img || !range || !canvas) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* The tape works with or without WebGL: it only moves --cut. */
  let cut = 0.5, redraw = () => {};
  const thumb = 44;
  const place = () => { const v = +range.value / 100, w = range.clientWidth || 1; return (thumb / 2 + v * (w - thumb)) / w; };
  const set = (c: number) => { cut = c; stage.style.setProperty("--cut", `${(c * 100).toFixed(2)}%`); redraw(); };
  range.disabled = false;
  range.addEventListener("input", () => { intro = 0; set(place()); });
  addEventListener("resize", () => set(place()), { passive: true });

  /* On arrival the photograph is developed from the drawing, once. */
  const rest = +range.value;
  let intro = 0;
  const develop = () => {
    const start = performance.now(), id = ++intro || 1;
    intro = id;
    const step = (now: number) => {
      if (intro !== id) return;
      const t = Math.min(1, (now - start) / 1900), e = 1 - (1 - t) ** 3;
      range.value = String(100 - (100 - rest) * e);
      set(place());
      if (t < 1) requestAnimationFrame(step);
      else { range.value = String(rest); set(place()); intro = 0; }
    };
    requestAnimationFrame(step);
  };

  const ready = img.complete && img.naturalWidth ? Promise.resolve() : new Promise<void>((ok) => img.addEventListener("load", () => ok(), { once: true }));
  ready.then(() => {
    const draw = start(canvas, img, () => cut, stage);
    if (draw) { redraw = draw; stage.dataset.gl = ""; }
    if (!still && scrollY < innerHeight / 2) develop(); else set(place());
  });
}

function start(canvas: HTMLCanvasElement, img: HTMLImageElement, cut: () => number, stage: HTMLElement) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn("hero:", gl.getProgramInfoLog(prog)); return null; }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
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
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const u = { res: U("res"), scale: U("scale"), offset: U("offset"), cut: U("cut"), band: U("band"), lod: U("lod"), dpr: U("dpr"), lens: U("lens"), paper: U("paper") };
  const rgb = getComputedStyle(stage).getPropertyValue("--paper").trim().match(/[\da-f]{2}/gi)?.map((x) => parseInt(x, 16) / 255) ?? [0.96, 0.96, 0.95];
  gl.uniform3f(u.paper, rgb[0], rgb[1], rgb[2]);

  let dpr = 1, dirty = true, seen = true, frame = 0;
  const lens = { x: 0, y: 0, on: 0, tx: 0, ty: 0, to: 0 };
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 1.75);
    const cw = canvas.clientWidth, ch = canvas.clientHeight;
    if (!cw || !ch) return;
    canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    // The same crop as the <img>: object-fit cover with its object-position.
    const [fx, fy] = getComputedStyle(img).objectPosition.split(" ").map((x) => parseFloat(x) / 100);
    const k = Math.max(cw / w, ch / h), sx = cw / (w * k), sy = ch / (h * k);
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform2f(u.scale, sx, sy);
    gl.uniform2f(u.offset, (1 - sx) * fx, (1 - sy) * fy);
    gl.uniform1f(u.dpr, dpr);
    gl.uniform1f(u.lod, Math.max(0, Math.log2(1 / k)));
    gl.uniform1f(u.band, cw < 768 ? 0.2 : 0.15);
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
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      dirty = false;
    }
    if (!still) ask();
  };
  const ask = () => { if (!frame) frame = requestAnimationFrame(paint); };

  /* A pointer looks through to the other state: the drawing under the photograph, or the photograph under the drawing. */
  if (matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
    canvas.addEventListener("pointermove", (e) => {
      lens.tx = e.offsetX; lens.ty = e.offsetY;
      if (lens.on < 0.02) { lens.x = lens.tx; lens.y = lens.ty; }
      lens.to = 1; ask();
    });
    canvas.addEventListener("pointerleave", () => { lens.to = 0; ask(); });
  }
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); delete stage.dataset.gl; seen = false; });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { dirty = true; ask(); } }).observe(canvas);
  new ResizeObserver(size).observe(canvas);
  size();
  return () => { dirty = true; ask(); };
}
