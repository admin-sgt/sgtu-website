/**
 * The craft chapter's cloth. The section is a length of raw handloom cotton;
 * dye spreads out from behind the photograph and stops short of the text, which
 * always sits on undyed cloth. Three dyes, from the students' own project, each
 * with its own resist: marigold is tied in petals of knots (bandhani), beetroot
 * dries in rings like a slice of the root, tea leaves the stains tea leaves.
 *
 * Draws the plain cloth just before it scrolls into view, then only while dye is
 * spreading. Without WebGL 2 the section keeps its CSS dye.
 */
import { shader } from "./gl";

const FRAG = `#version 300 es
precision highp float;
uniform vec2 res, centre;
uniform float dpr, was, now, reach, front;
in vec2 p; out vec4 o;

float hash(vec2 q){ q=fract(q*vec2(123.34,456.21)); q+=dot(q,q+45.32); return fract(q.x*q.y); }
float noise(vec2 q){ vec2 i=floor(q), f=fract(q); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 q){ return noise(q)*.55+noise(q*2.07+7.)*.28+noise(q*4.3+19.)*.17; }
const float TAU = 6.2831853;

// Over one, under one; no two threads are quite as thick as each other.
vec3 cloth(vec2 px){
  vec2 g = px/3.5, f = fract(g)-.5;
  float over = mod(floor(g.x)+floor(g.y),2.);
  float round_ = mix(1.-abs(f.y)*1.7, 1.-abs(f.x)*1.7, over);
  float slub = noise(vec2(floor(g.x)*.73, px.y*.011)) + noise(vec2(px.x*.011, floor(g.y)*.91+50.));
  return vec3(.953,.929,.878) * (1. - .045*(1.-round_) - .02*(slub-1.));
}

// Knots tied in rings: each keeps a small square of cloth white, with a speck of dye at its eye.
float knots(float d, float a){
  float petal = d + 13.*abs(sin(a*7.));
  float k = floor(petal/21.), ring = (k+.5)*21., band = mod(k,7.);
  float on = (band==2. || band==6.) ? 0. : 1.;
  float n = floor(TAU*ring/21.), s = a/TAU*n + k*.5, id = hash(vec2(mod(floor(s),n),k));
  vec2 c = vec2((fract(s)-.5)*TAU*ring/n, petal-ring) + (vec2(id,fract(id*7.3))-.5)*3.4;
  float size = (band==4. ? 6.6 : 4.4) + 1.1*id;
  float box = max(abs(c.x),abs(c.y))*.72 + length(c)*.28;
  return on*(1.-smoothstep(size-1.1,size+1.1,box)) * (1.-.9*(1.-smoothstep(.9,2.1,length(c))));
}

// x: how much dye the cloth has taken here. y: how much of that the resist kept out.
vec2 soak(vec2 px, float r, float kind){
  vec2 q = px-centre; float d = length(q), a = atan(q.y,q.x);
  // Dye creeps furthest along the threads.
  float creep = (noise(vec2(px.x*.016,px.y*.24))-.5)*34. + (noise(vec2(px.x*.24,px.y*.016)+31.)-.5)*34. + (fbm(px*.007)-.5)*100.;
  float e = d + creep*smoothstep(0.,220.,r);
  float take = 1.-smoothstep(r-30., r+5., e);
  float rim = exp(-pow((e-r+16.)/12.,2.));
  float tone = .80 + .30*(fbm(px*.011+3.)-.5) + .28*rim;
  float kept = 0.;
  if (kind < .5) kept = knots(d,a);
  else if (kind < 1.5) {
    vec2 s1 = q-vec2(-.62,-.60)*reach, s2 = q-vec2(-.74,.52)*reach, s3 = q-vec2(.10,.80)*reach;
    float w = (fbm(px*.02)-.5)*9.;
    float r1 = length(s1)+w, r2 = length(s2)+w, r3 = length(s3)+w;
    float line = exp(-pow((r1-74.)/3.2,2.)) + .8*exp(-pow((r2-52.)/2.8,2.)) + .9*exp(-pow((r3-96.)/3.4,2.));
    float gap = smoothstep(.34,.52,noise(vec2(a*2.6,3.)));
    tone += .42*line*gap + .13*(step(r1,74.)+step(r2,52.)+step(r3,96.));
  } else {
    float w = d + (fbm(px*.013)-.5)*15.;
    kept = .74*smoothstep(.30,.42,abs(fract(w/43.)-.5)) + .22*smoothstep(.40,.47,abs(fract(w/14.3)-.5));
  }
  return vec2(take*tone, kept*take);
}
vec3 colour(float k){ return k<.5 ? vec3(.955,.660,.105) : k<1.5 ? vec3(.690,.470,.265) : vec3(.735,.225,.375); }

void main(){
  vec2 px = p*res/dpr;
  vec3 raw = cloth(px), col = raw;
  if (was > -.5) { vec2 s = soak(px,reach,was); vec2 n = soak(px,front,now); col = mix(col, raw*mix(vec3(1.),colour(was),s.x*(1.-s.y)), 1.-clamp(n.x*1.4,0.,1.)); }
  vec2 n = soak(px,front,now);
  col = mix(col, raw*mix(vec3(1.),colour(now),n.x*(1.-n.y)), clamp(n.x*1.4,0.,1.));
  o = vec4(col,1.);
}`;

/** The order of the shader's dyes. */
const DYES = ["marigold", "tea", "beetroot"];

export function dyeCloth(section: HTMLElement) {
  const canvas = section.querySelector("canvas"), photo = section.querySelector<HTMLElement>("figure"), words = section.querySelector("[data-dye-text] > :first-child");
  const picks = [...section.querySelectorAll<HTMLInputElement>("input[type=radio]")];
  if (!canvas || !photo || !words || !picks.length) return;
  const s = shader(canvas, FRAG);
  if (!s) return;
  const { gl } = s;
  const u = { res: s.at("res"), centre: s.at("centre"), dpr: s.at("dpr"), was: s.at("was"), now: s.at("now"), reach: s.at("reach"), front: s.at("front") };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const chosen = () => Math.max(0, DYES.indexOf(picks.find((p) => p.checked)?.value ?? ""));
  let was = -1, now = chosen(), reach = 400, spread = still ? 1 : 0, began = 0, frame = 0, near = false, seen = false;

  const paint = () => {
    gl.uniform1f(u.was, was);
    gl.uniform1f(u.now, now);
    // Quick at first, then ever slower, as a stain spreads.
    gl.uniform1f(u.front, spread >= 1 ? reach : reach * (1 - (1 - spread) ** 2.6));
    s.draw();
  };
  const tick = (time: number) => {
    frame = 0;
    if (!near) return;
    if (seen && spread < 1) {
      began ||= time;
      spread = Math.min(1, (time - began) / 2600);
      frame = requestAnimationFrame(tick);
    }
    paint();
  };
  const ask = () => { frame ||= requestAnimationFrame(tick); };
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    if (!s.fit(dpr)) return;
    const box = canvas.getBoundingClientRect(), ph = photo.getBoundingClientRect(), tx = words.parentElement!.getBoundingClientRect(), top = words.getBoundingClientRect().top;
    const x = ph.left + ph.width / 2 - box.left, y = ph.top + ph.height / 2 - box.top;
    // As large as it can be without touching the text: beside it on wide screens, above it on small ones.
    const room = tx.right <= ph.left ? x - (tx.right - box.left) - 24 : top - box.top - y - 24;
    reach = Math.min(Math.hypot(ph.width, ph.height) / 2 * 1.42, Math.max(room, ph.height / 2 + 24));
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform1f(u.dpr, dpr);
    gl.uniform2f(u.centre, x, y);
    gl.uniform1f(u.reach, reach);
    ask();
  };
  picks.forEach((p) => p.addEventListener("change", () => {
    const next = chosen();
    if (next === now) return;
    was = now; now = next; spread = still ? 1 : 0; began = 0;
    ask();
  }));
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); delete section.dataset.gl; near = false; });
  new ResizeObserver(size).observe(section);
  new IntersectionObserver((es) => { const e = es.at(-1)!; near = e.isIntersecting; if (near) ask(); }, { rootMargin: "60% 0px" }).observe(section);
  new IntersectionObserver((es) => { const e = es.at(-1)!; seen = e.isIntersecting; if (seen) ask(); }, { threshold: 0.25 }).observe(photo);
  section.dataset.gl = "";
  size();
}
