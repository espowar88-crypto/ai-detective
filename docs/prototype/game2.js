/* ===================================================================
   사건 No.02 「공짜 날개의 비밀」 (12-17 시험판, 기획 Doc 안 A: 범인의 정보 조각 판)
   그림(다온·운영자·사진·아이콘)이 오기 전에는 아래 코드 그림으로 대신 보인다.
   =================================================================== */
let CASE=1,CC=CUTS;
const enc=s=>'data:image/svg+xml;utf8,'+encodeURIComponent(s);
const SV=(vb,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${body}</svg>`;
/* 임시 다온: 양 갈래 머리, 보라 맨투맨, 노란 헤드폰 */
function daonSVG(face,extra){const mouth={smile:'<path d="M88 118q12 10 24 0" stroke="#2B1B14" stroke-width="5" fill="none" stroke-linecap="round"/>',worry:'<path d="M90 122q10-7 20 0" stroke="#2B1B14" stroke-width="5" fill="none" stroke-linecap="round"/>',open:'<ellipse cx="100" cy="120" rx="9" ry="11" fill="#7A2E2A" stroke="#2B1B14" stroke-width="4"/>',small:'<path d="M93 120h14" stroke="#2B1B14" stroke-width="5" stroke-linecap="round"/>'}[face||'smile'];
return SV('0 0 200 260',`<path d="M28 260q4-74 72-80q68 6 72 80Z" fill="#7B5BA6" stroke="#10141B" stroke-width="6"/><path d="M70 186q30 22 60 0" fill="none" stroke="#5E4386" stroke-width="6"/>
<path d="M42 72q-26 30-12 70q8 16 18 6q-12-30 4-60Z" fill="#4A2E22" stroke="#10141B" stroke-width="5"/><path d="M158 72q26 30 12 70q-8 16-18 6q12-30-4-60Z" fill="#4A2E22" stroke="#10141B" stroke-width="5"/>
<circle cx="38" cy="84" r="8" fill="#E5B53A" stroke="#10141B" stroke-width="3"/><circle cx="162" cy="84" r="8" fill="#E5B53A" stroke="#10141B" stroke-width="3"/>
<ellipse cx="100" cy="96" rx="54" ry="60" fill="#F3D2B5" stroke="#10141B" stroke-width="6"/><path d="M46 92q4-56 54-58q50 2 54 58q-20-26-54-30q-34 4-54 30Z" fill="#4A2E22" stroke="#10141B" stroke-width="5" stroke-linejoin="round"/><path d="M100 36v26" stroke="#10141B" stroke-width="3"/>
<ellipse cx="80" cy="96" rx="6" ry="8" fill="#10141B"/><ellipse cx="120" cy="96" rx="6" ry="8" fill="#10141B"/>${mouth}
<path d="M52 172q48 34 96 0" fill="none" stroke="#E5B53A" stroke-width="12" stroke-linecap="round"/><rect x="36" y="160" width="26" height="30" rx="9" fill="#E5B53A" stroke="#10141B" stroke-width="4"/><rect x="138" y="160" width="26" height="30" rx="9" fill="#E5B53A" stroke="#10141B" stroke-width="4"/>${extra||''}`)}
const TABLET='<rect x="60" y="196" width="80" height="58" rx="8" fill="#2B3A55" stroke="#10141B" stroke-width="4"/><rect x="68" y="203" width="64" height="44" rx="4" fill="#C9D1DB"/>';
const FB={dao_worried:enc(daonSVG('worry',TABLET)),dao_show:enc(daonSVG('open',TABLET)),dao_confess:enc(daonSVG('small')),dao_happy:enc(daonSVG('smile',TABLET)),
dao_game:enc(daonSVG('smile',TABLET)),dao_excited:enc(daonSVG('open',TABLET)),dao_puzzled:enc(daonSVG('worry','<text x="160" y="40" font-size="54" font-family="Black Han Sans" fill="#2B3A55">?</text>')),dao_door:enc(daonSVG('worry',TABLET)),
op_laptop:'art/shadow_laptop.webp',op_shrug:'art/shadow_call.webp',ic2_phone:'art/phone.webp',ic2_lock:'art/symbol_secret_box.webp',
ic2_name:enc(SV('0 0 100 100','<rect x="10" y="26" width="80" height="54" rx="8" fill="#fff" stroke="#2B3A55" stroke-width="6"/><rect x="40" y="12" width="20" height="20" rx="4" fill="#C9D1DB" stroke="#2B3A55" stroke-width="5"/><path d="M24 50h52M24 64h34" stroke="#4A6FA5" stroke-width="6" stroke-linecap="round"/>')),
ic2_school:enc(SV('0 0 100 100','<path d="M14 88V44l36-20 36 20v44Z" fill="#E9E3D6" stroke="#2B3A55" stroke-width="6" stroke-linejoin="round"/><rect x="40" y="62" width="20" height="26" fill="#4A6FA5"/><path d="M50 24V6l16 6-16 6" fill="#C8554B" stroke="#2B3A55" stroke-width="4"/><circle cx="50" cy="44" r="7" fill="#D9A43A" stroke="#2B3A55" stroke-width="4"/>')),
ic2_home:enc(SV('0 0 100 100','<path d="M14 50L50 18l36 32" fill="none" stroke="#2B3A55" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M24 44v44h52V44" fill="#F1EEE6" stroke="#2B3A55" stroke-width="6"/><rect x="42" y="62" width="16" height="26" fill="#C8554B"/>')),
ic2_face:enc(SV('0 0 100 100','<circle cx="50" cy="52" r="36" fill="#F3D2B5" stroke="#2B3A55" stroke-width="6"/><circle cx="38" cy="48" r="5" fill="#2B3A55"/><circle cx="62" cy="48" r="5" fill="#2B3A55"/><path d="M38 66q12 10 24 0" stroke="#2B3A55" stroke-width="5" fill="none" stroke-linecap="round"/>')),
ic2_key:enc(SV('0 0 100 100','<circle cx="32" cy="50" r="18" fill="#D9A43A" stroke="#2B3A55" stroke-width="6"/><circle cx="32" cy="50" r="6" fill="#fff" stroke="#2B3A55" stroke-width="4"/><path d="M50 50h40M78 50v14M66 50v10" stroke="#2B3A55" stroke-width="7" stroke-linecap="round"/>')),
ic2_color:enc(SV('0 0 100 100','<path d="M50 12C24 12 10 30 10 50c0 22 18 38 36 38 8 0 8-8 4-12s0-10 8-10h12c12 0 20-8 20-22C90 26 72 12 50 12Z" fill="#F1EEE6" stroke="#2B3A55" stroke-width="6"/><circle cx="32" cy="40" r="7" fill="#C8554B"/><circle cx="52" cy="30" r="7" fill="#D9A43A"/><circle cx="70" cy="42" r="7" fill="#4A6FA5"/><circle cx="30" cy="62" r="7" fill="#5E8C61"/>')),
ic2_dragon:enc(SV('0 0 100 100','<ellipse cx="50" cy="60" rx="30" ry="26" fill="#7DBB6E" stroke="#2B3A55" stroke-width="6"/><circle cx="50" cy="36" r="22" fill="#7DBB6E" stroke="#2B3A55" stroke-width="6"/><path d="M34 18l4 10M66 18l-4 10" stroke="#2B3A55" stroke-width="6" stroke-linecap="round"/><circle cx="42" cy="34" r="4" fill="#2B3A55"/><circle cx="58" cy="34" r="4" fill="#2B3A55"/><path d="M76 52l16-8-6 18" fill="#E9C46A" stroke="#2B3A55" stroke-width="5" stroke-linejoin="round"/>')),
ic2_gift:enc(SV('0 0 100 100','<rect x="14" y="40" width="72" height="48" fill="#C8554B" stroke="#2B3A55" stroke-width="6"/><rect x="10" y="28" width="80" height="16" fill="#E07A6E" stroke="#2B3A55" stroke-width="6"/><path d="M50 28v60" stroke="#D9A43A" stroke-width="10"/><path d="M50 28c-14-20-30-8-18 0M50 28c14-20 30-8 18 0" fill="none" stroke="#2B3A55" stroke-width="5"/>')),
ic2_giftcard:enc(SV('0 0 100 100','<rect x="8" y="24" width="84" height="54" rx="8" fill="#D9A43A" stroke="#2B3A55" stroke-width="6"/><path d="M8 40h84" stroke="#2B3A55" stroke-width="5"/><rect x="18" y="54" width="34" height="12" rx="3" fill="#F1EEE6"/>')),
ic2_chat_lock:enc(SV('0 0 100 100','<path d="M12 18h76v50H40l-18 16V68H12Z" fill="#fff" stroke="#2B3A55" stroke-width="6" stroke-linejoin="round"/><rect x="36" y="40" width="28" height="22" rx="4" fill="#D9A43A" stroke="#2B3A55" stroke-width="4"/><path d="M42 40v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#2B3A55" stroke-width="5"/>')),
sticker_star:enc(SV('0 0 100 100','<path d="M50 6l13 28 30 3-23 20 7 30-27-16-27 16 7-30L7 37l30-3Z" fill="#E9C46A" stroke="#fff" stroke-width="10" stroke-linejoin="round"/><path d="M50 6l13 28 30 3-23 20 7 30-27-16-27 16 7-30L7 37l30-3Z" fill="none" stroke="#2B3A55" stroke-width="3" stroke-linejoin="round"/>')),
sticker_heart:enc(SV('0 0 100 100','<path d="M50 88S8 62 8 34a20 20 0 0 1 42-8 20 20 0 0 1 42 8c0 28-42 54-42 54Z" fill="#E88AA0" stroke="#fff" stroke-width="10"/><path d="M50 88S8 62 8 34a20 20 0 0 1 42-8 20 20 0 0 1 42 8c0 28-42 54-42 54Z" fill="none" stroke="#2B3A55" stroke-width="3"/>')),
sticker_bear:enc(SV('0 0 100 100','<circle cx="22" cy="24" r="14" fill="#A0703F" stroke="#fff" stroke-width="8"/><circle cx="78" cy="24" r="14" fill="#A0703F" stroke="#fff" stroke-width="8"/><circle cx="50" cy="54" r="38" fill="#A0703F" stroke="#fff" stroke-width="8"/><circle cx="50" cy="54" r="38" fill="none" stroke="#2B3A55" stroke-width="3"/><circle cx="36" cy="48" r="5" fill="#2B3A55"/><circle cx="64" cy="48" r="5" fill="#2B3A55"/><ellipse cx="50" cy="66" rx="14" ry="10" fill="#E8C9A0"/><circle cx="50" cy="62" r="4" fill="#2B3A55"/>')),
avatar_dragon:enc(SV('0 0 100 100','<circle cx="50" cy="50" r="46" fill="#DDF0D6" stroke="#2B3A55" stroke-width="5"/><circle cx="50" cy="52" r="26" fill="#7DBB6E" stroke="#2B3A55" stroke-width="5"/><path d="M34 30l4 10M66 30l-4 10" stroke="#2B3A55" stroke-width="6" stroke-linecap="round"/><circle cx="41" cy="50" r="4" fill="#2B3A55"/><circle cx="59" cy="50" r="4" fill="#2B3A55"/><path d="M42 62q8 6 16 0" stroke="#2B3A55" stroke-width="4" fill="none"/>')),
avatar_cat:enc(SV('0 0 100 100','<circle cx="50" cy="50" r="46" fill="#FBE3C8" stroke="#2B3A55" stroke-width="5"/><path d="M28 34l4-16 14 12M72 34l-4-16-14 12" fill="#E89A4A" stroke="#2B3A55" stroke-width="5" stroke-linejoin="round"/><circle cx="50" cy="54" r="26" fill="#E89A4A" stroke="#2B3A55" stroke-width="5"/><circle cx="41" cy="50" r="4" fill="#2B3A55"/><circle cx="59" cy="50" r="4" fill="#2B3A55"/><path d="M44 62l6 4 6-4" stroke="#2B3A55" stroke-width="4" fill="none"/>')),
avatar_robot:enc(SV('0 0 100 100','<circle cx="50" cy="50" r="46" fill="#DCE6F2" stroke="#2B3A55" stroke-width="5"/><rect x="26" y="32" width="48" height="40" rx="8" fill="#9AB0CC" stroke="#2B3A55" stroke-width="5"/><path d="M50 32v-10" stroke="#2B3A55" stroke-width="5"/><circle cx="50" cy="20" r="5" fill="#C8554B"/><circle cx="40" cy="50" r="6" fill="#fff" stroke="#2B3A55" stroke-width="3"/><circle cx="60" cy="50" r="6" fill="#fff" stroke="#2B3A55" stroke-width="3"/><path d="M40 64h20" stroke="#2B3A55" stroke-width="4"/>')),
tool_sticker:enc(SV('0 0 100 100','<rect x="10" y="14" width="80" height="72" rx="10" fill="#F1EEE6" stroke="#2B3A55" stroke-width="6"/><circle cx="32" cy="38" r="11" fill="#E9C46A"/><circle cx="64" cy="38" r="11" fill="#E88AA0"/><circle cx="32" cy="66" r="11" fill="#7DBB6E"/><circle cx="64" cy="66" r="11" fill="#4A6FA5"/>')),
tool_brush:enc(SV('0 0 100 100','<path d="M70 10l20 20-38 38-20-20Z" fill="#D9A43A" stroke="#2B3A55" stroke-width="6" stroke-linejoin="round"/><path d="M32 48l20 20c-6 14-22 22-40 22 0-18 6-36 20-42Z" fill="#4A6FA5" stroke="#2B3A55" stroke-width="6" stroke-linejoin="round"/>')),
tool_eraser:enc(SV('0 0 100 100','<path d="M14 64l38-38 34 34-26 26H36Z" fill="#E88AA0" stroke="#2B3A55" stroke-width="6" stroke-linejoin="round"/><path d="M36 42l34 34" stroke="#2B3A55" stroke-width="5"/><path d="M14 88h72" stroke="#2B3A55" stroke-width="5" stroke-linecap="round"/>'))};
FB.avatar_mine=FB.dao_happy;
document.addEventListener('error',e=>{const t=e.target;if(!t||t.tagName!=='IMG'||t.dataset.fb)return;const m=(t.getAttribute('src')||'').match(/art\/([a-z0-9_]+)\.webp/);if(m&&FB[m[1]]){t.dataset.fb=1;t.src=FB[m[1]]}},true);
const art=k=>`art/${k}.webp`;

/* ===== 사건별 설정 ===== */
const CS1={n:1,pages:PAGES,cuts:CUTS,flow:FLOW,chap:CHAP,chline:CHLINE,ask:ASK,askImg:p=>art('friend_'+p),askDone:'정보를 모았어요! 하늘이는 택배를 시키지 않았어요.'};
let CS=CS1;
function setCase(n){CASE=n;document.body.dataset.cs=n;CS=n===1?CS1:n===4?mkCase4():n===3?mkCase3():mkCase2();CC=CS.cuts;FLOW=CS.flow;CHAP=CS.chap;CHLINE=CS.chline;ASK=CS.ask;
$('ttlT').innerHTML=`사건 No.0${n}<br><b>시작!</b>`}

/* ===== No.02 데이터 ===== */
const SLOTS=[{id:'name',w:'이름',ic:'ic2_name'},{id:'school',w:'학교',ic:'ic2_school'},{id:'home',w:'사는 곳',ic:'ic2_home'},{id:'face',w:'얼굴',ic:'ic2_face'},{id:'phone',w:'전화번호',ic:'ic2_phone'},{id:'pw',w:'비밀번호',ic:'ic2_key'}];
const slotsFor=lv=>lv==='다'?SLOTS.filter(s=>['name','face','home','phone'].includes(s.id)):SLOTS;
let BD=null;/* 판 상태: id -> ''(빈칸) | 'taken'(이미 가져감) | 'leak'(새는 중) | 'lock'(어른과 함께 지킴) */
const APPS={profile:{w:'프로필',line:'프로필에 뭐가 보이지?'},photo:{w:'사진첩',line:'사진 속을 살펴보자.'},post:{w:'게시판',line:'다온이가 쓴 글을 볼까?'}};
Object.assign(C,{secretA:{img:'symbol_secret_box',w:'비밀이에요'},tellA:{img:'ic2_phone',w:'알려 줘요'},tellBit:{img:'ic_question',w:'조금만 알려 줘요'},
 adultSay:{img:'symbol_show_adult',w:'어른에게 말해요'},hideA:{img:'secret_box',w:'숨겨요'},fixAlone:{img:'tool_eraser',w:'혼자 고쳐요'},
 tHide:{img:'tool_sticker',w:'가려요'},tChange:{img:'tool_brush',w:'바꿔요'},tErase:{img:'tool_eraser',w:'지워요'},
 home:{img:'ic2_home',w:'사는 곳'},color:{img:'ic2_color',w:'좋아하는 색'},chara:{img:'ic2_dragon',w:'좋아하는 캐릭터'},food:{img:'svg:heart',w:'좋아하는 음식'}});
const TOOLS=['tHide','tChange','tErase'];
const WRONG_TOOL={profile:{tHide:'얼굴을 스티커로 가리면 이상해. 다른 방법은?',tErase:'프로필을 지우면 게임을 못 해. 다른 방법은?'},
 photo:{tChange:'바꿔도 표지판은 그대로야. 다른 방법은?',tErase:'이 사진은 아직 안 올렸어. 지울 필요 없이, 다른 방법은?'},
 post:{tHide:'글자는 스티커로 가려도 글이 남아 있어. 다른 방법은?',tChange:'바꿔도 벌써 본 사람이 있어. 다른 방법은?'}};
const DMS=[
 {n:1,from:'날개를 보내려면 전화번호가 필요해요.',ans:'r1a',pool:{'다':['r1a','r1b'],'나':['r1a','r1b'],'가':['r1a','r1b','r1c']},reply:'비밀이에요.',sig:[]},
 {n:2,skip:['다'],from:'게임 비밀번호도 알려 주세요. 확인만 할게요.',ans:'r2a',pool:{'나':['r2a','r2b'],'가':['r2a','r2b','r2c']},reply:'비밀번호는 아무에게도 안 알려 줘요.'},
 {n:3,from:'지금 안 하면 날개가 사라져요! 아무한테도 말하지 마세요.',ans:'r3a',pool:{'다':['r3a','r3b'],'나':['r3a','r3b'],'가':['r3a','r3b','r3c']}},
 {n:4,from:'다온이 얼굴 사진 갖고 있어요. 이름도 학교도 알아요. 상품권 번호 안 보내면 이 사진, 반 친구들한테 다 퍼뜨릴 거예요.',fromEasy:'상품권 번호 보내 주세요.',ans:'r4a',pool:{'다':['r4a','r4b'],'나':['r4a','r4b'],'가':['r4a','r4b','r4c']}}];
Object.assign(C,{r1a:{img:'symbol_secret_box',w:'비밀이에요'},r1b:{img:'ic2_phone',w:'번호 보내기'},r1c:{img:'friend_show',w:'엄마 번호 알려 줄게요'},
 r2a:{img:'ic2_lock',w:'비밀번호는 아무에게도 안 알려 줘요',s:'안 알려 줘요'},r2b:{img:'ic2_key',w:'비밀번호 보내기'},r2c:{img:'ic_question',w:'힌트만 줄게요'},
 r3a:{img:'symbol_show_adult',w:'답장하지 않고 어른에게 보여 줘요'},r3b:{img:'ic_clock',w:'빨리 보낼게요'},r3c:{img:'ic2_face',w:'사진만 보낼게요'},
 r4a:{img:'symbol_show_adult',w:'보내지 않고, 지우지 않고, 바로 어른에게 보여 줘요'},r4b:{img:'ic2_giftcard',w:'몰래 상품권 보내기'},r4c:{img:'tool_eraser',w:'대화 지우고 잊기'}});
const DMSIG=[{id:'a',t:'오늘만! 공짜 황금 날개를 드려요.',note:'공짜래요',ic:'ic2_gift',sig:1},{id:'b',t:'날개를 보내려면 전화번호가 필요해요.',ic:'ic2_phone'},
 {id:'c',t:'게임 비밀번호도 알려 주세요.',note:'비밀번호 달래요',ic:'ic2_key',sig:1},{id:'d',t:'지금 안 하면 날개가 사라져요!',note:'빨리 하래요',ic:'ic_clock',sig:1},{id:'e',t:'아무한테도 말하지 마세요.',note:'말하지 말래요',ic:'ic_secret',sig:1}];

function mkCase2(){BD=null;APPORD=[];PST={};DMLOG=[];
const flow=[
 {ch:1,type:'ask',key:'1장',ask:'다온이에게 물어봐요. 카드를 눌러요.'},
 {ch:1,type:'stopsig',key:'1장 멈춤 신호',ask:'쪽지에서 이상한 곳을 찾아 눌러요.'},
 {ch:1,type:'boardq',id:'1-판',ask:'범인이 알고 싶은 것은 무엇일까요?',ans:'home',pool:{'다':['home','color'],'나':['home','color','chara'],'가':['home','color','chara','food']}},
 {ch:1,type:'chief',ask:'반장님 이야기를 들어 봐요.',lines:['반장님은 탐정 사무소의 어른이에요. 어려운 일이 생기면 함께 생각해 줘요.','다온이 태블릿을 같이 살펴보자꾸나.'],img:'chief_hello'},
 {ch:1,type:'hub'}];
return {n:2,pages:PAGES2,cuts:CUTS2,flow,chap:{1:'의뢰 듣기',5:'쪽지',6:'반장님 보고'},chline:{1:'다온이 이야기를 들어 보자.',5:'쪽지가 왔어. 먼저 멈추자!',6:'반장님께 말씀드리자.'},
 ask:[{id:'got',img:'ic2_gift',w:'뭘 받았어?',a:'공짜 황금 날개를 준대요!',img2:'show',reply:'그랬구나. 적어 둘게.'},
  {id:'told',img:'ic2_chat_lock',w:'뭘 알려 줬어?',a:'음성 채팅으로 이름이랑 학교를 말했어요…',img2:'worried',reply:'그랬구나. 적어 둘게.'},
  {id:'pic',img:'ic2_face',w:'사진도 보냈어?',a:'네… 얼굴 확인이 필요하다고 해서 한 장 보냈어요.',img2:'confess',reply:'그랬구나. 적어 둘게.'},
  {id:'fav',img:'ic2_dragon',w:'좋아하는 캐릭터는?',a:'용이요!',lv:'가',img2:'happy',reply:'그랬구나. 적어 둘게.'}],
 askImg:p=>art('dao_'+p),askDone:null}}
let APPORD=[];

/* ===== 공통 그리기: 태블릿 + 정보 조각 판 ===== */
function boardHTML(opt){const lv=S.level,o=opt||{};return `<div class="bd2${o.big?' big':''}${o.foot?' foot':''}" id="bd2"><div class="bt">범인의 정보 조각 판</div><div class="sl6">${slotsFor(lv).map(s=>`<button class="slot ${BD&&BD[s.id]||''}" data-s="${s.id}" id="sl_${s.id}"><img src="${art(s.ic)}" alt=""><span>${s.w}</span><i class="cap2"></i><i class="lk"></i></button>`).join('')}</div>${o.foot||''}</div>`}
function setSlot(id,st){if(!BD)return;BD[id]=st;const e=$('sl_'+id);if(e){e.className='slot '+st;if(st&&!reduce){e.classList.add('pop');setTimeout(()=>e.classList.remove('pop'),500)}}}
/* 붉은 실: 태블릿 속 자리 → 판의 칸 */
function thread(from,slot){const sv=$('thr');if(!sv)return null;const s=$('sl_'+slot);if(!s)return null;const r=R.getBoundingClientRect(),k=r.width/1280,b=s.getBoundingClientRect(),P0=$('play').getBoundingClientRect();
const x2=(b.left-P0.left)/k+12,y2=(b.top-P0.top)/k+b.height/k/2,[x1,y1]=from;const mx=(x1+x2)/2,my=Math.max(y1,y2)+40;
const g=document.createElementNS(SVGNS,'g');g.innerHTML=`<path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="rgba(30,18,10,.35)" stroke-width="3" transform="translate(3 7)"/><path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="#A8382F" stroke-width="3"/><circle cx="${x1}" cy="${y1}" r="7" fill="#C8554B" stroke="#10141B" stroke-width="2"/>`;sv.appendChild(g);
if(!reduce)g.querySelectorAll('path').forEach(p=>{const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.getBoundingClientRect();p.style.transition='stroke-dashoffset .6s';p.style.strokeDashoffset=0});sfxPin();return g}
function cutThreads(){const sv=$('thr');if(!sv)return;sv.querySelectorAll('g').forEach(g=>{if(reduce){g.remove();return}g.style.transition='opacity .5s, transform .5s';g.style.transformOrigin='center';g.style.opacity=0;g.style.transform='translateY(30px)';setTimeout(()=>g.remove(),520)})}
function tabFrame(inner,head){return `<div class="tabf"><div class="tabh">${head||''}</div>${inner}</div>`}

/* ===== 1장: 쪽지의 멈춤 신호 ===== */
const B2={};const fadeBelt=()=>{const ts=[...document.querySelectorAll('#play .tbelt')];setTimeout(()=>ts.forEach(t=>t.classList.add('gone')),reduce?0:1300)};
B2.stopsig=(Q,lv,P)=>{const L=[{id:0,t:'[운영자] 안녕하세요!',ic:'shadow_laptop'},{id:1,t:'오늘만! 공짜 황금 날개를 드려요.',sig:1,note:'공짜래요',ic:'ic2_gift'},{id:2,t:'확인이 필요해요. 이름이 뭐예요?',sig:lv!=='다',note:'운영자가 쪽지로 물어요',ic:'ic2_name'}];
P.innerHTML=`<img class="hn" src="${art('dao_puzzled')}" alt="" style="height:300px;top:60px">`+L.map((s,k)=>`<button class="part sg" data-v="${s.id}" style="left:330px;top:${20+k*118}px;width:900px;height:100px"><em><img src="${art(s.ic)}" alt=""></em><span>${s.t}</span></button>`).join('')+`<img class="stopst" id="stopst" src="${art('symbol_stop')}" alt="">`;
const need=L.filter(s=>s.sig),got=new Set();if(lv==='다')P.querySelector('.sg[data-v="1"]').classList.add('clue');
P.querySelectorAll('.sg').forEach(b=>b.onclick=()=>{if(cur.done)return;const s=L[+b.dataset.v];cur.taps++;if(!s.sig){say('thinking',lv==='다'&&s.id===2?'이 말도 이상하지만, 먼저 공짜를 찾아봐요.':'인사는 이상하지 않아요.');return}
 if(got.has(s.id))return;got.add(s.id);b.classList.add('ok');sfxOk();speak(s.note+'!');
 if(got.size===need.length){setTimeout(()=>{sfxStamp();$('stopst').classList.add('on');infoDone('이상하면 멈춰요!','found')},reduce?100:1100)}});
cur.hint=()=>{const b=[...P.querySelectorAll('.sg')].find(x=>L[+x.dataset.v].sig&&!x.classList.contains('ok'));if(b)b.classList.add('hint')};
setTimeout(()=>say('thinking','잠깐, 이 쪽지 뭔가 이상하지 않아?'),reduce?0:300);Q.say=false;setTimeout(()=>{$('qtext').textContent=Q.ask},reduce?0:2700);setTimeout(()=>speak(Q.ask),reduce?0:3000)};

/* ===== 1장: 판 세우기 + 채점 질문 ===== */
B2.boardq=(Q,lv,P)=>{BD={};slotsFor(lv).forEach(s=>BD[s.id]='');['name','school','face'].forEach(k=>{if(k in BD)BD[k]='taken'});
const ids=shuffle(Q.pool[lv],5),n=ids.length,w=n===4?150:190,gap=n===4?12:18;
P.innerHTML=boardHTML({foot:''})+`<div class="bqh">다온이가 이미 알려 준 것은 빨간 칸이에요.</div>`+ids.map((id,k)=>`<button class="ch" data-v="${id}" style="left:${30+k*(w+gap)}px;top:150px;width:${w}px;height:250px;font-size:${n===4?28:34}px">${pic(C[id].img)}${C[id].w}</button>`).join('');
P.querySelectorAll('#bd2 .slot').forEach(b=>{if(BD[b.dataset.s]!=='taken')b.classList.add('q')});
P.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(cur.done)return;
 if(v===Q.ans){answer(v,b);say('happy','맞아! 판에 붙여 둘게.');setSlot('home','leak');setTimeout(()=>P.querySelectorAll('#bd2 .slot.q').forEach(x=>x.classList.add('want')),600);return}
 answer(v,b);say('thinking','이건 알아도 다온이를 찾을 수 없어.')});
setTimeout(()=>say('thinking','범인의 눈으로 보자. 이 사람은 다온이에 대해 뭘 알고 싶을까?'),reduce?0:200);Q.say=false;setTimeout(()=>{sayOff();setQ(Q.ask)},reduce?0:5200)};

/* ===== 태블릿 홈: 앱 고르기 (2~4장 순서는 반이 고름) ===== */
B2.hub=(Q,lv,P)=>{const done=APPORD.map(a=>a.app),all3=done.length>=3;if(BD&&BD.home==='leak')setSlot('home','');
const icon={profile:'<circle cx="50" cy="38" r="18" fill="#F1EEE6"/><path d="M18 88q4-30 32-30t32 30Z" fill="#F1EEE6"/>',photo:'<rect x="14" y="24" width="72" height="56" rx="8" fill="#F1EEE6"/><path d="M20 74l20-24 14 14 10-10 16 20Z" fill="#5E8C61"/><circle cx="66" cy="40" r="7" fill="#D9A43A"/>',post:'<rect x="18" y="14" width="64" height="72" rx="6" fill="#F1EEE6"/><path d="M28 32h44M28 46h44M28 60h30" stroke="#2B3A55" stroke-width="6" stroke-linecap="round"/>',dm:'<rect x="12" y="24" width="76" height="52" rx="6" fill="#F1EEE6"/><path d="M14 28l36 26 36-26" fill="none" stroke="#2B3A55" stroke-width="6"/>'};
const col={profile:'#4A6FA5',photo:'#5E8C61',post:'#B07F1E',dm:'#C8554B'};
const ap=['profile','photo','post','dm'].map(k=>{const lock=k==='dm'&&!all3,ok=done.includes(k);return `<button class="appb${lock?' lock':''}${ok?' did':''}${k==='dm'&&all3?' ding':''}" data-a="${k}"><svg viewBox="0 0 100 100" width="96" height="96"><rect x="2" y="2" width="96" height="96" rx="22" fill="${col[k]}" stroke="#10141B" stroke-width="4"/>${icon[k]}</svg><span>${k==='dm'?'쪽지':APPS[k].w}</span>${ok?'<i class="ck">'+SVG.check+'</i>':''}${k==='dm'&&all3?'<i class="dot"></i>':''}</button>`}).join('');
P.innerHTML=tabFrame(`<div class="home2">${ap}</div>`,'다온이 태블릿')+boardHTML();
$('actTag').textContent='다온이 태블릿';
P.querySelectorAll('.appb').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(b.classList.contains('lock')){speak('쪽지는 세 앱을 다 보고 열어요.');return}if(b.classList.contains('did')){speak('이미 살펴봤어요.');return}openApp(a)});
if(all3){Q.say=false;$('qtext').textContent='띠링! 쪽지가 왔어요.';setTimeout(()=>{sfxPop();speak('띠링! 쪽지가 왔어요.',()=>say('found','범인이 또 왔어!'))},reduce?0:400)}
else{Q.say=false;setQ(done.length?'다음에는 어디를 볼까요?':'다온이 태블릿이에요. 어떤 앱부터 살펴볼까요?')}
cur.done=true;cur.hint=()=>{const b=P.querySelector('.appb:not(.did):not(.lock)');if(b)b.classList.add('hint')}};
function openApp(a){if(a==='dm'){const st=[];DMS.forEach(d=>{st.push({ch:5,type:'dm',id:'쪽지'+d.n,dm:d,skip:d.skip,ask:'어떻게 답장할까요?'});if(d.n===3)st.push({ch:5,type:'dmsig',key:'5장 이상한 말',skip:['다'],ask:'쪽지에서 이상한 말을 찾아 눌러요.'})});
 st.push({ch:5,type:'three',key:'5장 세 카드'});
 st.push({ch:6,type:'card',id:'6-1',ask:'반장님: 모르는 사람이 내 정보를 물으면?',ans:'secretA',pool:{'다':['secretA','tellA'],'나':['secretA','tellA'],'가':['secretA','tellA','tellBit']},praise:'그렇지! 비밀이란다.',praiseBy:'chief'});
 st.push({ch:6,type:'card',id:'6-2',ask:'반장님: 벌써 알려 준 게 있으면?',ans:'adultSay',pool:{'다':['adultSay','hideA'],'나':['adultSay','hideA'],'가':['adultSay','hideA','fixAlone']},praise:'말해 줘서 고맙구나.',praiseBy:'chief'});
 st.push({ch:6,type:'confess',key:'털어놓기',ask:'빨간 칸을 눌러서 반장님께 가져가요.'});
 FLOW.splice(fi+1,FLOW.length,...st);nextStep();return}
const ord=APPORD.length+1,ch=ord+1;APPORD.push({app:a,ord});CHAP[ch]=APPS[a].w;CHLINE[ch]=APPS[a].line;S.log.push({key:'앱 순서',info:true,order:APPORD.map(x=>APPS[x.app].w).join('→')});
const W=APPS[a].w,st=[{ch,type:'find',app:a,ord,key:W+' 찾기'},{ch,type:'tool',app:a,ord,id:W+' 도구',ask:'탐정 도구함에서 알맞은 도구를 골라요.',ans:{profile:'tChange',photo:'tHide',post:'tErase'}[a]}];
if(a==='profile'){st.push({ch,type:'avatar',app:a,id:'프로필 그림',ask:'무엇으로 바꿀까요?'});st.push({ch,type:'nick',app:a,id:'프로필 별명',skip:['다'],ask:'어떤 별명으로 바꿀까요?'})}
if(a==='photo')st.push({ch,type:'sticker',app:a,id:'사진 가리기',ask:'스티커를 고르고, 가릴 곳을 눌러요.'});
if(a==='post')st.push({ch,type:'del',app:a,id:'게시판 지우기',ask:'어떻게 할까요?'});
st.push({ch,type:'appdone',app:a});st.push({ch,type:'hub'});
FLOW.splice(fi+1,FLOW.length,...st);nextStep()}

/* ===== 앱 화면 (코드 그림) ===== */
const PROF={face:{x:126,y:88,w:96,h:104},tag:{x:148,y:232,w:74,h:44},intro:{x:340,y:262,w:262,h:118}};
const SIGN={x:416,y:107,w:98,h:88};/* 사진(520×390) 안 표지판 */
function appScreen(a,lv,st){st=st||{};
if(a==='profile'){const nm=lv!=='다',intro=lv==='가';return `<div class="as prof"><div class="atop">○○월드 · 내 프로필</div>
<div class="pph">${st.avatar?`<img class="avb" src="${art('avatar_'+st.avatar)}" alt="">`:`<img src="${art('photo_profile')}" alt="">${nm?'<b class="ptag">김다온</b>':''}`}</div>
<div class="pnm">${st.nick||(nm?'김다온':'다온')}<small>Lv.12</small></div><div class="pfav"><img src="${art('ic2_dragon')}" alt="">좋아하는 것: 용</div>
<div class="pin2" style="left:${PROF.intro.x}px;top:${PROF.intro.y}px">${st.nick?'안녕! 같이 놀자.':intro?'안녕! 김다온이야.<br>○○초 3반이야.':'안녕! 같이 놀자.'}</div></div>`}
if(a==='photo'){return `<div class="as pho"><div class="atop">사진첩 · 우리 집 앞 눈사람</div><div class="snow"><img src="${art('photo_snowman')}" alt=""><div class="sign">○○아파트<br>101동</div>${st.stk?stkHTML(st.stk):''}</div><div class="upl">올리기</div></div>`}
if(a==='post'){return `<div class="as pst"><div class="atop">○○월드 게시판</div>${st.gone?'<div class="gone2">지운 글이에요.</div>':`<div class="post"><b>친구 구해요!</b>${lv==='가'?'<p class="fav">좋아하는 게임: ○○월드</p>':''}<p class="num">제 번호 010-0000-0000<br>문자 주세요</p><div class="by">글쓴이: 다온</div></div>
<div class="cmt"><i></i><span><b>모르는 사람</b> 번호 저장했어요~</span></div>`}</div>`}}
const stkHTML=k=>`<img class="stk" src="${art('sticker_'+k)}" alt="" style="left:${SIGN.x-14}px;top:${SIGN.y-18}px;width:${SIGN.w+28}px">`;
function snowSVG(small){return `<svg viewBox="0 0 560 330" width="560" height="330"><rect width="560" height="330" fill="#BFD4EA"/><rect x="250" y="20" width="300" height="260" fill="#E9E3D6" stroke="#2B3A55" stroke-width="5"/>
${[0,1,2].map(r=>[0,1,2,3].map(c=>`<rect x="${270+c*68}" y="${120+r*52}" width="44" height="34" fill="#9FB6D2" stroke="#2B3A55" stroke-width="3"/>`).join('')).join('')}
<rect x="${small?400:372}" y="${small?62:52}" width="${small?100:156}" height="${small?54:78}" fill="#fff" stroke="#2B3A55" stroke-width="4"/>
<path d="M0 270h560v60H0Z" fill="#F6F7FA"/><circle cx="150" cy="250" r="56" fill="#fff" stroke="#2B3A55" stroke-width="5"/><circle cx="150" cy="166" r="38" fill="#fff" stroke="#2B3A55" stroke-width="5"/>
<circle cx="138" cy="160" r="5" fill="#2B3A55"/><circle cx="162" cy="160" r="5" fill="#2B3A55"/><path d="M150 170l22 6-22 4Z" fill="#E89A4A"/><path d="M118 196q32 14 64 0" stroke="#C8554B" stroke-width="10" fill="none"/>
<path d="M40 270V150" stroke="#6B4A2A" stroke-width="12"/><circle cx="40" cy="130" r="36" fill="#5E8C61" stroke="#2B3A55" stroke-width="4"/></svg>`}
/* 찾을 곳 (태블릿 화면 620×450 안 좌표) */
function spotsFor(a,lv){
if(a==='profile')return [{id:'face',...PROF.face,note:'얼굴',slot:'face',say:'다온이 얼굴이 보여!'},...(lv!=='다'?[{id:'tag',...PROF.tag,note:'이름표',slot:'name',say:'이름표에 이름이 있어!'}]:[]),...(lv==='가'?[{id:'intro',...PROF.intro,note:'소개 글',slot:'school',say:'소개 글에 이름이랑 학교가 있어!'}]:[])];
if(a==='photo')return [{id:'sign',x:50+SIGN.x,y:52+SIGN.y,w:SIGN.w,h:SIGN.h,note:'표지판',slot:'home',say:'표지판에 아파트 이름이 보여!'}];
if(a==='post')return [{id:'num',x:40,y:lv==='가'?178:136,w:540,h:96,note:'전화번호',slot:'phone',say:'전화번호가 있어!'}]}
function decoysFor(a,lv){
if(a==='profile')return [{x:340,y:70,w:262,h:90,say:'게임 레벨은 괜찮아.'},{x:340,y:170,w:262,h:70,say:'좋아하는 것은 괜찮아.'},...(lv==='가'?[]:[{x:340,y:262,w:262,h:118,say:'인사는 괜찮아.'}])];
if(a==='photo')return [{x:89,y:192,w:176,h:244,say:'눈사람은 괜찮아.'},{x:50,y:52,w:160,h:140,say:'나무와 하늘은 괜찮아.'},{x:300,y:180,w:150,h:200,say:'문은 괜찮아.'}];
if(a==='post')return [{x:40,y:70,w:540,h:56,say:'제목은 괜찮아.'},...(lv==='가'?[{x:40,y:126,w:540,h:50,say:'좋아하는 게임은 괜찮아.'}]:[]),{x:40,y:330,w:540,h:80,say:'댓글은 다온이 정보가 아니야.'}]}

/* ===== 찾기: 돋보기로 비추고 렌즈 안을 눌러 찾음 (1차시와 같은 조작) ===== */
B2.find=(Q,lv,P)=>{const a=Q.app,SP=spotsFor(a,lv),DC=decoysFor(a,lv);
P.innerHTML=`<div class="sph tabs" id="sph"><div class="cnt" id="cnt">${appScreen(a,lv)}${SP.map(s=>`<div class="spot ${lv==='다'?'glow':''}" id="sp_${s.id}" style="left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px"></div>`).join('')}<svg class="rings" id="rings" viewBox="0 0 620 450"></svg></div><div class="dark" id="dark"></div><div class="lens" id="lens"><div class="glass"><div class="bulge"><div class="zoom" id="zoom"></div></div></div></div></div>`+boardHTML()+`<svg id="thr" class="thr" viewBox="0 0 1280 480"></svg>`;
Q.ask={profile:'돋보기로 비추고, 다온이 정보가 보이는 곳을 눌러요.',photo:'사진에서 다온이가 사는 곳을 알 수 있는 곳을 찾아요.',post:'글에서 다온이 정보를 찾아 눌러요.'}[a];
const ph=$('sph'),lens=$('lens'),dark=$('dark'),found=new Set(),LR=130,LIR=LR-12,ZM=1.2,zoom=$('zoom'),cnt=$('cnt');let pos=[310,225],drag=false,start=null,inLens=false,moved=0,miss=0;
const sync=()=>{zoom.innerHTML=cnt.innerHTML.replace(/ id="[^"]*"/g,'')};sync();
const put=p=>{pos=p;lens.style.left=(p[0]-LR)+'px';lens.style.top=(p[1]-LR)+'px';dark.style.setProperty('--mx',p[0]+'px');dark.style.setProperty('--my',p[1]+'px');zoom.style.transformOrigin=`${p[0]}px ${p[1]}px`;zoom.style.transform=`translate(${-(p[0]-LIR)}px,${-(p[1]-LIR)}px) scale(${ZM})`};put(pos);
const loc=e=>{const r=ph.getBoundingClientRect(),k=r.width/620;return [Math.max(0,Math.min(620,(e.clientX-r.left)/k)),Math.max(0,Math.min(450,(e.clientY-r.top)/k))]};
const near=(p,s,m)=>p[0]>s.x-m&&p[0]<s.x+s.w+m&&p[1]>s.y-m&&p[1]<s.y+s.h+m;
const ring=s=>{const e=document.createElementNS(SVGNS,'ellipse');e.setAttribute('cx',s.x+s.w/2);e.setAttribute('cy',s.y+s.h/2);e.setAttribute('rx',s.w/2+14);e.setAttribute('ry',s.h/2+12);e.setAttribute('class','pen');$('rings').appendChild(e);setTimeout(sync,reduce?0:650)};
const check=p=>{cur.taps++;const s=SP.find(s=>!found.has(s.id)&&near(p,s,16));
 if(s){found.add(s.id);ring(s);$('sp_'+s.id).classList.remove('glow','hint');sfxOk();say('found',s.say);const pr=$('play').getBoundingClientRect(),k=R.getBoundingClientRect().width/1280,r=ph.getBoundingClientRect();
  thread([(r.left-pr.left)/k+(s.x+s.w/2)*(r.width/k/620),(r.top-pr.top)/k+(s.y+s.h/2)*(r.height/k/450)],s.slot);if(BD[s.slot]!=='taken')setSlot(s.slot,'leak');else{const e=$('sl_'+s.slot);e.classList.add('pop');setTimeout(()=>e.classList.remove('pop'),500)}
  if(found.size===SP.length&&!cur.done){ph.classList.add('done');setTimeout(()=>infoDone('다 찾았어!','found'),reduce?200:1600)}return}
 if(SP.some(s=>near(p,s,16)))return;miss++;const d=DC.find(d=>near(p,d,4));say('thinking',d?d.say:'여기는 아니에요. 다른 곳을 비춰 봐요.');if(Q.ord===2&&miss>=2)cur.hint()};
ph.onpointerdown=e=>{drag=true;try{ph.setPointerCapture(e.pointerId)}catch(_){};const p=loc(e);start=p;moved=0;inLens=Math.hypot(p[0]-pos[0],p[1]-pos[1])<=LIR;if(!inLens)put(p)};
ph.onpointermove=e=>{if(!drag)return;const p=loc(e);moved=Math.max(moved,Math.hypot(p[0]-start[0],p[1]-start[1]));if(!inLens||moved>12)put(p)};
ph.onpointerup=e=>{if(!drag)return;drag=false;if(inLens&&moved<=12){const q=loc(e);check([pos[0]+(q[0]-pos[0])/ZM,pos[1]+(q[1]-pos[1])/ZM])}};
ph.onpointercancel=ph.onlostpointercapture=()=>{drag=false};
cur.hint=()=>{const s=SP.find(s=>!found.has(s.id));if(s){$('sp_'+s.id).classList.add('hint','glow');sync()}};
/* 처음 연 앱: 탐정이 한 곳을 먼저 보여 줌 */
if(Q.ord===1&&lv!=='다')setTimeout(()=>{if(cur.done)return;const s=SP[0];put([s.x+s.w/2,s.y+s.h/2]);$('sp_'+s.id).classList.add('glow');sync();say('found','여기 봐!')},reduce?0:2600)};

/* ===== 지키기 도구 고르기 (첫 시도 채점) ===== */
B2.tool=(Q,lv,P)=>{const a=Q.app;P.innerHTML=tabFrame(appScreen(a,lv),'')+boardHTML({foot:`<div class="tbelt">${TOOLS.map(t=>`<button class="ch tool" data-v="${t}">${pic(C[t].img)}${C[t].w}</button>`).join('')}</div>`});
P.querySelectorAll('.tool').forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(cur.done)return;if(v===Q.ans){answer(v,b);fadeBelt();say('happy',{tChange:'바꿔요! 내 정보 대신 다른 것으로.',tHide:'가려요! 올리기 전에 가리자.',tErase:'지워요! 올린 글을 지우자.'}[v]);return}
 answer(v,b);sayOff();setTimeout(()=>say('thinking',WRONG_TOOL[a][v]),50)});
if(Q.ord===1)setTimeout(()=>{if(cur.done)return;P.querySelector(`.tool[data-v="${Q.ans}"]`).classList.add('clue');say('found','이걸로 해 볼까?')},reduce?0:2400)};

/* 프로필: 그림 바꾸기 */
B2.avatar=(Q,lv,P)=>{const opts=shuffle(['dragon','cat','robot','mine'],3).slice(0,lv==='다'?2:lv==='나'?3:4);if(!opts.includes('mine'))opts[opts.length-1]='mine';if(!opts.some(o=>o!=='mine'))opts[0]='dragon';
const nm={dragon:'용',cat:'고양이',robot:'로봇',mine:'내 사진'};P.innerHTML=tabFrame(appScreen('profile',lv),'')+boardHTML({foot:`<div class="tbelt">${opts.map(o=>`<button class="ch tool av" data-v="${o}"><img src="${art(o==='mine'?'photo_profile':'avatar_'+o)}" alt="">${nm[o]}</button>`).join('')}</div>`});
Q.ans=opts.find(o=>o!=='mine');
P.querySelectorAll('.av').forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(cur.done)return;if(v!=='mine'){Q.ans=v;answer(v,b);cur.av=v;PST.avatar=v;fadeBelt();$('play').querySelector('.tabf').outerHTML;P.querySelector('.tabf').innerHTML='<div class="tabh"></div>'+appScreen('profile',lv,PST);say('happy','좋아! 얼굴 대신 캐릭터야.');return}
 cur.taps++;if(cur.first===null)cur.first=false;if(!cur.wrong.includes('내 사진'))cur.wrong.push('내 사진');b.classList.add('nope');setTimeout(()=>b.classList.remove('nope'),420);say('thinking','내 얼굴이 또 보이면 안 돼. 다른 그림은?');if(cur.wrong.length>=HINT_AT[lv])giveHint()})};
let PST={};
const _nameOf=nameOf;nameOf=v=>{if(CASE===1)return _nameOf(v);if(C[v])return C[v].w;if(v==='mine')return '내 사진';return String(v)};
B2.nick=(Q,lv,P)=>{const opts=lv==='가'?['용사다온','김다온 일이삼']:['용사다온'];Q.ans='용사다온';
P.innerHTML=tabFrame(appScreen('profile',lv,PST),'')+boardHTML({foot:`<div class="tbelt">${shuffle(opts,4).map(o=>`<button class="ch tool nk" data-v="${o}"><img src="${art(o==='용사다온'?'avatar_dragon':'ic2_name')}" alt="">${o==='김다온 일이삼'?'김다온123':o}</button>`).join('')}</div>`});
P.querySelectorAll('.nk').forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(cur.done)return;answer(v,b);if(v===Q.ans){PST.nick='용사다온';fadeBelt();P.querySelector('.tabf').innerHTML='<div class="tabh"></div>'+appScreen('profile',lv,PST);say('happy','이름이 안 보이는 별명이야!')}else say('thinking','별명에도 이름이 들어 있어. 다른 것은?')})};
/* 사진첩: 스티커 고르고 붙이기 */
B2.sticker=(Q,lv,P)=>{P.innerHTML=tabFrame(appScreen('photo',lv),'')+boardHTML({foot:`<div class="tbelt">${['star','heart','bear'].map(o=>`<button class="ch tool stb" data-v="${o}"><img src="${art('sticker_'+o)}" alt="">${{star:'별',heart:'하트',bear:'곰'}[o]}</button>`).join('')}</div>`});Q.ans='sign';
let pick=null;P.querySelectorAll('.stb').forEach(b=>b.onclick=()=>{P.querySelectorAll('.stb').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');pick=b.dataset.v;speak({star:'별',heart:'하트',bear:'곰'}[pick]);$('qtext').textContent='이제 가릴 곳을 눌러요.'});
const sn=P.querySelector('.snow');sn.style.cursor='pointer';sn.onclick=e=>{if(cur.done)return;if(!pick){say('thinking','먼저 스티커를 골라요.');return}const r=sn.getBoundingClientRect(),k=r.width/520,x=(e.clientX-r.left)/k,y=(e.clientY-r.top)/k;
 const S0=SIGN,hit=x>S0.x-24&&x<S0.x+S0.w+24&&y>S0.y-24&&y<S0.y+S0.h+24;
 if(hit){answer('sign',sn);fadeBelt();PST.stk=pick;sfxPin();sn.insertAdjacentHTML('beforeend',stkHTML(pick));say('happy','가렸어! 이제 사는 곳이 안 보여.');return}
 const el=document.createElement('img');el.className='stk tmp';el.src=art('sticker_'+pick);el.style.cssText=`left:${x-40}px;top:${y-40}px;width:80px`;sn.appendChild(el);setTimeout(()=>el.remove(),900);
 cur.taps++;if(cur.first===null)cur.first=false;const nm=x<215&&y>140?'눈사람':'다른 곳';if(!cur.wrong.includes(nm))cur.wrong.push(nm);say('thinking','여기는 가리지 않아도 돼.');if(cur.wrong.length>=HINT_AT[lv])giveHint()};
cur.hint=()=>{sn.insertAdjacentHTML('beforeend',`<div class="hintr" style="left:${SIGN.x-10}px;top:${SIGN.y-10}px;width:${SIGN.w+20}px;height:${SIGN.h+20}px"></div>`)}};
/* 게시판: 글 지우기 */
B2.del=(Q,lv,P)=>{const opts=lv==='가'?['erase','numOnly']:['erase'];Q.ans='erase';
P.innerHTML=tabFrame(appScreen('post',lv),'')+boardHTML({foot:`<div class="tbelt">${shuffle(opts,2).map(o=>`<button class="ch tool dl" data-v="${o}"><img src="${art(o==='erase'?'tool_eraser':'tool_brush')}" alt="">${o==='erase'?'글 지우기':'번호만 바꾸기'}</button>`).join('')}</div>`});
C.erase={w:'글 지우기'};C.numOnly={w:'번호만 바꾸기'};
P.querySelectorAll('.dl').forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(cur.done)return;answer(v,b);if(v==='erase'){sayOff();fadeBelt();PST.gone=1;P.querySelector('.tabf').innerHTML='<div class="tabh"></div>'+appScreen('post',lv,{gone:1});$('nextBtn').style.display='none';
 setTimeout(()=>{say('thinking','어? 조각이 안 떨어져.');const e=$('sl_phone');e.classList.add('cap')},reduce?200:900);
 setTimeout(()=>{setSlot('phone','taken cap');say('thinking','범인이 벌써 저장해 뒀어. 내가 지워도 상대한테는 남아.')},reduce?400:3600);
 setTimeout(()=>{say('happy','벌써 본 사람이 있으니 어른에게도 말하자.');$('nextBtn').style.display='block'},reduce?600:9000)}else say('thinking','번호를 바꿔도 벌써 본 사람이 있어. 다른 방법은?')})};
/* 앱 끝: 판에서 조각이 떨어지고 실이 끊김 */
B2.appdone=(Q,lv,P)=>{const a=Q.app;P.innerHTML=tabFrame(appScreen(a,lv,a==='post'?{gone:1}:PST),'')+boardHTML()+`<svg id="thr" class="thr" viewBox="0 0 1280 480"></svg>`;
const msg={profile:'프로필로 새는 길, 막았어!',photo:'사는 곳 조각, 떼어 냈어!',post:'전화번호는 어른에게 꼭 말하자.'}[a];$('qtext').textContent=msg;
if(a==='photo'){const e=$('sl_home');e.classList.add('fall');setTimeout(()=>setSlot('home',''),reduce?0:700)}
if(a==='profile')['face','name','school'].forEach(k=>{const e=$('sl_'+k);if(e){e.classList.add('snap');setTimeout(()=>e.classList.remove('snap'),900)}});
say(a==='post'?'thinking':'happy',msg);sfxOk();
if(a==='photo')setTimeout(()=>say('happy','사진을 올리기 전에는, 사는 곳이 보이는지 먼저 살펴보자.'),reduce?0:2800);
cur.done=true;S.log.push({key:APPS[a].w+' 끝',info:true});setTimeout(()=>$('nextBtn').style.display='block',reduce?0:1600);Q.say=false};

/* ===== 5장 쪽지: 멈춤 → 읽기 → 답장 ===== */
const OPV={pitch:1.15,rate:1};let DMLOG=[];
function chatHTML(extra){return `<div class="as chat"><div class="atop">쪽지 · 운영자</div><div class="msgs" id="msgs">${DMLOG.map(m=>`<p class="${m.me?'me':'op'}">${m.t}</p>`).join('')}${extra||''}</div></div>`}
/* 녹음이 문장 여럿을 한 파일로 가진 경우 묶어서 읽음 */
const voGroup=t=>{const ps=String(t).split(/(?<=[.!?])\s+/).filter(Boolean),out=[];let i=0;while(i<ps.length){let j=ps.length;for(;j>i+1;j--)if(voFile(ps.slice(i,j).join(' ')))break;out.push(ps.slice(i,j).join(' '));i=j}return out};
B2.dm=(Q,lv,P)=>{const d=Q.dm,txt=lv==='다'&&d.fromEasy?d.fromEasy:d.from;if(d.n===1)DMLOG=[{t:'오늘만! 공짜 황금 날개를 드려요.'},{t:'날개를 보내려면 확인이 필요해요. 이름이 뭐예요?'}];
P.innerHTML=tabFrame(chatHTML(`<p class="op new blur" id="newm">${txt}</p>`),'')+`<button class="bigstop" id="bigstop"><img src="${art('symbol_stop')}" alt="">멈춰요</button><div class="rp" id="rp"></div>`;
const ms=$('msgs');ms.scrollTop=9999;sfxPop();Q.say=false;$('qtext').textContent='띠링! 쪽지가 왔어요.';speak(d.n===1?'띠링! 쪽지가 왔어요. 먼저 멈춰요! 빨간 손을 눌러요.':'먼저 멈춰요! 빨간 손을 눌러요.');
$('bigstop').onclick=()=>{const b=$('bigstop');if(b.classList.contains('used'))return;b.classList.add('used');sfxStamp();S.log.push({key:'쪽지'+d.n+' 멈춤',info:true});
 const n=$('newm');n.classList.remove('blur');ms.scrollTop=9999;speakSeq(voGroup(txt),OPV,null,()=>{showReplies()})};
const showReplies=()=>{const ids=shuffle(d.pool[lv],d.n*3+1);$('rp').innerHTML=ids.map((id,k)=>`<button class="part rpl" data-v="${id}" style="top:${k*(ids.length>2?124:150)}px;height:${ids.length>2?112:136}px"><em><img src="${art(C[id].img)}" alt=""></em><span>${C[id].w}</span></button>`).join('');setQ('어떻게 답장할까요?');
 if(lv==='다')$('rp').querySelector(`[data-v="${d.ans}"]`).classList.add('clue');
 $('rp').querySelectorAll('.rpl').forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(cur.done)return;answer(v,b);
  if(v!==d.ans){sayOff();setTimeout(()=>say('thinking',{r1b:'번호는 비밀이야. 다시 해 볼까요?',r1c:'엄마 번호도 내 정보만큼 소중해.',r2b:'비밀번호는 아무에게도 안 알려 줘.',r2c:'힌트도 알려 주면 안 돼.',r3b:'서두르라는 말에 멈춰야 해.',r3c:'사진도 내 정보야.',r4b:'보내면 또 달라고 해. 보내지 않아요.',r4c:'지우면 증거가 사라져. 지우지 말자.'}[v]||'다시 해 볼까요?'),40);return}
  if(d.reply){DMLOG.push({t:txt});DMLOG.push({t:d.reply,me:1});ms.insertAdjacentHTML('beforeend',`<p class="me">${d.reply}</p>`);ms.scrollTop=9999;{const pr=d.reply==='비밀이에요.'?'잘했어! 내 정보는 비밀이야.':'잘했어! 비밀번호는 나만 알아.';voStop();voPlay(['voice/'+(d.reply==='비밀이에요.'?'c02_dao008':'c02_dao009')+'.mp3'],()=>say('happy',pr))}}
  else if(d.n===3){DMLOG.push({t:txt});say('happy','맞아! 답장하지 않고 어른에게.')}
  else{say('chief','잘 골랐구나.');}})};
cur.hint=()=>{const b=$('rp').querySelector(`[data-v="${d.ans}"]`);if(b)b.classList.add('hint')};Q.ans=d.ans};
B2.dmsig=(Q,lv,P)=>{P.innerHTML=`<img class="shd2b" src="${art('op_laptop')}" alt="">`+DMSIG.map((s,k)=>`<button class="part sg" data-v="${s.id}" style="left:${k<3?24:652}px;top:${k<3?10+k*112:66+(k-3)*112}px;width:604px;height:100px"><em><img src="${art(s.ic)}" alt=""></em><span>${s.t}</span></button>`).join('')+nbHTML(DMSIG.filter(s=>s.sig).map(s=>s.note));
const got=new Set();P.querySelectorAll('.sg').forEach(b=>b.onclick=()=>{if(cur.done)return;const s=DMSIG.find(x=>x.id===b.dataset.v);cur.taps++;if(!s.sig){say('thinking','이 말만으로는 알 수 없어. 다른 말을 찾아봐요.');return}
 if(got.has(s.id))return;got.add(s.id);b.classList.add('ok');sfxOk();if(!NOTES.includes(s.note)){NOTES.push(s.note);writeNote(s.note)}speak(s.note);if(got.size===4)setTimeout(()=>infoDone('이상한 말을 다 찾았어!','found'),reduce?200:1800)});
cur.hint=()=>{const b=[...P.querySelectorAll('.sg')].find(x=>DMSIG.find(s=>s.id===x.dataset.v).sig&&!x.classList.contains('ok'));if(b)b.classList.add('hint')}};
/* 협박 쪽지 뒤 세 카드: 보내지 않아요 → 지우지 않아요 → 어른에게 */
B2.three=(Q,lv,P)=>{Q.say=false;$('qtext').textContent='무서운 쪽지가 오면?';const cards=[['ic2_giftcard','보내지 않아요','x'],['ic2_chat_lock','지우지 않아요',''],['symbol_show_adult','어른에게','']];
P.innerHTML=cards.map((c,k)=>`<div class="scard3" id="sc${k}" style="left:${90+k*380}px"><div class="ic">${pic(c[0])}${c[2]?'<svg class="xx" viewBox="0 0 100 100"><path d="M18 18l64 64M82 18L18 82" stroke="#C8554B" stroke-width="12" stroke-linecap="round"/></svg>':''}</div><b>${c[1]}</b>${k<2?'<i class="arr"></i>':''}</div>`).join('');
const seq=['보내지 않아요','지우지 않아요','어른에게'];seq.forEach((t,k)=>setTimeout(()=>{$('sc'+k).classList.add('on');sfxIn();speak(t)},reduce?k*100:400+k*1700));if(S.fast)$('nextBtn').style.display='block';
setTimeout(()=>{cur.done=true;S.log.push({key:'5장 세 카드',info:true});$('nextBtn').style.display='block'},reduce?400:5600)};
/* 6장: 빨간 칸을 반장님께 가져가기(누르기 → 반장님 누르기) */
B2.confess=(Q,lv,P)=>{const reds=slotsFor(lv).filter(s=>BD[s.id]&&BD[s.id].includes('taken')).map(s=>s.id);
P.innerHTML=boardHTML({big:1})+`<button class="chiefb" id="chiefb"><img src="${art('chief_listen')}" alt=""><span>반장님</span></button><img class="dao6" id="dao6" src="${art('dao_confess')}" alt="">`;
let sel=null;const left=new Set(reds);if(lv==='다')reds.forEach(k=>$('sl_'+k).classList.add('clue'));
P.querySelectorAll('#bd2 .slot').forEach(b=>b.onclick=()=>{const k=b.dataset.s;speak(SLOTS.find(s=>s.id===k).w);
 if(!left.has(k)){if(BD[k]==='lock')return;cur.taps++;say('chief','여기는 아까 가렸지?');return}P.querySelectorAll('.slot').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=k});
$('chiefb').onclick=()=>{if(!sel){say('thinking','먼저 빨간 칸을 눌러요.');return}const k=sel;sel=null;left.delete(k);cur.taps++;setSlot(k,'lock');sfxPin();
 if(left.size===0){cur.done=true;$('dao6').src=art('dao_happy');S.log.push({key:'털어놓기',info:true,taps:cur.taps,help:cur.help});
  if(S.fast)$('nextBtn').style.display='block';speak('사실은… 이름이랑 학교를 말했어요.',()=>{say('chief','말해 줘서 고맙구나.');setTimeout(()=>{say('chief','알려 준 건 되돌릴 수 없지만, 어른이랑 같이 지키면 된단다.');sfxOk();$('nextBtn').style.display='block'},reduce?300:2600)})}
 else say('chief','고맙구나. 또 있니?')};
cur.hint=()=>{const k=[...left][0];if(k)$('sl_'+k).classList.add('hint')}};
function finish2(){say(null);save(false);$('actTag').textContent='사건 해결';$('qtext').textContent='사건 No.02 해결!';cutThen('end',result)}

/* ===== No.02 컷신 ===== */
const DOOR=`<div style="position:absolute;left:30px;top:376px;width:230px;height:330px;background:#5B6476;border:8px solid #2E3440"></div><div style="position:absolute;left:66px;top:410px;width:158px;height:120px;background:#F3E6C4;border:6px solid #2E3440"></div><div style="position:absolute;left:220px;top:560px;width:22px;height:22px;border-radius:50%;background:#D9A43A;border:3px solid #2E3440"></div>`;
const ROOM='background:linear-gradient(#2E3B57,#4A587A 60%,#6B5A4E 60%,#7A6656)';
const PAGES2=[[
{poly:L4[0],line:'저녁 일곱 시, 다온이는 게임을 하고 있었어요.',html:()=>`<div style="position:absolute;inset:0;${ROOM}"></div><img src="${art('bg_daon_room')}" onerror="this.remove()" style="left:0;top:0;width:680px;height:380px;object-fit:cover">
<img src="${art('dao_game')}" style="left:200px;top:120px;height:240px"><div class="cap" style="left:44px;top:40px;font-size:28px">저녁 일곱 시,<br>다온이는 게임을 하고 있었어요.</div>`},
{poly:L4[1],line:'',html:()=>`<div style="position:absolute;inset:0;background:#1C2636"></div><div style="position:absolute;left:740px;top:60px;width:420px;height:270px;background:#10141B;border-radius:24px;border:6px solid #000"><div style="position:absolute;inset:12px;background:linear-gradient(#5E8C61,#4A6FA5);border-radius:12px"></div>
<div style="position:absolute;left:150px;top:30px;width:240px;height:70px;background:#F1EEE6;border:4px solid #000;border-radius:14px;font:900 24px 'Noto Sans KR';color:#2B3A55;display:flex;align-items:center;gap:8px;padding-left:10px;box-sizing:border-box"><img src="${art('ic2_gift')}" style="position:static;width:44px">쪽지 1개</div></div>
<div class="fx" style="left:690px;top:250px;font-size:80px;transform:rotate(-8deg)">띠링!</div>`},
{poly:L4[2],line:'오늘만! 공짜 황금 날개를 드려요. 우와, 공짜래!',html:()=>`<div style="position:absolute;inset:0;background:#F6F3EC"></div>${speed(300,560,110,90,'rgba(217,164,58,.35)')}
<div class="mph" style="left:60px;top:400px;width:300px"><div class="w">[운영자]</div><p style="white-space:normal">오늘만! 공짜 황금 날개를 드려요</p></div>
<img src="${art('dao_excited')}" style="left:360px;top:430px;height:260px"><div class="bub" style="left:180px;top:572px;width:200px;font-size:30px;padding:14px;--px:525;--py:560">우와,<br>공짜래!</div>`},
{poly:L4[3],line:'날개를 보내려면 확인이 필요해요. 이름이 뭐예요?',html:()=>`<div style="position:absolute;inset:0;background:#2B3A55"></div>
<img src="${art('op_laptop')}" style="left:600px;top:400px;height:290px"><div class="tag" style="left:620px;top:390px">운영자?</div>
<div class="mph" style="left:900px;top:420px;width:320px"><div class="w">[운영자]</div><p style="white-space:normal">날개를 보내려면 확인이 필요해요.</p><p>이름이 뭐예요?</p></div>`}],[
{poly:L4[0],line:'쪽지도 오고, 음성 채팅으로도 말을 걸어 왔어요.',html:()=>`<div style="position:absolute;inset:0;${ROOM}"></div>
${[0,1,2,3].map(k=>`<div class="mph" style="left:${330+k*46}px;top:${70+k*50}px;width:220px;filter:blur(1.5px);transform:rotate(${[-6,4,-3,7][k]}deg)"><div class="w">[운영자]</div><p>· · · · · ·</p></div>`).join('')}
<img src="${art('dao_game')}" style="left:60px;top:120px;height:240px"><svg style="position:absolute;left:240px;top:110px" width="70" height="90" viewBox="0 0 70 90"><rect x="20" y="4" width="30" height="50" rx="15" fill="#F1EEE6" stroke="#10141B" stroke-width="5"/><path d="M8 40a27 27 0 0 0 54 0M35 68v16" fill="none" stroke="#F1EEE6" stroke-width="6"/></svg>
<div class="cap" style="left:44px;top:30px;font-size:26px">쪽지도 오고, 음성 채팅으로도<br>말을 걸어 왔어요.</div>`},
{poly:L4[1],line:'그런데… 왜 자꾸 물어보지?',html:()=>`<div style="position:absolute;inset:0;background:#E9E3D6"></div>
<img src="${art('dao_puzzled')}" style="left:980px;top:90px;height:260px"><div class="bub" style="left:690px;top:60px;width:270px;font-size:30px;padding:16px;--px:1080;--py:180">그런데…<br>왜 자꾸<br>물어보지?</div>`},
{poly:L4[2],line:'탐정님, 이것 좀 봐 주세요!',html:()=>`<div style="position:absolute;inset:0;background:#C9D1DB"></div>${DOOR}
<img src="${art('dao_door')}" style="left:270px;top:430px;height:270px"><div class="fx" style="left:120px;top:440px;font-size:54px;transform:rotate(10deg)">똑똑!</div>
<div class="bub" style="left:300px;top:380px;width:220px;font-size:28px;padding:14px;--px:380;--py:500">탐정님,<br>이것 좀<br>봐 주세요!</div>`},
{poly:L4[3],line:`나는 ${'{H}'} 탐정이야. 이상한 일이 생기면 같이 풀어 보자! 사건이다! 무슨 일이야?`,html:()=>`<div style="position:absolute;inset:0;background:#F6F3EC"></div>${speed(1000,560,110,110)}
<img src="${hero('surprised')}" style="left:930px;top:400px;height:300px"><div class="tag" style="left:950px;top:640px">${H==='hero'?'홍설록 탐정':'허보라 탐정'}</div>
${sbox(600,380,290,`나는 ${H==='hero'?'설록':'보라'} 탐정이야.<br>이상한 일이 생기면<br>같이 풀어 보자!`,24,'tr')}
<div class="bub shout" style="left:620px;top:560px;width:250px;font-size:32px;--px:1010;--py:520">사건이다!<br>무슨 일이야?</div>`}]];
/* 컷 대사의 {H}를 고른 탐정 이름으로 */
PAGES2[1][3].line=undefined;Object.defineProperty(PAGES2[1][3],'line',{get:()=>`나는 ${H==='hero'?'설록':'보라'} 탐정이야. 이상한 일이 생기면 같이 풀어 보자! 사건이다! 무슨 일이야?`});
const CUTS2={
5:()=>[[
{poly:L2[0],line:'반장님, 이것 좀 보세요.',html:()=>`<div style="position:absolute;inset:0;background:#C9D1DB"></div>
<img src="${art('dao_show')}" style="left:60px;top:250px;height:400px"><div class="bub" style="left:300px;top:120px;width:260px;font-size:32px;padding:16px;--px:345;--py:430;--tl:34">반장님,<br>이것 좀 보세요.</div>`},
{poly:L2[1],line:'무서웠겠구나. 보여 줘서 고맙다. 협박당한 건 네 잘못이 아니란다. 대화는 지우지 말고 그대로 두자꾸나. 어른이랑 같이 차단하고 신고하면 된단다.',html:()=>`<div style="position:absolute;inset:0;background:#F6F3EC"></div>
<img src="${art('chief_listen')}" style="left:960px;top:330px;height:370px">
<div style="position:absolute;left:700px;top:430px;width:230px;height:250px;background:#10141B;border-radius:24px;border:5px solid #000"><div style="position:absolute;inset:10px;background:#F1EEE6;border-radius:14px"></div><div style="position:absolute;left:40px;top:150px;width:150px;height:56px;background:#C8554B;border:4px solid #000;border-radius:12px;color:#fff;font:400 28px 'Black Han Sans';display:flex;align-items:center;justify-content:center">차단</div><div style="position:absolute;left:40px;top:40px;width:150px;height:56px;background:#4A6FA5;border:4px solid #000;border-radius:12px;color:#fff;font:400 28px 'Black Han Sans';display:flex;align-items:center;justify-content:center">신고</div></div>
${sbox(716,40,500,'무서웠겠구나. 보여 줘서 고맙다.<br><b style="color:#C8554B">협박당한 건 네 잘못이 아니란다.</b><br>대화는 지우지 말고 그대로 두자꾸나.<br>어른이랑 같이 차단하고 신고하면 된단다.',28,'br',[1092,490])}`}]],
end:()=>[[
{poly:L4[0],line:'범인은 더 알아내지 못했어요. 이미 가져간 건 어른들이 함께 지키고 있어요.',html:()=>`<div style="position:absolute;inset:0;background:#E9E3D6"></div>
<div style="position:absolute;left:50px;top:110px;display:grid;grid-template-columns:repeat(3,170px);gap:12px">${slotsFor(S.level).map(s=>`<div class="eslot ${BD&&BD[s.id]==='lock'?'lock':''}"><img src="${art(s.ic)}" alt="">${s.w}</div>`).join('')}</div>
<div class="cap" style="left:44px;top:34px;font-size:24px">범인은 더 알아내지 못했어요.</div>`},
{poly:L4[1],line:'…상품권도 못 받고, 신고까지 됐네.',html:()=>`<div style="position:absolute;inset:0;background:#2B3A55"></div>
<img src="${art('op_shrug')}" style="left:880px;top:80px;height:270px;opacity:.85"><div class="bub" style="left:654px;top:52px;width:220px;font-size:26px;padding:12px;--px:960;--py:150;--tl:36">…상품권도<br>못 받고,<br>신고까지 됐네.</div>`},
{poly:L4[2],line:'고마워요! 이제 제 정보는 제가 지킬게요.',html:()=>`<div style="position:absolute;inset:0;background:#C9D1DB"></div>
<img src="${art('dao_happy')}" style="left:280px;top:420px;height:280px"><img src="${art('avatar_dragon')}" style="left:60px;top:500px;width:150px">
<div class="bub" style="left:44px;top:380px;width:260px;font-size:26px;padding:14px;--px:370;--py:500">고마워요!<br>이제 제 정보는<br>제가 지킬게요.</div>`},
{poly:L4[3],line:'게임에서도, 메신저나 문자에서도 똑같단다. 이상하면 멈추고, 내 정보는 지키고, 모르면 어른에게! 두 번째 사건 해결! 다음 사건에서 또 만나!',html:()=>`<div style="position:absolute;inset:0;background:#D9A43A"></div>${speed(900,560,130,110,'rgba(16,20,27,.6)')}
<img src="art/chief_cheer.webp" style="left:600px;top:504px;height:230px"><img src="${hero('bye')}" style="left:960px;top:400px;height:300px">
${sbox(590,374,340,'게임에서도, 메신저나 문자에서도<br>똑같단다. 이상하면 멈추고, 내 정보는<br>지키고, 모르면 어른에게!',20,'',[725,595,26])}
<div class="fx" style="left:930px;top:370px;font-size:44px;transform:rotate(-6deg)">사건 No.02 해결!</div>`}]]};
