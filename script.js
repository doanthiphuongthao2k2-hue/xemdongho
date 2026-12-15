(function(){
var Q=[
{t:"pick",q:"Bé Mai ngồi học bài vào buổi chiều. Đồng hồ nào đúng?",o:["3:00","15:00"],a:1,ic:"📖"},
{t:"pick",q:"Cả nhà ăn cơm trưa. Đồng hồ nào đúng?",o:["12:00","00:00"],a:0,ic:"🍚"},
{t:"set",q:"Bảo tưới cây lúc 17 giờ. Xoay kim giờ cho đúng nhé!",h:5,m:0,note:"17 giờ = 5 giờ chiều"},
{t:"set",q:"Bảo học bài lúc 20 giờ. Xoay kim giờ cho đúng nhé!",h:8,m:0,note:"20 giờ = 8 giờ tối"},
{t:"pick",q:"Giữa đêm, Mai đang ngủ say. Đồng hồ nào đúng?",o:["12:00","00:00"],a:1,ic:"🌙"},
{t:"set",q:"Bảo ăn cơm trưa lúc 11 giờ. Xoay kim giờ nhé!",h:11,m:0,note:"11 giờ trưa"},
{t:"set",q:"Bảo đi học lúc 7 giờ sáng. Xoay kim giờ nhé!",h:7,m:0,note:"7 giờ sáng"},
{t:"pick",q:"Bảo đi học lúc 7 giờ sáng. Đồng hồ nào đúng?",o:["07:00","19:00"],a:0,ic:"🎒"},
{t:"set",q:"Lúc 7 giờ 30 phút sáng, Mai ăn sáng cùng bố mẹ. Xoay cả hai kim!",h:7,m:30,note:"Kim dài chỉ số 6 là 30 phút"},
{t:"set",q:"Lúc 9 giờ 15 phút sáng, Mai chơi ở sân trường. Xoay cả hai kim!",h:9,m:15,note:"Kim dài chỉ số 3 là 15 phút"},
{t:"set",q:"Lúc 9 giờ 30 phút tối, Mai đang ngủ. Xoay cả hai kim!",h:9,m:30,note:"Kim dài chỉ số 6 là 30 phút"},
{t:"set",q:"Lúc 4 giờ 15 phút chiều, Mai ăn bữa xế. Xoay cả hai kim!",h:4,m:15,note:"Kim dài chỉ số 3 là 15 phút"}
];
var OK=["Giỏi quá! 🎉","Chính xác! 🌟","Siêu đỉnh! 🚀","Bé thật thông minh! 🦄","Tuyệt vời! 🎈"];
var i=0,score=0,streak=0,done=false,drag=null,s={h:12,m:0},stg=document.getElementById("st");
var cv=document.getElementById("fx"),cx=cv.getContext("2d"),P=[],run=false,ac=null;
function rs(){cv.width=innerWidth;cv.height=innerHeight}rs();addEventListener("resize",rs);
function burst(n,x,y){var c=["#ff7a3d","#2b6cff","#2fa84f","#ffd23f","#ff5fa2","#7b5cff"];
if(matchMedia("(prefers-reduced-motion:reduce)").matches)n=Math.round(n/4);
for(var k=0;k<n;k++){var a=Math.random()*Math.PI*2,v=4+Math.random()*9;P.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-6,r:Math.random()*6.28,w:6+Math.random()*7,c:c[k%6],l:90+Math.random()*50,s:Math.random()<.2})}
if(!run){run=true;requestAnimationFrame(loop)}}
function loop(){cx.clearRect(0,0,cv.width,cv.height);
P=P.filter(function(p){return p.l>0&&p.y<cv.height+30});
P.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.vx*=.99;p.r+=.2;p.l--;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.globalAlpha=Math.min(1,p.l/30);
if(p.s){cx.font=p.w*2+"px serif";cx.fillText("⭐",0,0)}else cx.fillRect(-p.w/2,-p.w/4,p.w,p.w/2);cx.restore()});
if(P.length)requestAnimationFrame(loop);else run=false}
function tone(f,t,d){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=f;o.connect(g);g.connect(ac.destination);var T=ac.currentTime+t;g.gain.setValueAtTime(.18,T);g.gain.exponentialRampToValueAtTime(.001,T+d);o.start(T);o.stop(T+d)}catch(e){}}
function chime(big){[523,659,784].concat(big?[1047,1319]:[]).forEach(function(f,k){tone(f,k*.1,.3)})}
function buzz(){tone(220,0,.25);tone(165,.15,.3)}
function head(){document.getElementById("sc").textContent="⭐ "+score;document.getElementById("stk").textContent="🔥 "+streak;document.getElementById("pg").textContent="Câu "+Math.min(i+1,Q.length)+"/"+Q.length;document.getElementById("bf").style.width=(i/Q.length*100)+"%"}
function face(){var x='<svg class="ck" id="ck" viewBox="0 0 200 200" role="img" aria-label="Đồng hồ kim, kéo đầu kim để xoay"><defs><radialGradient id="fg"><stop offset="65%" stop-color="#fff"/><stop offset="100%" stop-color="#ffe3b8"/></radialGradient></defs><circle class="face" cx="100" cy="100" r="95" fill="url(#fg)" stroke="#ff7a3d" stroke-width="9"/>';
for(var k=0;k<60;k++){var a=k*Math.PI/30,L=k%5?3:7;x+='<line x1="'+(100+(88)*Math.sin(a)).toFixed(1)+'" y1="'+(100-88*Math.cos(a)).toFixed(1)+'" x2="'+(100+(88-L)*Math.sin(a)).toFixed(1)+'" y2="'+(100-(88-L)*Math.cos(a)).toFixed(1)+'" stroke="#2b2a4c" stroke-width="'+(k%5?1:2.5)+'"/>'}
for(var n=1;n<=12;n++){var b=n*Math.PI/6;x+='<text x="'+(100+68*Math.sin(b)).toFixed(1)+'" y="'+(108-68*Math.cos(b)).toFixed(1)+'" text-anchor="middle" font-size="21" font-weight="800" fill="#2b2a4c" style="pointer-events:none">'+n+'</text>'}
x+='<g class="hand" id="mh"><line x1="100" y1="100" x2="100" y2="34" stroke="#ff7a3d" stroke-width="5" stroke-linecap="round"/><circle class="pulse" cx="100" cy="32" r="11" fill="#ff7a3d" stroke="#fff" stroke-width="3"/></g>';
x+='<g class="hand" id="hh"><line x1="100" y1="100" x2="100" y2="60" stroke="#2b6cff" stroke-width="9" stroke-linecap="round"/><circle class="pulse" cx="100" cy="57" r="12" fill="#2b6cff" stroke="#fff" stroke-width="3"/></g><circle cx="100" cy="100" r="7" fill="#2b2a4c"/></svg>';return x}
function hands(){var m=document.getElementById("mh"),h=document.getElementById("hh");if(!m)return;
m.style.transform="rotate("+s.m*6+"deg)";h.style.transform="rotate("+((s.h%12)+s.m/60)*30+"deg)";
var r=document.getElementById("rd");if(r)r.textContent="🕐 "+s.h+" giờ"+(s.m?" "+s.m+" phút":"")}
function owl(msg,jump){var o=document.getElementById("ow");document.getElementById("bb").textContent=msg;if(jump){o.classList.remove("jump");void o.offsetWidth;o.classList.add("jump")}}
function render(){head();done=false;var q=Q[i];s={h:12,m:0};var h='<div class="owl" id="ow"><b>🦉</b><div class="bub" id="bb"></div></div>';
if(q.t==="pick"){h+='<div class="hint" style="font-size:54px">'+q.ic+'</div><div class="opts">';
q.o.forEach(function(o,k){h+='<button class="opt" data-k="'+k+'"><small>'+(k?"B":"A")+'</small><span class="lcd">'+o+'</span></button>'});h+='</div>'}
else{h+=face()+'<div class="read" id="rd"></div><div class="hint">👆 Kéo đầu kim <b style="color:#2b6cff">xanh (giờ)</b> và <b style="color:#ff7a3d">cam (phút)</b></div><button class="go green" id="chk">Kiểm tra</button>'}
h+='<div class="fb" id="fb" role="status" aria-live="polite"></div><button class="go" id="nx" hidden>'+(i===Q.length-1?"Xem kết quả 🏆":"Câu tiếp theo ➜")+'</button>';
stg.innerHTML=h;owl(q.q,false);window.scrollTo(0,0);
if(q.t==="pick")stg.querySelectorAll(".opt").forEach(function(b){b.onclick=function(e){if(done)return;var k=+b.dataset.k,ok=k===q.a;b.classList.add(ok?"ok":"bad");
if(!ok)stg.querySelectorAll(".opt")[q.a].classList.add("ok");var r=b.getBoundingClientRect();res(ok,"Đồng hồ này chưa đúng. Hãy nhớ: chiều tối tính từ 12 giờ trở đi!",r.left+r.width/2,r.top)}});
else{hands();bind(q)}
document.getElementById("nx").onclick=function(){i++;i<Q.length?render():finish()}}
function bind(q){var k=document.getElementById("ck");
function pt(e){var r=k.getBoundingClientRect(),f=200/r.width,x=(e.clientX-r.left)*f-100,y=(e.clientY-r.top)*f-100;return{x:x,y:y,a:(Math.atan2(x,-y)*180/Math.PI+360)%360}}
k.onpointerdown=function(e){if(done)return;var p=pt(e),ma=s.m*6*Math.PI/180,ha=((s.h%12)+s.m/60)*Math.PI/6;
var dm=Math.hypot(p.x-64*Math.sin(ma),p.y+64*Math.cos(ma)),dh=Math.hypot(p.x-42*Math.sin(ha),p.y+42*Math.cos(ha));
drag=dm<dh?"m":"h";k.querySelectorAll(".pulse").forEach(function(c){c.classList.remove("pulse")});k.setPointerCapture(e.pointerId);k.onpointermove(e);e.preventDefault()};
k.onpointermove=function(e){if(!drag||done)return;var a=pt(e).a;
if(drag==="m")s.m=(Math.round(a/30)*5)%60;else{var n=Math.round(a/30)%12;s.h=n===0?12:n}hands()};
k.onpointerup=k.onpointercancel=function(){drag=null};
document.getElementById("chk").onclick=function(){if(done)return;var ok=s.h===q.h&&s.m===q.m;this.hidden=true;k.classList.add(ok?"win":"lose");
if(!ok){k.classList.add("reveal");s.h=q.h;s.m=q.m;hands()}
var r=k.getBoundingClientRect();res(ok,"Chưa đúng. "+q.note+". Mình đã xoay kim giúp bé rồi!",r.left+r.width/2,r.top+r.height/2)}}
function res(ok,bad,x,y){done=true;var f=document.getElementById("fb");
if(ok){score++;streak++;chime(streak>=3);burst(streak>=3?170:90,x,y);var m=streak>=3?"🔥 "+streak+" câu đúng liên tiếp! Siêu sao!":OK[Math.floor(Math.random()*OK.length)];
f.className="fb ok";f.textContent=m;owl(m,true);if(streak>=3)setTimeout(function(){burst(80,innerWidth*.2,innerHeight*.4);burst(80,innerWidth*.8,innerHeight*.4)},250)}
else{streak=0;buzz();f.className="fb bad";f.textContent=bad;owl("Không sao đâu, mình thử câu sau nhé! 💪",false)}
head();var n=document.getElementById("nx");n.hidden=false;n.scrollIntoView({block:"nearest",behavior:"smooth"})}
function finish(){document.getElementById("bf").style.width="100%";var r=score/Q.length,t=r>=.9?"🏆":r>=.6?"🌟":"💪";
var m=r>=.9?"Xuất sắc! Bé xem đồng hồ giỏi như chuyên gia!":r>=.6?"Giỏi lắm! Luyện thêm chút nữa là hoàn hảo.":"Cố gắng lên! Chơi lại để nhớ giờ nhé.";
window.scrollTo(0,0);stg.innerHTML='<div class="end"><div class="big">'+t+'</div><p class="title">Bé đúng '+score+'/'+Q.length+' câu</p><p>'+m+'</p><button class="go" id="ag">Chơi lại 🔁</button></div>';
chime(true);burst(220,innerWidth/2,innerHeight/3);document.getElementById("ag").onclick=function(){i=0;score=0;streak=0;render()}}
render();
})();
