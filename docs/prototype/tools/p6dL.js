const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:["--autoplay-policy=no-user-gesture-required"]});const p=await b.newPage({viewport:{width:1280,height:720}});const er=[];p.on('pageerror',e=>er.push(e.message));const SF={};p.on('request',r=>{const u=r.url();if(u.includes('/sfx/')){const k=u.split('/sfx/')[1];SF[k]=(SF[k]||0)+1}});p.on('requestfailed',r=>{if(r.url().includes('/sfx/'))er.push('FAIL '+r.url())});p.on('console',m=>{if(m.type()==='error')er.push(m.text())});
const lv=process.argv[2]||'가';let n=0;const W=t=>p.waitForTimeout(t);const AU=require('/tmp/audit.js'),OUT=[];const shot=async()=>{await AU(p,lv+n,OUT);await p.screenshot({path:`/tmp/r${lv}${String(n++).padStart(2,'0')}.png`})};
const nxt=async()=>{await p.waitForSelector('#nextBtn',{state:'visible',timeout:25000});await AU(p,'nx'+n,OUT);await p.click('#nextBtn');await W(500);await drain()};
let cs=0;const drain=async()=>{await W(1400);for(let g=0;g<40;g++){const vis=await p.evaluate(()=>!document.getElementById('book').classList.contains('hide'));if(!vis)break;if(g%2===0){await AU(p,'cs'+cs,OUT);await p.screenshot({path:`/tmp/c${lv}${String(cs++).padStart(2,'0')}.png`})}await p.click('#next',{timeout:3000}).catch(()=>{});await W(1300)}await W(1300)};
await p.addInitScript(()=>{window.__tts=[];window.__vo=[];const o=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{__tts.push(u.text);o(u)};const P=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(this.src.includes('/voice/'))__vo.push(this.src.split('/voice/')[1]);return P.call(this)}}); await p.goto('file:///home/user/work/proto/index.html');await p.evaluate(()=>setInterval(()=>{const b=document.getElementById('nextBtn');if(b&&b.textContent.includes('시작')&&b.style.display==='block')b.click()},400));await W(1500);
await p.click('#gear');await W(300);await p.click(`.tLv[data-l="${lv}"]`);await W(200);await p.click('#tX');
await p.click('#startBtn');await W(700);await p.click('#pick button[data-h="hero2"]');await W(800);await p.click('.file[data-n="1"]');await W(2300);await p.click('#skip');await W(2200);
// 1장
await p.waitForSelector('#play .ch.ask',{timeout:15000});await W(800);const asks=await p.$$('#play .ch.ask');for(const a of asks){await a.click();await W(500)}await W(1800);await shot();await nxt();await W(1800);
// 2장
const box=await p.locator('#sph').boundingBox();const k=box.width/620;const at1=(x,y)=>p.mouse.click(box.x+6*k+x*k,box.y+6*k+y*k);const at=async(x,y)=>{await at1(x,y);await W(400);await at1(x,y)};
await at1(246,80);await W(500);OUT.push('ONE-TAP got='+await p.locator('.w.got').count());await at(60,23);await W(500);await shot();await at(246,80);await W(600);await at(310,322);await W(600);await at(310,402);await W(1500);await shot();await nxt();await W(1800);
// 3장
await p.click('.ch[data-v="ok"]');await W(400);await p.click('.ch[data-v="bad"]');await W(900);await shot();await nxt();await p.click('.ch[data-v="ok"]');await W(1500);await shot();await nxt();await W(1800);
// 4장
await shot();await p.click('.ch[data-v="yes"]');await W(500);await nxt();await W(4000);await shot();await nxt();
await p.click('.ch[data-v="tellcode"]');await W(400);await shot();await p.click('.ch[data-v="hangup"]');await W(700);await nxt();
if(lv!=='다'){await p.locator('.part').filter({hasNotText:'010-0000-0000'}).first().click();await W(400);await p.click('.part[data-v="010-0000-0000"]');await W(2000);await shot();await nxt();}
await W(1400);await shot();await nxt();await W(6000);await shot();await nxt();
if(lv!=='다'){await p.click('.sg[data-v="0"]');await W(400)}for(const v of [1,2,3]){await p.click(`.sg[data-v="${v}"]`);await W(800)}await W(2000);await shot();await nxt();
await p.click('.ch[data-v="install"]');await W(400);await p.click('.ch[data-v="adult2"]');await W(800);await shot();await nxt();await W(2500);await shot();
await p.waitForSelector('.ch[data-v="stop"]');await p.click('.ch[data-v="stop"]');await W(700);await nxt();await p.click('.ch[data-v="adult"]');await W(700);await nxt();await W(2000);
const pol=async t=>{await p.locator('.pol',{hasText:t}).click();await W(400)};
for(const t of ['모르는 링크','빨리 하래요',(lv==='다'?'번호 달래요':'같은 번호'),'수사관인 척']){await pol(t);await p.locator('.pol').filter({hasText:/누가 했을까|같은 사람/}).click();await W(600)}
await W(800);await shot();await pol('어른에게');await W(2000);await shot();await drain();await W(1500);await shot();
await p.keyboard.press('Escape');await W(500);await shot();
console.log(OUT.join('\n'));console.log(JSON.stringify(SF));console.log(er);require('fs').writeFileSync('/tmp/vk/log_p6d'+process.argv[2]+'.json',JSON.stringify(await p.evaluate(()=>({tts:__tts,vo:__vo}))));await b.close()})()
