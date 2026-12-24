// Picture loading on a bad connection: serves the game from a local server that can be slow, fail or hang, and checks that
// no picture is ever black or blank, that failed ones come back by themselves, and that every picture named in the game exists.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(process.env.GAME||path.join(__dirname,'../../prototype'));
let mode=()=>'ok',hits={};
const type={'.html':'text/html','.js':'text/javascript','.jpg':'image/jpeg'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]).slice(1)||'index.html';hits[u]=(hits[u]||0)+1;
  const send=()=>{const f=path.join(root,u);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':type[path.extname(f)]||'text/plain','cache-control':process.env.CACHE||'no-store'});r.end(fs.readFileSync(f))};
  const m=u.startsWith('img/')?mode(u,hits[u]):'ok';if(m==='fail'){r.writeHead(503);r.end()}else if(m==='hang');else if(m==='slow')setTimeout(send,1500);else send()});
let bad=0;const ok=(c,t)=>{console.log(c?'ok  ':'FAIL',t);if(!c)bad++};
(async()=>{await new Promise(d=>srv.listen(0,d));const url=`http://127.0.0.1:${srv.address().port}/index.html`,b=await chromium.launch();
const state=(s,p,x)=>JSON.stringify(Object.assign({lang:'en',view:'play',s,p,echo:null,notes:[],met:[],seen:['alin'],picks:{},pid:{bp3:'A'},grams:500,tries:1,scaleDone:1,scaleStep:1,foldDone:1,angDone:1,wts:[],big:false,nbIntro:1},x));
const open=async(m,st)=>{const c=await b.newContext({viewport:{width:390,height:844}}),pg=await c.newPage();pg.errs=[];pg.on('pageerror',e=>pg.errs.push(e.message));mode=()=>'ok';await c.addInitScript(st=>{if(!localStorage.getItem('lanterns-proto-v2'))localStorage.setItem('lanterns-proto-v2',st)},st);mode=m;hits={};await pg.goto(url,{waitUntil:'commit'});await pg.waitForSelector('img');return pg};
const look=pg=>pg.$$eval('img',x=>x.map(i=>({w:i.naturalWidth,src:i.getAttribute('src').slice(0,30)})));
const sharp=async(pg,t)=>pg.waitForFunction(()=>[...document.querySelectorAll('img')].every(i=>i.naturalWidth>40),null,{timeout:t}).then(()=>true,()=>false);
let pg=await open(()=>'slow',state(0,3));await pg.waitForTimeout(400);
let l=await look(pg);ok(l.every(i=>i.w>1),'slow: stand-ins show at once '+JSON.stringify(l));await pg.screenshot({path:require('os').tmpdir()+'/slow.png'});
ok(await sharp(pg,8000),'slow: real pictures follow');
pg=await open((u,n)=>n<3?'fail':'ok',state(0,3));ok((await look(pg)).every(i=>i.w>1),'failing: stand-ins show');ok(await sharp(pg,9000),'failing twice: comes back without a tap');
pg=await open((u,n)=>n<2?'hang':'ok',state(0,3));ok(await sharp(pg,30000),'hanging request: given up and asked again');
pg=await open(()=>'fail',state(0,3));await pg.waitForTimeout(8000);mode=()=>'ok';await pg.evaluate(()=>dispatchEvent(new Event('online')));ok(await sharp(pg,2500),'back online: retried at once');
// Fetched ahead: once things settle, the network can go away and the next pages still have their pictures.
pg=await open(()=>'ok',state(0,0));ok(await sharp(pg,5000),'normal: loads');await pg.waitForTimeout(2500);mode=()=>'fail';const before=Object.assign({},hits);
let blank=0;for(let i=0;i<6;i++){await pg.click('#next');await pg.waitForTimeout(80);if(!(await look(pg)).every(i=>i.w>40))blank++}
ok(!blank,'offline after a pause: the next six pages are sharp');console.log('     repeat requests:',Object.keys(hits).filter(k=>k.startsWith('img/')&&hits[k]>1).map(k=>k+' x'+hits[k]).join(', ')||'none');ok(!pg.errs.length,'no page errors '+pg.errs);
// Scene 15 on the drawing path.
const n15=await pg.evaluate(()=>STORY.en.scenes.findIndex(s=>/^Scene 15/.test(s.eyebrow)));pg=await open(()=>'ok',state(n15,0));ok(await sharp(pg,5000),'scene 15: picture loads');ok((await look(pg)).some(i=>i.src==='img/scene15.jpg'),'scene 15: is the lamp picture');await pg.waitForTimeout(500);await pg.screenshot({path:require('os').tmpdir()+'/s15.png'});
const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),names=[...new Set([...html.matchAll(/img\/[\w-]+\.jpg/g)].map(m=>m[0]))].concat((await pg.evaluate(()=>Object.keys(PEOPLE))).map(k=>`img/p-${k}.jpg`));
const thumbs=await pg.evaluate(()=>Object.keys(window.THUMBS||{}));
ok(names.every(n=>fs.existsSync(path.join(root,n))),'every picture named in the game exists '+names.filter(n=>!fs.existsSync(path.join(root,n))));ok(names.every(n=>thumbs.includes(n)),'every picture has a stand-in');
await b.close();srv.close();srv.closeAllConnections();process.exit(bad?1:0)})();
