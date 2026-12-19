/* ===================================================================
   사건 No.04 「수상한 심부름」(임시 제목) (12-18 시험판, docs/cases/case-04.md)
   사건 03의 말하기 도구(sp3·seq3·talk3·pick3)를 같이 쓴다. 녹음 키는 '4|사람:문장'.
   녹음이 오기 전에는 브라우저 음성으로 읽는다. 딥페이커 채팅은 안내 목소리.
   =================================================================== */
Object.assign(C,{
 whyCaught:{img:'ic4_police',w:'자기 카드를 쓰면 바로 잡히니까',h:'자기 카드를 쓰면<br>바로 잡히니까'},whyFriend:{img:'svg:heart',w:'민재랑 친해서'},whyPretty:{img:'ic4_card',w:'카드가 예뻐서'},
 sSecret:{img:'ic_secret',w:'비밀로 해'},sPlay:{img:'ic3_game',w:'같이 놀자'},sHw:{img:'notebook',w:'숙제 했어?'},
 rNo:{img:'nae_firm',w:'안 빌려줘요. 어른께 말할게요.'},rThink:{img:'ic_question',w:'생각해 볼게요.'},rFriend:{img:'ic4_crowd',w:'다른 친구 소개해 줄게요.'},
 dShow:{img:'symbol_show_adult',w:'어른에게 보여 주기'},dDel:{img:'ic4_delete',w:'대화 지우기'},
 cSame:{img:'dp_silhouette',w:'모두 같은 조직이에요'},cDiff:{img:'ic4_crowd',w:'모두 다른 사람이에요'}});

document.head.insertAdjacentHTML('beforeend',`<style>
body[data-cs="4"] #root{overflow:clip}
body[data-cs="4"] .hbub{font-size:30px;line-height:1.25;top:244px;padding:10px 20px}
.c4bank{position:absolute;left:24px;top:6px;width:800px;height:466px;box-sizing:border-box;background:#F6F3EC;border:6px solid #000;border-radius:26px;overflow:hidden;color:#2B3A55}
.c4bank .hd{height:70px;background:#4A6FA5;color:#F1EEE6;display:flex;align-items:center;gap:14px;padding:0 22px;font:400 34px 'Black Han Sans'}.c4bank .hd small{font:700 24px 'Noto Sans KR';opacity:.9}
.c4stop{display:none;height:54px;background:#C8554B;color:#fff;align-items:center;justify-content:center;gap:10px;font:900 30px 'Noto Sans KR'}.c4stop.on{display:flex}.c4stop img{height:40px}
.c4row{display:flex;align-items:center;gap:16px;width:calc(100% - 28px);margin:10px 14px 0;height:70px;box-sizing:border-box;padding:0 18px;background:#fff;border:4px solid #2B3A55;border-radius:16px;font:900 32px 'Noto Sans KR';color:#2B3A55;text-align:left}
.c4row .d{font:700 26px 'Noto Sans KR';color:#56657B;width:150px;white-space:nowrap}.c4row .t{flex:1}.c4row .m{font:900 34px 'Noto Sans KR'}.c4row .m.in{color:#3F6B43}.c4row .m.out{color:#A8433A}
.c4row.clue{outline:6px dashed #D9A43A;outline-offset:2px}.c4row.hint{animation:hint 1.2s ease-in-out infinite}.c4row.ok{box-shadow:0 0 0 7px #5E8C61;background:#EAF2E6}.c4row.no{opacity:.55}
.c4row .mk{width:44px;height:44px;flex:none}
.c4sms{display:none;margin:10px 14px 0;background:#2B3A55;color:#F1EEE6;border-radius:14px;padding:8px 16px;font:900 28px/1.3 'Noto Sans KR'}.c4sms.on{display:block}
.c4slot{position:absolute;box-sizing:border-box;border:5px dashed #9AA3AF;border-radius:18px;background:rgba(241,238,230,.12);display:flex;align-items:center;justify-content:center}
.c4slot .n{font:400 72px 'Black Han Sans';color:#9AA3AF}
.c4card{position:absolute;box-sizing:border-box;background:#F1EEE6;border:5px solid #000;border-radius:16px;box-shadow:6px 6px 0 #000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:8px;font:400 30px/1.15 'Black Han Sans';color:#2B3A55;text-align:center;word-break:keep-all;transition:left .45s cubic-bezier(.3,1.2,.5,1),top .45s cubic-bezier(.3,1.2,.5,1),box-shadow .2s}
body.rm .c4card{transition:none}
.c4card img{max-height:66%;max-width:92%;object-fit:contain;min-height:0}.c4card.sel{box-shadow:0 0 0 8px #D9A43A,6px 6px 0 #000}.c4card.in{box-shadow:0 0 0 7px #5E8C61,4px 4px 0 #000}
.c4card.clue{outline:6px dashed #D9A43A;outline-offset:5px}.c4card.hint{animation:hint 1.2s ease-in-out infinite}
.c4card .k{position:absolute;left:8px;top:4px;font:400 40px 'Black Han Sans';color:#B07F1E}
.c4bin{position:absolute;top:150px;width:380px;height:320px;box-sizing:border-box;border:6px solid #000;border-radius:24px;box-shadow:7px 7px 0 #000;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:14px;gap:4px;font:400 40px 'Black Han Sans';color:#2B3A55}
.c4bin>img{height:150px}.c4bin.ok{background:#DCEBD7}.c4bin.box{background:#F2E1B8}.c4bin.clue{outline:6px dashed #D9A43A;outline-offset:5px}.c4bin.hint{animation:hint 1.2s ease-in-out infinite}
.c4bin .got{display:flex;flex-wrap:wrap;justify-content:center;gap:4px;padding:0 10px}.c4bin .got img{height:50px;width:50px;object-fit:contain}
.c4item{position:absolute;left:470px;top:20px;width:340px;height:300px;box-sizing:border-box;background:#fff;border:6px solid #000;border-radius:24px;box-shadow:8px 8px 0 #000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font:400 44px 'Black Han Sans';color:#2B3A55;text-align:center}
.c4item img{height:170px;max-width:90%;object-fit:contain}.c4item .who{font:900 24px 'Noto Sans KR';background:#2B3A55;color:#F1EEE6;border-radius:10px;padding:2px 12px}
.c4item.pop{animation:c4pop .35s cubic-bezier(.3,1.6,.5,1)}@keyframes c4pop{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}body.rm .c4item.pop{animation:none}
.c4chat{position:absolute;left:24px;top:6px;width:430px;height:466px;box-sizing:border-box;background:#1D2733;border:6px solid #000;border-radius:34px;overflow:hidden;color:#F1EEE6}
.c4chat .hd{display:flex;align-items:center;gap:12px;height:84px;padding:0 16px;background:#2E3B57;font:400 32px 'Black Han Sans'}.c4chat .hd img{width:64px;height:64px;border-radius:50%;object-fit:cover;object-position:top;background:#C9D1DB;border:3px solid #F1EEE6}
.c4chat .hd small{display:block;font:700 20px 'Noto Sans KR';color:#C9D1DB}
.c4chat .ms{display:flex;flex-direction:column;gap:10px;padding:12px;justify-content:flex-end;height:370px;box-sizing:border-box;overflow:hidden}
.c4chat .b{max-width:88%;border-radius:16px;padding:8px 14px;font:900 26px/1.3 'Noto Sans KR';word-break:keep-all}
.c4chat .b.dp{align-self:flex-start;background:#F1EEE6;color:#2B3A55}.c4chat .b.me{align-self:flex-end;background:#E9C46A;color:#10141B}.c4chat .b.sys{align-self:center;background:none;color:#C9D1DB;font-size:22px}
.c4chat .b.clue{outline:6px dashed #D9A43A;outline-offset:2px}
.c4res{position:absolute;top:54px;width:250px;height:270px;box-sizing:border-box;background:#F1EEE6;border:5px solid #000;border-radius:16px;box-shadow:6px 6px 0 #000;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px;font:900 24px/1.25 'Noto Sans KR';color:#2B3A55;text-align:center;word-break:keep-all}
.c4res img{height:140px;max-width:100%;object-fit:contain}.c4res.pop{animation:c4pop .35s cubic-bezier(.3,1.6,.5,1)}body.rm .c4res.pop{animation:none}
.c4rest{position:absolute;left:470px;right:24px;top:0;height:46px;display:flex;align-items:center;justify-content:center;background:#C8554B;border:4px solid #000;border-radius:12px;color:#fff;font:400 30px 'Black Han Sans'}
.c4big{position:absolute;box-sizing:border-box;background:#F1EEE6;border:6px solid #000;border-radius:24px;box-shadow:8px 8px 0 #000;display:flex;align-items:center;justify-content:center;gap:24px;font:400 56px 'Black Han Sans';color:#2B3A55}
.c4big img{height:170px}.c4big.clue{outline:6px dashed #D9A43A;outline-offset:6px}.c4big.hint{animation:hint 1.2s ease-in-out infinite}.c4big.ok{box-shadow:0 0 0 8px #5E8C61,8px 8px 0 #000}
.c4opt{position:absolute;left:480px;width:776px;box-sizing:border-box;background:#F1EEE6;border:5px solid #000;border-radius:18px;box-shadow:6px 6px 0 #000;display:flex;align-items:center;gap:18px;padding:0 20px;font:400 36px/1.15 'Black Han Sans';color:#2B3A55;text-align:left;word-break:keep-all;transition:transform .2s}
.c4opt img{height:100px;width:100px;object-fit:contain;flex:none}.c4opt.clue{outline:6px dashed #D9A43A;outline-offset:4px}.c4opt.hint{animation:hint 1.2s ease-in-out infinite}.c4opt.ok{box-shadow:0 0 0 8px #5E8C61,6px 6px 0 #000}.c4opt.dim{opacity:.4}
.c4opt.nope{animation:nope .4s}
.c4org{position:absolute;left:24px;top:6px;width:1232px;height:466px;background:#E9E3D6;border:6px solid #3A2C1E;box-sizing:border-box;box-shadow:inset 0 0 60px rgba(90,70,40,.35)}
.c4node{position:absolute;left:506px;top:4px;width:220px;height:92px;box-sizing:border-box;background:#2B3A55;border:4px solid #000;border-radius:14px;display:flex;align-items:center;justify-content:center;gap:10px;color:#F1EEE6;font:400 34px 'Black Han Sans'}
.c4node img{height:76px}
.c4role{position:absolute;top:130px;width:286px;height:168px;box-sizing:border-box;background:#fff;border:4px solid #10141B;border-radius:12px;box-shadow:3px 6px 0 rgba(0,0,0,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px;font:900 26px/1.2 'Noto Sans KR';color:#2B3A55;text-align:center;word-break:keep-all}
.c4role .ic{height:64px}.c4role .ev{display:none;height:64px}.c4role.done .ev{display:block}.c4role.done{background:#F6F3EC;box-shadow:0 0 0 6px #C8554B,3px 6px 0 rgba(0,0,0,.25)}
.c4role .ghost{position:absolute;right:8px;top:8px;height:56px;opacity:.45}.c4role.hint{animation:hint 1.2s ease-in-out infinite}
.c4ev{position:absolute;top:316px;width:286px;height:144px;box-sizing:border-box;background:#fff;border:3px solid #10141B;box-shadow:3px 6px 0 rgba(0,0,0,.25);display:flex;align-items:center;gap:8px;padding:8px;font:400 28px/1.15 'Black Han Sans';color:#2B3A55;text-align:left;word-break:keep-all;transition:opacity .3s}
.c4ev img{height:110px;width:100px;object-fit:contain;flex:none}.c4ev.sel{box-shadow:0 0 0 7px #D9A43A}.c4ev.gone{opacity:0;pointer-events:none}.c4ev.hint{animation:hint 1.2s ease-in-out infinite}.c4ev.clue{outline:5px dashed #D9A43A;outline-offset:4px}
.c4hab{position:absolute;top:10px;width:280px;height:270px;box-sizing:border-box;background:#F1EEE6;border:5px solid #000;border-radius:18px;box-shadow:6px 6px 0 #000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font:400 34px/1.15 'Black Han Sans';color:#2B3A55;text-align:center;word-break:keep-all}
.c4hab img{height:130px}.c4hab .no{font:900 22px 'Noto Sans KR';color:#56657B}.c4hab.ok{box-shadow:0 0 0 8px #5E8C61,6px 6px 0 #000}.c4hab.hint{animation:hint 1.2s ease-in-out infinite}.c4hab.wide{flex-direction:row;gap:24px;font-size:44px}.c4hab.wide img{height:110px}
.c4cert{position:relative;width:620px;box-sizing:border-box;background:#F6F3EC;border:8px double #B07F1E;border-radius:18px;padding:16px 24px;color:#2B3A55;text-align:center}
.c4cert h3{margin:0;font:400 46px 'Black Han Sans'}.c4cert p{margin:4px 0 8px;font:900 26px 'Noto Sans KR'}.c4cert .bs{display:flex;justify-content:center;gap:14px}.c4cert .bs img{height:84px}
/* 12-18 검수(emil-design-eng): 누르는 것은 모두 눌림 반응(0.97, 160ms 감속) */
.ch:active,.c3prom:active,.c3dial:active,.c4row:active,.c4bin:active,.c4card:active,.c4opt:active,.c4hab:active,.c4big:active,.c4ev:active,.c4role:active,#aac button:active,.btnS:active,.btnY:active,.btnW:active,#nextBtn:active{transform:scale(.97)}
.c3prom,.c3dial,.c4row,.c4bin,.c4opt,.c4hab,.c4big,.c4ev,.c4role,#aac button,.btnY,.btnW,#nextBtn{transition:transform 160ms cubic-bezier(.23,1,.32,1)}
.c4card{transition:left .45s cubic-bezier(.23,1,.32,1),top .45s cubic-bezier(.23,1,.32,1),transform 160ms cubic-bezier(.23,1,.32,1),box-shadow .2s}
body.rm .c4card{transition:none}
</style>`);

/* ===== 흐름 ===== */
function mkCase4(){const pick=o=>Object.assign({type:'pick3'},o);
const flow=[
 {ch:1,type:'talk3',key:'1장 인사',left:'both_door',right:'chief_hello',lines:[['nar','탐정은 수상한 사건을 풀어 주는 사람이에요.'],['nar','반장님은 탐정 사무소의 어른이에요. 어려운 일이 생기면 함께 생각해 줘요.'],['chf','어서 오너라, 얘들아. 무슨 일인지 말해 보렴.']],ask:'탐정 이야기를 들어 봐요.'},
 {ch:1,type:'ask',key:'1장',ask:'카드를 눌러서 물어봐요.'},
 {ch:1,type:'talk3',key:'1장 반장님',skip:['다'],left:'min_confess',right:'chief_listen',lines:[['chf','말해 줘서 고맙구나, 민재야. 같이 해결해 보자꾸나.']],ask:'반장님 이야기를 들어 봐요.'},
 {ch:2,type:'talk3',key:'2장 허락',left:'min_sorry',right:'minmom_phone',lines:[['chf','민재야, 엄마께 전화해서 통장을 같이 봐도 되는지 여쭤보자꾸나.'],['mmom','그럼요. 반장님이랑 같이 봐도 돼, 민재야.'],['nar','남의 휴대폰은 허락을 받고 봐요.']],ask:'반장님 이야기를 들어 봐요.'},
 {ch:2,type:'bank4',id:'2장 통장',ask:'민재 통장에서 민재가 모르는 일을 찾아봐요.'},
 {ch:2,type:'call4',key:'2장 은행 전화'},
 {ch:2,type:'order4',id:'2장 순서',set:'steps',ask:'일어난 순서대로 사진 카드를 놓아 보자.'},
 pick({ch:2,id:'2장 왜',ask:'범인은 왜 민재 카드가 필요했을까요?',ans:'whyCaught',pool:{'다':['whyCaught','whyFriend'],'나':['whyCaught','whyFriend','whyPretty'],'가':['whyCaught','whyFriend','whyPretty']},
  ok:[['chf','그렇지. 범인은 자기 카드를 쓰면 바로 잡힌단다. 그래서 남의 카드를 빌리는 거지.'],['chf','할머니 일은 은행과 경찰이 지금 살펴보고 있단다. 민재가 말해 줘서 빨리 알 수 있었지.']],
  wrong:{whyFriend:'친해서 빌린 게 아니야. 범인은 자기 카드를 안 썼어.',whyPretty:'카드 모양은 상관없어. 범인은 자기 카드를 안 썼어.'}}),
 {ch:3,type:'sort4',id:'3장 나누기',ask:'빌려줘도 되는 물건은 바구니에, 빌려주면 안 되는 물건은 비밀 상자에 넣어요.'},
 {ch:4,type:'msg4',key:'4장 메시지1',m:1},
 {ch:4,type:'msg4',key:'4장 메시지2',m:2},
 pick({ch:4,id:'4장 수상한 말',ask:'어떤 말이 수상해요?',ans:'sSecret',pool:{'다':['sSecret','sPlay'],'나':['sSecret','sPlay','sHw'],'가':['sSecret','sPlay','sHw']},side:'chat',
  ok:[['det','맞아. 비밀로 하라는 말이 나오면 멈춰야 해.']],wrong:{sPlay:'딥페이커가 그 말은 안 했어. 다시 읽어 볼까?',sHw:'딥페이커가 그 말은 안 했어. 다시 읽어 볼까?'}}),
 {ch:4,type:'msg4',key:'4장 메시지3',m:3,skip:['다']},
 {ch:4,type:'opt4',id:'4장 답장',ask:'어떻게 답장할까요?',ans:'rNo',pool:{'다':['rNo','rThink'],'나':['rNo','rThink'],'가':['rNo','rThink','rFriend']},
  ok:[['nae','안 빌려줘요. 어른께 말할게요.'],['dp','에이, 치사하다.']],wrong:{rThink:'생각해 보는 사이에 또 부탁해. 바로 거절해요.',rFriend:'친구까지 위험해져. 다른 답장을 골라 봐요.'},after:'reply'},
 {ch:4,type:'opt4',id:'4장 지우기',ask:'이 대화는 어떻게 할까요?',ans:'dShow',pool:{'다':['dShow'],'나':['dShow','dDel'],'가':['dShow','dDel']},
  ok:[['chf','거절 잘했구나. 대화는 지우지 말거라. 증거란다.']],wrong:{dDel:'지우면 증거가 없어져. 어른에게 보여 줘요.'},after:'show'},
 {ch:5,type:'talk3',key:'5장 민재',left:'min_sorry',right:'chief_listen',lines:[['chf','이번에는 민재 차례란다. 이미 빌려줬다면 어떻게 하면 좋을까?']],ask:'반장님 이야기를 들어 봐요.'},
 {ch:5,type:'order4',id:'5장 순서',set:'undo',ask:'민재가 할 일을 순서대로 놓아 봐요.'},
 {ch:6,type:'talk3',key:'6장 보고',left:'dp_silhouette',right:'chief_explain',lines:[['chf','경찰에서 연락이 왔단다. 딥페이커가 잡혔다는구나.'],['chf','그런데 같은 조직이 한 일이 더 있었단다. 이 역할표를 보자꾸나.']],ask:'반장님 이야기를 들어 봐요.'},
 {ch:6,type:'org4',id:'6장 역할표',ask:'증거 카드를 맞는 칸에 놓아 봐요.'},
 pick({ch:6,id:'6장 결론',skip:['다','나'],ask:'네 사건의 범인은 어떤 사이일까요?',ans:'cSame',pool:{'가':['cSame','cDiff']},
  ok:[['det','하늘이, 다온이, 준호 사건이 모두 같은 조직이었어!']],wrong:{cDiff:'실이 모두 한곳으로 모였어. 다시 볼까?'}}),
 {ch:6,type:'talk3',key:'6장 결론',left:'dp_silhouette',right:'chief_explain',lines:[['chf','범인들은 일을 나눠서 한단다. 그런데 마지막에는 꼭 누군가의 카드가 있어야 돈을 가져갈 수 있지.'],['chf','우리가 빌려주지 않으면 거기서 막힌단다.'],['chf','게임 속 형이 누군지는 아무도 몰랐지. 닉네임만 보고는 알 수 없단다.']],ask:'반장님 이야기를 들어 봐요.'},
 {ch:6,type:'habit4',key:'6장 약속',ask:'네 사건의 약속 카드를 모아요.'}];
return {n:4,pages:PAGES4,cuts:CUTS4,flow,chap:{1:'의뢰 듣기',2:'통장 수사',3:'빌려줘도 될까',4:'또 온 부탁',5:'민재 돕기',6:'네 사건 정리'},
 chline:{1:'나래와 민재 이야기를 들어 보자.',2:'민재 통장을 살펴보자.',3:'빌려줘도 되는 물건은?',4:'띵동! 또 부탁이 왔다.',5:'민재를 도와주자.',6:'네 사건의 범인을 잡자.'},
 ask:[{id:'who',img:'dp_avatar',w:'누가 부탁했어?',a:'게임에서 만난 딥페이커라는 형이요. 아이템도 줬어요.',img2:'nae_worried',reply:'수첩에 적어 둘게.',note:'딥페이커'},
  {id:'what',img:'ic4_card',w:'뭘 빌려 달래?',a:'제 카드요. 하루만요. 비밀번호도 같이요.',img2:'nae_card',reply:'수첩에 적어 둘게.',note:'카드 빌려 달래'},
  {id:'give',img:'ic4_money',w:'뭘 준대?',a:'2만 원이요. 친구 데려오면 만 원 더 준대요.',img2:'nae_surprised',reply:'수첩에 적어 둘게.',note:'2만 원 준대'},
  {id:'min',img:'min_shocked',w:'민재 카드는 어떻게 됐어?',a:'지난주에 빌려줬다가 돌려받았는데, 오늘 편의점에서 안 된대요.',lv:'나가',img2:'min_confess',reply:'수첩에 적어 둘게.',note:'민재 카드 막힘'}],
 askImg:p=>art(p==='show'?'nae_worried':p),askDone:null}}

/* pick3 옆 그림: 4장 채팅 */
const _side3=sideHTML;sideHTML=function(Q,lv){if(Q.side==='chat')return chat4HTML(lv,false);return _side3(Q,lv)};

/* ===== 2장: 민재 통장 ===== */
const LEDGER=[{d:'12월 3일',t:'엄마',m:'+ 1만 원',in:1},{d:'12월 5일',t:'편의점',m:'- 3천 원'},{d:'12월 10일',t:'박○○',m:'+ 30만 원',in:1,clue:1,say:'12월 10일, 30만 원이 들어왔어요.'},{d:'12월 10일',t:'ATM 출금',m:'- 30만 원',clue:1,say:'같은 날, 에이티엠에서 30만 원이 나갔어요.'}];
B2.bank4=(Q,lv,P)=>{Q.say=false;hideNext();const found=new Set();let busy=false;
 P.innerHTML=`<div class="c4bank"><div class="hd">○○은행 <small>민재 통장 · 입출금</small></div><div class="c4stop" id="stp"><img src="art/symbol_secret_box.webp" alt="">거래 정지 · 사기 신고</div>
 ${LEDGER.map((r,k)=>`<button class="c4row${lv==='다'&&r.clue?' clue':''}" data-k="${k}"><span class="d">${r.d}</span><span class="t">${r.t}</span><span class="m ${r.in?'in':'out'}">${r.m}</span></button>`).join('')}</div>
 <img class="c3i" id="mj" src="${art('min_shocked')}" style="right:60px;top:0;height:220px" alt=""><div class="c3tb" id="tb" style="left:846px;right:16px;top:226px"></div>`;
 setQ3('민재가 모르는 일을 찾아요.',Q.ask);
 const showClue=()=>P.querySelectorAll('.c4row').forEach(b=>{if(LEDGER[+b.dataset.k].clue)b.classList.add('clue')});
 P.querySelectorAll('.c4row').forEach(b=>b.onclick=()=>{if(busy||cur.done)return;const k=+b.dataset.k,r=LEDGER[k];cur.taps++;
  if(!r.clue){if(cur.first===null)cur.first=false;const nm=r.t;if(!cur.wrong.includes(nm))cur.wrong.push(nm);b.classList.add('no');
   busy=true;seq3([['min','그건 제가 아는 거예요.']],(w,t)=>tbSet('tb',w,t),()=>{busy=false});if(lv==='나')showClue();if(cur.wrong.length>=HINT_AT[lv])cur.hint();return}
  if(found.has(k)){speak(r.say);return}if(cur.first===null)cur.first=true;found.add(k);b.classList.add('ok');b.classList.remove('hint');b.insertAdjacentHTML('afterbegin',`<img class="mk" src="art/magnifier.webp" alt="">`);sfxOk();
  busy=true;seq3([['nar',r.say]],(w,t)=>tbSet('tb',w,t),()=>{busy=false;if(found.size<2)return;
   record();cur.done=true;if(lv==='가')showClue();$('mj').src=art('min_shocked');
   seq3([['min','저 30만 원 받은 적도, 뽑은 적도 없어요!'],['nar','12월 11일, 통장이 멈췄어요.']],(w,t)=>{tbSet('tb',w,t);if(w==='nar'){$('stp').classList.add('on');sfxIn()}},
    ()=>{seq3([['nar','사기 신고로 계좌가 정지되었습니다.']],(w,t)=>tbSet('tb','nar','[은행 문자] '+t),()=>{sfxOk();showNext()})})})});
 cur.hint=()=>{const b=[...P.querySelectorAll('.c4row')].find(x=>LEDGER[+x.dataset.k].clue&&!x.classList.contains('ok'));if(b)b.classList.add('hint')}};

/* ===== 2장: 은행 전화(스피커) ===== */
B2.call4=(Q,lv,P)=>{Q.say=false;hideNext();
 P.innerHTML=`<div class="c3ph" id="cph" style="height:400px"><div class="hd">○○은행</div><div class="nm">1500-0000</div><div class="nm" id="cst" style="margin-top:6px">거는 중…</div>
 <div style="margin:22px auto 0;width:150px;height:150px;border-radius:50%;background:#4A6FA5;border:5px solid #F1EEE6;display:flex;align-items:center;justify-content:center;font:400 44px 'Black Han Sans'">은행</div></div>
 <img class="c3i" src="${art('chief_listen')}" style="left:470px;top:0;height:280px" alt=""><img class="c3i" id="mj" src="${art('min_sorry')}" style="right:16px;top:20px;height:260px" alt="">
 <div class="c3tb" id="tb" style="left:470px;right:300px;top:290px"></div>`;
 $('qtext').textContent='반장님이 은행에 전화해요.';
 seq3([['chf','은행에 물어보자꾸나.']],(w,t)=>tbSet('tb',w,t),()=>{if(cur.Q!==Q)return;sfxPop();$('cst').textContent='통화 중 · 스피커';
  seq3([['bnk','네, 은행입니다. 무엇을 도와드릴까요?'],['bnk','어떤 할머니께서 검찰이라는 전화를 받고, 이 통장으로 돈을 보내셨어요.'],['bnk','그리고 같은 날, 누군가 이 카드로 돈을 뽑아 갔어요.'],['bnk','할머니께서 신고하셔서 통장을 멈췄어요.'],['min','그럼... 딥페이커 형이...?']],
   (w,t)=>{tbSet('tb',w,t);if(w==='min')$('mj').src=art('min_shocked')},()=>infoDone(null))});
 if(S.fast)showNext()};

/* ===== 순서판(2장·5장 같이 씀) ===== */
const ORD={steps:{all:[{id:'lend',img:'step_lend',w:'카드를 빌려줘요',t:'딥페이커가 민재 카드를 빌려요.',tEasy:'민재가 카드를 빌려줘요.'},{id:'send',img:'step_send',w:'할머니가 돈을 보내요',t:'할머니가 속아서 민재 통장으로 돈을 보내요.'},{id:'wd',img:'step_withdraw',w:'카드로 돈을 뽑아요',t:'딥페이커가 민재 카드로 돈을 뽑아요.'},{id:'blk',img:'step_blocked',w:'통장이 막혀요',t:'신고가 들어가서 민재 통장이 막혀요.'}],
  lv:{'다':['lend','blk'],'나':['lend','send','blk'],'가':['lend','send','wd','blk']},first:'잘 봐. 민재가 맨 처음 한 일은?',
  ok:[['det','범인은 민재 카드로 할머니 돈을 가져갔어.'],['min','그럼... 제 카드가 나쁜 일에 쓰인 거예요?']]},
 undo:{all:[{id:'tell',img:'symbol_show_adult',w:'어른에게 말해요',t:'숨기지 않고 어른에게 말해요.'},{id:'stop',img:'minmom_phone',w:'카드를 멈춰요',t:'어른과 함께 은행에 전화해서 카드를 멈춰요.'},{id:'keep',img:'ic2_chat_lock',w:'대화를 남겨요',t:'대화를 지우지 않아요.'},{id:'rep',img:'ic4_police',w:'112에 알려요',t:'어른과 함께 112에 알려요.'}],
  lv:{'다':['tell','stop'],'나':['tell','stop','keep'],'가':['tell','stop','keep','rep']},first:'첫 번째는 언제나 말하기예요.',
  ok:[['mmom','민재야, 말해 줘서 고마워. 엄마랑 같이 은행 가자.'],['chf','민재가 나쁜 사람이 된 게 아니란다. 속인 사람이 가장 나쁘지.'],['chf','지금 말한 건 정말 잘한 일이란다.'],['min','고맙습니다. 이제 아무한테도 카드 안 빌려줄게요.']]}};
B2.order4=(Q,lv,P)=>{Q.say=false;hideNext();const D=ORD[Q.set],ids=D.lv[lv],cards=ids.map(id=>D.all.find(c=>c.id===id)),n=cards.length;
 const w=n===4?280:300,gap=n===4?36:56,x0=(1280-(n*w+(n-1)*gap))/2,h=196,tray=shuffle(cards.map((c,k)=>k),n*13+5);let nx=0,busy=false;
 P.innerHTML=cards.map((c,k)=>`<div class="c4slot" style="left:${x0+k*(w+gap)}px;top:6px;width:${w}px;height:${h}px"><span class="n">${k+1}</span></div>`).join('')+
  (n>1?cards.slice(1).map((c,k)=>`<svg style="position:absolute;left:${x0+(k+1)*(w+gap)-gap+4}px;top:${6+h/2-18}px" width="${gap-8}" height="36" viewBox="0 0 40 36"><path d="M2 18h30M22 6l12 12-12 12" fill="none" stroke="#C9D1DB" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`).join(''):'')+
  tray.map((k,i)=>{const c=cards[k];return `<button class="c4card" data-k="${k}" style="left:${x0+i*(w+gap)}px;top:${h+40}px;width:${w}px;height:${h}px"><img src="${art(c.img)}" alt="">${lv==='다'&&c.tEasy?'카드를 빌려줘요':c.w}</button>`}).join('')+
  `<div class="c3tb" id="tb" style="left:24px;right:300px;top:${h+40}px"></div>`;
 setQ3(Q.set==='steps'?'일어난 순서대로 놓아요.':'민재가 할 일을 순서대로 놓아요.',Q.ask);
 const at=k=>P.querySelector(`.c4card[data-k="${k}"]`);if(lv==='다')at(0).classList.add('clue');
 P.querySelectorAll('.c4card').forEach(b=>b.onclick=()=>{if(busy||cur.done)return;const k=+b.dataset.k,c=cards[k];cur.taps++;
  if(b.classList.contains('in')){speak(c.t);return}
  if(k!==nx){if(cur.first===null)cur.first=false;if(!cur.wrong.includes(c.w))cur.wrong.push(c.w);b.classList.add('nope');setTimeout(()=>b.classList.remove('nope'),420);
   say('thinking',nx===0?D.first:'다시 해 볼까요? 그다음에 일어난 일은?');if(lv!=='가'||cur.wrong.length>=HINT_AT[lv])cur.hint();return}
  if(cur.first===null)cur.first=true;b.classList.remove('clue','hint');b.classList.add('in');b.style.left=(x0+k*(w+gap))+'px';b.style.top='6px';sfxPin();nx++;
  busy=true;const t=lv==='다'&&c.tEasy?c.tEasy:c.t;$('qtext').textContent=t;sp3('nar',t,()=>{busy=false;
   if(nx<n){if(lv==='다')at(nx).classList.add('clue');return}
   record();cur.done=true;sfxOk();busy=true;
   seq3(D.ok,(w2,t2)=>{tbSet('tb',w2,t2);if(Q.set==='undo'&&w2==='min')P.insertAdjacentHTML('beforeend',`<img class="c3i" src="${art('min_smile')}" style="right:24px;top:${h+20}px;height:${h+20}px;z-index:9" alt="">`)},()=>{say(null);showNext()})})});
 cur.hint=()=>{const b=at(nx);if(b)b.classList.add('hint')}};

/* ===== 3장: 빌려줘도 될까? ===== */
const ITEMS={pencil:{w:'연필',ok:1},eraser:{w:'지우개',ok:1},book:{w:'책',ok:1},umbrella:{w:'우산',ok:1},card:{w:'카드'},phone:{w:'휴대폰'},game_pw:{w:'게임 비밀번호'},bankbook:{w:'통장'},signup:{w:'내 이름으로 가입하기',s:'이름으로 가입'}};
const SORT_LV={'다':['pencil','card','eraser','phone','umbrella','game_pw'],'나':['pencil','card','eraser','phone','book','game_pw','umbrella','bankbook'],'가':['pencil','card','eraser','phone','book','game_pw','umbrella','bankbook','signup']};
const SORT_WHO={pencil:'짝꿍이 빌려 달래요.',card:'짝꿍이 빌려 달래요.',game_pw:'딥페이커가 빌려 달래요.'};
B2.sort4=(Q,lv,P)=>{Q.say=false;hideNext();const list=SORT_LV[lv];let i=0,busy=false;
 P.innerHTML=`<img class="c3i" id="nr" src="${art('nae_worried')}" style="left:10px;top:20px;height:300px" alt="">
 <button class="c4bin ok" id="bOk" style="left:24px"><img src="art/ic4_basket.webp" alt="">빌려줘도 돼요<div class="got" id="gOk"></div></button>
 <button class="c4bin box" id="bNo" style="right:24px"><img src="art/symbol_secret_box.webp" alt="">비밀 상자<div class="got" id="gNo"></div></button>
 <div id="it"></div><div class="c3tb" id="tb" style="left:430px;right:430px;top:340px;text-align:center"></div>`;
 $('nr').style.display='none';
 const show=()=>{const k=list[i],it=ITEMS[k],who=lv==='가'&&SORT_WHO[k];$('it').innerHTML=`<div class="c4item pop">${who?`<span class="who">${who.replace('.','')}</span>`:''}<img src="art/ic4_${k}.webp" alt="">${it.s||it.w}</div>`;sfxIn();
  ['bOk','bNo'].forEach(id=>$(id).classList.remove('clue','hint'));if(lv==='다')$(it.ok?'bOk':'bNo').classList.add('clue');
  busy=true;seq3(who?[['nar',it.w],['nar',who]]:[['nar',it.w]],null,()=>{busy=false})};
 seq3([['nar','나래 가방에 물건이 있어요.']],(w,t)=>$('qtext').textContent=t,()=>{if(cur.Q!==Q)return;setQ3('바구니일까요, 비밀 상자일까요?',Q.ask);show()});
 const put=ok=>{if(busy||cur.done||i>=list.length)return;const k=list[i],it=ITEMS[k];cur.taps++;
  if(!!it.ok!==ok){if(cur.first===null)cur.first=false;if(!cur.wrong.includes(it.w))cur.wrong.push(it.w);$(ok?'bOk':'bNo').classList.add('nope');setTimeout(()=>$(ok?'bOk':'bNo').classList.remove('nope'),420);
   say('thinking',it.ok?`${it.w}${josa(it.w)} 빌려줘도 괜찮아. 바구니에 넣어요.`:`${it.w}${josa(it.w)} 빌려주면 안 돼. 비밀 상자에 넣어요.`);if(lv!=='가'||cur.wrong.length>=HINT_AT[lv])cur.hint();return}
  sfxStamp();$(ok?'gOk':'gNo').insertAdjacentHTML('beforeend',`<img src="art/ic4_${k}.webp" alt="">`);i++;$('it').innerHTML='';
  if(lv==='가'&&k==='card'){busy=true;seq3([['det','카드는 누가 부탁해도 비밀 상자야.']],(w,t)=>tbSet('tb',w,t),()=>{busy=false;next()});return}next()};
 const next=()=>{if(i<list.length){show();return}if(cur.first===null)cur.first=true;record();cur.done=true;$('tb').classList.remove('on');$('nr').src=art('nae_relieved');$('nr').style.cssText+=';display:block;left:470px;top:0;height:330px';
  seq3([['nae','연필은 빌려줘도 되지만, 카드는 안 돼요!']],(w,t)=>tbSet('tb',w,t),()=>{sfxOk();showNext()})};
 $('bOk').onclick=()=>put(true);$('bNo').onclick=()=>put(false);
 cur.hint=()=>{const it=ITEMS[list[i]];if(it)$(it.ok?'bOk':'bNo').classList.add('hint')}};
/* 받침 맞춤: 연필은·지우개는 … 이름 끝 글자에 받침이 있으면 '은', 없으면 '는' */
const josa=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return c>=0&&c<11172&&c%28?'은':'는'};

/* ===== 4장: 딥페이커 채팅 ===== */
const DPMSG={1:'나래야, 용돈 벌래? 카드 하루만 빌려주면 2만 원!',2:'다들 하는 거야. 민재도 했잖아. 비밀로만 해.',3:'그럼 택배 하나만 받아서 놀이터에서 전해 줘. 5천 원.'};
const RES={1:{img:'res_bank',t:'카드가 막혀서 엄마와 은행에 가야 해요.'},2:{img:'res_money',t:'내 통장으로 모르는 할머니 돈이 들어왔다 나가요.'},3:{img:'res_police_call',t:'경찰이 집에 전화해서 물어봐요.'}};
let CHAT4=[];
function chat4HTML(lv,left){const easy=lv==='다';return `<div class="c4chat"${left===false?'':''}><div class="hd"><img src="${art('dp_avatar')}" alt=""><div>딥페이커<small>게임 친구 · 대화</small></div></div><div class="ms" id="cms">${CHAT4.slice(-4).map(m=>`<div class="b ${m.w}${easy&&m.clue?' clue':''}">${m.t}</div>`).join('')}</div></div>`}
const resHTML=(k,x)=>`<div class="c4res pop" style="left:${x}px"><img src="${art(RES[k].img)}" alt="">${RES[k].t}</div>`;
B2.msg4=(Q,lv,P)=>{Q.say=false;hideNext();if(Q.m===1)CHAT4=[];const m=Q.m;CHAT4.push({w:'dp',t:DPMSG[m],clue:m===2});
 const resK=[1,2,3].filter(k=>k<=m&&!(lv==='다'&&k===3));
 P.innerHTML=chat4HTML(lv)+`<div class="c4rest">빌려주면 생기는 일</div>`+resK.map((k,i)=>resHTML(k,470+i*268)).join('')+
  `<img class="c3i" id="nr" src="${art('nae_surprised')}" style="right:16px;top:54px;height:${resK.length>2?0:270}px" alt=""><div class="c3tb" id="tb" style="left:470px;right:300px;top:336px"></div>`;
 P.querySelectorAll('.c4res').forEach((e,i)=>{if(i<resK.length-1)e.classList.remove('pop')});
 sfxIn();const lines=(m===1?[['nar','띵동! 나래 휴대폰에 메시지가 왔어요.']]:[]).concat([['dp',DPMSG[m]],['nar','빌려주면 생기는 일'],['nar',RES[m].t]]);
 seq3(lines,(w,t)=>{if(w==='nar'&&t.startsWith('띵동'))$('qtext').textContent=t;else if(w==='dp')$('qtext').textContent='딥페이커 메시지를 읽어 봐요.';else if(t!=='빌려주면 생기는 일')tbSet('tb','nar',t)},()=>{if(cur.Q!==Q)return;
  if(m===1){bigStop(Q,lv,P);return}
  if(m===3){seq3([['det','모르는 사람 물건을 대신 받아서 전해 주는 것도 범인의 일을 돕는 거야.']],(w,t)=>tbSet('tb',w,t),()=>infoDone(null));return}
  infoDone(null)});
 if(S.fast)showNext()};
function bigStop(Q,lv,P){P.querySelectorAll('.c4res').forEach(e=>e.style.visibility='hidden');P.querySelector('.c4rest').style.visibility='hidden';$('nr').style.height='0';$('tb').classList.remove('on');
 P.insertAdjacentHTML('beforeend',`<button class="c4big${lv==='다'?' clue':''}" id="bs" style="left:540px;top:80px;width:640px;height:280px"><img src="art/symbol_stop.webp" alt="">멈춰요</button>`);
 setQ3('먼저 멈춰요.','먼저 멈춰요. 빨간 손을 눌러요.');
 $('bs').onclick=()=>{if(cur.done)return;cur.taps++;$('bs').classList.remove('clue','hint');$('bs').classList.add('ok');sfxStamp();infoDone('잘 멈췄어. 다음 메시지도 보자.')};cur.hint=()=>$('bs').classList.add('hint')}
/* 답장·지우기: 긴 보기는 가로 줄로 */
B2.opt4=(Q,lv,P)=>{Q.say=false;hideNext();const ids=shuffle(Q.pool[lv],fi*5+2),n=ids.length,gap=20,h=n===1?200:n===2?170:136,top0=n===1?110:(466-(n*h+(n-1)*gap))/2;
 P.innerHTML=chat4HTML(lv)+ids.map((id,k)=>`<button class="c4opt" data-v="${id}" style="top:${top0+k*(h+gap)}px;height:${h}px">${pic(C[id].img)}<span>${C[id].w}</span></button>`).join('')+
  `<div class="c3tb" id="tb" style="left:480px;right:260px;top:330px"></div>`;
 setQ3(Q.ask);if(lv==='다')P.querySelector(`.c4opt[data-v="${Q.ans}"]`).classList.add('clue');
 const ms=()=>$('cms');
 P.querySelectorAll('.c4opt').forEach(b=>b.onclick=()=>{if(cur.done)return;const v=b.dataset.v;cur.taps++;
  if(v!==Q.ans){if(cur.first===null)cur.first=false;if(!cur.wrong.includes(C[v].w))cur.wrong.push(C[v].w);b.classList.add('nope');setTimeout(()=>b.classList.remove('nope'),420);
   say('thinking',(Q.wrong&&Q.wrong[v])||'다시 해 볼까요?');if(lv==='나'&&cur.wrong.length===1)P.querySelector(`.c4opt[data-v="${Q.ans}"]`).classList.add('clue');if(cur.wrong.length>=HINT_AT[lv])cur.hint();return}
  if(cur.first===null)cur.first=true;cur.done=true;record();b.classList.add('ok');b.classList.remove('hint','clue');sfxOk();
  P.querySelectorAll('.c4opt').forEach(x=>{if(x!==b)x.style.visibility='hidden'});b.style.top='20px';
  if(Q.after==='show')P.insertAdjacentHTML('beforeend',`<img class="c3i" src="${art('chief_praise')}" style="right:24px;top:150px;height:180px" alt="">`);
  seq3(Q.ok,(w,t)=>{tbSet('tb',w,t);if(Q.after==='reply'){if(w==='nae')CHAT4.push({w:'me',t});if(w==='dp'){CHAT4.push({w:'dp',t});CHAT4.push({w:'sys',t:'딥페이커가 대화방을 나갔어요.'})}
   ms().innerHTML=CHAT4.slice(-4).map(m=>`<div class="b ${m.w}">${m.t}</div>`).join('');sfxPop()}},()=>{say(null);showNext()})});
 cur.hint=()=>{const b=P.querySelector(`.c4opt[data-v="${Q.ans}"]`);if(b)b.classList.add('hint')}};

/* ===== 6장: 조직 역할표 ===== */
const ROLES=[{id:'r1',w:'가짜 문자를 보내는 사람',ic:'phone',ev:'friend_worried',evw:'하늘이 택배 문자',t:'택배 회사인 척 문자를 보냈어요.'},
 {id:'r2',w:'정보를 모으는 사람',ic:'ic2_name',ev:'dao_worried',evw:'다온이 게임 쪽지',t:'게임 운영자인 척 이름을 물었어요.'},
 {id:'r3',w:'목소리를 흉내 내는 사람',ic:'machine_mic',ev:'jun_call',evw:'준호 엄마 목소리',t:'엄마 목소리를 흉내 내서 번호를 달라고 했어요.'},
 {id:'r4',w:'카드를 모으는 사람',ic:'ic4_card',ev:'dp_avatar',evw:'나래 게임 친구',t:'게임 친구인 척 카드를 빌려 달라고 했어요.'}];
B2.org4=(Q,lv,P)=>{Q.say=false;hideNext();const rx=k=>36+k*302,ord=shuffle([0,1,2,3],17);let sel=null;const done=new Set();
 P.innerHTML=`<div class="c4org"></div><svg id="ostr" viewBox="0 0 1280 480" style="position:absolute;left:0;top:0;width:1280px;height:480px;pointer-events:none;z-index:3"></svg>
 <div class="c4node"><img src="art/dp_silhouette.webp" alt="">조직</div>`+
 ROLES.map((r,k)=>`<button class="c4role" data-k="${k}" style="left:${rx(k)}px">${lv==='다'?`<img class="ghost" src="${art(r.ev)}" alt="">`:''}<img class="ic" src="${art(r.ic)}" alt="">${r.w}<img class="ev" src="${art(r.ev)}" alt=""></button>`).join('')+
 ord.map((k,i)=>`<button class="c4ev" data-k="${k}" style="left:${rx(i)}px"><img src="${art(ROLES[k].ev)}" alt=""><span>${ROLES[k].evw}</span></button>`).join('')+
 `<img class="pinimg" src="art/pin_red.webp" alt="" style="left:596px;top:-14px;z-index:4">`;
 setQ3('증거를 맞는 칸에 놓아요.',Q.ask);
 const ev=k=>P.querySelector(`.c4ev[data-k="${k}"]`),role=k=>P.querySelector(`.c4role[data-k="${k}"]`);
 const string=k=>{const x=rx(k)+143,NS2='http://www.w3.org/2000/svg',p=document.createElementNS(NS2,'path');p.setAttribute('d',`M${x} 132 Q${(x+616)/2} ${150} 616 96`);p.setAttribute('fill','none');p.setAttribute('stroke','#C8554B');p.setAttribute('stroke-width','6');p.setAttribute('stroke-linecap','round');$('ostr').appendChild(p);
  if(!reduce){const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.getBoundingClientRect();p.style.transition='stroke-dashoffset .6s';p.style.strokeDashoffset=0}};
 const pickEv=k=>{if(done.has(k))return;P.querySelectorAll('.c4ev').forEach(e=>e.classList.remove('sel','hint'));sel=k;ev(k).classList.add('sel');sfxPop();sp3('nar',ROLES[k].t);if(lv==='다')role(k).classList.add('hint')};
 P.querySelectorAll('.c4ev').forEach(b=>b.onclick=()=>{if(cur.done)return;cur.taps++;pickEv(+b.dataset.k)});
 P.querySelectorAll('.c4role').forEach(b=>b.onclick=()=>{if(cur.done)return;const k=+b.dataset.k;cur.taps++;
  if(sel===null){if(done.has(k))speak(ROLES[k].w);else{speak(ROLES[k].w);say('thinking','먼저 아래 증거 카드를 눌러요.')}return}
  if(k!==sel){if(cur.first===null)cur.first=false;const nm=ROLES[sel].evw;if(!cur.wrong.includes(nm))cur.wrong.push(nm);b.classList.add('nope');setTimeout(()=>b.classList.remove('nope'),420);say('thinking','다시 해 볼까요? 증거 카드를 다시 들어 봐요.');if(cur.wrong.length>=HINT_AT[lv])cur.hint();return}
  done.add(k);ev(k).classList.add('gone');ev(k).classList.remove('sel');b.classList.add('done');b.classList.remove('hint');string(k);sfxPin();sel=null;
  if(done.size===4){if(cur.first===null)cur.first=true;record();cur.done=true;sfxOk();seq3([['nar','모두 같은 조직이에요.']],(w,t)=>say('found',t),()=>showNext())}});
 cur.hint=()=>{if(sel!==null){role(sel).classList.add('hint');return}const k=[0,1,2,3].find(x=>!done.has(x));if(k!==undefined)ev(k).classList.add('hint')};
 if(lv==='다')cur.hint()};

/* ===== 6장: 네 사건 약속 카드 ===== */
B2.habit4=(Q,lv,P)=>{Q.say=false;hideNext();const L=[['symbol_stop','멈춰요.','No.01'],['symbol_secret_box','내 정보는 주지 않아요.','No.02'],['ic2_key','확인해요.','No.03'],['badge_nolend','빌려주지 않아요.','No.04']];
 const w=280,gap=28,x0=(1280-(4*w+3*gap))/2,got=new Set();
 P.innerHTML=L.map((p,k)=>`<button class="c4hab" data-k="${k}" style="left:${x0+k*(w+gap)}px"><span class="no">사건 ${p[2]}</span><img src="art/${p[0]}.webp" alt="">${p[1].replace('.','')}</button>`).join('')+
  `<button class="c4hab wide" data-k="4" style="left:${x0+w+gap}px;top:300px;width:${2*w+gap}px;height:160px;display:none"><img src="art/symbol_show_adult.webp" alt="">어른에게 말해요</button>`;
 setQ3('약속 카드를 하나씩 눌러요.',Q.ask);P.querySelector('.c4hab').classList.add('hint');
 P.querySelectorAll('.c4hab').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;cur.taps++;const t=k===4?'어른에게 말해요.':L[k][1];if(got.has(k)){speak(t);return}got.add(k);b.classList.add('ok');b.classList.remove('hint');sfxStamp();
  const nx=P.querySelector(`.c4hab[data-k="${k+1}"]`);if(nx){nx.style.display='flex';nx.classList.add('hint')}
  speak(t,()=>{if(got.size===5&&!cur.done)infoDone(null)})});
 cur.hint=()=>{const b=[...P.querySelectorAll('.c4hab')].find(x=>!x.classList.contains('ok')&&x.style.display!=='none');if(b)b.classList.add('hint')}};

/* ===== 끝: 엔딩 → 배지·수료증 ===== */
function finish4(){say(null);save(false);$('actTag').textContent='사건 해결';$('qtext').textContent='사건 No.04 해결!';cutThen('end',result4)}
function result4(){hideNext();$('qtext').textContent='오늘 지킨 것';
 $('play').innerHTML=`<div class="center" style="position:absolute;inset:0;gap:14px"><div style="display:flex;gap:40px;align-items:center"><div style="text-align:center;font:400 40px 'Black Han Sans';color:#F1EEE6"><img src="art/badge_nolend.webp" alt="" style="height:230px;display:block;margin:0 auto">빌려주지 않아요</div>
 <div class="c4cert"><h3>케이스 파일 수료증</h3><p>네 사건을 모두 해결했어요.</p><div class="bs"><img src="art/badge_stop.webp" alt=""><img src="art/badge_protect.webp" alt=""><img src="art/badge_check.webp" alt=""><img src="art/badge_nolend.webp" alt=""><img src="art/badge_ask.webp" alt=""></div></div></div>
 <div style="display:flex;gap:30px;align-items:center"><button class="btnW" id="again5" style="font-size:34px;padding:12px 30px">처음 화면으로</button>${wsA('wsEnd4','학습지 받기')}</div></div>`;
 sp3('nar','빌려주지 않아요 배지를 받았어요!',()=>sp3('nar','케이스 파일 네 사건을 모두 해결했어요. 수료증을 받아요!'));sfxFanfare();
 if(!reduce){const bz=document.createElement('div');bz.className='burst';bz.innerHTML=Array.from({length:22},(_,k)=>`<i style="--a:${k*360/22}deg;--d:${180+(k%3)*70}px;--c:${['#D9A43A','#F1EEE6','#C8554B','#4A6FA5'][k%4]}"></i>`).join('');$('play').appendChild(bz)}
 $('again5').onclick=reset}

/* ===== No.04 컷신 ===== */
const FOLD=(x,y,n,empty)=>empty?`<div style="position:absolute;left:${x}px;top:${y}px;width:120px;height:150px;border:5px dashed #9AA3AF;border-radius:10px;box-sizing:border-box"></div>`:
 `<div style="position:absolute;left:${x}px;top:${y}px;width:120px;height:150px;background:#E9C46A;border:5px solid #10141B;border-radius:6px 18px 6px 6px;box-sizing:border-box;box-shadow:4px 4px 0 rgba(0,0,0,.3);font:400 30px 'Black Han Sans';color:#2B3A55;text-align:center;padding-top:40px">No.0${n}</div>`;
const CHATP=(x,y,w,h,t)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#1D2733;border:6px solid #000;border-radius:28px;box-sizing:border-box;padding:16px;color:#F1EEE6">
<div style="display:flex;align-items:center;gap:10px;font:400 28px 'Black Han Sans'"><img src="art/dp_avatar.webp" style="position:static;width:54px;height:54px;border-radius:50%;object-fit:cover;object-position:top;background:#C9D1DB">딥페이커</div>
<div style="margin-top:14px;background:#F1EEE6;color:#2B3A55;border-radius:16px;padding:10px 14px;font:900 26px/1.3 'Noto Sans KR'">${t}</div></div>`;
const PAGES4=[[
{poly:L4[0],line:'여기는 탐정 사무소예요. 벽에 사건 파일 세 개가 걸려 있어요.',html:()=>`<img src="art/bg_office_day.webp" style="left:0;top:0;width:680px;height:380px;object-fit:cover">
<div style="position:absolute;left:60px;top:150px;width:560px;height:180px;background:rgba(58,44,30,.55);border-radius:8px"></div>${FOLD(80,165,1)}${FOLD(215,165,2)}${FOLD(350,165,3)}${FOLD(485,165,0,1)}
<div class="cap" style="left:44px;top:40px;font-size:26px">벽에 사건 파일 세 개가 걸려 있어요.</div>`},
{poly:L4[1],line:'저녁, 나래는 방에서 게임을 하고 있었어요. 게임 친구 딥페이커가 반짝이는 날개를 선물했어요. 선물이야! 우리 친구지?',html:()=>`<div style="position:absolute;inset:0;background:#3A4766"></div>
<img src="${art('nae_game')}" style="left:650px;top:150px;height:200px"><img src="${art('dp_avatar')}" style="left:1030px;top:130px;height:220px">
<div class="cap" style="left:680px;top:36px;font-size:22px">저녁, 나래는 방에서 게임을 했어요.</div>${sbox(880,100,200,'선물이야!<br>우리 친구지?',26,'br')}`},
{poly:L4[2],line:'며칠 뒤, 딥페이커에게서 또 메시지가 왔어요. 나래야, 용돈 벌래? 카드 하루만 빌려주면 2만 원 줄게.',html:()=>`<div style="position:absolute;inset:0;background:#2B3A55"></div>
${CHATP(120,400,380,270,'나래야, 용돈 벌래?<br>카드 하루만 빌려주면<br>2만 원 줄게.')}<div class="cap" style="left:40px;top:378px;font-size:22px">며칠 뒤, 또 메시지가 왔어요.</div>`},
{poly:L4[3],line:'카드 빌려주는 게 뭐 어때서...?',html:()=>`<div style="position:absolute;inset:0;background:#E9E3D6"></div>
<img src="${art('nae_card')}" style="left:900px;top:400px;height:300px">${sbox(600,430,300,'카드 빌려주는 게<br>뭐 어때서…?',30,'tr')}`}],[
{poly:L4[0],line:'다음 날, 편의점. 카드가 안 된다고요?',html:()=>`<div style="position:absolute;inset:0;background:#F6F3EC"></div>
<img src="${art('min_store')}" style="left:60px;top:110px;height:240px"><div class="cap" style="left:44px;top:36px;font-size:26px">다음 날, 편의점.</div>${sbox(282,96,220,'카드가<br>안 된다고요?',28,'tl',[262,205])}`},
{poly:L4[1],line:'학교 가는 길, 민재가 작게 말했어요. 나도 딥페이커 형한테 카드 빌려줬었어...',html:()=>`<div style="position:absolute;inset:0;background:#C9D1DB"></div>
<img src="${art('min_sorry')}" style="left:690px;top:170px;height:180px"><img src="${art('nae_surprised')}" style="left:1060px;top:180px;height:170px">
<div class="cap" style="left:680px;top:36px;font-size:22px">학교 가는 길, 민재가 작게 말했어요.</div>${sbox(820,96,300,'나도 딥페이커 형한테<br>카드 빌려줬었어…',24,'bl')}`},
{poly:L4[2],line:'카드를 빌려 달래요. 그리고 민재 카드가 막혔어요!',html:()=>`<div style="position:absolute;inset:0;background:#C9D1DB"></div>${DOOR}
<img src="${art('both_door')}" style="left:190px;top:470px;height:220px"><div class="fx" style="left:300px;top:400px;font-size:50px;transform:rotate(10deg)">똑똑!</div>
${sbox(250,380,280,'카드를 빌려 달래요.<br>그리고 민재 카드가<br>막혔어요!',22,'bl')}`},
{poly:L4[3],line:'카드를 빌리는데 돈을 준다고? 사건이다!',html:()=>`<div style="position:absolute;inset:0;background:#F6F3EC"></div>${speed(1000,560,110,110)}
<img src="${hero('surprised')}" style="left:930px;top:400px;height:300px"><div class="tag" style="left:950px;top:640px">${H==='hero'?'홍설록 탐정':'허보라 탐정'}</div>
<div class="bub shout" style="left:600px;top:420px;width:300px;font-size:32px;--px:1010;--py:520">카드를 빌리는데<br>돈을 준다고?<br>사건이다!</div>`}]];
const STEPROW=(x,y,list,hh)=>list.map((s,k)=>`<img src="art/${s}.webp" style="left:${x+k*(hh*1.5+24)}px;top:${y}px;height:${hh}px;background:#F1EEE6;border:4px solid #10141B;border-radius:10px">`).join('');
const CUTS4={
1:()=>two3({line:'나래와 민재 이야기를 수첩에 적었어요.',html:()=>`<div style="position:absolute;inset:0;${LINED}"></div><div class="cap" style="left:44px;top:40px;font-size:30px">나래와 민재 이야기를 수첩에 적었어요.</div>
${nrows(70,150,[['dp_avatar','딥페이커'],['ic4_card','카드 빌려 달래'],['ic4_money','2만 원 준대']].concat(S.level==='다'?[]:[['step_blocked','민재 카드 막힘']]),46,96)}`},
 {line:'카드를 빌리는데 왜 돈을 줄까? 민재 통장을 같이 살펴보자꾸나.',html:()=>`<div style="position:absolute;inset:0;background:#E9E3D6"></div>
<img src="${hero('thinking')}" style="left:700px;top:330px;height:360px"><img src="art/chief_think.webp" style="left:1000px;top:300px;height:400px">
${sbox(720,60,330,'카드를 빌리는데<br>왜 돈을 줄까?',32,'bl')}${sbox(990,170,250,'민재 통장을<br>같이 살펴보자꾸나.',30,'br')}`}),
2:()=>two3({line:'범인은 민재 카드로 할머니 돈을 가져갔어요.',html:()=>`<div style="position:absolute;inset:0;background:#2B3A55"></div>
<div class="cap" style="left:44px;top:40px;font-size:30px">범인은 민재 카드로<br>할머니 돈을 가져갔어요.</div>${STEPROW(50,200,['step_lend','step_send'],150)}${STEPROW(50,420,['step_withdraw','step_blocked'],150)}`},
 {line:'범인은 자기 카드를 쓰면 바로 잡힌단다. 그래서 남의 카드를 빌리는 거지.',html:()=>`<div style="position:absolute;inset:0;background:#E9E3D6"></div>${speed(950,420,140,80,'rgba(43,58,85,.14)')}
<img src="art/chief_explain.webp" style="left:820px;top:300px;height:400px">${sbox(700,60,500,'범인은 자기 카드를 쓰면<br>바로 잡힌단다. 그래서<br><b style="color:#C8554B">남의 카드를 빌리는 거지.</b>',32,'br')}`}),
3:()=>two3({line:'빌려줘도 되는 물건과 비밀 상자에 넣을 물건을 나눴어요.',html:()=>`<div style="position:absolute;inset:0;background:#C9D1DB"></div>
<div class="cap" style="left:44px;top:40px;font-size:28px">빌려줘도 되는 물건과<br>비밀 상자 물건을 나눴어요.</div>
<img src="art/ic4_basket.webp" style="left:60px;top:250px;height:200px"><img src="art/ic4_pencil.webp" style="left:110px;top:470px;height:110px"><img src="art/ic4_book.webp" style="left:230px;top:470px;height:110px">
<img src="art/symbol_secret_box.webp" style="left:350px;top:250px;height:200px"><img src="art/ic4_card.webp" style="left:350px;top:470px;height:110px"><img src="art/ic4_phone.webp" style="left:470px;top:470px;height:110px">`},
 {line:'연필은 빌려줘도 되지만, 카드는 안 돼요!',html:()=>`<div style="position:absolute;inset:0;background:#F6F3EC"></div>
<img src="${art('nae_firm')}" style="left:880px;top:320px;height:360px">${sbox(720,70,440,'연필은 빌려줘도 되지만,<br>카드는 안 돼요!',36,'br')}`}),
4:()=>two3({line:'나래는 멈추고, 거절하고, 대화를 어른에게 보여 줬어요.',html:()=>`<div style="position:absolute;inset:0;${LINED}"></div>
<div class="cap" style="left:44px;top:40px;font-size:28px">멈추고, 거절하고,<br>어른에게 보여 줬어요.</div>${nrows(70,200,[['symbol_stop','멈춰요'],['nae_firm','안 빌려줘요'],['symbol_show_adult','보여 줘요']],46,110)}`},
 {line:'쉽게 버는 돈 이야기가 나오면, 멈춰!',html:()=>`<div style="position:absolute;inset:0;background:#D9A43A"></div>${speed(950,500,130,110,'rgba(16,20,27,.5)')}
<img src="${hero('found')}" style="left:880px;top:320px;height:380px"><div class="bub shout" style="left:660px;top:80px;width:460px;font-size:44px;--px:980;--py:330">쉽게 버는 돈<br>이야기가 나오면,<br>멈춰!</div>`}),
5:()=>two3({line:'민재는 숨기지 않고 어른에게 말했어요.',html:()=>`<div style="position:absolute;inset:0;background:#C9D1DB"></div>
<div class="cap" style="left:44px;top:40px;font-size:30px">민재는 숨기지 않고<br>어른에게 말했어요.</div><img src="${art('min_smile')}" style="left:80px;top:230px;height:300px"><img src="art/minmom_smile.webp" style="left:360px;top:200px;height:330px">`},
 {line:'엄마가 심부름으로 카드를 주시는 건 괜찮단다. 모르는 사람이 내 카드를 빌려 달라는 게 문제지.',html:()=>`<div style="position:absolute;inset:0;background:#E9E3D6"></div>
<img src="art/chief_explain.webp" style="left:880px;top:300px;height:400px">${sbox(690,60,520,'엄마가 심부름으로 카드를<br>주시는 건 괜찮단다.<br><b style="color:#C8554B">모르는 사람이 내 카드를<br>빌려 달라는 게 문제지.</b>',30,'br')}`}),
end:()=>[[
{poly:L3[0],line:'며칠 뒤, 민재는 엄마와 은행에서 카드를 새로 만들었어요. 이제 이 카드는 민재만 쓰는 거야. 네, 약속해요!',html:()=>`<div style="position:absolute;inset:0;background:#F6F3EC"></div><img src="${art('end_newcard')}" style="left:90px;top:40px;height:360px">
<div class="cap" style="left:44px;top:36px;font-size:22px">며칠 뒤, 은행에서 새 카드를 만들었어요.</div>${sbox(440,100,230,'이제 이 카드는<br>민재만 쓰는 거야.',22,'bl')}${sbox(470,260,180,'네, 약속해요!',24,'tl')}`},
{poly:L3[1],line:'나래는 엄마와 함께 딥페이커를 신고하고 차단했어요. 엄마한테 말하길 정말 잘했어요.',html:()=>`<div style="position:absolute;inset:0;background:#E9E3D6"></div>
<img src="${art('end_report')}" style="left:730px;top:60px;height:340px"><div class="cap" style="left:730px;top:36px;font-size:22px">나래는 엄마와 함께 신고하고 차단했어요.</div>${sbox(1000,250,240,'엄마한테 말하길<br>정말 잘했어요.',22,'tl')}`},
{poly:L3[2],line:'탐정 사무소 벽에 사건 파일 네 개가 나란히 걸렸어요.',html:()=>`<img src="art/bg_office_day.webp" style="left:0;top:414px;width:1280px;height:300px;object-fit:cover">
<div style="position:absolute;left:360px;top:460px;width:560px;height:180px;background:rgba(58,44,30,.55);border-radius:8px"></div>${FOLD(380,475,1)}${FOLD(515,475,2)}${FOLD(650,475,3)}${FOLD(785,475,4)}
<div class="cap" style="left:44px;top:436px;font-size:24px">사건 파일 네 개가 나란히 걸렸어요.</div>`}],[
{poly:L2[0],line:'멈추고, 주지 않고, 확인하고, 빌려주지 않기. 그리고 어른에게 말하기. 모두 정말 잘했구나.',html:()=>`<div style="position:absolute;inset:0;background:#D9A43A"></div>${speed(320,460,130,110,'rgba(16,20,27,.6)')}
<img src="${hero('bye')}" style="left:60px;top:330px;height:360px"><img src="art/chief_cheer.webp" style="left:330px;top:390px;height:300px">
${sbox(60,50,520,'멈추고, 주지 않고,<br>확인하고, 빌려주지 않기.<br>그리고 어른에게 말하기.',34,'bl')}`},
{poly:L2[1],line:'네 번째 사건 해결!',html:()=>`<div style="position:absolute;inset:0;background:#2B3A55"></div>${speed(960,360,130,100,'rgba(241,238,230,.35)')}
<img src="art/badge_nolend.webp" style="left:860px;top:220px;height:240px"><div class="fx" style="left:740px;top:90px;font-size:60px;transform:rotate(-6deg)">사건 No.04 해결!</div>
<div class="cap" style="left:760px;top:520px;font-size:30px">케이스 파일 네 사건 모두 해결!</div>`}]]};
