// Tap to leave orbit. Get caught by the next planet, not by the police.
// Rules: orbit.blood
const PAL=['#ff7a59','#f7c948','#4fc3b1','#e86a92','#8fd14f','#f2f0e6'],WHY=['','Lost in space','Busted'];
let g,L=[],P={trail:[]},cam=0,cop=0,combo=0;const stars=Array.from({length:80},()=>[rand(480),rand(900),rand(.4,1.6)]);
function sync(){P={k:g[80],on:!!g[81],a:g[82],x:g[83],y:g[84],vx:g[85],vy:g[86],trail:P.trail};cam=g[89];cop=g[90];L=[];
  for(let i=100;i<388;i+=18)if(g[i+4]){const m=[];for(let j=i+8;j<i+17;j+=3)if(g[j])m.push({a:g[j+1]});L[g[i]]={x:g[i+1],y:g[i+2],r:g[i+3],o:g[i+4],d:g[i+5],ring:!!g[i+6],c:PAL[g[i]%6],m}}}
boot('orbit',400,sim=>run({music:{bpm:118,root:38,scale:[0,2,3,5,7,8,10],chords:[0,5,2,6],bass:'x.x.x.x.x.x.x.x.',lead:'0.2.4.7.4.2.4.6.',hat:'o...h...o...h...',wave:'triangle'},pop:'+',guide:'Path guide',
 bot(){if(P.on!==false){const o=L[P.k],q=L[P.k+1],vx=-Math.sin(P.a)*o.d,vy=Math.cos(P.a)*o.d,dx=q.x-P.x,dy=q.y-P.y,al=dx*vx+dy*vy,pe=Math.abs(dx*vy-dy*vx);if(al>0&&pe<q.o*.6)A.press=true}},
 id:'orbit-thief',title:'Orbit Thief',tag:'Every planet has moons. Not for long.',ink:'#f2f0e6',edge:'#14122e',
 keys:'Press Space or click to leave orbit. Touch moons to steal them. Don’t miss, and don’t stop.',touch:'Tap to leave orbit. Touch moons to steal them. Don’t miss, and don’t stop.',
 fmt:s=>s+(s===1?' moon':' moons'),hud:()=>`${A.score}`,
 init(){g=sim.init();P.trail=[];combo=0;sync()},
 update(dt){g=sim.step(dt);sync();A.score=g[3];sim.events(g,{1:()=>tone(300,760,.16,.2),2:()=>tone(240,360,.12,.2),3:(a,b)=>{good(combo++%10);burst(a,b,'#f7c948',12)}});
  P.trail.push([P.x,P.y]);if(P.trail.length>22)P.trail.shift();if(g[4])A.over(WHY[g[4]])},
 draw(){x.fillStyle='#1f1b48';x.fillRect(0,0,480,A.H);for(const s of stars)circ(s[0],((s[1]-cam*.3*s[2])%900+900)%900,s[2],'#8f88d0');x.save();x.translate(0,-cam);
  for(const q of L.filter(Boolean)){if(q.y<cam-120||q.y>cam+A.H+120)continue;x.setLineDash([4,7]);circ(q.x,q.y,q.o,null,'#6a62b8',1.5);x.setLineDash([]);circ(q.x,q.y,q.r,q.c);x.save();x.beginPath();x.arc(q.x,q.y,q.r,0,TAU);x.clip();x.fillStyle='#1f1b4833';x.beginPath();x.arc(q.x+q.r*.5,q.y+q.r*.45,q.r*1.05,0,TAU);x.fill();x.fillStyle='#ffffff40';x.fillRect(q.x-q.r,q.y-q.r*.45,q.r*2,q.r*.22);x.restore();
   if(q.ring){x.strokeStyle='#f2f0e6';x.lineWidth=3;x.beginPath();x.ellipse(q.x,q.y,q.r*1.45,q.r*.35,-.35,.1,Math.PI-.1);x.stroke()}
   for(const m of q.m){const a=q.x+Math.cos(m.a)*q.o,b=q.y+Math.sin(m.a)*q.o;circ(a,b,7.5,'#fff3b8');circ(a-2,b-1,2,'#d9c777')}}
  if(P.on!==false&&A.opt.guide&&!A.auto){const o=L[P.k],vx=-Math.sin(P.a)*o.d,vy=Math.cos(P.a)*o.d;for(let i=1;i<12;i++){x.globalAlpha=.8*(1-i/12);circ(P.x+vx*(10+i*13),P.y+vy*(10+i*13),2.2,'#f2f0e6')}x.globalAlpha=1}
  P.trail.forEach((p,i)=>{x.globalAlpha=i/40;circ(p[0],p[1],i*.25,'#4fc3b1')});x.globalAlpha=1;
  const h=P.on===false?Math.atan2(P.vy,P.vx):P.a+L[P.k].d*Math.PI/2;x.save();x.translate(P.x,P.y);x.rotate(h);poly([[13,0],[-9,-9],[-4,0],[-9,9]],'#fff');circ(1,0,3,'#e86a92');x.restore();
  const f=Math.floor(A.t*7)%2;x.fillStyle=f?'#e8364a55':'#3b7bff55';x.fillRect(0,cop+8,480,A.H+200);for(let i=0;i<7;i++){const a=34+i*69,b=cop+14+Math.sin(A.t*4+i)*7;x.save();x.translate(a,b);poly([[0,-18],[15,14],[-15,14]],'#f2f0e6');circ(-6,-2,5,(i+f)%2?'#e8364a':'#5a6a9a');circ(6,-2,5,(i+f)%2?'#5a6a9a':'#3b7bff');x.restore()}x.restore()}}));
