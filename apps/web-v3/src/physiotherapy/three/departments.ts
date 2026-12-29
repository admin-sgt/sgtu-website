/** The six department models: which structures each one shows, the pose, and where it is seen from. */
import * as THREE from "three";
import chestUrl from "../media/model/chest.glb?url";
import neuroUrl from "../media/model/neuro.glb?url";
import pelvisUrl from "../media/model/pelvis.glb?url";
import { Figure, loadBody, loadStill, nameOf, type Pose } from "./body";
import { lights, turnable, View } from "./studio";

const FOV = 23.9, set = (s: string) => new Set(s.split(" "));
const trunk = set("skull mandible upper_teeth lower_teeth cervical_vertebrae thoracic_vertebrae intervertebral_discs ribs_r ribs_l costal_cartilage_r costal_cartilage_l sternum clavicle_r clavicle_l scapula_r scapula_l humerus_r humerus_l lumbar_vertebrae");
const cuff = set("supraspinatus_r infraspinatus_r teres_minor_r subscapularis_r teres_major_r levator_scapulae_r rhomboids_r");
const nerve = set("skull mandible upper_teeth cervical_vertebrae thoracic_vertebrae lumbar_vertebrae intervertebral_discs sacrum clavicle_l scapula_l ribs_l sternum"), opened = set("skull cervical_vertebrae thoracic_vertebrae lumbar_vertebrae");
const chest = set("thoracic_vertebrae lumbar_vertebrae intervertebral_discs ribs_r costal_cartilage_r sternum clavicle_r cervical_vertebrae");

type Setup = { /** Height looked at and how much of the body fills the frame, in metres. */ y: number; h: number; base: number; keep?: (id: string) => boolean; cut?: (id: string) => boolean; pose?: Pose; organs?: string; alone?: boolean; floor?: boolean; shade?: number; key?: number };
const running: Pose = {
  pelvis: { flexion: 8 }, spine_02: { flexion: 4, rotation: -8 }, spine_04: { rotation: -10 }, neck_01: { rotation: 10, flexion: -6 }, thigh_r: { flexion: 68 }, shin_r: { flexion: 92 }, foot_r: { dorsiflexion: 6 }, thigh_l: { flexion: -22 }, shin_l: { flexion: 16 }, foot_l: { dorsiflexion: -26 }, toes_l: { extension: 34 },
  upper_arm_r: { flexion: -46, abduction: 8 }, forearm_r: { flexion: 88 }, radius_r: { supination: -80 }, upper_arm_l: { flexion: 40, abduction: 2 }, forearm_l: { flexion: 96 }, radius_l: { supination: -80 },
};
const reaching: Pose = { upper_arm_r: { abduction: 158, flexion: 8 }, forearm_r: { flexion: 8 }, upper_arm_l: { abduction: 18, flexion: 10 }, forearm_l: { flexion: 12 }, radius_l: { supination: -60 }, spine_02: { side_bend: 5 }, spine_04: { side_bend: 6 }, thigh_r: { abduction: 3 }, thigh_l: { abduction: 3 } };
const setups: Record<string, Setup> = {
  orthopaedics: { y: 1.31, h: 0.84, base: -205, keep: (i) => trunk.has(i) || cuff.has(i), pose: { upper_arm_r: { abduction: 14 }, upper_arm_l: { abduction: 14 } }, shade: 0.45 },
  neurology: { y: 1.4, h: 0.62, base: 68, keep: (i) => nerve.has(i), cut: (i) => opened.has(i), organs: neuroUrl, shade: 0.4 },
  cardiopulmonary: { y: 1.22, h: 0.6, base: -34, keep: (i) => chest.has(i), organs: chestUrl, shade: 0.4 },
  sports: { y: 0.86, h: 1.9, base: 62, pose: running, floor: true },
  obstetrics: { y: 0.87, h: 0.58, base: 24, organs: pelvisUrl, alone: true, shade: 0.45 },
  community: { y: 1.06, h: 2.24, base: 22, pose: reaching, floor: true },
};

export async function department(canvas: HTMLCanvasElement, id: string, title: string, say?: (name: string) => void) {
  const s = setups[id]!, [body, organs] = await Promise.all([s.alone ? undefined : loadBody(), s.organs ? loadStill(s.organs) : undefined]);
  const fig = new Figure(), view = new View(canvas, FOV), at = new THREE.Vector3(0, s.y, 0), spin = new THREE.Group(), hold = new THREE.Group();
  if (body) fig.jointed(body); if (organs) fig.still(organs);
  if (s.keep) fig.show(s.keep, s.cut);
  fig.state.shade.value = s.shade ?? 1; if (s.pose) fig.pose(s.pose);
  const box = new THREE.Vector3();
  if (s.floor) { const low = Math.min(...["foot_r", "foot_l", "toes_r", "toes_l"].map((j) => fig.joint(j).y)); fig.root.position.y = -low + (id === "sports" ? 0.02 : 0.0); box.copy(fig.joint("pelvis")); box.y = 0; }
  // The model turns about the middle of what is shown, at the height looked at.
  fig.root.position.x -= box.x; fig.root.position.z -= box.z; if (!s.floor) fig.root.position.z += 0.02; fig.root.position.y -= s.y; hold.position.copy(at); spin.add(fig.root); hold.add(spin); view.scene.add(hold, lights(s.h * 0.8, at, { key: s.key, low: s.floor }));
  if (s.floor) { const f = new THREE.Mesh(new THREE.CircleGeometry(3, 48), new THREE.ShadowMaterial({ opacity: 0.42 })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; view.scene.add(f); }
  view.camera.position.set(0, s.y + 0.04 * s.h, (s.h / 36) * 85 * 1.04); view.camera.lookAt(at);
  const hand = turnable(view, spin, (s.base * Math.PI) / 180, { label: title, tilt: s.floor ? 0.12 : 0.4 });

  // Point at a structure, or tap it, to read its name.
  let point: [number, number] | undefined, wipe: number | undefined, turned: ((by: number) => void) | undefined;
  const find = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); point = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; view.draw(); };
  canvas.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" && !hand.dragging) { hand.wait(2); find(e); } });
  canvas.addEventListener("pointermove", () => { if (hand.dragging && fig.state.hot.value >= 0) { fig.state.hot.value = -1; say?.(""); } });
  canvas.addEventListener("pointerup", (e) => { if (hand.moved < 6) { hand.wait(4); find(e); } });
  canvas.addEventListener("pointerleave", () => { fig.state.hot.value = -1; say?.(""); view.draw(); });
  view.tick = (dt) => {
    let more = hand.step(dt);
    if (turned) { turned(hand.gone); if (!hand.waiting && fig.state.hot.value >= 0) { fig.state.hot.value = -1; say?.(""); } } // the part has moved on from under the pointer
    if (point && !hand.dragging) { const c = view.probe(point[0], point[1], (on) => fig.finding(on)); fig.state.hot.value = c; say?.(c < 0 ? "" : (nameOf(c) ?? "")); point = undefined; }
    if (wipe !== undefined) { const w = fig.state.wipe, d = Math.sign(wipe - w.value) * dt * 1.9; w.value = Math.abs(wipe - w.value) <= Math.abs(d) ? wipe : w.value + d; if (w.value === wipe) { if (wipe > 1.9) w.value = 99; wipe = undefined; } else more = true; }
    return more;
  };
  await view.warm();
  return {
    view, enter: () => hand.enter(-0.9), hasMuscle: !!s.floor,
    /** Keeps the model turning, one round in 14 seconds, and tells how far it has gone; with nothing given, stops. */
    turn(told?: (by: number) => void) { turned = told; hand.spin(told ? (Math.PI * 2) / 14 : 0); },
    /** Draws the muscle down off the skeleton, or back up over it. */
    muscle(on: boolean) { const w = fig.state.wipe; w.value = Math.min(w.value, 1.95); wipe = on ? 1.95 : -0.1; view.draw(); },
  };
}
