const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h] of [[360,740],[390,844],[420,900]])for(const lang of ['en','id']){const pg=await b.newPage({viewport:{width:w,height:h}});
await pg.goto(require('url').pathToFileURL('/home/user/lanterns-bandung-1969/prototype/index.html').href);
await pg.evaluate(l=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang:l,view:'play',s:1,p:0,notes:[],met:[],seen:['alin','cici','hwa','koko','bun','mama','papa','yenny','imas','fransiska'],picks:{},scaleDone:1,foldDone:1,angDone:1})),lang);await pg.reload();
for(let i=0;i<12;i++){if(await pg.$('[data-o="bemo"]'))break;await pg.click('#next')}
const rs=await pg.$$eval('.pin span',a=>a.map(e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]}));
let ov=false;for(let i=0;i<rs.length;i++)for(let j=i+1;j<rs.length;j++){const a=rs[i],c=rs[j];if(a[0]<c[2]&&c[0]<a[2]&&a[1]<c[3]&&c[1]<a[3])ov=true}
let clickable=true;for(const o of ['becak','bemo','walk']){try{await pg.click(`[data-o="${o}"] span`,{trial:true,timeout:1500})}catch(e){clickable=false;console.log(o,e.message.split("\n").filter(l=>/intercept/.test(l))[0])}}
console.log(w,lang,'overlap',ov,'all clickable',clickable);await pg.screenshot({path:`/tmp/pins-${w}-${lang}.png`});await pg.close()}
await b.close()})();
