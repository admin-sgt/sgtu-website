/** Stylised caffeine geometry in angstroms. The fused rings share atoms 0 and 1. */
type Atom = [element: "C" | "N" | "O" | "H", x: number, y: number, z: number];
export const atoms: Atom[] = [
  ["C", .3,-.7,0], ["C", .3,.7,0], ["C",-.91,1.4,0], ["N",-2.12,.7,0],
  ["C",-2.12,-.7,0], ["N",-.91,-1.4,0], ["N",1.61,1.13,0], ["C",2.43,0,0],
  ["N",1.61,-1.13,0], ["O",-.91,2.63,0], ["O",-3.19,-1.32,0], ["H",3.5,0,0],
];
export const bonds: [number, number][] = [
  [0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[1,6],[6,7],[7,8],[8,0],[2,9],[4,10],[7,11],
];
// Place the three hydrogens tetrahedrally around each methyl carbon.
for (const [index, angle] of [[3,150],[5,-90],[6,72]] as const) {
  const [,x,y] = atoms[index]!;
  const u = Math.cos(angle*Math.PI/180), v = Math.sin(angle*Math.PI/180);
  const carbon = atoms.length;
  atoms.push(["C",x+1.46*u,y+1.46*v,0]);
  bonds.push([index,carbon]);
  for (let i=0; i<3; i++) {
    const a = (i*2 + .45)*Math.PI/3;
    const side = 1.03*Math.cos(a);
    bonds.push([carbon,atoms.length]);
    atoms.push(["H",x+1.82*u-side*v,y+1.82*v+side*u,1.03*Math.sin(a)]);
  }
}
export const radii = { C: .55, N: .52, O: .49, H: .33 };
export const finish = { C: "#4a4f51", N: "#12a594", O: "#e0402f", H: "#f4f3ee" };
