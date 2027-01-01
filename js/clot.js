// Eat viruses to grow. Grow too much and you block the artery.
// Rules: clot.blood
let g,P,V=[],R=[],press=0,off=0,n=0;
const mid=y=>240+Math.sin((y-off)*.006)*46+Math.sin((y-off)*.0023)*30,half=y=>150+Math.sin((y-off)*.0041)*34-Math.min(24,g[2]*.25);
function sync(){P={x:g[80],y:g[81],r:g[82]};off=g[85];press=g[86];V=[];R=[];for(let i=100;i<228;i+=4)if(g[i])V.push({r:g[i],u:g[i+1],y:g[i+2],a:g[i+3]});for(let i=240;i<376;i+=4)R.push({u:g[i],y:g[i+1],s:g[i+2],a:g[i+3]})}
boot('clot',400,sim=>run({music:{bpm:96,root:33,scale:[0,2,3,5,7,8,10],chords:[0,5,3,4],bass:'x..x....x..x....',lead:'0..2..4...2..4..',hat:'o..o....o..o....',wave:'sine'},pop:'+',
 bot(){let t=null,b=1e9;for(const v of V){const q={x:mid(v.y)+v.u*half(v.y),y:v.y},d=dist(q,P);if(v.r<P.r&&d<b&&q.y<P.y+60){b=d;t=q}}if(t){A.dir.x=clamp((t.x-P.x)/30,-1,1);A.dir.y=clamp((t.y-P.y)/30,-.6,.6)}else A.dir.x=0;if(P.r>36)A.tap={key:true}},
 id:'clot',title:'Clot',tag:'Eat the infection. Don’t become the blockage.',ink:'#fff1e6',edge:'#3a0610',stick:true,
 keys:'Move with arrows or WASD. Space bursts: you shrink and clear what’s near you.',touch:'Drag to move. Tap to burst: you shrink and clear what’s near you.',
 fmt:s=>s+' viruses',hud:()=>`${A.score}`,
 init(){g=sim.init();n=0;sync()},
 update(dt){g=sim.step(dt);sync();A.score=g[3];sim.events(g,{
   1:(a,b,eaten)=>{if(eaten)good(n++%8);burst(a,b,'#c8f05a',9)},2:(a,b)=>{burst(a,b,'#fff1e6',34,340);boom(1400,.35,.6);A.shake=.5},
   3:(a,b)=>{A.shake=.6;boom(500,.3);burst(a,b,'#ff5a4f',16)},4:()=>tone(200,90,.2,.2,'sawtooth'),5:()=>tone(180,140,.1,.15)});
  if(g[4])A.over('Flatline')},
 draw(on){x.fillStyle='#5a0a18';x.fillRect(0,0,480,A.H);const L=[],Q=[];for(let y=-10;y<=A.H+10;y+=14){L.push([mid(y)-half(y),y]);Q.unshift([mid(y)+half(y),y])}
  const be=1+Math.sin(A.t*(5+press*.06))*.5;poly([...L,...Q],'#a3172b','#e0475a',9+be*3);
  for(const c of R){x.save();x.translate(mid(c.y)+c.u*half(c.y),c.y);x.rotate(c.a*.4);x.scale(1,.72);circ(0,0,13*c.s,'#cf2c3f');circ(0,0,6*c.s,'#a81f33');x.restore()}
  for(const v of V){const a=mid(v.y)+v.u*half(v.y),safe=v.r<P.r*1.05,c=safe?'#c8f05a':'#ffb02e';x.strokeStyle=c;x.lineWidth=3;for(let i=0;i<9;i++){const q=v.a+i/9*TAU;x.beginPath();x.moveTo(a,v.y);x.lineTo(a+Math.cos(q)*v.r*1.4,v.y+Math.sin(q)*v.r*1.4);x.stroke();circ(a+Math.cos(q)*v.r*1.4,v.y+Math.sin(q)*v.r*1.4,2.6,c)}circ(a,v.y,v.r,c);circ(a-v.r*.25,v.y-v.r*.1,v.r*.17,'#2c0a10');circ(a+v.r*.3,v.y-v.r*.1,v.r*.17,'#2c0a10')}
  const w=[];for(let i=0;i<24;i++){const q=i/24*TAU,r=P.r*(1+.06*Math.sin(q*5+A.t*5));w.push([P.x+Math.cos(q)*r,P.y+Math.sin(q)*r])}poly(w,'#fff1e6','#f3b9a8',3);circ(P.x-P.r*.2,P.y+P.r*.2,P.r*.36,'#e6b4c4');circ(P.x-P.r*.25,P.y-P.r*.2,3,'#3a0610');circ(P.x+P.r*.3,P.y-P.r*.2,3,'#3a0610');
  if(on){box(90,A.H-22,300,10,5,'#3a0610');box(90,A.H-22,3*Math.min(100,press),10,5,press>65?'#ffb02e':'#fff1e6');text('Pressure',240,A.H-34,14,'#fff1e6')}}}));
