/**
 * A fragment shader drawn over a whole canvas. Returns null where WebGL 2 is
 * missing or the shader will not compile, so callers can keep their CSS version.
 * The shader receives `p`, 0..1 from the top left.
 */
const VERT = `#version 300 es
in vec2 a; out vec2 p;
void main(){ p = vec2(a.x*.5+.5, .5-a.y*.5); gl_Position = vec4(a,0.,1.); }`;

export function shader(canvas: HTMLCanvasElement, frag: string) {
  const gl = canvas.getContext("webgl2", { antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, frag));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn("shader:", gl.getProgramInfoLog(prog)); return null; }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  return {
    gl,
    at: (name: string) => gl.getUniformLocation(prog, name),
    draw: () => gl.drawArrays(gl.TRIANGLES, 0, 3),
    /** Matches the drawing buffer to the canvas on the page. False while the canvas has no size. */
    fit(dpr: number) {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return false;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      return true;
    },
  };
}
