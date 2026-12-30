/** Name tags for the parts on each bench. `o` is where the tag sits from its part, as a share of the stage's height. */
import * as THREE from "three";
import type { Kart } from "./kart";
import type { V3 } from "./geometry";

export type Callout = { state: number; text: string; obj: THREE.Object3D; p: V3; o: [number, number]; key?: boolean };

export function callouts(k: Kart, bridge: THREE.Object3D): Callout[] {
  const c = (state: number, set: Record<string, THREE.Object3D>) => (name: string, text: string, p: V3, o: [number, number], key = false): Callout => {
    if (!set[name]) throw new Error(`No part called ${name}`);
    return { state, text, obj: set[name], p, o, key };
  };
  const m = c(2, k.motor.named), e = c(3, k.ecu.named), b = c(4, k.brain.named), s = c(5, k.cockpit.named), r = c(6, { bridge });
  return [
    m("nut", "Lock nut", [0, 0, 0], [0.015, 0.1]), m("sprocket", "Drive sprocket", [0, -0.03, 0], [0.09, 0.045]), m("shieldR", "End shield", [0, 0.09, 0], [-0.07, -0.05], true),
    m("bearingF", "Ball bearing", [0, -0.02, 0], [0.14, 0.02]), m("rotor", "Magnet rotor", [0, 0.034, 0], [-0.08, -0.1], true), m("stator", "Copper windings", [0, -0.07, 0], [0.09, 0.08], true),
    m("terminal", "Terminal box", [0, 0.13, 0], [-0.1, -0.03]), m("case", "Finned housing", [0, -0.1, 0], [0.1, 0.05], true), m("fan", "Cooling fan", [0, -0.07, 0], [0.05, 0.08]), m("cover", "Fan cover", [0, 0.09, 0], [-0.04, -0.05]),
    e("screws", "Lid screws", [0.1125, 0, 0.0725], [0.05, -0.04]), e("lid", "Heatsink lid", [-0.118, 0, 0.04], [-0.03, -0.07], true), e("pad", "Thermal pad", [0.08, 0, 0.056], [0.09, -0.02]),
    e("board", "Processor", [0.012, 0.006, 0.006], [0.27, 0.0], true), e("board", "Capacitors", [-0.082, 0.022, -0.05], [-0.06, -0.05]), e("board", "Sealed connector", [-0.115, 0.012, 0.03], [-0.03, 0.08]),
    e("seal", "Silicone seal", [0.12, 0, 0.05], [0.05, 0.05]), e("tray", "Cast housing", [-0.12, -0.02, 0.06], [-0.03, 0.05], true),
    b("shroud", "Shroud", [0.12, 0, 0.05], [0.06, -0.05]), b("fans", "Cooling fans", [-0.105, 0, 0.02], [-0.03, 0.07], true), b("cooler", "Copper heat pipes", [0.12, 0.018, 0.036], [0.04, 0.05], true),
    b("board", "AI processor", [-0.022, 0.003, 0], [-0.17, -0.04], true), b("board", "Memory", [-0.066, 0.002, 0.026], [-0.1, 0.05]), b("board", "Power stages", [0.06, 0.006, 0.05], [0.11, 0.03]), b("backplate", "Backplate", [0.13, 0, 0.05], [0.05, 0.05]),
    s("interface", "Interface", [0.05, -0.041, 0], [0.05, 0.03], true), s("logic", "Logic", [0, -0.041, 0], [0.03, 0.06], true), s("data", "Data", [0, -0.041, 0], [0.05, 0.05], true),
    s("bezel", "Display bezel", [0, 0.056, 0], [-0.08, -0.05]), s("pcb", "Circuit board", [0, 0.047, 0], [-0.06, -0.09]), s("shell", "Rear housing", [0, 0.054, 0], [-0.02, -0.12]), s("wheel", "Steering wheel", [0.15, 0.03, 0], [0.05, -0.05]), s("hub", "Quick-release hub", [0, -0.03, 0], [0.05, 0.12]), s("column", "Steering column", [0, 0, -0.3], [-0.02, -0.08]),
    r("bridge", "Pylon", [6, 9.6, 0.4], [0.09, -0.03], true), r("bridge", "Stay cables", [-1.5, 5.1, 1], [-0.07, -0.06], true), r("bridge", "Cable anchor", [0, 0.05, 1.62], [-0.05, -0.13]), r("bridge", "Box-girder deck", [-1.5, -0.4, 1.5], [-0.05, 0.07], true),
  ];
}
