/** The band seen as a heat camera would see it: warmth gathers between the two electrodes and spreads in rings; a passing hand leaves its own. */
import * as THREE from "three";
import { calm, studio, View } from "./studio";

const trail = 10;
export function heat(canvas: HTMLCanvasElement, box: HTMLElement) {
  const v = new View(canvas, 20, 1.25), marks = Array.from({ length: trail }, () => new THREE.Vector3(0, 0, 0)), u = { a: { value: new THREE.Vector2(0.2, 0.8) }, b: { value: new THREE.Vector2(0.36, 0.8) }, shape: { value: 2.4 }, t: { value: 6 }, marks: { value: marks } };
  const m = new THREE.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: `varying vec2 v;uniform vec2 a,b;uniform float shape,t;uniform vec3 marks[${trail}];
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
    float cloud(vec2 p){return n(p)*.55+n(p*2.1+3.7)*.28+n(p*4.3+9.1)*.17;}
    vec3 warm(float x){vec3 c=mix(vec3(.085,.022,.022),vec3(.30,.055,.040),smoothstep(0.,.26,x));c=mix(c,vec3(.62,.12,.06),smoothstep(.2,.5,x));c=mix(c,vec3(.93,.38,.12),smoothstep(.45,.74,x));c=mix(c,vec3(1.,.74,.36),smoothstep(.7,.92,x));return mix(c,vec3(1.,.95,.82),smoothstep(.9,1.12,x));}
    void main(){
      vec2 s=vec2(shape,1.),p=v*s,A=a*s,B=b*s;vec2 drift=vec2(cloud(p*2.2+vec2(0.,-t*.12)),cloud(p*2.2+vec2(5.,-t*.1)))-.5;vec2 q=p+drift*.2;
      vec2 e=B-A;float along=clamp(dot(q-A,e)/dot(e,e),0.,1.),d=length(q-A-e*along)/max(length(e),.05);
      float x=.94*exp(-d*.98)+.30*exp(-d*.33)+(cloud(p*3.+vec2(0.,-t*.25))-.5)*.13;x*=.95+.05*sin(t*2.4);
      for(int i=0;i<${trail};i++){float r=length(q-marks[i].xy*s);x+=marks[i].z*.17*exp(-r*r*34.);}
      x=min(x,1.12);vec3 c=warm(x);
      float ring=x*15.+t*.55,w=fwidth(ring),l=abs(fract(ring)-.5);l=1.-smoothstep(w*.7,w*1.7,.5-l);
      c+=vec3(1.,.62,.36)*l*mix(.09,.2,smoothstep(.1,.6,x))*(1.-smoothstep(.85,1.05,x));c+=(h(gl_FragCoord.xy)-.5)/200.;gl_FragColor=vec4(c,1.);
    }` });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m), flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), { gl } = studio(); quad.frustumCulled = false;
  v.paint = (w, h) => { u.shape.value = w / h; gl.render(quad, flat); };
  let next = 0, px = 0, py = 0; box.addEventListener("pointermove", (e) => { if (calm) return; const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = 1 - (e.clientY - r.top) / r.height; if (Math.hypot((x - px) * u.shape.value, y - py) < 0.05) return; px = x; py = y; marks[next]!.set(x, y, 1); next = (next + 1) % trail; });
  v.tick = (dt) => { if (calm) return false; u.t.value += dt; for (const k of marks) k.z *= Math.exp(-dt * 0.75); return true; };
  v.draw();
  /** Where the electrodes stand on the band, 0 to 1 from its lower left. */
  return (left: [number, number], right: [number, number]) => { u.a.value.set(...left); u.b.value.set(...right); if (calm) v.draw(); };
}
