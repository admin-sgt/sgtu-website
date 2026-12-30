import { ROOTS } from "./grow";
const f = (n: number) => n.toFixed(4);
/** A tree in a field, cut through so its roots and the soil beneath show. World y is 0 at the surface. */
export const vertex = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
export const fragment = `
precision highp float;
uniform vec2 uRes; uniform float uCam, uZoom, uT, uTree, uRoot, uX, uShade;
uniform sampler2D uFoliage, uRoots;

float h1(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
vec2 h2(vec2 p){ float n = h1(p); return vec2(n, h1(p+n+17.1)); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h1(i),h1(i+vec2(1,0)),f.x), mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s; }

// ---- Above ground
vec3 field(vec2 w){
  float hz=.118;
  // Backlight the hills through thin, wind-stretched layers of mist.
  vec2 sun=w-vec2(uX-.33,.207);
  float radius=length(sun);
  float dawn=exp(-2.3*length(sun*vec2(.75,1.3)));
  float haze=1.-smoothstep(.14,.81,w.y);
  vec3 sky=mix(vec3(1.,.975,.88),vec3(.77,.86,.84),smoothstep(.3,1.,w.y));
  sky=mix(sky,vec3(1.,.59,.32),dawn*(.38+.62*haze));
  float cloud=fbm(vec2(w.x*2.6-uT*.009,w.y*19.));
  sky+=vec3(.16,.10,.07)*(cloud-.42)*(.25+dawn);
  sky+=vec3(.34,.15,.055)*exp(-6.*radius);
  sky+=vec3(.28,.21,.16)*exp(-15.*radius);
  sky=mix(sky,vec3(1.,1.,.91),1.-smoothstep(.081,.085,radius));
  float veil=smoothstep(.52,.8,cloud)*haze*dawn;
  sky=mix(sky,vec3(1.,.74,.46),veil*.72);
  vec3 col=sky;
  float far=hz+.02+.026*fbm(vec2(w.x*3.1,1.))+.012*noise(vec2(w.x*26.,2.));
  col=mix(col,vec3(.76,.72,.47),smoothstep(.004,-.004,w.y-far));
  float mid=hz+.002+.034*pow(fbm(vec2(w.x*5.+4.,7.)),1.6)+.01*noise(vec2(w.x*60.,4.));
  col=mix(col,vec3(.48,.55,.27)*(.86+.28*noise(w*vec2(90.,120.))),smoothstep(.003,-.003,w.y-mid));
  col+=vec3(.32,.18,.055)*exp(-5.*radius);
  if(w.y<hz){
    float d=1./(hz+.012-w.y); float x=w.x*d*.34;
    float row=.5+.5*sin(x*26.+noise(vec2(x*3.,d*.3))*.9); float fade=smoothstep(60.,9.,d);
    float tuft=fbm(vec2(x*20.,d*2.4));
    vec3 crop=mix(vec3(.2,.33,.1),vec3(.52,.65,.25),mix(.55,row*.55+tuft*.62,fade));
    crop=mix(crop,vec3(.36,.27,.16),(1.-smoothstep(.0,.3,row))*.6*fade);
    crop*=.82+.36*fbm(vec2(w.x*7.,d*.35));
    col=mix(vec3(.55,.64,.48),crop,smoothstep(38.,10.,d));
    float s=length(vec2((w.x-uX-.05)/.42,(w.y-.022)/.034));
    col*=1.-.5*smoothstep(1.15,.2,s)*uTree;
  }
  return col;
}
vec4 inBox(sampler2D t, vec2 w, vec4 b){ vec2 st=vec2((w.x-b.x)/b.z,(b.y-w.y)/b.w); if(st.x<0.||st.x>1.||st.y<0.||st.y>1.) return vec4(0.); return texture2D(t,st); }
const vec4 ROOTS=vec4(${f(ROOTS.left)},${f(ROOTS.top)},${f(ROOTS.width)},${f(ROOTS.height)});
// The 1254px square cutout has the tree above row 1070 and grass below row 1070.
// Both use premultiplied alpha so the fine edges pick up the sky behind them.
vec3 tree(vec2 w, vec3 col){
  vec2 v=w-vec2(uX,0.);
  v.x+=.006*sin(uT*.85+v.y*2.)*v.y*v.y;
  vec2 uv=vec2(v.x/.96+.5,(.80-v.y)/.82);
  if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.) return col;
  vec4 t=texture2D(uFoliage,vec2(uv.x,uv.y*1070./1254.));
  float reveal=smoothstep(0.,.55,uTree*1.1-.48*v.y);
  return col*(1.-t.a*reveal)+t.rgb*reveal;
}
vec3 grass(vec2 w, float edge, vec3 col){
  float y=(w.y-edge+.009)/(.065+.018*noise(vec2(w.x*9.,1.)));
  if(y<0.||y>1.) return col;
  float x=w.x+.002*sin(uT*1.6+w.x*18.)*y*y;
  float tile=abs(fract(x*.77+.28)*2.-1.);
  vec4 g=texture2D(uFoliage,vec2(tile,1.-y*184./1254.));
  float light=.82+.24*noise(vec2(w.x*6.,3.))-.35*exp(-8.*abs(w.x-uX));
  return mix(col,col*(1.-g.a)+g.rgb*light,smoothstep(0.,.17,y));
}

// ---- Below ground
float crumbs(vec2 p, float k){ vec2 i=floor(p), f=fract(p); float best=0.;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)); vec2 o=h2(i+g); float s=h1(i+g+5.3); float R=mix(.38,.86,s);
    vec2 d=g+o-f; float v=max(0.,1.-dot(d,d)/(R*R)); best=max(best,pow(v,k)*(.45+.55*s)); }
  return best; }
float height(vec2 w){ float a=fbm(w*4.+3.); vec2 v=w+(vec2(noise(w*31.),noise(w*31.+8.))-.5)*.022;
  return a*.95+crumbs(v*9.,.7)*.28+crumbs(v*23.+4.,.6)*.24+crumbs(v*61.+9.,.55)*.13+noise(w*170.)*.08; }
float rootH(vec2 w){ vec4 t=inBox(uRoots,w-vec2(uX,0.),ROOTS); return t.r*smoothstep(.004,.06,uRoot-t.g); }
vec3 soil(vec2 w, float edge){
  float e=.0032, h=height(w), hx=height(w+vec2(e,0.)), hy=height(w+vec2(0.,e));
  vec3 n=normalize(vec3((h-hx)/e*.05,(h-hy)/e*.05,1.)), L=normalize(vec3(-.42,.6,.66));
  float depth=edge-w.y, wave=(fbm(vec2(w.x*1.7,w.y*.6))-.45)*.26;
  vec3 top=vec3(.17,.115,.075), mid=vec3(.33,.2,.115);
  vec3 base=mix(top,mid,smoothstep(.1,.36,depth+wave));
  base*=.74+.38*noise(w*9.)+.28*noise(w*120.);
  float dif=max(dot(n,L),0.);
  vec3 col=base*(.14+1.6*dif*dif)*(.52+.6*h);
  vec2 i=floor(w*5.), ff=fract(w*5.)-.5; float st=h1(i+2.); vec2 o=(h2(i+6.)-.5)*.5;
  float stone=step(.78,st)*smoothstep(.02,-.02,length((ff-o)*vec2(1.,1.35))-.09-.09*h1(i+4.)+fbm(w*24.)*.06)*smoothstep(.5,1.1,depth);
  col=mix(col,vec3(.6,.52,.41)*(.25+.8*dif)*(.72+.5*noise(w*60.)),stone*.85);
  col*=mix(.5,1.,smoothstep(0.,.05,depth));
  float sh=max(rootH(w+vec2(-.006,.01)),rootH(w+vec2(-.012,.019))*.8); col*=1.-.68*sh;
  float r=rootH(w), q=.0015; float rx=rootH(w+vec2(q,0.)), ry=rootH(w+vec2(0.,q));
  vec3 rn=normalize(vec3((r-rx)*1.5,(r-ry)*1.5,1.)); float rl=max(dot(rn,L),0.);
  vec3 skin=mix(vec3(.46,.33,.21),vec3(.82,.7,.52),r)*(.2+.98*rl*rl)*(.82+.34*noise((w-uX)*vec2(170.,60.)));
  skin=mix(skin*vec3(.62,.55,.5),skin,smoothstep(.0,.2,depth));
  return mix(col,skin,smoothstep(.12,.42,r));
}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes; vec2 w=(uv-.5)*vec2(uRes.x/uRes.y,1.)*uZoom+vec2(0.,uCam);
  float edge=.006*sin(w.x*3.+1.)+.012*(fbm(vec2(w.x*8.,3.))-.5);
  vec3 col;
  if(w.y>edge-.004){ col=field(w); col=tree(w,col); }
  else { col=soil(w,edge); col*=mix(1.,mix(.34,1.,smoothstep(.12,.66,uv.x)),uShade); }
  // The foot of the scene settles into the plain brown of the band below.
  if(w.y<edge) col=mix(vec3(.173,.114,.075),col,smoothstep(0.,.05,uv.y));
  col=grass(w,edge,col);
  col+=(h1(gl_FragCoord.xy*.71)-.5)*.02;
  gl_FragColor=vec4(col,1.);
}`;
