/** One machine on its own stage: working, swaying a little so its depth is seen, and free to be turned by hand. */
import * as THREE from "three";
import { finish } from "./finish";
import { surfaces, type Surfaces } from "./kit";
import { diathermy, dynamometer, gaitTrainer } from "./machines";
import { calm, studio, turnable, View } from "./studio";

/** `wide` and `high` are what the picture holds, in metres; `at` is the height of its middle. The box in the page has the same shape. */
const machines = {
  "gait-trainer": { make: gaitTrainer, turn: -38, wide: 3.24, high: 2.96, at: 1.17, x: -0.02 },
  dynamometer: { make: dynamometer, turn: -36, wide: 2.62, high: 2.12, at: 0.8, x: 0.02 },
  diathermy: { make: diathermy, turn: -21, wide: 1.9, high: 2.08, at: 0.86, x: 0 },
} as const;
export type MachineId = keyof typeof machines;
const fov = 21; let stock: Surfaces | undefined;

/** `told` hears the machine's clock and where its named parts are in the picture, 0 to 1 each way, before every frame. */
export async function exhibit(canvas: HTMLCanvasElement, id: MachineId, title: string, told?: (time: number, spots: [number, number][]) => void) {
  const m = machines[id], v = new View(canvas, fov), at = new THREE.Vector3(m.x, m.at, 0), away = m.high / 2 / Math.tan((fov * Math.PI) / 360), size = Math.max(m.wide, m.high);
  v.scene.environment = studio().clinic; v.scene.environmentIntensity = 0.47; const film = finish(v, away, 1.1);
  const sun = (color: string, power: number, x: number, y: number, z: number, map = 0, blur = 0) => { const l = new THREE.DirectionalLight(color, power); l.position.set(x, y, z).normalize().multiplyScalar(8).add(at); l.target.position.copy(at); if (map) { l.castShadow = true; const c = l.shadow.camera, r = size * 0.66; c.left = c.bottom = -r; c.right = c.top = r; c.near = 2; c.far = 14; l.shadow.mapSize.setScalar(map); l.shadow.radius = blur; l.shadow.normalBias = 0.0025; l.shadow.bias = -0.0003; } v.scene.add(l, l.target); };
  sun("#fffaf3", 2.65, -0.85, 1.05, 0.42, 2048, 8); sun("#edf4ff", 0.85, 0.04, 1, 0.04, 1024, 12); sun("#d3e8ff", 2.6, 0.9, 0.45, -0.75); sun("#e7f2ff", 0.36, 0.6, 0.1, 1);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.18, color: "#010807" })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  const machine = m.make((stock ??= surfaces())), hold = new THREE.Group(); hold.add(machine.body); v.scene.add(hold, floor); v.camera.position.set(m.x, m.at + away * 0.09, away); v.camera.lookAt(at);
  const base = (m.turn * Math.PI) / 180, hand = turnable(v, hold, base, { label: title, tilt: 0 }); hold.rotation.y = base; let time = 0; const pose = () => { machine.body.rotation.y = Math.sin(time * 0.45) * 0.14; machine.run(time + 1.2); if (warm) warm.intensity = 0.22 + 0.08 * Math.sin(time * 2.4); };
  // Between the electrodes of the heat unit the air itself seems to glow.
  const warm = id === "diathermy" ? new THREE.PointLight("#ff6a2a", 0.6, 1.6, 2) : undefined; if (warm) { warm.position.set(0, 1.66, 0.12); machine.body.add(warm); }
  const tell = () => { if (!told || !machine.spots) return; hold.updateMatrixWorld(true); told(time + 1.2, machine.spots(time + 1.2).map((s) => { const q = machine.body.localToWorld(new THREE.Vector3(...s)).project(v.camera); return [(q.x + 1) / 2, (1 - q.y) / 2]; })); };
  pose();
  v.tick = (dt) => { const more = hand.step(dt); if (calm) { tell(); return more; } time += dt; pose(); tell(); return true; };
  await film.warm(); v.camera.updateMatrixWorld(true); tell(); return v;
}
