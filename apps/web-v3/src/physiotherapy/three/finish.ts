/**
 * The finish of a product photograph. The scene is drawn in full brightness range, then the dark that gathers
 * where parts meet is worked out from the shapes and laid over it, and only then is it brought down to the screen.
 */
import * as THREE from "three";
import { studio, type View } from "./studio";

const screen = "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";
const pass = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>) => new THREE.ShaderMaterial({ vertexShader: screen, fragmentShader: `varying vec2 v;${fragmentShader}`, uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending, toneMapped: false });

/** `mid` is how far the camera stands from the model: depths are kept relative to it, which is where they need to be fine. */
export function finish(view: View, mid: number, exposure: number) {
  const { gl } = studio(), small = matchMedia("(max-width: 47.99rem)").matches, half = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter } as const;
  const full = new THREE.WebGLRenderTarget(2, 2, { ...half, samples: 4 }), form = new THREE.WebGLRenderTarget(2, 2, { ...half, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), a = new THREE.WebGLRenderTarget(2, 2, { ...half, depthBuffer: false }), b = a.clone();
  const shape = new THREE.ShaderMaterial({ side: THREE.DoubleSide, blending: THREE.NoBlending, uniforms: { mid: { value: mid } }, vertexShader: "varying vec3 n;varying float d;void main(){vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}", fragmentShader: "varying vec3 n;varying float d;uniform float mid;void main(){gl_FragColor=vec4(normalize(n)*(gl_FrontFacing?1.:-1.),d-mid);}" });
  const lens = { form: { value: form.texture }, mid: { value: mid }, tan: { value: new THREE.Vector2() }, px: { value: new THREE.Vector2() } };
  const near = pass(`uniform sampler2D form;uniform float mid;uniform vec2 tan;
    vec3 at(vec2 u,float w){float d=w+mid;return vec3((u*2.-1.)*tan*d,-d);}
    void main(){
      vec4 f=texture2D(form,v);if(dot(f.xyz,f.xyz)<.2){gl_FragColor=vec4(1.);return;}
      vec3 p=at(v,f.w),n=normalize(f.xyz);vec2 c=floor(mod(gl_FragCoord.xy,4.));float turn=(c.x*4.+mod(c.y*3.+c.x,4.))*.3927,wide=0.,tight=0.;
      for(int i=0;i<${small ? 14 : 22};i++){
        float k=(float(i)+.5)/${small ? "14." : "22."},t=float(i)*2.39996+turn;
        for(int j=0;j<2;j++){float r=j==0?.34:.07;vec2 u=v+vec2(cos(t),sin(t))*k*r/(2.*tan*(f.w+mid));vec4 q=texture2D(form,u);if(dot(q.xyz,q.xyz)<.2)continue;
          vec3 e=at(u,q.w)-p;float ee=dot(e,e),g=max(0.,1.-ee/(r*r));float o=g*g*max(0.,(dot(e,n)-.0035)/sqrt(ee+1e-5));if(j==0)wide+=o;else tight+=o;}
      }
      gl_FragColor=vec4(clamp(1.-wide/${small ? "14." : "22."}*2.5,0.,1.)*clamp(1.-tight/${small ? "14." : "22."}*1.5,0.,1.));
    }`, lens);
  const soft = (map: THREE.Texture, x: number, y: number) => pass(`uniform sampler2D map,form;uniform vec2 px;void main(){float d=texture2D(form,v).w,s=0.,w=0.;for(int i=-4;i<=4;i++){vec2 u=v+px*vec2(${x}.,${y}.)*float(i);float k=exp(-float(i*i)*.09)*exp(-abs(texture2D(form,u).w-d)*42.);s+=texture2D(map,u).r*k;w+=k;}gl_FragColor=vec4(s/max(w,1e-4));}`, { ...lens, map: { value: map } });
  const across = soft(a.texture, 1, 0), down = soft(b.texture, 0, 1);
  const print = pass(`uniform sampler2D map,dark;uniform float gain;
    vec3 neutral(vec3 c){float s=.76,x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<s)return c;float d=1.-s,q=1.-d*d/(p+d-s);c*=q/p;return mix(vec3(q),c,1./(.15*(p-q)+1.));}
    void main(){
      vec4 f=texture2D(map,v);float o=texture2D(dark,v).r;vec3 c=f.a>.001?f.rgb/f.a:vec3(0.);
      c=neutral(c*gain*mix(vec3(o),vec3(1.),vec3(.1,.08,.07)));c=mix(c,c*c*(3.-2.*c),.08);
      c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));
      // On the floor the same dark becomes the soft shadow of contact.
      float a=1.-(1.-f.a)*mix(1.,o,.96);c*=f.a/max(a,1e-4);vec2 e=smoothstep(vec2(0.),vec2(.07),v)*smoothstep(vec2(0.),vec2(.07),1.-v);a*=mix(e.x*e.y,1.,smoothstep(.45,.95,f.a));
      gl_FragColor=vec4(c*a,a);
    }`, { map: { value: full.texture }, dark: { value: a.texture }, gain: { value: exposure } });
  const quad = new THREE.Mesh(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)).setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2)), print), flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false;
  const lay = (m: THREE.Material, to: THREE.WebGLRenderTarget | null) => { quad.material = m as THREE.ShaderMaterial; gl.setRenderTarget(to); gl.render(quad, flat); };
  view.paint = (w, h) => {
    const k = Math.min(1, (small ? 900 : 1500) / Math.max(w, h)), sw = Math.round(w * k), sh = Math.round(h * k), { camera, scene } = view; full.setSize(w, h); for (const t of [form, a, b]) t.setSize(sw, sh);
    const t = Math.tan((camera.fov * Math.PI) / 360) / camera.zoom; lens.tan.value.set(t * camera.aspect, t); lens.px.value.set(1 / sw, 1 / sh);
    gl.setRenderTarget(full); gl.clear(); gl.render(scene, camera);
    const auto = gl.shadowMap.autoUpdate; gl.shadowMap.autoUpdate = false; scene.overrideMaterial = shape; gl.setRenderTarget(form); gl.clear(); gl.render(scene, camera); scene.overrideMaterial = null; gl.shadowMap.autoUpdate = auto;
    lay(near, a); lay(across, b); lay(down, a); lay(print, null);
  };
  /** Readies the materials for the target they are drawn into. */
  return { warm: async () => { gl.setRenderTarget(full); const ready = gl.compileAsync(view.scene, view.camera); gl.setRenderTarget(null); await ready; } };
}
