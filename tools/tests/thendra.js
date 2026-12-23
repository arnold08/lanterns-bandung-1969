const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [lang,bp3] of [['en','E'],['id','E'],['en','C']]){
 const p=await b.newPage({viewport:{width:400,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href);
 await p.evaluate(l=>{localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang:l,view:'play',s:5,p:0,notes:[],met:[],seen:['alin'],picks:{},pid:{bp1:'bemo',bp2:'o0'},scaleDone:1,foldDone:1,angDone:1}))},lang);
 await p.reload();let intro=false,guard=0;
 while(guard++<120){const d=await p.$('.intro');if(d){if((await d.innerHTML()).includes('p-hendra')){intro=true;await p.screenshot({path:`/tmp/hendra-${lang}.png`})}await p.evaluate(()=>document.querySelectorAll('.intro').forEach(x=>x.closest('div[role=dialog]')?.parentElement?.remove()));}
  const st=await p.evaluate(()=>JSON.parse(localStorage.getItem('lanterns-proto-v2')));if(st.s>=9)break;
  const opt=await p.$('[data-o]');if(opt){const want=(await p.$(`[data-o="${bp3}"]`))?bp3:'home';await p.$eval(`[data-o="${want}"]`,e=>e.click());continue}
  await p.$eval('#next',e=>e.click());}
 await p.$eval('#nb',e=>e.click());await p.waitForTimeout(200);
 const fam=await p.$$eval('.fam > *',a=>a.map(x=>x.textContent.trim()));const sub=await p.$$eval('.sub',a=>a.map(x=>x.textContent).join('|'));
 console.log(lang,bp3,'intro',intro,'hendra in list',fam.some(t=>/Hendra/.test(t)),'count',sub,'errors',errs.join(';'));
 if(bp3==='E'&&lang==='en')await p.screenshot({path:'/tmp/hendra-nb.png'});await p.close()}
await b.close()})();
