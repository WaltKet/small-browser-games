// Your light keeps them back. It is also running out.
// Rules: light.blood
let g,P,oil=[],M=[],R=150,mist=[];
function sync(){P={x:g[80],y:g[81],fl:g[84]};R=g[85];oil=[];M=[];for(let i=90;i<98;i+=4)if(g[i])oil.push({x:g[i+1],y:g[i+2],b:g[i+3]});for(let i=100;i<166;i+=6)if(g[i])M.push({x:g[i+1],y:g[i+2],w:g[i+3],lit:g[i+5]})}
boot('light',180,sim=>run({music:{bpm:60,root:33,scale:[0,2,3,5,7,8,10],chords:[0,0,5,4],bass:'x.......x.......',lead:'0.....2.....4...',hat:'................',wave:'sine'},
 bot(){const t=oil.slice().sort((a,b)=>dist(a,P)-dist(b,P))[0];const a=Math.atan2(t.y-P.y,t.x-P.x);A.dir.x=Math.cos(a);A.dir.y=Math.sin(a);if(M.some(m=>dist(m,P)<48))A.tap={key:true}},
 id:'last-light',title:'Last Light',tag:'They only move in the dark.',ink:'#ffe9b0',edge:'#04090c',stick:true,
 keys:'Move with arrows or WASD. Grab oil to keep the lantern lit. Hold Space to flare: it scares them off and burns fuel.',touch:'Drag to move. Grab oil to keep the lantern lit. Tap to flare: it scares them off and burns fuel.',
 fmt:s=>s+' seconds',hud:()=>`${A.score}s`,
 init(){g=sim.init();mist=Array.from({length:26},()=>({x:rand(480),y:rand(A.H),r:rand(3,9),k:pick([0,1])}));sync()},
 update(dt){g=sim.step(dt);sync();A.score=g[3];sim.events(g,{1:(a,b)=>{good(4);burst(a,b,'#ffc65c',18,150)},2:()=>{boom(2400,.5,.6);A.shake=.3},3:()=>tone(90,60,.7,.2,'sawtooth')});
  if(g[4])A.over(g[4]===1?'Taken':'Lights out')},
 draw(){const H=A.H,L=Math.max(0,R+(P.fl>0?120*P.fl:0)+Math.sin(A.t*13)*2);x.fillStyle='#1d4038';x.fillRect(0,0,480,H);
  for(const g of mist){if(g.k){poly([[g.x-g.r,g.y+4],[g.x,g.y-g.r*2.6],[g.x+g.r,g.y+4]],'#2b5c4c')}else{circ(g.x,g.y,g.r,'#33564f');circ(g.x-1,g.y-2,g.r*.6,'#47706a')}}
  const w=x.createRadialGradient(P.x,P.y,0,P.x,P.y,Math.max(1,L));w.addColorStop(0,'#ffcf6e99');w.addColorStop(1,'#ffcf6e00');x.fillStyle=w;x.fillRect(0,0,480,H);
  for(const m of M){const p=[];for(let i=0;i<14;i++){const q=i/14*TAU,r=17+Math.sin(q*3+m.w*6)*4;p.push([m.x+Math.cos(q)*r,m.y+Math.sin(q)*r*1.15])}poly(p,'#0a1518')}
  x.strokeStyle='#5b3b1f';x.lineWidth=4;x.beginPath();x.moveTo(P.x+8,P.y-4);x.lineTo(P.x+16,P.y-12);x.stroke();poly([[P.x-11,P.y+14],[P.x,P.y-16],[P.x+11,P.y+14]],'#b8452e');circ(P.x,P.y-9,7,'#f0c39a');box(P.x+11,P.y-12,10,13,3,'#ffe9b0','#5b3b1f');
  const k=x.createRadialGradient(P.x,P.y,Math.max(0,L*.55),P.x,P.y,Math.max(1,L));k.addColorStop(0,'#04090c00');k.addColorStop(1,'#04090cf7');x.fillStyle=k;x.fillRect(0,0,480,H);
  for(const o of oil){const s=1+Math.sin(o.b)*.12;circ(o.x,o.y,17*s,'#ffc65c22');box(o.x-6,o.y-6,12,15,3,'#ffc65c');box(o.x-3,o.y-11,6,5,1,'#ffe9b0')}
  for(const m of M)if(!m.lit&&(m.w%3.1)>.15){const d=dist(m,P)||1,a=(P.x-m.x)/d*3,b=(P.y-m.y)/d*3;circ(m.x-6+a,m.y-3+b,3.4,'#ff6b4a');circ(m.x+6+a,m.y-3+b,3.4,'#ff6b4a')}
  box(140,H-22,200,8,4,'#1c2a2c');box(140,H-22,200*clamp((R-16)/169,0,1),8,4,R<60?'#ff6b4a':'#ffc65c')}}));
