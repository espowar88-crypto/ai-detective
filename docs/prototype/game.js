/* ===== 상태 ===== */
const $=id=>document.getElementById(id);
const S={level:'가',rate:.75,sound:true,log:[],help:0,startedAt:null};
let reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function setReduce(v){reduce=v;document.body.classList.toggle('rm',v)}
setReduce(reduce);
const R=$('root');
function fit(){const k=Math.min(innerWidth/1280,innerHeight/720);R.style.transform=`translate(${(innerWidth-1280*k)/2}px,${(innerHeight-720*k)/2}px) scale(${k})`;R.style.transformOrigin='0 0'}
addEventListener('resize',fit);fit();

/* 음성: 녹음 파일이 없으므로 Web Speech API */
/* 음성: 녹음 파일(voice/*.mp3) 먼저, 없으면 브라우저 음성(ko-KR) */
const VO=/*VOMAP*/{};const voKey=t=>String(t).replace(/[^가-힣0-9A-Za-z!?]/g,'');
function voFile(t){const e=VO[voKey(t)];if(!e)return null;const id=e[typeof H!=='undefined'?H:'hero']||e['*']||e.hero;return id?'voice/'+id+'.mp3':null}
function voSplit(t){const ps=String(t).split(/(?<=[.!?])\s+/).filter(Boolean),out=[];let i=0;
 while(i<ps.length){let ok=false;for(let j=ps.length;j>i;j--){const f=voFile(ps.slice(i,j).join(' '));if(f){out.push(f);i=j;ok=true;break}}if(!ok)return null}return out}
let VA=null,VQ=0;const vRate=()=>S.rate<.8?.92:S.rate<.95?1:1.1;
function voStop(){VQ++;if(VA){try{VA.pause()}catch(e){}VA=null}try{speechSynthesis.cancel()}catch(e){}}
function voPlay(files,onEnd){const q=++VQ;let k=0;const nx=()=>{if(q!==VQ)return;if(k>=files.length){onEnd&&onEnd();return}const a=new Audio(files[k++]);VA=a;a.playbackRate=vRate();a.onended=()=>setTimeout(nx,120);a.onerror=nx;a.play().catch(nx)};nx()}
function tts(t,v,onEnd){try{const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=S.rate*((v&&v.rate)||1);if(v&&v.pitch)u.pitch=v.pitch;if(onEnd){u.onend=onEnd;u.onerror=onEnd}speechSynthesis.speak(u)}catch(e){onEnd&&onEnd()}}
function speak(t){if(!t)return;voStop();const fs=voSplit(String(t).replace(/^하늘:\s*/,''));if(fs)voPlay(fs);else tts(t)}
/* 효과음 두 가지(등장·정답)만, 파일 없이 */
let AC=null;function tone(fs,dur){if(!S.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();let t=AC.currentTime;fs.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+i*dur);g.gain.linearRampToValueAtTime(.12,t+i*dur+.02);g.gain.exponentialRampToValueAtTime(.001,t+i*dur+dur*1.6);o.connect(g).connect(AC.destination);o.start(t+i*dur);o.stop(t+i*dur+dur*1.8)})}catch(e){}}
const sfxIn=()=>tone([660],.12),sfxOk=()=>tone([784,1046],.14);

/* 화면 전환 */
const SCR=['title','pick','desk','book','game'];
function show(id){SCR.forEach(s=>$(s).classList.toggle('hide',s!==id))}

/* ===== 표지 → 번호 → 단계 → 탐정 ===== */
$('startBtn').onclick=()=>{sfxIn();show('pick');setTimeout(()=>speak('누구와 함께 사건을 풀까요?'),500)};
document.querySelectorAll('#pick .who button').forEach(b=>b.onclick=()=>{H=b.dataset.h;$('deskHero').src=hero('happy');speak((H==='hero'?'설록':'보라')+' 탐정과 함께해요! 사건 파일을 열어 볼까요?');show('desk');S.startedAt=new Date();S.log=[];S.help=0});

/* ===== 사건 파일 열기 → 컷신 ===== */
let mode='';
function openFile(){if(mode==='opening')return;mode='opening';$('paperUp').style.transform='translateY(-90px)';
setTimeout(()=>{$('deskCam').style.transform='scale(6)';$('deskCap').style.opacity=0;$('deskHero').style.opacity=0},reduce?0:650);
setTimeout(()=>{$('whiteout').style.opacity=1},reduce?0:1250);
setTimeout(()=>{buildBook();dots();show('book');mode='book';si=-1;step()},reduce?0:1750)}
$('desk').onclick=openFile;
const steps=[];PAGES.forEach((P,pi)=>{if(pi)steps.push({turn:pi});P.forEach((pn,i)=>steps.push({pi,i}));steps.push({over:pi})});steps.push({title:1});
let si=-1;const prog=$('prog'),next=$('next');
function dots(){prog.innerHTML=steps.filter(s=>s.i!==undefined).map(()=>'<i></i>').join('')}
function mark(){let n=0;steps.slice(0,si+1).forEach(s=>{if(s.i!==undefined)n++});[...prog.children].forEach((d,k)=>d.classList.toggle('on',k<n))}
function step(){si++;if(si>=steps.length){startGame();return}
const s=steps[si];
if(s.turn!==undefined){pages[s.turn-1].classList.add('gone');pages[s.turn].classList.remove('off');focus(null);setTimeout(step,reduce?0:850);return}
if(s.title){$('ttlL').innerHTML=speed(640,360,260,120,'rgba(241,238,230,.5)').replace('class="lines"','class="lines" style="opacity:1;transform:none"');$('ttl').classList.add('on');speak('첫 번째 사건, 시작!');sfxIn();next.textContent='활동 시작 ▶';return}
if(s.over!==undefined){focus(null);next.textContent='다음 쪽 ▶';mark();return}
const pn=PAGES[s.pi][s.i];pn.el.classList.add('on');pn.fr.setAttribute('opacity','1');focus(pn.poly,40);speak(pn.line);mark();next.textContent='다음 ▶'}
next.onclick=e=>{e.stopPropagation();step()};
$('book').onclick=()=>{if(mode==='book')step()};
$('skip').onclick=e=>{e.stopPropagation();startGame()};

/* ===== 사건 No.01: 6개 장으로 이어지는 이야기 ===== */
const MSG_BAD={who:'010-0000-0000',lines:['[○○택배] 안녕하세요.','주소가 틀렸어요.','<b>지금 바로</b> 누르세요!','<u>http://example.com</u>']};
const MSG_OK={who:'아빠',lines:['비가 온대.','우산 챙겨 가.']};
/* 그림 아이콘이 오기 전 임시 SVG (기호는 글꼴 대신 SVG) */
const SVG={
clock:'<svg viewBox="0 0 64 64" width="120" height="120"><circle cx="32" cy="34" r="22" fill="#F1EEE6" stroke="#2B3A55" stroke-width="5"/><path d="M32 22v13l9 6" stroke="#2B3A55" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 14l8-6M50 14l-8-6" stroke="#2B3A55" stroke-width="5" stroke-linecap="round"/></svg>',
heart:'<svg viewBox="0 0 64 64" width="120" height="120"><path d="M32 54S8 40 8 24a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 16-24 30-24 30z" fill="#D9A43A" stroke="#2B3A55" stroke-width="4"/></svg>',
call:'<svg viewBox="0 0 64 64" width="110" height="110"><circle cx="32" cy="32" r="28" fill="#5E8C61" stroke="#10141B" stroke-width="3"/><path d="M22 18c-3 0-5 3-4 6 3 10 10 18 22 22 3 1 6-1 6-4v-5l-8-3-3 4c-5-2-9-6-11-11l4-3-3-8z" fill="#fff"/></svg>',
nocall:'<svg viewBox="0 0 64 64" width="110" height="110"><circle cx="32" cy="32" r="28" fill="#C8554B" stroke="#10141B" stroke-width="3"/><path d="M14 36c10-9 26-9 36 0l-4 6-8-3v-5c-4-1-8-1-12 0v5l-8 3z" fill="#fff"/></svg>',
scare:'<svg viewBox="0 0 64 64" width="72" height="72"><rect x="12" y="6" width="40" height="52" rx="3" fill="#F1EEE6" stroke="#2B3A55" stroke-width="4"/><path d="M20 18h24M20 26h24M20 34h14" stroke="#2B3A55" stroke-width="3"/><circle cx="42" cy="46" r="8" fill="none" stroke="#C8554B" stroke-width="4"/></svg>',
app:'<svg viewBox="0 0 64 64" width="72" height="72"><rect x="16" y="4" width="32" height="56" rx="6" fill="#F1EEE6" stroke="#2B3A55" stroke-width="4"/><path d="M32 16v24M22 30l10 10 10-10" stroke="#4A6FA5" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',
secret:'<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="32" cy="32" r="24" fill="#F1EEE6" stroke="#2B3A55" stroke-width="4"/><path d="M22 40q10 6 20 0" stroke="#2B3A55" stroke-width="4" fill="none"/><rect x="29" y="14" width="7" height="32" rx="3.5" fill="#D9A43A" stroke="#2B3A55" stroke-width="3"/></svg>',
check:'<svg viewBox="0 0 24 24" width="40" height="40"><circle cx="12" cy="12" r="11" fill="#5E8C61"/><path d="M6 12l4 4 8-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'};
const pic=k=>k.startsWith('svg:')?SVG[k.slice(4)]:`<img src="art/${k}.webp" alt="">`;
const C={ /* 보기 카드: 그림 + 짧은 낱말 */
stop:{img:'symbol_stop',w:'멈춰요'},click:{img:'hand_phone',w:'링크 누르기'},reply:{img:'phone',w:'답장하기'},send:{img:'friend_show',w:'친구에게 보내기'},
adult:{img:'symbol_show_adult',w:'어른에게'},stranger:{img:'shadow_call',w:'모르는 사람'},secret:{img:'secret_box',w:'혼자 비밀로'},
hangup:{img:'friend_hangup',w:'전화를 끊어요'},tellcode:{img:'friend_listen',w:'번호를 말해요'},tellinfo:{img:'parcel',w:'이름·주소 말해요',h:'이름·주소<br>말해요'},
adult2:{img:'symbol_show_adult',w:'끊고 어른에게'},install:{img:'ic_install_app',w:'앱을 깔아요'},secret2:{img:'ic_secret',w:'비밀로 해요'}};
const ASK=[
 {id:'when',img:'ic_clock',w:'언제 왔어?',a:'아까 학교 끝나고 왔어요.'},
 {id:'parcel',img:'parcel',w:'택배 시켰어?',a:'아니요, 시킨 택배 없어요!',note:'택배 안 시켰음'},
 {id:'click',img:'ic_tap_link',w:'링크 눌렀어?',a:'아직 안 눌렀어요. 누를 뻔했어요.',note:'링크 아직 안 누름'},
 {id:'food',img:'svg:heart',w:'좋아하는 음식은?',a:'떡볶이요! 그런데 사건이랑은 상관없죠?',lv:'가'}];
/* 2장 돋보기: 휴대폰 화면 안 좌표 (620×450) */
const SPOTS=[
 {id:'num',x:96,y:50,w:300,h:60,note:'모르는 번호',ic:'ic_question'},
 {id:'now',x:20,y:284,w:580,h:76,note:'빨리 하래요',ic:'ic_clock'},
 {id:'link',x:20,y:364,w:580,h:76,note:'모르는 링크',ic:'ic_tap_link'}];
const DECOY=[{id:'time',x:8,y:4,w:110,h:38,say:'시계는 괜찮아요.'},{id:'bat',x:500,y:4,w:110,h:38,say:'배터리는 괜찮아요.'},{id:'hello',x:20,y:124,w:580,h:76,say:'인사는 이상하지 않아요.'}];
const SIGNALS=[
 {id:0,t:'여기는 ○○수사팀입니다.'},
 {id:1,t:'범죄에 쓰였어요. 체포될 수 있어요!',sig:'scare',note:'겁주기'},
 {id:2,t:'휴대폰에 앱을 까세요.',sig:'app',note:'앱 깔래요'},
 {id:3,t:'부모님께도 비밀로 하세요.',sig:'secret',note:'비밀로 하래요'},
 {id:4,t:'하늘 학생 맞지요?'}];
const CALLS={
 1:{who:'모르는 번호',num:'010-0000-0000',voice:{pitch:.6,rate:.95},lines:['○○택배입니다.','주소가 틀려서요.','문자로 보낸 번호 여섯 자리를 불러 주세요.']},
 2:{who:'○○수사팀',num:'02-000-0000',voice:{pitch:.45,rate:1.2},lines:['여기는 ○○수사팀입니다.','하늘 학생 이름으로 된 통장이 범죄에 쓰였어요.','지금 협조하지 않으면 체포될 수 있어요.','휴대폰에 앱을 깔고, 이 일은 부모님께도 비밀로 하세요.']}};
const CHAP={1:'의뢰 듣기',2:'현장 조사',3:'판정',4:'전화가 왔다',5:'보고',6:'정리'};
const FLOW=[
 {ch:1,type:'ask',key:'1장',ask:'하늘이에게 물어봐요. 카드를 눌러요.'},
 {ch:2,type:'search',key:'2장',ask:'돋보기로 비추고, 이상한 곳을 눌러요.'},
 {ch:3,type:'stamp',id:'3-1',msg:MSG_BAD,ask:'이 문자, 괜찮아요? 이상해요?',ans:'bad',clue:[2,3]},
 {ch:3,type:'stamp',id:'3-2',msg:MSG_OK,ask:'아빠가 보낸 문자는 어때요?',ans:'ok',clue:[]},
 {ch:4,type:'ring',call:1,ask:'하늘이에게 전화가 왔어요! 받을까요?'},
 {ch:4,type:'voice',call:1,ask:'스피커로 들어 봐요.'},
 {ch:4,type:'card',id:'4-1',ask:'하늘이는 어떻게 해야 해요?',ans:'hangup',pool:{'다':['hangup','tellcode'],'나':['hangup','tellcode'],'가':['hangup','tellcode','tellinfo']},praise:'잘했어! 번호는 절대 말하면 안 돼.',praiseBy:'chief'},
 {ch:4,type:'pick',key:'4장',skip:['다'],ask:'문자를 보낸 번호와 같은 번호를 찾아 눌러요.',ans:'010-0000-0000',pool:{'다':['010-0000-0000','02-000-0000'],'나':['010-0000-0000','02-000-0000','010-0000-1111'],'가':['010-0000-0000','02-000-0000','010-0000-1111']},note:'같은 번호!'},
 {ch:4,type:'ring',call:2,ask:'또 전화가 왔어요! 이번에는 수사팀이래요.'},
 {ch:4,type:'voice',call:2,ask:'무슨 말을 하는지 들어 봐요.'},
 {ch:4,type:'signals',key:'4장',ask:'이상한 말 세 가지를 찾아 눌러요.'},
 {ch:4,type:'card',id:'4-2',ask:'하늘이는 어떻게 해야 해요?',ans:'adult2',pool:{'다':['adult2','install'],'나':['adult2','install'],'가':['adult2','install','secret2']},praise:'맞아! 끊고 어른에게 말하는 거야.',praiseBy:'chief'},
 {ch:4,type:'chief',ask:'반장님 이야기를 들어 봐요.',lines:['진짜 경찰이나 검찰은 전화로 돈을 달라고 하지 않아.','앱을 깔라거나 비밀로 하라고도 안 해.','무서운 말을 들으면 끊고, 어른에게 말하렴.','걱정되면 어른과 함께 112에 전화해서 물어보면 돼.']},
 {ch:5,type:'card',id:'5-1',ask:'반장님: 이런 문자를 받으면 어떻게 해요?',ans:'stop',pool:{'다':['stop','click'],'나':['stop','click','reply'],'가':['stop','click','reply','send']},praise:'잘 멈췄어!',praiseBy:'chief'},
 {ch:5,type:'card',id:'5-2',ask:'반장님: 누구에게 보여 줘요?',ans:'adult',pool:{'다':['adult','stranger'],'나':['adult','stranger','secret'],'가':['adult','stranger','secret']},praise:'어른에게 보여 주는 거야!',praiseBy:'chief'}];
const NAMES={bad:'이상해요',ok:'괜찮아요'};
const HINT_AT={'다':1,'나':2,'가':3};
let NOTES=[];
function shuffle(a,seed){a=a.slice();let s=seed||7;for(let i=a.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

/* 음성: 사칭범 목소리는 높낮이·빠르기를 바꾼 브라우저 음성(녹음 전 임시) */
function speakSeq(lines,v,onLine,onDone){voStop();const q=VQ;let k=0,ended=false;
const go=()=>{if(ended||q!==VQ)return;if(k>=lines.length){ended=true;onDone&&onDone();return}const t=lines[k];onLine&&onLine(k,t);let fired=false;const nxt=()=>{if(fired)return;fired=true;k++;setTimeout(go,250)};
const f=voFile(t);if(f){const a=new Audio(f);VA=a;a.playbackRate=vRate();a.onended=nxt;a.onerror=nxt;a.play().catch(()=>{tts(t,v,nxt);setTimeout(nxt,600+t.length*170/(S.rate/.75))});return}
tts(t,v,nxt);setTimeout(nxt,600+t.length*170/(S.rate/.75))};go()}

/* ===== 진행 ===== */
let fi=0,cur=null,chShown=0;
function startGame(){mode='game';voStop();show('game');buildAAC();fi=0;chShown=0;NOTES=[];runStep()}
function setQ(text){$('qtext').textContent=text;speak(text)}
function chapterCard(n,cb){const P=$('play');P.innerHTML=`<div class="chap"><div class="n">${n}장</div><div class="t">${CHAP[n]}</div></div>`;$('actTag').textContent=`${n}장 · ${CHAP[n]}`;$('qtext').textContent='';sfxIn();speak(`${n}장, ${CHAP[n]}`);setTimeout(cb,reduce?700:1700)}
function runStep(){const Q=FLOW[fi];say(null);$('nextBtn').style.display='none';
if(Q.ch!==chShown){chShown=Q.ch;chapterCard(Q.ch,()=>buildStep(Q));return}buildStep(Q)}
function nextStep(){fi++;while(fi<FLOW.length&&FLOW[fi].skip&&FLOW[fi].skip.includes(S.level))fi++;if(fi>=FLOW.length){board();return}runStep()}
function phoneHTML(m,x,y,clueIdx,show){return `<div class="phone" style="left:${x}px;top:${y}px"><div class="scr2"><div class="pwho"><i></i>${m.who}</div><div class="bb">${m.lines.map((l,i)=>`<span data-i="${i}" class="${show&&clueIdx.includes(i)?'clue':''}">${l}</span>`).join('<br>')}</div><img class="stampMark" id="stampMark" alt=""></div></div>`}
function nbHTML(list){return `<div id="nb"><div class="lb">탐정 수첩</div>${list.map((t,k)=>`<div class="ln ${NOTES.includes(t)?'on':''}" style="left:${120+k*290}px" data-t="${t}">${t}</div>`).join('')}</div>`}
function buildStep(Q){const lv=S.level,P=$('play');P.innerHTML='';sfxIn();$('actTag').textContent=`${Q.ch}장 · ${CHAP[Q.ch]}`;
cur={Q,wrong:[],help:false,first:null,done:false,taps:0};
if(Q.type==='ask')buildAsk(Q,lv,P);
if(Q.type==='search')buildSearch(Q,lv,P);
if(Q.type==='stamp'){
 P.innerHTML=phoneHTML(Q.msg,120,12,Q.clue,lv==='다')+
 `<button class="ch" data-v="ok" style="left:540px;top:110px;width:300px;height:260px"><img src="art/stamp_green.webp" alt="">괜찮아요</button>
  <button class="ch" data-v="bad" style="left:880px;top:110px;width:300px;height:260px"><img src="art/stamp_red.webp" alt="">이상해요</button>`;
 if(lv==='다'&&Q.id==='3-1')P.querySelector(`.ch[data-v="${Q.ans}"]`).classList.add('spark');
 P.querySelectorAll('.ch').forEach(b=>b.onclick=()=>answer(b.dataset.v,b));}
if(Q.type==='card'){
 const ids=shuffle(Q.pool[lv],fi*7+5),n=ids.length,w=n===4?260:300,gap=n===4?36:60,x0=(1280-(n*w+(n-1)*gap))/2;
 P.innerHTML=ids.map((id,k)=>`<button class="ch" data-v="${id}" style="left:${x0+k*(w+gap)}px;top:104px;width:${w}px;height:266px">${pic(C[id].img)}${C[id].h||C[id].w}</button>`).join('');
 P.querySelectorAll('.ch').forEach(b=>b.onclick=()=>answer(b.dataset.v,b));
 if(lv==='다')P.querySelector(`.ch[data-v="${Q.ans}"]`).classList.add('clue');}
if(Q.type==='pick'){
 const ids=shuffle(Q.pool[lv],fi*3+1);
 P.innerHTML=`<div class="mini"><div class="k">문자를 보낸 번호</div><div class="v">${MSG_BAD.who}</div></div>`+ids.map((id,k)=>`<button class="part" data-v="${id}" style="left:560px;top:${10+k*118}px;width:560px;height:104px"><span>${id}</span></button>`).join('')+nbHTML([Q.note]);
 P.querySelectorAll('.part').forEach(b=>b.onclick=()=>answer(b.dataset.v,b));
 if(lv==='다')P.querySelector(`.part[data-v="${Q.ans}"]`).classList.add('clue');}
if(Q.type==='ring')buildRing(Q,lv,P);
if(Q.type==='voice')buildVoice(Q,lv,P);
if(Q.type==='signals')buildSignals(Q,lv,P);
if(Q.type==='chief')buildChief(Q,lv,P);
if(Q.type!=='voice'&&Q.type!=='chief')setTimeout(()=>setQ(Q.ask),reduce?0:350);
}
function infoDone(msg,kind){cur.done=true;S.log.push({key:cur.Q.key,info:true,taps:cur.taps,help:cur.help});if(msg)say(kind||'happy',msg);sfxOk();$('nextBtn').style.display='block'}

/* 1장 질문 카드: 틀린 질문 없음 */
function buildAsk(Q,lv,P){const list=ASK.filter(a=>!a.lv||a.lv===lv),n=list.length,w=n===4?200:220,gap=24,x0=1256-(n*w+(n-1)*gap);
P.innerHTML=`<img class="hn" id="hn" src="art/friend_show.webp" alt="">`+list.map((a,k)=>`<button class="ch ask" data-v="${a.id}" style="left:${x0+k*(w+gap)}px;top:16px;width:${w}px;height:224px">${pic(a.img)}<span>${a.w}</span></button>`).join('')+
`<div class="hbub" id="hbub"></div>`+nbHTML(ASK.filter(a=>a.note).map(a=>a.note));
const seen=new Set();
P.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{const a=ASK.find(x=>x.id===b.dataset.v);cur.taps++;b.classList.add('seen');const hb=$('hbub');hb.textContent=a.a;hb.classList.add('on');$('hn').src='art/'+(a.id==='parcel'?'friend_worried':'friend_show')+'.webp';
 speak('하늘: '+a.a);if(a.note&&!NOTES.includes(a.note)){NOTES.push(a.note);writeNote(a.note)}seen.add(a.id);
 if(seen.size===list.length&&!cur.done)setTimeout(()=>{infoDone(null);$('hbub').textContent='정보를 모았어요! 하늘이는 택배를 시키지 않았어요.';speak('정보를 모았어요! 하늘이는 택배를 시키지 않았어요.')},reduce?200:2600)});
cur.hint=()=>{const b=[...P.querySelectorAll('.ch')].find(x=>!x.classList.contains('seen'));if(b)b.classList.add('hint')}}

/* 2장 돋보기 탐색: 누르면 돋보기가 그 자리로, 끌어도 됨 */
function buildSearch(Q,lv,P){
P.innerHTML=`<div class="want">${SPOTS.map(s=>`<div class="w" id="w_${s.id}">${pic(s.ic)}<span>${s.note}</span></div>`).join('')}</div>
<div class="sph" id="sph"><div class="sb"><span>9:41</span><span class="bat"><i></i></span></div>
<div class="sh"><i></i><b>010-0000-0000</b></div>
${MSG_BAD.lines.map((l,i)=>`<div class="sl" style="top:${124+i*80}px">${l}</div>`).join('')}
${SPOTS.map(s=>`<div class="spot ${lv==='다'?'glow':''}" id="sp_${s.id}" style="left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px"></div>`).join('')}
<svg class="rings" id="rings" viewBox="0 0 620 450"></svg><div class="dark" id="dark"></div><div class="lens" id="lens"></div></div>
<img class="hs" id="hs" src="${hero('search')}" alt="">`;
const ph=$('sph'),dark=$('dark'),lens=$('lens'),found=new Set();let pos=[310,225],drag=false,start=null,inLens=false,moved=0;
const put=(p,anim)=>{pos=p;lens.style.transition='none';lens.style.left=(p[0]-110)+'px';lens.style.top=(p[1]-110)+'px';dark.style.setProperty('--mx',p[0]+'px');dark.style.setProperty('--my',p[1]+'px')};
put(pos,false);
const loc=e=>{const r=ph.getBoundingClientRect(),k=r.width/620;return [Math.max(0,Math.min(620,(e.clientX-r.left)/k)),Math.max(0,Math.min(450,(e.clientY-r.top)/k))]};
const near=(p,s,m)=>p[0]>s.x-m&&p[0]<s.x+s.w+m&&p[1]>s.y-m&&p[1]<s.y+s.h+m;
const check=p=>{cur.taps++;const s=SPOTS.find(s=>!found.has(s.id)&&near(p,s,18));
 if(s){found.add(s.id);ring(s);$('w_'+s.id).classList.add('got');$('sp_'+s.id).classList.remove('glow','hint');sfxOk();if(!NOTES.includes(s.note))NOTES.push(s.note);speak(s.note+'!');
  if(found.size===SPOTS.length&&!cur.done){clearTimeout(cur.t);$('hs').src=hero('found');ph.classList.add('done');setTimeout(()=>infoDone('단서 세 개를 모두 찾았어요!','found'),reduce?200:900)}return}
 const d=DECOY.find(d=>near(p,d,6));if(SPOTS.some(s=>near(p,s,18)))return;if(d)say('thinking',d.say);else say('thinking','여기는 아니에요. 다른 곳을 비춰 봐요.')};
const ring=s=>{const e=document.createElementNS('http://www.w3.org/2000/svg','ellipse');e.setAttribute('cx',s.x+s.w/2);e.setAttribute('cy',s.y+s.h/2);e.setAttribute('rx',s.w/2+14);e.setAttribute('ry',s.h/2+12);e.setAttribute('class','pen');$('rings').appendChild(e);if(!reduce){const L=e.getTotalLength();e.style.strokeDasharray=L;e.style.strokeDashoffset=L;e.getBoundingClientRect();e.style.transition='stroke-dashoffset .6s';e.style.strokeDashoffset=0}};
/* 돋보기는 옮기기만 한다. 돋보기 안을 한 번 더 눌러야 찾은 것으로 친다(선생님 요청, 12-16). */
ph.onpointerdown=e=>{drag=true;try{ph.setPointerCapture(e.pointerId)}catch(_){};const p=loc(e);start=p;moved=0;inLens=Math.hypot(p[0]-pos[0],p[1]-pos[1])<=100;if(!inLens)put(p,true)};
ph.onpointermove=e=>{if(!drag)return;const p=loc(e);moved=Math.max(moved,Math.hypot(p[0]-start[0],p[1]-start[1]));if(!inLens||moved>12)put(p,false)};
ph.onpointerup=e=>{if(!drag)return;drag=false;if(inLens&&moved<=12)check(loc(e))};
ph.onpointercancel=ph.onlostpointercapture=()=>{drag=false};
cur.hint=()=>{const s=SPOTS.find(s=>!found.has(s.id));if(s)$('sp_'+s.id).classList.add('hint','glow')};
if(lv==='나')cur.t=setTimeout(()=>{if(!cur.done)cur.hint()},30000)}

/* 4장 전화 */
function phoneCall(c,state){return `<div class="cph"><div class="cw">${c.who}</div><div class="cn">${c.num}</div><div class="cs">${state}</div><div class="av"></div></div>`}
function buildRing(Q,lv,P){const c=CALLS[Q.call];
P.innerHTML=`<div class="ringwrap ${reduce?'':'shake'}">${phoneCall(c,'전화가 왔어요')}</div><img class="hn2" src="art/friend_ring.webp" alt="">`+
(Q.call===1?`<button class="ch" data-v="yes" style="left:820px;top:60px;width:200px;height:250px">${SVG.call}받아요</button><button class="ch" data-v="no" style="left:1050px;top:60px;width:200px;height:250px">${SVG.nocall}안 받아요</button>`:'');
if(Q.call===1)P.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{if(cur.done)return;cur.done=true;cur.taps++;b.classList.add('ok');S.log.push({key:'4장 받기',info:true,pick:b.dataset.v==='yes'?'받아요':'안 받아요'});
 say('happy',b.dataset.v==='yes'?'받아 볼게요. 정보만 주지 않으면 돼요.':'받지 않아도 괜찮아요! 연습으로 들어 볼게요.');$('nextBtn').style.display='block'});
else setTimeout(()=>$('nextBtn').style.display='block',reduce?0:1200)}
function buildVoice(Q,lv,P){const c=CALLS[Q.call];$('qtext').textContent=Q.ask;
P.innerHTML=phoneCall(c,'통화 중 · 스피커')+`<img class="shd" src="art/${Q.call===2?'scam_officer':'scam_courier'}.webp" alt=""><div class="vbub" id="vbub"></div><img class="hn3" src="art/${Q.call===2?'friend_uneasy':'friend_listen'}.webp" alt=""><button class="btnS" id="replay">다시 듣기</button>`;
const play=()=>{$('vbub').innerHTML='';speakSeq(c.lines,c.voice,(k,t)=>{$('vbub').insertAdjacentHTML('beforeend',`<p>${t}</p>`)},()=>{if(!cur.done){cur.done=true;$('nextBtn').style.display='block'}})};
$('replay').onclick=play;setTimeout(play,reduce?0:500)}
function buildSignals(Q,lv,P){const list=lv==='다'?SIGNALS.filter(s=>s.sig||s.id===0):SIGNALS;
const pos=[[24,10],[652,10],[24,120],[652,120],[338,230]];
P.innerHTML=`<img class="shd2" src="art/shadow_call.webp" alt="">`+shuffle(list,9).map((s,k)=>`<button class="part sg" data-v="${s.id}" style="left:${pos[k][0]}px;top:${pos[k][1]}px;width:604px;height:100px"><span>${s.t}</span></button>`).join('')+nbHTML(SIGNALS.filter(s=>s.note).map(s=>s.note));
const got=new Set();
P.querySelectorAll('.sg').forEach(b=>b.onclick=()=>{if(cur.done)return;const s=SIGNALS.find(x=>x.id===+b.dataset.v);cur.taps++;
 if(!s.sig){say('thinking','이 말은 이상하지 않아요.');return}
 if(got.has(s.id))return;got.add(s.id);b.classList.add('ok');b.insertAdjacentHTML('afterbegin',`<em><img src="art/${{scare:'ic_fake_doc',app:'ic_install_app',secret:'ic_secret'}[s.sig]}.webp" alt=""></em>`);sfxOk();if(!NOTES.includes(s.note)){NOTES.push(s.note);writeNote(s.note)}speak(s.note);
 if(got.size===3)setTimeout(()=>infoDone('이상한 말 세 가지를 다 찾았어요!','found'),reduce?200:1800)});
cur.hint=()=>{const b=[...P.querySelectorAll('.sg')].find(x=>SIGNALS.find(s=>s.id===+x.dataset.v).sig&&!x.classList.contains('ok'));if(b)b.classList.add('hint')}}
function buildChief(Q,lv,P){$('qtext').textContent=Q.ask;
P.innerHTML=`<img class="chf" src="art/chief_explain.webp" alt=""><div class="cbub" id="cbub"></div><img class="hn4" src="art/friend_relief.webp" alt="">`;
speakSeq(Q.lines,{pitch:.9,rate:1},(k,t)=>{$('cbub').insertAdjacentHTML('beforeend',`<p>${t}</p>`)},()=>{if(!cur.done){cur.done=true;$('nextBtn').style.display='block'}})}

/* ===== 채점하는 장면(첫 시도 기준) ===== */
function okWhy(){const P=$('play');P.querySelectorAll('.ch').forEach(b=>b.style.visibility='hidden');
P.insertAdjacentHTML('beforeend',`<div class="why"><div class="t">괜찮은 까닭</div>
<div class="r"><img src="art/phone.webp" alt="">아빠 번호예요</div>
<div class="r"><span class="no"><img src="art/ic_tap_link.webp" alt=""></span>링크가 없어요</div>
<div class="r"><span class="no"><img src="art/symbol_secret_box.webp" alt=""></span>정보를 안 물어요</div>
<div class="r q"><img src="art/hand_phone.webp" alt="">아빠에게 전화해 봐요</div></div>`);
say('chief','괜찮은 문자야!');setTimeout(()=>speak('아빠 번호이고, 링크도 없고, 내 정보도 묻지 않아. 그래도 헷갈리면 아빠에게 직접 전화해서 물어보렴.'),1600)}
function nameOf(v){const Q=cur.Q;if(Q.type==='stamp')return NAMES[v];if(Q.type==='pick')return v;return C[v].w}
function answer(v,el){if(cur.done)return;const Q=cur.Q,lv=S.level;cur.taps++;
if(v===Q.ans){cur.done=true;if(cur.first===null)cur.first=true;el.classList.add('ok');el.classList.remove('hint','spark');sfxOk();
 document.querySelectorAll('#play .ch,#play .part').forEach(b=>{if(b!==el)b.classList.add('dim')});
 if(lv==='가'||lv==='나')document.querySelectorAll('#play .phone span').forEach(s=>{if(Q.clue&&Q.clue.includes(+s.dataset.i))s.classList.add('clue')});
 if(Q.type==='pick'){if(!NOTES.includes(Q.note)){NOTES.push(Q.note);writeNote(Q.note)}S.log.push({key:Q.key+' 번호',info:true,taps:cur.taps,help:cur.help});say('found','같은 번호예요! 문자 보낸 사람이 전화했어요.')}
 else{record();
 if(Q.type==='stamp'){const m=$('stampMark');m.src='art/'+(v==='bad'?'stamp_red':'stamp_green')+'.webp';requestAnimationFrame(()=>m.classList.add('on'));if(v==='bad')say('happy','맞아요! 이상한 문자예요.');else okWhy()}
 if(Q.type==='card')say(Q.praiseBy||'happy',Q.praise)}
 $('nextBtn').style.display='block';return}
/* 오답: 실패 화면 없음 */
if(cur.first===null)cur.first=false;const nm=nameOf(v);if(!cur.wrong.includes(nm))cur.wrong.push(nm);
el.classList.add('nope');setTimeout(()=>el.classList.remove('nope'),420);
say(Q.ch===4?'friend':'thinking',Q.ch===4?'앗, 잠깐! 다시 생각해 볼게요.':'다시 해 볼까요?');
if(lv==='나'&&cur.wrong.length===1)showClue();
if(cur.wrong.length>=HINT_AT[lv])giveHint(false)}
function showClue(){const Q=cur.Q;document.querySelectorAll('#play .phone span').forEach(s=>{if(Q.clue&&Q.clue.includes(+s.dataset.i))s.classList.add('clue')});const t=document.querySelector(`#play [data-v="${Q.ans}"]`);if(Q.type!=='stamp'&&t)t.classList.add('clue')}
function giveHint(byAAC){if(!cur||cur.done)return;cur.help=true;if(cur.hint){cur.hint();speak('여기를 봐요.');return}const Q=cur.Q;showClue();const t=document.querySelector(`#play [data-v="${Q.ans}"]`);if(t)t.classList.add('hint');speak('여기를 봐요.')}
function writeNote(t){const ln=document.querySelector(`#nb .ln[data-t="${t}"]`);if(!ln)return;const k=[...ln.parentNode.querySelectorAll('.ln')].indexOf(ln);
const nb=$('nb').getBoundingClientRect(),r=R.getBoundingClientRect(),sc=r.width/1280;
const x=(nb.left-r.left)/sc+120+k*290,y=(nb.top-r.top)/sc+80,hand=$('hand');
if(reduce){ln.classList.add('on');return}
hand.style.transition='none';hand.style.left='1400px';hand.style.top='760px';hand.getBoundingClientRect();
hand.style.transition='left .5s,top .5s';hand.style.left=x+'px';hand.style.top=(y-36)+'px';
setTimeout(()=>{ln.classList.add('on');hand.style.transition='left 1.6s linear,top .3s';hand.style.left=(x+230)+'px'},520);
setTimeout(()=>{hand.style.transition='left .6s,top .6s';hand.style.left='1400px';hand.style.top='760px'},2250)}
function record(){S.log.push({key:cur.Q.id,ask:cur.Q.ask,first:cur.first,wrong:cur.wrong.slice(),help:cur.help})}
function say(kind,text){const s=$('say');if(!kind){s.classList.remove('on');return}
$('sayImg').src=kind==='chief'?'art/chief_praise.webp':kind==='friend'?'art/friend_uneasy.webp':kind==='found'?hero('found'):hero(kind);$('sayB').textContent=text;s.classList.add('on');speak(text);
const tk=s.dataset.tk=String(Date.now());/* 말풍선이 질문 줄을 오래 가리지 않게 잠시 뒤 숨김 */
if(kind==='thinking'||kind==='friend')setTimeout(()=>{if(s.dataset.tk===tk&&(!cur||!cur.done))s.classList.remove('on')},1800);else setTimeout(()=>{if(s.dataset.tk===tk)s.classList.remove('on')},5000)}
$('nextBtn').onclick=nextStep;
$('spk').onclick=()=>speak($('qtext').textContent);

/* ===== AAC 줄 ===== */
const AAC=[['yes','네'],['no','아니에요'],['again','다시'],['help','도와주세요'],['rest','쉬고 싶어요'],['stop','그만할래요']];
function buildAAC(){$('aac').innerHTML=AAC.map(([k,w])=>`<button data-k="${k}"><img src="art/aac_${k}.webp" alt="">${w}</button>`).join('');
$('aac').querySelectorAll('button').forEach(b=>b.onclick=()=>aac(b.dataset.k,b.textContent.trim()))}
function aac(k,w){S.log.push({aac:w,at:cur?cur.Q.ch+'장':''});
if(k==='yes'||k==='no'){speak(w);flash(w+'!','말하기만 해요. 답으로 채점하지 않아요.');return}
if(k==='again'){speak($('qtext').textContent);return}
if(k==='help'){speak('도와주세요');if(cur&&!cur.done){S.help++;giveHint(true)}else if(boardState){boardHint()}return}
if(k==='rest'){speak('쉬고 싶어요');overlay(`<div class="card"><img src="art/aac_rest.webp" style="height:200px" alt=""><h2>잠깐 쉬어요</h2><div class="row"><button id="ovOk">다시 할래요</button></div></div>`,()=>{$('ovOk').onclick=closeOv});return}
if(k==='stop'){speak('그만할래요');overlay(`<div class="card"><img src="art/aac_stop.webp" style="height:180px" alt=""><h2>그만할까요?</h2><p style="margin:0;font-size:24px">선생님이 확인해 주세요.</p><div class="row"><button id="ovGo">계속하기</button><button id="ovEnd">저장하고 끝내기</button></div></div>`,()=>{$('ovGo').onclick=closeOv;$('ovEnd').onclick=()=>{save(true);closeOv();reset()}});}}
function flash(big,small){overlay(`<div class="card"><h2 style="font-size:80px">${big}</h2><p style="margin:0;font-size:22px;color:#56657B">${small}</p></div>`);setTimeout(closeOv,1800)}
function overlay(html,fn){const o=$('ovl');o.innerHTML=html;o.style.display='flex';if(fn)fn()}
function closeOv(){$('ovl').style.display='none';$('ovl').innerHTML=''}

/* ===== 사건 정리판 ===== */
let boardState=null;const NCLUE=4;
function board(){say(null);chapterCard(6,board2)}
function board2(){say(null);$('nextBtn').style.display='none';
const P=$('play');P.innerHTML=`<div class="board" id="bd"></div><svg id="str" viewBox="0 0 1252 480" style="position:absolute;left:24px;top:10px;width:1252px;height:480px;pointer-events:none;z-index:6"></svg><div id="pins" style="position:absolute;left:24px;top:10px;width:1252px;height:480px;pointer-events:none;z-index:7"></div>`;
const CARDS=[{id:'c',x:610,y:110,r:-1.5,img:'scam_courier',cap:'누가 했을까?',bg:'#2B3A55'},{id:'a',x:20,y:20,r:-5,img:'phone',cap:'모르는 링크',clue:1},{id:'b',x:300,y:250,r:4,img:'hand_phone',cap:'빨리 하래요',clue:1},(S.level==='다'?{id:'d',x:330,y:12,r:3,img:'symbol_secret_box',cap:'번호 달래요',clue:1,bg:'#F1EEE6'}:{id:'d',x:330,y:12,r:3,img:'symbol_unusual',cap:'같은 번호',clue:1,bg:'#F1EEE6'}),{id:'f',x:30,y:258,r:-3,img:'scam_officer',cap:'수사관인 척',clue:1,bg:'#2B3A55'},{id:'e',x:990,y:150,r:-3,img:'symbol_show_adult',cap:'어른에게',fin:1,bg:'#F1EEE6'}];
boardState={CARDS,sel:null,done:new Set(),el:{},pin:{}};const B=boardState;
CARDS.forEach(c=>{const d=document.createElement('button');d.className='pol';d.style.cssText=`left:${c.x}px;top:${c.y}px;transform:rotate(${c.r}deg)`;d.innerHTML=`<div class="ph" style="background:${c.bg||'#C9D1DB'}"><img src="art/${c.img}.webp" alt=""></div><div class="cp">${c.cap}</div>`;d.onclick=()=>btap(c);$('bd').appendChild(d);B.el[c.id]=d;
const pi=document.createElement('img');pi.className='pinimg';const [px,py]=bpin(c);pi.style.left=(px-20)+'px';pi.style.top=(py-20)+'px';pi.alt='';$('pins').appendChild(pi);B.pin[c.id]=pi});
bpins();$('actTag').textContent='6장 · 정리';setQ('단서를 누르고, 가운데 사진을 눌러 실로 이어요.')}
function bpin(c){return [c.x+106,c.y+6]}
function bpins(){const B=boardState;B.CARDS.forEach(c=>{let f=(c.id==='b')?'pin_red_tilt':'pin_red';if(c.fin&&!B.done.has('e'))f='pin_cream';if(B.sel===c.id)f='pin_yellow';B.pin[c.id].src='art/'+f+'.webp'})}
function bstring(a,b){const [x1,y1]=bpin(a),[x2,y2]=bpin(b);const len=Math.hypot(x2-x1,y2-y1),mx=(x1+x2)/2,my=(y1+y2)/2+Math.min(60,len*.12);const NS2='http://www.w3.org/2000/svg';const d=`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`;const g=document.createElementNS(NS2,'g');
const mk=at=>{const p=document.createElementNS(NS2,'path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke-linecap','round');for(const k in at)p.setAttribute(k,at[k]);g.appendChild(p);return p};
const sh=mk({stroke:'rgba(30,18,10,.38)','stroke-width':3,filter:'url(#sblur)',transform:'translate(4 9)'}),th=mk({stroke:'#A8382F','stroke-width':2.2});mk({stroke:'#E58A80','stroke-width':.9,'stroke-dasharray':'3 4'});$('str').appendChild(g);
if(!reduce)[sh,th].forEach(p=>{const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.getBoundingClientRect();p.style.transition='stroke-dashoffset .7s ease-out';p.style.strokeDashoffset=0})}
function btap(c){const B=boardState;speak(c.cap);
if(c.fin){if(B.done.size<NCLUE||B.done.has('e'))return;bstring(B.CARDS[0],c);B.done.add('e');B.el.e.classList.remove('wait');B.el.e.classList.add('done');sfxOk();bpins();setTimeout(ending,reduce?300:1100);return}
if(c.id==='c'){if(B.sel&&B.sel!=='c')blink(B.sel);else{B.sel='c';B.el.c.classList.add('sel')}bpins();return}
if(B.done.has(c.id))return;if(B.sel==='c'){blink(c.id);bpins();return}
Object.values(B.el).forEach(n=>n.classList.remove('sel'));B.sel=c.id;B.el[c.id].classList.add('sel');bpins()}
function blink(id){const B=boardState,c=B.CARDS.find(k=>k.id===id);Object.values(B.el).forEach(n=>n.classList.remove('sel','hint'));B.sel=null;if(!c||!c.clue||B.done.has(id))return;bstring(c,B.CARDS[0]);B.done.add(id);B.el[id].classList.add('done');sfxOk();if(B.done.size===NCLUE){B.el.e.classList.add('wait');const easy=S.level==='다';B.el.c.querySelector('.cp').textContent=easy?'정보 도둑!':'같은 사람!';B.el.c.querySelector('img').src='art/scam_two_roles.webp';say('found',easy?'문자도 전화도 내 번호를 달라고 했어요. 내 정보는 주지 않아요!':'문자도 전화도 같은 사람이 한 일이에요!');setTimeout(()=>speak('이제 어른에게 사진을 눌러요.'),2200)}}
function boardHint(){const B=boardState;const n=B.CARDS.find(c=>c.clue&&!B.done.has(c.id));if(n){B.el[n.id].classList.add('hint');speak('이 사진을 누르고, 가운데 사진을 눌러요.')}}

/* ===== 엔딩 → 학생 결과 ===== */
function ending(){boardState=null;say(null);save(false);$('actTag').textContent='사건 해결';$('qtext').textContent='사건 No.01 해결!';
const P=$('play');P.innerHTML=`<div style="position:absolute;inset:0;background:#D9A43A;overflow:hidden">${speed(640,240,200,110,'rgba(16,20,27,.55)').replace('class="lines"','class="lines" style="opacity:1;transform:none"')}
<img src="art/friend_happy.webp" style="position:absolute;left:70px;top:150px;height:330px">
<img src="${hero('happy')}" style="position:absolute;left:470px;top:140px;height:340px">
<img src="art/chief_praise.webp" style="position:absolute;left:880px;top:140px;height:340px">
<div class="bub" style="left:30px;top:24px;width:330px;font-size:30px;opacity:1;transform:none">고마워요! 링크도 안 누르고<br>번호도 안 알려 줬어요.</div>
<div class="bub" style="left:820px;top:18px;width:400px;font-size:30px;opacity:1;transform:none;--tx:40%">멈추고, 내 정보는 지키고,<br>어른에게! 훌륭한 탐정이야.</div></div>`;
speak('사건 해결! 고마워요! 링크도 안 누르고, 번호도 안 알려 줬어요.');sfxOk();
$('nextBtn').style.display='block';$('nextBtn').textContent='결과 보기 ▶';$('nextBtn').onclick=result}
function result(){$('nextBtn').style.display='none';$('qtext').textContent='오늘 찾은 것';
$('play').innerHTML=`<div class="center" style="position:absolute;inset:0"><div class="badges"><div><img src="art/badge_find.webp" alt="">단서 ${NOTES.length}개</div><div><img src="art/badge_stop.webp" alt="">멈췄어요</div><div><img src="art/badge_protect.webp" alt="">정보 지킴</div><div><img src="art/badge_ask.webp" alt="">어른에게</div></div>
<div style="display:flex;gap:30px;align-items:center"><button class="btnY" id="again2">처음 화면으로 ▶</button>${wsA('wsEnd','학습지 받기')}</div></div>`;
speak('오늘 찾은 것. 멈추고, 내 정보를 지키고, 어른에게 말했어요.');$('again2').onclick=reset}
function reset(){closeOv();mode='';NOTES=[];boardState=null;cur=null;$('nextBtn').textContent='다음 ▶';$('nextBtn').onclick=nextStep;
$('paperUp').style.transform='';$('deskCam').style.transform='';['deskCap','deskHero'].forEach(i=>$(i).style.opacity=1);$('whiteout').style.opacity=0;$('ttl').classList.remove('on');show('title')}

/* ===== 기록(localStorage에만) · 선생님 메뉴 ===== */
const KEY='casefile-proto-results';
/* 학습지: 선생님 아티팩트(인쇄·PDF). 실제 게임에서는 같은 파일을 함께 넣는다 */
const WS_URL='https://claude.ai/artifact/9Mrx2ga7TB22QLS7kpNsHn';const wsA=(id,t)=>`<a class="btnW" id="${id}" href="${WS_URL}" target="_blank" rel="noopener">${t}</a>`;
function save(stopped){const all=JSON.parse(localStorage.getItem(KEY)||'[]');all.push({lv:S.level,hero:H,at:(S.startedAt||new Date()).toLocaleString('ko-KR'),stopped,log:S.log.filter(x=>!x.aac),aac:S.log.filter(x=>x.aac).map(x=>x.aac)});localStorage.setItem(KEY,JSON.stringify(all))}
function teacher(){const all=JSON.parse(localStorage.getItem(KEY)||'[]');const qs=['1장','2장','3-1','3-2','4-1','4장 번호','4장','4-2','5-1','5-2'];
const cell=(r,q)=>{const e=r.log.find(x=>x.key===q);if(!e)return'<td>-</td>';if(e.info)return`<td>찾음${e.help?' · 도움':''}<div class="wrongs">${e.taps}번 누름</div></td>`;return`<td>${e.first?'○':'다시'}${e.help?' · 도움':''}${e.wrong.length?`<div class="wrongs">${e.wrong.join(', ')}</div>`:''}</td>`};
const rows=all.slice(-12).reverse().map(r=>`<tr><td>${r.hero==='hero2'?'보라':'설록'}</td><td>${r.lv}</td><td>${r.at}${r.stopped?'<br>(중간에 끝냄)':''}</td>${qs.map(q=>cell(r,q)).join('')}<td>${r.aac.join(', ')||'-'}</td></tr>`).join('');
overlay(`<div class="card" style="max-height:660px;overflow:auto"><h2>선생님 메뉴</h2>
<div class="row"><span style="font-size:24px;font-weight:700;color:#2B3A55">단계</span>${['다','나','가'].map(l=>`<button class="tLv ${S.level===l?'on':''}" data-l="${l}">${l}${l==='다'?' 기초':l==='가'?' 도전':''}</button>`).join('')}</div>
<p style="margin:0;font-size:18px;color:#56657B">바꾼 단계는 다음 문제부터 적용돼요. 처음 값은 가(도전)예요.</p>
<div class="row"><button id="tRm" class="${reduce?'on':''}">움직임 줄이기 ${reduce?'켬':'끔'}</button><button id="tSnd" class="${S.sound?'on':''}">효과음 ${S.sound?'켬':'끔'}</button>
<button id="tRate">말 빠르기: ${S.rate<.8?'느리게':S.rate<.95?'보통':'빠르게'}</button></div>
<table class="res"><tr><th>탐정</th><th>단계</th><th>때</th>${qs.map(q=>`<th>${q}</th>`).join('')}<th>AAC</th></tr>${rows||'<tr><td colspan="14">아직 기록이 없어요</td></tr>'}</table>
<p style="margin:0;font-size:18px;color:#56657B">반 전체 기록(한 판마다) · ○ = 첫 시도에 맞힘 · 다시 = 첫 시도에 틀림(아래는 고른 오답) · 도움 = 힌트를 받음 · 찾음 = 정보 수집 장면(채점&nbsp;안&nbsp;함). 기록은 이 기기에만 저장돼요.</p>
<div class="row">${wsA('wsSet','학습지 (인쇄·PDF)')}</div>
<div class="row"><button id="tClr">기록 지우기</button><button id="tHome">처음 화면</button><button id="tX">닫기</button></div></div>`,()=>{
document.querySelectorAll('.tLv').forEach(b=>b.onclick=()=>{S.level=b.dataset.l;lvBadge();teacher()});$('tRm').onclick=()=>{setReduce(!reduce);teacher()};$('tSnd').onclick=()=>{S.sound=!S.sound;teacher()};$('tRate').onclick=()=>{S.rate=S.rate<.8?.9:S.rate<.95?1.05:.75;speak('말 빠르기');teacher()};
$('tClr').onclick=()=>{localStorage.removeItem(KEY);teacher()};$('tHome').onclick=()=>{closeOv();reset();show('title')};$('tX').onclick=closeOv})}
$('wsTitle')&&($('wsTitle').href=WS_URL);
function lvBadge(){$('lvb').textContent=S.level}lvBadge();$('gear').onclick=teacher;addEventListener('keydown',e=>{if(e.key==='Escape'){if($('ovl').style.display==='flex')closeOv();else teacher()}});
