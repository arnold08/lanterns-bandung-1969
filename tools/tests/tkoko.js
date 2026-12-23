// Plays scene 11 in both languages, on every storyline and both branches, and checks that it ends on the roof talk, on one screen.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;
for(const lang of ['en','id'])for(const st of 'ABCDE')for(const br of ['hall','home']){const pg=await b.newPage({viewport:{width:390,height:844}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href);
await pg.evaluate(([lang,st])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:10,p:0,notes:[],met:[],seen:['alin','koko','cici','bun','papa','mama','yenny','fransiska','imas'],picks:{},pid:{bp3:st},scaleDone:1})),[lang,st]);await pg.reload();
let talks=0,last='',info='';
for(let i=0;i<40;i++){const o=await pg.$(`button.opt[data-o="${br}"]`);if(o){await o.click();continue}
 const r=await pg.evaluate(()=>{const c=document.querySelector('.card'),t=(document.querySelector('.body')||{}).innerText||'',m=(document.querySelector('.meta')||{}).innerText||'';return {t,m,src:[...document.querySelectorAll('img.bg')].pop().getAttribute('src'),h:c?Math.round(c.getBoundingClientRect().height):0,scroll:(b=>!!b&&b.scrollHeight>b.clientHeight+1)(document.querySelector('.body'))}});
 if(/12/.test(r.m.split('\n')[0].slice(0,12)))break;
 last=r;if(/ITB/.test(r.t)){talks++;info=`${r.src} card ${r.h}px of 844 scroll ${r.scroll}`;if(st==='A'&&br==='hall'||st==='E'&&br==='home'){await pg.waitForTimeout(1200);await pg.screenshot({path:`/tmp/koko-${lang}-${st}-${br}.png`})}}
 await pg.click('#next');await pg.waitForTimeout(40)}
const ok=talks===1&&/ITB/.test(last.t)&&/roof/.test(last.src)&&!last.scroll&&!errs.length;if(!ok)bad++;
console.log(ok?'ok  ':'FAIL',lang,st,br,info,errs.join(';'));await pg.close()}
await b.close();process.exit(bad?1:0)})();
