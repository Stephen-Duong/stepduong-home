import createGlobe from './assets/cobe.js';
const cv=document.getElementById('globe');
if(cv){
  const rad=d=>d*Math.PI/180;
  // Ho Chi Minh City, Japan (Kansai), Bangkok, Bali. Indonesia sits on Bali, not Jakarta:
  // Jakarta has the same longitude as Ho Chi Minh City, so its name would never come to the front
  const PLACES=[{name:"Vietnam",loc:[10.78,106.7]},{name:"Japan",loc:[35.0,136.0]},{name:"Thailand",loc:[13.75,100.5]},{name:"Indonesia",loc:[-8.4,115.2]}];
  const place=document.getElementById("place");let cur=null;
  const norm=a=>{a%=2*Math.PI;return a<-Math.PI?a+2*Math.PI:a>Math.PI?a-2*Math.PI:a};
  // the caption shows the place nearest the longitude facing the viewer, fading between names
  const showPlace=()=>{let best=null,bd=9;for(const p of PLACES){const d=Math.abs(norm(FRONT(phi)-rad(p.loc[1])));if(d<bd){bd=d;best=p}}if(best!==cur){cur=best;if(place){if(RMQ.matches){place.textContent=best.name}else{place.classList.add("off");setTimeout(()=>{place.textContent=best.name;place.classList.remove("off")},200)}}}};
  let phi=rad(-100),theta=.25,drag=null,vel=0;
  // longitude facing the viewer = -phi - 90deg (checked against the cobe shader and a render)
  const FRONT=p=>-p-Math.PI/2;
  const light=()=>document.documentElement.classList.contains('light');
  const RMQ=matchMedia('(prefers-reduced-motion: reduce)');
  let S=Math.round(cv.getBoundingClientRect().width||100);new ResizeObserver(()=>{S=Math.round(cv.getBoundingClientRect().width||S)}).observe(cv);
  createGlobe(cv,{devicePixelRatio:2,width:S*2,height:S*2,phi,theta,dark:1,diffuse:1.2,mapSamples:16000,mapBrightness:6,
    baseColor:[.3,.3,.3],markerColor:[1,.3,0],glowColor:[.15,.15,.15],
    markers:PLACES.map(p=>({location:p.loc,size:.08})),
    onRender:s=>{
      // the four places sit close together, so the spin eases off while one faces the viewer
      // (down to ~28% speed): otherwise Vietnam's name would only show for half a second
      if(drag===null){if(RMQ.matches){vel=0}else{let w=0;for(const p of PLACES){const d=norm(FRONT(phi)-rad(p.loc[1]))/rad(10);w=Math.max(w,Math.exp(-d*d))}phi+=.004*(1-.72*w)+vel;vel*=.95}}
      showPlace();
      s.width=S*2;s.height=S*2;s.phi=phi;s.theta=theta;
      s.dark=light()?0:1;s.baseColor=light()?[1,1,1]:[.3,.3,.3];s.glowColor=light()?[.9,.9,.9]:[.15,.15,.15];
    }});
  cv.style.cursor='grab';
  cv.addEventListener('pointerdown',e=>{drag=e.clientX;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
  const end=()=>{drag=null;cv.style.cursor='grab'};
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  cv.addEventListener('pointermove',e=>{if(drag!==null){const d=(e.clientX-drag)/cv.clientWidth*3;phi+=d;vel=d*.3;drag=e.clientX}});
}
