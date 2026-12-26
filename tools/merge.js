const fs=require('fs'),vm=require('vm');
const f=process.argv[2];const src=fs.readFileSync(f,'utf8');const w={};vm.runInNewContext(src,{window:w});
const N=JSON.parse(fs.readFileSync('act2proto.json','utf8'));
for(const L of ['en','id']){const sc=w.STORY[L].scenes;
 console.log(L,'old s9 page0',sc[8].pages[0].kind,'alt0',sc[8].alt.E[0].kind);
 N.scenes[L].forEach((ns,i)=>{const o=sc[5+i];const cov=o.pages[0].kind==='cover'?o.pages[0]:null;
  if(cov){ns.pages.unshift(cov); if(ns.alt) for(const k in ns.alt) ns.alt[k].unshift(cov);}
  for(const k of Object.keys(o)) if(!(k in ns)) ns[k]=o[k];
  sc[5+i]=ns;});
 w.BRANCHES[L].bp4=N.branches[L].bp4;}
w.EPILOGUE=N.epilogue;
// Act Three's scenes carry "only" (all five storylines now), with the versions of B to E as "alt", and follow scene 12.
if(fs.existsSync('act3proto.json')){const T3=JSON.parse(fs.readFileSync('act3proto.json','utf8'));for(const L of ['en','id'])w.STORY[L].scenes=w.STORY[L].scenes.slice(0,12).concat(T3[L]);for(const L in T3.swaps)Object.assign(w.BRANCHES[L],T3.swaps[L])}
require('./keybeats.js')(w.STORY); // the key-beat pictures
let out=src.slice(0,src.indexOf('window.STORY'));
out=out.replace('(B, D and E are written so far)','(all five are written)');
const body=src.slice(src.indexOf('window.STORY'));
// rebuild each window.X in original order
const names=[...body.matchAll(/^window\.(\w+) = /gm)].map(m=>m[1]);
out+=names.map(n=>(n==='BRANCHES'?'// Off-path picks: pages that replace the rest of their scene, and lines they change later ("swap": pairs of old and new paragraph). A branch\'s "alt" is its version for a storyline.\n':'')+`window.${n} = ${JSON.stringify(w[n],null,1)};`).join('\n')+'\n';
fs.writeFileSync(f,out);console.log(names);
