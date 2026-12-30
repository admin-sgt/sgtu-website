/**
 * Runs the opening scene: the tree appears and its roots grow down when the page loads.
 * With reduced motion both are still and fully grown. Without WebGL the CSS ground remains.
 */
import { drawRoots } from "./grow";
import { fragment, vertex } from "./ground.glsl";

export async function startGround(root: HTMLElement) {
  const canvas = root.querySelector("canvas")!;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!gl) return;
  const program = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn("Agriculture scene:", gl.getShaderInfoLog(s)); return; }
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const at = (n: string) => gl.getUniformLocation(program, n);
  const u = { res: at("uRes"), cam: at("uCam"), zoom: at("uZoom"), t: at("uT"), tree: at("uTree"), root: at("uRoot"), x: at("uX"), shade: at("uShade") };

  const stacked = matchMedia("(max-width: 54rem), (max-aspect-ratio: 1/1)");
  const small = innerWidth < 760;
  const limit = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
  const image = root.querySelector<HTMLImageElement>("[data-foliage]")!;
  const sources = { uFoliage: image, uRoots: drawRoots(Math.min(limit, small ? 1000 : 1700)) };
  image.loading = "eager";
  try {
    await image.decode();
  } catch {
    return; // Keep the CSS landscape if the image is unavailable.
  }
  if (!root.isConnected || gl.isContextLost()) return;
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  Object.entries(sources).forEach(([name, source], i) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.uniform1i(at(name), i);
  });

  let quality = Math.min(devicePixelRatio, small ? 1.4 : 1.5);
  let frame = 0, last = 0, slow = 0, grown = calm ? 1 : 0, rooted = calm ? 1 : 0;
  const size = () => {
    canvas.width = Math.round(canvas.clientWidth * quality);
    canvas.height = Math.round(canvas.clientHeight * quality);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const draw = (now: number) => {
    const gap = Math.min(now - last, 100);
    last = now;
    // Drop resolution, not smoothness, on slower machines.
    if (gap > 30) slow++; else if (slow > 0) slow -= 0.25;
    if (slow > 24 && quality > 0.7) { quality *= 0.8; slow = 0; size(); }

    const h = canvas.clientHeight, aspect = canvas.clientWidth / h, wide = !stacked.matches;
    // On upright screens the tree is smaller, so the words have clear sky above it.
    const zoom = wide ? Math.max(1.1, 1.85 / aspect) : Math.max(2.35, 1 / aspect);
    // How far down the screen the surface sits.
    const camera = zoom * ((wide ? 0.85 : 0.9) - 0.5);

    if (!calm) {
      grown += (1 - grown) * (1 - Math.exp(-gap / 850));
      rooted += (1 - rooted) * (1 - Math.exp(-gap / 2200));
    }
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform1f(u.cam, camera);
    gl.uniform1f(u.zoom, zoom);
    gl.uniform1f(u.t, calm ? 0 : now / 1000);
    gl.uniform1f(u.tree, grown);
    gl.uniform1f(u.root, rooted * 0.6 + 0.05);
    gl.uniform1f(u.x, wide ? aspect * zoom * 0.235 : 0);
    gl.uniform1f(u.shade, wide ? 1 : 0.55);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!calm) frame = requestAnimationFrame(draw);
  };

  size();
  root.classList.add("live");
  new ResizeObserver(() => { size(); if (calm) draw(0); }).observe(canvas);
  if (calm) { draw(0); return; }
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(draw); }
  }).observe(root);
  canvas.addEventListener("webglcontextlost", () => { cancelAnimationFrame(frame); root.classList.remove("live"); });
}
