const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h] of [[360,740],[390,844],[420,900]]){const pg=await b.newPage({viewport:{width:w,height:h}});
await pg.goto(require('url').pathToFileURL('/home/user/lanterns-bandung-1969/prototype/index.html').href);
for(const lang of ['en','id']){let N=99,out=[];for(let p=0;p<N;p++){
await pg.evaluate(([lang,p])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:1,p,notes:[],met:['cici','hwa','koko','bun','mama','papa','yenny','imas','fransiska'],seen:['alin','cici','hwa','koko','bun','mama','papa','yenny','imas','fransiska'],picks:{},scaleDone:1,foldDone:1,angDone:1})),[lang,p]);await pg.reload();
const o=await pg.evaluate(()=>{const m=document.querySelector('.meta span:last-child');const c=document.querySelector('.card');const bg=[...document.querySelectorAll('img.bg')].pop();return {N:m&&+(m.textContent.split('/')[1]||0),top:c&&!c.classList.contains('up')&&c.querySelector('.body')?c.getBoundingClientRect().top:null,src:bg&&bg.getAttribute('src'),ir:bg&&bg.getBoundingClientRect().toJSON()}});
if(o.N)N=o.N;if(o.top===null||!/street/.test(o.src)){out.push('-');continue}
// Yenny's chin in the image at y≈0.515 of image height; object-fit cover, bottom aligned
const scale=Math.max(w/718,h/1560),ih=1560*scale,chin=h-(ih-0.515*ih);
out.push(o.top>chin?'ok':'hidden')}
console.log(w,lang,out.join(' '))}await pg.close()}await b.close()})();
