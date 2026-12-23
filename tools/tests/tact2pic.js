// Act 2 scene picture: are the faces above the text card on every page?
// node ts6.js [scene index] [img] [chin of first face] [chin of second face]  (fractions of image height)
const ST=process.env.ST||'A';  // storyline picked at branch point 3
const [SI,IMG,F1,F2]=[+(process.argv[2]||5),process.argv[3]||'scene6',+(process.argv[4]||0.56),+(process.argv[5]||0.47)];
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h] of [[360,740],[390,844],[420,900]]){const pg=await b.newPage({viewport:{width:w,height:h}});
await pg.goto(require('url').pathToFileURL(__dirname+'/../../prototype/index.html').href);
for(const lang of ['en','id']){let N=99,out=[],worst=null;for(let p=0;p<N;p++){
await pg.evaluate(([lang,p,SI,ST])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:SI,p,notes:[],met:[],seen:[],picks:{},pid:{bp3:ST},scaleDone:1,foldDone:1,angDone:1})),[lang,p,SI,ST]);await pg.reload();
const o=await pg.evaluate(()=>{const m=document.querySelector('.meta span:last-child');const c=document.querySelector('.card');const bg=[...document.querySelectorAll('img.bg')].pop();return {N:m&&+(m.textContent.split('/')[1]||0),top:c&&c.querySelector('.body')?c.getBoundingClientRect().top:null,src:bg&&bg.getAttribute('src'),r:bg.getBoundingClientRect().toJSON()}});
if(o.N)N=o.N;if(o.top===null){out.push('-');continue}if(!o.src.includes(IMG)){out.push('?');continue}
// image drawn with object-fit cover, bottom aligned, inside a box already scaled by .lift
const sc=Math.max(o.r.width/672,o.r.height/1460),ih=1460*sc,y=f=>o.r.bottom-(1-f)*ih;
const alin=y(F1),cici=y(F2);out.push(o.top>alin?'ok':o.top>cici?'second-ok':'HIDDEN');if(!worst||o.top<worst.top)worst={p,top:o.top}}
console.log(w,lang,out.join(' '));
if(w===390){await pg.evaluate(([lang,p,SI,ST])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:SI,p,notes:[],met:[],seen:[],picks:{},scaleDone:1,foldDone:1,angDone:1})),[lang,worst.p,SI,ST]);await pg.reload();await pg.screenshot({path:`/tmp/${IMG}-${lang}.png`})}}
await pg.close()}await b.close()})();
