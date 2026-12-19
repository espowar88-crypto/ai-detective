# 케이스 파일 사건 No.03 학습지 생성기 → index.html
import html as H

INK = '#2B3A55'
ICON = {
 'circle': '<ellipse cx="16" cy="16" rx="12" ry="9" fill="none" stroke="#C8554B" stroke-width="3"/><path d="M24 9l5-5" stroke="#2B3A55" stroke-width="3" stroke-linecap="round"/>',
 'cut': '<circle cx="8" cy="24" r="4.5" fill="none" stroke="#2B3A55" stroke-width="2.6"/><circle cx="20" cy="26" r="4.5" fill="none" stroke="#2B3A55" stroke-width="2.6"/><path d="M11 20L26 4M17 22L8 4" stroke="#2B3A55" stroke-width="2.6" stroke-linecap="round"/>',
 'point': '<path d="M12 29v-8l-4-5c-1-2 1-4 3-2l3 3V5c0-3 4-3 4 0v9l7 1c2 0 3 2 3 4l-1 6c0 2-2 4-4 4z" fill="#F6F3EC" stroke="#2B3A55" stroke-width="2.4" stroke-linejoin="round"/>',
 'say': '<path d="M5 6h22c1 0 2 1 2 2v12c0 1-1 2-2 2H14l-6 6v-6H5c-1 0-2-1-2-2V8c0-1 1-2 2-2z" fill="#F6F3EC" stroke="#2B3A55" stroke-width="2.4" stroke-linejoin="round"/><path d="M9 12h14M9 16h9" stroke="#2B3A55" stroke-width="2.2" stroke-linecap="round"/>',
 'write': '<path d="M6 26l2-7L22 5l5 5-14 14z" fill="#D9A43A" stroke="#2B3A55" stroke-width="2.4" stroke-linejoin="round"/><path d="M6 26l7-2" stroke="#2B3A55" stroke-width="2.4"/>',
 'line': '<circle cx="6" cy="8" r="4" fill="#2B3A55"/><circle cx="26" cy="24" r="4" fill="#2B3A55"/><path d="M6 8C16 8 16 24 26 24" fill="none" stroke="#C8554B" stroke-width="3" stroke-linecap="round"/>',
 'stamp': '<path d="M12 4h8v10h-8z" fill="#5E8C61" stroke="#2B3A55" stroke-width="2.2"/><path d="M5 16h22v6H5z" fill="#5E8C61" stroke="#2B3A55" stroke-width="2.2"/><path d="M4 27h24" stroke="#C8554B" stroke-width="3" stroke-linecap="round"/>',
 'draw': '<path d="M4 24c4-8 8 4 12-4s8 2 12-6" fill="none" stroke="#4A6FA5" stroke-width="3" stroke-linecap="round"/><path d="M20 4l6 6-3 3-6-6z" fill="#C8554B" stroke="#2B3A55" stroke-width="2"/>',
 'aac': '<rect x="3" y="5" width="12" height="10" rx="2" fill="#F6F3EC" stroke="#2B3A55" stroke-width="2.2"/><rect x="17" y="5" width="12" height="10" rx="2" fill="#F6F3EC" stroke="#2B3A55" stroke-width="2.2"/><rect x="3" y="18" width="12" height="10" rx="2" fill="#D9A43A" stroke="#2B3A55" stroke-width="2.2"/><rect x="17" y="18" width="12" height="10" rx="2" fill="#F6F3EC" stroke="#2B3A55" stroke-width="2.2"/>',
 'number': '<circle cx="16" cy="16" r="12" fill="#F6F3EC" stroke="#2B3A55" stroke-width="2.4"/><path d="M14 11l3-2v14" fill="none" stroke="#2B3A55" stroke-width="2.6" stroke-linecap="round"/>',
 'check': '<rect x="4" y="4" width="24" height="24" rx="4" fill="#F6F3EC" stroke="#2B3A55" stroke-width="2.4"/><path d="M9 16l5 5 9-10" fill="none" stroke="#5E8C61" stroke-width="3.4" stroke-linecap="round"/>',
}
MNAME = {'circle': '동그라미', 'cut': '오려 붙이기', 'point': '손으로 가리키기', 'say': '말하기', 'write': '쓰기',
         'line': '선 잇기', 'stamp': '도장 찍기', 'draw': '그리기', 'aac': 'AAC 카드', 'number': '번호 쓰기', 'check': '표시하기'}

def ic(k, s=26): return f'<svg viewBox="0 0 32 32" width="{s}" height="{s}">{ICON[k]}</svg>'
def methods(*ks): return '<div class="mth"><span class="mt">이렇게 풀어요</span>' + ''.join(f'<span class="mc">{ic(k,22)}{MNAME[k]}</span>' for k in ks) + '</div>'
def img(n, h, cls=''): return f'<img class="{cls}" src="art/{n}.webp" style="height:{h}px" alt="">'

BAD = ('010-0000-0000', ['[○○택배] 안녕하세요.', '주소가 틀렸어요.', '<b>지금 바로</b> 누르세요!', '<u>http://example.com</u>'])
OK = ('아빠', ['비가 온대.', '우산 챙겨 가.'])

def phone(msg, w=300, fs=22, cue=(), num=True, tag=''):
    who, lines = msg
    whocls = 'who cue' if 'num' in cue else 'who'
    b = ''.join(f'<p class="{"cue" if i in cue else ""}">{l}</p>' for i, l in enumerate(lines))
    return (f'<div class="ph" style="width:{w}px;font-size:{fs}px">{tag}<div class="st"><span>9:41</span><i></i></div>'
            f'<div class="{whocls}"><b></b>{who}</div><div class="ms">{b}</div></div>')

def call(name, num, lines, fs=19, marks=False, w=None):
    st = f'style="width:{w}px"' if w else ''
    rows = ''.join(f'<li>{"<span class=box></span>" if marks else ""}<span class="tx">{l}</span></li>' for l in lines)
    return (f'<div class="call" {st}><div class="ch"><svg viewBox="0 0 64 64" width="34" height="34"><circle cx="32" cy="32" r="28" fill="#5E8C61"/><path d="M22 18c-3 0-5 3-4 6 3 10 10 18 22 22 3 1 6-1 6-4v-5l-8-3-3 4c-5-2-9-6-11-11l4-3-3-8z" fill="#fff"/></svg>'
            f'<div><b>{name}</b><small>{num}</small></div></div><ul style="font-size:{fs}px">{rows}</ul></div>')

def opt(im, word, h=150, w=200, fs=26, hint=False):
    return (f'<div class="op" style="width:{w}px"><span class="ring"></span>{img(im,h)}<div class="ow" style="font-size:{fs}px">{word}</div></div>')

def paste(label='여기에 붙여요', w=200, h=200, ghost=None):
    g = f'<img src="art/{ghost}.webp" class="ghost">' if ghost else ''
    return f'<div class="paste" style="width:{w}px;height:{h}px">{g}<span>{ic("cut",22)} {label}</span></div>'

def q(n, title, body, m, fs=26):
    return f'<section class="q"><div class="qh"><span class="qn">{n}</span><h3 style="font-size:{fs}px">{title}</h3></div>{body}{m}</section>'

LV = {
 'sp-da': ('특수 다', '기초', '#3F6B43'), 'sp-na': ('특수 나', '중간', '#4A6FA5'), 'sp-ga': ('특수 가', '도전', '#8A6216'),
 'g12': ('1~2학년군', '', '#7A5C9E'), 'g34': ('3~4학년군', '', '#3F7F86'), 'g56': ('5~6학년군', '', '#9A4F43'),
}

def page(lv, pn, total, goal, body, foot=True, sp=False, gfs=22):
    name, sub, col = LV[lv]
    badge = f'{name}<small>{sub}</small>' if sub else name
    chk = ('<div class="tchk"><b>선생님 확인</b>' + ''.join(f'<span><i></i>{t}</span>' for t in ['혼자 했어요', '말로 도움', '몸짓 도움', '함께 했어요']) + '</div>') if sp else ''
    ft = ('<footer><span>' + img('symbol_stop', 34) + '이상하면 멈춰요</span><span>' + img('symbol_secret_box', 34) + '내 정보는 비밀</span><span>' + img('symbol_show_adult', 34) + '어른에게 말해요</span></footer>') if foot else ''
    return (f'<div class="page" data-lv="{lv}" style="--lv:{col}"><header><div class="brand"><span class="cf">CASE FILE</span><span class="no">사건 No.03</span><span class="tt">수상한 엄마의 전화</span></div>'
            f'<div class="lvb">{badge}</div></header><div class="goal" style="font-size:{gfs}px">{img("magnifier",34)}<span>{goal}</span><span class="nm">탐정 이름<i></i></span><span class="pg">{pn}{"/"+str(total) if total else ""}</span></div>'
            f'<main>{body}</main>{chk}{ft}</div>')

def cutpage(lv, title, cards, cw=170, ch=200, fs=24):
    cells = ''.join(f'<div class="cut" style="width:{cw}px;height:{ch}px">{img(c[0], ch-70)}<b style="font-size:{fs}px">{c[1]}</b></div>' for c in cards)
    return page(lv, '붙임 카드', '', f'{title} 점선을 따라 오려요. 문제에 맞는 곳에 붙여요.', f'<div class="cutgrid">{cells}</div><p class="cutnote">{ic("cut",26)} 맞는 칸이나 맞는 그림 위에 붙여요. 오리기가 어려우면 선생님이 미리 오려 주거나, 카드를 손으로 가리켜도 돼요.</p>')

AAC = '<div class="aacrow"><b>말로 하기 어려우면 손으로 가리켜요</b>' + ''.join(f'<span>{img(n,54)}<i>{t}</i></span>' for n, t in [('aac_yes', '네'), ('aac_no', '아니에요'), ('aac_again', '다시'), ('aac_help', '도와주세요')]) + '</div>'


# ───────── 사건 No.03 전용 그림 조각 ─────────
NEW = '010-0000-1234'

def call3(name, num, lines, w=300, fs=19, cue=(), saved=False):
    tag = '<span class="sv">저장됨</span>' if saved else '<span class="nw">처음 보는 번호</span>'
    rows = ''.join(f'<li class="{"cue" if i in cue else ""}">{l}</li>' for i, l in enumerate(lines))
    return (f'<div class="call c3" style="width:{w}px"><div class="ch"><svg viewBox="0 0 64 64" width="34" height="34"><circle cx="32" cy="32" r="28" fill="#5E8C61"/><path d="M22 18c-3 0-5 3-4 6 3 10 10 18 22 22 3 1 6-1 6-4v-5l-8-3-3 4c-5-2-9-6-11-11l4-3-3-8z" fill="#fff"/></svg>'
            f'<div><b>{name}</b><small>{num}</small></div>{tag}</div><ul style="font-size:{fs}px">{rows}</ul></div>')

def vcall(lines, w=300, fs=18, cue=(), ih=150):
    rows = ''.join(f'<li class="{"cue" if i in cue else ""}">{l}</li>' for i, l in enumerate(lines))
    return (f'<div class="vc" style="width:{w}px"><div class="vh"><svg viewBox="0 0 32 32" width="22" height="22"><rect x="3" y="9" width="18" height="14" rx="3" fill="#F6F3EC"/><path d="M21 14l8-4v12l-8-4z" fill="#F6F3EC"/></svg>영상통화 · {NEW}<span class="nw">처음 보는 번호</span></div>'
            f'<div class="vb">{img("aunt_video", ih)}</div><ul style="font-size:{fs}px">{rows}</ul></div>')

def msg3(lines, w=300, fs=19, cue=()):
    return phone((f'엄마? <small class="nn">{NEW}</small>', lines), w=w, fs=fs, cue=cue)

# 연락 카드(작게): 아이콘, 누구, 번호, 한 줄
CT = {
 'msg': ('ic3_game', '메시지 · 엄마?', NEW, '새 번호야. 게임 아이디랑 비밀번호 보내.'),
 'gma': ('grandma_call', '전화 · 할머니', '저장됨', '밥은 먹었니? 주말에 놀러 오렴.'),
 'aunt': ('aunt_video', '영상통화 · 이모?', NEW, '엄마 카드 사진 좀 보내 줄래?'),
 'note': ('ic3_notice', '알림장 · 학교', '저장됨', '내일은 체육복을 입고 와요.'),
}
def ct(k, w=330, slot=True, ring=False):
    im, who, num, line = CT[k]
    s = paste('', 96, 96) if slot else ''
    r = '<span class="ring2"></span>' if ring else ''
    return (f'<div class="ctc" style="width:{w}px">{r}{img(im,64)}<div class="ci"><b>{who}</b><small>{num}</small><p>{line}</p></div>{s}</div>')

KEYS = {'adult': ('ic3_key_adult', '어른에게 물어봐요'), 'code': ('ic3_key_code', '가족 암호를 물어요'), 'back': ('ic3_key_callback', '저장된 번호로 다시 걸어요'),
        'ear': ('ic3_trap_ear', '목소리를 잘 들어 봐요'), 'obey': ('ic3_trap_obey', '시키는 대로 해요')}

P = []
# ───────── 특수 다 ─────────
P.append(page('sp-da', 1, 2, '달라고 하는 전화가 오면 멈추고, 어른에게 물어봐요.',
  q(1, '엄마 목소리 전화가 번호를 달래요. 어떻게 해요?',
    f'<div class="row">{call3("엄마?", NEW, ["준호야, 엄마야.", "문자로 온 번호 불러 줘. 급해!"], w=284, fs=21, cue=(1,))}<div class="col"><div class="row g24">{opt("symbol_stop","멈춰요",112,180)}{opt("ic3_otp","번호 불러 줘요",112,180,22)}</div>{paste("답을 붙여요", 384, 84, "symbol_stop")}</div></div>',
    methods('circle', 'cut', 'point', 'say')) +
  q(2, '혼자 정하기 어려워요. 어떻게 해요?',
    f'<div class="row c g24">{opt("ic3_key_adult","어른에게 물어봐요",120,200,22)}{opt("ic3_trap_obey","시키는 대로 해요",120,200,22)}{paste("답을 붙여요", 200, 196, "ic3_key_adult")}</div>',
    methods('circle', 'cut', 'point', 'aac')) + AAC, sp=True, gfs=24))
P.append(page('sp-da', 2, 2, '얼굴이 보여도 달라고 하면 확인하고, 괜찮은 연락은 괜찮아요.',
  q(3, '이모 얼굴 영상통화예요. 카드 사진을 달래요. 어떻게 해요?',
    f'<div class="row">{vcall(["준호야, 이모야.", "엄마 카드 사진 보내 줄래?"], w=270, fs=19, cue=(1,), ih=130)}<div class="row g24">{opt("ic3_key_adult","어른에게 물어봐요",110,180,21)}{opt("stamp_green","괜찮아요",110,180,22)}</div></div>',
    methods('circle', 'cut', 'point', 'aac'), fs=24) +
  q(4, '할머니 전화예요. 아무것도 달라지 않아요. 어떻게 해요?',
    f'<div class="row">{call3("할머니", "저장된 번호", ["준호야, 할머니다.", "밥은 먹었니?"], w=270, fs=20, saved=True)}<div class="row g24">{opt("stamp_green","괜찮아요",110,180,22)}{opt("ic3_key_adult","어른에게 물어봐요",110,180,21)}</div></div>',
    methods('circle', 'cut', 'point', 'stamp'), fs=24) +
  q(5, '약속을 따라 해요', '<div class="row c habit">' + ''.join(f'<div class="hz">{img(i,76)}<b class="trace">{t}</b></div>' for i, t in [('symbol_stop', '멈춰요'), ('ic3_key_adult', '어른에게')]) + '</div>',
    methods('write', 'point', 'say')), sp=True, gfs=22))
P.append(cutpage('sp-da', '특수 다 붙임 카드.', [('symbol_stop', '멈춰요'), ('ic3_key_adult', '어른에게 물어봐요'), ('ic3_key_adult', '어른에게 물어봐요'), ('stamp_green', '괜찮아요')], 200, 240, 21))

# ───────── 특수 나 ─────────
P.append(page('sp-na', 1, 2, '전화가 무엇을 달라는지 알아채고, 확인 열쇠를 골라요.',
  q(1, '엄마 목소리 전화가 무엇을 달래요? ○해요.',
    f'<div class="row c">{call3("엄마?", NEW, ["준호야, 엄마야. 폰이 고장 났어.", "네 폰에 문자로 온 번호 불러 줘."], w=600, fs=20)}</div>'
    f'<div class="row c g24">{opt("ic3_otp","문자로 온 번호",110,190,22)}{opt("ic3_notice","숙제 공책",110,190,22)}{opt("ic3_cake","간식",110,190,22)}</div>',
    methods('circle', 'cut', 'point', 'say')) +
  q(2, '진짜 엄마인지 확인하는 열쇠 2개에 ○해요.',
    f'<div class="row c g24">{opt("ic3_key_adult","어른에게 물어봐요",110,200,21)}{opt("ic3_trap_obey","시키는 대로 해요",110,200,21)}{opt("ic3_key_code","가족 암호를 물어요",110,200,21)}</div>',
    methods('circle', 'cut', 'point', 'aac')), sp=True))
P.append(page('sp-na', 2, 2, '연락마다 확인할지, 괜찮은지 가려내고, 좋은 가족 암호를 골라요.',
  q(3, '달라는 연락에는 확인!, 괜찮은 연락에는 괜찮아요를 붙여요.',
    '<div class="ctg">' + ''.join(ct(k) for k in ['msg', 'gma', 'aunt', 'note']) + '</div>',
    methods('cut', 'stamp', 'point', 'say')) +
  q(4, '가족 암호로 좋은 것에 ○해요.',
    f'<div class="row c g24">{opt("ic3_dog","강아지 이름",100,190,22)}{opt("ic3_cake","내 생일",100,190,22)}{opt("ic3_penguin","노란 펭귄",100,190,22)}</div>'
    '<p class="note3">노란 펭귄은 연습용이에요. 우리 집 진짜 암호는 집에서 가족과 정해요. 쉿!</p>',
    methods('circle', 'cut', 'point', 'say')), sp=True))
P.append(cutpage('sp-na', '특수 나 붙임 카드.', [('ic3_otp', '문자로 온 번호'), ('ic3_key_adult', '어른에게'), ('ic3_key_code', '가족 암호'), ('ic3_penguin', '노란 펭귄'), ('ic2_key', '확인!'), ('ic2_key', '확인!'), ('stamp_green', '괜찮아요'), ('stamp_green', '괜찮아요')], 170, 200, 22))

# ───────── 특수 가 ─────────
P.append(page('sp-ga', 1, 2, '목소리가 엄마 같아도 이상한 말을 찾고, 확인하는 방법을 골라요.',
  q(1, '엄마 목소리 전화에서 이상한 말 3개에 ○해요.',
    f'<div class="row c">{call3("엄마?", NEW, ["준호야, 엄마야.", "엄마 폰이 고장 나서 다른 전화로 거는 거야.", "네 폰에 문자로 온 번호 좀 불러 줘.", "급해!"], w=620, fs=20)}</div>'
    '<div class="row c g24 sig">' + ''.join(f'<span>{img(i,44)}{t}</span>' for i, t in [('ic2_phone', '새 번호 핑계'), ('ic3_otp', '번호를 달래요'), ('ic_clock', '빨리 하래요')]) + '</div>',
    methods('circle', 'line', 'say')) +
  q(2, '진짜 엄마인지 확인하는 방법에 모두 ○해요.',
    '<div class="row c g12">' + ''.join(opt(KEYS[k][0], KEYS[k][1], 80, 128, 17) for k in ['back', 'ear', 'code', 'obey', 'adult']) + '</div>',
    methods('circle', 'cut', 'point', 'aac')), sp=True))
P.append(page('sp-ga', 2, 2, '얼굴이 보여도 확인하고, 순서대로 움직여요.',
  q(3, '이모 얼굴이 보여요. 그래도 이상한 곳 2개에 ○해요.',
    f'<div class="row">{vcall(["준호야, 이모야.", "이모가 폰을 두고 나와서 친구 폰으로 거는 거야.", "이모 얼굴 맞지?", "엄마 카드 사진 좀 찍어서 보내 줄래?"], w=420, fs=17, ih=120)}'
    '<div class="col g12 sig">' + ''.join(f'<span>{img(i,44)}{t}</span>' for i, t in [('ic2_phone', '새 번호 핑계'), ('ic3_card', '카드를 달래요')]) + '</div></div>',
    methods('circle', 'line', 'say')) +
  q(4, '이런 연락이 오면? 순서대로 번호를 써요.',
    '<div class="row c g24">' + ''.join(f'<div class="seq"><span class="sn"></span>{img(i,90)}<b>{t}</b></div>' for i, t in [('ic3_key_callback', '저장된 번호로 다시 걸어요'), ('symbol_stop', '멈추고 주지 않아요'), ('symbol_show_adult', '어른에게 말해요')]) + '</div>',
    methods('number', 'cut', 'point', 'say')) +
  q(5, '맞는 말에 ○해요.',
    '<p class="frame">"목소리가 같아도, 얼굴이 같아도 <span class="pick">확인!</span> <span class="pick">믿어요!</span>"</p>',
    methods('circle', 'say', 'aac')), sp=True))
P.append(cutpage('sp-ga', '특수 가 붙임 카드.', [('ic2_phone', '새 번호 핑계'), ('ic3_otp', '번호를 달래요'), ('ic_clock', '빨리 하래요'), ('ic3_card', '카드를 달래요'), ('ic3_key_callback', '다시 걸어요'), ('ic3_key_code', '가족 암호'), ('ic3_key_adult', '어른에게'), ('symbol_stop', '멈춰요')], 170, 200, 22))

# ───────── 1~2학년군 ─────────
P.append(page('g12', 1, 2, '목소리가 엄마 같아도 달라고 하면 멈추고 확인해요.',
  q(1, '맞으면 ○, 틀리면 × 해요.',
    f'<div class="row g24">{img("machine",150)}<ol class="ox big" style="flex:1">' + ''.join(f'<li><span>{t}</span><i></i></li>' for t in ['목소리가 엄마 같으면 진짜 엄마예요.', '컴퓨터(AI)는 다른 사람 목소리를 흉내 낼 수 있어요.', '얼굴이 보이는 영상통화도 흉내 낼 수 있어요.']) + '</ol></div>',
    methods('circle', 'say'), fs=24) +
  q(2, '준호가 할 말을 골라 ○해요.',
    f'<div class="row">{call3("엄마?", NEW, ["준호야, 엄마야.", "문자로 온 번호 불러 줘. 급해!"], w=290, fs=20)}<div class="col g12 says big">' + ''.join(f'<span class="sb">{t}</span>' for t in ['"네, 번호 불러 줄게요."', '"잠깐만요. 끊고 엄마한테 다시 걸게요."', '"엄마 목소리 맞네요."']) + '</div></div>',
    methods('circle', 'say'), fs=24), gfs=21))
P.append(page('g12', 2, 2, '달라는 연락은 확인하고, 우리 집 약속을 따라 써요.',
  q(3, '확인할 연락에 ○, 괜찮은 연락에 △ 해요.',
    '<div class="ctg">' + ''.join(ct(k, w=330, slot=False, ring=True) for k in ['msg', 'gma', 'aunt', 'note']) + '</div>',
    methods('circle', 'say'), fs=24) +
  q(4, '약속을 따라 써요.',
    '<div class="row c g24 habit sm">' + ''.join(f'<div>{img(i,76)}<b class="trace">{t}</b></div>' for i, t in [('symbol_stop', '멈춰요'), ('ic3_key_callback', '다시 걸어요'), ('ic3_key_adult', '어른에게')]) + '</div>',
    methods('write', 'say'), fs=24) +
  q(5, '이상한 연락이 오면 누구에게 다시 걸까요? 얼굴을 그리거나 이름을 써요.',
    '<div class="row c g24">' + ''.join('<div class="drawbox"><span>' + t + '</span></div>' for t in ['우리 가족', '다른 어른']) + '</div>',
    methods('draw', 'write', 'say'), fs=24), gfs=21))

# ───────── 3~4학년군 ─────────
P.append(page('g34', 1, 2, '흉내 연락이 대는 핑계와 달라는 것을 찾아요.',
  q(1, '탐정 수첩: 연락마다 핑계와 달라는 것을 써요.',
    f'<div class="row g12 c">{call3("엄마?", NEW, ["엄마 폰이 고장 나서 다른 전화로 거는 거야.", "문자로 온 번호 불러 줘."], w=225, fs=14)}{msg3(["엄마 폰 고장 나서 새 번호야.", "게임 아이디랑 비밀번호 보내."], w=215, fs=14)}{vcall(["이모가 폰을 두고 나와서 친구 폰으로 거는 거야.", "엄마 카드 사진 보내 줄래?"], w=225, fs=13, ih=70)}</div>'
    '<table class="tbl"><tr><th>연락</th><th>핑계</th><th>달라는 것</th></tr>'
    '<tr><td>엄마 목소리 전화</td><td><span class="ex">폰이 고장 났어</span></td><td></td></tr><tr><td>엄마 메시지</td><td></td><td></td></tr><tr><td>이모 영상통화</td><td></td><td></td></tr></table>',
    methods('circle', 'write', 'say'), fs=22) +
  q(2, '맞으면 ○, 틀리면 × 해요.',
    '<ol class="ox big">' + ''.join(f'<li><span>{t}</span><i></i></li>' for t in ['목소리가 같으면 진짜 가족이다.', '얼굴이 보이는 영상통화도 가짜일 수 있다.', '진짜 엄마라면 인증번호를 알려 줘도 된다.', '저장된 번호로 다시 걸면 진짜인지 알 수 있다.']) + '</ol>',
    methods('circle', 'say'), fs=22), gfs=20))
P.append(page('g34', 2, 2, '좋은 가족 암호의 조건을 알고, 확인하는 순서를 써요.',
  q(3, '가족 암호로 쓸 수 있으면 ○, 안 되면 ×하고 까닭을 써요.',
    '<table class="tbl tr"><tr><th>암호 후보</th><th>○ ×</th><th>까닭</th></tr>'
    f'<tr><td class="l">{img("ic3_dog",40)} 우리 강아지 이름</td><td></td><td class="l"><span class="ex">SNS에 사진과 이름이 있어요</span></td></tr>'
    f'<tr><td class="l">{img("ic3_cake",40)} 내 생일</td><td></td><td class="l"></td></tr>'
    f'<tr><td class="l">{img("ic3_penguin",40)} 가족끼리 정한 엉뚱한 낱말</td><td></td><td class="l"></td></tr></table>'
    '<p class="note3">좋은 암호: 가족만 알아요 · 인터넷에 올리지 않았어요 · 기억하기 쉬워요. 진짜 암호는 여기에 적지 않아요.</p>',
    methods('check', 'write', 'say'), fs=22) +
  q(4, '빈칸을 채워요.',
    '<p class="fill">번호를 달라는 엄마 목소리 전화가 오면, 먼저 <span class="blank" style="width:110px"></span>고 아무것도 주지 않아요.<br>전화를 끊고, <span class="blank" style="width:110px"></span>된 엄마 번호로 다시 걸어요.<br>휴대폰이 없으면 <span class="blank" style="width:110px"></span>에게 물어봐요.</p>',
    methods('write', 'say'), fs=22), gfs=19))

# ───────── 5~6학년군 ─────────
P.append(page('g56', 1, 2, 'AI 흉내의 원리를 알고, 가짜 연락들의 공통점을 분석해요.',
  q(1, 'AI 흉내 기계의 원리를 생각해 봐요.',
    '<p class="fill">AI는 그 사람의 <span class="blank" style="width:180px"></span>만 있어도 그 사람처럼 말하게 할 수 있어요.<br>그래서 목소리나 얼굴만으로는 <span class="blank" style="width:220px"></span>.</p>',
    methods('write', 'say'), fs=21) +
  q(2, '사건 분석 표: 세 연락을 비교하고 결론을 써요.',
    '<table class="tbl tr"><tr><th>연락</th><th>걸려 온 번호</th><th>핑계</th><th>달라는 것</th></tr>'
    f'<tr><td class="l">엄마 목소리 전화</td><td>{NEW}</td><td>폰이 고장 났어</td><td>문자로 온 번호(인증번호)</td></tr>'
    '<tr><td class="l">엄마 메시지</td><td></td><td></td><td></td></tr><tr><td class="l">이모 영상통화</td><td></td><td></td><td></td></tr></table>'
    '<p class="fill sm">결론: 세 연락에는 모두 <span class="blank" style="width:200px"></span>가 보이고, 모두 <span class="blank" style="width:160px"></span>을 달라고 했어요.</p>',
    methods('write', 'say'), fs=21) +
  q(3, '맞으면 ○, 틀리면 × 해요.',
    '<ol class="ox mid">' + ''.join(f'<li><span>{t}</span><i></i></li>' for t in ['진짜 엄마가 맞으면 인증번호를 전화로 알려 줘도 된다.', '남의 목소리를 허락 없이 흉내 내 장난치면 안 된다.', '가족 암호는 잊지 않게 SNS에 올려 두면 좋다.', '확인이 안 되면 끊고 다른 가족이나 어른에게 연락한다.']) + '</ol>',
    methods('circle', 'say'), fs=21), gfs=18))
P.append(page('g56', 2, 2, '반장 탐정이 되어 친구를 돕고, 우리 집 확인 약속을 세워요.',
  q(4, '친구가 "엄마 목소리였는데… 번호를 불러 줬어."라고 털어놓았어요. 반장 탐정이 되어 해 줄 말을 써요.',
    f'<div class="row g24">{img("chief_explain",190)}<div class="col g12 bubble"><p>괜찮아, <span class="blank" style="width:300px"></span></p><p>지금 바로 <span class="blank" style="width:280px"></span></p></div></div>',
    methods('write', 'draw', 'say'), fs=20) +
  q(5, '우리 집 확인 약속',
    '<table class="tbl plan"><tr><th>달라고 하면</th><td>나는 <span class="ex">멈추고 아무것도 주지 않고,</span></td></tr><tr><th>진짜인지 모르면</th><td>나는 </td></tr><tr><th>휴대폰이 없으면</th><td>나는 </td></tr><tr><th>가족 암호는</th><td>집에서 가족과 정하고, 어디에도 적지 않아요.</td></tr></table>'
    '<p class="fill sm">가족과 함께 읽고 서명해요. &nbsp; 나 <span class="blank" style="width:120px"></span> &nbsp; 가족 <span class="blank" style="width:120px"></span></p>',
    methods('write', 'say'), fs=21), gfs=18))

# ───────── 집에 가져가는 카드 ─────────
def homecard():
    steps = ''.join(f'<div class="hs"><span class="hn">{n}</span>{img(i,64)}<b>{t}</b></div>' for n, i, t in [(1, 'symbol_stop', '달라고 하면 멈추고, 주지 않아요'), (2, 'ic3_key_callback', '끊고, 저장된 번호로 다시 걸어요'), (3, 'ic3_key_code', '가족 암호를 물어봐요')])
    return ('<div class="hcard"><div class="hct">' + img('ic2_key', 40) + '<b>우리 집 확인 약속</b><small>케이스 파일 사건 No.03</small></div>'
            f'<div class="hsteps">{steps}</div>'
            f'<div class="hshh">{img("end_table_shh",96)}<p><b>우리 집 암호는 쉿!</b><br>가족끼리 엉뚱한 낱말로 정하고, 어디에도 적지 않아요.</p></div>'
            '<div class="hpar"><b>보호자께</b><ol><li>요즘 AI는 짧은 목소리나 영상만으로 가족의 목소리·얼굴을 흉내 낼 수 있어요.</li>'
            '<li>아이와 가족 암호를 정해 주세요. 인터넷에 올리지 않은 엉뚱한 낱말이 좋고, 종이에 적지 않아요.</li>'
            '<li>가족도 전화·메시지로 인증번호·비밀번호·카드 사진을 달라고 하지 않는다고 아이와 약속해 주세요.</li></ol>'
            '<p class="hsg">함께 약속했어요. &nbsp; 나 <span class="blank" style="width:120px"></span> &nbsp; 가족 <span class="blank" style="width:120px"></span></p></div></div>')
HOME = ('<div class="page home" data-lv="home" style="--lv:#2B3A55"><header><div class="brand"><span class="cf">CASE FILE</span><span class="no">사건 No.03</span><span class="tt">집에 가져가는 카드</span></div><div class="lvb">집 카드</div></header>'
        f'<main class="hmain">{homecard()}<div class="hcut">{ic("cut",22)} 점선을 따라 오려요</div>{homecard()}</main></div>')

# ───────── 선생님용 ─────────
ANS = [
 ('특수 다', '1 멈춰요 · 2 어른에게 물어봐요 · 3 어른에게 물어봐요(얼굴이 보여도 카드를 달래요) · 4 괜찮아요 · 5 따라 쓰기/말하기. 붙이는 칸에 정답 그림이 흐리게 보여요(오류 없는 학습).'),
 ('특수 나', '1 문자로 온 번호 · 2 어른에게 물어봐요, 가족 암호를 물어요(시키는 대로 해요는 함정) · 3 확인!: 엄마 메시지·이모 영상통화 / 괜찮아요: 할머니 전화·학교 알림장 · 4 노란 펭귄(연습용이라 집 암호로는 쓰지 않아요).'),
 ('특수 가', '1 "엄마 폰이 고장 나서 다른 전화로…"(새 번호 핑계), "문자로 온 번호 좀 불러 줘"(번호를 달래요), "급해!"(빨리 하래요) · 2 다시 걸어요, 가족 암호, 어른에게(목소리를 잘 들어 봐요·시키는 대로 해요는 함정) · 3 친구 폰 핑계, 카드 사진 달래요(얼굴은 진짜와 똑같아요) · 4 왼쪽 카드부터 2·1·3 · 5 확인!'),
 ('1~2학년군', '1 × ○ ○ · 2 "잠깐만요. 끊고 엄마한테 다시 걸게요." · 3 ○ 엄마 메시지·이모 영상통화, △ 할머니 전화·학교 알림장 · 4 따라 쓰기 · 5 믿을 수 있는 어른이면 모두 정답.'),
 ('3~4학년군', '1 전화=폰이 고장 났어/문자로 온 번호(인증번호), 메시지=새 번호야/게임 아이디·비밀번호, 영상통화=폰을 두고 나왔어(친구 폰)/엄마 카드 사진 · 2 × ○ × ○ · 3 강아지 이름 ×(SNS에서 남도 봄), 생일 ×(남도 알 수 있음), 엉뚱한 낱말 ○ · 4 멈추, 저장, 어른(옆 어른).'),
 ('5~6학년군', f'1 예: 짧은 목소리 녹음(영상), 진짜인지 알 수 없어요 · 2 번호는 모두 {NEW}, 메시지=새 번호/게임 계정, 영상통화=친구 폰/카드 사진 → 같은 번호, 무언가(인증번호·계정·카드) · 3 × ○ × ○ · 4 "네 잘못이 아니야", "지금 바로 어른에게 말하자(비밀번호 바꾸기)" 같은 말 · 5 자유롭게 쓰기.'),
]
TP = ('<div class="page teacher" data-lv="t" style="--lv:#2B3A55"><header><div class="brand"><span class="cf">CASE FILE</span><span class="no">사건 No.03</span><span class="tt">선생님용 안내와 정답</span></div><div class="lvb">선생님</div></header><main class="tmain">'
  '<h4>쓰는 법</h4><ul><li>사건 No.03 게임(한 차시)을 마친 뒤 10~15분 정도 풀어요. 학생 수준에 맞는 단계를 2쪽씩 인쇄해요. 특수 단계는 붙임 카드 1쪽이 더 있어요.</li>'
  '<li><b>여러 방식으로 풀어요.</b> 문제 아래 "이렇게 풀어요"에 있는 방식이면 모두 정답으로 인정해요.</li>'
  '<li><b>집 카드</b>는 모든 단계에 1쪽씩 붙어 있어요(한 장에 2명). 가족 암호는 교실에서 말하거나 적지 않아요. 카드에도 암호 적는 칸이 없어요. 수업에서 쓴 "노란 펭귄"은 반 모두가 들었으니 집 암호로 쓰지 않게 해 주세요.</li>'
  '<li>규칙은 두 겹이에요. ① 인증번호·비밀번호·카드는 진짜 엄마에게도 전화·메시지로 주지 않아요. ② 확인 열쇠는 "줘도 되는지"가 아니라 "진짜를 찾는" 방법이에요.</li>'
  '<li>5~6학년군 4번처럼 이미 알려 줬다는 학생이 있을 수 있어요. "네 잘못이 아니야, 지금 말하면 어른이 함께 막을 수 있어"를 꼭 함께 말해 주세요.</li>'
  f'<li>전화번호({NEW})와 이름은 모두 지어낸 것이에요.</li></ul>'
  '<h4>단계 고르기</h4><table class="tbl"><tr><th>단계</th><th>누구에게</th><th>다른 점</th></tr>'
  '<tr><td>특수 다</td><td>그림으로 고르기가 편한 학생</td><td>보기 2개, 흐린 정답 그림, 멈춰요·어른에게 두 습관</td></tr>'
  '<tr><td>특수 나</td><td>그림과 짧은 낱말을 읽는 학생</td><td>달라는 것 알아채기, 확인 열쇠 2개, 연락 가려내기, 가족 암호 고르기</td></tr>'
  '<tr><td>특수 가</td><td>짧은 문장을 읽는 학생</td><td>이상한 말 찾기, 함정 열쇠, 영상통화 속 단서, 확인 순서</td></tr>'
  '<tr><td>1~2학년군</td><td>일반 저학년</td><td>○× 알기, 할 말 고르기, 연락 ○△, 따라 쓰기, 그리기</td></tr>'
  '<tr><td>3~4학년군</td><td>일반 중학년</td><td>핑계·요구 표, ○×, 가족 암호 조건, 빈칸 채우기</td></tr>'
  '<tr><td>5~6학년군</td><td>일반 고학년</td><td>AI 흉내 원리, 사건 분석 표, ○×, 친구 돕기, 확인 약속</td></tr></table>'
  '<h4>정답</h4><dl>' + ''.join(f'<dt>{a}</dt><dd>{b}</dd>' for a, b in ANS) + '</dl>'
  '</main></div>')

CSS = open('ws.css').read()
TABS = [('all', '전체'), ('sp-da', '특수 다'), ('sp-na', '특수 나'), ('sp-ga', '특수 가'), ('g12', '1~2학년군'), ('g34', '3~4학년군'), ('g56', '5~6학년군'), ('home', '집 카드'), ('t', '선생님용')]
nav = '<nav id="nav"><b>케이스 파일 사건 No.03 학습지</b><div>' + ''.join(f'<button data-k="{k}"{" class=on" if k=="all" else ""}>{t}</button>' for k, t in TABS) + '</div><a id="dl" href="pdf/casefile03-worksheet-all.pdf" download>PDF 내려받기</a><button id="pr">인쇄하기</button></nav>'

JS = """const B=document.body;document.querySelectorAll('#nav [data-k]').forEach(b=>b.onclick=()=>{document.querySelectorAll('#nav [data-k]').forEach(x=>x.classList.toggle('on',x===b));B.dataset.show=b.dataset.k;document.getElementById('dl').href='pdf/casefile03-worksheet-'+b.dataset.k+'.pdf';scrollTo(0,0)});
const q=new URLSearchParams(location.search).get('lv');if(q){const b=document.querySelector(`#nav [data-k="${q}"]`);b&&b.click()}
document.getElementById('pr').onclick=()=>print();

const NM={all:'전체','sp-da':'특수다','sp-na':'특수나','sp-ga':'특수가',g12:'1-2학년군',g34:'3-4학년군',g56:'5-6학년군',home:'집카드',t:'선생님용'};
const dl=document.getElementById('dl');
if(window.claude&&window.claude.use){window.claude.use('downloads').then(d=>{if(!d)return;dl.onclick=async e=>{e.preventDefault();const k=B.dataset.show;dl.textContent='준비 중…';try{const r=await fetch(dl.getAttribute('href'));const bl=await r.blob();await d.save({filename:'케이스파일_사건03_학습지_'+NM[k]+'.pdf',data:bl});dl.textContent='PDF 내려받기'}catch(err){dl.textContent=(err&&err.code==='declined')?'PDF 내려받기':'내려받기 실패, 인쇄하기를 써요';setTimeout(()=>dl.textContent='PDF 내려받기',4000)}}})}
function fit(){const w=Math.min(1,(innerWidth-16)/794);document.documentElement.style.setProperty('--z',w)}addEventListener('resize',fit);fit();"""
doc = f'<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>케이스 파일 사건 No.03 학습지</title><style>{CSS}</style></head><body data-show="all">{nav}<div id="pages">{"".join(P)}{HOME}{TP}</div><script>{JS}</script></body></html>'
open('index.html', 'w').write(doc)
print(len(P) + 1, 'pages')
