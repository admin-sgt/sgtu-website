/**
 * Muscle, bone, tendon and organ, as one physical material each. The colour and grain are worked out in the
 * shader from each structure's own long axis (body.ts), so muscle fibres run along the muscle and fade into
 * tendon at its ends, and nothing has to be downloaded as an image.
 */
import * as THREE from "three";

export type Kind = "muscles" | "bones" | "connective" | "shell" | "brain" | "cord" | "heart" | "airway" | "dia";
/** Shared by every material of one view: which structures show, which is pointed at, and how far the muscle is drawn back. */
export type State = { map: { value: THREE.DataTexture }; hot: { value: number }; wipe: { value: number }; shade: { value: number } };

const noise = /* glsl */ `
float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return n3(p)*.6+n3(p*2.03+7.1)*.27+n3(p*4.1+3.7)*.13;}
/* Detail finer than a pixel settles to its average, or it would sparkle as the model turns. */
float fine(vec3 p){vec3 w=fwidth(p);return mix(n3(p),.5,smoothstep(.35,1.1,max(w.x,max(w.y,w.z))));}`;

const colour: Record<Kind, string> = {
  muscles: `float band=fine(vFib*vec3(170.,170.,4.))*.6+fine(vFib*vec3(400.,400.,8.))*.4,strand=fine(vFib*vec3(1100.,1100.,14.)),blot=fbm(vRest*24.);
    float g=band*.6+strand*.4;vec3 c=mix(vec3(.022,.0018,.0018),vec3(.135,.0095,.0065),smoothstep(.22,.52,g));c=mix(c,vec3(.36,.055,.034),smoothstep(.5,.82,g));
    c=mix(c,vec3(.10,.008,.010),blot*.42);float e=clamp(vTip+(band-.5)*.7*step(.001,vTip),0.,1.);c=mix(c,mix(vec3(.34,.21,.135),vec3(.60,.47,.34),strand),smoothstep(.18,.8,e));
    bump=band*.0016+strand*.0005;rough=mix(.32,.5,blot);`,
  bones: `float big=fbm(vRest*36.),pit=fine(vRest*620.),streak=fine(vFib*vec3(420.,420.,22.));float g=big*.62+streak*.38;
    vec3 c=mix(vec3(.40,.27,.15),vec3(.64,.52,.36),smoothstep(.25,.5,g));c=mix(c,vec3(.82,.74,.60),smoothstep(.45,.75,g));
    c=mix(c,vec3(.17,.095,.055),(1.-smoothstep(.2,.75,vShade))*.7);c=mix(c,vec3(.30,.41,.44)+.14*big,soft);bump=pit*.0004+streak*.0003;rough=mix(.5,.3,soft);`,
  connective: `float band=fine(vFib*vec3(260.,260.,6.)),strand=fine(vFib*vec3(1200.,1200.,12.));vec3 c=mix(vec3(.36,.25,.165),vec3(.80,.70,.56),band*.5+strand*.5);bump=band*.0008+strand*.0003;rough=.36;`,
  shell: `vec3 c=mix(vec3(.11,.012,.01),vec3(.26,.05,.032),fbm(vRest*60.));c=mix(c,vec3(.68,.64,.56),soft);bump=0.;rough=mix(.45,.12,soft);`,
  brain: `float g=fbm(vRest*34.);vec3 c=mix(vec3(.44,.225,.18),vec3(.74,.52,.42),g);bump=fine(vRest*300.)*.0003;rough=.36;`,
  cord: `vec3 c=mix(vec3(.60,.46,.24),vec3(.86,.74,.50),fbm(vRest*60.));bump=0.;rough=.4;`,
  heart: `float g=fbm(vRest*30.),v=fbm(vRest*vec3(90.,60.,90.));vec3 c=mix(vec3(.10,.008,.006),vec3(.32,.043,.026),smoothstep(.25,.7,g));c=mix(c,vec3(.58,.32,.12),smoothstep(.56,.76,fbm(vRest*52.+4.))*.75);bump=v*.0012;rough=.32;`,
  airway: `vec3 c=mix(vec3(.38,.46,.44),vec3(.76,.79,.71),fbm(vRest*vec3(60.,240.,60.)));bump=fine(vRest*vec3(20.,420.,20.))*.0006;rough=.36;`,
  dia: `vec3 c=mix(vec3(.045,.004,.0035),vec3(.24,.032,.02),fine(vec3(atan(vRest.x,vRest.z)*60.,vRest.y*30.,1.))*.6+fbm(vRest*40.)*.4);bump=fine(vec3(atan(vRest.x,vRest.z)*90.,vRest.y*20.,1.))*.0008;rough=.42;`,
};

const vertexHead = `attribute vec3 fib;attribute float tip;varying vec3 vRest;varying vec3 vFib;varying float vTip;varying float vShade;varying vec4 vPart;varying float vHot;uniform sampler2D uParts;uniform float uHot;`;
const vertexBody = `vRest=position;vFib=fib;vTip=tip;vShade=uv.y;float cell=floor(uv.x*512.);vPart=texture2D(uParts,vec2((cell+.5)/512.,.5));vHot=1.-step(.5,abs(cell-uHot));`;
/** What is hidden, cut open or drawn back is dropped here, in the picture and in its shadow alike. */
const drop = (kind: Kind) => `if(vPart.r<.5)discard;if(vPart.b>.5&&vRest.x<-.001)discard;${kind === "muscles" || kind === "connective" || kind === "shell" ? "if(uWipe<9.&&vRest.y+(n3(vFib*vec3(260.,260.,14.))-.5)*.09>uWipe)discard;" : ""}`;

const gloss: Record<Kind, [number, number]> = { muscles: [0.36, 0.26], bones: [0.08, 0.4], connective: [0.4, 0.22], shell: [0.3, 0.3], brain: [0.55, 0.22], cord: [0.4, 0.25], heart: [0.7, 0.16], airway: [0.4, 0.25], dia: [0.22, 0.34] };

export function tissue(kind: Kind, state: State): { look: THREE.MeshPhysicalMaterial; shadow: THREE.MeshDepthMaterial } {
  const uniforms = { uParts: state.map, uHot: state.hot, uWipe: state.wipe, uShade: state.shade };
  const look = new THREE.MeshPhysicalMaterial({ roughness: 0.4, clearcoat: gloss[kind][0], clearcoatRoughness: gloss[kind][1], specularIntensity: 0.8, side: THREE.DoubleSide });
  look.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\n${vertexHead}`).replace("#include <begin_vertex>", `#include <begin_vertex>\n${vertexBody}`);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 vRest;varying vec3 vFib;varying float vTip;varying float vShade;varying vec4 vPart;varying float vHot;uniform float uWipe;uniform float uShade;${noise}\nfloat bump,rough;`)
      .replace("#include <map_fragment>", `${drop(kind)}float soft=vPart.a>.5?0.:1.;{${colour[kind]}diffuseColor.rgb=c*mix(vec3(1.),vec3(2.3,2.,1.8),vHot);}
        float hollow=mix(1.,smoothstep(.02,.9,vShade),uShade);diffuseColor.rgb*=mix(vec3(.30,.20,.18),vec3(1.),hollow);`)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor=rough;")
      // Height to normal, from the height's own slope across the pixel.
      .replace("#include <normal_fragment_maps>", `{vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec3 r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);
        vec2 dh=vec2(dFdx(bump),dFdy(bump));vec3 grad=sign(det)*(dh.x*r1+dh.y*r2);normal=normalize(abs(det)*normal-grad*.85);}`)
      .replace("#include <aomap_fragment>", `#include <aomap_fragment>\nreflectedLight.indirectDiffuse*=hollow;reflectedLight.indirectSpecular*=hollow*hollow;reflectedLight.directSpecular*=mix(.35,1.,hollow);
        #ifdef USE_CLEARCOAT\nclearcoatSpecularIndirect*=hollow*hollow;\n#endif`)
      .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance+=vHot*diffuseColor.rgb*.35;");
  };
  look.customProgramCacheKey = () => `phy-${kind}`;
  const shadow = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
  shadow.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    // The depth shader does not carry uv by itself.
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\n${vertexHead}`).replace("#include <begin_vertex>", `#include <begin_vertex>\n${vertexBody}`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vRest;varying vec3 vFib;varying float vTip;varying float vShade;varying vec4 vPart;varying float vHot;uniform float uWipe;${noise}`).replace("#include <map_fragment>", drop(kind));
  };
  shadow.customProgramCacheKey = () => `phy-shadow-${kind}`;
  return { look, shadow };
}

/** Writes each structure's number instead of its colour, to find what lies under the pointer. */
export function finder(kind: Kind, state: State) {
  const m = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uParts: state.map, uHot: state.hot, uWipe: state.wipe });
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\n${vertexHead}varying float vCell;`).replace("#include <begin_vertex>", `#include <begin_vertex>\n${vertexBody}vCell=cell;`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vRest;varying vec3 vFib;varying vec4 vPart;varying float vCell;uniform float uWipe;${noise}`).replace("#include <map_fragment>", drop(kind)).replace(/}\s*$/, "float k=floor(vCell+.5);gl_FragColor=vec4(mod(k,256.)/255.,floor(k/256.)/255.,1.,1.);}");
  };
  m.customProgramCacheKey = () => `phy-find-${kind}`;
  return m;
}
