// Drawing, sound and menus for Echo. The rules live in echo.blood, compiled to WebAssembly.
const N=15632,LOOP=600,TOP=62,REC=32,GH=1232,TR=1200,INK='#16161a',COL=['#ff4b8b','#2b59ff','#00a37a','#ff8a00','#8a3ffc'];
let g,spin=0;
boot('echo',N,sim=>run({music:{bpm:108,root:45,scale:[0,3,5,7,10],chords:[0,2,1,3],bass:'x.....x...x.....',lead:'0..2..4.0..2..3.',hat:'o...h...o.h.h...',wave:'triangle',oct:1},pop:'+',
 bot(){let bx=0,by=0,bs=-1e9;const c=g[6];let t=16;for(const i of[18,20])if(Math.hypot(g[i]-g[2],g[i+1]-g[3])<Math.hypot(g[t]-g[2],g[t+1]-g[3]))t=i;
  for(let i=0;i<16;i++){const a=i/16*TAU,cx=Math.cos(a),cy=Math.sin(a);let s=0;for(const h of[8,16,26,38]){const X=clamp(g[2]+cx*h*4,16,464),Y=clamp(g[3]+cy*h*4,78,A.H-16);for(let k=0;k<g[7];k++){const q=GH+k*TR+((c+h)%LOOP)*2,d=Math.hypot(g[q]-X,g[q+1]-Y);if(d<55)s-=(55-d)*4}}
   s-=Math.hypot(g[2]+cx*60-g[t],g[3]+cy*60-g[t+1]);if(s>bs){bs=s;bx=cx;by=cy}}A.dir.x=bx;A.dir.y=by},
 id:'echo',title:'Echo',tag:'Every 10 seconds your past self joins in. Don’t touch it.',ink:INK,edge:'#f1efe9',stick:true,
 keys:'Move with arrows or WASD. Collect dots. Every 10 seconds a ghost repeats your last moves.',touch:'Drag to move. Collect dots. Every 10 seconds a ghost repeats your last moves.',
 fmt:s=>s+(s===1?' dot':' dots'),hud:()=>`${A.score}`,
 init(){g=sim.init();spin=0},
 update(dt){spin+=dt*4;sim.call('step',A.dir.x,A.dir.y);g=sim.G();const e=g[9];g[9]=0;
  if(e&1){good(g[8]%12);burst(g[10],g[11],INK,10,130)}A.score=g[8];
  if(e&2){A.say(g[7]===1?'Here you come':g[7]+' echoes');tone(600,150,.5,.25,'sine');A.shake=.3}
  if(e&4)tone(330,330,.08,.15,'sine');
  if(e&8){burst(g[2],g[3],INK,30,260);A.over('Met yourself')}},
 draw(){const H=A.H,c=g[6];x.fillStyle='#fffdf7';x.fillRect(0,0,480,H);x.fillStyle='#e6e2d6';for(let i=24;i<480;i+=36)for(let j=TOP+20;j<H;j+=36)x.fillRect(i,j,2,2);
  x.fillStyle=INK;x.fillRect(0,TOP-6,480*(c/LOOP),6);
  for(let k=0;k<g[7];k++){const o=GH+k*TR,C=COL[k%5],q=o+Math.min(c,LOOP-1)*2,safe=c<=60;x.strokeStyle=C;x.lineCap='round';
   for(let i=1;i<14;i++){const j=c-i*3;if(j<0)break;x.globalAlpha=.32*(1-i/14);circ(g[o+j*2],g[o+j*2+1],12*(1-i/18),C)}
   x.globalAlpha=.3;x.lineWidth=2;x.setLineDash([2,6]);x.beginPath();for(let i=c;i<Math.min(LOOP,c+45);i+=3)x.lineTo(g[o+i*2],g[o+i*2+1]);x.stroke();x.setLineDash([]);
   x.globalAlpha=safe?.35:1;circ(g[q],g[q+1],12,safe?null:C,C,3);if(!safe){circ(g[q]-4,g[q+1]-2,2.2,'#fff');circ(g[q]+4,g[q+1]-2,2.2,'#fff')}x.globalAlpha=1}
  for(let i=0;i<3;i++){const b=spin+i*2,s=7+Math.sin(b)*1.5;x.save();x.translate(g[16+i*2],g[17+i*2]);x.rotate(b*.25);x.fillStyle='#ffc400';x.fillRect(-s,-s,s*2,s*2);x.strokeStyle=INK;x.lineWidth=2.5;x.strokeRect(-s,-s,s*2,s*2);x.restore()}
  circ(g[2],g[3],13,INK);circ(g[2]-4+g[4]*.01,g[3]-2+g[5]*.01,2.6,'#fff');circ(g[2]+4+g[4]*.01,g[3]-2+g[5]*.01,2.6,'#fff')}}));
