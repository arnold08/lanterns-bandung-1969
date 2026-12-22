const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:420,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(''+require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href+'');
for(const lang of ['en','id'])for(const [s,o] of [[1,'bemo'],[1,'becak'],[1,'walk'],[3,'o0'],[3,'o1'],[3,'o2']]){
await pg.evaluate(([lang,s])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s,p:0,notes:[],met:[],seen:['alin'],picks:{},scaleDone:1})),[lang,s]);await pg.reload();
for(let i=0;i<12;i++){if(await pg.$(`[data-o="${o}"]`))break;await pg.click('#next')}
await pg.click(`[data-o="${o}"]`);await pg.waitForTimeout(100);
const a=await pg.$$eval('img.bg',x=>x.map(i=>i.getAttribute('src')).pop());
const ok=await pg.$$eval('img.bg',x=>x.pop().naturalWidth>0);
await pg.click('#next');const c=await pg.$$eval('img.bg',x=>x.map(i=>i.getAttribute('src')).pop());
console.log(lang,s,o,a,ok,c)}
console.log('errors',errs);await b.close()})();
