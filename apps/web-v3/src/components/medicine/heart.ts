/**
 * The heart, live: the only 3D of the page.
 *
 * The form is that of a real heart, from BodyParts3D (see media/schools/medicine/heart/LICENSE.txt), kept in heart.bin: positions in 16
 * bits, normals, and baked beside them how much of the sky each point sees and whether the main light reaches it. A point also knows what
 * it belongs to: 0 ventricles, 1 atria, 2 aorta and its branches, 3 pulmonary arteries, 4 great veins, 5 pulmonary veins, 6 coronary
 * arteries, 7 cardiac veins.
 *
 * It beats as a heart does, not by growing and shrinking: the atria draw in first; then the ventricles narrow, wring themselves about
 * their axis and pull their base down towards the apex; the great arteries swell with the blood that leaves, and settle slowly.
 *
 * heart-still.webp is the same heart in the same light at the moment 0, so the canvas can take its place unnoticed.
 */
import { BufferAttribute, BufferGeometry, DoubleSide, Mesh, PerspectiveCamera, Scene, ShaderMaterial, WebGLRenderer } from "three";
import { BEAT } from "./beat";

const vertex = /* glsl */ `
uniform float beat;
attribute vec4 outward;
attribute vec4 baked;
varying vec3 vRest, vNormal, vView;
varying vec2 vBaked;
flat varying float vKind;
const vec3 BASE = vec3(-0.096, -0.068, -0.11), AXIS = vec3(0.685, -0.795, 0.494), RA = vec3(-0.56, -0.178, 0.055), LA = vec3(-0.096, -0.07, -0.26);
void main() {
  vec3 p = position * 2.4, n = normalize(outward.xyz);
  float kind = floor(baked.z * 255.0 + 0.5), f = beat;
  float atria = exp(-pow((f - 0.2) / 0.055, 2.0)), squeeze = smoothstep(0.28, 0.44, f) * (1.0 - smoothstep(0.52, 0.76, f)), pulse = smoothstep(0.33, 0.43, f) * (1.0 - smoothstep(0.45, 0.95, f));
  // It stands beside photographs and must not outdo them: the movement is a little over half of a real one.
  atria *= 0.55; squeeze *= 0.55; pulse *= 0.55;
  vec3 d = p - BASE, u = normalize(AXIS);
  float t = dot(d, AXIS) / dot(AXIS, AXIS), w = smoothstep(-0.18, 0.22, t);
  vec3 q = d - AXIS * t;
  float turn = 0.17 * squeeze * (t - 0.35) * w, drop = t >= 0.0 ? 1.0 - min(1.0, t) : exp(t * 2.2);
  vec3 o = p + (q * cos(turn) + cross(u, q) * sin(turn)) * (1.0 - 0.125 * squeeze * w) - q + AXIS * 0.085 * squeeze * drop;
  vec3 e = p - RA; o -= e * exp(-dot(e, e) / 0.16) * (1.0 - w) * 0.11 * atria;
  e = p - LA; o -= e * exp(-dot(e, e) / 0.16) * (1.0 - w) * 0.11 * atria;
  if (kind > 1.5 && kind < 3.5) o += n * 0.018 * pulse;
  vec4 seen = modelViewMatrix * vec4(o, 1.0);
  vRest = p; vNormal = mat3(modelViewMatrix) * n; vView = seen.xyz; vBaked = baked.xy; vKind = kind;
  gl_Position = projectionMatrix * seen;
}`;

const fragment = /* glsl */ `
precision highp float;
uniform mat3 turned;
varying vec3 vRest, vNormal, vView;
varying vec2 vBaked;
flat varying float vKind;
const vec3 BASE = vec3(-0.096, -0.068, -0.11), AXIS = vec3(0.685, -0.795, 0.494);

float hash(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zxy + 31.32); return fract((p.x + p.y) * p.z); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
/* The fibres of the muscle run obliquely round the ventricles; the vessels are smooth. */
float relief(vec3 p) {
  if (vKind < 1.5) {
    vec3 a = normalize(vec3(0.86, 0.5, -0.1)), b = normalize(vec3(0.5, -0.82, 0.28)), c = normalize(cross(a, b)), q = vec3(dot(p, a), dot(p, b), dot(p, c));
    return 0.66 * noise(q * vec3(6.0, 44.0, 13.0)) + 0.34 * noise(q * vec3(13.0, 92.0, 27.0));
  }
  return vKind < 5.5 ? 0.4 * noise(p * 40.0) : 0.0;
}
vec3 colour() {
  if (vKind < 0.5) return vec3(0.27, 0.0105, 0.021);
  if (vKind < 1.5) return vec3(0.215, 0.0115, 0.025);
  if (vKind < 2.5) return vec3(0.36, 0.04, 0.036);
  if (vKind < 3.5) return vec3(0.175, 0.03, 0.058);
  if (vKind < 4.5) return vec3(0.036, 0.052, 0.115);
  if (vKind < 5.5) return vec3(0.27, 0.03, 0.04);
  if (vKind < 6.5) return vec3(0.5, 0.028, 0.03);
  return vec3(0.05, 0.034, 0.09);
}
float gloss(float nh, float r) { float a = r * r, a2 = a * a, d = nh * nh * (a2 - 1.0) + 1.0; return a2 / (3.14159265 * d * d); }

vec3 V, N, C; float nv, occ, inside;
/* Red light travels further in flesh than blue: it wraps round the form, and that is what makes it look alive. */
vec3 lit(vec3 L, vec3 I, float shine, float clear) {
  L = normalize(L);
  float nl = dot(N, L); vec3 wrap = vec3(0.42, 0.14, 0.12), H = normalize(L + V);
  float nh = clamp(dot(N, H), 0.0, 1.0), vh = clamp(dot(V, H), 0.0, 1.0), fz = 0.04 + 0.96 * pow(1.0 - vh, 5.0);
  float s = (gloss(nh, 0.27) * 0.32 + gloss(nh, 0.5) * 0.3) * fz * clamp(nl, 0.0, 1.0) * shine * (1.0 - inside) / (4.0 * max(0.25, nv));
  vec3 d = pow(clamp((nl + wrap) / (1.0 + wrap), 0.0, 1.0), vec3(1.25)), through = mix(vec3(0.22, 0.12, 0.12), vec3(1.0), clear);
  return I * (C * d / 1.6 + s * 2.0) * (0.2 + 0.8 * occ) * through;
}
void main() {
  float muscle = step(vKind, 1.5), h = relief(vRest), e = 0.004;
  vec3 slope = vec3(relief(vRest + vec3(e, 0, 0)), relief(vRest + vec3(0, e, 0)), relief(vRest + vec3(0, 0, e))) - h;
  inside = gl_FrontFacing ? 0.0 : 1.0;
  V = normalize(-vView);
  N = normalize(normalize(vNormal) - turned * slope / e * mix(0.002, 0.0075, muscle)); if (inside > 0.5) N = -N;
  nv = clamp(dot(N, V), 0.02, 1.0);
  C = colour() * (0.72 + 0.4 * h + 0.34 * noise(vRest * 5.0));
  if (muscle > 0.5) { // a little fat along the groove between atria and ventricles
    float t = dot(vRest - BASE, AXIS) / dot(AXIS, AXIS);
    C = mix(C, vec3(0.4, 0.16, 0.07), 0.2 * smoothstep(0.62, 0.86, noise(vRest * 9.0 + vec3(4, 0, 0))) * exp(-pow((t - 0.03) / 0.15, 2.0)));
  }
  occ = pow(max(vBaked.x, 0.0001), 1.35);
  vec3 c = lit(vec3(-0.55, 0.62, 0.72), vec3(2.75, 2.45, 2.3), 1.0, vBaked.y) + lit(vec3(0.75, 0.1, 0.55), vec3(0.2, 0.26, 0.4), 0.3, 1.0)
         + lit(vec3(0.8, 0.35, -0.62), vec3(0.3, 1.9, 2.5), 0.5, 1.0) + lit(vec3(-0.9, -0.05, -0.45), vec3(0.22, 0.6, 1.25), 0.45, 1.0);
  float up = 0.5 + 0.5 * N.y, rim = pow(1.0 - nv, 3.0);
  c += C * (vec3(0.1, 0.13, 0.24) + vec3(0.12, 0.16, 0.24) * up) * occ * 0.9;
  c += vec3(0.11 * (0.4 + 0.6 * vBaked.x) * (vKind < 2.5 || vKind > 4.5 ? 1.0 : 0.4), 0.016, 0.03) * rim;
  c *= 1.08 * mix(1.0, 0.28, inside);
  c = clamp(c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);
  gl_FragColor = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
}`;

export type Heart = { run(on: boolean): void; point(x: number, y: number): void; leave(share: number): void; fit(): void; dispose(): void };

/** `slow` is called when this machine cannot keep up, or the graphics are taken away. */
export async function heart(canvas: HTMLCanvasElement, url: string, slow: () => void): Promise<Heart> {
  const file = await fetch(url); if (!file.ok) throw new Error("The heart did not arrive");
  const data = await file.arrayBuffer(), [points, faces] = new Uint32Array(data, 0, 2), form = new BufferGeometry();
  /** Three bytes a point in the file, four in the graphics memory, which likes them better. */
  const four = (from: Int8Array | Uint8Array, to: Int8Array | Uint8Array) => { for (let i = 0; i < points; i++) for (let k = 0; k < 3; k++) to[i * 4 + k] = from[i * 3 + k]; return to; };
  let at = 8;
  form.setAttribute("position", new BufferAttribute(new Int16Array(data, at, points * 3), 3, true)); at += points * 6;
  form.setIndex(new BufferAttribute(new Uint16Array(data, at, faces * 3), 1)); at += faces * 6;
  form.setAttribute("outward", new BufferAttribute(four(new Int8Array(data, at, points * 3), new Int8Array(points * 4)), 4, true)); at += points * 3;
  form.setAttribute("baked", new BufferAttribute(four(new Uint8Array(data, at, points * 3), new Uint8Array(points * 4)), 4, true));

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setClearColor(0, 0);
  // The same camera as the still picture's.
  const scene = new Scene(), camera = new PerspectiveCamera(26, 1, 1, 20); camera.position.set(0, 0.18, 6.6);
  const look = new ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms: { beat: { value: 0 }, turned: { value: camera.normalMatrix.clone() } }, side: DoubleSide });
  const mesh = new Mesh(form, look); mesh.frustumCulled = false; scene.add(mesh);

  let sharpness = Math.min(devicePixelRatio, 2), frame = 0, on = false, x = 0, y = 0, toX = 0, toY = 0, gone = 0, toGone = 0, last = 0, spent = 0, frames = 0, start = performance.now();
  const fit = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setPixelRatio(sharpness); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  const draw = (now: number) => {
    const t = now / 1000, by = Math.min(0.1, (now - last) / 1000), ease = 1 - Math.exp(-by * 4), come = Math.min(1, (now - start) / 2500);
    x += (toX - x) * ease; y += (toY - y) * ease; gone += (toGone - gone) * ease;
    look.uniforms.beat.value = (t / BEAT) % 1;
    mesh.rotation.set(0.06 + y * 0.1 + gone * 0.22, -0.24 + come * (x * 0.12 + Math.sin(t * 0.32) * 0.06) + gone * 0.75, 0);
    mesh.updateMatrixWorld(); look.uniforms.turned.value.setFromMatrix4(mesh.matrixWorld);
    renderer.render(scene, camera);
  };
  const step = (now: number) => {
    const took = now - last;
    // The first frames, and those after a pause, say nothing about the machine.
    if (took < 250 && ++frames > 20) { spent += took; if (frames === 80) { const mean = spent / 60; if (mean > 36) { if (sharpness > 1) { sharpness = 1; fit(); } else { slow(); return; } } frames = 20; spent = 0; } }
    draw(now); last = now; frame = on ? requestAnimationFrame(step) : 0;
  };
  canvas.addEventListener("webglcontextlost", slow);
  fit();
  if (renderer.compileAsync) await renderer.compileAsync(scene, camera);
  last = start = performance.now(); draw(last);
  return {
    run: (v) => { on = v; if (v && !frame) { last = performance.now(); frames = 0; spent = 0; frame = requestAnimationFrame(step); } if (!v && frame) { cancelAnimationFrame(frame); frame = 0; } },
    point: (a, b) => { toX = a; toY = b; },
    leave: (s) => { toGone = s; },
    fit: () => { fit(); if (!frame) draw(performance.now()); },
    dispose: () => { on = false; cancelAnimationFrame(frame); frame = 0; canvas.removeEventListener("webglcontextlost", slow); form.dispose(); look.dispose(); renderer.dispose(); renderer.forceContextLoss(); },
  };
}
