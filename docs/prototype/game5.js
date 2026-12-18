/* ===================================================================
   최종 엔딩 「케이스 파일 수료식」 (12-18 선생님 결정: 수료식 엔딩, 만화 컷신 + 움직이는 만화)
   기획: docs/cases/ending.md. 네 사건을 모두 마친 반(이 기기 기록 기준)에서만 책상에 수료식 봉투가 열린다.
   선생님 메뉴 '수료식 열기'로 다른 기기에서 사건을 마친 반도 열 수 있다.
   녹음 키는 '5|문장'. 의뢰인 인사는 사건 01~04 녹음을 그대로 쓴다(아래 voAlias5).
   =================================================================== */
document.head.insertAdjacentHTML('beforeend',`<style>
#fin5{position:absolute;left:460px;top:392px;width:360px;height:196px;padding:0;border:0;background:none;transform:rotate(-2deg);filter:drop-shadow(8px 12px 6px rgba(0,0,0,.5));transition:transform .45s cubic-bezier(.3,1.4,.5,1),opacity .4s}
#fin5 .env{position:absolute;inset:0;background:#F6F3EC;border:6px solid #10141B;border-radius:12px;box-sizing:border-box;overflow:hidden}
#fin5 .env:before{content:"";position:absolute;left:-6px;right:-6px;top:-6px;height:96px;background:#E9E3D6;border-bottom:5px solid #10141B;clip-path:polygon(0 0,100% 0,50% 100%)}
#fin5 .seal{position:absolute;left:50%;top:46px;width:76px;height:76px;margin-left:-38px;border-radius:50%;background:#C8554B;border:5px solid #10141B;box-sizing:border-box;display:flex;align-items:center;justify-content:center}
#fin5 .seal img{width:50px;height:50px;object-fit:contain}
#fin5 .t{position:absolute;left:0;right:0;bottom:12px;text-align:center;font:400 40px 'Black Han Sans';color:#2B3A55}#fin5.lock .t{font-size:30px;bottom:18px}
#fin5.lock .env{background:#E3D6B5}#fin5.lock .seal{background:#56657B}#fin5.lock .t{color:#56657B}
#fin5:not(.lock){animation:fin5glow 2.4s ease-in-out infinite}
@keyframes fin5glow{0%,100%{filter:drop-shadow(8px 12px 6px rgba(0,0,0,.5))}50%{filter:drop-shadow(8px 12px 6px rgba(0,0,0,.5)) drop-shadow(0 0 18px rgba(217,164,58,.95))}}
#fin5.open{transform:rotate(0) translateY(-20px) scale(1.06);z-index:3}#fin5.away{opacity:0}#fin5.nope{animation:nope .4s}
body.rm #fin5{animation:none}
/* 움직이는 만화: 칸이 켜지면(.pn.on) 차례로 움직인다. 움직임 줄이기면 바로 보인다 */
.e5drop{opacity:0;transform:translateY(-70px) rotate(-8deg)}
.pn.on .e5drop{animation:e5drop .6s cubic-bezier(.3,1.5,.5,1) forwards;animation-delay:var(--d,0s)}
@keyframes e5drop{to{opacity:1;transform:none}}
.e5stamp{opacity:0;transform:scale(2.2) rotate(-14deg)}
.pn.on .e5stamp{animation:e5stamp .42s cubic-bezier(.3,1.6,.5,1) forwards;animation-delay:var(--d,0s)}
@keyframes e5stamp{60%{opacity:1}to{opacity:1;transform:scale(1) rotate(var(--r,-6deg))}}
.e5slide{opacity:0;transform:translateX(var(--sx,80px))}
.pn.on .e5slide{animation:e5slide .7s cubic-bezier(.2,1.2,.4,1) forwards;animation-delay:var(--d,0s)}
@keyframes e5slide{to{opacity:1;transform:none}}
.e5zoom{transform:scale(1.12)}
.pn.on .e5zoom{animation:e5zoom 9s ease-out forwards}
@keyframes e5zoom{to{transform:scale(1)}}
.e5bob{animation:none}
.pn.on .e5bob{animation:e5bob 1.6s ease-in-out .9s infinite}
@keyframes e5bob{50%{translate:0 -10px}}
.e5str path{stroke-dasharray:1;stroke-dashoffset:1}
.pn.on .e5str path{animation:e5str .8s ease-out forwards;animation-delay:var(--d,0s)}
@keyframes e5str{to{stroke-dashoffset:0}}
body.rm .e5drop,body.rm .e5stamp,body.rm .e5slide{opacity:1;transform:none;--r:-6deg}
body.rm .e5stamp{transform:rotate(var(--r,-6deg))}
body.rm .pn.on .e5drop,body.rm .pn.on .e5stamp,body.rm .pn.on .e5slide,body.rm .pn.on .e5zoom,body.rm .pn.on .e5bob{animation:none}
body.rm .e5zoom{transform:none}body.rm .e5str path{stroke-dashoffset:0}body.rm .pn.on .e5str path{animation:none}
.e5news{position:absolute;box-sizing:border-box;background:#F6F3EC;border:5px solid #10141B;border-radius:8px;box-shadow:5px 6px 0 rgba(0,0,0,.3);color:#2B3A55;text-align:center}
.e5lab{position:absolute;font:900 24px 'Noto Sans KR';color:#2B3A55;background:#F6F3EC;border:3px solid #10141B;border-radius:10px;padding:2px 10px;white-space:nowrap}
.e5hanko{position:absolute;font:400 44px 'Black Han Sans';color:#C8554B;border:6px solid #C8554B;border-radius:12px;padding:0 14px;background:rgba(246,243,236,.85)}
/* 수료증 */
.cert5{position:absolute;left:190px;top:0;width:900px;height:404px;box-sizing:border-box;background:#F6F3EC;border:10px double #B07F1E;border-radius:20px;color:#2B3A55;text-align:center;padding:14px 30px}
.cert5 h3{margin:0;font:400 52px/1.1 'Black Han Sans'}
.cert5 .cls{display:flex;justify-content:center;align-items:center;gap:12px;margin:6px 0 2px;font:900 34px 'Noto Sans KR'}
.cert5 input{width:300px;height:54px;box-sizing:border-box;border:0;border-bottom:4px solid #2B3A55;background:transparent;font:900 40px 'Noto Sans KR';color:#2B3A55;text-align:center}
.cert5 input::placeholder{color:#9AA3AF;font-size:30px}
.cert5 p{margin:2px 0;font:900 30px/1.35 'Noto Sans KR'}
.cert5 .bs{display:flex;justify-content:center;gap:22px;margin-top:6px}
.cert5 .bs div{display:flex;flex-direction:column;align-items:center;font:900 22px 'Noto Sans KR';width:132px}
.cert5 .bs img{height:84px}
.cert5 .ft{position:absolute;left:30px;right:30px;bottom:12px;display:flex;justify-content:space-between;align-items:flex-end;font:900 24px 'Noto Sans KR'}
.cert5 .ft img{height:64px;margin-left:8px;vertical-align:bottom}
.btn5{position:absolute;top:414px;font-size:30px;padding:6px 26px}
@media print{body *{visibility:hidden}.cert5,.cert5 *{visibility:visible}.cert5{position:fixed;left:0;top:0;width:100vw;height:auto;min-height:95vh}.cert5 input{border-bottom-color:transparent}}
</style>`);

/* 기록에서 네 사건을 모두 마쳤는지 (중간에 끝낸 판은 빼고) */
const FIN5_KEY='casefile-final-open';
function fin5Done(){try{const all=JSON.parse(localStorage.getItem(KEY)||'[]');const s=new Set(all.filter(r=>!r.stopped).map(r=>r.cs||1));return [1,2,3,4].every(n=>s.has(n))}catch(e){return false}}
const fin5Open=()=>fin5Done()||localStorage.getItem(FIN5_KEY)==='1';

/* 책상: 사건 파일 네 개 아래에 수료식 봉투 */
const _buildFiles5=buildFiles;
buildFiles=function(){_buildFiles5();const W=$('files');const open=fin5Open();
 W.insertAdjacentHTML('beforeend',`<button id="fin5" class="${open?'':'lock'}" aria-label="수료식"><div class="env"><div class="seal"><img src="art/${open?'reward_solved':'magnifier'}.webp" alt=""></div><div class="t">${open?'수료식':'네 사건을 풀면 열려요'}</div></div></button>`);
 $('fin5').onclick=e=>{e.stopPropagation();const b=$('fin5');if(!fin5Open()){speak('네 사건을 모두 해결하면 열려요.');b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');return}openFinal(b)}};

/* 의뢰인 인사 녹음은 사건 01~04 것을 그대로 */
function voAlias5(){for(const k in VO){const m=k.match(/^([1-4])\|(.*)$/);const x=m?m[2]:k;if(/^[a-z]+:/.test(x))continue;if(!(('5|'+x) in VO))VO['5|'+x]=VO[k]}}

function openFinal(el){if(mode==='opening')return;mode='opening';CASE=5;document.body.dataset.cs=5;voAlias5();CC={end:END5};
 voStop();sfxPage();
 el.classList.add('open');$('files').querySelectorAll('.file').forEach(b=>b.classList.add('away'));
 const r=el.getBoundingClientRect(),R0=R.getBoundingClientRect(),k=R0.width/1280,cx=(r.left+r.width/2-R0.left)/k,cy=(r.top+r.height/2-R0.top)/k;
 setTimeout(()=>{const c=$('deskCam');c.style.transformOrigin=`${cx}px ${cy}px`;c.style.transform='scale(5)';$('deskCap').style.opacity=0;$('deskHero').style.opacity=0},reduce?0:500);
 setTimeout(()=>{$('whiteout').style.opacity=1},reduce?0:1100);
 setTimeout(()=>playCut(END5(),{title:false,done:()=>iris(()=>{show('game');mode='game';buildAAC();result5()})}),reduce?0:1600)}

/* ===== 컷신 (3쪽 9칸) ===== */
const FOLD5=(x,y,n,d)=>`<div class="e5drop" style="position:absolute;left:${x}px;top:${y}px;width:112px;height:140px;background:#E9C46A;border:5px solid #10141B;border-radius:6px 18px 6px 6px;box-sizing:border-box;box-shadow:4px 4px 0 rgba(0,0,0,.3);font:400 30px 'Black Han Sans';color:#2B3A55;text-align:center;padding-top:38px;--d:${d}s">No.0${n}</div>`;
const EV5=[['ic_tap_link','택배 문자'],['ic2_gift','공짜 날개'],['ic3_otp','엄마 전화'],['ic4_card','카드 빌리기']];
const THANK5=[
 {img:'friend_happy',n:1,b:'badge_stop',w:'멈춰요',bg:'#C9D1DB',t:'고마워요! 링크 안 누를게요.',h:'고마워요!<br>링크 안 누를게요.'},
 {img:'dao_happy',n:2,b:'badge_protect',w:'주지 않아요',bg:'#E9E3D6',t:'고마워요! 이제 제 정보는 제가 지킬게요.',h:'고마워요! 이제 제 정보는<br>제가 지킬게요.'},
 {img:'jun_relieved',n:3,b:'badge_check',w:'확인해요',bg:'#E9E3D6',t:'고마워요! 이제 달라는 연락이 오면 꼭 확인할게요.',h:'달라는 연락이 오면<br>꼭 확인할게요.'},
 {img:'min_smile',n:4,b:'badge_nolend',w:'빌려주지 않아요',bg:'#C9D1DB',t:'고맙습니다. 이제 아무한테도 카드 안 빌려줄게요.',h:'이제 아무한테도<br>카드 안 빌려줄게요.'}];
/* 네 칸(L4) 안에서 자리: 왼쪽 위 말풍선 → 아래 인물(꼬리는 입 쪽을 향하되 머리 위에서 멈춤, 얼굴을 가리지 않게), 오른쪽 기둥 = 사건 번호 · 배지(쾅) · 약속 낱말.
   [인물 x, 인물 위 y, 기둥 x, 칸 위 y]. 인물 높이 225, 말풍선은 칸 위 16px */
const TPOS5=[[70,120,400,24],[720,120,1050,24],[60,460,330,364],[640,460,1010,364]];
function thank5(i){const c=THANK5[i],[x,y,cx,t]=TPOS5[i],H5=225,w=['dao_happy','jun_relieved'].includes(c.img)?H5*1.5:H5*.82,mx=Math.round(x+w*.5),my=y+6;
 return {poly:L4[i],line:c.t,html:()=>`<div style="position:absolute;inset:0;background:${c.bg}"></div>${speed(mx,my+40,120,90,'rgba(43,58,85,.12)')}
<img class="e5bob" src="art/${c.img}.webp" style="left:${x}px;top:${y}px;height:${H5}px">
<div class="e5lab" style="left:${cx}px;top:${t+22}px">사건 No.0${c.n}</div>
<img class="e5stamp" src="art/${c.b}.webp" style="left:${cx+14}px;top:${t+72}px;height:124px;--d:1.2s;--r:-6deg">
<div class="e5lab e5slide" style="left:${cx}px;top:${t+208}px;--d:1.5s;--sx:0px">${c.w}</div>
${sbox(x-10,t+16,cx-x-10,c.h,24,'',[mx,my])}`}}
const END5=()=>[[
{poly:L3[0],line:'며칠 뒤, 탐정 사무소. 반장님에게 경찰서 소식이 왔어요.',html:()=>`<img class="e5zoom" src="art/bg_office_day.webp" style="left:0;top:0;width:700px;height:400px;object-fit:cover;transform-origin:30% 50%">
<div style="position:absolute;left:50px;top:150px;width:520px;height:180px;background:rgba(58,44,30,.55);border-radius:8px"></div>${FOLD5(68,170,1,.3)}${FOLD5(190,170,2,.6)}${FOLD5(312,170,3,.9)}${FOLD5(434,170,4,1.2)}
<div class="cap" style="left:44px;top:40px;font-size:26px">며칠 뒤, 탐정 사무소.</div>`},
{poly:L3[1],line:'경찰이 딥페이커 조직을 모두 찾았단다. 이제부터는 어른들이 해결할 테니 안심하렴.',html:()=>`<div style="position:absolute;inset:0;background:#E9E3D6"></div>
<div class="e5news e5slide" style="left:740px;top:96px;width:250px;height:270px;transform-origin:50% 0;--sx:-60px;--d:.3s;rotate:-3deg"><img src="art/ic4_police.webp" style="position:static;height:84px;margin-top:10px"><div style="font:400 32px 'Black Han Sans'">경찰서 소식</div>
<div style="position:relative;height:110px"><img src="art/dp_silhouette.webp" style="left:60px;top:4px;height:100px;opacity:.8"><div class="e5hanko e5stamp" style="left:52px;top:40px;font-size:34px;color:#5E8C61;border-color:#5E8C61;--d:1.4s;--r:-10deg">찾았어요</div></div></div>
<img src="art/chief_explain.webp" style="left:1010px;top:150px;height:240px">${sbox(1010,36,236,'이제 안심하렴.',28,'',[1110,154])}`},
{poly:L3[2],line:'택배 문자, 공짜 날개, 가짜 엄마 전화, 카드 빌리기. 네 사건은 모두 한 조직이 한 일이었어요.',html:()=>`<div style="position:absolute;inset:0;background:#B89B72"></div>
<div style="position:absolute;left:40px;top:430px;width:1200px;height:250px;background:#D8C3A0;border:5px solid #10141B;border-radius:10px;box-sizing:border-box"></div>
<svg class="e5str" viewBox="0 0 1280 720" style="position:absolute;left:0;top:0;width:1280px;height:720px;overflow:visible">${[[156,532],[386,532],[876,532],[1106,532]].map(([x,y],k)=>`<path d="M${x} ${y} Q${(x+640)/2} ${y+50} 640 560" pathLength="1" fill="none" stroke="#C8554B" stroke-width="7" stroke-linecap="round" style="--d:${.4+k*.5}s"/>`).join('')}</svg>
${EV5.map(([im,w],k)=>{const x=[90,320,810,1040][k];return `<img class="e5drop" src="art/${im}.webp" style="left:${x}px;top:466px;height:132px;width:132px;object-fit:contain;background:#fff;border:4px solid #10141B;border-radius:10px;--d:${.2+k*.5}s"><div class="e5lab e5drop" style="left:${x+66}px;top:606px;translate:-50% 0;--d:${.2+k*.5}s">${w}</div>`}).join('')}
<img src="art/dp_silhouette.webp" style="left:560px;top:452px;height:200px;opacity:.85"><div class="e5hanko e5stamp" style="left:582px;top:560px;--d:2.6s;--r:-8deg">해결</div>
<div class="cap" style="left:44px;top:424px;font-size:22px;z-index:2">네 사건은 모두 한 조직이 한 일이었어요.</div>`}],
[0,1,2,3].map(thank5),
[{poly:L2[0],line:'멈추고, 주지 않고, 확인하고, 빌려주지 않기. 그리고 어른에게 말하기. 모두 정말 잘했구나.',html:()=>`<div style="position:absolute;inset:0;background:#F6F3EC"></div>${speed(330,360,140,100,'rgba(43,58,85,.1)')}
<img class="e5zoom" src="art/chief_cheer.webp" style="left:170px;top:220px;height:310px;transform-origin:50% 100%">
${['badge_stop','badge_protect','badge_check','badge_nolend','badge_ask'].map((b,k)=>`<img class="e5stamp" src="art/${b}.webp" style="left:${44+k*108}px;top:548px;height:100px;--d:${[.5,1.5,2.5,3.6,5.2][k]}s;--r:${k%2?5:-5}deg">`).join('')}
${sbox(60,40,520,'멈추고, 주지 않고,<br>확인하고, 빌려주지 않기.<br>그리고 어른에게 말하기.',34,'',[325,226])}`},
{poly:L2[1],line:'모두 너희 덕분이야. 이제 너희도 케이스 파일 탐정이야!',html:()=>`<div style="position:absolute;inset:0;background:#D9A43A"></div>${speed(980,420,150,120,'rgba(16,20,27,.5)')}
<img class="e5bob" src="${hero('happy')}" style="left:830px;top:300px;height:400px"><div class="fx" style="left:760px;top:250px;font-size:72px;transform:rotate(-6deg)">수료!</div>
<div class="bub shout" style="left:720px;top:56px;width:460px;font-size:40px;--px:1000;--py:330">모두 너희 덕분이야.<br>이제 너희도<br>케이스 파일 탐정이야!</div>`}]];

/* ===== 수료증 ===== */
function result5(){hideNext();$('actTag').textContent='수료식';$('qtext').textContent='케이스 파일 탐정 수료증';
 const d=new Date(),ds=`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일`,cls=localStorage.getItem('casefile-class-name')||'';
 const B=[['badge_stop','멈춰요'],['badge_protect','주지 않아요'],['badge_check','확인해요'],['badge_nolend','빌려주지 않아요'],['badge_ask','어른에게 말해요']];
 $('play').innerHTML=`<div class="cert5"><h3>케이스 파일 탐정 수료증</h3>
<div class="cls"><input id="cls5" maxlength="12" placeholder="우리 반 이름" value="${cls.replace(/"/g,'')}" aria-label="우리 반 이름"><span>탐정단</span></div>
<p>네 사건을 모두 해결하고 다섯 가지 약속을 지켰어요.</p>
<div class="bs">${B.map(([b,w],k)=>`<div class="e5stamp" style="--d:${.4+k*.45}s;--r:0deg"><img src="art/${b}.webp" alt="">${w}</div>`).join('')}</div>
<div class="ft"><span>${ds}</span><span>탐정 사무소 반장 · ${H==='hero'?'홍설록':'허보라'} 탐정</span></div></div>
<button class="btnW btn5" id="print5" style="left:190px">인쇄하기</button><button class="btnW btn5" id="again6" style="right:190px">처음 화면으로</button>`;
 /* .e5stamp 는 칸(.pn.on) 밖이라 직접 켠다 */
 $('play').querySelectorAll('.e5stamp').forEach((e,k)=>{if(reduce){e.style.opacity=1;e.style.transform='none';return}setTimeout(()=>{e.style.transition='opacity .25s,transform .42s cubic-bezier(.3,1.6,.5,1)';e.style.opacity=1;e.style.transform='none';sfxStamp()},400+k*450)});
 $('cls5').oninput=e=>localStorage.setItem('casefile-class-name',e.target.value);
 $('print5').onclick=()=>window.print();$('again6').onclick=reset;
 sp3('nar','케이스 파일 탐정 수료증을 받아요!');setTimeout(sfxFanfare,2700);
 if(!reduce){const bz=document.createElement('div');bz.className='burst';bz.innerHTML=Array.from({length:22},(_,k)=>`<i style="--a:${k*360/22}deg;--d:${180+(k%3)*70}px;--c:${['#D9A43A','#F1EEE6','#C8554B','#4A6FA5'][k%4]}"></i>`).join('');setTimeout(()=>$('play').appendChild(bz),2700)}}
/* 무대(#root)는 스크롤되면 안 된다: 수료증 뒤 무대가 638px 밀려 올라가는 것 막기(12-18 검수) */
(()=>{const r=$('root');if(r)r.addEventListener('scroll',()=>{if(r.scrollTop||r.scrollLeft){r.scrollTop=0;r.scrollLeft=0}})})();
