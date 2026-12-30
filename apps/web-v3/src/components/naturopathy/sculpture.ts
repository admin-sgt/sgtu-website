/**
 * The sculpture in the hero, alive. The shape comes from form.ts; here it gets its material, its light, its breath and the water.
 *
 * - The ribbons are one mesh and one draw. The breath is worked out on the graphics card: every ribbon has a phase of its own, so the
 *   chest widens in a wave and not all at once.
 * - The photographs are plates in the same space, with real depth: ribbons go behind them and in front of them. At its edge a plate
 *   bends the picture a little, as thick glass would.
 * - The water reflects what stands above it (Reflector) and its rings start at the two feet, stronger while the breath goes out.
 *
 * The canvas is as large as the hero; the sculpture stands where the page has left room for it (`stage`).
 */
import { BufferAttribute, BufferGeometry, CustomBlending, DoubleSide, Group, LinearFilter, LinearMipmapLinearFilter, Mesh, OneFactor, OneMinusSrcAlphaFactor, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, SRGBColorSpace, Texture, Color, Vector2, Vector4, WebGLRenderer } from "three";
import { Reflector } from "three/addons/objects/Reflector.js";
import { BREATH, EYE, form, FRAME, PLATES } from "./form";

/** The photographs, already cut to what their plates show (still.mjs). */
export type Photos = Record<keyof typeof PLATES, HTMLImageElement>;
export type Sculpture = { run(on: boolean): void; point(x: number, y: number): void; leave(p: number): void; fit(): void; dispose(): void };

const COLOURS = /* glsl */ `
  const vec3 OCEAN = vec3(0.0086, 0.1529, 0.2502);
  const vec3 AQUA = vec3(0.0666, 0.5776, 0.4910);
  const vec3 PORCELAIN = vec3(0.9131, 0.9301, 0.9216);
  const vec3 LEAF = vec3(0.1195, 0.3763, 0.0595);
  const vec3 SUN = vec3(0.4851, 0.7157, 0.1946);`;
/** Colours leave the shaders already multiplied by how much they cover; the change to the screen's colours comes before that. */
const FINISH = /* glsl */ `
  #include <colorspace_fragment>
  gl_FragColor.rgb *= cover; gl_FragColor.a = cover;`;
const laid = { transparent: true, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, toneMapped: false } as const;

/* ── Ribbons ───────────────────────────────────────────────────────── */
function ribbons(time: { value: number }, detail: number) {
  const f = form(detail), g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(f.position, 3)); g.setAttribute("normal", new BufferAttribute(f.normal, 3));
  g.setAttribute("aAlong", new BufferAttribute(f.along, 3)); g.setAttribute("aPlace", new BufferAttribute(f.place, 2)); g.setAttribute("aOut", new BufferAttribute(f.out, 3));
  g.setAttribute("aMove", new BufferAttribute(f.move, 3)); g.setAttribute("aLook", new BufferAttribute(f.look, 2)); g.setIndex(new BufferAttribute(f.index, 1));
  const material = new ShaderMaterial({
    ...laid, side: DoubleSide, depthWrite: false, forceSinglePass: true,
    uniforms: { uTime: time },
    vertexShader: /* glsl */ `
      uniform float uTime;
      attribute vec3 aAlong, aOut, aMove; attribute vec2 aPlace, aLook;
      varying vec3 vNormal, vAlong, vAt; varying vec2 vPlace, vLook; varying float vBreath;
      void main() {
        float phase = aMove.z, b = 0.5 - 0.5 * cos(uTime * ${((Math.PI * 2) / BREATH).toFixed(5)} - phase);
        b = mix(b, smoothstep(0.0, 1.0, b), 0.5); // A short rest when the lungs are full, and when they are empty.
        vec3 p = position + aOut * aMove.x * b * 0.1;
        p.y += aMove.x * b * 0.035;
        float s = aPlace.y, loose = aMove.y;
        p += loose * vec3(sin(uTime * 0.42 + s * 5.0 + phase * 4.0) * 0.045, cos(uTime * 0.36 + s * 4.0 + phase * 3.0) * 0.04 + b * 0.03, sin(uTime * 0.31 + s * 6.0 + phase * 3.0) * 0.08);
        vec4 w = modelMatrix * vec4(p, 1.0);
        vAt = w.xyz; vNormal = mat3(modelMatrix) * normal; vAlong = mat3(modelMatrix) * aAlong; vPlace = aPlace; vLook = aLook; vBreath = b * aMove.x;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      ${COLOURS}
      uniform float uTime;
      varying vec3 vNormal, vAlong, vAt; varying vec2 vPlace, vLook; varying float vBreath;
      const vec3 KEY = vec3(0.3078, 0.7914, 0.5276), WATER = vec3(-0.5345, -0.6949, 0.4811);
      void main() {
        vec3 v = normalize(cameraPosition - vAt), n = normalize(vNormal);
        n *= dot(n, v) < 0.0 ? -1.0 : 1.0;
        float fres = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.6);
        vec3 h = normalize(KEY + v);
        float th = dot(normalize(vAlong), h), sheen = pow(sqrt(clamp(1.0 - th * th, 0.0, 1.0)), 48.0) * smoothstep(-0.2, 0.7, dot(n, h));
        float wrap = pow(0.5 + 0.5 * dot(n, KEY), 1.6), below = pow(clamp(0.5 + 0.5 * dot(n, WATER), 0.0, 1.0), 2.0), edge = smoothstep(0.62, 0.98, abs(vPlace.x));
        // Light that wanders along the ribbon, from the hand to the foot.
        float glow = smoothstep(0.86, 1.0, sin(vPlace.y * 9.0 - uTime * 0.55 + vLook.x * 6.0));
        // Tones above 1 are the leaves: green, less clear than the ribbons, and with a pale rib along the middle.
        float green = clamp(vLook.x - 1.0, 0.0, 1.0), leaf = step(0.01, green), rib = leaf * (1.0 - smoothstep(0.03, 0.1, abs(vPlace.x)));
        vec3 own = leaf > 0.5 ? mix(LEAF, SUN, green * 0.45 + rib * 0.5) : mix(OCEAN, AQUA, vLook.x), tint = mix(AQUA, SUN, leaf);
        vec3 c = own * (0.2 + 1.1 * wrap) + tint * (below * 0.22 + vBreath * 0.1 + glow * 0.12 * (1.0 - leaf)) + PORCELAIN * (sheen * 0.62 + fres * 0.3) * (1.0 - 0.55 * leaf) + mix(tint, PORCELAIN, 0.55) * edge * (0.16 + 0.4 * wrap) * (1.0 - 0.75 * leaf);
        c *= mix(0.5, 1.08, smoothstep(-0.5, 0.42, vAt.z));
        float cover = clamp(0.5 + 0.34 * fres + 0.4 * sheen + 0.3 * edge + 0.12 * wrap + 0.08 * glow + 0.42 * leaf, 0.0, 0.97) * vLook.y;
        if (cover < 0.004) discard;
        gl_FragColor = vec4(c, 1.0);
        ${FINISH}
      }`,
  });
  const mesh = new Mesh(g, material);
  mesh.renderOrder = 2; mesh.frustumCulled = false;
  return mesh;
}

/* ── Photographs ───────────────────────────────────────────────────── */
function plate(p: (typeof PLATES)[keyof typeof PLATES], map: Texture) {
  const [w, h] = p.size, g = new PlaneGeometry(w, h, 28, 1), at = g.getAttribute("position");
  for (let i = 0; i < at.count; i++) at.setZ(i, -p.bow * (at.getX(i) / (w / 2)) ** 2);
  const material = new ShaderMaterial({
    ...laid,
    uniforms: { map: { value: map }, uSize: { value: new Vector2(w, h) }, uCorners: { value: new Vector4(...p.corners) } },
    vertexShader: /* glsl */ `varying vec2 vAt; void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      ${COLOURS}
      uniform sampler2D map; uniform vec2 uSize; uniform vec4 uCorners; varying vec2 vAt;
      void main() {
        float r = vAt.x > 0.0 ? (vAt.y > 0.0 ? uCorners.y : uCorners.z) : (vAt.y > 0.0 ? uCorners.x : uCorners.w);
        vec2 q = abs(vAt) - uSize * 0.5 + r;
        float d = min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r, px = fwidth(d), cover = 1.0 - smoothstep(-px, 0.0, d);
        if (cover < 0.01) discard;
        vec2 uv = vAt / uSize * (1.0 - 0.05 * smoothstep(-0.09, 0.0, d));
        vec3 c = texture2D(map, clamp(uv + 0.5, 0.0, 1.0)).rgb;
        c = mix(c, mix(AQUA, PORCELAIN, 0.6), smoothstep(-0.022, -0.004, d) * 0.62);
        gl_FragColor = vec4(c, 1.0);
        ${FINISH}
      }`,
  });
  const mesh = new Mesh(g, material);
  const [x, y, z] = p.at;
  mesh.position.set(x, y, z); mesh.rotation.y = p.turn; mesh.renderOrder = 1;
  return mesh;
}

/* ── Water ─────────────────────────────────────────────────────────── */
function water(time: { value: number }, size: number) {
  const mirror = new Reflector(new PlaneGeometry(44, 17), {
    textureWidth: size, textureHeight: Math.round(size / 2), multisample: 0, clipBias: 0.001,
    shader: {
      name: "Water",
      uniforms: { color: { value: new Color() }, tDiffuse: { value: null }, textureMatrix: { value: null }, uTime: { value: 0 } },
      vertexShader: /* glsl */ `
        uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vAt;
        void main() { vUv = textureMatrix * vec4(position, 1.0); vec4 w = modelMatrix * vec4(position, 1.0); vAt = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `
        ${COLOURS}
        uniform sampler2D tDiffuse; uniform float uTime; varying vec4 vUv; varying vec3 vAt;
        float slope(vec2 p, float breath) {
          float foot = length(p - vec2(-1.3, 0.2)), heel = length(p - vec2(2.3, -0.2));
          return breath * (0.5 * sin(foot * 9.0 - uTime * 1.7) * exp(-foot * 0.5) + 0.5 * sin(heel * 9.0 - uTime * 1.7 + 1.0) * exp(-heel * 0.5))
            + 0.22 * sin(p.y * 11.0 + p.x * 2.1 + uTime * 0.8) + 0.12 * sin(p.y * 23.0 - p.x * 3.7 - uTime * 1.1);
        }
        void main() {
          float breath = 0.75 - 0.35 * sin(uTime * ${((Math.PI * 2) / BREATH).toFixed(5)}); // More while it goes out.
          float s = slope(vAt.xz, breath);
          vec4 uv = vUv; uv.xy += vec2(s * 0.011, s * 0.013) * uv.w;
          vec4 r = texture2DProj(tDiffuse, uv);
          float shown = smoothstep(-9.0, -1.5, vAt.z) * (1.0 - smoothstep(2.4, 4.6, vAt.z)) * (1.0 - smoothstep(6.0, 15.0, abs(vAt.x)));
          float glint = (0.05 + smoothstep(0.3, 0.9, s) * 0.26) * shown, cover = clamp(r.a * 0.8 * shown + glint, 0.0, 1.0);
          if (cover < 0.004) discard;
          gl_FragColor = vec4((r.rgb * 0.8 * shown + mix(AQUA, PORCELAIN, 0.4) * glint) / cover, 1.0);
          ${FINISH}
        }`,
    },
  });
  const m = mirror.material as ShaderMaterial;
  m.uniforms.uTime = time; // One clock for everything.
  Object.assign(m, laid, { depthWrite: false });
  mirror.rotation.x = -Math.PI / 2; mirror.position.z = -3.6; mirror.renderOrder = 0;
  return mirror;
}

/** Lets the page answer before the next piece of work. */
const rest = () => new Promise<void>((go) => setTimeout(go));

/** Builds it all, a piece at a time so that the page is never held up, and draws the first picture. `tired` is called when the machine cannot keep up. */
export async function sculpture(canvas: HTMLCanvasElement, stage: HTMLElement, photos: Photos, tired: () => void): Promise<Sculpture> {
  const small = canvas.clientWidth < 900;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  let density = Math.min(devicePixelRatio, small ? 2 : 1.75);
  const time = { value: 0 }, scene = new Scene(), camera = new PerspectiveCamera(20, 1, 1, 60), figure = new Group(), inner = new Group();
  const names = Object.keys(PLATES) as (keyof typeof PLATES)[];
  const maps = names.map((n) => new Texture(photos[n]));
  maps.forEach((m) => { m.needsUpdate = true; m.colorSpace = SRGBColorSpace; m.minFilter = LinearMipmapLinearFilter; m.magFilter = LinearFilter; m.anisotropy = 4; });
  await rest();
  const strips = ribbons(time, small ? 0.7 : 1);
  await rest();
  const plates = names.map((n, i) => plate(PLATES[n], maps[i])), pool = water(time, small ? 768 : 1280);
  inner.add(strips, ...plates); inner.position.x = -FRAME.x; figure.position.x = FRAME.x; figure.add(inner); scene.add(figure, pool);

  /** Where one looks from: the pointer and the page's scroll set the goal, the eye follows. */
  const goal = { x: 0, y: 0, away: 0 }, now = { x: 0, y: 0, away: 0 };
  let w = 1, h = 1, cx = 0, cy = 0, unit = 100;
  const look = () => {
    const height = EYE.height - now.y * 0.2 - now.away * 0.62, distance = EYE.distance - now.away * 2.1;
    figure.rotation.y = now.x * 0.085 + now.away * 0.24;
    camera.position.set(FRAME.x + now.x * 0.12, height, distance);
    camera.fov = (Math.atan(h / unit / 2 / EYE.distance) * 360) / Math.PI;
    camera.aspect = w / h;
    // The camera looks straight ahead; the picture is moved so that the middle of the frame falls on the middle of the stage.
    const near = (unit * EYE.distance) / distance;
    camera.setViewOffset(w, h, w / 2 - cx, h / 2 - (cy + (FRAME.y - height) * near), w, h);
  };
  const fit = () => {
    const a = canvas.getBoundingClientRect(), b = stage.getBoundingClientRect();
    w = Math.max(1, a.width); h = Math.max(1, a.height); cx = b.left - a.left + b.width / 2; cy = b.top - a.top + b.height / 2;
    unit = Math.min(b.width / FRAME.width, b.height / FRAME.height);
    renderer.setPixelRatio(density); renderer.setSize(w, h, false);
    draw();
  };
  const draw = () => { look(); renderer.render(scene, camera); };

  let frame = 0, last = 0, count = 0, spent = 0, gone = false;
  const step = (t: number) => {
    const by = Math.min(100, t - last); last = t;
    time.value += Math.min(by, 50) / 1000;
    const k = 1 - Math.exp(-by / 260);
    now.x += (goal.x - now.x) * k; now.y += (goal.y - now.y) * k; now.away += (goal.away - now.away) * Math.min(1, k * 2.4);
    draw();
    // Fewer pixels first; if that is not enough, the picture stays as it is.
    spent += by;
    if (++count === 70) { const mean = spent / count; count = spent = 0; if (mean > 34) { if (density > 1) { density = Math.max(1, density * 0.7); fit(); } else if (mean > 60) { frame = 0; tired(); return; } } }
    frame = requestAnimationFrame(step);
  };
  const run = (on: boolean) => {
    if (on && !frame && !gone) { last = performance.now(); count = spent = 0; frame = requestAnimationFrame(step); }
    if (!on && frame) { cancelAnimationFrame(frame); frame = 0; }
  };
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); run(false); gone = true; tired(); });
  for (const m of maps) { await rest(); renderer.initTexture(m); }
  // The shaders are made ready beside the page: once for the reflection in the water, once for the picture.
  for (const target of [pool.getRenderTarget(), null]) { await rest(); renderer.setRenderTarget(target); const ready = renderer.compileAsync(scene, camera); renderer.setRenderTarget(null); await ready; }
  await rest();
  fit();
  return {
    run, fit,
    point: (x, y) => { goal.x = x; goal.y = y; },
    leave: (p) => { goal.away = p; },
    dispose: () => {
      run(false); gone = true;
      [strips, ...plates].forEach((m) => { m.geometry.dispose(); m.material.dispose(); }); maps.forEach((m) => m.dispose()); pool.geometry.dispose(); pool.dispose(); renderer.dispose();
    },
  };
}
