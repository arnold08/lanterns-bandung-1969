// Plays the whole game from scene 1 in both languages, on every route to school, storyline and moon-landing branch:
// no page errors, no card that scrolls, and every keepsake can be found on every path (twelve).
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0,n=0;
const pg=await b.newPage({viewport:{width:390,height:844}}),errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href);
const O2=['o0','o1','o2'],HW=['wife','business','scholar'];
for(const lang of (process.env.LANGS||'en,id').split(','))for(const [i,way] of ['bemo','becak','walk'].entries())for(const st of process.env.STS||'ABCDE')for(const br of ['hall','home']){
 await pg.evaluate(lang=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:0,p:0,echo:null,notes:[],met:[],seen:['alin'],picks:{},grams:500,tries:1,scaleDone:1,foldDone:1,angDone:1,devDone:1,sumDone:1,seqDone:1,hanDone:1,scaleStep:1,wts:[],big:false})),lang);await pg.reload();
 const picks=[way,O2[i],st,br,['plane','car','country'][i],HW[i],[{A:'sketchbook',B:'portrait',C:'recipes',D:'sol',E:'tin'}[st],'diary','hug'][i],['write','canals','run'][i]],fail=[];let pages=0;
 for(;pages<400;pages++){
  const r=await pg.evaluate(picks=>{const c=document.querySelector('.card');if(!c)return 'end';const y=document.querySelector('.body:not(#reply)'),sc=!!y&&y.scrollHeight>y.clientHeight+1?y.innerText.slice(0,50):'';
   document.querySelectorAll('button.note:not(.got)').forEach(x=>x.click());
   for(const k of picks){const o=document.querySelector(`[data-o="${k}"]`);if(o){o.click();return sc}}
   const nx=document.querySelector('#next');if(!nx)return 'stuck';nx.click();return sc},picks);
  if(r==='end')break;if(r){fail.push(r);if(r==='stuck')break}}
 const s=await pg.evaluate(()=>JSON.parse(localStorage.getItem('lanterns-proto-v2')));
 if(s.view!=='end')fail.push('never ended');if(s.notes.length!==12)fail.push('keepsakes '+s.notes.length);if(errs.length)fail.push(errs.splice(0).join(';'));
 n++;if(fail.length){bad++;console.log('FAIL',lang,...picks,pages,fail.join(' | '))}}
console.log(n-bad,'of',n,'pass');await b.close();process.exit(bad?1:0)})();
