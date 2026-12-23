const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:420,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(require('url').pathToFileURL('/home/user/lanterns-bandung-1969/prototype/index.html').href);
for(const [lang,s] of [['en',4],['id',1]]){
await pg.evaluate(([lang,s])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s,p:1,notes:[],met:[],seen:['alin'],picks:{},scaleDone:1,foldDone:1,angDone:1})),[lang,s]);await pg.reload();await pg.waitForTimeout(400);
await pg.screenshot({path:`/tmp/pk-${lang}-a.png`});
await pg.click('#peek');await pg.waitForTimeout(500);await pg.screenshot({path:`/tmp/pk-${lang}-b.png`});
console.log(lang,'hidden',await pg.evaluate(()=>document.getElementById('app').classList.contains('peek')));
await pg.click('#peekShow');await pg.waitForTimeout(500);
console.log(lang,'restored',!await pg.evaluate(()=>document.getElementById('app').classList.contains('peek')));
await pg.click('#peek');await pg.waitForTimeout(400);await pg.click('#peek');await pg.waitForTimeout(400);
console.log(lang,'top toggle restores',!await pg.evaluate(()=>document.getElementById('app').classList.contains('peek')));
}
console.log('errors',errs);await b.close()})();
