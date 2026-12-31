/**
 * The stethoscope in the opening of /nursing.
 *
 * It hangs round the students: the headset stands behind them, the tube comes
 * forward past the shoulder and runs across the front, and the chest piece is
 * turned to the reader. What it listens to is seen in its diaphragm: the
 * school's own photographs, one opening out of the last.
 *
 * Where things are is decided by the page: the students' photograph and the
 * round frame are ordinary elements, and the scene is laid over their boxes
 * (100 CSS pixels are one unit). Without WebGL those two elements stay as they are.
 */
import {
  ACESFilmicToneMapping, CapsuleGeometry, CatmullRomCurve3, CircleGeometry, CylinderGeometry, DirectionalLight, Group, LatheGeometry, LinearFilter,
  LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene,
  ShaderMaterial, SRGBColorSpace, Texture, TorusGeometry, TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

type Parts = { canvas: HTMLCanvasElement; students: HTMLImageElement; frame: HTMLElement; shots: HTMLImageElement[] };

const FOV = 28;
const HOLD = 4200, OPEN = 1100;
/** the double beat of a heart, 0 to 1 */
const beat = (t: number) => { const p = (t % 1150) / 1150; return Math.exp(-(((p - 0.1) / 0.045) ** 2)) + 0.55 * Math.exp(-(((p - 0.32) / 0.06) ** 2)); };

export async function stethoscope({ canvas, students, frame, shots }: Parts) {
  // A photograph chosen through srcset reports a size worked out for the layout, not the size of its file, and WebGL
  // then refuses it (the picture comes out black). So each chosen file is opened again by itself.
  const open = async (x: HTMLImageElement) => { await x.decode(); const y = new Image(); y.src = x.currentSrc || x.src; await y.decode(); return y; };
  const [group, ...views] = await Promise.all([students, ...shots].map(open));
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new Scene(), camera = new PerspectiveCamera(FOV, 1, 0.1, 200);
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  pmrem.dispose();
  const key = new DirectionalLight(0xffffff, 2.2);
  key.position.set(-4, 7, 9);
  scene.add(key);

  const picture = (img: HTMLImageElement) => {
    const t = new Texture(img);
    t.colorSpace = SRGBColorSpace; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = 4; t.needsUpdate = true;
    return t;
  };
  const steel = new MeshStandardMaterial({ color: 0xdfe5e7, metalness: 1, roughness: 0.16 });
  const brushed = new MeshStandardMaterial({ color: 0xb9c3c6, metalness: 1, roughness: 0.36 });
  const rubber = new MeshPhysicalMaterial({ color: 0x0a5f5b, roughness: 0.42, clearcoat: 0.7, clearcoatRoughness: 0.28 });
  const soft = new MeshPhysicalMaterial({ color: 0x14282b, roughness: 0.6, clearcoat: 0.25 });

  /* the students, at depth 0, so the tube can pass behind and in front of them */
  const people = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: picture(group), transparent: true, depthWrite: false, toneMapped: false }));
  people.renderOrder = 2;
  scene.add(people);

  /* the chest piece, one unit in radius, its face to +z */
  const chest = new Group(), head = new Group();
  const profile = [[0, -0.42], [0.3, -0.42], [0.36, -0.36], [0.4, -0.2], [0.72, -0.12], [0.96, -0.05], [1, 0.02], [1, 0.1], [0.95, 0.15], [0.88, 0.15], [0.87, 0.1]].map(([x, y]) => new Vector2(x, y));
  const body = new Mesh(new LatheGeometry(profile, 96), steel);
  body.rotation.x = Math.PI / 2;
  const ring = new Mesh(new TorusGeometry(0.985, 0.045, 18, 96), rubber);
  ring.position.z = 0.1;
  const covers = views.map((x, i) => {
    const r = x.naturalWidth / x.naturalHeight, at = Number(shots[i].dataset.at ?? 0.5);
    return { map: picture(x), across: 1 / r, from: Math.min(1 - 1 / r, Math.max(0, at - 0.5 / r)) };
  });
  const seen = {
    a: { value: covers[0].map }, b: { value: covers[0].map }, ca: { value: new Vector2(covers[0].from, covers[0].across) }, cb: { value: new Vector2(covers[0].from, covers[0].across) }, open: { value: 0 }, throb: { value: 0 },
  };
  const face = new Mesh(new CircleGeometry(0.885, 96), new ShaderMaterial({
    uniforms: seen,
    vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: /* glsl */ `
      uniform sampler2D a, b; uniform vec2 ca, cb; uniform float open, throb; varying vec2 vUv;
      void main() {
        vec2 d = vUv - 0.5; float r = length(d) * 2.0;
        // the skin of the diaphragm gives a little with each beat
        vec2 uv = 0.5 + d * (1.0 - throb * 0.035 * (1.0 - r * r));
        vec4 one = texture2D(a, vec2(ca.x + uv.x * ca.y, uv.y)), two = texture2D(b, vec2(cb.x + uv.x * cb.y, uv.y));
        float edge = open * 1.25, m = open <= 0.0 ? 0.0 : 1.0 - smoothstep(edge - 0.2, edge, r);
        vec3 c = mix(one.rgb, two.rgb, m);
        c += 0.35 * smoothstep(0.1, 0.0, abs(r - edge + 0.1)) * step(0.001, open) * step(open, 0.999);
        c *= 1.0 - 0.45 * smoothstep(0.9, 1.0, r);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  face.position.z = 0.115;
  const glass = new Mesh(new CircleGeometry(0.885, 64), new MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.07, roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03 }));
  glass.position.z = 0.13;
  // the stem the tube is pushed on to, to the right and a little down
  const STEM = new Vector3(0.93, -0.37, 0).normalize();
  const stem = new Mesh(new CylinderGeometry(0.115, 0.135, 0.72, 32), brushed);
  stem.position.copy(STEM).multiplyScalar(1.22).setZ(-0.16);
  stem.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), STEM);
  head.add(body, ring, face, glass, stem);
  chest.add(head);
  scene.add(chest);

  /* the headset: two steel tubes that part and lean in to the ears */
  const headset = new Group();
  for (const side of [-1, 1]) {
    const line = new CatmullRomCurve3([[0.05, 0], [0.2, 0.3], [0.52, 0.85], [0.66, 1.45], [0.56, 2], [0.3, 2.3]].map(([x, y]) => new Vector3(x * side, y, 0)));
    const arm = new Mesh(new TubeGeometry(line, 64, 0.052, 14), steel);
    const tip = new Mesh(new CapsuleGeometry(0.105, 0.1, 8, 20), soft);
    tip.position.set(0.24 * side, 2.34, 0); tip.rotation.z = 1.05 * side;
    headset.add(arm, tip);
  }
  const yoke = new Mesh(new CapsuleGeometry(0.13, 0.26, 10, 24), rubber);
  yoke.position.y = -0.06;
  headset.add(yoke);
  scene.add(headset);

  const hose = new Mesh(new TubeGeometry(new CatmullRomCurve3([new Vector3(), new Vector3(1, 0, 0)]), 2, 0.1, 3), rubber);
  scene.add(hose);

  /* the layout, read from the page */
  const at = { cx: 0, bottom: 0, w: 1, h: 1, fx: 0, fy: 0, r: 1 };
  let width = 0, height = 0;
  const lay = () => {
    const c = canvas.getBoundingClientRect(), p = students.getBoundingClientRect(), f = frame.getBoundingClientRect();
    if (!c.width || !c.height) return;
    if (c.width !== width || c.height !== height) {
      width = c.width; height = c.height;
      renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 768 ? 1.75 : 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height; camera.updateProjectionMatrix();
    }
    const r = group.naturalWidth / group.naturalHeight, w = Math.min(p.width, p.height * r), h = w / r;
    const X = (x: number) => (x - c.left - c.width / 2) / 100, Y = (y: number) => (c.top + c.height / 2 - y) / 100;
    Object.assign(at, { cx: X(p.left + p.width / 2), bottom: Y(p.bottom), w: w / 100, h: h / 100, fx: X(f.left + f.width / 2), fy: Y(f.top + f.height / 2), r: f.width / 200 });
    people.scale.set(at.w, at.h, 1); people.position.set(at.cx, at.bottom + at.h / 2, 0);
  };
  new ResizeObserver(lay).observe(canvas);
  new ResizeObserver(lay).observe(students);
  lay();

  const hand = { x: 0, y: 0, scroll: 0, still: false };
  const now = { x: 0, y: 0, scroll: 0 };
  const end = new Vector3(), away = new Vector3();
  let index = 0, since = performance.now(), raf = 0, clock = 0, last = 0;

  const draw = () => {
    lay(); // the photograph is still rising in when this starts
    const t = clock, s = at.h, sway = Math.sin(t * 0.0009), slow = Math.sin(t * 0.00063 + 1);
    for (const k of ["x", "y", "scroll"] as const) now[k] += (hand[k] - now[k]) * 0.07;
    const throb = hand.still ? 0 : beat(t);
    seen.throb.value = throb;

    chest.position.set(at.fx + now.x * 0.12, at.fy + sway * 0.035 * s * 0.4 + now.scroll * s * 0.14, 0.34 * s);
    // nearer things look larger: give back what the depth adds
    const d = height / 100 / 2 / Math.tan((FOV * Math.PI) / 360);
    chest.scale.setScalar(at.r * ((d - 0.34 * s) / d) * (1 + throb * 0.012));
    chest.position.x *= (d - 0.34 * s) / d; chest.position.y *= (d - 0.34 * s) / d;
    head.rotation.set(-0.06 + now.y * 0.28 + slow * 0.035, 0.2 + now.x * 0.42 + sway * 0.06 - now.scroll * 0.85, 0.02 * sway);
    chest.updateMatrixWorld(true);

    const U = (u: number, v: number, z: number) => new Vector3(at.cx + u * at.w, at.bottom + v * at.h, z * s);
    const k = s * 0.155;
    const yokeAt = U(0.435, 0.6, -0.1);
    headset.position.copy(yokeAt); headset.scale.setScalar(k);
    headset.rotation.set(-0.08, -0.3 + now.x * 0.2 + slow * 0.04, -0.09 + sway * 0.02);

    end.copy(STEM).multiplyScalar(1.45).setZ(-0.16); head.localToWorld(end);
    away.copy(STEM).multiplyScalar(2.25).setZ(-0.2); head.localToWorld(away);
    const w = sway * 0.012, q = slow * 0.012;
    const line = new CatmullRomCurve3([
      yokeAt.clone().add(new Vector3(0, -0.05 * k, 0)), U(0.455, 0.47, -0.03), U(0.475 + w, 0.32, 0.12), U(0.4 + q, 0.15 + w, 0.24),
      U(0.24, 0.075 + q - now.scroll * 0.05, 0.32), away, end,
    ], false, "centripetal");
    hose.geometry.dispose();
    hose.geometry = new TubeGeometry(line, 110, 0.0175 * s, 14);

    camera.position.set(now.x * 0.3, -now.y * 0.18, d);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  };

  const step = (t: number) => {
    const dt = Math.min(60, t - last); last = t;
    if (!hand.still) {
      clock += dt;
      const gone = t - since;
      if (gone > HOLD) {
        const next = (index + 1) % covers.length;
        seen.b.value = covers[next].map; seen.cb.value.set(covers[next].from, covers[next].across);
        const p = Math.min(1, (gone - HOLD) / OPEN);
        seen.open.value = p * p * (3 - 2 * p);
        if (p === 1) { index = next; since = t; seen.a.value = covers[index].map; seen.ca.value.copy(seen.cb.value); seen.open.value = 0; }
      }
    } else since = t;
    draw();
    raf = requestAnimationFrame(step);
  };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !raf) { last = since = performance.now(); raf = requestAnimationFrame(step); }
    else if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; }
  }).observe(canvas);
  draw();
  return hand;
}
