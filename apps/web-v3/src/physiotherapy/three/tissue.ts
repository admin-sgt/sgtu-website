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
  // Warp the grain in rest space so bundles curve together and stay put during flexion.
  muscles: `
    float drift=n3(vFib*vec3(26.,26.,15.))-.5;
    vec3 axis=vFib+vec3(drift*.004,-drift*.0025,0.);
    float bundle=fine(axis*vec3(105.,105.,5.));
    float fibre=fine(axis*vec3(360.,360.,9.));
    float strand=fine(axis*vec3(920.,920.,18.));
    float marbling=fbm(vRest*32.);
    float grain=bundle*.44+fibre*.38+strand*.18;
    vec3 c=mix(vec3(.054,.004,.005),vec3(.304,.038,.028),smoothstep(.21,.8,grain));
    c*=mix(vec3(.72,.56,.61),vec3(1.18,1.13,.98),marbling);
    float fascia=smoothstep(.65,.84,fibre*.7+bundle*.3)*smoothstep(.35,.7,marbling);
    float end=smoothstep(.06,.88,vTip+(fibre-.5)*.65*smoothstep(0.,.2,vTip));
    vec3 collagen=mix(vec3(.32,.188,.12),vec3(.8,.71,.57),strand*.6+fibre*.4);
    c=mix(c,collagen,max(end,fascia*.32));
    bump=bundle*.00105+fibre*.00064+strand*.00024;
    rough=mix(.41,.29,marbling)+.07*end;`,
  bones: `
    float mottle=fbm(vRest*41.),pit=fine(vRest*520.);
    float streak=fine(vFib*vec3(245.,245.,32.));
    float porous=(1.-smoothstep(.18,.41,pit))*smoothstep(.35,.78,mottle);
    vec3 c=mix(vec3(.34,.211,.112),vec3(.78,.681,.51),smoothstep(.14,.78,mottle*.68+streak*.32));
    c*=1.-.38*porous;
    c=mix(c,vec3(.155,.071,.036),(1.-smoothstep(.15,.81,vShade))*.62);
    c=mix(c,vec3(.33,.399,.395)+.14*mottle,soft);
    bump=(pit*.00027+streak*.00036-porous*.00032)*(1.-soft*.82);
    rough=mix(.51+.12*mottle,.29,soft);`,
  connective: `
    float band=fine(vFib*vec3(164.,164.,6.)),strand=fine(vFib*vec3(630.,630.,18.));
    vec3 c=mix(vec3(.28,.17,.105),vec3(.79,.72,.61),smoothstep(.15,.79,band*.55+strand*.45));
    bump=band*.00064+strand*.00038;rough=.29+.14*band;`,
  shell: `
    float grain=fbm(vRest*75.);
    vec3 c=mix(vec3(.083,.006,.008),vec3(.32,.059,.033),grain);
    c=mix(c,vec3(.6,.55,.475),soft);
    bump=grain*.00055*(1.-soft);rough=mix(.39,.19,soft);`,
  brain: `
    float g=fbm(vRest*45.),fold=1.-smoothstep(.22,.87,vShade);
    vec3 c=mix(vec3(.37,.156,.121),vec3(.74,.473,.371),g);
    c=mix(c,vec3(.25,.078,.062),fold*.62);
    bump=fine(vRest*260.)*.00028+g*.00053;rough=.31+.1*g;`,
  cord: `
    float strand=fine(vFib*vec3(390.,390.,20.));
    vec3 c=mix(vec3(.43,.29,.144),vec3(.81,.69,.46),strand*.6+fbm(vRest*74.)*.4);
    bump=strand*.00026;rough=.36;`,
  heart: `
    float g=fbm(vRest*39.),fibre=fine(vFib*vec3(205.,205.,32.));
    vec3 c=mix(vec3(.063,.004,.008),vec3(.315,.044,.026),smoothstep(.24,.73,g*.7+fibre*.3));
    c=mix(c,vec3(.57,.309,.139),smoothstep(.56,.76,fbm(vRest*52.+4.))*.76);
    bump=fibre*.00072+g*.00088;rough=.28+.11*g;`,
  airway: `
    float ring=fine(vRest*vec3(40.,208.,40.));
    vec3 c=mix(vec3(.33,.225,.172),vec3(.66,.635,.52),ring*.65+fbm(vRest*66.)*.35);
    bump=ring*.00055;rough=.32+.09*ring;`,
  dia: `
    vec3 radial=vec3(atan(vRest.x,vRest.z)*86.,vRest.y*18.,1.);
    float band=fine(radial),strand=fine(radial*2.7);
    vec3 c=mix(vec3(.052,.003,.005),vec3(.28,.036,.021),band*.45+strand*.25+fbm(vRest*38.)*.3);
    bump=band*.00062+strand*.00029;rough=.36+.06*strand;`,
};

const vertexHead = `attribute vec3 fib;attribute float tip;varying vec3 vRest;varying vec3 vFib;varying float vTip;varying float vShade;varying vec4 vPart;varying float vHot;uniform sampler2D uParts;uniform float uHot;`;
const vertexBody = `vRest=position;vFib=fib;vTip=tip;vShade=uv.y;float cell=floor(uv.x*512.);vPart=texture2D(uParts,vec2((cell+.5)/512.,.5));vHot=1.-step(.5,abs(cell-uHot));`;
/** What is hidden, cut open or drawn back is dropped here, in the picture and in its shadow alike. */
const drop = (kind: Kind) => `if(vPart.r<.5)discard;if(vPart.b>.5&&vRest.x<-.001)discard;${kind === "muscles" || kind === "connective" || kind === "shell" ? "if(uWipe<9.&&vRest.y+(n3(vFib*vec3(260.,260.,14.))-.5)*.09>uWipe)discard;" : ""}`;

const gloss: Record<Kind, [number, number]> = { muscles: [0.16, 0.36], bones: [0.08, 0.4], connective: [0.4, 0.22], shell: [0.3, 0.3], brain: [0.27, 0.31], cord: [0.4, 0.25], heart: [0.32, 0.28], airway: [0.4, 0.25], dia: [0.22, 0.34] };

export function tissue(kind: Kind, state: State): { look: THREE.MeshPhysicalMaterial; shadow: THREE.MeshDepthMaterial } {
  const uniforms = { uParts: state.map, uHot: state.hot, uWipe: state.wipe, uShade: state.shade };
  const look = new THREE.MeshPhysicalMaterial({ roughness: 0.4, clearcoat: gloss[kind][0], clearcoatRoughness: gloss[kind][1], specularIntensity: 0.62, side: THREE.DoubleSide });
  look.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\n${vertexHead}`).replace("#include <begin_vertex>", `#include <begin_vertex>\n${vertexBody}`);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 vRest;varying vec3 vFib;varying float vTip;varying float vShade;varying vec4 vPart;varying float vHot;uniform float uWipe;uniform float uShade;${noise}\nfloat bump,rough;`)
      .replace("#include <map_fragment>", `${drop(kind)}float soft=vPart.a>.5?0.:1.;{${colour[kind]}diffuseColor.rgb=c*mix(vec3(1.),vec3(2.3,2.,1.8),vHot);}
        float hollow=mix(1.,smoothstep(.02,.9,vShade),uShade);diffuseColor.rgb*=mix(vec3(.24,.13,.105),vec3(1.),hollow);`)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor=rough;")
      // Height to normal, from the height's own slope across the pixel.
      .replace("#include <normal_fragment_maps>", `{vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec3 r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);
        vec2 dh=vec2(dFdx(bump),dFdy(bump));vec3 grad=sign(det)*(dh.x*r1+dh.y*r2);normal=normalize(abs(det)*normal-grad*.76);
      }`)
      .replace("#include <clearcoat_normal_fragment_maps>", `#include <clearcoat_normal_fragment_maps>
        #ifdef USE_CLEARCOAT
          clearcoatNormal=normalize(mix(clearcoatNormal,normal,.55));
        #endif
      `)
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
