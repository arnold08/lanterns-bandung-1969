// The farewell film after the 1972 letter, on every storyline in both languages: it plays by itself, pauses, ends, can be watched again, and Next and Back always work;
// a slow, broken or missing film leaves the still and a way on. Playwright's own Chromium can't play MP4, so give it the same film as WebM: FILM=/path/film.webm node tfilm.js
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../../prototype'),webm=process.env.FILM&&fs.readFileSync(process.env.FILM),shots=process.env.SHOTS;
if(!webm){console.log('Set FILM to a WebM copy of prototype/img/farewell.mp4');process.exit(1)}
let mode='ok',asked=0;const type={'.html':'text/html','.js':'text/javascript','.jpg':'image/jpeg'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]).slice(1)||'index.html';
  if(u.endsWith('.mp4')){asked++;if(mode==='missing'){r.writeHead(404);return r.end()}if(mode==='hang')return;
    // "norange": a server that can't send parts, and a browser that then refuses to stream it; only the whole-file fetch gets the film.
    if(mode==='norange'&&q.headers.range){r.writeHead(500);return r.end()}
    const m=/bytes=(\d+)-(\d*)/.exec(q.headers.range||''),a=m?+m[1]:0,b=m&&m[2]?+m[2]:webm.length-1;
    r.writeHead(m?206:200,Object.assign({'content-type':'video/webm','accept-ranges':'bytes','content-length':b-a+1},m?{'content-range':`bytes ${a}-${b}/${webm.length}`}:{}));return r.end(webm.subarray(a,b+1))}
  const f=path.join(root,u);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':type[path.extname(f)]||'text/plain'});r.end(fs.readFileSync(f))});
let bad=0;const ok=(c,t)=>{console.log(c?'ok  ':'FAIL',t);if(!c)bad++};
(async()=>{await new Promise(d=>srv.listen(0,d));const b=await chromium.launch();
const open=async(lang,st,o={})=>{const c=await b.newContext(Object.assign({viewport:{width:390,height:844}},o)),pg=await c.newPage();pg.errs=[];pg.on('pageerror',e=>pg.errs.push(e.message));
  await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html`);
  const at=await pg.evaluate(([lang,st])=>{const sc=STORY[lang].scenes,s=sc.length-1,ps=st==='A'?sc[s].pages:sc[s].alt[st],save=p=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s,p,notes:[],nbIntro:1,met:[],seen:['alin'],picks:{},pid:{bp1:'walk',bp2:'o0',bp3:st,bp4:'hall',hwa:'wife',bp5:'diary',bp6:'write'}}));save(0);return {ps:ps.map(p=>p.kind)}},[lang,st]);
  await pg.reload();let i=0;while(!await pg.$('#reply .sign')&&i++<30)await pg.click('#next');pg.kinds=at.ps;return pg};
const st=pg=>pg.evaluate(()=>{const v=document.querySelector('video'),a=document.getElementById('app').classList;return {v:!!v,t:v?v.currentTime:0,paused:v&&v.paused,on:!!v&&v.classList.contains('on'),cls:['films','playing','loading'].filter(c=>a.contains(c)).join(),say:(document.querySelector('.film72 .say')||{}).textContent}});
const shot=(pg,n)=>shots&&pg.screenshot({path:`${shots}/${n}.png`});
const playing=pg=>pg.waitForFunction(()=>document.querySelector('#app.playing video.on')&&document.querySelector('video').currentTime>.2,null,{timeout:8000}).then(()=>true,()=>false);
for(const lang of ['en','id'])for(const s of 'ABCDE'){const pg=await open(lang,s),k=pg.kinds.lastIndexOf('letter');
  const letter=await pg.$eval('#reply',x=>x.innerText);await pg.click('#next');const p=await playing(pg);
  await pg.click('#next');const after=await st(pg),txt=await pg.$eval('.body',x=>x.innerText);
  ok(pg.kinds[k+1]==='film'&&pg.kinds.filter(x=>x==='film').length===1&&p&&!after.v&&after.cls===''&&(lang==='en'?/good shirt\. Come home/:/baju bagusnya\. Pulanglah/).test(letter)&&(lang==='en'||/^Foto Cici di Floriade/.test(txt))&&!pg.errs.length,`${lang} ${s}: letter, film, closing words: ${txt.slice(0,40)} ${pg.errs}`);
  if(s==='A'&&shots){await pg.click('#prev');await playing(pg);await shot(pg,lang+'-playing')}await pg.context().close()}
let pg=await open('en','B');await pg.click('#next');await playing(pg);await pg.click('#filmtap',{position:{x:200,y:300}});await pg.waitForTimeout(200);let a=await st(pg);ok(a.paused&&!/playing/.test(a.cls),'tap pauses');await shot(pg,'paused');
await pg.click('#nb');await pg.waitForTimeout(500);ok((await st(pg)).paused,'notebook opens over the paused film');await pg.click('#nbx');
await pg.click('#filmtap',{position:{x:200,y:300}});await pg.waitForTimeout(500);let c=await st(pg);ok(!c.paused&&c.t>=a.t,'tap goes on from the same place');
await pg.evaluate(()=>{document.querySelector('video').currentTime=5});await pg.waitForTimeout(1300);ok(await pg.$('.film-when.off'),'the date fades');
await pg.evaluate(()=>{document.querySelector('video').currentTime=21});await pg.waitForFunction(()=>document.querySelector('video').ended,null,{timeout:9000});await pg.waitForTimeout(200);await shot(pg,'ended');ok(!/playing/.test((await st(pg)).cls),'ends, buttons back');
await pg.click('#filmtap',{position:{x:200,y:300}});ok(await playing(pg)&&(await st(pg)).t<5,'watch again');
await pg.keyboard.press('ArrowLeft');ok(await pg.$('#reply'),'arrow key goes back to the letter');await pg.keyboard.press('ArrowRight');ok(await playing(pg)&&(await st(pg)).t<3,'and the film starts from the beginning');ok(!pg.errs.length,'no errors '+pg.errs);await pg.context().close();
pg=await open('en','C',{reducedMotion:'reduce'});await pg.click('#next');await pg.waitForTimeout(800);a=await st(pg);ok(a.paused&&!a.on,'less motion: waits for a tap');await shot(pg,'still');await pg.click('#filmtap',{position:{x:200,y:300}});ok(await playing(pg),'and plays on a tap');await pg.context().close();
mode='norange';pg=await open('en','D');await pg.click('#next');ok(await playing(pg),'server without parts: fetched whole and played');await pg.context().close();
mode='missing';pg=await open('id','E');await pg.click('#next');await pg.waitForTimeout(1000);a=await st(pg);ok(/belum bisa/.test(a.say)&&!a.on,'missing: says so over the still');await shot(pg,'failed');mode='ok';await pg.click('#filmtap',{position:{x:200,y:300}});ok(await playing(pg),'try again works');await pg.click('#next');ok(await pg.$('.body'),'next works');await pg.context().close();
mode='hang';pg=await open('en','A');await pg.click('#next');await pg.waitForTimeout(3200);a=await st(pg);ok(/on its way/.test(a.say)&&!a.on,'slow: still and a note');await shot(pg,'slow');await pg.click('#next');ok(await pg.$('.body'),'next works while loading');await pg.context().close();
console.log(bad?bad+' failed':'all pass');await b.close();srv.close();srv.closeAllConnections();process.exit(bad?1:0)})();
