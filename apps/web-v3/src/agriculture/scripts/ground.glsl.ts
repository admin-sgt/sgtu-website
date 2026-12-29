import { ROOTS, TREE } from "./grow";
const f = (n: number) => n.toFixed(4);
/** A tree in a field, cut through so its roots and the soil beneath show. World y is 0 at the surface. */
export const vertex = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
export const fragment = `
precision highp float;
uniform vec2 uRes; uniform float uCam, uZoom, uT, uTree, uRoot, uX, uShade;
uniform sampler2D uWood, uBack, uFront, uRoots;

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
const vec4 TREE=vec4(${f(TREE.left)},${f(TREE.top)},${f(TREE.width)},${f(TREE.height)});
const vec4 ROOTS=vec4(${f(ROOTS.left)},${f(ROOTS.top)},${f(ROOTS.width)},${f(ROOTS.height)});
vec4 leaf(sampler2D t, vec2 w, float dim){ vec4 l=inBox(t,w,TREE);
  float a=smoothstep(.35,.65,l.a)*smoothstep(0.,.05,uTree*1.06-l.g); float s=l.r*dim;
  vec3 c=mix(vec3(.055,.13,.04),vec3(.19,.33,.1),smoothstep(.1,.52,s)); c=mix(c,vec3(.47,.59,.22),smoothstep(.46,.92,s));
  return vec4(c*mix(vec3(.9,.96,1.05),vec3(1.14,1.02,.85),l.b),a); }
vec3 tree(vec2 w, vec3 col){
  vec2 v=w-vec2(uX,0.); if(abs(v.x)>.6||v.y>.86||v.y<-.02) return col;
  float up=max(v.y,0.); 
  v.x+=(sin(uT*.8+up*2.)*.006+sin(uT*1.7+v.x*7.)*.0022)*up*up*2.;
  vec2 q=v+vec2(noise(v*26.+uT*.9)-.5,noise(v*26.+9.-uT*.8)-.5)*.0034*smoothstep(.2,.5,up);
  vec4 b=leaf(uBack,q,.72); col=mix(col,b.rgb,b.a);
  vec4 t=inBox(uWood,v,TREE); float r=t.r*smoothstep(0.,.05,uTree*1.06-t.g);
  if(r>.05){ float e=.0016; float rx=inBox(uWood,v+vec2(e,0.),TREE).r, ry=inBox(uWood,v+vec2(0.,e),TREE).r;
    vec3 n=normalize(vec3((t.r-rx)*1.6,(t.r-ry)*1.6,1.)); float l=max(dot(n,normalize(vec3(-.6,.5,.6))),0.);
    float bark=fbm(vec2(v.x*150.,v.y*30.)); vec3 c=mix(vec3(.13,.09,.06),vec3(.5,.4,.3),l*l)*(.62+.75*bark);
    c*=1.-.42*smoothstep(.2,.42,v.y); col=mix(col,c,smoothstep(.16,.4,r)); }
  vec4 fr=leaf(uFront,q,1.06); return mix(col,fr.rgb,fr.a);
}
vec4 grass(vec2 w, float edge){ vec4 o=vec4(0.); if(w.y<edge-.02||w.y>edge+.06) return o;
  for(int k=0;k<3;k++){ float fk=float(k); float s=150.-fk*26.; float x=w.x*s+fk*31.7;
    for(int i=-2;i<=2;i++){ float id=floor(x)+float(i); float r=h1(vec2(id,fk+3.)), q=h1(vec2(id,fk+9.));
      float hgt=mix(.012,.044,r*r)*(1.-.12*fk); float y=(w.y-edge+.007)/hgt; if(y<0.||y>1.) continue;
      float lean=(q-.5)*3.4+sin(uT*1.3+id*.35)*.24; float c=id+.5+lean*y*y;
      float in_=smoothstep(.0,.16,.42*(1.-y)-abs(x-c)); 
      vec3 g=mix(vec3(.11,.19,.045),vec3(.5,.62,.2),y*.8+q*.24)*(.78+.12*fk); if(in_>0.) o=vec4(mix(o.rgb,g,in_),max(o.a,in_)); } }
  return o; }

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
  vec4 g=grass(w,edge); col=mix(col,g.rgb,g.a);
  col+=(h1(gl_FragCoord.xy*.71)-.5)*.02;
  gl_FragColor=vec4(col,1.);
}`;
