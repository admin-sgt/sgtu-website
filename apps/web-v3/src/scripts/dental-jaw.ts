/**
 * The jaw in the radiograph.
 *
 * A panoramic radiograph is a jaw unrolled flat. This bends the picture back
 * round the arch it was taken from. The film is laid in many thin sheets, one
 * behind the other; dense tissue (bright on the film) runs through more of the
 * sheets than thin tissue does, so teeth and bone get real thickness and you
 * can look through them from any side. Of everything along a line of sight only
 * the brightest is shown, which is how a CT volume is looked at.
 *
 * The caller sets where it should be (`to`), and the scene eases there.
 */
import {
  CustomBlending, Group, InstancedBufferAttribute, InstancedBufferGeometry, LinearFilter, LinearMipmapLinearFilter, MaxEquation, Mesh, OneFactor,
  PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, Texture, WebGLRenderer,
} from "three";

export type JawView = {
  /** 0 is the flat film, 1 the whole arch */
  bend: number;
  /** the picture as it is on film (0) or only its tissue, glowing (1) */
  glow: number;
  /** turn and tilt, in radians */
  yaw: number;
  pitch: number;
  /** how far the camera stands, where the flat film is 2 high */
  far: number;
  /** what the camera looks at, in film heights from the middle */
  x: number;
  y: number;
  /** how far the mouth is open, in radians */
  open: number;
  /** the place that is lit: across and down, 0 to 1, and how strongly */
  spot: [number, number, number];
};

const FOV = 32;
/** half the angle the arch goes through when fully bent */
const SWEEP = 1.92;
const ASPECT = 2840 / 1500;

export function archAngle(across: number) {
  return (across - 0.5) * 2 * SWEEP;
}
/** the distance at which a film `share` as high as the canvas is seen */
export function flatDistance(share: number) {
  return 1 / (share * Math.tan((FOV * Math.PI) / 360));
}

export async function jaw(canvas: HTMLCanvasElement, src: string, start: JawView) {
  const picture = new Image();
  picture.src = src;
  await picture.decode();

  const small = matchMedia("(max-width: 47.99rem)").matches;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
  renderer.setClearColor(0, 0);
  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.05, 40);
  const texture = new Texture(picture);
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  texture.needsUpdate = true;

  const sheets = small ? 18 : 30;
  const plane = new PlaneGeometry(2 * ASPECT, 2, 140, 1);
  const geometry = new InstancedBufferGeometry();
  geometry.index = plane.index;
  geometry.setAttribute("position", plane.getAttribute("position"));
  geometry.setAttribute("uv", plane.getAttribute("uv"));
  geometry.instanceCount = sheets;
  geometry.setAttribute("sheet", new InstancedBufferAttribute(Float32Array.from({ length: sheets }, (_, i) => (i / (sheets - 1)) * 2 - 1), 1));

  const uniforms = {
    film: { value: texture }, bend: { value: 0 }, glow: { value: 0 }, spot: { value: [0.5, 0.5, 0] }, far: { value: 1 }, open: { value: 0 },
  };
  const part = (lower: number) => new ShaderMaterial({
    uniforms: { ...uniforms, lower: { value: lower } }, transparent: true, depthTest: false, depthWrite: false, side: 2,
    blending: CustomBlending, blendEquation: MaxEquation, blendSrc: OneFactor, blendDst: OneFactor,
    vertexShader: /* glsl */ `
      attribute float sheet;
      uniform float bend, glow, far, open, lower;
      varying vec2 vUv;
      varying float vSheet;
      varying float depth;
      void main() {
        vUv = uv; vSheet = sheet;
        float whole = max(bend, 0.0001) * ${SWEEP.toFixed(3)};
        float r = ${ASPECT.toFixed(5)} / whole;
        float a = position.x / ${ASPECT.toFixed(5)} * whole;
        float out_ = r + sheet * 0.105 * glow;
        // the arch is longer than it is wide: a little deeper than a circle
        vec3 p = vec3(sin(a) * out_, position.y, (cos(a) * out_ - r) * mix(1.0, 1.18, bend));
        vec2 hinge = vec2(0.30, -1.35);
        float swing = open * bend * lower, dy = p.y - hinge.x, dz = p.z - hinge.y;
        p.y = hinge.x + dy * cos(swing) - dz * sin(swing);
        p.z = hinge.y + dy * sin(swing) + dz * cos(swing);
        vec4 eye = modelViewMatrix * vec4(p, 1.0);
        // what is further off is dimmer
        depth = mix(1.0, clamp(1.12 - (-eye.z - far) * 0.36, 0.22, 1.12), bend);
        gl_Position = projectionMatrix * eye;
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D film;
      uniform float glow, lower;
      uniform vec3 spot;
      varying vec2 vUv;
      varying float vSheet;
      varying float depth;
      void main() {
        // the line where the teeth meet
        float bite = 0.466 + (vUv.x - 0.5) * (vUv.x - 0.5) * 0.7;
        if ((lower > 0.5) == (vUv.y > bite)) discard;
        float l = texture2D(film, vUv).r;
        float soft = texture2D(film, vUv, 4.0).r;
        // the jaws and the teeth in them: the rest of the head is let go as the film comes alive
        vec2 m = (vUv - vec2(0.5, 0.50)) / vec2(0.45, 0.44);
        float mouth = 1.0 - smoothstep(0.66, 1.0, pow(pow(abs(m.x), 3.0) + pow(abs(m.y), 3.0), 0.333));
        vec2 t = (vUv - vec2(0.5, 0.535)) / vec2(0.27, 0.19);
        float teeth = 1.0 - smoothstep(0.72, 1.15, pow(pow(abs(t.x), 3.0) + pow(abs(t.y), 3.0), 0.333));
        float away = abs(vSheet);
        // how thick the tissue is here
        float dense = mix(smoothstep(0.35, 0.95, soft) * 0.55, smoothstep(0.28, 0.72, mix(l, soft, 0.5)), teeth);
        float inside = smoothstep(away - 0.12, away + 0.12, dense);
        // rounder: the outer sheets of a tooth catch less light than its middle
        float round_ = mix(1.0, 0.62, away * away);
        float bright = mix(pow(l, 2.4) * 0.62, pow(smoothstep(0.12, 0.95, l), 1.35), teeth);
        float k = bright * inside * round_ * mouth * depth;
        vec3 tissue = mix(vec3(0.10, 0.24, 0.38), vec3(0.95, 0.98, 1.0), smoothstep(0.0, 0.8, k)) * k * 1.25;
        vec2 d = (vUv - spot.xy) * vec2(${ASPECT.toFixed(3)}, 1.0);
        float lit = exp(-dot(d, d) * 26.0) * clamp(spot.z, 0.0, 1.0);
        tissue *= 1.0 - spot.z * 0.42 + lit * 0.75;
        tissue = mix(tissue, vec3(1.0, 0.48, 0.38) * (tissue.g * 1.25), lit * 0.85);
        vec3 c = mix(vec3(0.84, 0.89, 0.93) * l, tissue, glow);
        gl_FragColor = vec4(c, mix(1.0, max(c.r, max(c.g, c.b)), glow));
      }`,
  });
  // the upper jaw stays; the lower one swings on the joints at the back
  const jaws = new Group();
  for (const lower of [0, 1]) {
    const mesh = new Mesh(geometry, part(lower));
    mesh.frustumCulled = false;
    jaws.add(mesh);
  }
  const turn = new Group();
  turn.add(jaws);
  scene.add(turn);

  const now: JawView = { ...start, spot: [...start.spot] };
  const to: JawView = { ...start, spot: [...start.spot] };
  /** how quickly it follows: 1 is at once */
  const hand = { follow: 0.09, drag: 0, sway: 0, idle: 0 };
  let drift = 0, raf = 0, last = 0, width = 0, height = 0;

  const draw = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (w !== width || h !== height) {
      width = w; height = h;
      renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.6));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    uniforms.bend.value = now.bend; uniforms.glow.value = now.glow; uniforms.spot.value = now.spot; uniforms.far.value = now.far; uniforms.open.value = now.open;
    // it turns about the middle of the arch, not about the front teeth
    const r = ASPECT / (Math.max(now.bend, 0.0001) * SWEEP), middle = now.bend * Math.min(r, 3) * 0.75;
    jaws.position.z = middle;
    turn.position.z = -middle;
    turn.rotation.set(now.pitch, now.yaw + hand.drag + hand.sway + drift, 0, "XYZ");
    camera.position.set(now.x, now.y, now.far);
    camera.lookAt(now.x, now.y, 0);
    renderer.render(scene, camera);
  };
  const step = (t: number) => {
    drift += (Math.sin(t * 0.0004) * hand.idle - drift) * 0.03;
    const k = 1 - (1 - hand.follow) ** Math.min(4, (t - last) / 16.7 || 1);
    last = t;
    for (const key of ["bend", "glow", "yaw", "pitch", "far", "x", "y", "open"] as const) now[key] += (to[key] - now[key]) * k;
    for (let i = 0; i < 3; i++) now.spot[i] += (to.spot[i] - now.spot[i]) * k;
    draw();
    raf = requestAnimationFrame(step);
  };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    else if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; }
  }).observe(canvas);
  draw();
  return { to, now, hand };
}
