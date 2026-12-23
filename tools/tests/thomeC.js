const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const lang of ['en','id']){const pg=await b.newPage({viewport:{width:390,height:844}});
await pg.goto('file://'+process.cwd()+'/prototype/index.html');
await pg.evaluate(lang=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:10,p:0,notes:[],met:[],seen:[],picks:{},pid:{bp3:'C'},scaleDone:1,foldDone:1,angDone:1})),lang);await pg.reload();
// walk to the choice and pick "home"
for(let i=0;i<20;i++){const o=await pg.$('button.opt[data-o="home"]');if(o){await o.click();break}await pg.click('#next')}
const seen=[];for(let i=0;i<14;i++){const src=await pg.evaluate(()=>[...document.querySelectorAll('img.bg')].pop().getAttribute('src')+' | '+(document.querySelector('.meta span')||{}).textContent);seen.push(src);if(i===2)await pg.screenshot({path:`/tmp/homeE-${lang}.png`});const n=await pg.$('#next');if(!n)break;await n.click();await pg.waitForTimeout(150)}
console.log(lang,seen.join('\n   '));await pg.close()}await b.close()})();
