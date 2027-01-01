// Compiles every game's Blood rules to WebAssembly and embeds them in its page.
import fs from 'fs';import {execFileSync as run} from 'child_process';
const R=f=>fs.readFileSync(f,'utf8'),GAMES={'echo':'echo','one-bullet':'bullet','clot':'clot','orbit-thief':'orbit','stack-kitchen':'kitchen','last-light':'light','tilt-heist':'heist'};
for(const [id,ns] of Object.entries(GAMES)){const w=`web/${ns}.wasm`;
  if(!process.argv.includes('--pages'))run('blood',['build',ns+'.root','--target','wasm32-unknown-unknown','--emit','cdylib','--opt','z','-o',w],{stdio:['ignore','ignore','inherit'],env:{...process.env,BLOOD_CPU:'-mno-simd128'}});
  const p=R(`pages/${id}.html`),a=p.indexOf('<script>\n{'),z=p.lastIndexOf('</script>'),b=fs.readFileSync(w);
  fs.writeFileSync(`web/${id}.html`,p.slice(0,a)+`<script>\n{\n// Game rules: ${ns}.blood, compiled by Blood 0.0.26 to WebAssembly (${b.length} bytes)\nconst WASM='${b.toString('base64')}';\n`+R('js/lib.js')+R('js/bridge.js')+R(`js/${id}.js`)+'window.A=A;\n}\n'+p.slice(z));
  console.log(id,b.length,'bytes of WebAssembly')}
