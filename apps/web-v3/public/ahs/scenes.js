// Three.js scenes. Each returns undefined when WebGL is not available, so the page can fall back.
{
const small=innerWidth<861;
function renderer(canvas){
  if(!window.THREE)return;
  try{const r=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});r.setPixelRatio(Math.min(small?1.5:1.75,devicePixelRatio||1));r.outputEncoding=THREE.sRGBEncoding;return r}catch(e){}
}
function fit(r,cam,c,after){
  let w=0,h=0; return()=>{const W=c.clientWidth,H=c.clientHeight;if(W&&H&&(W!==w||H!==h)){w=W;h=H;r.setSize(W,H,false);cam.aspect=W/H;after?.(W/H);cam.updateProjectionMatrix()}};
}

// The brain: a surface built from the MNI152 MRI volume. A plane opens it, the real MRI slice shows
// on the cut face, and the part that was removed drifts away as points.
window.brainScene=(canvas,stage)=>{
  const r=renderer(canvas); if(!r||!window.BRAIN)return;
  r.localClippingEnabled=true;
  const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
  const q=new Int16Array(bytes(BRAIN.p)), idx=new Uint16Array(bytes(BRAIN.i)), fold=new Uint8Array(bytes(BRAIN.c));
  const n=q.length/3, pos=new Float32Array(n*3), col=new Float32Array(n*3);
  const deep=new THREE.Color('#0b4350').convertSRGBToLinear(), mid=new THREE.Color('#3f9396').convertSRGBToLinear(), top=new THREE.Color('#c9e8e0').convertSRGBToLinear(), c=new THREE.Color();
  for(let i=0;i<n*3;i++)pos[i]=q[i]/200;
  for(let i=0;i<n;i++){const f=fold[i]/255; f<.5?c.lerpColors(deep,mid,f*2):c.lerpColors(mid,top,f*2-1); c.toArray(col,i*3)}
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3)); geo.setAttribute('color',new THREE.BufferAttribute(col,3)); geo.setIndex(new THREE.BufferAttribute(idx,1)); geo.computeVertexNormals();
  const local=new THREE.Plane(new THREE.Vector3(0,0,-1),0), world=local.clone();
  const body=new THREE.Group();
  const skin=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.02,side:THREE.DoubleSide,clippingPlanes:[world]}));
  const u={cut:{value:0},ratio:{value:1},map:{value:null}};
  const dust=new THREE.Points(geo,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,
    vertexShader:`uniform float cut,ratio;varying float a;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){float d=position.z-cut,k=h(position);a=d<0.?0.:smoothstep(4.,16.,d)*(1.-smoothstep(16.,92.,d*(.55+k)));
      vec3 p=position+normal*d*(.12+.5*k)+vec3(0.,d*.16*k,d*(.25+.6*k));vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=ratio*(1.1+2.2*k)*330./-m.z;}`,
    fragmentShader:`varying float a;void main(){if(a<.02||length(gl_PointCoord-.5)>.5)discard;gl_FragColor=vec4(.72,.95,.9,a*.7);}`}));
  dust.frustumCulled=false;
  const face=new THREE.Mesh(new THREE.PlaneGeometry(200,166),new THREE.ShaderMaterial({uniforms:u,side:THREE.DoubleSide,
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform sampler2D map;uniform float cut;varying vec2 v;
      vec4 f(float i){vec2 c=vec2(mod(i,4.),floor(i/4.));return texture2D(map,vec2((c.x+clamp(v.x,.003,.997))/4.,1.-(c.y+1.-clamp(v.y,.003,.997))/6.));}
      void main(){float s=clamp((cut+66.)/132.*23.,0.,22.999),i=floor(s);vec4 t=mix(f(i),f(i+1.),s-i);if(t.a<.5||cut>67.)discard;gl_FragColor=vec4(t.rgb,1.);}`}));
  new THREE.TextureLoader().load('/ahs/img/brain-slices.webp',t=>{t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;u.map.value=t;face.visible=true;api.draw(0)}); face.visible=false;
  const a=[-98,-80,0,98,-80,0,98,82,0,-98,82,0], frame=new THREE.LineLoop(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(a,3)),new THREE.LineBasicMaterial({color:'#d23a24'}));
  const tick=[]; for(let i=-95;i<=95;i+=5){const l=i%25?3:7;tick.push(i,-80,0,i,-80+l,0)} for(let i=-75;i<=80;i+=5){const l=i%25?3:7;tick.push(-98,i,0,-98+l,i,0)}
  const rule=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(tick,3)),frame.material);
  body.add(skin,dust,face,frame,rule);
  const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(28,1,10,2000); scene.add(body);
  scene.add(new THREE.HemisphereLight('#ffffff','#2f6f78',.62)); const key=new THREE.DirectionalLight('#fff1e0',.62); key.position.set(-160,260,240); scene.add(key); const rim=new THREE.DirectionalLight('#ff8a6b',.7); rim.position.set(260,-60,-160); scene.add(rim);
  const size=fit(r,cam,canvas,A=>{cam.position.z=A>1.12?470:526/A});
  let turn=0,want=0,tilt=0,wantT=0,drag=null,t=0;
  stage.addEventListener('pointerdown',e=>{drag={x:e.clientX,w:want};stage.setPointerCapture(e.pointerId)});
  stage.addEventListener('pointermove',e=>{if(drag)want=drag.w+(e.clientX-drag.x)*.009;else if(e.pointerType==='mouse'){const b=stage.getBoundingClientRect();wantT=((e.clientY-b.top)/b.height-.5)*.28}});
  for(const k of['pointerup','pointercancel'])stage.addEventListener(k,()=>drag=null);
  const api={
    cut(v){const z=76-v*84;u.cut.value=z;local.constant=z;face.position.z=frame.position.z=rule.position.z=z-.05;frame.visible=rule.visible=z<72},
    draw(dt){
      size(); t+=dt; const k=dt?Math.min(1,dt*7):1; turn+=(want-turn)*k; tilt+=(wantT-tilt)*k;
      body.rotation.set(.13+tilt,-.52+Math.sin(t*.32)*.2+turn+Math.min(1,scrollY/innerHeight)*.7,0);
      body.position.y=Math.sin(t*.8)*2+5; body.updateMatrixWorld(true); world.copy(local).applyMatrix4(body.matrixWorld); u.ratio.value=r.getPixelRatio()*Math.min(1,canvas.clientHeight/760);
      r.render(scene,cam);
    }};
  return api;
};

// Blood: red cells with their true biconcave profile (Evans and Fung), a few white cells and platelets.
window.cellScene=canvas=>{
  const r=renderer(canvas); if(!r)return;
  const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(36,1,1,300); cam.position.z=46;
  scene.add(new THREE.HemisphereLight('#fff4ee','#c45a48',.85)); const l=new THREE.DirectionalLight('#ffffff',.8); l.position.set(-20,30,30); scene.add(l);
  const prof=[],N=26,half=x=>.5*Math.sqrt(Math.max(0,1-x*x))*(.207+2.003*x*x-1.123*x**4);
  for(let i=0;i<=N;i++){const x=Math.sin(i/N*Math.PI/2);prof.push(new THREE.Vector2(x,-half(x)))} for(let i=N-1;i>=0;i--){const x=Math.sin(i/N*Math.PI/2);prof.push(new THREE.Vector2(x,half(x)))}
  const red=new THREE.LatheGeometry(prof,40), M=small?46:92;
  const mesh=new THREE.InstancedMesh(red,new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.36,side:THREE.DoubleSide}),M);
  const rand=(a,b)=>a+Math.random()*(b-a), o=new THREE.Object3D(), tint=new THREE.Color();
  let W=30,H=20; const size=fit(r,cam,canvas,A=>{H=Math.tan(18*Math.PI/180)*46;W=H*A});
  const cell=(big)=>({x:rand(-1,1),y:rand(-1,1),z:rand(-22,14),s:big||rand(1.9,2.7),v:rand(.045,.11),r:[rand(0,6),rand(0,6),rand(0,6)],w:[rand(-.5,.5),rand(-.5,.5),rand(-.3,.3)],px:0,py:0});
  const cs=Array.from({length:M},()=>cell());
  cs.forEach((c,i)=>mesh.setColorAt(i,tint.set(['#e2452f','#d23a24','#c22f22','#ea5b43'][i%4]).convertSRGBToLinear())); scene.add(mesh);
  const bump=new THREE.IcosahedronGeometry(1,24), p=bump.attributes.position, v3=new THREE.Vector3();
  for(let i=0;i<p.count;i++){v3.fromBufferAttribute(p,i);const b=1+.05*Math.sin(v3.x*9+v3.y*5)*Math.sin(v3.y*11+v3.z*6)*Math.sin(v3.z*9);p.setXYZ(i,v3.x*b,v3.y*b,v3.z*b)} bump.computeVertexNormals();
  const white=Array.from({length:small?2:4},(_,i)=>{
    const g=new THREE.Group(), shell=new THREE.Mesh(bump,new THREE.MeshStandardMaterial({color:'#e4dcf6',roughness:.5,transparent:true,opacity:.46,depthWrite:false})), m=new THREE.MeshStandardMaterial({color:'#5b46b0',roughness:.6});
    [[-.32,.2,0,.4],[.24,.3,.1,.38],[.1,-.3,.05,.42]].forEach(([x,y,z,s])=>{const k=new THREE.Mesh(bump,m);k.position.set(x,y,z);k.scale.setScalar(s);g.add(k)}); g.add(shell); scene.add(g);
    return Object.assign(cell(3.9),{g,z:rand(-4,8)});
  });
  const mouse={x:99,y:99}; canvas.parentNode.addEventListener('pointermove',e=>{const b=canvas.getBoundingClientRect();mouse.x=((e.clientX-b.left)/b.width*2-1)*W;mouse.y=-((e.clientY-b.top)/b.height*2-1)*H}); canvas.parentNode.addEventListener('pointerleave',()=>mouse.x=99);
  const wide=()=>canvas.clientWidth>860;
  function place(c,dt){
    // The stream runs through the right-hand side on wide screens so the text stays clear.
    c.y-=dt*c.v*1.5; if(c.y<-1.35){c.y=1.35;c.x=rand(-1,1)}
    const d=(46-c.z)/46, L=wide()?.2:-1.1, R=1.12, bend=wide()?Math.sin(c.y*1.8)*.1:0;
    let x=(L+(R-L)*(c.x+1)/2+bend)*W*(wide()?1+(d-1)*.45:d), y=c.y*H*d;
    const dx=x-mouse.x,dy=y-mouse.y,q=Math.hypot(dx,dy),f=q<8?(8-q)*.75:0,k=dt?Math.min(1,dt*4):0; c.px+=((f?dx/q*f:0)-c.px)*k; c.py+=((f?dy/q*f:0)-c.py)*k;
    for(let i=0;i<3;i++)c.r[i]+=c.w[i]*dt*(1+f*.6);
    return[x+c.px,y+c.py,c.z];
  }
  return dt=>{
    size(); cs.forEach((c,i)=>{o.position.set(...place(c,dt));o.rotation.set(...c.r);o.scale.setScalar(c.s);o.updateMatrix();mesh.setMatrixAt(i,o.matrix)}); mesh.instanceMatrix.needsUpdate=true;
    white.forEach(c=>{c.g.position.set(...place(c,dt));c.g.rotation.set(...c.r);c.g.scale.setScalar(c.s)}); r.render(scene,cam);
  };
};
}
