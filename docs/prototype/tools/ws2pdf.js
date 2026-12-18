const {chromium}=require('playwright');const N=process.argv[2]||'02';(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file:///home/user/ai-detective/docs/worksheets/case-'+N+'/index.html');await p.waitForTimeout(1200);
for(const k of ['all','sp-da','sp-na','sp-ga','g12','g34','g56','home','t']){await p.evaluate(k=>{document.body.dataset.show=k;document.documentElement.style.setProperty('--z',1)},k);await p.waitForTimeout(200);
await p.pdf({path:`/home/user/ai-detective/docs/worksheets/case-${N}/pdf/casefile${N}-worksheet-${k}.pdf`,format:'A4',printBackground:true,preferCSSPageSize:true});}
await b.close();console.log('ok')})();
