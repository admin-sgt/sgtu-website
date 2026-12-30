/** Surroundings: studio light, the cable-stayed bridge and the shop floor. */
import * as THREE from "three";
import { Part, box, cyl, extrude, tube } from "./geometry";
import { finish } from "./surface";

/** A photographer's studio: long softboxes that draw clean highlights along the bodywork. */
export function studio(renderer: THREE.WebGLRenderer): THREE.Texture {
  const s = new THREE.Scene();
  s.background = new THREE.Color(0x17171a);
  const strip = (w: number, h: number, i: number, p: [number, number, number], c = 0xffffff) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide }));
    m.position.set(...p); m.lookAt(0, 0, 0); s.add(m);
  };
  strip(9, 1.1, 11, [0, 6, 2.2]); strip(9, 0.7, 8, [0, 6, -2.4]); strip(1.6, 6, 5, [7, 2.5, 5]); strip(1.2, 6, 5, [-7, 2.5, 4], 0xfff1e2);
  strip(8, 2.2, 1.6, [0, 1.5, -8], 0xe9ecef); strip(3, 3, 1.2, [8, 1, -4]); strip(14, 14, 0.12, [0, -5, 0]);
  const pm = new THREE.PMREMGenerator(renderer);
  const t = pm.fromScene(s, 0.02, 0.1, 40).texture;
  pm.dispose();
  return t;
}

/** Two pylons, a stay-cable fan and a concrete deck. It is drawn outward from
 *  mid-span by two clipping planes, the way such a bridge is really built. */
export function buildBridge() {
  const planes = [new THREE.Plane(new THREE.Vector3(1, 0, 0), 0), new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0)];
  const m = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ ...o, clippingPlanes: planes }), con = (o: THREE.MeshStandardMaterialParameters) => finish(m(o), "concrete");
  const mats = { concrete: con({ color: 0xdedcd6, roughness: 0.88 }), under: con({ color: 0xb3b2ad, roughness: 0.92 }), asphalt: con({ color: 0x34383d, roughness: 0.95 }), paint: m({ color: 0xffffff, roughness: 0.7 }), stay: m({ color: 0x7c2d12, roughness: 0.5 }), rail: m({ color: 0x23272d, metalness: 0.7, roughness: 0.4 }) };
  const p = new Part("bridge"), L = 52, hw = 1.9;
  const sec = new THREE.Shape(); // box-girder section, extruded along x
  sec.moveTo(-hw, -0.02); sec.lineTo(hw, -0.02); sec.lineTo(hw, -0.16); sec.lineTo(1.1, -0.28); sec.lineTo(0.78, -0.72); sec.lineTo(-0.78, -0.72); sec.lineTo(-1.1, -0.28); sec.lineTo(-hw, -0.16); sec.closePath();
  p.add("concrete", extrude(sec, L, 0), [0, 0, 0], [0, Math.PI / 2, 0]);
  p.add("asphalt", new THREE.BoxGeometry(L, 0.018, 2.5), [0, -0.011, 0]);
  for (let i = 0; i < 26; i++) p.add("paint", new THREE.BoxGeometry(0.85, 0.004, 0.05), [-L / 2 + 1 + i * 2, 0.0, 0]);
  for (const s of [1, -1]) {
    p.add("paint", new THREE.BoxGeometry(L, 0.004, 0.04), [0, 0.0, 1.16 * s]);
    p.add("concrete", new THREE.BoxGeometry(L, 0.1, 0.12), [0, 0.03, 1.34 * s]);
    p.add("rail", new THREE.BoxGeometry(L, 0.025, 0.03), [0, 0.34, 1.82 * s]); p.add("rail", new THREE.BoxGeometry(L, 0.015, 0.02), [0, 0.2, 1.82 * s]);
    for (let i = 0; i < 27; i++) p.add("under", new THREE.BoxGeometry(0.03, 0.1, 0.5), [-L / 2 + i * 2, -0.09, 1.68 * s]);
    for (let i = 0; i < 9; i++) { const x = -L / 2 + 3 + i * 6; p.add("rail", cyl(0.035, 2.1, "y", 10, 0.022), [x, 1.05, 1.72 * s]); p.add("rail", box(0.05, 0.03, 0.62, 0.01), [x, 2.1, 1.44 * s]); p.add("paint", box(0.09, 0.02, 0.26, 0.008), [x, 2.08, 1.24 * s]); }
    for (let i = 0; i < 53; i++) p.add("rail", new THREE.BoxGeometry(0.025, 0.36, 0.025), [-L / 2 + i, 0.16, 1.82 * s]);
  }
  for (const x of [6]) {
    for (const s of [1, -1]) {
      // A-frame leg: splayed below the deck, meeting above it.
      const leg = tube([[x, -9, 2.5 * s], [x, -0.4, 2.35 * s], [x, 5.6, 0.42 * s], [x, 10.6, 0.3 * s]], 0.3, 40, false, 0.2);
      p.add("concrete", leg);
      for (let i = 1; i <= 11; i++) for (const d of [1, -1]) {
        const ax = x + d * i * 1.5, ay = 0.02, az = 1.62 * s, ty = 5.6 + i * 0.42, tz = 0.3 * s;
        const a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(x, ty, tz), g = cyl(0.022, a.distanceTo(b), "y", 8);
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()), e = new THREE.Euler().setFromQuaternion(q), c = a.clone().add(b).multiplyScalar(0.5);
        p.add("rail", cyl(0.05, 0.42, "y", 14, 0.034), [a.x + (b.x - a.x) * 0.028, a.y + (b.y - a.y) * 0.028, a.z + (b.z - a.z) * 0.028], [e.x, e.y, e.z]); p.add("rail", box(0.24, 0.12, 0.16, 0.02), [ax, 0.03, az]);
        p.add("stay", g, [c.x, c.y, c.z], [e.x, e.y, e.z]);
      }
    }
    p.add("concrete", box(0.62, 5.4, 0.95, 0.12), [x, 8.0, 0]);
    p.add("under", box(0.5, 0.5, 4.4, 0.08), [x, -1.05, 0]);
    p.add("under", box(2.6, 0.7, 6.4, 0.12), [x, -9.2, 0]);
  }
  for (const x of [-15.5, -24]) { p.add("concrete", box(0.8, 8.6, 1.3, 0.1), [x, -5, 0]); p.add("under", box(1.1, 0.35, 2.4, 0.06), [x, -0.86, 0]); }
  const group = p.bake(mats, null);
  group.visible = false;
  return { group, set(progress: number) { const r = 0.6 + progress * 27; planes[0].constant = r; planes[1].constant = r; } };
}

/** The shop floor: a drafting grid that fades with distance. */
export function buildFloor() {
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uA: { value: 1 } },
    vertexShader: `varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec2 p; uniform float uA; float g(vec2 q,float s,float w){ vec2 a=abs(fract(q/s-.5)-.5)*s/fwidth(q); return 1.-min(min(a.x,a.y)/w,1.); }
      void main(){ float d=length(p); float f=smoothstep(5.4,.6,d); float l=g(p,.25,1.)*.16+g(p,1.,1.2)*.34; gl_FragColor=vec4(.56,.67,1.,l*f*uA); }` });
  const grid = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), mat); grid.rotation.x = -Math.PI / 2; grid.position.y = 0.0005;
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ opacity: 0.5 })); shadow.rotation.x = -Math.PI / 2; shadow.receiveShadow = true;
  return { grid, shadow, set(a: number) { mat.uniforms.uA.value = a; grid.visible = a > 0.01; (shadow.material as THREE.ShadowMaterial).opacity = 0.5 * a; shadow.visible = a > 0.01; } };
}
