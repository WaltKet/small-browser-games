// A safe, a hill and nobody driving.
// Rules: heist.blood
const L0=70,L1=410,CAR=['#e8483b','#2f7de1','#f5f0e4','#f0a21b','#7b4bc4'],KIND=['','car','cone','ramp','cash'];
let g,P,O=[],cash=50,d=0,line=0,jump=0,hurt=0,trees=[];
function sync(){P={x:g[80],y:A.H*.3,v:g[81],r:g[81]*.0012};cash=g[82];d=g[83];line=d%60;jump=g[85];hurt=g[86];O=[];for(let i=90;i<290;i+=5)if(g[i])O.push({k:KIND[g[i]],x:g[i+1],y:g[i+2],c:CAR[g[i+4]]})}
boot('heist',300,sim=>run({music:{bpm:138,root:36,scale:[0,2,4,5,7,9,11],chords:[0,0,3,4],bass:'x.x.x.x.x.x.x.x.',lead:'4.2.0.2.4.4.4...',hat:'o.h.o.h.o.h.o.hh',wave:'square',oct:1},
 bot(){let b=0,bs=-1e9;for(const X of[100,150,200,240,290,340,380]){let s=-Math.abs(X-P.x)*.25;for(const o of O)if(o.y>P.y-40&&o.y<P.y+330&&Math.abs(o.x-X)<50)s+=o.k==='cash'?25:o.k==='ramp'?20:-200*(1-(o.y-P.y)/500);if(s>bs){bs=s;b=X}}A.dir.x=clamp((b-P.x-P.v*.35)/25,-1,1)},
 id:'tilt-heist',title:'Tilt Heist',tag:'The safe is heavy. The hill is steep. The cash is loose.',ink:'#23262f',edge:'#4d8a3f',stick:true,
 keys:'Steer with left and right. Ramps jump you over traffic. Every crash spills cash.',touch:'Drag left or right to steer. Ramps jump you over traffic. Every crash spills cash.',
 fmt:s=>s+' m',hud:()=>`${A.score} m  $${cash}k`,
 init(){g=sim.init();trees=Array.from({length:14},(_,i)=>({x:i%2?rand(0,40):rand(440,480),y:i*70,r:rand(16,26)}));sync()},
 update(dt){g=sim.step(dt);sync();A.score=g[3];for(const t of trees){t.y-=g[87]*dt;if(t.y<-40){t.y+=14*70;t.x=t.x<240?rand(0,40):rand(440,480)}}
  sim.events(g,{1:()=>good(3),2:()=>{tone(200,800,.35,.25);A.say('Airborne!')},3:(a,b,n)=>{A.shake=.7;boom(800,.4,.9);burst(a,b,'#6fbf4b',24,260);if(!g[4])A.say(n>10?'Crash!':'Ouch!')},4:()=>tone(140,90,.08,.2,'square')});
  if(g[4])A.over('Broke')},
 draw(){const H=A.H;x.fillStyle='#67ab52';x.fillRect(0,0,480,H);x.fillStyle='#e9dfc6';x.fillRect(L0-12,0,L1-L0+24,H);x.fillStyle='#4a4e5a';x.fillRect(L0,0,L1-L0,H);x.fillStyle='#f3e9c8';for(let y=-line;y<H;y+=60){x.fillRect(180,y,6,30);x.fillRect(294,y,6,30)}
  x.fillStyle='#ffffff';for(let i=0;i<10;i++){x.globalAlpha=Math.min(.3,A.t*.006);x.fillRect(L0+18+((i*97)%310),H-((d*1.7+i*173)%(H+120)),2,70)}x.globalAlpha=1;
  for(const o of O){if(o.k==='car'){box(o.x-24,o.y-38,52,84,10,'#2f323b');box(o.x-26,o.y-42,52,84,10,o.c);box(o.x-20,o.y+8,40,16,4,'#23364d');box(o.x-20,o.y-26,40,12,4,'#23364d');box(o.x-22,o.y+36,10,5,2,'#fff6c2');box(o.x+12,o.y+36,10,5,2,'#fff6c2')}
   else if(o.k==='cone'){box(o.x-14,o.y+8,28,7,2,'#d9551e');poly([[o.x-10,o.y+8],[o.x,o.y-18],[o.x+10,o.y+8]],'#ff7a2f');x.fillStyle='#fff';x.fillRect(o.x-6,o.y-4,12,5)}
   else if(o.k==='ramp'){box(o.x-34,o.y-20,68,40,3,'#ffd23f');for(let i=0;i<3;i++)poly([[o.x-24,o.y-10+i*9],[o.x,o.y+3+i*9],[o.x+24,o.y-10+i*9],[o.x+24,o.y-6+i*9],[o.x,o.y+8+i*9],[o.x-24,o.y-6+i*9]],'#23262f')}
   else{box(o.x-15,o.y-9,30,18,3,'#8fd46b','#3f7d2c');text('$',o.x,o.y+1,14,'#2c5a1e')}}
  for(const t of trees){circ(t.x+4,t.y+6,t.r,'#4d8a3f');circ(t.x,t.y,t.r,'#3f7d35');circ(t.x-5,t.y-5,t.r*.55,'#57994a')}
  const z=Math.sin(Math.min(1,jump)*Math.PI);box(P.x-24+z*16,P.y-20+z*34,50,50,8,'#00000045');if(hurt>0&&Math.floor(A.t*14)%2)return;x.save();x.translate(P.x,P.y-z*18);x.scale(1+z*.4,1+z*.4);x.rotate(P.r+(jump>0?jump*TAU:0));box(-25,-25,50,50,7,'#8d99ae','#23262f',3);box(-18,-18,36,36,4,'#aab5c7');circ(0,0,11,'#f0c23b','#23262f',3);x.strokeStyle='#23262f';x.lineWidth=3;for(let i=0;i<3;i++){const a=i/3*TAU+d*.02;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*9,Math.sin(a)*9);x.stroke()}x.restore()}}));
