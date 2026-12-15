const $=id=>document.getElementById(id);
const words=['team lead.','solution architect.','problem solver.'];let w=0,c=0,del=false;
(function type(){const t=words[w];c+=del?-1:1;$('typed').textContent=t.slice(0,c);
 let d=del?50:90;if(!del&&c===t.length){del=true;d=1400}else if(del&&c===0){del=false;w=(w+1)%words.length;d=300}setTimeout(type,d)})();
const TZ='Asia/Ho_Chi_Minh';
function tick(){const n=new Date();
 $('date').textContent=n.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric',timeZone:TZ});
 $('time').textContent=n.toLocaleTimeString('en-GB',{timeZone:TZ})+' (UTC+7)';
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:TZ,hour:'numeric',minute:'numeric',second:'numeric',hourCycle:'h23'}).formatToParts(n).map(x=>[x.type,+x.value]));
 const s=p.second,m=p.minute+s/60,h=(p.hour%12)+m/60;
 $('ss').style.transform=`rotate(${s*6}deg)`;$('mm').style.transform=`rotate(${m*6}deg)`;$('hh').style.transform=`rotate(${h*30}deg)`}
tick();setInterval(tick,1000);
$('mode').onclick=()=>document.documentElement.classList.toggle('light');
(function(){let o='';for(let i=0;i<60;i++){const big=i%5===0;o+=`<i class="tk${big?' big':''}" style="transform:rotate(${i*6}deg)"></i>`}
 for(let n=1;n<=12;n++){const a=n*30*Math.PI/180;o+=`<span class="num" style="left:${50+36*Math.sin(a)}%;top:${50-36*Math.cos(a)}%">${n}</span>`}
 $('marks').innerHTML=o})();
