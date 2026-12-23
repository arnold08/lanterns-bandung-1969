const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [lang,bp3,bp4] of [['en','B','hall'],['id','B','home'],['en','C','hall'],['en','D','hall']]){
 const p=await b.newPage({viewport:{width:400,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(''+require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href+'');
 await p.evaluate(l=>{localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang:l,view:'play',s:5,p:0,notes:[],nbIntro:1,met:[],seen:['alin'],picks:{},pid:{bp1:'bemo',bp2:'o0'},scaleDone:1,foldDone:1,angDone:1}))},lang);
 await p.reload();
 const log=[];let guard=0;
 while(guard++<200){
  if(await p.$('.title h1')){log.push('END: '+(await p.textContent('.title')).slice(0,200).replace(/\s+/g,' '));break}
  const meta=await p.$('.meta');const m=meta?(await meta.textContent()):'';
  const opt=await p.$('[data-o]');
  if(opt){const want=(await p.$('[data-o="wife"]'))?'wife':(await p.$(`[data-o="${bp3}"]`))?bp3:bp4;log.push(m+' CHOOSE '+want);await p.click(`[data-o="${want}"]`);continue}
  const body=await p.$('.body');if(body){const t=(await body.textContent()).slice(0,70);log.push(m+' | '+t)}
  await p.click('#next');
 }
 console.log('=====',lang,bp3,bp4,'errors:',errs.join(';'));console.log(log.filter(l=>/CHOOSE|END|\b1 \/|Sumber|Dokter|Seni Abadi|darkroom|Kamar|Eight|Delapan|Cepot|isn’t written|Padasuka|four|empat|stomach|perut|shop radio|offpath|isn’t written|belum ditulis/i.test(l)).join('\n'));
 await p.close()}
await b.close()})();
