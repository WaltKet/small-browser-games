// Shared base: loop, touch and keyboard input, sound, particles, score and menus.
const TAU=Math.PI*2,rand=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),lerp=(a,b,t)=>a+(b-a)*t;
const $=i=>document.getElementById(i),cv=$('c'),x=cv.getContext('2d');
const A={W:480,H:640,dir:{x:0,y:0},tap:null,press:false,ptr:{x:240,y:320,on:false},score:0,t:0,bits:[],shake:0};
const circ=(a,b,r,f,s,w=2)=>{x.beginPath();x.arc(a,b,Math.max(0,r),0,TAU);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=w;x.stroke()}};
const box=(a,b,w,h,r,f,s,lw=2)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}};
const poly=(p,f,s,w=2)=>{x.beginPath();p.forEach(q=>x.lineTo(q[0],q[1]));x.closePath();if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=w;x.stroke()}};
const text=(s,a,b,z,f,al='center')=>{x.font=`700 ${z}px ${FONT}`;x.textAlign=al;x.textBaseline='middle';x.fillStyle=f;x.fillText(s,a,b)};
const burst=(a,b,c,n=14,v=160)=>{if(A.onBurst)A.onBurst(a,b);for(let i=0;i<n;i++){const q=rand(TAU),s=rand(.2,1)*v;A.bits.push({x:a,y:b,vx:Math.cos(q)*s,vy:Math.sin(q)*s,l:1,c,r:rand(2,5)})}if(A.bits.length>300)A.bits.splice(0,A.bits.length-300)};

let ac,out,mout,noise,FONT='sans-serif';
const O_={sfx:.7,mus:.5,shake:true,speed:1,guide:true};try{Object.assign(O_,JSON.parse(localStorage.getItem('sevengames.options')||'{}'))}catch{}
const saveO=()=>{try{localStorage.setItem('sevengames.options',JSON.stringify(O_))}catch{}};
A.opt=O_;
const levels=low=>{if(!ac)return;out.gain.setTargetAtTime(O_.sfx*.6,ac.currentTime,.03);mout.gain.setTargetAtTime(O_.mus*(low?.22:.5),ac.currentTime,.15)};
function audio(){if(ac){if(ac.state!=='running')ac.resume();return}try{ac=new(window.AudioContext||webkitAudioContext)}catch{return}
  out=ac.createGain();mout=ac.createGain();out.connect(ac.destination);mout.connect(ac.destination);out.gain.value=O_.sfx*.6;mout.gain.value=O_.mus*.22;
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
const env=(v,t,c,to=out)=>{const g=ac.createGain();g.gain.setValueAtTime(v,c);g.gain.exponentialRampToValueAtTime(.001,c+t);g.connect(to);return g};
function tone(a,b,t=.12,v=.2,type='triangle',w=0){if(!ac||A.silent)return;const c=ac.currentTime+w,o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(a,c);o.frequency.exponentialRampToValueAtTime(b,c+t);o.connect(env(v,t,c));o.start(c);o.stop(c+t)}
function boom(f=900,t=.4,v=.7){if(!ac||A.silent)return;const c=ac.currentTime,n=ac.createBufferSource(),q=ac.createBiquadFilter();n.buffer=noise;q.type='lowpass';q.frequency.setValueAtTime(f,c);q.frequency.exponentialRampToValueAtTime(50,c+t);n.connect(q).connect(env(v,t,c));n.start(c,Math.random()*.4,t)}
const good=(n=0)=>{const f=440*2**(Math.min(n,12)/12);tone(f,f*1.5,.12,.22)},fanfare=()=>[523,659,784].forEach((f,i)=>tone(f,f,.16,.2,'triangle',i*.09));

// Music: a 16-step loop over four chords, scheduled slightly ahead of time.
let mAt=0,mStep=0;
function music(M){if(!ac||ac.state!=='running'||!O_.mus)return;const now=ac.currentTime,len=15/M.bpm;if(mAt<now-.3)mAt=now+.05;
  const f=(d,o)=>440*2**((M.root+M.scale[((d%M.scale.length)+M.scale.length)%M.scale.length]+12*(Math.floor(d/M.scale.length)+o)-69)/12);
  const note=(hz,t,v,w,at)=>{const o=ac.createOscillator();o.type=w;o.frequency.value=hz;o.connect(env(v,t,at,mout));o.start(at);o.stop(at+t)};
  while(mAt<now+.15){const s=mStep%16,ch=M.chords[Math.floor(mStep/16)%M.chords.length],bar=Math.floor(mStep/16)%8;
    if(M.bass[s]!=='.')note(f(ch,0),len*2.6,.42,'triangle',mAt);
    const k=M.lead[s];if(k!=='.'&&(bar>1||s%4===0))note(f(ch+ +k,M.oct||2),len*2.2,.13,M.wave,mAt);
    if(M.hat[s]!=='.'){const n=ac.createBufferSource(),q=ac.createBiquadFilter();n.buffer=noise;q.type=M.hat[s]==='o'?'lowpass':'highpass';q.frequency.value=M.hat[s]==='o'?170:7000;n.connect(q).connect(env(M.hat[s]==='o'?.9:.09,M.hat[s]==='o'?.13:.04,mAt,mout));n.start(mAt,Math.random()*.5,.15)}
    mAt+=len;mStep++}}

function run(G){
  FONT=getComputedStyle($('title')).fontFamily;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,touchy=matchMedia('(pointer:coarse)').matches,DT=1/60;
  // mode: 0 menu (the game plays itself), 1 playing, 2 over
  let mode=0,paused=false,S=1,ox=0,oy=0,D=1,acc=0,last=0,best=0,shown,sayT=0,stick=null,hold=0,dead=false,lateCard=0,screen='',back='menu',pops=[],hit={x:240,y:300},padWas=[],fade=1;const keys=new Set;
  const key=()=>G.id+'.best'+(O_.speed===1?'':'@'+O_.speed),getBest=()=>{best=0;try{best=+localStorage.getItem(key())||0}catch{}};getBest();
  const mini=document.createElement('canvas');mini.width=6;mini.height=5;const mx=mini.getContext('2d');mx.imageSmoothingQuality='high';mx.globalAlpha=.12;
  const size=()=>{const w=innerWidth,h=innerHeight;D=Math.min(devicePixelRatio||1,2);cv.width=w*D;cv.height=h*D;if(mode!==1&&!G.fixed)A.H=clamp(480*h/w,640,840);S=Math.min(w/A.W,h/A.H);ox=(w-A.W*S)/2;oy=(h-A.H*S)/2;document.body.style.setProperty('--stage',A.W*S+'px')};
  const reset=()=>{A.score=0;A.t=0;A.bits=[];pops=[];A.shake=0;A.tap=null;A.press=false;A.dir.x=A.dir.y=0;A.ptr.on=false;dead=false;G.init()};
  A.onBurst=(a,b)=>{hit={x:a,y:b}};
  A.over=m=>{if(mode===0){dead=true;return}if(mode!==1)return;mode=2;A.msg=m;boom(700,.8,1);tone(300,50,.7,.25,'sawtooth');A.shake=1;A.newBest=A.score>best;if(A.newBest){best=A.score;try{localStorage.setItem(key(),best)}catch{}}lateCard=.8};
  A.say=s=>{if(mode===0)return;$('say').textContent=s;$('say').className='on';sayT=1.3};
  const btn=(a,t,c='')=>`<button data-a="${a}" class="${c}">${t}</button>`,list=s=>'<ul>'+s.split(/(?<=\.) /).map(q=>`<li>${q}</li>`).join('')+'</ul>';
  const seg=(k,items)=>`<span class="seg">${items.map(([v,t])=>`<button data-o="${k}" data-v="${v}" aria-pressed="${O_[k]===v}">${t}</button>`).join('')}</span>`;
  const onoff=[[true,'On'],[false,'Off']];
  const SCREENS={
    menu:()=>[G.title,`<p class="tag">${G.tag}</p>${btn('play','Play','main')}${btn('how','How to play')}${btn('opts','Options')}${best?`<p class="best">Best: ${G.fmt(best)}</p>`:''}`],
    how:()=>['How to play',list(touchy?G.touch:G.keys)+(touchy?'':'<p class="small">P or Esc pauses, M mutes, R restarts. A controller works too: stick to move, A to act, Start to pause.</p>')+btn('back','Back','main')],
    opts:()=>['Options',`<div class="rows"><label>Music<input type="range" data-r="mus" min="0" max="1" step=".1" value="${O_.mus}"></label><label>Sound effects<input type="range" data-r="sfx" min="0" max="1" step=".1" value="${O_.sfx}"></label>
      <div>Speed${seg('speed',[[.8,'Relaxed'],[1,'Normal'],[1.2,'Fast']])}</div><div>Screen shake${seg('shake',onoff)}</div>${G.guide?`<div>${G.guide}${seg('guide',onoff)}</div>`:''}
      ${document.fullscreenEnabled?`<div>Full screen${btn('full',document.fullscreenElement?'Leave':'Enter','mini')}</div>`:''}<div>Best score${btn('wipe',best?'Reset':'None yet','mini')}</div></div>${btn('back','Back','main')}`],
    pause:()=>['Paused',btn('resume','Resume','main')+btn('play','Restart')+btn('opts','Options')+btn('how','How to play')+btn('quit','Main menu')],
    over:()=>[A.msg,`<p class="final">${G.fmt(A.score)}</p><p class="best">${A.newBest?'New best!':'Best: '+G.fmt(best)}</p>${btn('play','Play again','main')}${btn('quit','Main menu')}`]};
  function show(n,sel){screen=n;const c=$('card');c.hidden=!n;$('pause').style.visibility=mode===1&&!n?'visible':'hidden';$('hud').style.visibility=mode===0?'hidden':'visible';cv.style.cursor=n?'default':G.cursor||'none';levels(!!n);if(!n)return;
    const[t,h]=SCREENS[n]();$('title').textContent=t;$('menu').innerHTML=h;c.className=n;c.scrollTop=0;if(!touchy)($('menu').querySelector(sel||'.main')||{focus(){}}).focus({preventScroll:true})}
  const pause=()=>{if(mode!==1||paused)return;paused=true;keys.clear();stick=null;hold=0;show('pause')};
  const resume=()=>{paused=false;hold=1.5;show('')};
  function play(){mode=0;paused=false;lateCard=0;size();reset();mode=1;getBest();keys.clear();stick=null;hold=1.5;fade=1;$('say').className='';show('');if(G.start)G.start()}
  function quit(){mode=0;paused=false;keys.clear();hold=0;fade=1;size();reset();if(G.start)G.start();$('say').className='';show('menu')}
  function act(a){({play,quit,resume,opts:()=>{back=screen;show('opts')},how:()=>{back=screen;show('how')},back:()=>show(back,back==='menu'||back==='pause'?`[data-a=${screen}]`:0),
    full:()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}).then(()=>setTimeout(()=>screen==='opts'&&show('opts','[data-a=full]'),150))},
    wipe:()=>{const b=$('menu').querySelector('[data-a=wipe]');if(!best)return;if(b.dataset.sure){best=0;try{localStorage.removeItem(key())}catch{}show('opts','[data-a=wipe]')}else{b.dataset.sure=1;b.textContent='Really reset?'}}})[a]()}
  $('menu').onclick=e=>{const b=e.target.closest('button');if(!b)return;audio();tone(420,640,.07,.16);
    if(b.dataset.a)act(b.dataset.a);else{const k=b.dataset.o,v=b.dataset.v;O_[k]=v==='true'?true:v==='false'?false:+v;saveO();getBest();show('opts',`[data-o=${k}][data-v="${v}"]`)}};
  $('menu').oninput=e=>{const k=e.target.dataset.r;if(!k)return;audio();O_[k]=+e.target.value;saveO();levels(true);if(k==='sfx')good(3)};
  document.addEventListener('fullscreenchange',size);
  const nav=d=>{const f=[...$('menu').querySelectorAll('button,input')],i=f.indexOf(document.activeElement);if(f.length){f[(i+d+f.length)%f.length].focus();tone(300,320,.04,.08)}};
  const pos=e=>({x:(e.clientX-ox)/S,y:(e.clientY-oy)/S});
  addEventListener('resize',size);
  const esc=()=>{if(screen==='opts'||screen==='how')act('back');else if(screen==='pause')resume();else if(mode===1)pause()};
  addEventListener('keydown',e=>{const c=e.code;audio();
    if(screen){if(c==='ArrowDown'||c==='ArrowUp'){e.preventDefault();nav(c==='ArrowDown'?1:-1)}else if((c==='ArrowLeft'||c==='ArrowRight')&&document.activeElement?.dataset.o){e.preventDefault();nav(c==='ArrowRight'?1:-1)}
      else if(/Enter|Space/.test(c)&&document.activeElement?.tagName!=='BUTTON'&&!e.repeat){e.preventDefault();$('menu').querySelector('.main')?.click()}}
    else if(/Arrow|Space/.test(c))e.preventDefault();
    if(e.repeat)return;if(c==='Escape'||c==='KeyP')return esc();if(c==='KeyM'){O_.muted=O_.muted?0:[O_.mus||.5,O_.sfx||.7];if(O_.muted)O_.mus=O_.sfx=0;else{O_.mus=.5;O_.sfx=.7}saveO();levels(!!screen);if(screen==='opts')show('opts');return}
    if(c==='KeyR'&&mode===1&&!screen)return play();if(screen||mode!==1)return;keys.add(c);if(c==='Space'&&hold<=0){A.press=true;A.tap={key:true}}});
  addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>{keys.clear();stick=null;pause()});addEventListener('contextmenu',e=>e.preventDefault());
  cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(mode!==1||paused)return;try{cv.setPointerCapture(e.pointerId)}catch{}
    const p=pos(e);Object.assign(A.ptr,p,{on:true});if(hold<=0)A.press=true;if(e.pointerType==='mouse'||stick){if(hold<=0)A.tap=p}else stick={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0,drag:false,at:performance.now()}});
  addEventListener('pointermove',e=>{if(!stick||stick.id===e.pointerId){Object.assign(A.ptr,pos(e));if(e.pointerType==='mouse')A.ptr.on=A.ptr.mouse=true}
    if(stick?.id===e.pointerId){stick.dx=e.clientX-stick.x;stick.dy=e.clientY-stick.y;const d=Math.hypot(stick.dx,stick.dy);if(d>10)stick.drag=true;if(d>55){const k=1-55/d;stick.x+=stick.dx*k;stick.y+=stick.dy*k;stick.dx*=55/d;stick.dy*=55/d}}});
  for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(stick?.id===e.pointerId){if(!stick.drag&&n==='pointerup'&&performance.now()-stick.at<350)A.tap=pos(e);stick=null}if(e.pointerType!=='mouse')A.ptr.on=false});
  $('pause').onclick=e=>{e.target.blur();audio();pause()};
  let pad={x:0,y:0};
  function gamepad(){pad.x=pad.y=0;let p;try{p=[...navigator.getGamepads()].find(q=>q)}catch{}if(!p)return;const b=p.buttons.map(q=>q.pressed),j=i=>b[i]&&!padWas[i];
    let a=p.axes[0]||0,c=p.axes[1]||0;if(Math.hypot(a,c)<.25)a=c=0;a+=(b[15]?1:0)-(b[14]?1:0);c+=(b[13]?1:0)-(b[12]?1:0);
    const up=c<-.5,dn=c>.5;b[90]=up;b[91]=dn;
    if(screen){if(up&&!padWas[90])nav(-1);if(dn&&!padWas[91])nav(1);if(j(0))document.activeElement?.click();if(j(1))esc()}
    else{pad.x=clamp(a,-1,1);pad.y=clamp(c,-1,1);if(j(0)&&hold<=0){A.press=true;A.tap={key:true}}if(j(9))pause()}
    padWas=b}
  function step(){A.t+=DT;const h=(...k)=>k.some(q=>keys.has(q))?1:0;let a=h('ArrowRight','KeyD')-h('ArrowLeft','KeyA')+pad.x,b=h('ArrowDown','KeyS')-h('ArrowUp','KeyW')+pad.y;
    A.keyed=!!(a||b);if(A.keyed){A.ptr.on=false;const d=Math.max(1,Math.hypot(a,b));a/=d;b/=d}else if(stick?.drag){a=stick.dx/45;b=stick.dy/45;const d=Math.hypot(a,b);if(d>1){a/=d;b/=d}if(d<.2)a=b=0}
    const bot=A.bot||(mode===0?G.bot:null);A.auto=!!bot;const was=A.score,quiet=A.silent;if(mode===0)A.silent=true;
    if(bot)bot();else{A.dir.x=a;A.dir.y=b}G.update(DT);A.tap=null;A.press=false;
    if(G.pop&&A.score>was)pops.push({x:hit.x,y:hit.y,s:G.pop+(A.score-was),l:1});if(mode===0){A.silent=quiet;A.shake=0;if(dead){reset();if(G.start)G.start();fade=1}}}
  function parts(){A.shake=Math.max(0,A.shake-DT*2.5);for(const p of A.bits){p.l-=DT*1.8;p.x+=p.vx*DT;p.y+=p.vy*DT;p.vx*=.97;p.vy*=.97}A.bits=A.bits.filter(p=>p.l>0);for(const p of pops){p.l-=DT*1.4;p.y-=46*DT}pops=pops.filter(p=>p.l>0);if(sayT>0&&(sayT-=DT)<=0)$('say').className=''}
  function draw(){const w=innerWidth,hh=innerHeight,k=calm||!O_.shake?0:A.shake*10;
    x.setTransform(D*S,0,0,D*S,D*(ox+rand(-k,k)),D*(oy+rand(-k,k)));x.save();x.beginPath();x.rect(0,0,A.W,A.H);x.clip();G.draw(mode!==2||true);
    for(const p of A.bits){x.globalAlpha=p.l;circ(p.x,p.y,p.r*p.l,p.c)}x.globalAlpha=1;
    for(const p of pops){x.globalAlpha=Math.min(1,p.l*2);x.lineJoin='round';x.font=`700 22px ${FONT}`;x.textAlign='center';x.strokeStyle=G.edge;x.lineWidth=5;x.strokeText(p.s,p.x,p.y-20);x.fillStyle=G.ink;x.fillText(p.s,p.x,p.y-20)}x.globalAlpha=1;
    x.restore();
    // Side panels: a tiny copy of the stage, stretched, so wide screens glow with the scene.
    x.setTransform(1,0,0,1,0,0);if(ox>1||oy>1){mx.drawImage(cv,ox*D,oy*D,A.W*S*D,A.H*S*D,0,0,6,5);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.save();x.beginPath();x.rect(0,0,cv.width,cv.height);x.rect(ox*D,oy*D,A.W*S*D,A.H*S*D);x.clip('evenodd');x.drawImage(mini,-cv.width*.1,-cv.height*.1,cv.width*1.2,cv.height*1.2);x.globalAlpha=.5;x.fillStyle=G.edge;x.fillRect(0,0,cv.width,cv.height);x.restore()}
    if(fade>0){x.globalAlpha=Math.min(1,fade);x.fillStyle=G.edge;x.fillRect(0,0,cv.width,cv.height);x.globalAlpha=1}
    if(stick&&mode===1&&G.stick){x.setTransform(D,0,0,D,0,0);x.globalAlpha=.35;circ(stick.x,stick.y,55,null,G.ink);circ(stick.x+stick.dx,stick.y+stick.dy,18,G.ink);x.globalAlpha=1}
    const h=G.hud();if(h!==shown)$('hud').textContent=shown=h}
  function frame(ms){const t=ms/1000,d=Math.min(.1,t-last||0);last=t;gamepad();music(G.music);fade=Math.max(0,fade-d*3.5);
    if(hold>0&&!paused){const n=Math.ceil(hold/.5);hold-=d;const m=Math.ceil(hold/.5);if(n!==m||$('say').textContent!==String(n)&&m===3){if(m>0){$('say').textContent=m;$('say').className='on';sayT=9;tone(330,330,.07,.16)}else{$('say').textContent='Go!';sayT=.4;tone(660,660,.16,.2)}}}
    else if(!paused){acc+=d*O_.speed;while(acc>=DT){acc-=DT;if(mode===1||(mode===0&&!calm))step();parts()}}
    if(lateCard>0&&(lateCard-=d)<=0&&mode===2)show('over');
    draw();requestAnimationFrame(frame)}
  A.test={demo:()=>G.bot(),step(n){for(let i=0;i<n&&mode===1;i++){step();parts()}return mode},play,mode:()=>mode,noHold(){hold=0}};
  size();quit();requestAnimationFrame(frame);
}
