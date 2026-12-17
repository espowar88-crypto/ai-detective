const {chromium}=require('playwright');(async()=>{const fast=process.argv[2]==='1';const b=await chromium.launch({args:["--autoplay-policy=no-user-gesture-required"]});const p=await b.newPage({viewport:{width:1280,height:720}});await p.addInitScript(f=>localStorage.setItem('casefile-fast',f),fast?'1':'0');const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file:///home/user/work/proto/index.html');await p.waitForTimeout(800);
await p.click('#startBtn');
const t0=Date.now();
// 탐정 고르기 → 파일 1 → 컷신 끝(장 표지)까지 next 자동 누름
await p.evaluate(()=>setInterval(()=>{const n=document.getElementById('next');if(n&&n.offsetParent&&!n.classList.contains('wait'))n.click();const b=document.getElementById('nextBtn');if(b&&b.textContent.includes('시작')&&b.style.display==='block')b.click()},150));
for(let i=0;i<40;i++){const h=await p.$('.pick, [data-h]');if(h){await h.click();break}await p.waitForTimeout(200)}
await p.waitForSelector('.file[data-n="1"]',{timeout:30000});const t1=Date.now();await p.click('.file[data-n="1"]');
await p.waitForSelector('#cnt .spot, #play .qc, #play .ch',{timeout:300000}).catch(e=>er.push('timeout'));
console.log(fast?'FAST':'NORMAL','opening cut ms',Date.now()-t1,'errors',er);await b.close()})();
