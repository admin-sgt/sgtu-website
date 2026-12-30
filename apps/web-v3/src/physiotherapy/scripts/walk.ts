/**
 * The hero's walkers. One film carries four panels: bone and muscle above, their mattes below. Both were
 * rendered from one camera, so a line drawn anywhere across the picture has skeletons on its left and the
 * same bodies in muscle on its right. The canvas is clear around them, which is how they pass in front of
 * the title. Without WebGL, or with reduced motion, the still picture stays.
 */
const stage = document.querySelector<HTMLElement>("[data-walk]")!;
const canvas = stage.querySelector("canvas")!;
const slider = stage.querySelector<HTMLInputElement>("[data-line]")!;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;

const vertex = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}";
const fragment = `precision mediump float;varying vec2 v;uniform sampler2D film;uniform float line;uniform vec2 px;
const vec3 drape=vec3(24.,74.,69.)/255.;
void main(){
  vec2 uv=clamp(v,px,1.-px);float m=step(line,v.x);
  vec2 at=vec2((uv.x+m)*.5,uv.y*.5);
  vec3 c=texture2D(film,at).rgb;float a=texture2D(film,at+vec2(0.,.5)).r;
  a=smoothstep(.02,.98,a);
  gl_FragColor=vec4(max(c-(1.-a)*drape,0.)*step(.004,a),a);
}`;

function start(gl: WebGLRenderingContext) {
  const make = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const program = gl.createProgram()!;
  gl.attachShader(program, make(gl.VERTEX_SHADER, vertex));
  gl.attachShader(program, make(gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, "p"); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
  const uLine = gl.getUniformLocation(program, "line");

  const film = Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true, preload: "auto", src: innerWidth * devicePixelRatio < 1000 || innerWidth < 600 ? stage.dataset.small! : stage.dataset.walk! });
  let line = 0.5, want = 0.5, seen = true, frame = 0;

  /** Where the line stands across the stage, 0 to 1, put into the canvas, which is wider than the stage. */
  const across = (x: number) => { const s = stage.getBoundingClientRect(), c = canvas.getBoundingClientRect(); return (s.left + x * s.width - c.left) / c.width; };
  const draw = () => {
    frame = 0;
    line += (want - line) * 0.14;
    stage.style.setProperty("--line", `${line * 100}%`);
    if (film.readyState >= 2) {
      gl.uniform1f(uLine, across(line));
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, film);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      stage.classList.add("ready");
    }
    if (seen) frame = requestAnimationFrame(draw);
  };
  const wake = () => { if (!frame) frame = requestAnimationFrame(draw); };
  const run = () => { if (seen) film.play().catch(() => {}); else film.pause(); wake(); };

  film.addEventListener("loadeddata", () => {
    canvas.width = film.videoWidth / 2; canvas.height = film.videoHeight / 2;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(gl.getUniformLocation(program, "px"), 1.5 / canvas.width, 1.5 / canvas.height);
    run();
  }, { once: true });

  const set = (x: number) => { want = Math.min(0.98, Math.max(0.02, x)); slider.value = String(Math.round(want * 100)); wake(); };
  slider.addEventListener("input", () => { want = Number(slider.value) / 100; wake(); });
  const follow = (e: PointerEvent) => { const s = stage.getBoundingClientRect(); set((e.clientX - s.left) / s.width); };
  stage.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" || stage.hasPointerCapture(e.pointerId)) follow(e); });
  stage.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") { stage.setPointerCapture(e.pointerId); follow(e); } });

  new IntersectionObserver(([e]) => { seen = e!.isIntersecting; run(); }).observe(stage);
  stage.classList.add("live");
}

if (!calm && !saver) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (gl) start(gl);
}

export {};
