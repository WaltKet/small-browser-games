// Runs a game's compiled Blood module. Blood owns every rule; JavaScript draws, plays sound and reads input.
const boot=(name,N,go)=>WebAssembly.instantiate(Uint8Array.from(atob(WASM),c=>c.charCodeAt(0)),{}).then(({instance:{exports:e}})=>{
  e.__wasm_call_ctors?.();const p=e.blood_alloc(N*4,16)>>>0;if(!p)throw Error('no memory');let v;
  const G=()=>v&&v.buffer===e.memory.buffer?v:(v=new Float32Array(e.memory.buffer,p,N)),seed=()=>Math.floor(Math.random()*2**32)|0;
  A.engine='Blood';
  go({G,call:(f,...a)=>e[name+'_'+f](p,N,...a),init(){this.call('init',A.H,seed());return G()},
    step(dt){const t=A.tap,q=t&&!t.key?t:A.ptr,k=(t?1:0)|(A.press?2:0)|(t?.key?4:0)|(A.ptr.on?8:0)|(A.keyed||A.auto?16:0)|(A.ptr.mouse&&!A.keyed&&!A.auto?32:0);
      this.call('step',A.dir.x,A.dir.y,k,q.x||0,q.y||0,dt);return G()},
    events(g,on){for(let i=0;i<g[5];i++){const j=6+i*4;on[g[j]]?.(g[j+1],g[j+2],g[j+3])}}});
}).catch(err=>{console.error(err);$('title').textContent='Could not start';$('menu').innerHTML='<p>This game needs a newer browser. Try updating it.</p>'});
