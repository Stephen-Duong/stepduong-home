const $=id=>document.getElementById(id);
const words=['team lead.','solution architect.','problem solver.'];let w=0,c=0,del=false;
const RM=matchMedia("(prefers-reduced-motion: reduce)");let tt=null;
function type(){clearTimeout(tt);if(RM.matches){w=0;c=words[0].length;del=false;$("typed").textContent=words[0];return}const t=words[w];c+=del?-1:1;$('typed').textContent=t.slice(0,c);
 let d=del?50:90;if(!del&&c===t.length){del=true;d=1400}else if(del&&c===0){del=false;w=(w+1)%words.length;d=300}tt=setTimeout(type,d)}
type();RM.addEventListener("change",()=>{if(RM.matches){type()}else{w=0;c=0;del=false;type()}});
const TZ='Asia/Ho_Chi_Minh';
function tick(){const n=new Date();
 $('date').textContent=n.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric',timeZone:TZ});
 $('time').textContent=n.toLocaleTimeString('en-GB',{timeZone:TZ})+' (UTC+7)'}
tick();setInterval(tick,1000);
// clock hands: second hand sweeps smoothly like the original
const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:TZ,hour:'numeric',minute:'numeric',second:'numeric',hourCycle:'h23'});
const aH=document.querySelector('.a-h'),aM=document.querySelector('.a-m'),aS=document.querySelector('.a-s');
(function hands(){const n=new Date(),p=Object.fromEntries(fmt.formatToParts(n).map(x=>[x.type,+x.value]));
 const s=p.second+n.getMilliseconds()/1000,mi=p.minute+s/60,h=(p.hour%12)+mi/60;
 aS.style.transform=`translate(-50%,-50%) rotate(${Math.floor(n/1000)*6}deg)`;aM.style.transform=`translate(-50%,-50%) rotate(${mi*6}deg)`;aH.style.transform=`translate(-50%,-50%) rotate(${h*30}deg)`;
 const set=(id,a)=>document.getElementById(id).setAttribute("transform","translate(370 370) rotate("+a+") translate("+(id==="b-s"?"-65.4862 -56.5457":"-236.958 -266.316")+")");
 set("b-h",h*30-30.14);set("b-m",mi*6-35.5);set("b-s",Math.floor(n/1000)*6-129.3);
 requestAnimationFrame(hands)})();
const clk=$("clock");const flip=()=>clk.classList.toggle("flipped");
clk.addEventListener("click",flip);clk.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flip()}});
$('mode').onclick=()=>document.documentElement.classList.toggle('light');
