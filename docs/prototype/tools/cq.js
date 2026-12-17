const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const er=[];p.on('pageerror',e=>er.push(e.message));
const W=t=>p.waitForTimeout(t);await p.goto('file:///home/user/work/proto/index.html');await W(1200);
for(const [n,lv] of [[3,'가'],['end','가'],['end','다'],[4,'다']]){await p.evaluate(([n,lv])=>{S.level=lv;H='hero';playCut(CUTS[n](),{done:()=>{}})},[n,lv]);await W(1500);for(let k=0;k<8;k++){await p.click('#next').catch(()=>{});await W(1100)}await p.screenshot({path:`/tmp/cq_${n}_${lv}.png`});}
console.log(er);await b.close()})()
