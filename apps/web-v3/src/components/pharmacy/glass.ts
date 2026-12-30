/**
 * How the molecule is lit and shaded. Three.js draws each atom and bond as an
 * ordinary mesh, so edges are smooth and nothing outside them is computed. What
 * a glass atom shows is then traced: its reflection, and what you see through
 * it, bent as glass bends it. A trace looks at every other atom and bond once.
 *
 * Kinds of atom: 0 a solid ball of tinted glass, 1 a flask with a liquid in
 * it, 2 a ball with a photograph inside. A flask can open on a photograph too.
 *
 * The studio it stands in: dark walls, a large soft box up to the left, a strip
 * of light on the right, and one small warm lamp low down behind.
 */
export const MAX_ATOMS = 24, MAX_BONDS = 28;

const scene = /* glsl */ `
#define NA ${MAX_ATOMS}
#define NB ${MAX_BONDS}
uniform int uAtoms, uBonds;
uniform vec4 uAtom[NA];   // centre, radius
uniform vec4 uLook[NA];   // tint, kind
uniform vec4 uFrom[NB];   // one end, radius
uniform vec4 uTo[NB];     // other end, how much of it has formed
uniform vec4 uEnds[NB];   // the two atoms it joins, as indexes; where along it a pulse of light is, and how strong
`;

export const atomVertex = /* glsl */ `
precision highp float;
${scene}
in float who;
out vec3 vAt;
flat out int vWho;
void main() {
  vWho = int(who + .5);
  vec4 a = uAtom[vWho];
  vAt = a.xyz + position * a.w * 1.001;
  gl_Position = projectionMatrix * viewMatrix * vec4(vAt, 1.);
}`;

export const bondVertex = /* glsl */ `
precision highp float;
${scene}
in float who;
out vec3 vAt;
flat out int vWho;
void main() {
  vWho = int(who + .5);
  vec4 a = uFrom[vWho], b = uTo[vWho];
  vec3 end = mix(a.xyz, b.xyz, b.w), y = normalize(b.xyz - a.xyz), x = normalize(cross(abs(y.y) > .9 ? vec3(1, 0, 0) : vec3(0, 1, 0), y)), z = cross(x, y);
  vAt = mix(a.xyz, end, position.y + .5) + (x * position.x + z * position.z) * a.w * (b.w > .001 ? 1. : 0.);
  gl_Position = projectionMatrix * viewMatrix * vec4(vAt, 1.);
}`;

const light = /* glsl */ `
precision highp float;
precision highp int;
${scene}
uniform sampler2D uPhotos;
uniform float uCount;      // photographs in the strip
uniform float uSize;       // how many pixels high the strip is
uniform float uPx;         // the size of a pixel of the screen, in the scene's units
uniform vec2 uPeek;        // the pointer: a photograph lies behind its glass
uniform float uHot[NA];    // 0..1, the atom being pointed at
uniform float uFill[NA];   // where a flask's liquid stands, -1 empty to 1 full
uniform float uLit[NA];    // how much light an atom gets, 1 for all of it
uniform vec2 uFace[NA];    // the photograph a flask opens on: its place in the strip, how far it has opened
uniform vec3 uUp;          // which way is up for a liquid
in vec3 vAt;
flat in int vWho;
out vec4 colour;

/** A soft box: a panel of light with round corners, brighter at its upper end. */
float panel(vec3 d, vec3 at, vec3 x, vec2 size, float soft) {
  float k = dot(d, at);
  if (k <= .02) return 0.;
  vec3 p = d / k;
  vec2 q = vec2(dot(p, x), dot(p, cross(at, x))), a = abs(q) - size + .10;
  float s = length(max(a, vec2(0.))) + min(max(a.x, a.y), 0.) - .10;
  return (1. - smoothstep(-soft, soft, s)) * (.55 + .45 * smoothstep(-size.y, size.y, q.y));
}
const vec3 KEY = normalize(vec3(-.80, .66, -.38)), KEYX = normalize(cross(vec3(0., 1., 0.), KEY));
const vec3 FAR_SIDE = normalize(vec3(.62, -.70, -.10)); // away from the soft box: where glass gathers the light that has gone through it
const vec3 STRIP = normalize(vec3(.90, .12, -.44)), STRIPX = normalize(cross(vec3(0., 1., 0.), STRIP)), LAMP = normalize(vec3(.60, -.72, -.36));
/** The studio, as a mirror shows it. */
vec3 room(vec3 d) {
  vec3 c = mix(vec3(.001, .008, .011), vec3(.007, .050, .058), smoothstep(-.7, .9, d.y));
  float h = d.y * 3.0 + .20;
  c += vec3(.003, .042, .048) * exp(-h * h);
  c += vec3(1., .985, .95) * 15. * panel(d, KEY, KEYX, vec2(.27, .56), .035);
  c += vec3(.62, 1., .93) * 6.5 * panel(d, STRIP, STRIPX, vec2(.085, .95), .03);
  c += vec3(.70, .98, .95) * .42 * smoothstep(.50, 1., d.y);
  c += vec3(1., .54, .17) * 2.4 * smoothstep(.92, .995, dot(d, LAMP));
  return c;
}
/** The same out of focus, for what is polished but not a mirror. */
vec3 soft(vec3 d) {
  vec3 c = mix(vec3(.003, .026, .031), vec3(.016, .115, .125), smoothstep(-.9, .9, d.y));
  c += vec3(1., .985, .95) * 2.1 * smoothstep(.50, 1., dot(d, KEY));
  c += vec3(.55, 1., .90) * 1.1 * smoothstep(.74, 1., dot(d, STRIP));
  c += vec3(.75, 1., .96) * .34 * smoothstep(.1, 1., d.y);
  c += vec3(1., .56, .20) * .30 * smoothstep(.55, 1., dot(d, LAMP));
  return c;
}
float edge(vec3 d, vec3 n, float f0) { float k = 1. - clamp(-dot(d, n), 0., 1.); float k2 = k * k; return f0 + (1. - f0) * k2 * k2 * k; }

float ball(vec3 o, vec3 d, vec3 c, float r) {
  vec3 q = o - c; float b = dot(q, d), h = b * b - dot(q, q) + r * r;
  if (h < 0.) return -1.;
  h = sqrt(h); return -b - h > 1e-4 ? -b - h : -b + h > 1e-4 ? -b + h : -1.;
}
float rod(vec3 o, vec3 d, vec3 a, vec3 b, float r) {
  vec3 ba = b - a, oa = o - a; float bb = dot(ba, ba), bd = dot(ba, d), bo = dot(ba, oa);
  float A = bb - bd * bd, B = bb * dot(oa, d) - bo * bd, C = bb * dot(oa, oa) - bo * bo - r * r * bb, h = B * B - A * C;
  if (h < 0. || A < 1e-7) return -1.;
  float t = (-B - sqrt(h)) / A, y = bo + t * bd;
  return t > 1e-3 && y > 0. && y < bb ? t : -1.;
}

vec3 film(vec3 x) { x *= 1.02; return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
/** The light that the film shows as this colour again, so that a photograph keeps its own tones. */
vec3 unfilm(vec3 y) { vec3 a = 2.51 - 2.43 * y, b = .03 - .59 * y; return (sqrt(b * b + .56 * a * y) - b) / (2.04 * a); }

vec3 tintOf(float who) { vec4 l = uLook[int(who + .5)]; return l.a > 1.5 ? vec3(.62, .96, .90) : l.rgb; }
/** A bond: a slim rod of polished metal, tinted by the atoms at its ends and held by a collar at each. A pulse of light can run along it. The fourth value is how much it covers. */
vec4 bondLook(int j, vec3 p, vec3 d) {
  vec3 a = uFrom[j].xyz, ax = uTo[j].xyz - a;
  float len = length(ax); ax /= len;
  float along = dot(p - a, ax), on = along / len, near = min(along, len * uTo[j].w - along);
  vec3 n = normalize(p - a - ax * along);
  float ring = smoothstep(.030, .040, near) * (1. - smoothstep(.070, .080, near)), w = (on - uEnds[j].z) / .12;
  vec3 tint = mix(mix(tintOf(uEnds[j].x), tintOf(uEnds[j].y), smoothstep(.35, .65, on)), vec3(.70, .90, .89), .45);
  vec3 r = reflect(d, normalize(n + ax * (ring * .5 * (near < .055 ? -1. : 1.) * (along < len * .5 ? 1. : -1.))));
  vec3 c = tint * (soft(r) * .95 + room(r) * .10 + .012) + tint * .06 * soft(n);
  c += mix(tint, vec3(1.), .5) * uEnds[j].w * exp(-w * w) * 1.8;
  c *= mix(.22, 1., smoothstep(0., .30, near)) * mix(1., .55, pow(1. - clamp(-dot(d, n), 0., 1.), 3.));
  return vec4(c, 1.);
}
/** A photograph inside a ball of glass: bent as the ball bends it, lit as the ball is, and gone before the rim. \`place\` is where it stands in the strip; \`open\`, how far it has opened. */
vec4 photoLook(vec4 a, float place, float open, vec3 p, vec3 n, vec3 d) {
  vec3 face = normalize(cameraPosition - a.xyz), t = refract(d, n, 1. / 1.30);
  vec3 h = p + t * (dot(a.xyz - face * a.w * .10 - p, face) / dot(t, face)) - a.xyz;
  vec3 x = normalize(cross(vec3(0., 1., 0.), face)), y = cross(face, x);
  vec2 q = vec2(dot(h, x), dot(h, y)) / (a.w * .77);
  float rr = length(q), lod = log2(max(1., uPx * uSize * .62 / a.w));
  vec2 uv = clamp((q * .97 - uPeek * .035) * .5 + .5, .006, .994);
  vec3 c = textureLod(uPhotos, vec2((uv.x + place) / uCount, uv.y), lod).rgb;
  c = unfilm(c * c * (.62 + .36 * c));                                  // a hair darker than on paper, as behind glass
  float far = smoothstep(.56, 1.0, rr);
  c = mix(c, dot(c, vec3(.25, .60, .15)) * vec3(.22, .92, .95), .75 * far) * mix(1., .14, far);
  c *= .88 + .26 * dot(n, normalize(vec3(-.52, .60, .60)));             // the ball is round
  return vec4(c, (1. - smoothstep(.90, 1.03, rr)) * (1. - smoothstep(open * 1.28 - .22, open * 1.28 + .001, rr)));
}
/** An atom seen in or through another: its first surface only. */
vec3 atomFar(int i, vec3 p, vec3 d) {
  vec3 n = normalize(p - uAtom[i].xyz);
  vec3 in_ = uLook[i].a > 1.5 ? photoLook(uAtom[i], uLook[i].r, 1., p, n, d).rgb : uLook[i].rgb * (soft(refract(d, n, .7)) * .9 + .05);
  return mix(in_, room(reflect(d, n)), edge(d, n, .045));
}
vec3 trace(vec3 o, vec3 d, int skip) {
  float t = 1e4; int hit = -1; bool isBond = false;
  for (int i = 0; i < uAtoms; i++) { if (i == skip) continue; float s = ball(o, d, uAtom[i].xyz, uAtom[i].w); if (s > 0. && s < t) { t = s; hit = i; } }
  for (int j = 0; j < uBonds; j++) { if (uTo[j].w < .01) continue; float s = rod(o, d, uFrom[j].xyz, mix(uFrom[j].xyz, uTo[j].xyz, uTo[j].w), uFrom[j].w); if (s > 0. && s < t) { t = s; hit = j; isBond = true; } }
  if (hit < 0) return room(d);
  vec3 p = o + d * t;
  return isBond ? bondLook(hit, p, d).rgb : atomFar(hit, p, d);
}
/** What is further back is a little lost in the air of the room. */
vec3 air(vec3 c, float z) { return mix(vec3(.008, .058, .066), c, clamp(.955 + z * .10, .70, 1.)); }
vec4 show(vec3 c, float cover) {
  vec3 s = pow(film(c), vec3(1. / 2.2));
  s += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 255.; // no bands in the dark
  return vec4(clamp(s, 0., 1.) * cover, cover);
}
`;

export const bondFragment = /* glsl */ `${light}
void main() {
  float along = clamp(length(vAt - uFrom[vWho].xyz) / length(uTo[vWho].xyz - uFrom[vWho].xyz), 0., 1.);
  vec4 c = bondLook(vWho, vAt, normalize(vAt - cameraPosition));
  colour = show(air(c.rgb, vAt.z) * mix(uLit[int(uEnds[vWho].x + .5)], uLit[int(uEnds[vWho].y + .5)], along), c.a);
}`;

export const atomFragment = /* glsl */ `${light}
/** Straight through a ball and out at its far side. */
vec3 through(vec4 a, vec3 p, vec3 n, vec3 d, float ior, int me) {
  vec3 t = refract(d, n, 1. / ior), q = p - 2. * dot(p - a.xyz, t) * t, m = normalize(q - a.xyz), o = refract(t, -m, ior);
  return trace(q + m * 1e-3, dot(o, o) < .5 ? reflect(t, -m) : o, me);
}
/** A ball of tinted glass, solid: what is behind it stands on its head in it. */
vec3 tinted(vec4 a, vec3 tint, vec3 p, vec3 n, vec3 d, int me) {
  vec3 t = refract(d, n, 1. / 1.46), dye = 1. - tint;
  float far = -2. * dot(p - a.xyz, t);
  vec3 q = p + t * far, m = normalize(q - a.xyz), o = refract(t, -m, 1.46);
  if (dot(o, o) < .5) o = reflect(t, -m);
  vec3 c = trace(q + m * 1e-3, o, me) * exp(-dye * far / a.w * 1.05) + tint * tint * (.03 + .22 * smoothstep(-.3, 1., dot(m, FAR_SIDE))) * (.15 + dot(dye, vec3(.5))) * far / a.w;
  // the lights once more, thrown back by the far wall
  vec3 b = reflect(t, -m); float on = -2. * dot(q - a.xyz, b);
  vec3 z = refract(b, -normalize(q + b * on - a.xyz), 1.46);
  return dot(z, z) < .5 ? c : c + room(z) * .05 * exp(-dye * (far + on) / a.w * .5);
}
/** A flask: thin glass that bends nothing, holding a liquid that does. */
vec3 flask(vec4 a, vec3 tint, vec3 p, vec3 n, vec3 d, int me) {
  float level = uFill[vWho] * a.w;
  // the far wall of an empty flask has its own small reflection, upside down
  vec3 back = p - 2. * dot(p - a.xyz, d) * d; bool dry = dot(back - a.xyz, uUp) > level && dot(p - a.xyz, uUp) > level;
  vec3 glow = dry ? room(reflect(d, normalize(a.xyz - back))) * .05 : vec3(0.);
  if (uFill[vWho] < -.98) return glow + trace(p + d * 2. * max(0., -dot(p - a.xyz, d)) + d * 1e-3, d, me);
  bool wet = dot(p - a.xyz, uUp) < level;
  vec3 t = wet ? refract(d, n, 1. / 1.34) : d, o = p;
  vec3 pass = vec3(1.), deep = (1. - tint) * 1.25 / a.w;
  for (int k = 0; k < 2; k++) {
    float b = dot(o - a.xyz, t), far = -b + sqrt(max(0., b * b - dot(o - a.xyz, o - a.xyz) + a.w * a.w));
    float s = (level - dot(o - a.xyz, uUp)) / dot(t, uUp);
    if (s > 1e-3 && s < far) {
      if (wet) { glow += (1. - exp(-1.5 * s / a.w)) * tint * tint * .15; pass *= exp(-deep * s); }
      o += t * s;
      float reach = length(o - a.xyz - uUp * level) / sqrt(a.w * a.w - level * level);
      vec3 up = wet ? -uUp : uUp;
      float f = edge(t, up, .05);
      glow += pass * (tint * tint * .20 + mix(room(reflect(t, up)), soft(reflect(t, up)), .25) * f + mix(tint, vec3(1.), .5) * .60 * smoothstep(.90, .985, reach));
      pass *= 1. - f;
      vec3 r = refract(t, up, wet ? 1.34 : 1. / 1.34);
      t = dot(r, r) < .5 ? reflect(t, up) : r;
      wet = dot(r, r) < .5 ? wet : !wet;
      o += t * 2e-3;
      continue;
    }
    if (wet) pass *= exp(-deep * far);
    glow += wet ? (1. - exp(-1.5 * far / a.w)) * tint * tint * .15 * mix(vec3(1.), pass, .4) : vec3(0.);
    o += t * far;
    vec3 m = normalize(o - a.xyz), r = wet ? refract(t, -m, 1.34) : t;
    if (dot(r, r) < .5) r = reflect(t, -m);
    glow += pass * trace(o + m * 1e-3, r, me);
    // light gathered by the liquid on the side away from the soft box
    if (wet) { float k = dot(m, FAR_SIDE); glow += tint * (.20 * smoothstep(-.2, 1., k) + .75 * smoothstep(.66, 1., k)) * mix(vec3(1.), pass, .5); }
    break;
  }
  return glow;
}
void main() {
  vec3 d = normalize(vAt - cameraPosition);
  vec4 a = uAtom[vWho];
  float s = ball(cameraPosition, d, a.xyz, a.w);
  vec3 p = s > 0. ? cameraPosition + d * s : vAt, n = normalize(p - a.xyz);
  vec3 tint = uLook[vWho].rgb;
  float kind = uLook[vWho].a, f = edge(d, n, .04), flat_ = 1. - clamp(-dot(d, n), 0., 1.), seen = 1.;
  vec3 c;
  if (kind > 1.5) {
    vec4 ph = photoLook(a, uLook[vWho].r, 1., p, n, d);
    c = ph.a < .999 ? mix(through(a, p, n, d, 1.30, vWho) * vec3(.70, .96, .94), ph.rgb, ph.a) : ph.rgb;
    tint = vec3(.62, .98, .92); seen = .62;
  } else {
    vec4 ph = uFace[vWho].y > .002 ? photoLook(a, uFace[vWho].x, uFace[vWho].y, p, n, d) : vec4(0.);
    c = ph.a > .999 ? ph.rgb : mix(kind > .5 ? flask(a, tint, p, n, d, vWho) : tinted(a, tint, p, n, d, vWho), ph.rgb, ph.a);
  }
  c = c * (1. - f) + trace(p + n * 1e-3, reflect(d, n), vWho) * f * seen;
  // the crescent where the ball gathers the light that has gone through it, and the rim of the one that is pointed at
  c += mix(vec3(.62, 1., .94), tint, .65) * (kind > 1.5 ? .22 : .55) * smoothstep(.80, 1., dot(n, normalize(vec3(.66, -.66, .30)))) * smoothstep(.16, .60, flat_);
  c += mix(vec3(.55, .98, .92), tint, .35) * pow(flat_, 4.) * (.03 + .70 * uHot[vWho]);
  colour = show(air(c, a.z) * uLit[vWho], 1.);
}`;
