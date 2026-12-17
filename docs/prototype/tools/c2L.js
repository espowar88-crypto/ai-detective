const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:["--autoplay-policy=no-user-gesture-required"]});const p=await b.newPage({viewport:{width:1280,height:720}});
const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>{if(m.type()==='error')er.push(m.text())});
const lv=process.argv[2]||'가',D='/tmp/c2'+lv;require('fs').mkdirSync(D,{recursive:true});let n=0;const W=t=>p.waitForTimeout(t);
const shot=async(t)=>{await p.screenshot({path:`${D}/${String(n++).padStart(2,'0')}_${t||''}.png`})};
const drain=async(tag)=>{await W(1200);for(let g=0;g<40;g++){const vis=await p.evaluate(()=>!document.getElementById('book').classList.contains('hide'));if(!vis)break;if(g%3===0)await shot('cut'+(tag||''));await p.click('#next',{timeout:3000}).catch(()=>{});await W(1500)}await W(1500)};
const nxt=async()=>{await p.waitForSelector('#nextBtn',{state:'visible',timeout:30000});await p.click('#nextBtn');await W(600);await drain()};
const cl=async(sel,t)=>{await p.click(sel,{timeout:8000});await W(t||500)};
const lensAt=async(sel)=>{const bb=await p.locator(sel).boundingBox();const x=bb.x+bb.width/2,y=bb.y+bb.height/2;await p.mouse.click(x,y);await W(400);await p.mouse.click(x,y);await W(900)};
await p.addInitScript(()=>{window.__tts=[];window.__vo=[];const o=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{__tts.push(u.text);o(u)};const P=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(this.src.includes('/voice/'))__vo.push(this.src.split('/voice/')[1]);return P.call(this)}}); await p.goto('file:///home/user/work/proto/index.html');await p.evaluate(()=>setInterval(()=>{const b=document.getElementById('nextBtn');if(b&&b.textContent.includes('시작')&&b.style.display==='block')b.click()},400));await W(1200);
await p.click('#gear');await W(300);await p.click(`.tLv[data-l="${lv}"]`);await W(200);await p.click('#tX');
await p.click('#startBtn');await W(700);await p.click('#pick button[data-h="hero"]');await W(1200);await shot('files');
await cl('.file[data-n="3"]',600);await cl('.file[data-n="2"]',1800);await shot('open');
// 여는 컷신을 한 컷씩 넘기며 찍기
await drain('op');
await p.waitForSelector('#play .ch.ask',{timeout:20000});await W(800);await shot('ask');for(const a of await p.$$('#play .ch.ask')){await a.click();await W(3500)}await W(6000);await shot('ask2');await nxt();
await W(3500);await shot('sig');await cl('.sg[data-v="0"]');for(const v of (lv==='다'?[1]:[1,2])){await cl(`.sg[data-v="${v}"]`,900)}await W(1500);await shot('sig2');await nxt();
await W(5600);await shot('bq');await cl('.ch[data-v="color"]',600);await cl('.ch[data-v="home"]',900);await shot('bq2');await nxt();
await W(1500);await shot('chief');await nxt();
await W(800);await shot('hub');
for(const app of ['photo','profile','post']){await cl(`.appb[data-a="${app}"]`,800);await p.waitForSelector('#cnt .spot',{timeout:25000});await W(1500);await shot(app+'find');
 const sp=await p.$$eval('#cnt .spot',e=>e.map(x=>x.id));for(const id of sp){await lensAt('#'+id);await shot(app+id)}await W(1500);await nxt();
 await W(1200);await shot(app+'tool');const ans={profile:'tChange',photo:'tHide',post:'tErase'}[app];const wrong=['tHide','tChange','tErase'].find(t=>t!==ans);await cl(`.tool[data-v="${wrong}"]`,700);await shot(app+'toolwrong');await cl(`.tool[data-v="${ans}"]`,900);await nxt();
 if(app==='photo'){await W(800);await cl('.stb[data-v="bear"]');const s=await p.locator('.snow').boundingBox();await p.mouse.click(s.x+130,s.y+300);await W(700);await shot('stkwrong');const g=await p.locator('.snow .sign').boundingBox();await p.mouse.click(g.x+g.width/2,g.y+g.height/2);await W(900);await shot('stk');await nxt()}
 if(app==='profile'){await W(800);await shot('av');if(await p.$('.av[data-v="mine"]'))await cl('.av[data-v="mine"]');await cl('.av:not([data-v="mine"])',900);await shot('av2');await nxt();
  if(lv!=='다'){await W(800);if(await p.$('.nk[data-v="김다온 일이삼"]'))await cl('.nk[data-v="김다온 일이삼"]');await cl('.nk[data-v="용사다온"]',900);await shot('nick');await nxt()}}
 if(app==='post'){await W(800);if(await p.$('.dl[data-v="numOnly"]'))await cl('.dl[data-v="numOnly"]');await cl('.dl[data-v="erase"]',4500);await shot('del');await W(5500);await shot('del2');await nxt()}
 await W(1500);await shot(app+'done');await nxt();await W(1000);await shot('hub'+app)}
await W(2500);await shot('hubdm');await cl('.appb[data-a="dm"]',800);
const dms=lv==='다'?[1,3,4]:[1,2,3,4];
for(const d of dms){await p.waitForSelector('#bigstop',{timeout:25000});await W(1500);await shot('dm'+d);await cl('#bigstop',300);await p.waitForSelector('#rp .rpl',{timeout:30000});await W(500);await shot('dm'+d+'r');const ans='r'+d+'a';const w=await p.$(`.rpl:not([data-v="${ans}"])`);await w.click();await W(700);await cl(`.rpl[data-v="${ans}"]`,1200);await shot('dm'+d+'ok');await nxt();
 if(d===3&&lv!=='다'){await W(1500);await shot('dmsig');for(const v of ['b','a','c','d','e'])await cl(`.sg[data-v="${v}"]`,900);await W(1500);await nxt()}}
await W(4000);await shot('three');await nxt();
await p.waitForSelector('.ch[data-v="tellA"]',{timeout:40000});await W(1500);await shot('c61');await cl('.ch[data-v="tellA"]',600);await cl('.ch[data-v="secretA"]',900);await nxt();
await W(800);await cl('.ch[data-v="hideA"]',600);await cl('.ch[data-v="adultSay"]',900);await nxt();
await W(1500);await shot('conf');if(await p.$('#sl_home'))await cl('#sl_home',600);
const reds=await p.$$eval('#bd2 .slot.taken',e=>e.map(x=>x.id));for(const r of reds){await cl('#'+r,300);await cl('#chiefb',600)}await W(500);await shot('conf2');await W(5000);await nxt();
await drain('end');await W(1500);await shot('result');await p.keyboard.press('Escape');await W(500);await cl('.tCs[data-c="2"]',500);await shot('teacher');
console.log('errors',JSON.stringify(er));require('fs').writeFileSync('/tmp/vk/log_c2'+process.argv[2]+'.json',JSON.stringify(await p.evaluate(()=>({tts:__tts,vo:__vo}))));await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
