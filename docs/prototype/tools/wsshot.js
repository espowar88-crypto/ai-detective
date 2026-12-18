const {chromium}=require('playwright');const C=process.argv[2]||'02';require('fs').mkdirSync('/tmp/ws'+C,{recursive:true});(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:1200},deviceScaleFactor:1.5});const er=[];p.on('pageerror',e=>er.push(e.message));p.on('requestfailed',r=>er.push('FAIL '+r.url()));
await p.goto('file:///home/user/ai-detective/docs/worksheets/case-'+C+'/index.html');await p.waitForTimeout(1200);
const pages=await p.$$('.page');for(let i=0;i<pages.length;i++)await pages[i].screenshot({path:`/tmp/ws${C}/p${String(i).padStart(2,'0')}.png`});
// 넘침 검사: main 안의 내용이 page 밖으로 나가는지
const ov=await p.evaluate(()=>[...document.querySelectorAll('.page')].map((pg,i)=>{const r=pg.getBoundingClientRect();const bad=[...pg.querySelectorAll('main *, footer, .tchk')].filter(e=>{const q=e.getBoundingClientRect();return q.bottom>r.bottom-4||q.right>r.right-2}).length;const m=pg.querySelector('main');return [i,pg.dataset.lv,bad,m?Math.round(m.scrollHeight-m.clientHeight):0]}));
console.log(JSON.stringify(ov));console.log('errors',er);await b.close()})();
