const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
await pg.goto(require('url').pathToFileURL('/home/user/lanterns-bandung-1969/prototype/index.html').href);
for(const lang of ['en','id']){
const notes=await pg.evaluate(l=>NOTES[l].map(n=>n[0]),lang);
let found=new Set(),cuts=[];
for(let s=0;s<12;s++){let N=99;for(let p=0;p<N;p++){
await pg.evaluate(([lang,s,p])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s,p,notes:[],met:[],seen:['alin','cici','hwa','koko','bun','mama','papa','yenny','imas','fransiska'],picks:{},scaleDone:1,foldDone:1,angDone:1})),[lang,s,p]);await pg.reload();
const o=await pg.evaluate(()=>{const m=document.querySelector('.meta span:last-child');const t=document.querySelector('.card .body');return {N:m&&+(m.textContent.split('/')[1]||0),txt:t?t.innerText:'',marks:[...document.querySelectorAll('[data-n]')].map(x=>+x.dataset.n)}});
if(o.N)N=o.N;o.marks.forEach(x=>found.add(x));
if(o.txt&&!/[.!?…”’"')]$/.test(o.txt.trim()))cuts.push(`s${s+1}p${p+1} ends: …${o.txt.trim().slice(-40)}`)}}
console.log(lang,'keepsakes on main path',[...found].sort(),'of',notes.length);console.log(cuts.join('\n')||'no page ends mid-sentence')}
await b.close()})();
