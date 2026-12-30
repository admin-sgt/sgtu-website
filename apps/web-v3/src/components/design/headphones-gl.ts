/** The headphones in 3D: everything but the band, which is the folding sheet itself (sheet.ts). */
import {
  BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CircleGeometry, CylinderGeometry, DoubleSide, Group, Mesh, MeshStandardMaterial,
  PMREMGenerator, SRGBColorSpace, type WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import type { V3 } from "./forms";
import { EAR, fork, LEAN, parts, SHIFT, type Part } from "./headphones";

const TAU = Math.PI * 2, ROUND = 96;

/** A grid of points as a surface. Where it closes on itself, along or across, the join is smoothed over. */
function surface(at: (i: number, j: number) => V3, nu: number, nv: number, closed: "along" | "across") {
  const p = new Float32Array((nu + 1) * (nv + 1) * 3), index: number[] = [], id = (i: number, j: number) => j * (nu + 1) + i;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) p.set(at(i, j), id(i, j) * 3);
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) index.push(id(i, j), id(i, j + 1), id(i + 1, j), id(i, j + 1), id(i + 1, j + 1), id(i + 1, j));
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(p, 3)); g.setIndex(index); g.computeVertexNormals();
  const n = g.attributes.normal, join = (a: number, b: number) => {
    const x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1;
    for (const k of [a, b]) n.setXYZ(k, x / l, y / l, z / l);
  };
  if (closed === "along") for (let j = 0; j <= nv; j++) join(id(0, j), id(nu, j)); else for (let i = 0; i <= nu; i++) join(id(i, 0), id(i, nv));
  return g;
}

/** All the small holes of a part, as dark discs lying on it. */
function dots(holes: NonNullable<Part["holes"]>) {
  const p: number[] = [];
  for (const [count, r, size, a] of holes) for (let i = 0; i < count; i++) {
    const at = (i / count) * TAU, y = r * Math.cos(at), z = r * Math.sin(at), edge = (k: number): V3 => [-a - 0.0015, y + size * Math.cos((k / 14) * TAU), z + size * Math.sin((k / 14) * TAU)];
    for (let k = 0; k < 14; k++) p.push(-a - 0.0015, y, z, ...edge(k), ...edge(k + 1));
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.computeVertexNormals();
  return g;
}

/** The net inside a cushion, with the letter of the ear it is for. */
function net(letter: string) {
  const c = document.createElement("canvas"), g = c.getContext("2d")!;
  c.width = c.height = 256;
  g.fillStyle = "#e23a68"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgb(60 0 20 / .28)";
  for (let y = 0; y < 256; y += 8) for (let x = (y / 2) % 8; x < 256; x += 8) { g.beginPath(); g.arc(x, y, 2.1, 0, 7); g.fill(); }
  g.fillStyle = "#f4efe4"; g.font = '900 170px "Fraunces Variable", Georgia, serif'; g.textAlign = "center"; g.fillText(letter, 128, 184);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export function headphones(renderer: WebGLRenderer) {
  // A room for the plastic and the steel to reflect.
  const room = new RoomEnvironment(), maker = new PMREMGenerator(renderer), light = maker.fromScene(room, 0.03);
  room.dispose(); maker.dispose();
  const kept: { dispose(): void }[] = [light];
  const keep = <T extends { dispose(): void }>(x: T) => (kept.push(x), x);
  const stuff = (color: string, roughness: number, metalness = 0, map: CanvasTexture | null = null) => keep(new MeshStandardMaterial({ color, roughness, metalness, map, side: DoubleSide, envMap: light.texture, envMapIntensity: 0.55 }));
  const solid = (g: BufferGeometry, m: MeshStandardMaterial, to: Group) => { const x = new Mesh(keep(g), m); x.castShadow = x.receiveShadow = true; to.add(x); return x; };
  const dark = stuff("#17242d", 0.9), steel = stuff("#a3abb0", 0.28, 0.85), cloth = stuff("#c8c8c8", 0.9, 0, keep(net(""))), left = stuff("#c8c8c8", 0.9, 0, keep(net("L")));

  const all = new Group(), body = new Group(), cups: Group[] = [], loose: { group: Group; out: number }[] = [];
  body.rotation.z = LEAN; body.position.set(...SHIFT, 0); all.add(body);
  for (const side of [-1, 1]) {
    const cup = new Group();
    cups.push(cup); body.add(cup);
    for (const part of parts) {
      if (side > 0 && !/cushion|ring|shell/.test(part.name)) continue; // the left cup stays shut, and its outside is never seen
      const { name, outline, ribs, holes } = part, g = new Group(), n = ribs ? ROUND * 5 : ROUND;
      cup.add(g);
      if (side < 0) loose.push({ group: g, out: part.out });
      solid(surface((i, j) => {
        const a = (i / n) * TAU, [r, x] = outline[j], k = ribs && r > 0.17 ? 1 - 0.0175 * (1 + Math.cos(a * ribs)) : 1;
        return [side * x, r * k * Math.cos(a), -side * r * k * Math.sin(a)]; // mirrored, so that both cups face outwards
      }, n, outline.length - 1, "along"), stuff(part.colour, part.rough, part.metal), g);
      if (holes) solid(dots(holes), dark, g);
      if (name === "cushion") {
        const disc = solid(new CircleGeometry(0.24, 48), side > 0 ? left : cloth, g);
        disc.rotation.y = (-side * Math.PI) / 2; disc.position.x = -side * 0.15;
      }
      if (name === "ring") for (let i = 0; i < 4; i++) { // the posts its screws go into
        const a = (i / 4 + 0.125) * TAU, post = solid(new CylinderGeometry(0.02, 0.02, 0.15, 16), steel, g);
        post.rotation.z = Math.PI / 2; post.position.set(0, 0.383 * Math.cos(a), 0.383 * Math.sin(a));
      }
      if (name === "dial") {
        const mark = solid(new BoxGeometry(0.01, 0.085, 0.022), dark, g);
        mark.rotation.x = -0.7; mark.position.set(-0.231, 0.115 * Math.cos(0.7), -0.115 * Math.sin(0.7));
      }
    }
    solid(surface((i, j) => fork((1 - Math.cos((i / 80) * Math.PI)) / 2, j / 24), 80, 24, "across"), steel, cup);
    const arm = solid(new CylinderGeometry(0.028, 0.028, 0.3, 20), steel, cup);
    arm.position.y = 0.64; arm.scale.z = 1.9;
    for (const z of [-0.5, 0.5]) { const pin = solid(new CylinderGeometry(0.03, 0.03, 0.07, 20), steel, cup); pin.rotation.x = Math.PI / 2; pin.position.z = z; }
  }
  /** The line everything on the cup is centred on. */
  const axis = solid(new CylinderGeometry(0.0035, 0.0035, 1, 6), dark, body);
  axis.castShadow = false; axis.rotation.z = Math.PI / 2;

  const ease = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
  return {
    all,
    /** 0: not there. To 1: the cups grow out of the band's ends. To 2: whole for a moment, then the right one comes apart. */
    set(stage: number) {
      const grown = ease(stage), apart = 1 - (1 - Math.min(1, Math.max(0, stage - 1.25) / 0.75)) ** 3;
      all.visible = stage > 0;
      cups.forEach((cup, i) => { cup.scale.setScalar(Math.max(0.001, grown)); cup.position.set((i ? 1 : -1) * EAR.x, 0.2 + (EAR.y - 0.2) * grown, 0); });
      loose.forEach(({ group, out }) => { group.position.x = -out * apart; });
      axis.visible = apart > 0;
      axis.scale.y = 1.92 * apart; axis.position.set(0.2 - EAR.x - axis.scale.y / 2, EAR.y, 0);
    },
    dispose: () => kept.forEach((x) => x.dispose()),
  };
}
