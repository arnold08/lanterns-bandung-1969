const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:420,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file:///home/user/lanterns-bandung-1969/prototype/index.html');
await pg.evaluate(()=>{localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang:'en',view:'play',s:3,p:0,notes:[],met:[],seen:['alin'],picks:{},scaleDone:1,foldDone:1,angDone:1}))});
await pg.reload();
for(let i=0;i<12;i++){if(await pg.$('[data-o="o2"]'))break;await pg.click('#next')}
await pg.click('[data-o="o2"] span');await pg.waitForTimeout(200);
console.log('echo imgs',await pg.$$eval('img.bg',a=>a.map(i=>i.getAttribute('src')+' '+i.className)), await pg.$eval('.card',c=>c.className));
await pg.waitForTimeout(1500);await pg.screenshot({path:'/tmp/pick.png'});
await pg.click('#next');console.log('after',await pg.$$eval('img.bg',a=>a.map(i=>i.getAttribute('src')+' '+i.className)));
await pg.click('#next');console.log('after2',await pg.$$eval('img.bg',a=>a.map(i=>i.getAttribute('src'))));
// scene 2 becak: no picture yet
await pg.evaluate(()=>{localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang:'en',view:'play',s:1,p:0,notes:[],met:[],seen:['alin'],picks:{},scaleDone:1,foldDone:1,angDone:1}))});await pg.reload();
for(let i=0;i<6;i++){if(await pg.$('[data-o="becak"]'))break;await pg.click('#next')}
await pg.click('[data-o="becak"] span');console.log('becak',await pg.$$eval('img.bg',a=>a.map(i=>i.getAttribute('src')+' '+i.className)));
console.log('errors',errs);await b.close()})();
