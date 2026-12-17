const $=id=>document.getElementById(id);
const words=['team lead.','solution architect.','problem solver.'];let w=0,c=0,del=false;
const RM=matchMedia("(prefers-reduced-motion: reduce)");let tt=null;
function type(){clearTimeout(tt);if(RM.matches){w=0;c=words[0].length;del=false;$("typed").textContent=words[0];return}const t=words[w];c+=del?-1:1;$('typed').textContent=t.slice(0,c);
 let d=del?50:90;if(!del&&c===t.length){del=true;d=1400}else if(del&&c===0){del=false;w=(w+1)%words.length;d=300}tt=setTimeout(type,d)}
type();RM.addEventListener("change",()=>{if(RM.matches){type()}else{w=0;c=0;del=false;type()}});
// all times follow the visitor's local timezone
const utc=n=>{const o=-n.getTimezoneOffset(),a=Math.abs(o),m=a%60;return 'UTC'+(o?(o<0?'-':'+')+Math.floor(a/60)+(m?':'+String(m).padStart(2,'0'):''):'')};
function tick(){const n=new Date();
 $('date').textContent=n.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
 $('time').textContent=n.toLocaleTimeString('en-GB')+' ('+utc(n)+')'}
tick();setInterval(tick,1000);
// clock hands: second hand sweeps smoothly like the original
const aH=document.querySelector('.a-h'),aM=document.querySelector('.a-m'),aS=document.querySelector('.a-s');
const ease=(()=>{const x1=.4,y1=2.2,x2=.5,y2=1,bz=(t,a,b)=>3*(1-t)*(1-t)*t*a+3*(1-t)*t*t*b+t*t*t;return p=>{let lo=0,hi=1,t=p;for(let i=0;i<30;i++){t=(lo+hi)/2;bz(t,x1,x2)<p?lo=t:hi=t}return bz(t,y1,y2)}})();
let sec0=null,base0=0,lastSec=null,fromA=0,toA=0,t0=0,snapNext=true;
document.addEventListener("visibilitychange",()=>{if(!document.hidden)snapNext=true});
(function hands(){const n=new Date(),p={hour:n.getHours(),minute:n.getMinutes(),second:n.getSeconds()};
 const s=p.second+n.getMilliseconds()/1000,mi=p.minute+s/60,h=(p.hour%12)+mi/60,sec=Math.floor(n/1000);
 if(sec0===null){sec0=sec;base0=p.second*6}
 const ang=q=>base0+(q-sec0)*6;
 if(sec!==lastSec){const instant=snapNext||lastSec===null||RM.matches||sec-lastSec>1;fromA=instant?ang(sec):ang(lastSec);toA=ang(sec);t0=performance.now();lastSec=sec;
  if(instant){aS.classList.add("snap");requestAnimationFrame(()=>requestAnimationFrame(()=>aS.classList.remove("snap")))}snapNext=false}
 const k=Math.min(1,(performance.now()-t0)/300),sa=RM.matches||k>=1?toA:fromA+(toA-fromA)*ease(k);
 aS.style.transform=`translate(-50%,-50%) rotate(${toA}deg)`;aM.style.transform=`translate(-50%,-50%) rotate(${mi*6}deg)`;aH.style.transform=`translate(-50%,-50%) rotate(${h*30}deg)`;
 const set=(id,a)=>document.getElementById(id).setAttribute("transform","translate(370 370) rotate("+a+") translate("+(id==="b-s"?"-65.4862 -56.5457":"-236.958 -266.316")+")");
 // arm-black.svg draws the hour arm at 240.12° and the minute arm at 37.0° (clockwise from 12)
 set("b-h",h*30-240.12);set("b-m",mi*6-37.0);set("b-s",sa-129.3);
 requestAnimationFrame(hands)})();
const clk=$("clock");const flip=()=>clk.classList.toggle("flipped");
const root=document.documentElement,syncFace=()=>clk.classList.toggle("flipped",!root.classList.contains("light"));
clk.classList.add("init");syncFace();requestAnimationFrame(()=>requestAnimationFrame(()=>clk.classList.remove("init")));
clk.addEventListener("click",flip);clk.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flip()}});
$('mode').onclick=()=>{root.classList.toggle('light');syncFace()};
