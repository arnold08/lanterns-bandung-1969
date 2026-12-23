const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
await pg.goto('file://'+process.cwd()+'/prototype/index.html');
for(const st of ['A','B','E']){await pg.evaluate(st=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang:'en',view:'play',s:10,p:1,notes:[],met:[],seen:[],picks:{},pid:{bp3:st},scaleDone:1,foldDone:1,angDone:1})),st);await pg.reload();
console.log(st,await pg.evaluate(()=>[...document.querySelectorAll('img.bg')].pop().getAttribute('src')+' '+(document.querySelector('.tag')||{}).textContent))}
await pg.screenshot({path:'/tmp/x.png'});
await pg.evaluate(()=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang:'en',view:'play',s:10,p:4,notes:[],met:[],seen:[],picks:{},pid:{bp3:'A'},scaleDone:1,foldDone:1,angDone:1})));await pg.reload();await pg.screenshot({path:'/mnt/project-files/portrait-compare/scene11-check.png'});await b.close()})();
