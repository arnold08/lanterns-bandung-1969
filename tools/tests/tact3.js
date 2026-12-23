// Plays Act Three on storyline E in both languages with every gift and every last word: the pages match the choices,
// no text card scrolls (the letter may), the letter has all its lines, and the other storylines still stop after Act Two.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0,n=0;
const pg=await b.newPage({viewport:{width:390,height:844}}),errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href);
const load=(lang,st)=>pg.evaluate(([lang,st])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:11,p:0,notes:[],nbIntro:1,met:[],seen:['alin'],picks:{},pid:{bp1:'walk',bp2:'o0',bp3:st,bp4:'hall',hwa:'wife'},scaleDone:1,foldDone:1,angDone:1})),[lang,st]).then(()=>pg.reload());
const HAS={en:{tin:[/thirty suns/,/not one cold/,/only a few suns/],diary:[/There’s only one/,/no longer shut/],hug:[/nothing in her hands/,/hugging her/],write:[/said into her shoulder. “I’ll write/],canals:[/hiccupped/],run:[/So she ran/]},
 id:{tin:[/tiga puluh matahari/,/tidak pilek sekali pun/,/tinggal beberapa/],diary:[/Cuma ada satu/,/tidak bisa ditutup/],hug:[/tanganku kosong/,/dipeluk seseorang/],write:[/kataku di bahunya. “Nanti/],canals:[/cegukan/],run:[/Jadi aku berlari/]}};
for(const lang of ['en','id']){
 for(const g of ['tin','diary','hug'])for(const w of ['write','canals','run']){await load(lang,'E');const fail=[];let txt='',letter='',i=0,shot=g==='tin'&&w==='write';const srcs=new Set();
  for(;i<150;i++){const r=await pg.evaluate(ch=>{const c=document.querySelector('.card');if(!c)return {end:1};const y=document.querySelector('.body'),t=y?y.innerText:'',rep=!!y&&y.id==='reply',sc=!!y&&!rep&&y.scrollHeight>y.clientHeight+1;return {t,rep,sc,m:document.querySelector('.meta').innerText,src:[...document.querySelectorAll('img.bg')].pop().getAttribute('src'),ch:ch.find(k=>document.querySelector(`[data-o="${k}"]`))}},[g,w]);
   if(r.end)break;if(r.sc)fail.push('scrolls '+r.t.slice(0,40));if(r.rep)letter=r.t;else txt+=r.t+'\n';srcs.add(r.src);
   if(shot&&process.env.SHOTS&&(/13|14|15|16|17|1972/.test(r.m)))await pg.screenshot({path:`${process.env.SHOTS}/${lang}-${String(i).padStart(3,'0')}.png`});
   await pg.click(r.ch?`[data-o="${r.ch}"]`:'#next')}
  for(const k in HAS[lang])for(const re of HAS[lang][k])if(re.test(txt)!==(k===g||k===w))fail.push(`${k} ${re}`);
  const L=await pg.evaluate(([lang,g,w])=>{const c=EPILOGUE[lang].choices;return [c.bp3.E,c.bp5[g+'_E']||c.bp5[g],c.bp6[w]]},[lang,g,w]);
  for(const x of L)if(!letter.includes(x))fail.push('letter lacks '+x.slice(0,30));if(/undefined/.test(txt+letter))fail.push('undefined');
  if(i>=150)fail.push('never ended');if(errs.length)fail.push(errs.splice(0).join(';'));n++;if(fail.length)bad++;console.log(fail.length?'FAIL':'ok  ',lang,g,w,i,fail.join(' | '))}
 for(const st of 'ABCD'){await load(lang,st);let i=0,over=0;for(;i<60;i++){const r=await pg.evaluate(()=>{const c=document.querySelector('.card');return c?document.querySelector('.meta').innerText:null});if(r===null)break;if(!/\b12\b/.test(r))over=1;await pg.click('#next')}
  const end=await pg.evaluate(()=>!!document.querySelector('.letter .later'));n++;if(over||i>=60||!end){bad++;console.log('FAIL',lang,st,'should stop after Act Two')}}}
console.log(n-bad,'of',n,'pass');await b.close();process.exit(bad?1:0)})();
