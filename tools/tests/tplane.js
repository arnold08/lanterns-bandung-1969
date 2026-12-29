// Papa and the small plane after the station (scene 16) come only if Alin said "Then an aeroplane" to Koko at the moon-night dinner: every storyline, gift-independent, both languages.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0,n=0;
const pg=await b.newPage({viewport:{width:390,height:844}}),errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href);
for(const lang of ['en','id'])for(const st of 'ABCDE')for(const koko of ['plane','car','country']){
 await pg.evaluate(([lang,st,koko])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:15,p:0,echo:null,notes:[],nbIntro:1,met:[],seen:['alin'],picks:{},pid:{bp1:'walk',bp2:'o0',bp3:st,bp4:'hall',koko,hwa:'wife',bp5:'diary'},grams:500,tries:1,scaleDone:1,foldDone:1,angDone:1,devDone:1,sumDone:1,seqDone:1,hanDone:1,scaleStep:1})),[lang,st,koko]);await pg.reload();
 const c=await pg.$('#cont');if(c)await c.click();let txt=[],fail=[];
 for(let i=0;i<60;i++){const r=await pg.evaluate(()=>{const c=document.querySelector('.card');if(!c)return {end:1};const s=JSON.parse(localStorage.getItem('lanterns-proto-v2')).s,y=document.querySelector('.body'),o=document.querySelector('[data-o="canals"]');return {s,t:y?y.innerText:'',o:!!o}});
  if(r.end||r.s!==15)break;txt.push(r.t);await pg.click(r.o?'[data-o="canals"]':'#next')}
 const all=txt.join('\n'),has=/small plane|pesawat kecil/.test(all)&&/cockpit|kokpit/.test(all),some=/small plane|pesawat|cockpit|kokpit/.test(all);
 if(koko==='plane'?!has:some)fail.push('plane '+has);if(!/roof full of flowers|atap yang penuh bunga/.test(all))fail.push('no bow page');if(errs.length)fail.push(errs.splice(0).join(';'));
 n++;if(fail.length)bad++;console.log(fail.length?'FAIL':'ok  ',lang,st,koko,txt.length,JSON.stringify(txt[txt.length-1].slice(0,70)),fail.join(' | '))}
console.log(n-bad,'of',n,'pass');await b.close();process.exit(bad?1:0)})();
