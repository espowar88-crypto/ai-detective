const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file:///home/user/ai-detective/docs/worksheets/case-02/index.html');await p.waitForTimeout(1200);
for(const k of ['all','sp-da','sp-na','sp-ga','g12','g34','g56','t']){await p.evaluate(k=>{document.body.dataset.show=k;document.documentElement.style.setProperty('--z',1)},k);await p.waitForTimeout(200);
await p.pdf({path:`/home/user/ai-detective/docs/worksheets/case-02/pdf/casefile02-worksheet-${k}.pdf`,format:'A4',printBackground:true,preferCSSPageSize:true});}
await b.close();console.log('ok')})();
