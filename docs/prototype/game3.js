/* ===================================================================
   사건 No.03 「수상한 엄마의 전화」 (12-18 시험판, docs/cases/case-03.md)
   녹음이 오기 전에는 브라우저 음성(높낮이만 바꿈)으로 읽는다.
   =================================================================== */
const NEWNUM='010-0000-1234',MOMNUM='010-0000-5678',AUNTNUM='010-0000-7890';
/* 사람별 임시 목소리(녹음 전). 녹음이 오면 voice/에서 '3|사람:문장' 키를 먼저 찾는다 */
const V3={chf:{pitch:.8,rate:.95},jun:{pitch:1.15,rate:1},mom:{pitch:1.3,rate:1},aunt:{pitch:1.5,rate:1.05},gma:{pitch:1.05,rate:.85},nae:{pitch:1.4,rate:1.02},min:{pitch:1.05,rate:1},mmom:{pitch:1.25,rate:.98},bnk:{pitch:1.1,rate:1.05}};
const WHO3=w=>({chf:'반장님',jun:'준호',mom:'엄마',fmom:'엄마 목소리',aunt:'이모',faunt:'영상 속 이모',gma:'할머니',mach:'흉내 기계',nae:'나래',min:'민재',mmom:'민재 엄마',bnk:'은행 직원',dp:'딥페이커',det:H==='hero'?'설록 탐정':'보라 탐정'}[w]||'');
function sp3(who,text,done){const w=who==='fmom'?'mom':who==='faunt'?'aunt':who;const e=VO[CASE+'|'+w+':'+voKey(text)]||VO['3|'+w+':'+voKey(text)];
 if(e){const id=e[H]||e['*'];if(id){voStop();voPlay(['voice/'+id+'.mp3'],done);return}}
 if(!w||w==='nar'||w==='det'||w==='dp')speak(text,done);else speakSeq([text],V3[w],null,done)}
/* 여러 사람이 차례로 말하기. 장면을 떠나면 멈춤 */
function seq3(lines,onLine,onDone){const tok=cur;let k=0;const go=()=>{if(cur!==tok)return;if(k>=lines.length){onDone&&onDone();return}const [w,t]=lines[k++];onLine&&onLine(w,t);sp3(w,t,()=>setTimeout(go,220))};go()}
const tbSet=(id,w,t)=>{const e=$(id);if(!e)return;e.innerHTML=(WHO3(w)?`<span class="who">${WHO3(w)}</span>`:'')+t;e.classList.add('on')};
const showNext=()=>{$('nextBtn').style.display='block'};
const hideNext=()=>{$('nextBtn').style.display='none'};
/* 질문 줄에는 짧게 보이고, 소리는 대본 문장 그대로 */
const setQ3=(show,said)=>{$('qtext').textContent=show;speak(said||show)};

/* 그림 기호(글꼴 대신 SVG) */
Object.assign(SVG,{
banana:'<svg viewBox="0 0 64 64" width="110" height="110"><path d="M12 14c4 22 18 36 40 36l2-6C36 42 24 30 20 12Z" fill="#E9C46A" stroke="#2B3A55" stroke-width="4" stroke-linejoin="round"/><path d="M12 14l8-2" stroke="#6B4A2A" stroke-width="5" stroke-linecap="round"/></svg>',
cat:'<svg viewBox="0 0 64 64" width="110" height="110"><path d="M14 24l2-16 12 10h8l12-10 2 16" fill="#E89A4A" stroke="#2B3A55" stroke-width="4" stroke-linejoin="round"/><ellipse cx="32" cy="36" rx="20" ry="18" fill="#E89A4A" stroke="#2B3A55" stroke-width="4"/><circle cx="25" cy="34" r="3" fill="#2B3A55"/><circle cx="39" cy="34" r="3" fill="#2B3A55"/><path d="M28 42l4 3 4-3" stroke="#2B3A55" stroke-width="3" fill="none"/></svg>',
snack:'<svg viewBox="0 0 64 64" width="110" height="110"><path d="M16 24h32l-4 32H20Z" fill="#E88AA0" stroke="#2B3A55" stroke-width="4" stroke-linejoin="round"/><circle cx="32" cy="18" r="10" fill="#F1EEE6" stroke="#2B3A55" stroke-width="4"/><path d="M22 34h20" stroke="#fff" stroke-width="4"/></svg>',
umb:'<svg viewBox="0 0 64 64" width="110" height="110"><path d="M6 32a26 22 0 0 1 52 0Z" fill="#4A6FA5" stroke="#2B3A55" stroke-width="4" stroke-linejoin="round"/><path d="M32 32v18a6 6 0 0 1-12 0" fill="none" stroke="#2B3A55" stroke-width="4" stroke-linecap="round"/></svg>',
qcard:'<svg viewBox="0 0 64 64" width="120" height="120"><rect x="10" y="6" width="44" height="52" rx="6" fill="#9AA3AF" stroke="#2B3A55" stroke-width="4"/><text x="32" y="46" text-anchor="middle" font-size="38" font-family="Black Han Sans" fill="#F1EEE6">?</text></svg>',
lock:'<svg viewBox="0 0 64 64" width="44" height="44"><rect x="14" y="28" width="36" height="28" rx="5" fill="#D9A43A" stroke="#2B3A55" stroke-width="4"/><path d="M22 28v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#2B3A55" stroke-width="5"/></svg>',
shh:'<svg viewBox="0 0 64 64" width="120" height="120"><circle cx="32" cy="32" r="26" fill="#F3D2B5" stroke="#2B3A55" stroke-width="4"/><circle cx="24" cy="26" r="3" fill="#2B3A55"/><circle cx="40" cy="26" r="3" fill="#2B3A55"/><path d="M24 42h16" stroke="#2B3A55" stroke-width="4" stroke-linecap="round"/><rect x="29" y="28" width="7" height="26" rx="3.5" fill="#F3D2B5" stroke="#2B3A55" stroke-width="3"/></svg>'});
/* 확인 열쇠 배지: 그림이 오기 전 임시 */
FB.badge_check=enc(SV('0 0 200 200','<circle cx="100" cy="100" r="90" fill="#F1EEE6" stroke="#D9A43A" stroke-width="12"/><circle cx="76" cy="100" r="30" fill="#4A6FA5" stroke="#2B3A55" stroke-width="7"/><circle cx="76" cy="100" r="10" fill="#F1EEE6" stroke="#2B3A55" stroke-width="5"/><path d="M106 100h60M150 100v22M132 100v16" stroke="#2B3A55" stroke-width="12" stroke-linecap="round"/>'));

Object.assign(C,{chk:{img:'ic2_key',w:'확인해요'},real:{img:'svg:heart',w:'진짜예요'},ear:{img:'ic3_trap_ear',w:'목소리를 더 잘 들어 봐요',h:'목소리를<br>더 잘 들어 봐요'},
 svoice:{img:'machine_mic',w:'짧은 목소리'},bday2:{img:'ic3_cake',w:'생일'},dog2:{img:'ic3_dog',w:'강아지'},
 pwPeng:{img:'ic3_penguin',w:'노란 펭귄'},pwDog:{img:'ic3_dog',w:'강아지 이름'},pwBday:{img:'ic3_cake',w:'내 생일'},pwName:{img:'ic2_name',w:'내 이름'},
 stop3:{img:'symbol_stop',w:'멈춰요'},read3:{img:'ic3_otp',w:'번호 불러 줘요'},fast3:{img:'ic_clock',w:'빨리 해요'},
 otp:{img:'ic3_otp',w:'인증번호 문자'},hw:{img:'notebook',w:'숙제 공책'},snack:{img:'svg:snack',w:'간식'},umb:{img:'svg:umb',w:'우산'},
 kCode:{img:'ic3_key_code',w:'가족 암호 묻기'},kCall:{img:'ic3_key_callback',w:'끊고 다시 걸기'},kAdult:{img:'ic3_key_adult',w:'어른에게 묻기'},
 tEar:{img:'ic3_trap_ear',w:'목소리 듣고 판단'},tObey:{img:'ic3_trap_obey',w:'시키는 대로 하기'},
 sKey:{img:'ic2_key',w:'확인 열쇠'},sKeyA:{img:'ic3_key_adult',w:'어른에게 물어봐요'},sOk:{img:'stamp_green',w:'괜찮아요'}});

/* 사건 No.03 화면 모양 */
document.head.insertAdjacentHTML('beforeend',`<style>
#root{overflow:clip}
body[data-cs="3"] .hn{height:250px;top:0;left:10px}
.c3i{position:absolute;object-fit:contain}
.c3tb{position:absolute;box-sizing:border-box;padding:14px 22px;background:#F1EEE6;border:5px solid #000;border-radius:20px;font:900 30px/1.28 'Noto Sans KR';color:#2B3A55;box-shadow:6px 6px 0 rgba(0,0,0,.35);opacity:0;transition:opacity .25s;z-index:8;text-wrap:balance}
.c3tb.on{opacity:1}.c3tb .who{display:block;font:400 26px 'Black Han Sans';color:#4A6FA5;margin-bottom:2px}
.c3ph{position:absolute;left:40px;top:6px;width:400px;height:466px;box-sizing:border-box;background:#1D2733;border:6px solid #000;border-radius:34px;padding:18px 16px;color:#F1EEE6;overflow:hidden}
.c3ph .hd{text-align:center;font:400 34px 'Black Han Sans'}.c3ph .nm{text-align:center;font:700 28px 'Noto Sans KR';color:#C9D1DB}
.c3ph .tg{display:inline-block;margin-top:6px;background:#D9A43A;color:#10141B;border-radius:10px;padding:0 10px;font:900 24px 'Noto Sans KR'}
.c3ph .ms{margin:12px 0;background:#F1EEE6;color:#2B3A55;border-radius:16px;padding:10px 14px;font:900 28px/1.3 'Noto Sans KR'}
.c3ph .ms.clue,.c3ph .vt.clue{outline:6px dashed #D9A43A;outline-offset:3px}
.c3ph .face{display:block;margin:12px auto 0;width:200px;height:200px;border-radius:50%;object-fit:cover;object-position:top;background:#6B7688;border:5px solid #F1EEE6}
.c3ph.video{padding:0;background:#2E3B57}.c3ph.video .vimg{position:absolute;left:0;top:40px;width:388px;height:330px;object-fit:cover;object-position:top}
.c3ph.video .vh{position:absolute;left:0;right:0;top:0;height:48px;background:rgba(16,20,27,.85);text-align:center;font:700 26px/48px 'Noto Sans KR'}
.c3ph.video .vt{position:absolute;left:12px;right:12px;bottom:12px;background:#F1EEE6;color:#2B3A55;border-radius:14px;padding:8px 12px;font:900 26px/1.3 'Noto Sans KR'}
.c3ph .sms{margin-top:16px;background:#F1EEE6;color:#2B3A55;border-radius:14px;padding:10px 12px;font:900 26px/1.3 'Noto Sans KR'}
.c3ph .sms b{letter-spacing:4px;color:#C8554B}
.c3rule{position:absolute;left:470px;right:24px;top:0;height:56px;display:flex;align-items:center;gap:10px;justify-content:center;background:#2B3A55;border:4px solid #000;border-radius:14px;color:#F1EEE6;font:400 32px 'Black Han Sans'}
.c3rule img{height:44px}
.c3scr{position:absolute;overflow:hidden;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#F1EEE6;font:900 24px/1.25 'Noto Sans KR';text-align:center;padding:6px;box-sizing:border-box}
.c3wave{display:flex;align-items:center;gap:4px;height:56px}.c3wave i{display:block;width:8px;border-radius:4px;background:#7DBB6E;height:6px;transition:height .25s}
.c3wave.on i{animation:c3w .5s ease-in-out infinite alternate}.c3wave.on i:nth-child(2n){animation-delay:.15s}.c3wave.on i:nth-child(3n){animation-delay:.3s}
@keyframes c3w{from{height:8px}to{height:52px}}body.rm .c3wave.on i{animation:none;height:30px}
.c3dial{position:absolute;width:210px;height:128px;box-sizing:border-box;background:#F1EEE6;border:5px solid #000;border-radius:64px;box-shadow:5px 5px 0 #000;display:flex;align-items:center;gap:6px;padding:0 12px;font:400 30px 'Black Han Sans';color:#2B3A55}
.c3dial img{width:96px;height:96px;object-fit:contain}.c3dial.on{background:#D9A43A}.c3dial.used:after{content:'';position:absolute;right:10px;top:10px;width:18px;height:18px;border-radius:50%;background:#5E8C61;border:3px solid #000}
.c3dial.hint{animation:hint 1.2s ease-in-out infinite}
.c3cond{position:absolute;left:24px;width:440px;height:120px;box-sizing:border-box;background:#F6F3EC;border:4px solid #000;border-radius:16px;display:flex;align-items:center;gap:12px;padding:0 14px;font:900 30px/1.2 'Noto Sans KR';color:#2B3A55}
.c3cond img{width:84px;height:84px;object-fit:contain}
.c3ring{position:absolute;left:470px;top:4px;width:786px;height:40px}
.ch.key{font-size:26px;padding:10px 6px}
.ch.used{opacity:.4}
.c3prom{position:absolute;top:30px;height:320px;box-sizing:border-box;background:#F1EEE6;border:5px solid #000;border-radius:18px;box-shadow:7px 7px 0 #000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:12px;font:900 32px/1.25 'Noto Sans KR';color:#2B3A55;text-align:center;word-break:keep-all}
.c3prom img{height:130px}.c3prom .n{font:400 40px 'Black Han Sans';color:#B07F1E}.c3prom.ok{box-shadow:0 0 0 8px #5E8C61,7px 7px 0 #000}.c3prom .ck{position:absolute;right:10px;top:10px;display:none}.c3prom.ok .ck{display:block}
.c3prom.hint{animation:hint 1.2s ease-in-out infinite}
.c3num{display:block;margin-top:2px;font:900 22px 'Noto Sans KR';color:#10141B;background:#E9C46A;border-radius:8px;padding:0 6px}
.tcard{position:absolute;left:120px;right:120px;top:8px;bottom:8px;background:#F6F3EC;border:6px solid #000;border-radius:24px;box-shadow:8px 8px 0 #000;padding:24px 40px;box-sizing:border-box;color:#2B3A55}
.tcard h2{margin:0 0 6px;font:400 44px 'Black Han Sans'}.tcard p{margin:0 0 8px;font:900 30px/1.35 'Noto Sans KR'}.tcard small{font:700 22px 'Noto Sans KR';color:#56657B}
</style>`);

/* ===== 흐름 ===== */
function mkCase3(){const pick=(o)=>Object.assign({type:'pick3'},o);
const flow=[
 {ch:1,type:'talk3',key:'1장 인사',left:'jun_worried',right:'chief_hello',lines:[['nar','탐정은 수상한 사건을 풀어 주는 사람이에요.'],['nar','반장님은 탐정 사무소의 어른이에요. 어려운 일이 생기면 함께 생각해 줘요.'],['chf','어서 오너라, 준호야. 무슨 일인지 천천히 말해 보렴.']],ask:'반장님 이야기를 들어 봐요.'},
 {ch:1,type:'ask',key:'1장',ask:'준호에게 무엇을 물어볼까요? 카드를 눌러 보세요.'},
 {ch:2,type:'talk3',key:'2장 기계',left:'machine',right:'chief_explain',lines:[['chf','창고에서 꺼내 왔단다. 목소리 흉내 기계지.'],['chf','이 기계는 짧은 목소리만 들어도 그 사람처럼 말할 수 있단다.']],ask:'반장님 이야기를 들어 봐요.'},
 {ch:2,type:'mach3',key:'2장 흉내 기계'},
 pick({ch:2,id:'2장 확인',ask:'엄마 목소리가 들리면 어떻게 해요?',ans:'chk',pool:{'다':['chk','real'],'나':['chk','real','ear'],'가':['chk','real','ear']},side:'machine',
  ok:[['chf','그렇지. 목소리만 듣고는 알 수 없단다. 그러니까 확인해야 하지.']],wrong:{real:'기계도 똑같이 말했잖아. 다시 생각해 보자.',ear:'아무리 잘 들어도 똑같았어. 귀로는 몰라.'}}),
 pick({ch:2,id:'2장 덤',skip:['다','나'],ask:'기계가 목소리를 배우려면 무엇이 필요해요?',ans:'svoice',pool:{'가':['svoice','bday2','dog2']},side:'machine',
  ok:[['chf','그렇단다. 몇 초만 있어도 돼. 영상 속 목소리도 쓸 수 있지.']]}),
 {ch:2,type:'talk3',key:'2장 약속',left:'machine',right:'chief_think',face:1,lines:[['chf','얼굴도 같은 방법으로 흉내 낼 수 있단다. 이 버튼은 잠가 두마.'],['chf','그리고 남의 목소리로 장난치는 건 허락 없이 하면 안 된단다.']],ask:'반장님 이야기를 들어 봐요.'},
 {ch:3,type:'talk3',key:'3장 쉿',left:'svg:shh',right:'chief_explain',lines:[['chf','우리 집 진짜 암호는 쉿! 집에서만 정하는 거란다.'],['chf','여기서는 준호네 연습 암호를 만들어 보자꾸나.'],['nar','가족 암호는 세 가지가 맞아야 해요.'],['nar','가족만 알아요.'],['nar','인터넷에 올리지 않았어요.'],['nar','기억하기 쉬워요.']],ask:'반장님 이야기를 들어 봐요.',conds:1},
 pick({ch:3,id:'3장 암호',ask:'어떤 암호가 좋을까요?',ans:'pwPeng',pool:{'다':['pwPeng','pwDog'],'나':['pwPeng','pwDog','pwBday'],'가':['pwPeng','pwDog','pwBday','pwName']},side:'conds',
  ok:[['chf','좋구나! 우리 가족만 아는 엉뚱한 말이 좋단다.'],['chf','노란 펭귄은 연습용이란다. 다 같이 들었으니까 우리 집 암호로는 쓰지 말거라.']],
  wrong:{pwDog:'강아지 사진에 이름이 보이네. 다른 사람도 볼 수 있어.',pwBday:'생일은 친구들도 알 수 있어.',pwName:'이름은 누구나 알아.'}}),
 {ch:4,type:'call3',key:'4장 전화'},
 pick({ch:4,id:'4장 멈춤',ask:'잠깐! 먼저 할 일이 있어요.',ans:'stop3',pool:{'다':['stop3','read3'],'나':['stop3','read3'],'가':['stop3','read3','fast3']},side:'call',
  ok:[['jun','잠깐만요.']]}),
 pick({ch:4,id:'4장 요구',ask:'엄마 목소리가 무엇을 달래요?',ans:'otp',pool:{'다':['otp','hw'],'나':['otp','hw','snack'],'가':['otp','hw','snack','umb']},side:'call',
  ok:[['det','맞아. 인증번호를 달래. 이건 누구에게도 안 줘.']],wrongAll:'다시 들어 볼까? 문자로 온 번호를 달랬어.'}),
 {ch:4,type:'keys3',id:'4장 열쇠',ask:'진짜 엄마인지 어떻게 확인할까요? 열쇠를 골라 보세요.'},
 {ch:5,type:'ct3',id:'5장 메신저',c:'msg'},
 {ch:5,type:'ct3',id:'5장 할머니',c:'gma'},
 {ch:5,type:'ct3',id:'5장 영상통화',c:'video'},
 {ch:5,type:'ct3',id:'5장 알림장',c:'notice',skip:['다']},
 {ch:6,type:'talk3',key:'6장 보고',left:'hero',right:'chief_listen',lines:[['det','반장님, 준호 휴대폰에 온 가짜 연락을 모았어요.'],['chf','정리판에 붙여 보자꾸나.']],ask:'반장님 이야기를 들어 봐요.',heroLeft:1},
 {ch:6,type:'board3',key:'6장 정리판',ask:'가짜 연락을 하나씩 눌러 가운데에 이어 보세요.'},
 {ch:6,type:'promise3',key:'6장 약속',ask:'우리 집 확인 약속 카드를 완성해요.'}];
return {n:3,pages:PAGES3,cuts:CUTS3,flow,chap:{1:'의뢰 듣기',2:'흉내 기계',3:'가족 암호',4:'엄마 전화',5:'연락 목록',6:'반장님 보고'},
 chline:{1:'준호 이야기를 들어 보자.',2:'목소리 흉내 기계를 움직여 보자.',3:'우리만 아는 암호를 만들자.',4:'따르릉! 엄마 전화?',5:'연락을 하나씩 살펴보자.',6:'반장님께 보고하자.'},
 ask:[{id:'what',img:'jun_call',w:'무슨 전화였어?',a:'엄마 목소리였어요. 엄마 폰이 고장 났대요.',img2:'worried',reply:'수첩에 적어 둘게.',note:'엄마 목소리'},
  {id:'want',img:'ic3_otp',w:'뭘 달래?',a:'제 폰에 문자로 온 번호를 불러 달래요.',img2:'hesitant',reply:'수첩에 적어 둘게.',note:'번호 달래'},
  {id:'told',img:'symbol_secret_box',w:'불러 줬어?',a:'아니요. 머뭇거리는데 전화가 끊겼어요.',img2:'relieved',reply:'수첩에 적어 둘게.',note:'안 불러 줌'},
  {id:'who',img:'ic_question',w:'누구 번호였어?',a:'처음 보는 번호였어요.',lv:'나가',img2:'surprised',reply:'수첩에 적어 둘게.'}],
 askImg:p=>art('jun_'+({show:'worried'}[p]||p)),askDone:null}}

/* ===== 공통: 이야기 듣기 ===== */
const imgSrc=k=>k.startsWith('svg:')?null:art(k);
B2.talk3=(Q,lv,P)=>{Q.say=false;$('qtext').textContent=Q.ask;hideNext();
 const L=Q.left.startsWith('svg:')?`<div class="c3i" style="left:60px;top:60px;width:300px;height:300px">${SVG[Q.left.slice(4)].replace(/width="\d+" height="\d+"/,'width="300" height="300"')}</div>`:
  Q.left==='machine'?`<img class="c3i" src="${art('machine')}" style="left:10px;top:10px;height:440px" alt="">${Q.face?faceBtn():''}`:`<img class="c3i" src="${Q.heroLeft?hero('report'):art(Q.left)}" style="left:10px;top:20px;height:${Q.heroLeft?420:300}px" alt="">`;
 P.innerHTML=L+`<img class="c3i" src="${Q.heroRight?hero('default'):art(Q.right)}" style="right:16px;top:0;height:460px" alt="">`+
  (Q.conds?`<div id="cds"></div>`:'')+`<div class="c3tb" id="tb" style="left:${Q.left.startsWith('svg:')?400:500}px;right:330px;top:30px"></div>`;
 seq3(Q.lines,(w,t)=>{tbSet('tb',w,t);if(Q.conds&&w==='nar'&&/^(가족만|인터넷|기억)/.test(t)){const k=$('cds').children.length;$('cds').insertAdjacentHTML('beforeend',condHTML(k,400,180))}},()=>{infoDone(null);});
 if(S.fast)showNext();cur.hint=()=>{}};
const CONDS=[['ic2_home','가족만 알아요'],['ic2_chat_lock','인터넷에 올리지 않았어요'],['notebook','기억하기 쉬워요']];
const condHTML=(k,x,y)=>`<div class="c3cond" style="left:${x}px;top:${y+k*96}px;height:86px;width:470px"><img src="${art(CONDS[k][0])}" alt="">${CONDS[k][1]}</div>`;
const faceBtn=()=>`<div class="c3scr" style="left:56px;top:186px;width:230px;height:136px;background:#10141B"><div style="display:flex;gap:10px;align-items:center;background:#56657B;border-radius:12px;padding:6px 14px;font:400 32px 'Black Han Sans'">${SVG.lock}얼굴</div></div>`;

/* ===== 공통: 채점하는 보기(첫 시도) ===== */
function sideHTML(Q,lv){
 if(Q.side==='machine')return `<img class="c3i" src="${art('machine')}" style="left:10px;top:20px;height:330px" alt="">`;
 if(Q.side==='conds')return CONDS.map((c,k)=>condHTML(k,10,6+k*20).replace('width:470px','width:440px')).join('');
 if(Q.side==='call')return `<div class="c3ph" style="height:340px"><div class="hd">처음 보는 번호</div><div class="nm">${NEWNUM}</div><div class="nm" style="margin-top:6px">통화 중</div>
  <div class="sms">[문자] 인증번호 <b>●●●●●●</b><br>다른 사람에게 알려 주지 마세요.</div></div>`;
 return ''}
B2.pick3=(Q,lv,P)=>{const ids=shuffle(Q.pool[lv],fi*7+3),n=ids.length,x0=Q.side?480:24,W=1256-x0,w=n===4?(W-60)/4:n===3?(W-80)/3:Math.min(300,(W-60)/2),gap=n===2?Math.min(60,W-2*w):(W-n*w)/(n-1);
 const xs=n===2?(x0+(W-(2*w+gap))/2):x0;
 P.innerHTML=sideHTML(Q,lv)+ids.map((id,k)=>`<button class="ch" data-v="${id}" style="left:${xs+k*(w+gap)}px;top:16px;width:${w}px;height:260px;font-size:${n===4?30:36}px">${pic(C[id].img)}${C[id].h||C[id].w}</button>`).join('')+
  `<div class="c3tb" id="tb" style="left:${x0}px;right:300px;top:296px"></div>`;
 if(lv==='다')P.querySelector(`.ch[data-v="${Q.ans}"]`).classList.add('clue');
 P.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{if(cur.done)return;const v=b.dataset.v;answer(v,b);
  if(v===Q.ans){hideNext();seq3(Q.ok,(w,t)=>tbSet('tb',w,t),()=>{say(null);showNext()});if(S.fast)showNext()}
  else{const t=(Q.wrong&&Q.wrong[v])||Q.wrongAll;if(t)say('thinking',t)}})};

/* ===== 2장: 목소리 흉내 기계 ===== */
const MCARDS=[{t:'나는 바나나 백 개를 먹었어.',w:'바나나 백 개',ic:'svg:banana'},{t:'오늘 숙제는 없어!',w:'숙제 없어',ic:'notebook'},{t:'탐정은 사실 고양이야.',w:'탐정은 고양이',ic:'svg:cat'},{t:'나는 춤추는 로봇이야.',w:'춤추는 로봇',ic:'robot_wave'}];
const MVOICE=[{id:'chf',w:'반장님',img:'chief_hello',react:'내가 언제 그런 말을 했다고!'},{id:'det',w:'탐정',img:()=>hero('default'),react:'내 목소리다! 나는 그런 말 안 했어!'},{id:'jun',w:'준호',img:'jun_worried',react:'제 목소리예요! 저는 그런 말 안 했어요!'}];
B2.mach3=(Q,lv,P)=>{Q.say=false;hideNext();const nC={'다':2,'나':3,'가':4}[lv],nV={'다':1,'나':2,'가':3}[lv],cards=MCARDS.slice(0,nC),voices=MVOICE.slice(0,nV);
 const st={fed:false,vo:'chf',usedC:new Set(),usedV:new Set(),reacted:new Set(),busy:false,dialSaid:false};
 P.innerHTML=`<img class="c3i" src="${art('machine')}" style="left:10px;top:10px;height:460px" alt="">
 <div class="c3scr" id="mscr" style="left:76px;top:200px;width:238px;height:144px"><div class="c3wave" id="wave">${'<i></i>'.repeat(18)}</div><div id="mtx">목소리 없음</div></div>
 <div id="mr" style="position:absolute;left:520px;top:0;right:0;bottom:0"></div><div class="c3tb" id="tb" style="left:520px;right:300px;top:322px"></div>`;
 const R2=$('mr'),wave=$('wave'),mtx=$('mtx');
 const vName=()=>MVOICE.find(v=>v.id===st.vo).w;
 const waveOn=v=>wave.classList.toggle('on',v);
 /* ① 재료 넣기 */
 R2.innerHTML=`<button class="ch" id="mic" style="left:40px;top:20px;width:320px;height:320px;font-size:40px"><img src="${art('machine_mic')}" alt="">목소리 넣기</button><img class="c3i" src="${art('chief_hello')}" style="right:16px;top:0;height:340px" alt="">`;
 setQ3('마이크를 눌러 목소리를 넣어요.','마이크 버튼을 눌러 목소리를 넣어 보세요.');
 if(lv==='다')$('mic').classList.add('clue');
 $('mic').onclick=()=>{if(st.fed||st.busy)return;st.busy=true;cur.taps++;$('mic').classList.add('ok');waveOn(true);mtx.textContent='듣는 중…';
  seq3([['chf','안녕, 나는 반장이란다. 반갑구나.']],(w,t)=>tbSet('tb',w,t),()=>{waveOn(false);st.fed=true;st.busy=false;sfxOk();
   [...wave.children].forEach((b,k)=>b.style.height=(10+((k*37)%40))+'px');mtx.textContent='반장님 목소리 배움!';
   setTimeout(()=>{if(cur.Q!==Q)return;$('tb').classList.remove('on');phase2();setQ3('문장 카드를 넣어 보세요.','목소리가 들어갔어요. 이제 문장 카드를 넣어 보세요.')},reduce?100:700)})};
 /* ② 문장 카드 + 목소리 다이얼 */
 function phase2(){const two=nV>1,cw=two?230:300,ch=two?150:290;
  R2.innerHTML=cards.map((c,k)=>`<button class="ch mc" data-k="${k}" style="left:${two?(k%2)*(cw+20):k*(cw+40)+20}px;top:${two?6+Math.floor(k/2)*(ch+12):16}px;width:${cw}px;height:${ch}px;font-size:${two?28:36}px">${pic(c.ic)}${c.w}</button>`).join('')+
   (two?voices.map((v,k)=>`<button class="c3dial${v.id===st.vo?' on':''}" data-v="${v.id}" style="left:${2*(cw+20)+10}px;top:${6+k*140}px"><img src="${typeof v.img==='function'?v.img():art(v.img)}" alt="">${v.w}</button>`).join(''):'');
  if(two)R2.insertAdjacentHTML('beforeend',`<div style="position:absolute;left:${2*(cw+20)+10}px;top:${6+nV*140}px;width:210px;text-align:center;font:400 28px 'Black Han Sans';color:#F1EEE6">목소리 다이얼</div>`);
  mtx.textContent=vName()+' 목소리';if(two)$('tb').style.right='250px';
  if(lv==='다')R2.querySelector('.mc').classList.add('clue');
  R2.querySelectorAll('.mc').forEach(b=>b.onclick=()=>{if(st.busy)return;st.busy=true;cur.taps++;const c=cards[+b.dataset.k];st.usedC.add(+b.dataset.k);st.usedV.add(st.vo);b.classList.add('seen');b.classList.remove('clue','hint');
   waveOn(true);mtx.innerHTML=`${vName()} 목소리<br>“${c.t}”`;const vo=st.vo;
   seq3([[vo,c.t]],null,()=>{waveOn(false);const after=[];if(!st.reacted.has(vo)){st.reacted.add(vo);after.push([vo,MVOICE.find(v=>v.id===vo).react])}
    seq3(after,(w,t)=>tbSet('tb',w,t),()=>{st.busy=false;check()})})});
  R2.querySelectorAll('.c3dial').forEach(b=>b.onclick=()=>{if(st.busy)return;cur.taps++;st.vo=b.dataset.v;R2.querySelectorAll('.c3dial').forEach(x=>x.classList.toggle('on',x===b));b.classList.remove('hint');sfxPop();mtx.textContent=vName()+' 목소리'})}
 function marks(){R2.querySelectorAll('.c3dial').forEach(x=>x.classList.toggle('used',st.usedV.has(x.dataset.v)))}
 function check(){marks();const allC=st.usedC.size>=cards.length,allV=st.usedV.size>=voices.length;
  if(!allV&&!st.dialSaid&&st.usedV.size>=1&&nV>1){st.dialSaid=true;setQ3('다이얼로 목소리를 바꿔 보세요.','다이얼을 돌려 다른 목소리로 바꿔 보세요.');const d=[...R2.querySelectorAll('.c3dial')].find(x=>!st.usedV.has(x.dataset.v));if(d)d.classList.add('hint');return}
  if(allC&&allV)phase3()}
 /* ③ 반전: 회색 물음표 카드 */
 function phase3(){$('tb').classList.remove('on');R2.innerHTML=`<button class="ch" id="qc" style="left:40px;top:20px;width:300px;height:300px;font-size:36px;background:#C9D1DB">${SVG.qcard}물음표 카드</button><img class="c3i" id="jn" src="${art('jun_worried')}" style="left:360px;top:30px;height:260px" alt="">`;
  setQ3('물음표 카드를 넣어 볼까요?','회색 물음표 카드가 남았어요. 넣어 볼까요?');if(lv==='다')$('qc').classList.add('clue');
  $('qc').onclick=()=>{if(st.busy)return;st.busy=true;cur.taps++;$('qc').classList.add('ok');waveOn(true);mtx.innerHTML='엄마 목소리<br>“네 폰에 온 번호 불러 줘.”';
   seq3([['mom','준호야, 엄마야. 네 폰에 온 번호 불러 줘.']],(w,t)=>tbSet('tb','fmom',t),()=>{waveOn(false);$('jn').src=art('jun_surprised');
    seq3([['jun','이거... 그때 그 목소리예요!'],['chf','기계가 흉내 낸 거란다. 엄마는 여기 없어. 괜찮다.']],(w,t)=>{tbSet('tb',w,t);if(w==='chf')$('jn').src=art('jun_relieved')},()=>{infoDone(null)})})}}
 cur.hint=()=>{const t=!st.fed?$('mic'):R2.querySelector('.mc:not(.seen)')||R2.querySelector('.c3dial:not(.used)')||$('qc');if(t)t.classList.add('hint')}};

/* ===== 4장: 엄마 목소리 전화 ===== */
B2.call3=(Q,lv,P)=>{Q.say=false;hideNext();sfxRing();
 P.innerHTML=`<div class="ringwrap ${reduce?'':'shake'}"><div class="c3ph" id="cph"><div class="hd">처음 보는 번호</div><div class="nm">${NEWNUM}</div><div class="nm" id="cst" style="margin-top:6px">전화가 왔어요</div><div class="face" style="background:#6B7688"></div></div></div>
 <img class="c3i" id="jn" src="${art('jun_call')}" style="right:16px;top:0;height:300px" alt=""><div class="c3tb" id="tb" style="left:470px;right:300px;top:300px"></div><button class="btnS" id="replay" style="left:470px;top:20px;display:none">다시 듣기</button>`;
 const play=()=>{$('replay').style.display='none';seq3([['fmom','준호야, 엄마야. 엄마 폰이 고장 나서 다른 전화로 거는 거야.'],['fmom','네 폰에 문자로 온 번호 좀 불러 줘. 급해!']],(w,t)=>tbSet('tb',w,t),()=>{$('replay').style.display='block';
  const ph=$('cph');if(!ph.querySelector('.sms'))ph.insertAdjacentHTML('beforeend',`<div class="sms">[문자] 인증번호 <b>●●●●●●</b><br>다른 사람에게 알려 주지 마세요.</div>`);ph.querySelector('.face').style.display='none';
  if(!cur.done)infoDone(null)})};
 seq3([['nar','준호 휴대폰이 울려요. 처음 보는 번호예요.']],(w,t)=>{$('qtext').textContent=t},()=>{if(cur.Q!==Q)return;$('cst').textContent='통화 중 · 스피커';play()});
 $('replay').onclick=play;if(S.fast)showNext()};

/* ===== 4장: 확인 열쇠 ===== */
B2.keys3=(Q,lv,P)=>{Q.say=false;hideNext();const real=['kAdult','kCode','kCall'],keys=lv==='다'?['kAdult']:lv==='나'?['kAdult','kCode']:shuffle(['kAdult','kCode','kCall','tEar','tObey'],11);
 const n=keys.length,w=n===5?150:n===2?230:260,gap=n===5?18:40,x0=470+(786-(n*w+(n-1)*gap))/2;
 P.innerHTML=`<div class="c3ph" id="cph" style="height:340px"><div class="hd">처음 보는 번호</div><div class="nm">${NEWNUM}</div><div class="nm" style="margin-top:6px">통화 중</div><div class="sms">[문자] 인증번호 <b>●●●●●●</b><br>다른 사람에게 알려 주지 마세요.</div></div>
 <svg class="c3ring" viewBox="0 0 786 40"><path d="M${x0-470+w/2} 30 Q393 -10 ${x0-470+(n-1)*(w+gap)+w/2} 30" fill="none" stroke="#C9D1DB" stroke-width="6"/></svg>`+
 keys.map((k,i)=>`<button class="ch key" data-v="${k}" style="left:${x0+i*(w+gap)}px;top:40px;width:${w}px;height:250px">${pic(C[k].img)}${C[k].w}</button>`).join('')+
 `<div class="c3tb" id="tb" style="left:470px;right:300px;top:304px"></div>`;
 if(lv==='다')P.querySelector('.ch[data-v="kAdult"]').classList.add('clue');
 setQ3('열쇠를 골라 확인해요.',Q.ask);let codeDone=false,busy=false;
 const toReal=(how)=>{busy=true;P.querySelectorAll('.ch').forEach(b=>b.classList.add('dim'));record();
  const pre=how==='kAdult'?[['jun','반장님, 엄마 목소리 전화가 왔어요.'],['chf','말해 줘서 고맙구나. 같이 저장된 엄마 번호로 걸어 보자꾸나.']]:[['nar','전화를 끊고, 연락처에 저장된 엄마 번호로 걸어요.']];
  if(how==='kAdult')P.insertAdjacentHTML('beforeend',`<img class="c3i" id="chf3" src="${art('chief_listen')}" style="right:16px;top:20px;height:280px;z-index:9" alt="">`);
  seq3(pre,(w,t)=>tbSet('tb',w,t),()=>{sfxPop();$('cph').innerHTML=`<div class="hd">엄마</div><div class="nm">${MOMNUM} · 저장됨</div><div class="nm" style="margin-top:6px">거는 중…</div><img class="face" src="${art('mom_meeting')}" alt="">`;
   setTimeout(()=>{if(cur.Q!==Q)return;$('cph').querySelectorAll('.nm')[1].textContent='통화 중';P.querySelectorAll('.ch,.c3ring,#chf3').forEach(e=>e.style.visibility='hidden');
    P.insertAdjacentHTML('beforeend',`<img class="c3i" src="${art('mom_meeting')}" style="left:520px;top:10px;height:290px" alt=""><img class="c3i" src="${art('jun_phone_smile')}" style="right:16px;top:40px;height:250px" alt="">`);
    seq3([['mom','여보세요? 준호야, 엄마 회의 중이었어.'],['mom','엄마는 전화로 번호 달라고 안 해.'],['mom','이런 전화가 오면 지금처럼 끊고 엄마한테 걸어. 확인해 줘서 고마워.']],(w,t)=>tbSet('tb',w,t),()=>{cur.done=true;sfxOk();showNext()})},reduce?200:1200)})};
 P.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{if(busy||cur.done||b.classList.contains('used'))return;const v=b.dataset.v;cur.taps++;
  if(!real.includes(v)){if(cur.first===null)cur.first=false;if(!cur.wrong.includes(C[v].w))cur.wrong.push(C[v].w);b.classList.add('nope');setTimeout(()=>b.classList.remove('nope'),420);
   say('thinking',v==='tEar'?'목소리만 듣고는 몰라. 기계도 똑같이 말했잖아.':'잠깐! 번호는 아무에게도 안 줘.');if(cur.wrong.length>=HINT_AT[lv])cur.hint();return}
  if(cur.first===null)cur.first=true;b.classList.add('ok','used');b.classList.remove('hint','clue');sfxOk();
  if(v==='kCode'){busy=true;seq3([['jun','엄마, 우리 집 암호가 뭐예요?'],['fmom','지금 그럴 시간 없어! 빨리 번호 불러 줘!'],['det','암호를 못 대네. 수상해.']],(w,t)=>tbSet('tb',w,t),()=>{busy=false;codeDone=true;setQ3('열쇠를 하나 더 골라요.','진짜 엄마인지 어떻게 확인할까요? 열쇠를 골라 보세요.');
   const a=P.querySelector('.ch[data-v="kAdult"]');if(a)a.classList.add('clue')});return}
  toReal(v)});
 cur.hint=()=>{const a=P.querySelector('.ch[data-v="kAdult"]');if(a)a.classList.add('hint')}};

/* ===== 5장: 연락 목록 ===== */
const CT={
 msg:{who:'fmom',lines:[['fmom','엄마 폰 고장 나서 새 번호야.'],['fmom','아이템 사 줄게. 게임 아이디랑 비밀번호 보내.']],ans:'key',
  ok:[['det','새 번호라면서 비밀번호를 달래. 확인 열쇠!'],['mom','엄마 번호 안 바뀌었어. 비밀번호는 엄마한테도 보내지 마.']],okImg:'mom_thanks',wrong:'엄마 이름이어도 새 번호야. 비밀번호를 달라고 했지?'},
 gma:{who:'gma',lines:[['gma','준호야, 할머니다. 밥은 먹었니?'],['gma','주말에 놀러 오렴. 할머니가 맛있는 거 해 줄게.']],ans:'ok',ok:[['det','저장된 할머니 번호고, 아무것도 달라지 않아. 괜찮아요!']],wrong:'할머니는 아무것도 달라지 않았어. 괜찮아요 도장을 찍어도 돼.'},
 video:{who:'faunt',lines:[['faunt','준호야, 이모야! 이모가 폰을 두고 나와서 친구 폰으로 거는 거야.'],['faunt','이모 얼굴 맞지?'],['faunt','엄마 카드 사진 좀 찍어서 보내 줄래?']],ans:'key',
  ok:[['det','얼굴은 이모 같아도, 카드를 달래. 확인 열쇠!'],['aunt','여보세요? 이모 폰 여기 있는데?'],['aunt','그건 이모 아니었어. 물어봐 줘서 고마워.']],okEasy:['chf','같이 저장된 이모 번호로 걸어 보자꾸나.'],okImg:'aunt_laugh',wrong:'얼굴도 흉내 낼 수 있어. 카드를 달라고 했지?'},
 notice:{who:'nar',lines:[['nar','학교 알림장이에요. 내일은 체육복을 입고 와요.']],ans:'ok',ok:[['det','아무것도 달라지 않아. 괜찮아요!']],wrong:'알림장은 아무것도 달라지 않았어. 괜찮아요 도장을 찍어도 돼.'}};
function ctPhone(c,lv){const clue=lv==='다'?' clue':'';
 if(c==='msg')return `<div class="c3ph"><div class="hd">메신저</div><div class="nm">${NEWNUM}</div><div class="tg">새 번호</div><div class="ms" id="l0"></div><div class="ms${clue}" id="l1"></div></div>`;
 if(c==='gma')return `<div class="c3ph"><div class="hd">할머니</div><div class="nm">저장된 번호</div><img class="face" src="${art('grandma_call')}" alt=""><div class="ms" id="l0" style="font-size:24px"></div></div>`;
 if(c==='video')return `<div class="c3ph video"><div class="vh">영상통화 · ${NEWNUM}</div><img class="vimg" id="vimg" src="${art('aunt_video')}" alt=""><div class="vt" id="l0"></div></div>`;
 return `<div class="c3ph" style="background:#F6F3EC;color:#2B3A55"><div class="hd">학교 알림장</div><img src="${art('ic3_notice')}" style="display:block;width:200px;margin:14px auto" alt=""><div class="ms" id="l0" style="background:#fff;border:3px solid #2B3A55"></div></div>`}
B2.ct3=(Q,lv,P)=>{Q.say=false;hideNext();const c=CT[Q.c],keyId=lv==='다'?'sKeyA':'sKey';Q.ans=c.ans==='key'?keyId:'sOk';
 P.innerHTML=ctPhone(Q.c,lv)+`<div class="c3rule"><img src="${art('symbol_secret_box')}" alt="">번호·비밀번호·카드는 누구에게도 안 줘요</div>`+
  [keyId,'sOk'].map((id,k)=>`<button class="ch" data-v="${id}" style="left:${520+k*360}px;top:66px;width:300px;height:226px;display:none">${pic(C[id].img)}${C[id].w}</button>`).join('')+
  `<div class="c3tb" id="tb" style="left:470px;right:300px;top:306px"></div>`;
 sfxIn();
 const first=Q.c==='msg';const intro=first?[['nar','준호 휴대폰에 온 연락이에요.']]:[];
 const lineEl=k=>Q.c==='gma'||Q.c==='video'||Q.c==='notice'?$('l0'):$('l'+k);
 let li=0;seq3([...intro,...c.lines],(w,t)=>{if(w==='nar'&&first&&t.startsWith('준호 휴대폰')){$('qtext').textContent=t;return}const e=lineEl(li);if(e){e.textContent=t;if(Q.c==='video'&&lv==='다'&&/카드/.test(t))e.classList.add('clue')}if(Q.c!=='msg')li=0;else li++;
  if(Q.c==='notice'){$('l0').textContent='내일은 체육복을 입고 와요.'}},
  ()=>{if(cur.Q!==Q)return;P.querySelectorAll('.ch').forEach(b=>b.style.display='flex');if(lv==='다')P.querySelector(`.ch[data-v="${Q.ans}"]`).classList.add('clue');setQ3('어떤 도장을 찍을까요?','달라는 연락에는 열쇠, 괜찮은 연락에는 괜찮아요 도장을 찍어요.')});
 P.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{if(cur.done)return;const v=b.dataset.v;answer(v,b);
  if(v!==Q.ans){say('thinking',c.wrong);return}
  hideNext();let ok=c.ok.slice();if(c.okEasy&&lv==='다')ok.splice(1,0,c.okEasy);
  seq3(ok,(w,t)=>{tbSet('tb',w,t);if(c.okImg&&(w==='mom'||w==='aunt')){if(Q.c==='video'){$('vimg').src=art(c.okImg);P.querySelector('.vh').textContent='이모 · 저장된 번호'}else{const ph=P.querySelector('.c3ph');ph.innerHTML=`<div class="hd">엄마</div><div class="nm">${MOMNUM} · 저장됨</div><img class="face" src="${art(c.okImg)}" alt="">`}}},()=>{say(null);showNext()});if(S.fast)showNext()});
 if(S.fast)setTimeout(()=>P.querySelectorAll('.ch').forEach(b=>b.style.display='flex'),300)};

/* ===== 6장: 정리판 ===== */
B2.board3=(Q,lv,P)=>{Q.say=false;hideNext();const easy=lv==='다';
 const CARDS=[{id:'c',x:520,y:120,r:-1.5,img:'shadow_phone',cap:'누가 했을까?',bg:'#2B3A55'},
  {id:'a',x:40,y:16,r:-4,img:easy?'ic3_otp':'jun_call',cap:easy?'번호 달래요':'엄마 목소리 전화',clue:1},
  {id:'b',x:250,y:222,r:3,img:easy?'ic3_game':'ic3_game',cap:easy?'비밀번호 달래요':'엄마 메신저',clue:1},
  {id:'d',x:960,y:60,r:-3,img:easy?'ic3_card':'aunt_video',cap:easy?'카드 달래요':'이모 영상통화',clue:1}];
 P.innerHTML=`<div class="board" id="bd"></div><svg id="str" viewBox="0 0 1252 480" style="position:absolute;left:24px;top:10px;width:1252px;height:480px;pointer-events:none;z-index:6"></svg><div id="pins" style="position:absolute;left:24px;top:10px;width:1252px;height:480px;pointer-events:none;z-index:7"></div>`;
 const B={CARDS,sel:null,done:new Set(),el:{},pin:{}};
 CARDS.forEach(c=>{const d=document.createElement('button');d.className='pol';d.style.cssText=`left:${c.x}px;top:${c.y}px;transform:rotate(${c.r}deg);${c.cap.length>6?'width:240px':''}`;
  d.innerHTML=`<div class="ph" style="background:${c.bg||'#C9D1DB'}"><img src="${art(c.img)}" alt="" style="max-height:140px;max-width:100%"></div><div class="cp" style="font-size:${c.cap.length>6?28:32}px">${c.cap}</div>${c.clue&&!easy?`<span class="c3num">${NEWNUM}</span>`:''}`;
  d.onclick=()=>tap(c);$('bd').appendChild(d);B.el[c.id]=d;
  const pi=document.createElement('img');pi.className='pinimg';const [px,py]=bpin(c);pi.style.left=(px-20)+'px';pi.style.top=(py-20)+'px';pi.alt='';$('pins').appendChild(pi);B.pin[c.id]=pi});
 const pins=()=>CARDS.forEach(c=>{B.pin[c.id].src=art(B.sel===c.id?'pin_yellow':'pin_red')});pins();
 const done=()=>{const cp=B.el.c.querySelector('.cp');cp.textContent='흉내 도둑!';if(!easy)B.el.c.insertAdjacentHTML('beforeend',`<span class="c3num">${NEWNUM}</span>`);
  seq3([['det',easy?'모두 무언가를 달랬어요. 흉내 도둑!':'세 연락에 모두 같은 번호가 보여요. 모두 수상해요!'],['chf','목소리가 같아도, 얼굴이 같아도 확인하면 된단다.']],(w,t)=>say(w==='chf'?'chief':'found',t),()=>infoDone(null))};
 function link(id){const c=CARDS.find(k=>k.id===id);Object.values(B.el).forEach(n=>n.classList.remove('sel','hint'));B.sel=null;if(!c||B.done.has(id)){pins();return}
  bstring(c,CARDS[0]);sfxPin();B.done.add(id);B.el[id].classList.add('done');sfxOk();pins();if(B.done.size===3)setTimeout(done,reduce?100:800)}
 function tap(c){cur.taps++;speak(c.cap);if(B.done.size===3)return;
  if(c.id==='c'){if(B.sel)link(B.sel);else{B.el.c.classList.add('sel')}return}
  if(B.done.has(c.id))return;if(B.el.c.classList.contains('sel')){B.el.c.classList.remove('sel');link(c.id);return}
  Object.values(B.el).forEach(n=>n.classList.remove('sel'));B.sel=c.id;B.el[c.id].classList.add('sel');pins()}
setQ3('가짜 연락을 가운데에 이어요.',Q.ask);cur.hint=()=>{const n=CARDS.find(c=>c.clue&&!B.done.has(c.id));if(n)B.el[n.id].classList.add('hint')};
 if(lv==='다')cur.hint()};

/* ===== 6장: 우리 집 확인 약속 ===== */
B2.promise3=(Q,lv,P)=>{Q.say=false;hideNext();const all=[['symbol_stop','달라고 하면 멈추고 주지 않아요.'],['ic3_key_callback','저장된 번호로 다시 걸어요.'],['ic3_key_code','가족 암호를 물어봐요.']],L=all.slice(0,{'다':1,'나':2,'가':3}[lv]);
 const n=L.length,w=n===1?420:n===2?400:370,gap=40,x0=(1280-(n*w+(n-1)*gap))/2,got=new Set();
 P.innerHTML=L.map((p,k)=>`<button class="c3prom" data-k="${k}" style="left:${x0+k*(w+gap)}px;width:${w}px"><span class="n">${k+1}</span><img src="${art(p[0])}" alt="">${p[1]}<i class="ck">${SVG.check}</i></button>`).join('')+`<div class="c3tb" id="tb" style="left:24px;right:24px;top:372px;text-align:center">우리 집 확인 약속</div>`;
 $('tb').classList.add('on');setQ(Q.ask);P.querySelector('.c3prom').classList.add('hint');
 P.querySelectorAll('.c3prom').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;cur.taps++;if(got.has(k)){speak(L[k][1]);return}got.add(k);b.classList.add('ok');b.classList.remove('hint');sfxStamp();
  const nx=P.querySelector(`.c3prom[data-k="${k+1}"]`);if(nx)nx.classList.add('hint');
  speak(L[k][1],()=>{if(got.size===L.length&&!cur.done){seq3([['chf','잘했구나. 이 약속은 집에 가서 가족과 함께 정해 보렴.']],(w,t)=>tbSet('tb',w,t),()=>infoDone(null))}})});
 cur.hint=()=>{const b=[...P.querySelectorAll('.c3prom')].find(x=>!x.classList.contains('ok'));if(b)b.classList.add('hint')}};

/* ===== 끝: 엔딩 → 배지 → 선생님 시간 ===== */
function finish3(){say(null);save(false);$('actTag').textContent='사건 해결';$('qtext').textContent='사건 No.03 해결!';cutThen('end',result3)}
function result3(){hideNext();$('qtext').textContent='오늘 지킨 것';
 $('play').innerHTML=`<div class="center" style="position:absolute;inset:0"><div class="badges"><div><img src="art/badge_check.webp" alt="">확인했어요</div><div><img src="art/badge_stop.webp" alt="">멈췄어요</div><div><img src="art/badge_protect.webp" alt="">안 줬어요</div><div><img src="art/badge_ask.webp" alt="">어른에게</div></div>
 <div style="display:flex;gap:30px;align-items:center"><button class="btnY" id="tTime">선생님 시간 ▶</button><button class="btnW" id="again3" style="font-size:34px;padding:12px 30px">처음 화면으로</button>${wsA('wsEnd3','학습지 받기',3)}</div></div>`;
 speak('확인 열쇠 배지를 받았어요.');sfxFanfare();
 if(!reduce){const bz=document.createElement('div');bz.className='burst';bz.innerHTML=Array.from({length:22},(_,k)=>`<i style="--a:${k*360/22}deg;--d:${180+(k%3)*70}px;--c:${['#D9A43A','#F1EEE6','#C8554B','#4A6FA5'][k%4]}"></i>`).join('');$('play').appendChild(bz)}
 $('again3').onclick=reset;$('tTime').onclick=teacherTime}
/* 선생님 시간: 음성 버튼 없음. 선생님이 직접 말한다 */
function teacherTime(){voStop();$('qtext').textContent='선생님 시간';sp3('nar','선생님 시간이에요.');
 $('play').innerHTML=`<div class="tcard"><h2>선생님 시간</h2><p>“사실 이 게임 속 목소리도 AI로 만들었어요. 반장님 목소리도, 엄마 목소리도요.”</p><p>“그래서 오늘 배운 게 중요해요. 목소리가 진짜 같아도, 달라고 하면 확인!”</p>
 <small>선생님이 직접 말해 주세요. 반 분위기에 따라 넘어가도 괜찮아요.</small><div style="margin-top:14px"><button class="btnY" id="again4" style="font-size:34px;padding:10px 30px">처음 화면으로</button> ${wsA('wsEnd4','학습지 받기',3)}</div></div>`;$('again4').onclick=reset}

/* ===== No.03 컷신 ===== */
const LIV=`<img src="${art('bg_jun_living')}" onerror="this.remove()" style="left:0;top:0;width:1280px;height:720px;object-fit:cover">`;
const RINGP=(x,y,w,h,who,num,st)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#1D2733;border:6px solid #000;border-radius:28px;color:#F1EEE6;text-align:center;box-sizing:border-box;padding-top:20px"><div style="font:400 30px 'Black Han Sans'">${who}</div><div style="font:700 22px 'Noto Sans KR';color:#C9D1DB">${num}</div><div style="font:700 20px 'Noto Sans KR';color:#C9D1DB;margin-top:4px">${st}</div></div>`;
const PAGES3=[[
{poly:L4[0],line:'여기는 탐정 사무소예요. 오늘은 어떤 사건이 찾아올까요?',html:()=>`<img src="art/bg_office_day.webp" style="left:0;top:0;width:680px;height:380px;object-fit:cover">
<img src="${hero('default')}" style="left:360px;top:90px;height:270px"><div class="cap" style="left:44px;top:40px;font-size:28px">여기는 탐정 사무소예요.<br>오늘은 어떤 사건이 찾아올까요?</div>`},
{poly:L4[1],line:'어제 오후, 준호는 혼자 거실에서 숙제를 하고 있었어요.',html:()=>`${LIV}<img src="${art('jun_homework')}" style="left:830px;top:120px;height:230px">
<div class="cap" style="left:680px;top:40px;font-size:26px">어제 오후, 준호는 혼자<br>거실에서 숙제를 하고 있었어요.</div>`},
{poly:L4[2],line:'따르릉, 휴대폰이 울렸어요. 처음 보는 번호예요.',html:()=>`<div style="position:absolute;inset:0;background:#2B3A55"></div>${speed(300,540,110,90,'rgba(241,238,230,.3)')}
${RINGP(240,400,240,280,'처음 보는 번호',NEWNUM,'전화가 왔어요')}<div class="fx" style="left:40px;top:560px;font-size:60px;transform:rotate(-8deg)">따르릉!</div>
<div class="cap" style="left:300px;top:620px;font-size:24px">처음 보는 번호예요.</div>`},
{poly:L4[3],line:'준호야, 엄마야. 엄마 폰이 고장 나서 다른 전화로 거는 거야. 엄마랑 똑같은 목소리였어요.',html:()=>`<div style="position:absolute;inset:0;background:#E9E3D6"></div>
<img src="${art('jun_call')}" style="left:900px;top:420px;height:270px">${sbox(600,390,300,'준호야, 엄마야.<br>엄마 폰이 고장 나서<br>다른 전화로 거는 거야.',24,'tr')}
<div class="cap" style="left:600px;top:620px;font-size:24px">엄마랑 똑같은 목소리였어요.</div>`}],[
{poly:L4[0],line:'급해서 그래. 네 폰에 문자로 온 번호 좀 불러 줄래? 어... 그게... 준호가 머뭇거리는 사이, 전화가 뚝 끊겼어요.',html:()=>`<div style="position:absolute;inset:0;background:#C9D1DB"></div>
<img src="${art('jun_hesitant')}" style="left:300px;top:110px;height:240px">${sbox(40,40,300,'급해서 그래.<br>네 폰에 문자로 온 번호<br>좀 불러 줄래?',24,'br',[518,222])}
<div class="bub" style="left:400px;top:40px;width:170px;font-size:28px;padding:10px;--px:470;--py:215;--tl:26">어… 그게…</div>
<div class="fx" style="left:60px;top:200px;font-size:64px;transform:rotate(6deg)">뚝!</div><div class="cap" style="left:40px;top:296px;font-size:22px">준호가 머뭇거리는 사이, 전화가 뚝 끊겼어요.</div>`},
{poly:L4[1],line:'저녁이 되어 엄마가 집에 왔어요. 엄마 오늘 전화 안 했는데? 계속 회의 중이었어.',html:()=>`${LIV}<div style="position:absolute;inset:0;background:rgba(43,58,85,.35)"></div>
<img src="${art('mom_home')}" style="left:1010px;top:90px;height:260px"><img src="${art('jun_surprised')}" style="left:700px;top:180px;height:170px">
<div class="cap" style="left:680px;top:36px;font-size:24px">저녁이 되어 엄마가 집에 왔어요.</div>${sbox(700,90,290,'엄마 오늘 전화 안 했는데?<br>계속 회의 중이었어.',22,'tr')}`},
{poly:L4[2],line:'그리고 오늘, 준호가 사무소 문을 두드렸어요. 엄마 목소리였는데, 엄마가 아니래요!',html:()=>`<div style="position:absolute;inset:0;background:#C9D1DB"></div>${DOOR}
<img src="${art('jun_door')}" style="left:200px;top:440px;height:250px"><div class="fx" style="left:120px;top:440px;font-size:50px;transform:rotate(10deg)">똑똑!</div>
<div class="cap" style="left:40px;top:380px;font-size:22px">그리고 오늘, 준호가 사무소 문을 두드렸어요.</div>${sbox(30,560,250,'엄마 목소리였는데,<br>엄마가 아니래요!',24,'tr',[405,545,48])}`},
{poly:L4[3],line:'목소리가 똑같았다고? 사건이다!',html:()=>`<div style="position:absolute;inset:0;background:#F6F3EC"></div>${speed(1000,560,110,110)}
<img src="${hero('surprised')}" style="left:930px;top:400px;height:300px"><div class="tag" style="left:950px;top:640px">${H==='hero'?'홍설록 탐정':'허보라 탐정'}</div>
<div class="bub shout" style="left:620px;top:440px;width:280px;font-size:34px;--px:1010;--py:520;--tl:28">목소리가<br>똑같았다고?<br>사건이다!</div>`}]];
const two3=(a,b)=>[[{poly:L2[0],...a},{poly:L2[1],...b}]];
const CUTS3={
1:()=>two3({line:'준호 이야기를 수첩에 적었어요.',html:()=>`<div style="position:absolute;inset:0;${LINED}"></div><div class="cap" style="left:44px;top:40px;font-size:30px">준호 이야기를 수첩에 적었어요.</div>
${nrows(70,150,[['jun_call','엄마 목소리'],['ic3_otp','번호 달래'],['symbol_secret_box','안 불러 줌']].concat(S.level==='다'?[]:[['ic_question','새 번호']]),46,90)}`},
 {line:'엄마 목소리인데 엄마가 아니라니, 그게 돼? 된단다. 내가 보여 주마.',html:()=>`<div style="position:absolute;inset:0;background:#E9E3D6"></div>
<img src="${hero('thinking')}" style="left:700px;top:330px;height:360px"><img src="art/chief_think.webp" style="left:1000px;top:300px;height:400px">
${sbox(720,60,330,'엄마 목소리인데<br>엄마가 아니라니,<br>그게 돼?',30,'bl')}${sbox(1000,170,230,'된단다.<br>내가 보여 주마.',30,'br')}`}),
2:()=>two3({line:'기계가 사람의 목소리를 흉내 내서 새로운 말을 했어요.',html:()=>`<div style="position:absolute;inset:0;background:#2B3A55"></div>
<img src="${art('machine')}" style="left:60px;top:200px;height:440px"><div class="cap" style="left:44px;top:40px;font-size:30px">기계가 사람의 목소리를<br>흉내 내서 새로운 말을 했어요.</div>`},
 {line:'AI는 사람의 목소리를 아주 비슷하게 흉내 낼 수 있단다. 목소리만 듣고는 알 수 없지.',html:()=>`<div style="position:absolute;inset:0;background:#E9E3D6"></div>${speed(950,420,140,80,'rgba(43,58,85,.14)')}
<img src="art/chief_explain.webp" style="left:820px;top:300px;height:400px">${sbox(720,60,480,'AI는 사람의 목소리를<br>아주 비슷하게<br>흉내 낼 수 있단다.<br><b style="color:#C8554B">목소리만 듣고는 알 수 없지.</b>',34,'br')}`}),
3:()=>two3({line:'가족만 아는 암호를 골랐어요.',html:()=>`<div style="position:absolute;inset:0;background:#C9D1DB"></div>
<img src="${art('ic3_penguin')}" style="left:150px;top:200px;height:320px"><div class="cap" style="left:44px;top:40px;font-size:30px">가족만 아는 암호를 골랐어요.</div>`},
 {line:'우리 집 진짜 암호는 집에 가서 정할래요. 쉿!',html:()=>`<div style="position:absolute;inset:0;background:#F6F3EC"></div>
<img src="${art('jun_relieved')}" style="left:760px;top:330px;height:320px">${sbox(740,70,440,'우리 집 진짜 암호는<br>집에 가서 정할래요. 쉿!',36,'br')}`}),
4:()=>two3({line:'엄마 목소리가 번호를 달라고 했어요. 저장된 번호로 걸어 진짜 엄마를 찾았어요.',html:()=>`<div style="position:absolute;inset:0;background:#2B3A55"></div>
${RINGP(60,200,240,260,'처음 보는 번호',NEWNUM,'번호 달래요')}${RINGP(330,200,240,260,'엄마',MOMNUM,'저장된 번호')}
<div class="cap" style="left:44px;top:40px;font-size:26px">엄마 목소리가 번호를 달라고 했어요.<br>저장된 번호로 걸어 진짜 엄마를 찾았어요.</div>`},
 {line:'진짜 엄마였어요! 진짜 가족도 확인하면 좋아한단다.',html:()=>`<div style="position:absolute;inset:0;background:#E9E3D6"></div>
<img src="${art('jun_relieved')}" style="left:680px;top:350px;height:300px"><img src="art/chief_praise.webp" style="left:1000px;top:300px;height:400px">
${sbox(700,250,250,'진짜 엄마였어요!',30,'bl',[880,455,34])}${sbox(960,170,270,'진짜 가족도<br>확인하면 좋아한단다.',30,'br')}`}),
5:()=>two3({line:'달라는 연락에는 열쇠를 썼어요.',html:()=>`<div style="position:absolute;inset:0;background:#C9D1DB"></div>
<div class="cap" style="left:44px;top:40px;font-size:30px">달라는 연락에는 열쇠를 썼어요.</div>${nrows(70,170,[['ic3_game','엄마 메신저'],['aunt_video','이모 영상통화']],44,110)}
<img src="art/ic2_key.webp" style="left:430px;top:420px;height:180px">`},
 {line:'달라는 연락이 오면, 확인!',html:()=>`<div style="position:absolute;inset:0;background:#D9A43A"></div>${speed(950,500,130,110,'rgba(16,20,27,.5)')}
<img src="${hero('found')}" style="left:880px;top:320px;height:380px"><div class="bub shout" style="left:700px;top:80px;width:420px;font-size:46px;--px:980;--py:330">달라는 연락이 오면,<br>확인!</div>`}),
end:()=>[[
{poly:L3[0],line:'그날 저녁, 준호네 식탁. 우리 가족 암호를 정하자. 좋아요! 우리 암호는... 쉿!',html:()=>`${LIV}<img src="${art('end_table_shh')}" style="left:150px;top:30px;height:370px">
<div class="cap" style="left:44px;top:40px;font-size:26px">그날 저녁, 준호네 식탁.</div>${sbox(474,96,200,'우리 가족 암호를<br>정하자.',22,'',[392,196,18])}${sbox(36,112,190,'좋아요!<br>우리 암호는… 쉿!',22,'',[286,206,16])}`},
{poly:L3[1],line:'며칠 뒤, 엄마에게서 전화가 왔어요. 엄마, 우리 집 암호는요? 엄마는 웃으며 암호를 맞혔어요. 확인해 줘서 고마워, 우리 아들.',html:()=>`<div style="position:absolute;inset:0;background:#F6F3EC"></div>
<img src="${art('end_family_call')}" style="left:740px;top:60px;height:340px"><div class="cap" style="left:730px;top:36px;font-size:22px">며칠 뒤, 엄마에게서 전화가 왔어요.</div>
${sbox(980,90,240,'엄마,<br>우리 집 암호는요?',24,'bl')}<img src="${art('mom_thanks')}" style="left:1080px;top:200px;height:190px">${sbox(990,276,140,'확인해 줘서<br>고마워,<br>우리 아들.',20,'',[1176,262,24])}`},
{poly:L3[2],line:'다시 탐정 사무소. 고마워요! 이제 달라는 연락이 오면 꼭 확인할게요.',html:()=>`<img src="art/bg_office_day.webp" style="left:0;top:414px;width:1280px;height:300px;object-fit:cover">
<img src="${art('jun_relieved')}" style="left:150px;top:440px;height:250px"><div class="cap" style="left:44px;top:436px;font-size:22px">다시 탐정 사무소.</div>${sbox(560,470,440,'고마워요! 이제 달라는 연락이 오면<br>꼭 확인할게요.',30,'tl')}`}],[
{poly:L2[0],line:'목소리가 같아도, 얼굴이 같아도. 확인!',html:()=>`<div style="position:absolute;inset:0;background:#D9A43A"></div>${speed(320,460,130,110,'rgba(16,20,27,.6)')}
<img src="${hero('bye')}" style="left:60px;top:330px;height:360px"><img src="art/chief_cheer.webp" style="left:330px;top:390px;height:300px">
${sbox(60,60,520,'목소리가 같아도,<br>얼굴이 같아도,',40,'bl')}<div class="fx" style="left:300px;top:250px;font-size:96px;transform:rotate(-6deg)">확인!</div>`},
{poly:L2[1],line:'세 번째 사건 해결! 다음 사건에서 또 만나!',html:()=>`<div style="position:absolute;inset:0;background:#2B3A55"></div>${speed(960,360,130,100,'rgba(241,238,230,.35)')}
<img src="art/ic2_key.webp" style="left:860px;top:220px;height:220px"><div class="fx" style="left:760px;top:90px;font-size:60px;transform:rotate(-6deg)">사건 No.03 해결!</div>
<div class="cap" style="left:760px;top:520px;font-size:32px">다음 사건에서 또 만나!</div>`}]]};
