// Catch falling ingredients in ticket order.
// Rules: kitchen.blood
const ING={bun:['#e0953f','Bun'],patty:['#6b3520','Patty'],cheese:['#ffc531','Cheese'],lettuce:['#5fae3a','Lettuce'],tomato:['#e2412f','Tomato'],onion:['#b86aa8','Onion'],top:['#e0953f','Top bun']},KEY=Object.keys(ING),FACE=['#c98a5b','#f0c39a','#8a5a3a','#e8a97a'];
let g,P,F=[],O=[],done=0,left=1,max=1,lives=3,face;
function sync(){P={x:g[80],vx:g[81]};done=g[83];left=g[84];max=g[85];lives=g[86];face=FACE[g[89]];O=[];F=[];for(let i=0;i<g[88];i++)O.push(KEY[g[90+i]]);for(let i=100;i<196;i+=6)if(g[i])F.push({k:KEY[g[i+1]],x:g[i+2],y:g[i+3],a:g[i+5]})}
function item(k,a,b,s=1){x.save();x.translate(a,b);x.scale(s,s);const c=ING[k][0];
 if(k==='bun')box(-34,-7,68,15,[4,4,9,9],c);else if(k==='top'){x.beginPath();x.ellipse(0,8,34,24,0,Math.PI,0);x.fillStyle=c;x.fill();for(const q of[[-14,-3],[0,-9],[13,-2],[-3,1]])circ(q[0],q[1],2,'#fbe6b8')}
 else if(k==='patty')box(-35,-7,70,14,7,c);else if(k==='cheese'){box(-35,-4,70,7,1,c);poly([[-20,2],[4,2],[-8,13]],c)}
 else if(k==='lettuce'){x.beginPath();x.moveTo(-37,-4);for(let i=0;i<=8;i++)x.lineTo(-37+i*9.25,i%2?8:1);x.lineTo(37,-4);x.closePath();x.fillStyle=c;x.fill()}
 else if(k==='tomato'){box(-32,-5,64,10,4,c);box(-26,-2,22,4,2,'#ff8a70');box(4,-2,22,4,2,'#ff8a70')}else{box(-32,-4,64,8,4,c);box(-26,-1.5,52,3,2,'#f0d5ea')}x.restore()}
boot('kitchen',200,sim=>run({music:{bpm:124,root:41,scale:[0,2,4,5,7,9,11],chords:[0,3,1,4],bass:'x...x...x...x.x.',lead:'0.24..4.2.40..2.',hat:'o.h.h.h.o.h.h.h.',wave:'triangle'},pop:'+$',
 bot(){const f=F.filter(f=>f.k===O[done]).sort((a,b)=>b.y-a.y)[0];A.dir.x=f?clamp((f.x-P.x)/20,-1,1):0;const y=A.H-80-done*11,b=F.find(q=>q.k!==O[done]&&q.y>y-110&&q.y<y+16&&Math.abs(q.x-P.x)<60);if(b&&!(f&&f.y>b.y))A.dir.x=b.x>P.x?-1:1},
 id:'stack-kitchen',title:'Stack Kitchen',tag:'Right ingredient, right order, right now.',ink:'#24332f',edge:'#1f6f63',
 keys:'Move with the mouse, arrows or A and D. Catch the next item on the ticket and dodge the rest.',touch:'Slide your finger to move the plate. Catch the next item on the ticket and dodge the rest.',
 fmt:s=>'$'+s,hud:()=>`$${A.score}  ♥${Math.max(0,lives)}`,
 init(){g=sim.init();sync()},
 update(dt){g=sim.step(dt);sync();A.score=g[3];const bad=s=>{A.shake=.5;boom(500,.3);if(!g[4])A.say(s)};sim.events(g,{
   1:(a,b,k)=>{good(done*2);burst(a,b,ING[KEY[k]][0],8,110)},2:(a,b)=>{fanfare();A.say('Order up!');burst(a,b,'#ffc531',26,240)},
   3:(a,b,k)=>{burst(a,b,ING[KEY[k]][0],12,190);bad('Wrong item!')},4:()=>bad('Too slow!')});if(g[4])A.over('Kitchen closed')},
 draw(on){const H=A.H;x.fillStyle='#2f8f80';x.fillRect(0,0,480,H);x.fillStyle='#37a08f';for(let j=0;j<H/48;j++)for(let i=0;i<11;i++)box(i*48-(j%2)*24+2,j*48+2,44,44,4,'#37a08f');x.fillStyle='#f6e3bd';x.fillRect(0,H-52,480,52);x.fillStyle='#d9b77c';x.fillRect(0,H-52,480,8);
  const h=70+O.length*25;box(14,64,146,h,4,'#fffaf0');text('Order',87,84,18,'#24332f');O.forEach((k,i)=>{const yy=64+h-22-i*25;x.globalAlpha=i<done?.25:1;if(i===done&&on)box(19,yy-12,136,24,4,'#ffe08a');item(k,46,yy,.55);text(ING[k][1],72,yy,13,'#24332f','left')});x.globalAlpha=1;
  circ(434,104,30,face);circ(424,100,3.5,'#24332f');circ(444,100,3.5,'#24332f');x.strokeStyle='#24332f';x.lineWidth=3;x.beginPath();const m=left/max;x.moveTo(422,116);x.quadraticCurveTo(434,116+(m-.45)*22,446,116);x.stroke();box(398,144,72,9,4,'#1f6f63');box(398,144,72*Math.max(0,m),9,4,m<.3?'#ff5d3b':'#ffc531');
  for(const f of F){x.save();x.translate(f.x,f.y);x.rotate(f.a);item(f.k,0,0,1);x.restore()}
  const y=H-58;box(P.x-46,y,92,9,5,'#fffaf0');box(P.x-26,y+9,52,5,2,'#d6cbb5');for(let i=0;i<done;i++)item(O[i],P.x-P.vx*i*.7,y-9-i*11)}}));
