const $=id=>document.getElementById(id);
const RM=matchMedia("(prefers-reduced-motion: reduce)");
const root=document.documentElement;

// "I am a ..." typing line in the info card (as in the old version)
const words=['team lead.','solution architect.','problem solver.'];let w=0,c=0,del=false,tt=null;
function type(){clearTimeout(tt);if(RM.matches){w=0;c=words[0].length;del=false;$('typed').textContent=words[0];return}const t=words[w];c+=del?-1:1;$('typed').textContent=t.slice(0,c);
 let d=del?50:90;if(!del&&c===t.length){del=true;d=1400}else if(del&&c===0){del=false;w=(w+1)%words.length;d=300}tt=setTimeout(type,d)}
type();RM.addEventListener('change',()=>{if(RM.matches){type()}else{w=0;c=0;del=false;type()}});

// date + time in the info card (as before), in the visitor's local timezone
const utc=n=>{const o=-n.getTimezoneOffset(),a=Math.abs(o),m=a%60;return 'UTC'+(o?(o<0?'-':'+')+Math.floor(a/60)+(m?':'+String(m).padStart(2,'0'):''):'')};
function tick(){const n=new Date();
 $('date').textContent=n.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
 // seconds get their own span so they can be orange
 const p=n.toLocaleTimeString('en-GB').split(':');
 $('hm').textContent=p[0]+':'+p[1]+':';$('ss').textContent=p[2];$('tz').textContent=' ('+utc(n)+')'}
tick();setInterval(tick,1000);

// clock hands: second hand ticks with a short overshoot (300ms ease), both faces share the same angles
const ease=(()=>{const x1=.4,y1=2.2,x2=.5,y2=1,bz=(t,a,b)=>3*(1-t)*(1-t)*t*a+3*(1-t)*t*t*b+t*t*t;return p=>{let lo=0,hi=1,t=p;for(let i=0;i<30;i++){t=(lo+hi)/2;bz(t,x1,x2)<p?lo=t:hi=t}return bz(t,y1,y2)}})();
let sec0=null,base0=0,lastSec=null,fromA=0,toA=0,t0=0,snapNext=true;
document.addEventListener("visibilitychange",()=>{if(!document.hidden)snapNext=true});
(function hands(){const n=new Date(),p={hour:n.getHours(),minute:n.getMinutes(),second:n.getSeconds()};
 const s=p.second+n.getMilliseconds()/1000,mi=p.minute+s/60,h=(p.hour%12)+mi/60,sec=Math.floor(n/1000);
 if(sec0===null){sec0=sec;base0=p.second*6}
 const ang=q=>base0+(q-sec0)*6;
 if(sec!==lastSec){const instant=snapNext||lastSec===null||RM.matches||sec-lastSec>1;fromA=instant?ang(sec):ang(lastSec);toA=ang(sec);t0=performance.now();lastSec=sec;snapNext=false}
 const k=Math.min(1,(performance.now()-t0)/300),sa=RM.matches||k>=1?toA:fromA+(toA-fromA)*ease(k);
 const set=(id,a,off,shift)=>document.getElementById(id).setAttribute("transform","translate(370 370) rotate("+(a-off)+")"+(shift?" translate("+shift+")":""));
 // front (green): hands drawn pointing at 12 around (0,0)
 set("g-h",h*30,0);set("g-m",mi*6,0);set("g-s",sa,0);
 // back (white): arm-black.svg draws the hour arm at 240.12deg and the minute arm at 37.0deg; second arm at 129.3deg
 set("b-h",h*30,240.12,"-236.958 -266.316");set("b-m",mi*6,37.0,"-236.958 -266.316");set("b-s",sa,129.3,"-65.4862 -56.5457");
 requestAnimationFrame(hands)})();
const clk=$("clock");const flip=()=>clk.classList.toggle("flipped");
const syncFace=()=>clk.classList.toggle("flipped",root.classList.contains("light")); // dark = green front, light = white back
clk.classList.add("init");syncFace();requestAnimationFrame(()=>requestAnimationFrame(()=>clk.classList.remove("init")));
clk.addEventListener("click",flip);clk.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flip()}});

// background: Ledger Seam, fixed behind the cards; its colours follow the theme (re-read on toggle)
const SEAM_TEXT='DUONG NHAT TINH · TEAM LEAD · SOLUTION ARCHITECT · LEADERSHIP · ARCHITECTURE · AWS · .NET · ANGULAR · DATABASE · ';
const seam=window.LedgerSeam?LedgerSeam(document.querySelector('.bg-seam'),{text:SEAM_TEXT,scroll:false}):null;

// theme: sun / moon pair, the active one is filled orange
const themeBtns=document.querySelectorAll('.theme button');
function setTheme(t){root.classList.toggle('light',t==='light');
 themeBtns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===t)));
 syncFace();if(seam)seam.setText(SEAM_TEXT)}
themeBtns.forEach(b=>b.addEventListener('click',()=>setTheme(b.dataset.theme)));
setTheme(root.classList.contains('light')?'light':'dark');

// "Projects" is not built yet
document.querySelectorAll('.tabs a[aria-disabled]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));

// hobbies: buttons switch the picture; it also rotates by itself until the visitor picks one
const hobby=document.querySelector('.hobby');
if(hobby){const imgs=[...hobby.querySelectorAll('img')],btns=[...hobby.querySelectorAll('.hb button')];let i=0,auto=null;
 const show=k=>{i=Math.max(0,btns.findIndex(b=>b.dataset.k===k));
  imgs.forEach(im=>im.classList.toggle('on',im.dataset.k===k));
  btns.forEach(b=>{const on=b.dataset.k===k;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))})};
 const stop=()=>{clearInterval(auto);auto=null};
 const start=()=>{stop();if(!RM.matches)auto=setInterval(()=>show(btns[(i+1)%btns.length].dataset.k),6000)};
 btns.forEach(b=>b.addEventListener('click',()=>{stop();show(b.dataset.k)}));
 RM.addEventListener('change',()=>RM.matches?stop():start());
 start()}
