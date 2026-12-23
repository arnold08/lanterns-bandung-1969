// Plays scene 11 in both languages, on every storyline and both branches, with each answer to Ci Hwa:
// the Koko talk is one screen with one choice after it, the choice about her comes once, and the letter carries the right line about her.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;
const combos=[];for(const lang of ['en','id'])for(const st of 'ABCDE')for(const br of ['hall','home'])for(const an of ['wife','business','scholar'])combos.push([lang,st,br,an]);
const pg=await b.newPage({viewport:{width:390,height:844}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href);
for(const [lang,st,br,an] of combos){
await pg.evaluate(([lang,st])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:10,p:0,notes:[],nbIntro:1,met:[],seen:['alin','koko','cici','hwa','bun','papa','mama','yenny','fransiska','imas'],picks:{},pid:{bp3:st},scaleDone:1,foldDone:1,angDone:1})),[lang,st]);await pg.reload();
const kk={wife:'plane',business:'car',scholar:'country'}[an];let kokos=0,talks=0,choices=0,fail=[],info='',trail=[],shot=st==='A'&&br==='hall'&&an==='wife'?1:0;
for(let i=0;i<50;i++){
 const r=await pg.evaluate(()=>{const c=document.querySelector('.card'),y=document.querySelector('.body');return {t:(y||{}).innerText||'',m:(document.querySelector('.meta')||{}).innerText||'',src:[...document.querySelectorAll('img.bg')].pop().getAttribute('src'),h:Math.round(c.getBoundingClientRect().height),scroll:!!y&&y.scrollHeight>y.clientHeight+1}});
 if(/(SCENE|ADEGAN) 12/i.test(r.m))break;trail.push(r.src.replace(/img\/|\.jpg/g,''));
 if(r.scroll)fail.push('scrolls: '+r.t.slice(0,40));
 if(/ITB/.test(r.t)&&/roket|rocket/.test(r.t)){talks++;info=`card ${r.h}px`;if(!/scene11-dinner/.test(r.src))fail.push('talk picture '+r.src)}
 if(shot&&/scene4|scene11-dinner/.test(r.src)){await pg.waitForTimeout(1100);await pg.screenshot({path:`/tmp/din-${lang}-${shot++}.png`})}
 let o=await pg.$(`button.opt[data-o="${an}"]`);if(o){choices++;await o.click();continue}
 o=await pg.$(`button.opt[data-o="${kk}"]`);if(o){kokos++;await o.click();if(!/Germany|Jerman/.test(await pg.innerText('.card')))fail.push('Koko reply');continue}
 o=await pg.$(`button.opt[data-o="${br}"]`);if(o){await o.click();continue}
 await pg.click('#next')}
if(talks!==1)fail.push('talks '+talks);if(kokos!==1)fail.push('Koko choices '+kokos);if(choices!==1)fail.push('choices '+choices);
const L=await pg.evaluate(([an,lang])=>{const o=JSON.parse(localStorage.getItem('lanterns-proto-v2'));o.view='end';localStorage.setItem('lanterns-proto-v2',JSON.stringify(o));return window.EPILOGUE[lang].choices.hwa},[an,lang]);
await pg.reload();const letter=st==='E'?null:await pg.$eval('.letter',e=>e.innerText); // E's letter comes in Act Three (tact3.js)
if(letter!==null)for(const k of ['wife','business','scholar'])if(letter.includes(L[k])!==(k===an))fail.push('letter '+k);
if(errs.length)fail.push(errs.splice(0).join(';'));if(fail.length)bad++;
if(fail.length||an==='wife')console.log(fail.length?'FAIL':'ok  ',lang,st,br,an,info,trail.join(' '),fail.join(' | '))}
console.log(combos.length-bad,'of',combos.length,'pass');await b.close();process.exit(bad?1:0)})();
