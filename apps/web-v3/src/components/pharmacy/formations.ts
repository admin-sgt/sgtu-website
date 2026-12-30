/**
 * Where the atoms stand. Every formation is drawn in a frame of so many pixels,
 * like a picture; molecule.ts scales the frame to the page. A change here, or in
 * glass.ts, needs the still pictures drawn again (see data/schools/README.md). It is a sculpture:
 * one ring for the faculty and five large atoms for the five levels of study. It
 * is not, and does not claim to be, any real compound.
 */
export type Tint = [r: number, g: number, b: number];
export type Atom = { id?: string; /** x, y in the frame; z towards you. */ at: [x: number, y: number, z: number]; r: number; kind: "glass" | "flask" | "photo"; tint?: Tint; photo?: number; /** Drawn in after the picture has loaded. */ late?: number; /** Where the liquid stands in a flask, -1 to 1. */ fill?: number };
export type Bond = { from: number; to: number; double?: boolean; r?: number };
export type Formation = { frame: [w: number, h: number]; /** What it turns about. */ pivot: [number, number]; atoms: Atom[]; bonds: Bond[] };

const teal: Tint = [0.05, 0.62, 0.64], mint: Tint = [0.42, 0.94, 0.78], ice: Tint = [0.78, 0.97, 0.95], amber: Tint = [1, 0.62, 0.13];

export const wide: Formation = {
  frame: [1600, 900],
  pivot: [1150, 455],
  atoms: [
    // the ring
    { at: [1190, 366, -60], r: 37, kind: "flask", tint: mint },
    { at: [1078, 344, 10], r: 31, kind: "glass", tint: teal },
    { at: [1002, 432, 90], r: 39, kind: "flask", tint: teal },
    { at: [1038, 536, 70], r: 33, kind: "glass", tint: ice },
    { at: [1148, 558, 10], r: 38, kind: "flask", tint: mint },
    { at: [1218, 470, -60], r: 29, kind: "glass", tint: teal },
    // five levels of study
    { id: "diploma", at: [950, 166, -30], r: 144, kind: "photo", photo: 0 },
    { id: "bachelor", at: [1302, 168, -20], r: 147, kind: "photo", photo: 1 },
    { id: "master", at: [1426, 458, 20], r: 142, kind: "photo", photo: 2 },
    { id: "pharmd", at: [1288, 722, 20], r: 138, kind: "photo", photo: 3 },
    { id: "phd", at: [962, 738, 10], r: 142, kind: "photo", photo: 4 },
    // the chain that leads on, down and out of the picture
    { at: [886, 492, 170], r: 31, kind: "glass", tint: ice },
    { at: [806, 600, 200], r: 43, kind: "flask", tint: amber },
    { at: [762, 734, 190], r: 29, kind: "glass", tint: teal },
    // what is still joining as you arrive
    { at: [1126, 44, -120], r: 18, kind: "glass", tint: mint, late: 0.5 },
    { at: [1512, 66, -110], r: 22, kind: "glass", tint: teal, late: 0.7 },
    { at: [1540, 640, 60], r: 21, kind: "glass", tint: ice, late: 0.9 },
    { at: [1496, 836, 90], r: 23, kind: "glass", tint: mint, late: 1.1 },
    { at: [1124, 848, -80], r: 18, kind: "glass", tint: teal, late: 1.3 },
    { at: [776, 62, -110], r: 20, kind: "glass", tint: ice, late: 1.5 },
    // out of the picture: the bond to it crosses the lower edge, and the page's line work goes on from there
    { at: [806, 990, 190], r: 40, kind: "flask", tint: mint },
  ],
  bonds: [
    { from: 0, to: 1, double: true }, { from: 1, to: 2 }, { from: 2, to: 3, double: true }, { from: 3, to: 4 }, { from: 4, to: 5, double: true }, { from: 5, to: 0 },
    { from: 1, to: 6 }, { from: 0, to: 7 }, { from: 5, to: 8 }, { from: 4, to: 9 }, { from: 3, to: 10 },
    { from: 2, to: 11 }, { from: 11, to: 12 }, { from: 12, to: 13 },
    { from: 6, to: 14, r: 9 }, { from: 7, to: 15, r: 9 }, { from: 8, to: 16, r: 9 }, { from: 9, to: 17, r: 9 }, { from: 10, to: 18, r: 9 }, { from: 6, to: 19, r: 9 }, { from: 13, to: 20 },
  ],
};

/** The same molecule for a tall, narrow screen. */
export const narrow: Formation = {
  frame: [780, 900],
  pivot: [385, 440],
  atoms: [
    { at: [410, 374, -60], r: 32, kind: "flask", tint: mint },
    { at: [312, 352, 20], r: 27, kind: "glass", tint: teal },
    { at: [247, 431, 70], r: 33, kind: "flask", tint: teal },
    { at: [281, 526, 60], r: 28, kind: "glass", tint: ice },
    { at: [381, 545, 10], r: 33, kind: "flask", tint: mint },
    { at: [431, 464, -60], r: 26, kind: "glass", tint: teal },
    { id: "diploma", at: [180, 162, -30], r: 140, kind: "photo", photo: 0 },
    { id: "bachelor", at: [556, 160, -30], r: 140, kind: "photo", photo: 1 },
    { id: "master", at: [632, 444, 20], r: 105, kind: "photo", photo: 2 },
    { id: "pharmd", at: [550, 716, 20], r: 136, kind: "photo", photo: 3 },
    { id: "phd", at: [186, 714, 10], r: 138, kind: "photo", photo: 4 },
    { at: [134, 440, 90], r: 23, kind: "glass", tint: ice },
    { at: [62, 520, 100], r: 32, kind: "flask", tint: amber },
    { at: [370, 44, -100], r: 17, kind: "glass", tint: mint, late: 0.5 },
    { at: [738, 280, -50], r: 18, kind: "glass", tint: ice, late: 0.8 },
    { at: [738, 642, -30], r: 17, kind: "glass", tint: teal, late: 1.1 },
    { at: [26, 622, 70], r: 18, kind: "glass", tint: teal, late: 1.4 },
  ],
  bonds: [
    { from: 0, to: 1, double: true }, { from: 1, to: 2 }, { from: 2, to: 3, double: true }, { from: 3, to: 4 }, { from: 4, to: 5, double: true }, { from: 5, to: 0 },
    { from: 1, to: 6 }, { from: 0, to: 7 }, { from: 5, to: 8 }, { from: 4, to: 9 }, { from: 3, to: 10 }, { from: 2, to: 11 }, { from: 11, to: 12 },
    { from: 6, to: 13, r: 9 }, { from: 8, to: 14, r: 9 }, { from: 9, to: 15, r: 9 }, { from: 12, to: 16, r: 9 },
  ],
};

/** Far behind and close in front, out of focus: drawn once, blurred, and never live. */
export const behind: Formation = {
  frame: [1600, 900],
  pivot: [800, 450],
  atoms: [
    { at: [120, 210, 0], r: 74, kind: "glass", tint: teal }, { at: [372, 96, 0], r: 58, kind: "glass", tint: ice }, { at: [585, 236, 0], r: 80, kind: "flask", tint: teal },
    { at: [830, 330, 0], r: 60, kind: "glass", tint: teal }, { at: [-40, 470, 0], r: 60, kind: "glass", tint: ice }, { at: [1190, 80, 0], r: 66, kind: "glass", tint: teal }, { at: [1610, 640, 0], r: 88, kind: "flask", tint: mint }, { at: [1130, 470, 0], r: 58, kind: "glass", tint: ice },
  ],
  bonds: [{ from: 0, to: 1, r: 22 }, { from: 1, to: 2, r: 22 }, { from: 2, to: 3, r: 22 }, { from: 0, to: 4, r: 22 }, { from: 3, to: 5, r: 22 }, { from: 3, to: 7, r: 22 }, { from: 7, to: 6, r: 22 }],
};

/**
 * All thirteen programmes: a ring for the faculty, and from it a branch for each of its four groups. The eight master's
 * programmes hang in pairs from a chain. `id` is the programme's place in its group; Study.astro puts the names to them.
 */
export const tree: Formation = {
  frame: [1000, 800],
  pivot: [470, 400],
  atoms: [
    // the ring
    { at: [326, 322, -36], r: 25, kind: "glass", tint: teal }, { at: [408, 369, 12], r: 28, kind: "glass", tint: ice }, { at: [408, 463, 48], r: 25, kind: "glass", tint: teal },
    { at: [326, 510, 36], r: 28, kind: "glass", tint: ice }, { at: [244, 463, -12], r: 25, kind: "glass", tint: teal }, { at: [244, 369, -48], r: 28, kind: "glass", tint: ice },
    // the chain the master's programmes hang from, and the atom that joins the bachelor's
    { at: [492, 352, 10], r: 18, kind: "glass", tint: ice }, { at: [628, 398, 50], r: 18, kind: "glass", tint: ice }, { at: [764, 352, 10], r: 18, kind: "glass", tint: ice }, { at: [900, 398, 50], r: 18, kind: "glass", tint: ice }, { at: [172, 298, 10], r: 20, kind: "glass", tint: ice },
    { id: "bachelor-0", at: [78, 396, 70], r: 50, kind: "flask", tint: mint, fill: -0.02 }, { id: "bachelor-1", at: [94, 176, 10], r: 47, kind: "flask", tint: mint, fill: -0.02 }, { id: "bachelor-2", at: [252, 166, -30], r: 50, kind: "flask", tint: mint, fill: -0.02 },
    { id: "master-0", at: [492, 204, 60], r: 45, kind: "flask", tint: teal, fill: -0.02 }, { id: "master-1", at: [628, 238, 0], r: 45, kind: "flask", tint: teal, fill: -0.02 }, { id: "master-2", at: [764, 204, 60], r: 45, kind: "flask", tint: teal, fill: -0.02 }, { id: "master-3", at: [900, 238, 0], r: 45, kind: "flask", tint: teal, fill: -0.02 },
    { id: "master-4", at: [492, 512, -30], r: 45, kind: "flask", tint: teal, fill: -0.02 }, { id: "master-5", at: [628, 556, 70], r: 45, kind: "flask", tint: teal, fill: -0.02 }, { id: "master-6", at: [764, 512, -30], r: 45, kind: "flask", tint: teal, fill: -0.02 }, { id: "master-7", at: [900, 556, 70], r: 45, kind: "flask", tint: teal, fill: -0.02 },
    { id: "doctoral-0", at: [350, 664, 90], r: 56, kind: "flask", tint: ice, fill: -0.02 }, { id: "diploma-0", at: [136, 588, 40], r: 54, kind: "flask", tint: mint, fill: -0.02 },
  ],
  bonds: [
    { from: 0, to: 1, double: true, r: 10 }, { from: 1, to: 2, r: 9 }, { from: 2, to: 3, double: true, r: 10 }, { from: 3, to: 4, r: 9 }, { from: 4, to: 5, double: true, r: 10 }, { from: 5, to: 0, r: 9 },
    { from: 1, to: 6, r: 9 }, { from: 6, to: 7, r: 9 }, { from: 7, to: 8, r: 9 }, { from: 8, to: 9, r: 9 }, { from: 5, to: 10, r: 9 },
    { from: 10, to: 11, r: 8 }, { from: 10, to: 12, r: 8 }, { from: 10, to: 13, r: 8 },
    { from: 6, to: 14, r: 8 }, { from: 7, to: 15, r: 8 }, { from: 8, to: 16, r: 8 }, { from: 9, to: 17, r: 8 }, { from: 6, to: 18, r: 8 }, { from: 7, to: 19, r: 8 }, { from: 8, to: 20, r: 8 }, { from: 9, to: 21, r: 8 },
    { from: 3, to: 22, r: 9 }, { from: 4, to: 23, r: 9 },
  ],
};
/** What a liquid can be. Amber is for the one that is chosen. */
export const liquids = { mint, teal, ice, amber };

/** The end of the page: bonds from every side come together in one flask. The hero's glass, gathered up. */
export const close: Formation = {
  frame: [1600, 900],
  pivot: [1130, 450],
  atoms: [
    { at: [1130, 452, 60], r: 196, kind: "flask", tint: amber, fill: 0.08 },
    { at: [846, 262, -40], r: 60, kind: "flask", tint: mint }, { at: [1318, 150, -70], r: 54, kind: "glass", tint: teal }, { at: [1474, 402, 30], r: 64, kind: "flask", tint: teal }, { at: [1368, 716, 40], r: 52, kind: "glass", tint: ice }, { at: [962, 752, 10], r: 58, kind: "flask", tint: mint }, { at: [1048, 118, -110], r: 40, kind: "glass", tint: ice },
    // out of the picture, one beyond each of them
    { at: [700, -60, -90], r: 40, kind: "glass", tint: teal }, { at: [1430, -90, -100], r: 40, kind: "glass", tint: ice }, { at: [1720, 250, 10], r: 40, kind: "glass", tint: mint }, { at: [1580, 960, 60], r: 40, kind: "glass", tint: teal }, { at: [850, 1010, 30], r: 40, kind: "glass", tint: ice }, { at: [1010, -110, -130], r: 36, kind: "glass", tint: teal },
  ],
  bonds: [
    { from: 0, to: 1, r: 19 }, { from: 0, to: 2, r: 19 }, { from: 0, to: 3, r: 19 }, { from: 0, to: 4, r: 19 }, { from: 0, to: 5, r: 19 }, { from: 0, to: 6, r: 14 },
    { from: 1, to: 7, r: 14 }, { from: 2, to: 8, double: true, r: 17 }, { from: 3, to: 9, r: 14 }, { from: 4, to: 10, double: true, r: 17 }, { from: 5, to: 11, r: 14 }, { from: 6, to: 12, r: 11 },
  ],
};
/** The same on a phone. */
export const closeNarrow: Formation = {
  frame: [780, 640],
  pivot: [390, 320],
  atoms: [
    { at: [390, 330, 60], r: 150, kind: "flask", tint: amber, fill: 0.08 },
    { at: [152, 190, -30], r: 50, kind: "flask", tint: mint }, { at: [520, 86, -60], r: 42, kind: "glass", tint: teal }, { at: [648, 282, 30], r: 52, kind: "flask", tint: teal }, { at: [596, 532, 40], r: 42, kind: "glass", tint: ice }, { at: [204, 540, 10], r: 46, kind: "flask", tint: mint },
    { at: [-50, 40, -60], r: 34, kind: "glass", tint: teal }, { at: [600, -90, -80], r: 34, kind: "glass", tint: ice }, { at: [850, 180, 10], r: 34, kind: "glass", tint: mint }, { at: [760, 720, 60], r: 34, kind: "glass", tint: teal }, { at: [60, 740, 30], r: 34, kind: "glass", tint: ice },
  ],
  bonds: [
    { from: 0, to: 1, r: 16 }, { from: 0, to: 2, r: 16 }, { from: 0, to: 3, r: 16 }, { from: 0, to: 4, r: 16 }, { from: 0, to: 5, r: 16 },
    { from: 1, to: 6, r: 12 }, { from: 2, to: 7, double: true, r: 15 }, { from: 3, to: 8, r: 12 }, { from: 4, to: 9, double: true, r: 15 }, { from: 5, to: 10, r: 12 },
  ],
};

/** How thick a bond is unless it says otherwise, and how far the two rods of a double one stand from its middle. */
export const BOND = 11, GAP = 0.13;
/** How far off the camera stands, in hundreds of frame pixels. */
export const FAR = 19;
/** Where the atoms are seen at rest, in frame pixels: nearer ones a little larger and further out. */
export const atRest = (f: Formation) => f.atoms.map((a) => {
  const near = FAR / (FAR - a.at[2] / 100);
  return { ...a, x: f.pivot[0] + (a.at[0] - f.pivot[0]) * near, y: f.pivot[1] + (a.at[1] - f.pivot[1]) * near, size: a.r * near };
});
