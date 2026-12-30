/** The periodic table: symbols and names in order; everything else is worked out from the number. */
const text = "H Hydrogen,He Helium,Li Lithium,Be Beryllium,B Boron,C Carbon,N Nitrogen,O Oxygen,F Fluorine,Ne Neon,Na Sodium,Mg Magnesium,Al Aluminium,Si Silicon,P Phosphorus,S Sulfur,Cl Chlorine,Ar Argon,K Potassium,Ca Calcium,Sc Scandium,Ti Titanium,V Vanadium,Cr Chromium,Mn Manganese,Fe Iron,Co Cobalt,Ni Nickel,Cu Copper,Zn Zinc,Ga Gallium,Ge Germanium,As Arsenic,Se Selenium,Br Bromine,Kr Krypton,Rb Rubidium,Sr Strontium,Y Yttrium,Zr Zirconium,Nb Niobium,Mo Molybdenum,Tc Technetium,Ru Ruthenium,Rh Rhodium,Pd Palladium,Ag Silver,Cd Cadmium,In Indium,Sn Tin,Sb Antimony,Te Tellurium,I Iodine,Xe Xenon,Cs Caesium,Ba Barium,La Lanthanum,Ce Cerium,Pr Praseodymium,Nd Neodymium,Pm Promethium,Sm Samarium,Eu Europium,Gd Gadolinium,Tb Terbium,Dy Dysprosium,Ho Holmium,Er Erbium,Tm Thulium,Yb Ytterbium,Lu Lutetium,Hf Hafnium,Ta Tantalum,W Tungsten,Re Rhenium,Os Osmium,Ir Iridium,Pt Platinum,Au Gold,Hg Mercury,Tl Thallium,Pb Lead,Bi Bismuth,Po Polonium,At Astatine,Rn Radon,Fr Francium,Ra Radium,Ac Actinium,Th Thorium,Pa Protactinium,U Uranium,Np Neptunium,Pu Plutonium,Am Americium,Cm Curium,Bk Berkelium,Cf Californium,Es Einsteinium,Fm Fermium,Md Mendelevium,No Nobelium,Lr Lawrencium,Rf Rutherfordium,Db Dubnium,Sg Seaborgium,Bh Bohrium,Hs Hassium,Mt Meitnerium,Ds Darmstadtium,Rg Roentgenium,Cn Copernicium,Nh Nihonium,Fl Flerovium,Mc Moscovium,Lv Livermorium,Ts Tennessine,Og Oganesson";
const noble = [0, 2, 10, 18, 36, 54, 86, 118];
/** Subshells in the order they fill: [shell, capacity]. */
const order = [[1, 2], [2, 2], [2, 6], [3, 2], [3, 6], [4, 2], [3, 10], [4, 6], [5, 2], [4, 10], [5, 6], [6, 2], [4, 14], [5, 10], [6, 6], [7, 2], [5, 14], [6, 10], [7, 6]] as const;
/** Where the measured arrangement differs from that rule. */
const odd: Record<number, string> = { 24: "2 8 13 1", 29: "2 8 18 1", 41: "2 8 18 12 1", 42: "2 8 18 13 1", 44: "2 8 18 15 1", 45: "2 8 18 16 1", 46: "2 8 18 18", 47: "2 8 18 18 1", 57: "2 8 18 18 9 2", 58: "2 8 18 19 9 2", 64: "2 8 18 25 9 2", 78: "2 8 18 32 17 1", 79: "2 8 18 32 18 1", 89: "2 8 18 32 18 9 2", 90: "2 8 18 32 18 10 2", 91: "2 8 18 32 20 9 2", 92: "2 8 18 32 21 9 2", 93: "2 8 18 32 22 9 2", 96: "2 8 18 32 25 9 2", 103: "2 8 18 32 32 8 3" };
const shells = (z: number) => { if (odd[z]) return odd[z]!.split(" ").map(Number); const s: number[] = []; let left = z; for (const [n, cap] of order) { if (!left) break; const k = Math.min(cap, left); s[n - 1] = (s[n - 1] ?? 0) + k; left -= k; } return s; };
const metalloid = [5, 14, 32, 33, 51, 52], nonmetal = [1, 6, 7, 8, 15, 16, 34], halogen = [9, 17, 35, 53, 85, 117];

export const elements = text.split(",").map((t, i) => {
  const z = i + 1, [symbol, name] = t.split(" ") as [string, string];
  const period = noble.findIndex((n) => z <= n), first = z - noble[period - 1]!, back = noble[period]! - z;
  const f = (z >= 57 && z <= 71) || (z >= 89 && z <= 103);
  const col = f ? 3 + (z < 72 ? z - 57 : z - 89) : z === 1 ? 1 : first <= 2 && z !== 2 ? first : 18 - back;
  const row = f ? (z < 72 ? 9 : 10) : period;
  const family = halogen.includes(z) ? "Halogen" : nonmetal.includes(z) ? "Nonmetal" : metalloid.includes(z) ? "Metalloid" : col === 18 ? "Noble gas" : f ? (z < 72 ? "Lanthanide" : "Actinide") : col === 1 ? "Alkali metal" : col === 2 ? "Alkaline earth metal" : col <= 12 ? "Transition metal" : "Post-transition metal";
  return { z, symbol, name, col, row, family, shells: shells(z) };
});
export type Element = (typeof elements)[number];
