import createGlobe from './assets/cobe.js';
const cv=document.getElementById('globe');
if(cv){
  const rad=d=>d*Math.PI/180;
  let phi=rad(-100)+0,theta=.25,drag=null,vel=0;
  const light=()=>document.documentElement.classList.contains('light');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let S=Math.round(cv.getBoundingClientRect().width||100);new ResizeObserver(()=>{S=Math.round(cv.getBoundingClientRect().width||S)}).observe(cv);const g=createGlobe(cv,{devicePixelRatio:2,width:S*2,height:S*2,phi,theta,dark:1,diffuse:1.2,mapSamples:16000,mapBrightness:6,
    baseColor:[.3,.3,.3],markerColor:[1,.3,0],glowColor:[.15,.15,.15],
    markers:[{location:[10.78,106.7],size:.08},{location:[34.98,138.38],size:.06},{location:[33.59,130.4],size:.06}],
    onRender:s=>{
      if(drag===null){phi+=reduce?0:.004+vel;vel*=.95}
      s.width=S*2;s.height=S*2;s.phi=phi;s.theta=theta;
      s.dark=light()?0:1;s.baseColor=light()?[1,1,1]:[.3,.3,.3];s.glowColor=light()?[.9,.9,.9]:[.15,.15,.15];
    }});
  cv.style.cursor='grab';
  cv.addEventListener('pointerdown',e=>{drag=e.clientX;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
  const end=()=>{drag=null;cv.style.cursor='grab'};
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  cv.addEventListener('pointermove',e=>{if(drag!==null){const d=(e.clientX-drag)/cv.clientWidth*3;phi+=d;vel=d*.3;drag=e.clientX}});
}
