/**
 * What lies on the table: a laptop for whoever types, an open notebook for
 * whoever writes, sheets with a small chart, cups. Plain shapes in plain
 * colours, all of them one mesh. Nothing on them is a real figure.
 */
import { BoxGeometry, BufferGeometry, Color, CylinderGeometry, Float32BufferAttribute, Group, Mesh, MeshStandardMaterial } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { DESK, type Pose } from "./plans";

const TOP = DESK.h + 0.0005;
/** What someone has in front of them. Places are measured from their chair: x to their right, z away from them. */
type Thing = "laptop" | "notes" | "book" | "sheet" | "cup" | "pen";

const paint = (g: BufferGeometry, colour: string) => {
  const p = g.index ? g.toNonIndexed() : g, c = new Color(colour), n = p.getAttribute("position").count;
  p.deleteAttribute("uv");
  return p.setAttribute("color", new Float32BufferAttribute(Array.from({ length: n }, () => [c.r, c.g, c.b]).flat(), 3));
};
const slab = (w: number, h: number, d: number, x: number, y: number, z: number, colour: string) => paint(new BoxGeometry(w, h, d).translate(x, y + h / 2, z), colour);
const rod = (l: number, r: number, colour: string) => paint(new CylinderGeometry(r, r, l, 7).rotateX(Math.PI / 2), colour);

/** Each thing about its own middle, lying at the height of the table; its far side is towards -z. */
const make: Record<Thing, (k: number) => BufferGeometry[]> = {
  laptop: () => {
    const lid = [slab(0.32, 0.007, 0.215, 0, 0, -0.1075, "#3a3f47"), slab(0.3, 0.001, 0.19, 0, 0.007, -0.11, "#e9eef4"),
      ...[0.34, 0.52, 0.45, 0.72, 0.9].map((h, i) => slab(0.026, 0.001, 0.13 * h, -0.085 + i * 0.043, 0.0078, -0.04 - (0.13 * h) / 2, i === 4 ? "#1d5f9c" : "#53617a"))];
    lid.forEach((g) => g.rotateX(1.24).translate(0, 0.014, -0.112));
    return [slab(0.32, 0.013, 0.22, 0, 0, 0, "#4a5059"), slab(0.28, 0.0015, 0.1, 0, 0.013, -0.04, "#20242b"), slab(0.095, 0.001, 0.055, 0, 0.013, 0.07, "#3a3f47"), ...lid];
  },
  notes: () => [slab(0.305, 0.006, 0.212, 0, 0, 0, "#22314b"), slab(0.146, 0.007, 0.2, -0.074, 0.003, 0, "#f7f4ec"), slab(0.146, 0.007, 0.2, 0.074, 0.003, 0, "#fbf9f3"), ...[0, 1, 2, 3, 4, 5].flatMap((i) => [slab(i === 5 ? 0.06 : 0.11, 0.0006, 0.0026, i === 5 ? -0.099 : -0.074, 0.01, -0.07 + i * 0.024, "#6b7486"), ...(i < 3 ? [slab(i === 2 ? 0.05 : 0.11, 0.0006, 0.0026, i === 2 ? 0.044 : 0.074, 0.01, -0.07 + i * 0.024, "#6b7486")] : [])])],
  book: (k) => [slab(0.165, 0.02, 0.23, 0, 0, 0, ["#22314b", "#6b2b2b", "#2f4a3f"][k % 3]), slab(0.16, 0.014, 0.226, 0.004, 0.003, 0.001, "#efe9dc"), slab(0.09, 0.0008, 0.012, 0, 0.02, -0.05, "#e8dcc0"), slab(0.06, 0.0008, 0.008, 0, 0.02, -0.03, "#e8dcc0")],
  sheet: (k) => [slab(0.21, 0.0016, 0.297, 0, 0, 0, "#fbfaf6"), slab(0.09, 0.0006, 0.007, -0.042, 0.0016, -0.12, "#1b2a41"), ...[0.4, 0.55, 0.5, 0.78, 1].map((h, i) => slab(0.02, 0.0006, 0.105 * h, -0.062 + i * 0.031, 0.0016, 0.005 - (0.105 * h) / 2, (i + k) % 5 === 4 ? "#1d5f9c" : "#5b6a83")), slab(0.165, 0.0006, 0.0022, 0, 0.0016, 0.008, "#1b2a41"), ...[0, 1, 2, 3].map((i) => slab(i === 3 ? 0.08 : 0.165, 0.0006, 0.0034, i === 3 ? -0.0425 : 0, 0.0016, 0.035 + i * 0.02, "#98a1af"))],
  cup: (k) => [paint(new CylinderGeometry(0.038, 0.029, 0.086, 20, 1, true).translate(0, 0.043, 0), k % 2 ? "#f4f1ea" : "#1f2e47"), paint(new CylinderGeometry(0.036, 0.036, 0.004, 20).translate(0, 0.07, 0), "#4b2c18"), paint(new CylinderGeometry(0.029, 0.029, 0.003, 20).translate(0, 0.0015, 0), k % 2 ? "#f4f1ea" : "#1f2e47")],
  pen: (k) => [rod(0.135, 0.0042, k % 2 ? "#141a24" : "#1d5f9c").translate(0, 0.0045, 0)],
};

/** Who has what: seat by seat, each thing with its place and its turn. */
const SET: [Thing, x: number, z: number, turn: number][][] = [
  [["sheet", 0.02, 0.62, 0.1], ["pen", 0.17, 0.6, 0.5]],
  [["notes", 0.03, 0.58, -0.12], ["cup", -0.3, 0.5, 0]],
  [["laptop", 0, 0.6, 0]],
  [["book", 0.27, 0.5, 0.35], ["sheet", -0.12, 0.66, -0.18]],
  [["notes", 0.03, 0.6, -0.1]],
  [["laptop", -0.02, 0.63, 0.08], ["cup", 0.33, 0.5, 0]],
  [["notes", 0.03, 0.58, -0.14]],
  [["sheet", 0.05, 0.6, 0.12], ["book", -0.29, 0.5, -0.3]],
  [["book", 0.3, 0.46, 0.2]],
  [["notes", 0.03, 0.58, -0.12], ["pen", 0.26, 0.5, 0.4]],
  [["sheet", -0.02, 0.62, 0.1], ["cup", 0.32, 0.48, 0]],
  [["laptop", 0, 0.6, -0.04]],
  [["notes", 0.02, 0.57, -0.1], ["cup", -0.3, 0.52, 0]],
  [["sheet", 0.06, 0.6, 0.16], ["pen", -0.16, 0.56, -0.5]],
  [["book", -0.3, 0.46, -0.24]],
  [["laptop", 0, 0.6, 0.05]],
];

export function tableware(seats: Pose[], skip: number[] = []) {
  const parts: BufferGeometry[] = [];
  seats.forEach(({ x, z, r }, i) => {
    if (skip.includes(i)) return;
    for (const [thing, dx, dz, turn] of SET[i % SET.length]) for (const g of make[thing](i)) parts.push(g.rotateY(turn).translate(dx, TOP, -dz).rotateY(r).translate(x, 0, z));
  });
  const g = mergeGeometries(parts)!, m = new MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }), mesh = new Mesh(g, m), group = new Group();
  mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  return Object.assign(group, { dispose() { g.dispose(); m.dispose(); } });
}
