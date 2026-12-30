/** The six department models: which structures each one shows, the pose, and where it is seen from. */
import * as THREE from "three";
import chestUrl from "../media/model/chest.glb?url";
import neuroUrl from "../media/model/neuro.glb?url";
import pelvisUrl from "../media/model/pelvis.glb?url";
import { Figure, loadBody, loadStill, nameOf, type Pose } from "./body";
import { anatomyLights, turnable, View } from "./studio";

const FOV = 23.9, set = (s: string) => new Set(s.split(" "));
const trunk = set("skull mandible upper_teeth lower_teeth cervical_vertebrae thoracic_vertebrae intervertebral_discs ribs_r ribs_l costal_cartilage_r costal_cartilage_l sternum clavicle_r clavicle_l scapula_r scapula_l humerus_r humerus_l lumbar_vertebrae");
const cuff = set("supraspinatus_r infraspinatus_r teres_minor_r subscapularis_r teres_major_r levator_scapulae_r rhomboids_r");
const nerve = set("skull mandible upper_teeth cervical_vertebrae thoracic_vertebrae lumbar_vertebrae intervertebral_discs sacrum clavicle_l scapula_l ribs_l sternum"), opened = set("skull cervical_vertebrae thoracic_vertebrae lumbar_vertebrae");
const chest = set("thoracic_vertebrae lumbar_vertebrae intervertebral_discs ribs_r costal_cartilage_r sternum clavicle_r cervical_vertebrae");

type Setup = { /** Height looked at and how much of the body fills the frame, in metres. */ y: number; h: number; base: number; keep?: (id: string) => boolean; cut?: (id: string) => boolean; pose?: Pose; organs?: string; alone?: boolean; floor?: boolean; /** A loaded barbell in the hands. */ bar?: boolean; shade?: number };
const running: Pose = {
  pelvis: { flexion: 8 }, spine_02: { flexion: 4, rotation: -8 }, spine_04: { rotation: -10 }, neck_01: { rotation: 10, flexion: -6 }, thigh_r: { flexion: 68 }, shin_r: { flexion: 92 }, foot_r: { dorsiflexion: 6 }, thigh_l: { flexion: -22 }, shin_l: { flexion: 16 }, foot_l: { dorsiflexion: -26 }, toes_l: { extension: 34 },
  upper_arm_r: { flexion: -46, abduction: 8 }, forearm_r: { flexion: 88 }, radius_r: { supination: -80 }, upper_arm_l: { flexion: 40, abduction: 2 }, forearm_l: { flexion: 96 }, radius_l: { supination: -80 },
};
const reaching: Pose = { upper_arm_r: { abduction: 158, flexion: 8 }, forearm_r: { flexion: 8 }, upper_arm_l: { abduction: 18, flexion: 10 }, forearm_l: { flexion: 12 }, radius_l: { supination: -60 }, spine_02: { side_bend: 5 }, spine_04: { side_bend: 6 }, thigh_r: { abduction: 3 }, thigh_l: { abduction: 3 } };
/** Both arms overhead on a wide grip, the fingers closed round the bar. */
const overhead = (o: Pose): Pose => {
  for (const s of ["r", "l"]) {
    Object.assign(o, { [`upper_arm_${s}`]: { abduction: 142, flexion: 6 }, [`forearm_${s}`]: { flexion: 6 }, [`radius_${s}`]: { supination: -70 } });
    for (const f of ["index", "middle", "ring", "little"]) [58, 74, 44].forEach((x, i) => { o[`${f}_0${i + 1}_${s}`] = { flexion: x }; });
  }
  return o;
};
const jerk = overhead({ thigh_r: { flexion: 52 }, shin_r: { flexion: 58 }, foot_r: { dorsiflexion: 6 }, thigh_l: { flexion: -26 }, shin_l: { flexion: 26 }, foot_l: { dorsiflexion: 2 }, toes_l: { extension: 40 } });
const squat = overhead({ pelvis: { flexion: 24 }, spine_02: { flexion: -8 }, spine_04: { flexion: -10 }, neck_01: { flexion: -6 }, thigh_r: { flexion: 112, abduction: 20 }, shin_r: { flexion: 112 }, foot_r: { dorsiflexion: 24 }, thigh_l: { flexion: 112, abduction: 20 }, shin_l: { flexion: 112 }, foot_l: { dorsiflexion: 24 } });
const setups: Record<string, Setup> = {
  orthopaedics: { y: 1.31, h: 0.84, base: -205, keep: (i) => trunk.has(i) || cuff.has(i), pose: { upper_arm_r: { abduction: 14 }, upper_arm_l: { abduction: 14 } }, shade: 0.45 },
  neurology: { y: 1.4, h: 0.62, base: 68, keep: (i) => nerve.has(i), cut: (i) => opened.has(i), organs: neuroUrl, shade: 0.4 },
  cardiopulmonary: { y: 1.22, h: 0.6, base: -34, keep: (i) => chest.has(i), organs: chestUrl, shade: 0.4 },
  sports: { y: 0.86, h: 1.9, base: 62, pose: running, floor: true },
  obstetrics: { y: 0.87, h: 0.58, base: 24, organs: pelvisUrl, alone: true, shade: 0.45 },
  community: { y: 1.06, h: 2.24, base: 22, pose: reaching, floor: true },
  stand: { y: 0.88, h: 1.92, base: 0, pose: { upper_arm_r: { abduction: 17 }, upper_arm_l: { abduction: 17 }, radius_r: { supination: 10 }, radius_l: { supination: 10 }, thigh_r: { abduction: 4 }, thigh_l: { abduction: 4 } }, floor: true },
  jerk: { y: 1.02, h: 2.3, base: 28, pose: jerk, floor: true, bar: true },
  squat: { y: 0.86, h: 1.95, base: 24, pose: squat, floor: true, bar: true },
};

/** A men's Olympic bar, 2.2 m long, with one large and one small plate at each end. */
function barbell() {
  const g = new THREE.Group(), steel = new THREE.MeshPhysicalMaterial({ color: "#b4b9b7", metalness: 1, roughness: 0.28 }), rubber = (c: string) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.62, clearcoat: 0.25, clearcoatRoughness: 0.5 });
  const rod = (r: number, l: number, x: number, m: THREE.Material) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 40), m); o.rotation.z = Math.PI / 2; o.position.x = x; o.castShadow = o.receiveShadow = true; g.add(o); };
  const plate = (r: number, w: number, x: number, c: string) => { const e = w * 0.16, p = [[0.026, 0], [r * 0.3, 0], [r * 0.34, w * 0.14], [r * 0.8, w * 0.14], [r * 0.85, 0], [r - e, 0], [r, e], [r, w - e], [r - e, w], [r * 0.85, w], [r * 0.8, w * 0.86], [r * 0.34, w * 0.86], [r * 0.3, w], [0.026, w]].map(([a, b]) => new THREE.Vector2(a, b)); const o = new THREE.Mesh(new THREE.LatheGeometry(p, 96), rubber(c)); o.rotation.z = -Math.PI / 2; o.position.x = x - w / 2; o.castShadow = o.receiveShadow = true; g.add(o); };
  rod(0.014, 1.32, 0, steel);
  for (const s of [-1, 1]) { rod(0.025, 0.42, s * 0.87, steel); rod(0.038, 0.03, s * 0.665, steel); plate(0.225, 0.062, s * 0.715, "#7d1f19"); plate(0.225, 0.054, s * 0.777, "#1d2b2a"); plate(0.16, 0.036, s * 0.825, "#d9d2c1"); rod(0.036, 0.035, s * 0.863, steel); }
  return g;
}

export async function department(canvas: HTMLCanvasElement, id: string, title: string, say?: (name: string) => void) {
  const s = setups[id]!, [body, organs] = await Promise.all([s.alone ? undefined : loadBody(), s.organs ? loadStill(s.organs) : undefined]);
  const fig = new Figure(), view = new View(canvas, FOV), at = new THREE.Vector3(0, s.y, 0), spin = new THREE.Group(), hold = new THREE.Group();
  if (body) fig.jointed(body); if (organs) fig.still(organs);
  if (s.keep) fig.show(s.keep, s.cut);
  fig.state.shade.value = s.shade ?? 1; if (s.pose) fig.pose(s.pose);
  const box = new THREE.Vector3();
  if (s.bar) { // through both closed fists, between the knuckles and the middle joints of the fingers
    const mid = (side: string) => fig.joint(`middle_01_${side}`).add(fig.joint(`middle_02_${side}`)).add(fig.joint(`middle_03_${side}`)).multiplyScalar(1 / 3), l = mid("l"), r = mid("r"), b = barbell();
    b.position.copy(l).add(r).multiplyScalar(0.5); b.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), l.sub(r).normalize()); fig.root.add(b);
  }
  if (s.floor) { const low = Math.min(...["foot_r", "foot_l", "toes_r", "toes_l"].map((j) => fig.joint(j).y)); fig.root.position.y = -low + (id === "sports" ? 0.02 : 0.0); box.copy(fig.joint("pelvis")); box.y = 0; }
  // The model turns about the middle of what is shown, at the height looked at.
  fig.root.position.x -= box.x; fig.root.position.z -= box.z; if (!s.floor) fig.root.position.z += 0.02; fig.root.position.y -= s.y; hold.position.copy(at); spin.add(fig.root); hold.add(spin); view.scene.add(hold, anatomyLights(s.h * 0.8, at, s.floor));
  if (s.floor) { const f = new THREE.Mesh(new THREE.CircleGeometry(3, 48), new THREE.ShadowMaterial({ opacity: 0.21 })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; view.scene.add(f); }
  view.scene.environmentIntensity = 0.48; view.camera.position.set(0, s.y + 0.04 * s.h, (s.h / 36) * 85 * 1.04); view.camera.lookAt(at);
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
