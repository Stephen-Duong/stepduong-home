const $=id=>document.getElementById(id);
const words=['developer.','designer.','builder.'];let w=0,c=0,del=false;
(function type(){const t=words[w];c+=del?-1:1;$('typed').textContent=t.slice(0,c);
 let d=del?50:90;if(!del&&c===t.length){del=true;d=1400}else if(del&&c===0){del=false;w=(w+1)%words.length;d=300}setTimeout(type,d)})();
function tick(){const n=new Date();
 $('date').textContent=n.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
 $('time').textContent=n.toLocaleTimeString('en-GB');
 const s=n.getSeconds(),m=n.getMinutes()+s/60,h=(n.getHours()%12)+m/60;
 $('ss').style.transform=`rotate(${s*6}deg)`;$('mm').style.transform=`rotate(${m*6}deg)`;$('hh').style.transform=`rotate(${h*30}deg)`}
tick();setInterval(tick,1000);
$('mode').onclick=()=>document.documentElement.classList.toggle('light');
