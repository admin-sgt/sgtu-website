import { CylinderGeometry, DirectionalLight, Group, Mesh, MeshStandardMaterial, PerspectiveCamera,
  PMREMGenerator, Scene, SphereGeometry, Vector3, WebGLRenderer } from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { atoms, bonds, finish, radii } from "./caffeine";

export function mount(canvas: HTMLCanvasElement, page: HTMLElement) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  const scene = new Scene();
  const room = new RoomEnvironment();
  const generator = new PMREMGenerator(renderer);
  const lighting = generator.fromScene(room, .025);
  scene.environment = lighting.texture;
  room.dispose();
  generator.dispose();
  const light = new DirectionalLight(0xfff6e7, 2);
  light.position.set(-4, 6, 4);
  scene.add(light);
  const camera = new PerspectiveCamera(31, 1, .1, 60);
  const model = new Group();
  scene.add(model);
  const sphere = new SphereGeometry(1, 32, 24);
  const rod = new CylinderGeometry(.115, .115, 1, 24);
  const metal = new MeshStandardMaterial({ color: 0xaca69d, roughness: .28, metalness: .82 });
  const materials = new Map(Object.entries(finish).map(([symbol,color]) =>
    [symbol, new MeshStandardMaterial({ color, roughness: .29, metalness: symbol === "H" ? .08 : .45 })]));
  const points = atoms.map(([symbol,x,y,z]) => {
    const atom = new Mesh(sphere, materials.get(symbol));
    atom.position.set(x+.05,y,z);
    atom.scale.setScalar(radii[symbol]);
    model.add(atom);
    return atom.position;
  });
  const up = new Vector3(0,1,0);
  for (const [i,j] of bonds) {
    const a = points[i]!, b = points[j]!;
    const axis = b.clone().sub(a);
    const bond = new Mesh(rod, metal);
    bond.position.lerpVectors(a,b,.5);
    bond.scale.y = axis.length();
    bond.quaternion.setFromUnitVectors(up, axis.normalize());
    model.add(bond);
  }
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false, frame = 0, last = 0, time = 0;
  let tilt = 0, turn = 0, pointer = -1, x = 0, y = 0;
  const draw = () => {
    model.rotation.set(.48 + tilt + Math.sin(time*.26)*.19, -.28 + turn + Math.sin(time*.19)*.54, .36 + Math.sin(time*.15)*.15, "ZXY");
    renderer.render(scene,camera);
  };
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (now - last < 30) return;
    time += Math.min(now - last, 65)/1000;
    last = now;
    draw();
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    if (visible && pointer < 0 && !calm.matches && !page.classList.contains("still")) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };
  new ResizeObserver(() => {
    const {clientWidth:w,clientHeight:h} = canvas;
    if (!w || !h) return;
    renderer.setSize(w,h,false);
    camera.aspect = w/h;
    camera.position.z = Math.max(16.45, 16.45/camera.aspect);
    camera.updateProjectionMatrix();
    draw();
    canvas.classList.add("ready");
  }).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry!.isIntersecting; sync(); }).observe(canvas);
  new MutationObserver(sync).observe(page,{attributes:true,attributeFilter:["class"]});
  calm.addEventListener("change",sync);
  canvas.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button !== 0) return;
    pointer = e.pointerId;
    canvas.setPointerCapture(pointer);
    x = e.clientX; y = e.clientY;
    sync();
  });
  canvas.addEventListener("pointermove", e => {
    if (pointer !== e.pointerId) return;
    turn += (e.clientX-x)*.012;
    tilt += (e.clientY-y)*.012;
    x = e.clientX; y = e.clientY;
    draw();
  });
  canvas.addEventListener("lostpointercapture", () => { pointer = -1; sync(); });
  canvas.addEventListener("webglcontextlost", () => canvas.classList.remove("ready"));
}
