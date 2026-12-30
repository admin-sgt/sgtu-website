{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=$('#ahs'), calm=matchMedia('(prefers-reduced-motion:reduce)');
let still=calm.matches;

// The hero fills the screen below the sticky site header and the faculty menu, whatever height they are.
const head=document.querySelector('header'), menu=document.querySelector('[data-ahs-sub]');
const fitHero=()=>head&&root.style.setProperty('--hd',head.offsetHeight+(menu?.offsetHeight||0)+'px');
fitHero(); addEventListener('resize',fitHero);

// 3D scenes live in scenes.js. If WebGL is missing, the brain falls back to flat MRI slices.
const stage=$('#stage'), flat=$('#flat');
const brain=window.brainScene?.($('#gl'),stage), cells=window.cellScene?.($('#cells'));
let opened=46, phase=0, flatDraw=()=>{};
if(!brain){
  const g=flat.getContext('2d'), im=new Image(); flat.hidden=false; $('#gl').hidden=true;
  flatDraw=v=>{const n=Math.round(23-v/100*12);g.clearRect(0,0,1120,928);g.drawImage(im,n%4*560,(n>>2)*464,560,464,0,0,1120,928)};
  im.onload=()=>flatDraw(opened); im.src='/ahs/img/brain-slices.webp';
}
const cut=v=>{opened=v;brain?brain.cut(v/100):flatDraw(v)};
cut(opened);

// Research: three stacks of MRI slices, moved by the scroll position.
const planes=$$('.pls canvas',root).map(c=>{const im=new Image(),o={c,im,g:c.getContext('2d'),n:-1};im.onload=()=>{o.n=-1;scrub()};im.src=c.dataset.src;return o});
function scrub(){
  const pls=$('.pls',root);if(!pls)return;const r=pls.getBoundingClientRect(), t=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));
  planes.forEach(o=>{const n=still?8:Math.round(2+t*12);if(n===o.n||!o.im.complete||!o.im.naturalWidth)return;o.n=n;const{width:w,height:h}=o.c;o.g.clearRect(0,0,w,h);o.g.drawImage(o.im,n%4*w,(n>>2)*h,w,h,0,0,w,h)});
}
addEventListener('scroll',scrub,{passive:true}); addEventListener('resize',scrub);

// ECG: a real recording, drawn the way a bedside monitor sweeps.
const beat=[0.082, 0.08, 0.075, 0.048, 0.007, -0.008, 0.003, 0.004, -0.0, -0.007, -0.021, -0.029, -0.021, -0.006, 0.007, 0.003, 0.01, 0.044, 0.067, 0.075, 0.073, 0.04, 0.014, -0.006, -0.023, -0.033, -0.052, -0.069, -0.057, -0.026, -0.018, -0.048, -0.068, -0.027, 0.2, 0.52, 0.517, 0.14, -0.1, -0.086, -0.047, -0.043, -0.047, -0.068, -0.068, -0.062, -0.074, -0.076, -0.063, -0.055, -0.059, -0.056, -0.036, -0.021, -0.014, -0.009, 0.004, 0.005, 0.002, 0.011, 0.028, 0.035, 0.033, 0.028, 0.028, 0.028, 0.033, 0.03, 0.013, -0.005, -0.011, -0.018, -0.03, -0.041, -0.047, -0.049, -0.043, -0.037, -0.035, -0.031, -0.021, -0.01, 0.007, 0.03, 0.047, 0.051, 0.05, 0.051, 0.042, 0.021, 0.002, -0.017, -0.027, -0.026, -0.02, -0.019, -0.02, -0.031, -0.008, 0.167, 0.49, 0.59, 0.24, -0.077, -0.073, -0.006, -0.007, -0.022, -0.02, -0.013, -0.006, -0.005, -0.007, -0.003, 0.009, 0.02, 0.028, 0.03, 0.037, 0.052, 0.068, 0.081, 0.092, 0.091, 0.095, 0.107, 0.113, 0.109, 0.101, 0.097, 0.104, 0.1, 0.078, 0.057, 0.042, 0.033, 0.026, 0.016, 0.009, 0.004, 0.004, 0.008, 0.008, 0.014, 0.027, 0.043, 0.067, 0.084, 0.08, 0.063, 0.044, 0.019, -0.0, -0.013, -0.026, -0.036, -0.038, -0.04, -0.049, -0.057, 0.061, 0.394, 0.687, 0.504, 0.068, -0.101, -0.056, -0.031, -0.05, -0.059, -0.044, -0.035, -0.038, -0.044, -0.043, -0.033, -0.022, -0.02, -0.02, -0.01, 0.01, 0.027, 0.038, 0.048, 0.062, 0.069, 0.08, 0.09, 0.087, 0.076, 0.072, 0.07, 0.052, 0.024, 0.009, -0.0, -0.016, -0.035, -0.04, -0.034, -0.034, -0.033, -0.025, -0.022, -0.013, 0.0, 0.014, 0.034, 0.053, 0.056, 0.054, 0.04, 0.021, -0.001, -0.025, -0.041, -0.041, -0.04, -0.049, -0.057, -0.076, -0.066, 0.111, 0.474, 0.701, 0.437, 0.032, -0.093, -0.073, -0.07, -0.079, -0.078, -0.071, -0.067, -0.068, -0.074, -0.071, -0.059, -0.046, -0.037, -0.02, -0.003, 0.012, 0.027, 0.042, 0.049, 0.054, 0.062, 0.072, 0.07, 0.061, 0.06, 0.065, 0.07, 0.068, 0.048, 0.024, 0.013, 0.005, -0.008, -0.016, -0.017, -0.016, -0.015, -0.015, -0.02, -0.012, 0.009, 0.028, 0.039, 0.054, 0.062, 0.056, 0.039, 0.013, -0.014, -0.021, -0.022, -0.026, -0.029, -0.029, -0.024, -0.04, -0.022, 0.177, 0.538, 0.71, 0.417, 0.039, -0.063, -0.031, -0.029, -0.035, -0.03, -0.03, -0.035, -0.032, -0.024, -0.02, -0.021, -0.015, -0.004, 0.006, 0.012, 0.017, 0.026, 0.042, 0.05, 0.052, 0.054, 0.057, 0.06, 0.067, 0.075, 0.076, 0.067, 0.056, 0.042, 0.027, 0.01, -0.001, -0.002, 0.004, 0.004, 0.002, 0.001, 0.003, 0.0, 0.002, 0.014, 0.032, 0.047, 0.065, 0.073, 0.061, 0.041, 0.022, 0.002, -0.013, -0.026, -0.037, -0.039, -0.034, -0.033, -0.045, -0.047, 0.087, 0.427, 0.74, 0.643, 0.238, -0.008, -0.033, -0.025, -0.034, -0.038, -0.039, -0.038, -0.032, -0.035, -0.042, -0.046, -0.037, -0.033, -0.045, -0.045, -0.033, -0.031, -0.024, -0.02, -0.023, -0.02, -0.018, -0.023, -0.018, -0.003, 0.014, 0.027, 0.033, 0.035, 0.03, 0.018, 0.014, 0.014, 0.013, 0.008, 0.005, 0.004, 0.003, -0.007, -0.025, -0.039, -0.032, -0.012, 0.011, 0.03, 0.048, 0.062, 0.066, 0.051, 0.023, 0.003, -0.001, -0.005, -0.007, -0.011, -0.011, -0.01, -0.021, -0.035, 0.061, 0.344, 0.575, 0.383, 0.015, -0.092, -0.042, -0.024, -0.038, -0.045, -0.044, -0.045, -0.043, -0.032, -0.02, -0.017, -0.013, -0.003, 0.011, 0.025, 0.038, 0.046, 0.053, 0.058, 0.058, 0.062, 0.069, 0.068, 0.07, 0.078, 0.086, 0.085, 0.073, 0.059, 0.045, 0.024, 0.005, -0.007, -0.015, -0.021, -0.019, -0.019, -0.021, -0.024, -0.017, -0.002, 0.012, 0.021, 0.035, 0.053, 0.062, 0.057, 0.043, 0.015, -0.005, -0.012, -0.016, -0.018, -0.016, -0.005, -0.014, -0.036, 0.102, 0.429, 0.47, 0.098, -0.08, -0.022, 0.005, -0.005, -0.01, -0.015, -0.015, -0.009, -0.003, -0.0, 0.005, 0.014, 0.023, 0.029, 0.034, 0.042, 0.055, 0.066, 0.076, 0.08, 0.082, 0.086, 0.09, 0.088, 0.083, 0.075, 0.066, 0.05, 0.032, 0.013, -0.001, -0.008, -0.008, -0.009, -0.011, -0.012, -0.007, -0.003, 0.003, 0.016, 0.029, 0.043, 0.061, 0.068, 0.062, 0.045, 0.029, 0.012, -0.004, -0.018, -0.022, -0.024, -0.025, -0.018, -0.022, -0.023, 0.103, 0.421, 0.739, 0.673, 0.256, -0.014, -0.032, -0.018, -0.034, -0.049, -0.053, -0.053, -0.052, -0.051, -0.049, -0.05, -0.044, -0.039, -0.037, -0.037, -0.034, -0.028, -0.019, -0.007, 0.001, -0.001, -0.001, 0.007, 0.015, 0.019, 0.024, 0.024, 0.028, 0.034, 0.029, 0.013, 0.001, -0.006, -0.012, -0.015, -0.018, -0.025, -0.027, -0.023, -0.018, -0.016, -0.018, -0.017, -0.001, 0.017, 0.029, 0.038, 0.053, 0.063, 0.063, 0.046, 0.021, -0.002, -0.016, -0.02, -0.022, -0.028, -0.026, -0.019, -0.025, -0.017, 0.126, 0.419, 0.603, 0.388, 0.041, -0.069, -0.04, -0.028, -0.033, -0.037, -0.039, -0.037, -0.032, -0.026, -0.022, -0.022, -0.015, -0.008, 0.0, 0.014, 0.027, 0.035, 0.045, 0.058, 0.071, 0.076, 0.079, 0.081, 0.089, 0.095, 0.095, 0.093, 0.085, 0.064, 0.04, 0.018, 0.001, -0.015, -0.021, -0.019, -0.019, -0.024, -0.026, -0.024, -0.018, -0.015, -0.012, -0.013, -0.016, -0.005, 0.013, 0.024, 0.04, 0.054, 0.056, 0.049, 0.034, 0.01, -0.011, -0.029, -0.039, -0.038, -0.035, -0.035, -0.036, -0.039, -0.045, -0.009, 0.169, 0.475, 0.623, 0.344, -0.02, -0.097, -0.045, -0.034, -0.051, -0.055, -0.05, -0.05, -0.045, -0.041, -0.037, -0.032, -0.027, -0.021, -0.013, -0.009, 0.0, 0.011, 0.024, 0.036, 0.046, 0.056, 0.07, 0.075, 0.073, 0.073, 0.077, 0.08, 0.08, 0.068, 0.046, 0.025, 0.012, -0.001, -0.015, -0.027, -0.029, -0.023, -0.02, -0.017, -0.013, -0.013, -0.009, -0.005, 0.003, 0.017, 0.027, 0.041, 0.067, 0.081, 0.076, 0.056, 0.032, 0.01, -0.001, -0.01, -0.02, -0.021, -0.016, -0.014, -0.014, -0.027, 0.021, 0.237, 0.556, 0.617, 0.265, -0.055, -0.077, -0.018, -0.012, -0.028, -0.03, -0.027, -0.022, -0.019, -0.016, -0.017, -0.013, -0.004, 0.006, 0.012, 0.016, 0.021, 0.031, 0.044, 0.061, 0.074, 0.08, 0.078, 0.083, 0.092, 0.096, 0.094, 0.092, 0.084, 0.073, 0.056, 0.037, 0.017, -0.001, -0.015, -0.022, -0.023, -0.023, -0.024, -0.02, -0.012, -0.009, -0.013, -0.014, -0.01, 0.005, 0.021, 0.032, 0.041, 0.054, 0.063, 0.062, 0.049, 0.022, -0.002, -0.008, -0.001, 0.022, 0.076, 0.166, 0.26, 0.335, 0.405, 0.544, 0.796, 1.0, 0.828, 0.325, -0.014, -0.08, -0.085, -0.105, -0.122, -0.129, -0.132, -0.136, -0.14, -0.141, -0.146, -0.153, -0.161, -0.164, -0.168, -0.175, -0.179, -0.175, -0.167, -0.16, -0.158, -0.149, -0.133, -0.107, -0.082, -0.066, -0.06, -0.056, -0.054, -0.053, -0.056, -0.056, -0.052, -0.045, -0.042, -0.042, -0.038, -0.033, -0.031, -0.026, -0.023, -0.021, -0.011, 0.01, 0.024, 0.032, 0.049, 0.061, 0.054, 0.031, 0.005, -0.011, -0.022, -0.03, -0.034, -0.035, -0.038, -0.029, -0.025, -0.028, 0.055, 0.327, 0.626, 0.545, 0.147, -0.071, -0.063, -0.032, -0.032, -0.036, -0.038, -0.036, -0.038, -0.034, -0.03, -0.026, -0.027, -0.024, -0.013, 0.005, 0.017, 0.025, 0.031, 0.045, 0.062, 0.076, 0.087, 0.097, 0.104, 0.111, 0.118, 0.125, 0.123, 0.111, 0.098, 0.082, 0.057, 0.037, 0.017, -0.002, -0.01, -0.01, -0.012, -0.011, -0.009, -0.004, 0.002, 0.007, 0.006, 0.006, 0.016, 0.037, 0.053, 0.063, 0.076, 0.088, 0.089, 0.08, 0.056, 0.03, 0.019, 0.016, 0.009, 0.004, 0.004, 0.009, -0.006, -0.019, 0.082, 0.369, 0.636, 0.5, 0.099, -0.076, -0.044, -0.018, -0.023, -0.018, -0.009, 0.002, 0.025, 0.057, 0.069, 0.054, 0.043, 0.043, 0.04, 0.074, 0.118, 0.124, 0.119, 0.119, 0.105, 0.093, 0.085], RATE=120, PX=1.35;
function ecg(c,t){
  const w=c.clientWidth,h=c.clientHeight,d=Math.min(2,devicePixelRatio||1);
  if(c.width!==Math.round(w*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
  const g=c.getContext('2d'); g.setTransform(d,0,0,d,0,0); g.clearRect(0,0,w,h);
  g.strokeStyle=c.dataset.c; g.lineWidth=2.5; g.lineJoin='round';
  const n=Math.ceil(w/PX), head=Math.floor(t*RATE), pos=head%n, lap=head-pos;
  g.beginPath(); let pen=false;
  for(let i=0;i<=n;i++){
    if(!still&&i>pos&&i<pos+26){pen=false;continue}
    const k=(i<=pos?lap+i:lap-n+i), v=beat[((k%beat.length)+beat.length)%beat.length];
    const y=h*.72-v*h*.6; pen?g.lineTo(i*PX,y):g.moveTo(i*PX,y); pen=true;
  }
  g.stroke();
  if(!still){g.fillStyle=c.dataset.c;g.beginPath();g.arc(pos*PX,h*.72-beat[head%beat.length]*h*.6,5,0,7);g.fill()}
}
const strips=$$('.ecg',root), seen=new Set(), eye=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target)));
[stage,$('#cells'),...strips].forEach(e=>eye.observe(e));
let clock=6,last=0, row=null, at=0, hold=0;
function frame(now){
  const dt=Math.min(.05,(now-last)/1000); last=now;
  if(!still){
    clock+=dt; strips.forEach(c=>seen.has(c)&&ecg(c,clock));
    if(seen.has(stage)){
      phase+=dt*.45; cut(50-50*Math.cos(phase+1.5));
      brain?.draw(dt);
    }
    if(row&&seen.has(row))glide(dt);
    if(seen.has($('#cells')))cells?.(dt);
    requestAnimationFrame(frame);
  }
}
function motion(){
  root.classList.toggle('still',still);
  scrub();
  if(still){strips.forEach(c=>ecg(c,clock));brain?.draw(0);cells?.(0)} else{last=performance.now();requestAnimationFrame(frame)}
}
calm.addEventListener('change',e=>{still=e.matches;motion()});
addEventListener('resize',()=>{if(still){strips.forEach(c=>ecg(c,clock));brain?.draw(0);cells?.(0)}});
stage.addEventListener('pointermove',()=>still&&brain?.draw(0));
motion();

// Auto-advance: the active item carries a CSS progress bar, and the next item opens when that bar ends.
// The bar only runs while the block is on screen, and CSS pauses it on hover or keyboard focus.
const onScreen=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('live',e.isIntersecting)),{threshold:.3});
function cycle(box,items,open){
  items.forEach((x,i)=>x.addEventListener('animationend',e=>{if(e.target===x&&e.animationName==='ahsbar')open(items[(i+1)%items.length])}));
  onScreen.observe(box);
}

// Departments
const tabs=$$('[role=tab]',root), list=$('[role=tablist]',root);
function dept(t,focus){
  tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=$('#'+x.getAttribute('aria-controls'));p.toggleAttribute('data-off',!on);p.inert=!on});
  if(focus)t.focus({preventScroll:true});
  if(list.scrollWidth>list.clientWidth)list.scrollTo({left:t.offsetLeft-list.offsetLeft-(list.clientWidth-t.offsetWidth)/2,behavior:still?'auto':'smooth'});
}
tabs.forEach((t,i)=>{
  t.addEventListener('click',()=>dept(t));
  t.addEventListener('keydown',e=>{
    const n={ArrowDown:i+1,ArrowRight:i+1,ArrowUp:i-1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];
    if(n!==undefined){e.preventDefault();dept(tabs[(n+tabs.length)%tabs.length],true)}
  });
});
cycle($('.dx',root),tabs,t=>dept(t));
$$('[data-go]',root).forEach(a=>a.addEventListener('click',()=>dept($('#t-'+a.dataset.go))));

// Programmes: a level at a time, or a search across all levels.
const rows=$$('#pl details'), levels=$$('.lv button',root), q=$('#q'); let level='b';
function filter(){
  const s=q.value.trim().toLowerCase(); let n=0;
  rows.forEach(r=>{const on=s?s.split(/\s+/).every(w=>r.dataset.s.includes(w)):r.dataset.l===level;r.hidden=!on;n+=on});
  levels.forEach(b=>b.setAttribute('aria-pressed',!s&&b.dataset.l===level)); $('#none').hidden=n>0;
}
levels.forEach(b=>b.addEventListener('click',()=>{level=b.dataset.l;q.value='';filter()}));
q.addEventListener('input',filter); filter();

// Faculty: one row that glides on its own. It can also be swiped, or moved with the arrows.
const chips=$$('.chips button',root), sets=$$('.tile',root), step=$('.step',root);
sets.forEach(u=>{u.people=[...u.children]; eye.observe(u)});
function showRow(){
  row=sets.find(u=>!u.hidden); [...row.children].slice(row.people.length).forEach(x=>x.remove());
  const loop=row.scrollWidth>row.clientWidth+4;
  row.classList.toggle('fits',!loop); step.hidden=!loop; row.loop=loop;
  if(loop)row.people.forEach(x=>{const c=x.cloneNode(true),a=c.firstElementChild;c.setAttribute('aria-hidden','true');a.tabIndex=-1;row.append(c)});
  row.scrollLeft=at=0;
}
const span=()=>row.children[row.people.length].offsetLeft-row.children[0].offsetLeft;
function glide(dt){
  if(!row.loop)return;
  if(performance.now()<hold||row.matches(':hover')||row.querySelector(':focus-visible')){at=row.scrollLeft;return}
  at+=dt*46; if(at>=span())at-=span(); row.scrollLeft=at;
}
sets.forEach(u=>{for(const k of['touchstart','touchmove','wheel'])u.addEventListener(k,()=>hold=performance.now()+2500,{passive:true})});
$$('button',step).forEach(b=>b.addEventListener('click',()=>{
  const d=+b.dataset.step, w=row.children[1].offsetLeft-row.children[0].offsetLeft, n=Math.max(1,Math.floor(row.clientWidth/w)-1);
  if(d<0&&row.scrollLeft<n*w)row.scrollLeft+=span(); else if(d>0&&row.scrollLeft>span())row.scrollLeft-=span();
  hold=performance.now()+3500; row.scrollBy({left:d*n*w,behavior:still?'auto':'smooth'});
}));
chips.forEach(b=>b.addEventListener('click',()=>{
  chips.forEach(x=>x.setAttribute('aria-pressed',x===b));
  sets.forEach(u=>u.hidden=u.dataset.d!==b.dataset.d); showRow();
}));
showRow(); addEventListener('resize',showRow);

// Alumni spotlight
const faces=$$('.grads button',root), spots=$$('.spot figure',root);
const spot=b=>faces.forEach((x,i)=>{const on=x===b;x.setAttribute('aria-pressed',on);spots[i].toggleAttribute('data-off',!on)});
faces.forEach(b=>b.addEventListener('click',()=>spot(b)));
cycle($('.star',root),faces,spot);

// Counters run once. The final number is already in the page.
if(!still){
  const run=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return; const el=e.target,n=+el.dataset.n,t0=performance.now(); run.unobserve(el);
    (function step(t){const k=Math.min(1,(t-t0)/1100);el.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)})(t0);
  }),{threshold:.6});
  $$('[data-n]',root).forEach(e=>run.observe(e));
}

// The timeline draws itself the first time it is seen.
const time=$('.time',root);
if(!still){
  time.classList.add('wait');
  const draw=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){time.classList.remove('wait');draw.disconnect()}},{threshold:.35});
  draw.observe(time);
}

// Buttons lean slightly toward a mouse.
if(matchMedia('(hover:hover)').matches)$$('.bt',root).forEach(b=>{
  b.addEventListener('pointermove',e=>{if(still)return;const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.12}px ${(e.clientY-r.top-r.height/2)*.22}px`});
  b.addEventListener('pointerleave',()=>b.style.translate='');
});
}
