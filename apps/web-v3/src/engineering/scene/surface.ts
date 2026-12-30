/** Surface finish. Bare PBR colours look like plastic toys: real parts carry the marks of how they
 *  were made. Each finish adds that grain in the part's own space (no texture files, no UVs), and
 *  fades it out when it would be finer than a pixel. */
import * as THREE from "three";

const NOISE = `
varying vec3 vOP; varying vec3 vON;
float hs(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float ns(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fade(float freq){ return 1.-smoothstep(.3,1.1,length(fwidth(vOP))*freq); }
vec3 bumpN(vec3 n,float h){ vec3 sp=-vViewPosition, sx=dFdx(sp), sy=dFdy(sp), r1=cross(sy,n), r2=cross(n,sx); float d=dot(sx,r1); return normalize(abs(d)*n-sign(d)*(dFdx(h)*r1+dFdy(h)*r2)); }
`;

/** `h` is a height in metres; `t` multiplies the colour; `r` is added to the roughness. */
const FINISH = {
  // Sand- or die-cast metal: pitted skin with slow blotches of tone.
  cast: `float a=ns(vOP*1500.),b=ns(vOP*620.),c=ns(vOP*34.),f=fade(1500.); h=(a*.00016*f+b*.00022*fade(620.)); t=.84+.22*c+.1*(b-.5); r=.16*(b-.5)+.12*(c-.5);`,
  // Turned on a lathe: fine rings on the faces, fine bands along the barrel.
  turned: `float face=smoothstep(.55,.75,abs(vON.z)); float q=mix(vOP.z,length(vOP.xy),face); float a=ns(vec3(q*5200.,1.,2.)),b=ns(vec3(q*1300.,5.,2.)),c=ns(vOP*40.); h=a*.000006*fade(5200.)+b*.000012*fade(1300.); t=.92+.1*b+.08*(c-.5); r=.14*(a-.5)+.1*(c-.5);`,
  // Extruded and brushed along x.
  brushed: `float a=ns(vec3(vOP.x*40.,vOP.y*4200.,vOP.z*4200.)),c=ns(vOP*38.); h=a*.00004*fade(4200.); t=.88+.16*a+.1*(c-.5); r=.16*(a-.5)+.1*(c-.5);`,
  // A stack of thin electrical-steel sheets, seen edge-on.
  laminated: `float side=1.-smoothstep(.5,.8,abs(vON.z)); float s=abs(fract(vOP.z*520.)-.5)*2.; float l=smoothstep(.0,.45,s); float f=fade(520.)*side; h=l*.00022*f; t=mix(1.,.42+.62*l,f)*(.86+.28*ns(vec3(floor(vOP.z*520.),3.,9.)*side+vOP*50.)); r=.1*(ns(vOP*90.)-.5);`,
  // Moulded plastic and rubber.
  moulded: `float a=ns(vOP*2600.),c=ns(vOP*30.); h=a*.00005*fade(2600.); t=.9+.16*c; r=.1*(a-.5)+.14*(c-.5);`,
  // Sprayed paint: the faintest orange peel.
  painted: `float a=ns(vOP*420.),c=ns(vOP*9.); h=a*.00004*fade(420.); t=.95+.08*c; r=.08*(c-.5);`,
  // Shuttered concrete at bridge scale: board joints, weather streaks, pores.
  concrete: `float a=ns(vOP*9.),b=ns(vOP*vec3(1.6,.16,1.6)),c=ns(vOP*32.); float j=smoothstep(.0,.03,abs(fract(vOP.x*.5+.25)-.5)); h=(a*.012+c*.004)*fade(32.); t=.72+.2*a+.22*b+.06*(c-.5); t*=mix(.86,1.,j); r=.1*(a-.5);`,
} as const;
export type Finish = keyof typeof FINISH;

export function finish<M extends THREE.MeshStandardMaterial>(m: M, kind: Finish): M {
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vOP; varying vec3 vON;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvOP=position; vON=normal;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <clipping_planes_pars_fragment>", `#include <clipping_planes_pars_fragment>\n${NOISE}`)
      .replace("#include <color_fragment>", `#include <color_fragment>\nfloat fH,fR; { float h=0.,t=1.,r=0.; ${FINISH[kind]} fH=h; fR=r; diffuseColor.rgb*=t; }`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+fR,.04,1.);")
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nnormal=bumpN(normal,fH);");
  };
  m.customProgramCacheKey = () => `finish-${kind}`;
  return m;
}
