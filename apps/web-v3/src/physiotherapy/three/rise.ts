/** The closing figure: it gets up from a crouch as the page is scrolled. */
import * as THREE from "three";
import { between, Figure, loadBody, type Pose } from "./body";
import { anatomyLights, View } from "./studio";

const crouch = (p: number, hip: number, knee: number, arm: number, elbow: number, curl: number): Pose => {
  const o: Pose = { pelvis: { flexion: p }, spine_02: { flexion: curl * 0.4 }, spine_04: { flexion: curl * 0.5 }, neck_01: { flexion: -p * 0.35 }, head: { flexion: -p * 0.3 } };
  for (const s of ["r", "l"]) {
    Object.assign(o, { [`thigh_${s}`]: { flexion: hip, abduction: 4 }, [`shin_${s}`]: { flexion: knee }, [`foot_${s}`]: { dorsiflexion: knee - hip + p }, [`upper_arm_${s}`]: { flexion: arm, abduction: -4 }, [`forearm_${s}`]: { flexion: elbow }, [`radius_${s}`]: { supination: -80 } });
    for (const f of ["index", "middle", "ring", "little"]) [14, 18, 10].forEach((x, i) => { o[`${f}_0${i + 1}_${s}`] = { flexion: x }; });
  }
  return o;
};
const poses = [crouch(42, 118, 108, 62, 18, 16), crouch(40, 98, 84, 52, 18, 14), crouch(28, 66, 56, 34, 18, 8), crouch(12, 30, 28, 14, 16, 3), crouch(0, 2, 3, -3, 14, 0)];

export async function rise(canvas: HTMLCanvasElement) {
  const fig = new Figure().jointed(await loadBody()), view = new View(canvas, 16), turn = new THREE.Group(), at = new THREE.Vector3(0, 0.88, 0);
  turn.rotation.y = 1.02; turn.add(fig.root); const floor = new THREE.Mesh(new THREE.CircleGeometry(4, 48), new THREE.ShadowMaterial({ opacity: 0.21 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  view.scene.add(turn, floor, anatomyLights(1.5, at, true)); view.scene.environmentIntensity = 0.48; view.camera.position.set(0, 1.0, 7.1); view.camera.lookAt(0, 0.86, 0);
  fig.pose({}); const sole = fig.joint("foot_r").y; let now = 0, want = 0;
  const stand = (t: number) => { const f = Math.min(3.999, Math.max(0, t) * 4), i = Math.floor(f); fig.root.position.set(0, 0, 0); fig.pose(between(poses[i]!, poses[i + 1]!, f - i)); const r = fig.joint("foot_r"), l = fig.joint("foot_l"); fig.root.position.set(0, sole - (r.y + l.y) / 2, -(r.z + l.z) / 2); };
  stand(0);
  view.tick = (dt) => { now += (want - now) * (1 - Math.exp(-dt * 6)); if (Math.abs(want - now) < 0.001) now = want; stand(now); return now !== want; };
  await view.warm();
  return { view, to(t: number) { want = t; view.draw(); }, jump(t: number) { now = want = t; view.draw(); } };
}
