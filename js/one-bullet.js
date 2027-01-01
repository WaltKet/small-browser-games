// One shot that bounces. Clear the room or go and get it back.
// Rules: bullet.blood
const T=40;let g,P,B,E=[],S=[],WL=[],room=0,lives=5,wait=0;
const wallAt=(a,b)=>a<T||a>480-T||b<T*1.5||b>640-T||WL.some(q=>a>q[0]*T&&a<(q[0]+q[2])*T&&b>q[1]*T&&b<(q[1]+q[3])*T);
function sync(){P={x:g[80],y:g[81],a:g[82]};B=g[83]?{go:!!g[84],x:g[85],y:g[86],vx:g[87],vy:g[88]}:null;room=g[91];lives=g[93];wait=g[94];WL=[];E=[];S=[];
  for(let i=100;i<120;i+=4)if(g[i+2])WL.push([g[i]/T,g[i+1]/T,g[i+2]/T,g[i+3]/T]);for(let i=130;i<172;i+=7)if(g[i])E.push({k:g[i]-1,x:g[i+1],y:g[i+2]});for(let i=190;i<310;i+=5)if(g[i])S.push({x:g[i+1],y:g[i+2]})}
boot('bullet',320,sim=>run({music:{bpm:112,root:40,scale:[0,3,5,7,10],chords:[0,0,3,2],bass:'x..x..x...x.x...',lead:'0...3.2.0...4.3.',hat:'o.h.h.h.o.h.h.hh',wave:'square',oct:1},cursor:'crosshair',guide:'Aim line',
 bot(){A.dir.x=A.dir.y=0;if(B&&!B.go){const a=Math.atan2(B.y-P.y,B.x-P.x)+Math.sin(A.t*3)*.8;A.dir.x=Math.cos(a);A.dir.y=Math.sin(a)}else if(!B&&E.length&&wait<=0){const e=E.reduce((p,c)=>dist(c,P)<dist(p,P)?c:p);A.tap={x:e.x,y:e.y}}else if(E.length){const e=E.reduce((p,c)=>dist(c,P)<dist(p,P)?c:p);if(dist(e,P)<120){A.dir.x=(P.x-e.x)/dist(e,P);A.dir.y=(P.y-e.y)/dist(e,P)}}},
 id:'one-bullet',title:'One Bullet',tag:'You get one. Make it bounce.',ink:'#1c2b4a',edge:'#1c2b4a',stick:true,fixed:true,
 keys:'Move with WASD or arrows. Click to shoot, or press Space to shoot the way you face. Walk over the bullet to take it back.',touch:'Drag to move. Tap where you want to shoot. Walk over the bullet to take it back.',
 fmt:s=>s===10?'All 10 rooms':`${s} of 10 rooms`,hud:()=>`Room ${Math.min(10,room+1)}  ♥${Math.max(0,lives)}`,
 init(){A.H=640;g=sim.init();sync()},start(){A.say('Room 1')},
 update(dt){g=sim.step(dt);sync();A.score=g[3];sim.events(g,{
   1:()=>{boom(2600,.18,.6);tone(700,160,.14,.2,'square')},2:(a,b,n)=>{tone(900+n*120,600,.06,.14);burst(a,b,'#fff',4,90)},
   3:(a,b,n)=>{burst(a,b,'#d8352a',20,220);boom(1200,.3,.6);good(n*2);A.shake=.3},4:()=>tone(500,900,.09,.2),
   5:(a,b,n)=>{fanfare();if(n<10)A.say('Room '+(n+1))},6:()=>tone(300,200,.1,.12,'square'),
   7:(a,b)=>{A.shake=.9;boom(600,.5);burst(a,b,'#1c2b4a',26,240);if(!g[4])A.say('Try again')}});
  if(g[4])A.over(g[4]===2?'Clean sweep':'Out of luck')},
 draw(){x.fillStyle='#f4c14a';x.fillRect(0,0,480,640);x.fillStyle='#efb637';for(let i=0;i<12;i++)for(let j=0;j<16;j++)if((i+j)%2)x.fillRect(i*T,j*T,T,T);
  x.fillStyle='#1c2b4a';x.fillRect(0,0,480,T*1.5);x.fillRect(0,600,480,40);x.fillRect(0,0,T,640);x.fillRect(440,0,T,640);
  for(const q of WL){box(q[0]*T,q[1]*T+7,q[2]*T,q[3]*T,3,'#c98d1f');box(q[0]*T,q[1]*T,q[2]*T,q[3]*T,3,'#1c2b4a');box(q[0]*T+4,q[1]*T+4,q[2]*T-8,q[3]*T-8,2,'#2c4270')}
  for(const e of E){circ(e.x+2,e.y+5,14,'#c98d1f');if(e.k){box(e.x-14,e.y-14,28,28,5,'#d8352a');const a=Math.atan2(P.y-e.y,P.x-e.x);x.strokeStyle='#7d1510';x.lineWidth=8;x.beginPath();x.moveTo(e.x,e.y);x.lineTo(e.x+Math.cos(a)*20,e.y+Math.sin(a)*20);x.stroke()}else circ(e.x,e.y,14,'#d8352a');circ(e.x-5,e.y-2,3.5,'#fff');circ(e.x+5,e.y-2,3.5,'#fff');circ(e.x-5+(P.x>e.x?1:-1),e.y-1,1.8,'#1c2b4a');circ(e.x+5+(P.x>e.x?1:-1),e.y-1,1.8,'#1c2b4a')}
  for(const s of S)circ(s.x,s.y,6,'#d8352a','#fff');
  circ(P.x+2,P.y+5,13,'#c98d1f');circ(P.x,P.y,13,'#fff','#1c2b4a',4);x.strokeStyle='#1c2b4a';x.lineWidth=7;x.beginPath();x.moveTo(P.x+Math.cos(P.a)*8,P.y+Math.sin(P.a)*8);x.lineTo(P.x+Math.cos(P.a)*21,P.y+Math.sin(P.a)*21);x.stroke();if(!B)circ(P.x,P.y,5,'#1fa3a3');
  if(!B&&A.opt.guide&&!A.auto){const m=A.ptr.mouse&&!A.keyed?Math.atan2(A.ptr.y-P.y,A.ptr.x-P.x):P.a;let a=P.x,b=P.y,vx=Math.cos(m)*6,vy=Math.sin(m)*6,n=0;for(let i=0;i<120&&n<2;i++){if(wallAt(a+vx,b)){vx*=-1;n++}else a+=vx;if(wallAt(a,b+vy)){vy*=-1;n++}else b+=vy;if(i>4&&i%3===0){x.globalAlpha=(1-i/120)*.7;circ(a,b,2.4,'#1c2b4a')}}x.globalAlpha=1}
  if(B){if(B.go){x.strokeStyle='#ffffffaa';x.lineWidth=5;x.beginPath();x.moveTo(B.x,B.y);x.lineTo(B.x-B.vx*.045,B.y-B.vy*.045);x.stroke()}else circ(B.x,B.y,14+Math.sin(A.t*6)*4,null,'#1fa3a3',3);circ(B.x,B.y,6,'#1fa3a3','#fff')}}}));
