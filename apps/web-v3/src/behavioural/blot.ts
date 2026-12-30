/**
 * The ink blot, drawn live. Ink is a field of drops mirrored about the fold of the card; where
 * the field is above a level, there is ink. Letting ink spread, and flooding the screen with it
 * as the page scrolls, are both only a lowering of that level. Inside the ink is a photograph.
 */
const NOISE = `
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+17.1;a*=.5;}return s;}`;
const FRAG = `#version 300 es
precision highp float;
uniform vec2 R,C,M; uniform float S,L,P,E,F,D; uniform vec4 B; uniform vec3 K[12]; uniform sampler2D I; out vec4 o;
${NOISE}
float fleck;
float field(vec2 m){
  vec2 q=m;
  m+=.26*vec2(fbm(m*2.1+E)-.5,fbm(m*2.1+E+31.)-.5);
  m+=.11*vec2(fbm(m*7.+E)-.5,fbm(m*7.+E+11.)-.5);
  float s=0.; for(int i=0;i<12;i++){vec2 d=m-K[i].xy;s+=K[i].z*K[i].z/(dot(d,d)+.0015);}
  vec2 e=q-M; s+=F*.05/(dot(e,e)+.02);
  // Flecks thrown off around the edge.
  vec2 g=q*13.+E,c=floor(g); vec2 r=vec2(h(c),h(c+3.3)); float near=smoothstep(.22,.75,s);
  float k=step(.80,h(c+9.1))*near*(.05+.16*h(c+5.)); fleck=0.; if(k>.01)fleck=2.4*(1.-smoothstep(k*.55,k,length(fract(g)-.25-.5*r)));
  return s;
}
void main(){
  vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y), q=(px-C)/S;
  // Two halves of a fold never match exactly.
  vec2 m=vec2(abs(q.x+.012*(n(q*3.+E)-.5)),q.y+.018*(n(q*1.7+E+5.)-.5)*step(0.,q.x));
  float body=field(m), s=max(body,fleck*step(body,L)), w=max(fwidth(s),1e-4), a=smoothstep(-.9,.9,(s-L)/w);
  float in1=clamp((body/L-1.)*1.5,0.,1.), rim=mix(1.-smoothstep(.02,.6,in1),0.,smoothstep(.0,.55,P));
  vec2 uv=(px-B.xy)/B.zw; vec3 pic=texture(I,uv).rgb;
  float dry=fbm(q*3.4+E+70.); vec3 ink=vec3(.085,.055,.065)*(.75+.7*dry);
  // Wet ink over the picture: thick at the edge, thin in the middle.
  vec3 through=mix(pic*vec3(1.02,.97,.92),pic,P); through=mix(through*(.80+.35*dry),through,P);
  vec3 col=mix(through,ink,max(rim,1.-D));
  float halo=.05*smoothstep(.72,1.,s/L)*(1.-a)*(1.-P);
  float al=max(a,halo); o=vec4(mix(ink,col,a)*al,al);
}`;

export type Blot = ReturnType<typeof makeBlot>;

export function makeBlot(canvas: HTMLCanvasElement, photo: TexImageSource & { width: number; height: number }) {
  const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const shader = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, "#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}"));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
  const at = (n: string) => gl.getUniformLocation(prog, n);
  const u = { R: at("R"), C: at("C"), M: at("M"), S: at("S"), L: at("L"), P: at("P"), E: at("E"), F: at("F"), D: at("D"), B: at("B"), K: at("K") };

  /** Twelve drops: a spine down the fold, and limbs reaching out from it. */
  const drops = (seed: number) => {
    let s = seed * 9301 + 49297; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    const k: number[] = [];
    for (let i = 0; i < 4; i++) k.push(0.03 + r() * 0.08, -0.5 + i * 0.32 + (r() - 0.5) * 0.1, 0.1 + r() * 0.05);
    for (let i = 0; i < 8; i++) k.push(0.26 + r() * 0.72, -0.56 + ((i + r()) / 8) * 1.1, 0.085 + r() * 0.12);
    return new Float32Array(k);
  };

  let dpr = 1;
  return {
    seed(n: number) { gl.uniform3fv(u.K, drops(n)); gl.uniform1f(u.E, n * 7.13); },
    size(w: number, h: number) { dpr = Math.min(devicePixelRatio || 1, 1.5); canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(u.R, canvas.width, canvas.height); },
    /** wet: 0 dry card to 1 a full blot; p: scroll, 0 to 1; everything else in CSS pixels. */
    draw(o: { cx: number; cy: number; s: number; wet: number; p: number; press: number; mx: number; my: number; clear: number; box: [number, number, number, number] }) {
      const level = 1.62 * Math.exp((1 - o.wet) * 2.6) * Math.exp(-5.6 * o.p) - 0.004 * o.p;
      gl.uniform2f(u.C, o.cx * dpr, o.cy * dpr); gl.uniform1f(u.S, o.s * dpr); gl.uniform1f(u.L, Math.max(level, 1e-5)); gl.uniform1f(u.P, o.p);
      gl.uniform2f(u.M, Math.abs(o.mx), o.my); gl.uniform1f(u.F, o.press); gl.uniform1f(u.D, o.clear);
      gl.uniform4f(u.B, ...(o.box.map((v) => v * dpr) as [number, number, number, number]));
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
