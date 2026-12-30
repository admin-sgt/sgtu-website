/** One leg, seated: the thigh lies level and the shin swings down from it through 135 degrees. */
import * as THREE from "three";
import { Figure, loadBody } from "./body";
import { lights, View } from "./studio";

const bones = new Set("femur_r patella_r tibia_r fibula_r foot_bones_r patellar_ligament_r".split(" "));
const flesh = new Set("rectus_femoris vastus_intermedius vastus_lateralis vastus_medialis biceps_femoris_long biceps_femoris_short gastrocnemius_lateral gastrocnemius_medial soleus fibularis_longus fibularis_brevis tibialis_anterior extensor_digitorum_longus extensor_hallucis_longus calcaneal_tendon semitendinosus semimembranosus popliteus tibialis_posterior flexor_digitorum_longus flexor_hallucis_longus extensor_digitorum_brevis little_toe_muscles plantar_aponeurosis long_plantar_ligament flexor_digitorum_brevis quadratus_plantae interossei_foot extensor_hallucis_brevis abductor_hallucis iliotibial_tract".split(" ").map((n) => `${n}_r`));

export async function leg(canvas: HTMLCanvasElement, moved: (at: { knee: [number, number]; zero: number; now: number }) => void) {
  const fig = new Figure().jointed(await loadBody()), view = new View(canvas, 10.16), turn = new THREE.Group();
  fig.show((i) => bones.has(i) || flesh.has(i)); fig.state.shade.value = 0.55;
  turn.rotation.y = Math.PI / 2; turn.add(fig.root); view.scene.add(turn, lights(0.75, new THREE.Vector3(0.05, 0, 0), { key: 3.4, rim: 2.4 }));
  view.scene.environmentIntensity = 0.95; view.camera.position.set(0.17, 0.25, 4.2); view.camera.lookAt(0.17, -0.125, 0);
  let angle = 0, want = 0, wipe = 9, goal = 9;
  const v = new THREE.Vector3(), flat = (name: string): [number, number] => { fig.bone(name).getWorldPosition(v).project(view.camera); return [(v.x + 1) / 2, (1 - v.y) / 2]; };
  const bend = (a: number) => {
    fig.root.position.set(0, 0, 0); fig.pose({ thigh_r: { flexion: 90 }, shin_r: { flexion: a }, foot_r: { dorsiflexion: a < 60 ? -8 : -8 * (1 - Math.min(1, (a - 60) / 60)) } });
    fig.root.position.copy(fig.joint("shin_r")).negate(); view.scene.updateMatrixWorld(true);
  };
  const report = () => { const k = flat("shin_r"), a = flat("foot_r"); return { k, d: (Math.atan2((a[1] - k[1]) * 2, (a[0] - k[0]) * 3) * 180) / Math.PI }; };
  bend(0); const zero = report().d;
  view.tick = (dt) => {
    angle += (want - angle) * (1 - Math.exp(-dt * 10)); if (Math.abs(want - angle) < 0.05) angle = want; bend(angle);
    const w = fig.state.wipe, d = dt * 0.55; if (wipe !== goal) { wipe = Math.abs(goal - wipe) <= d ? goal : wipe + Math.sign(goal - wipe) * d; w.value = wipe >= 1.0 ? 99 : wipe; }
    const r = report(); moved({ knee: r.k, zero, now: r.d }); return angle !== want || wipe !== goal;
  };
  await view.warm();
  return { view, bend(a: number) { want = a; view.draw(); }, get angle() { return angle; }, muscle(on: boolean) { wipe = Math.min(wipe, 1.0); goal = on ? 1.0 : 0.0; view.draw(); }, jump(a: number) { angle = want = a; view.draw(); } };
}
