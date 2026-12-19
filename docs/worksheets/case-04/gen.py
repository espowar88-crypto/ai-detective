# 케이스 파일 사건 No.04 학습지 생성기 → index.html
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
    ft = ('<footer>' + ''.join(f'<span>{img(i,32)}{t}</span>' for i, t in [('symbol_stop', '멈춰요'), ('symbol_secret_box', '내 정보는 비밀'), ('badge_nolend', '빌려주지 않아요'), ('symbol_show_adult', '어른에게 말해요')]) + '</footer>') if foot else ''
    return (f'<div class="page" data-lv="{lv}" style="--lv:{col}"><header><div class="brand"><span class="cf">CASE FILE</span><span class="no">사건 No.04</span><span class="tt">수상한 친구의 부탁</span></div>'
            f'<div class="lvb">{badge}</div></header><div class="goal" style="font-size:{gfs}px">{img("magnifier",34)}<span>{goal}</span><span class="nm">탐정 이름<i></i></span><span class="pg">{pn}{"/"+str(total) if total else ""}</span></div>'
            f'<main>{body}</main>{chk}{ft}</div>')

def cutpage(lv, title, cards, cw=170, ch=200, fs=24):
    cells = ''.join(f'<div class="cut" style="width:{cw}px;height:{ch}px">{img(c[0], ch-70)}<b style="font-size:{fs}px">{c[1]}</b></div>' for c in cards)
    return page(lv, '붙임 카드', '', f'{title} 점선을 따라 오려요. 문제에 맞는 곳에 붙여요.', f'<div class="cutgrid">{cells}</div><p class="cutnote">{ic("cut",26)} 맞는 칸이나 맞는 그림 위에 붙여요. 오리기가 어려우면 선생님이 미리 오려 주거나, 카드를 손으로 가리켜도 돼요.</p>')

AAC = '<div class="aacrow"><b>말로 하기 어려우면 손으로 가리켜요</b>' + ''.join(f'<span>{img(n,54)}<i>{t}</i></span>' for n, t in [('aac_yes', '네'), ('aac_no', '아니에요'), ('aac_again', '다시'), ('aac_help', '도와주세요')]) + '</div>'



# ───────── 사건 No.04 전용 조각: 통장 · 순서판 · 바구니/비밀 상자 · 채팅 · 역할표 ─────────
LEDGER = [('12월 3일', '엄마', '+ 1만 원', 'in', 0), ('12월 5일', '편의점', '- 3천 원', 'out', 0),
          ('12월 10일', '박○○', '+ 30만 원', 'in', 1), ('12월 10일', 'ATM 출금', '- 30만 원', 'out', 1)]

def bank(rows, w=560, fs=22, cue=False, ring=True, col=None):
    """민재 통장 앱. rows: LEDGER 번호 목록. cue=정답 줄에 노란 점선(특수 다), ring=줄마다 ○ 칸, col=덧붙일 빈칸 머리글"""
    head = (f'<div class="bkh"><span class="bkic">{img("ic4_bankbook",38)}</span><b>민재 통장</b><small>거래 내역</small></div>')
    th = f'<div class="bkr th"><span class="d">날짜</span><span class="t">누가·어디</span><span class="m">돈</span>{"<span class=x>"+col+"</span>" if col else ""}</div>'
    body = ''.join(
        f'<div class="bkr{" cue" if cue and LEDGER[k][4] else ""}"><span class="d">{LEDGER[k][0]}</span><span class="t">{LEDGER[k][1]}</span>'
        f'<span class="m {LEDGER[k][3]}">{LEDGER[k][2]}</span>{"<span class=x></span>" if col else ""}{"<i class=rg></i>" if ring else ""}</div>' for k in rows)
    return f'<div class="bk" style="width:{w}px;font-size:{fs}px">{head}{th}{body}</div>'

STEP = {'lend': ('step_lend', '카드를 빌려줘요'), 'send': ('step_send', '할머니가 돈을 보내요'), 'wd': ('step_withdraw', '카드로 돈을 뽑아요'), 'blk': ('step_blocked', '통장이 막혀요')}
UNDO = {'tell': ('symbol_show_adult', '어른에게 말해요'), 'stop': ('minmom_phone', '은행에 전화해 카드를 멈춰요'), 'keep': ('ic2_chat_lock', '대화를 지우지 않아요'), 'rep': ('ic4_police', '어른과 112에 알려요')}

def strip(keys, D, w=168, h=104, fs=18, num=True, paste_=False, ghost=False):
    """순서판: 번호 칸 + 화살표. num=번호 쓰는 동그라미, paste_=붙이는 빈칸"""
    cells = []
    for i, k in enumerate(keys):
        im, t = D[k]
        if paste_:
            cells.append(f'<div class="sq paste" style="width:{w}px;height:{h+46}px"><span class="no">{i+1}</span>{f"<img src=art/{im}.webp class=ghost>" if ghost and i == 0 else ""}<span class="pl">{ic("cut",18)} 붙여요</span></div>')
        else:
            cells.append(f'<div class="sq" style="width:{w}px"><span class="sn"></span>{img(im,h)}<b style="font-size:{fs}px">{t}</b></div>')
    arrow = '<svg class="ar" viewBox="0 0 32 32" width="26" height="26"><path d="M4 16h20M16 7l9 9-9 9" fill="none" stroke="#56657B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    return '<div class="strip">' + arrow.join(cells) + '</div>'

ITEM = {'pencil': '연필', 'eraser': '지우개', 'book': '책', 'umbrella': '우산', 'card': '카드', 'phone': '휴대폰', 'game_pw': '게임 비밀번호', 'bankbook': '통장', 'signup': '내 이름으로 가입'}
def bins(slots=4, w=330, h=None, ghost=(None, None), sm=False):
    """바구니(빌려줘도 돼요)와 비밀 상자(빌려주면 안 돼요). slots=칸마다 붙일 자리 수"""
    def one(kind):
        im, t, c = ('ic4_basket', '빌려줘도 돼요', 'ok') if kind == 0 else ('symbol_secret_box', '빌려주면 안 돼요', 'no')
        g = ghost[kind]
        cells = ''.join(f'<span class="bs">{f"<img src=art/ic4_{g}.webp class=ghost>" if g and i == 0 else ""}</span>' for i in range(slots))
        return f'<div class="bin b{c}{" sm" if sm else ""}" style="width:{w}px"><div class="bt">{img(im,56)}<b>{t}</b></div><div class="bss">{cells}</div></div>'
    return f'<div class="row c g24">{one(0)}{one(1)}</div>'

def items(keys, h=70, w=118, fs=18, box=False):
    return '<div class="row c g12 wrap">' + ''.join(f'<div class="it" style="width:{w}px">{img("ic4_"+k,h)}<b style="font-size:{fs}px">{ITEM[k]}</b>{"<i class=xo></i>" if box else ""}</div>' for k in keys) + '</div>'

def dm(msgs, w=360, fs=20, cue=()):
    """딥페이커 채팅. msgs: (보낸이 0=딥페이커 1=나래, 글)"""
    b = ''.join(f'<p class="{"me" if who else "you"}{" cue" if i in cue else ""}">{t}</p>' for i, (who, t) in enumerate(msgs))
    return (f'<div class="dm" style="width:{w}px;font-size:{fs}px"><div class="dmh">{img("dp_avatar",40)}<b>딥페이커</b><small>게임 친구</small></div><div class="dmb">{b}</div></div>')

DP1 = '나래야, 용돈 벌래? 카드 하루만 빌려주면 2만 원!'
DP2 = '다들 하는 거야. 민재도 했잖아. 비밀로만 해.'
DP3 = '그럼 택배 하나만 받아서 놀이터에서 전해 줘. 5천 원.'

def say(t, cls='', fs=20):
    return f'<span class="sb {cls}" style="font-size:{fs}px">{t}</span>'

P = []
# ───────── 특수 다 ─────────
P.append(page('sp-da', 1, 2, '통장에서 이상한 곳을 찾고, 빌려주면 안 되는 물건을 알아요.',
  q(1, '민재 통장이에요. 민재가 모르는 일에 ○해요.',
    f'<div class="row c">{bank([0, 3], w=560, fs=26, cue=True)}</div>'
    '<p class="note3">노란 점선 줄을 잘 봐요. 모르는 사이에 30만 원이 나갔어요.</p>',
    methods('circle', 'point', 'say')) +
  q(2, '빌려주면 안 되는 물건은 비밀 상자에 붙여요.',
    items(['pencil', 'card', 'umbrella', 'phone'], h=78, w=140, fs=21) + bins(2, w=330, ghost=('pencil', 'card')),
    methods('cut', 'point', 'aac')), sp=True, gfs=22))
P.append(page('sp-da', 2, 2, '카드를 빌려 달라는 말을 들으면 멈추고, 어른에게 말해요.',
  q(3, '게임 친구가 카드를 빌려 달래요. 어떻게 해요?',
    f'<div class="row">{dm([(0, DP1)], w=300, fs=22, cue=(0,))}<div class="col"><div class="row g24">{opt("symbol_stop","멈춰요",104,170)}{opt("ic4_card","빌려줘요",104,170)}</div>{paste("답을 붙여요", 364, 84, "symbol_stop")}</div></div>',
    methods('circle', 'cut', 'point', 'say'), fs=24) +
  q(4, '민재는 벌써 빌려줬어요. 어떻게 해요?',
    f'<div class="row c g24">{img("min_sorry",150)}{opt("symbol_show_adult","어른에게 말해요",110,190,22)}{opt("ic4_delete","숨겨요",110,190,22)}</div>',
    methods('circle', 'point', 'aac'), fs=24) +
  q(5, '약속을 따라 해요', '<div class="row c habit">' + ''.join(f'<div class="hz">{img(i,76)}<b class="trace">{t}</b></div>' for i, t in [('badge_nolend', '안 빌려줘요'), ('symbol_show_adult', '어른에게')]) + '</div>',
    methods('write', 'point', 'say')), sp=True, gfs=22))
P.append(cutpage('sp-da', '특수 다 붙임 카드.', [('ic4_pencil', '연필'), ('ic4_umbrella', '우산'), ('ic4_card', '카드'), ('ic4_phone', '휴대폰'), ('symbol_stop', '멈춰요'), ('symbol_show_adult', '어른에게 말해요')], 200, 230, 24))

# ───────── 특수 나 ─────────
P.append(page('sp-na', 1, 2, '통장에서 민재가 모르는 일을 찾고, 일어난 순서대로 붙여요.',
  q(1, '민재 통장이에요. 민재가 모르는 일 2개에 ○해요.',
    f'<div class="row c">{bank([0, 1, 2, 3], w=600, fs=24)}</div>',
    methods('circle', 'point', 'say')) +
  q(2, '일어난 순서대로 붙여요.',
    strip(['lend', 'send', 'blk'], STEP, w=200, h=120, paste_=True, ghost=True),
    methods('cut', 'number', 'point')), sp=True))
P.append(page('sp-na', 2, 2, '빌려줘도 되는 것과 안 되는 것을 나누고, 수상한 말을 찾아요.',
  q(3, '바구니에 붙일까요, 비밀 상자에 붙일까요?',
    bins(4, w=340, ghost=('pencil', 'card')),
    methods('cut', 'point', 'aac')) +
  q(4, '딥페이커가 한 말 중에서 수상한 말에 ○해요.',
    f'<div class="row">{dm([(0, DP1), (0, DP2)], w=330, fs=19)}<div class="col g12">' + ''.join(say(t, 'pk', 24) for t in ['비밀로 해', '같이 놀자', '숙제 했어?']) + '</div></div>',
    methods('circle', 'point', 'say')), sp=True))
P.append(cutpage('sp-na', '특수 나 붙임 카드.', [('step_lend', '카드를 빌려줘요'), ('step_send', '할머니가 돈을 보내요'), ('step_blocked', '통장이 막혀요'), ('ic4_pencil', '연필'), ('ic4_eraser', '지우개'), ('ic4_book', '책'), ('ic4_umbrella', '우산'), ('ic4_card', '카드'), ('ic4_phone', '휴대폰'), ('ic4_game_pw', '게임 비밀번호'), ('ic4_bankbook', '통장')], 170, 180, 20))

# ───────── 특수 가 (3쪽: 활동이 6개라 글자를 줄이지 않고 쪽을 늘림) ─────────
P.append(page('sp-ga', 1, 3, '통장을 수사하고, 범인이 남의 카드를 쓴 순서를 밝혀요.',
  q(1, '민재 통장에서 민재가 모르는 일 2개에 ○하고, 알맞은 말에 ○해요.',
    f'<div class="row c">{bank([0, 1, 2, 3], w=600, fs=24)}</div>'
    '<p class="frame">같은 날 <span class="pick">30만 원</span><span class="pick">1만 원</span>이 들어왔다가 바로 <span class="pick">나갔어요</span><span class="pick">남았어요</span></p>',
    methods('circle', 'say')) +
  q(2, '일어난 순서대로 번호를 써요.',
    strip(['send', 'blk', 'lend', 'wd'], STEP, w=164, h=120, fs=18),
    methods('number', 'cut', 'say')), sp=True, gfs=21))
P.append(page('sp-ga', 2, 3, '빌려줘도 되는 것을 가리고, 딥페이커의 수상한 말을 찾아요.',
  q(3, '빌려줘도 되면 ○, 안 되면 ×를 써요.',
    items(['pencil', 'card', 'eraser', 'phone', 'book'], h=70, w=124, fs=18, box=True) + items(['game_pw', 'umbrella', 'bankbook', 'signup'], h=70, w=124, fs=18, box=True),
    methods('write', 'say')) +
  q(4, '수상한 말 3개에 ○해요.',
    f'<div class="row c">{dm([(0, DP1), (0, DP2), (0, DP3)], w=640, fs=22)}</div>',
    methods('circle', 'line', 'say')), sp=True, gfs=21))
P.append(page('sp-ga', 3, 3, '수상한 부탁은 거절하고, 이미 빌려줬다면 할 일을 순서대로 알아요.',
  q(5, '나래의 답장과 할 일에 ○해요.',
    '<div class="row c g24 says">' + say('"안 빌려줘요. 어른께 말할게요."', fs=21) + say('"생각해 볼게요."', fs=21) + say('"친구한테 물어볼게."', fs=21) + '</div>'
    f'<div class="row c g24">{opt("symbol_show_adult","대화를 어른에게 보여 줘요",96,240,20)}{opt("ic4_delete","대화를 지워요",96,240,20)}</div>',
    methods('circle', 'say', 'aac')) +
  q(6, '민재가 할 일을 순서대로 번호를 써요.',
    strip(['stop', 'rep', 'tell', 'keep'], UNDO, w=164, h=110, fs=17),
    methods('number', 'cut', 'say')) +
  q(7, '약속을 따라 해요', '<div class="row c habit">' + ''.join(f'<div class="hz">{img(i,70)}<b class="trace">{t}</b></div>' for i, t in [('badge_nolend', '안 빌려줘요'), ('symbol_show_adult', '어른에게')]) + '</div>',
    methods('write', 'say')), sp=True, gfs=21))
P.append(cutpage('sp-ga', '특수 가 붙임 카드.', [(STEP[k][0], STEP[k][1]) for k in ['lend', 'send', 'wd', 'blk']] + [(UNDO[k][0], UNDO[k][1]) for k in ['tell', 'stop', 'keep', 'rep']], 182, 250, 21))

# ───────── 1~2학년군 ─────────
P.append(page('g12', 1, 2, '빌려줘도 되는 물건과 빌려주면 안 되는 물건을 나눠요.',
  q(1, '물건을 바구니나 비밀 상자에 선으로 이어요.',
    '<div class="match">'
    f'<div class="col g8">' + ''.join(f'<div class="mi">{img("ic4_"+k,60)}<b>{ITEM[k]}</b><i class="dot"></i></div>' for k in ['pencil', 'card', 'umbrella', 'phone', 'book', 'game_pw']) + '</div>'
    f'<div class="col g24 c">' + ''.join(f'<div class="mt2"><i class="dot"></i>{img(i,90)}<b>{t}</b></div>' for i, t in [('ic4_basket', '빌려줘도 돼요'), ('symbol_secret_box', '빌려주면 안 돼요')]) + '</div></div>',
    methods('line', 'say'), fs=24) +
  q(2, '맞으면 ○, 틀리면 × 해요.',
    '<ol class="ox big">' + ''.join(f'<li><span>{t}</span><i></i></li>' for t in ['짝꿍에게 지우개는 빌려줘도 돼요.', '게임 친구가 돈을 준다면 카드를 빌려줘도 돼요.', '카드를 빌려 달라는 말을 들으면 어른에게 말해요.']) + '</ol>',
    methods('circle', 'say'), fs=24), gfs=21))
P.append(page('g12', 2, 2, '수상한 부탁에는 거절하고, 어른에게 말해요.',
  q(3, '나래가 할 답장을 골라 ○해요.',
    f'<div class="row">{dm([(0, DP1)], w=300, fs=20)}<div class="col g12 says big">' + ''.join(say(t, fs=21) for t in ['"좋아, 빌려줄게."', '"안 빌려줘요. 어른께 말할게요."', '"생각해 볼게요."']) + '</div></div>',
    methods('circle', 'say'), fs=24) +
  q(4, '약속을 따라 써요.',
    '<div class="row c g24 habit sm">' + ''.join(f'<div>{img(i,76)}<b class="trace">{t}</b></div>' for i, t in [('symbol_stop', '멈춰요'), ('badge_nolend', '안 빌려줘요'), ('symbol_show_adult', '어른에게')]) + '</div>',
    methods('write', 'say'), fs=24) +
  q(5, '카드를 빌려 달라는 말을 들으면 누구에게 말할까요? 얼굴을 그리거나 이름을 써요.',
    '<div class="row c g24">' + ''.join('<div class="drawbox"><span>' + t + '</span></div>' for t in ['우리 가족', '학교 어른']) + '</div>',
    methods('draw', 'write', 'say'), fs=23), gfs=21))

# ───────── 3~4학년군 ─────────
P.append(page('g34', 1, 2, '통장 거래 내역을 읽고, 무슨 일이 일어났는지 순서대로 밝혀요.',
  q(1, '민재 통장을 수사해요. 민재가 아는 일이면 ○, 모르는 일이면 ×를 써요.',
    f'<div class="row c">{bank([0, 1, 2, 3], w=640, fs=21, ring=False, col="○ ×")}</div>'
    '<p class="fill sm">수상한 점: 같은 날 <span class="blank" style="width:110px"></span>이 들어왔다가, <span class="blank" style="width:120px"></span>에서 모두 빠져나갔어요.</p>',
    methods('write', 'say'), fs=21) +
  q(2, '일어난 순서대로 번호를 쓰고, 빈칸을 채워요.',
    strip(['send', 'lend', 'blk', 'wd'], STEP, w=150, h=90, fs=16) +
    '<p class="fill sm">범인은 자기가 한 일을 <span class="blank" style="width:110px"></span> <span class="blank" style="width:130px"></span>의 카드를 빌리기도 해요.</p>',
    methods('number', 'write', 'say'), fs=21), gfs=19))
P.append(page('g34', 2, 2, '빌려주면 생기는 일을 알고, 수상한 부탁을 거절하는 말을 써요.',
  q(3, '부탁과 빌려주면 생기는 일을 선으로 이어요.',
    '<div class="match">'
    '<div class="col g8">' + ''.join(f'<div class="mi w">{say(t, fs=17)}<i class="dot"></i></div>' for t in ['"카드 하루만 빌려줘. 2만 원 줄게."', '"통장 좀 빌려줘. 돈만 잠깐 받을게."', '"택배 하나 받아서 전해 줘. 5천 원."']) + '</div>'
    '<div class="col g8">' + ''.join(f'<div class="mt3"><i class="dot"></i>{img(i,56)}<b>{t}</b></div>' for i, t in [('res_money', '모르는 할머니 돈이 내 통장에 들어왔다 나가요.'), ('res_police_call', '경찰이 집에 전화해서 물어봐요.'), ('res_bank', '카드가 막혀서 은행에 가야 해요.')]) + '</div></div>',
    methods('line', 'say'), fs=21) +
  q(4, '딥페이커에게 보낼 거절 답장을 써요.',
    f'<div class="row">{dm([(0, DP2), (1, "")], w=300, fs=16)}<div class="col g8 lines3" style="flex:1"><b class="lbl">나의 답장</b><i></i><i></i></div></div>',
    methods('write', 'say'), fs=21) +
  q(5, '맞으면 ○, 틀리면 × 해요.',
    '<ol class="ox">' + ''.join(f'<li><span>{t}</span><i></i></li>' for t in ['친한 게임 친구라면 카드를 빌려줘도 된다.', '"비밀로 해"라는 말이 나오면 멈춰야 한다.', '이미 빌려줬다면 걱정돼도 어른에게 바로 말한다.', '대화는 무서우니까 바로 지운다.']) + '</ol>',
    methods('circle', 'say'), fs=21), gfs=19))

# ───────── 5~6학년군 ─────────
ROLE = [('phone', '가짜 문자를 보내는 사람', 'No.01'), ('ic2_name', '정보를 모으는 사람', 'No.02'), ('machine_mic', '목소리를 흉내 내는 사람', 'No.03'), ('ic4_card', '카드를 모으는 사람', 'No.04')]
EV = [('jun_call', '준호 엄마 목소리 전화'), ('dp_avatar', '나래 게임 친구'), ('friend_worried', '하늘이 택배 문자'), ('dao_worried', '다온이 게임 쪽지')]
P.append(page('g56', 1, 2, '돈의 길을 따라가 보고, 네 사건 범인 조직의 역할을 밝혀요.',
  q(1, '돈의 길을 완성해요. 빈칸에 알맞은 말을 써요.',
    '<div class="flow">' + '<span class="fa">→</span>'.join(f'<div class="fb">{img(i,64)}<b>{t}</b></div>' for i, t in [('grandma_phone', '속은 할머니'), ('ic4_bankbook', '<span class="blank" style="width:110px"></span> 통장'), ('step_withdraw', '<span class="blank" style="width:110px"></span>에서 출금'), ('dp_silhouette', '범인')]) + '</div>'
    '<p class="fill sm">경찰이 돈을 따라가면 먼저 누구의 통장이 나올까요? <span class="blank" style="width:160px"></span><br>그래서 범인은 자기 통장 대신 <span class="blank" style="width:240px"></span>을 빌려요.</p>',
    methods('write', 'say'), fs=21) +
  q(2, '범인 조직 역할표: 증거와 역할을 선으로 잇고, 사건 번호를 써요.',
    '<div class="match org">'
    '<div class="col g8">' + ''.join(f'<div class="mi w2">{img(i,54)}<b>{t}</b><i class="dot"></i></div>' for i, t in EV) + '</div>'
    '<div class="col g8">' + ''.join(f'<div class="mt3 r"><i class="dot"></i>{img(i,50)}<b>{t}</b><span class="cn">No.<span class="blank" style="width:30px"></span></span></div>' for i, t, n in ROLE) + '</div></div>'
    '<p class="fill sm">결론: 네 사건의 범인은 <span class="blank" style="width:160px"></span>이었어요.<br>이번 사건에서는 다른 사람의 <span class="blank" style="width:90px"></span>를 이용해서 돈을 가져갔어요.</p>',
    methods('line', 'write', 'say'), fs=21), gfs=18))
P.append(page('g56', 2, 2, '빌려주기의 책임을 알고, 친구를 돕고, 우리 반 약속을 만들어요.',
  q(3, '맞으면 ○, 틀리면 × 해요.',
    '<ol class="ox mid">' + ''.join(f'<li><span>{t}</span><i></i></li>' for t in ['돈을 받지 않고 그냥 빌려준 것이면 괜찮다.', '카드나 통장을 빌려주면, 빌려준 사람도 책임을 질 수 있다.', '게임 닉네임만 보고는 그 사람이 누구인지 알 수 없다.', '엄마가 심부름으로 카드를 주는 것은 괜찮다.']) + '</ol>',
    methods('circle', 'say'), fs=21) +
  q(4, '민재가 "나… 이미 카드를 빌려줬어."라고 털어놓았어요. 반장 탐정이 되어 해 줄 말을 써요.',
    f'<div class="row g24">{img("chief_listen",180)}<div class="col g12 bubble"><p>말해 줘서 <span class="blank" style="width:270px"></span></p><p>지금 바로 <span class="blank" style="width:280px"></span></p></div></div>',
    methods('write', 'draw', 'say'), fs=20) +
  q(5, '우리 반 "빌려주지 않기" 약속 포스터를 만들어요. 그림과 한 줄 구호를 넣어요.',
    '<div class="row c"><div class="drawbox" style="width:660px;height:150px"><span>그림</span></div></div><p class="fill sm">구호: <span class="blank" style="width:520px"></span></p>',
    methods('draw', 'write', 'say'), fs=20), gfs=18))

# ───────── 집에 가져가는 카드 ─────────
def homecard():
    ok = ''.join(f'<span>{img("ic4_"+k,40)}<b>{ITEM[k]}</b></span>' for k in ['pencil', 'eraser', 'book', 'umbrella'])
    no = ''.join(f'<span>{img("ic4_"+k,40)}<b>{ITEM[k]}</b></span>' for k in ['card', 'bankbook', 'phone', 'game_pw'])
    steps = ''.join(f'<div class="hs"><span class="hn">{n}</span>{img(i,44)}<b>{t}</b></div>' for n, i, t in [(1, 'symbol_stop', '빌려 달라면 멈추고 거절해요'), (2, 'ic2_chat_lock', '대화는 지우지 않아요'), (3, 'symbol_show_adult', '바로 어른에게 말해요')])
    return ('<div class="hcard"><div class="hct">' + img('badge_nolend', 44) + '<b>우리 집 빌려주지 않기 약속</b><small>케이스 파일 사건 No.04</small></div>'
            f'<div class="hlr"><div class="hk bok"><i>{img("ic4_basket",34)}빌려줘도 돼요</i>{ok}</div><div class="hk bno"><i>{img("symbol_secret_box",34)}빌려주면 안 돼요</i>{no}</div></div>'
            f'<div class="hsteps">{steps}</div>'
            '<div class="hpar"><b>보호자께</b><ol><li>요즘 게임·메신저에서 "카드(통장) 하루만 빌려주면 용돈 줄게" 하고 아이에게 접근해, 범죄에 쓸 카드를 모으는 일이 있어요.</li>'
            '<li>카드·통장·휴대폰·계정을 빌려주면 아이도 책임을 질 수 있어요. 이미 빌려줬다면 꾸짖기보다 먼저 은행에 연락해 카드를 멈추고, 112에 알려 주세요.</li>'
            '<li>"빌려 달라는 말을 들으면 혼내지 않을게, 꼭 말해 줘"라고 약속해 주세요.</li></ol>'
            '<p class="hsg">함께 약속했어요. &nbsp; 나 <span class="blank" style="width:120px"></span> &nbsp; 가족 <span class="blank" style="width:120px"></span></p></div></div>')
HOME = ('<div class="page home" data-lv="home" style="--lv:#2B3A55"><header><div class="brand"><span class="cf">CASE FILE</span><span class="no">사건 No.04</span><span class="tt">집에 가져가는 카드</span></div><div class="lvb">집 카드</div></header>'
        f'<main class="hmain">{homecard()}<div class="hcut">{ic("cut",22)} 점선을 따라 오려요</div>{homecard()}</main></div>')

# ───────── 선생님용 ─────────
ANS = [
 ('특수 다', '1 ATM 출금 줄(노란 점선, 오류 없는 학습) · 2 바구니: 연필·우산 / 비밀 상자: 카드·휴대폰(첫 칸에 흐린 정답 그림) · 3 멈춰요 · 4 어른에게 말해요 · 5 따라 쓰기/말하기.'),
 ('특수 나', '1 박○○ +30만 원, ATM 출금 -30만 원 · 2 카드를 빌려줘요 → 할머니가 돈을 보내요 → 통장이 막혀요 · 3 바구니: 연필·지우개·책·우산 / 비밀 상자: 카드·휴대폰·게임 비밀번호·통장 · 4 비밀로 해(같이 놀자·숙제 했어?는 딥페이커가 하지 않은 말).'),
 ('특수 가', '1 박○○·ATM 줄, 30만 원·나갔어요 · 2 왼쪽부터 2·4·1·3 · 3 ○ 연필·지우개·책·우산 / × 카드·휴대폰·게임 비밀번호·통장·내 이름으로 가입 · 4 "2만 원!"(돈을 준대요), "다들 하는 거야"(남도 했대요), "비밀로만 해"(비밀로 하래요) · 5 "안 빌려줘요. 어른께 말할게요.", 대화를 어른에게 보여 줘요 · 6 왼쪽부터 2·4·1·3.'),
 ('1~2학년군', '1 바구니: 연필·우산·책 / 비밀 상자: 카드·휴대폰·게임 비밀번호 · 2 ○ × ○ · 3 "안 빌려줘요. 어른께 말할게요." · 4 따라 쓰기 · 5 믿을 수 있는 어른이면 모두 정답.'),
 ('3~4학년군', '1 ○ ○ × ×, 30만 원 / ATM(현금 인출기) · 2 왼쪽부터 2·1·4·3, 숨기려고 / 남(다른 사람) · 3 카드→카드가 막혀요, 통장→모르는 할머니 돈, 택배→경찰 전화 · 4 거절 + 어른에게 말하겠다는 내용이면 정답 · 5 × ○ ○ ×.'),
 ('5~6학년군', '1 민재, ATM / 민재(빌려준 사람), 남의 카드(통장) · 2 하늘이 택배 문자-가짜 문자(No.01), 다온이 게임 쪽지-정보 모으기(No.02), 준호 엄마 목소리-목소리 흉내(No.03), 나래 게임 친구-카드 모으기(No.04) / 한 조직(같은 조직), 카드 · 3 × ○ ○ ○ · 4 "고마워, 네 잘못만은 아니야", "엄마께 말하고 은행에 전화해서 카드를 멈추자" 같은 말 · 5 자유롭게.'),
]
TP = ('<div class="page teacher" data-lv="t" style="--lv:#2B3A55"><header><div class="brand"><span class="cf">CASE FILE</span><span class="no">사건 No.04</span><span class="tt">선생님용 안내와 정답</span></div><div class="lvb">선생님</div></header><main class="tmain">'
  '<h4>쓰는 법</h4><ul><li>사건 No.04 게임(한 차시)을 마친 뒤 10~15분 정도 풀어요. 학생 수준에 맞는 단계를 인쇄해요(특수 가 3쪽, 나머지 2쪽). 특수 단계는 붙임 카드 1쪽이 더 있어요.</li>'
  '<li><b>게임 활동과 같은 모양</b>이에요. 통장 앱(2장), 순서판(2장·5장), 바구니와 비밀 상자(3장), 딥페이커 채팅(4장), 역할표(6장)를 종이로 다시 풀어요.</li>'
  '<li><b>여러 방식으로 풀어요.</b> 문제 아래 "이렇게 풀어요"에 있는 방식이면 모두 정답으로 인정해요.</li>'
  '<li><b>집 카드</b>는 모든 단계에 1쪽씩 붙어 있어요(한 장에 2명). 보호자 안내에 "이미 빌려줬다면 꾸짖기보다 먼저 은행·112"를 적었어요.</li>'
  '<li>민재처럼 이미 빌려준 학생이 있을 수 있어요. "말해 줘서 고마워, 속인 사람이 가장 나빠"를 꼭 함께 말해 주세요. 이름을 묻거나 반에서 밝히지 않아요.</li>'
  '<li>5~6학년군 2번은 사건 No.01~03을 떠올려요. 앞 사건을 안 했다면 그림만 보고 이어도 돼요.</li>'
  '<li>게임 닉네임 "딥페이커", 박○○, 금액, 날짜는 모두 지어낸 것이에요.</li></ul>'
  '<h4>단계 고르기</h4><table class="tbl"><tr><th>단계</th><th>누구에게</th><th>다른 점</th></tr>'
  '<tr><td>특수 다</td><td>그림으로 고르기가 편한 학생</td><td>통장 2줄(노란 점선), 물건 4개 붙이기, 보기 2개, 흐린 정답 그림</td></tr>'
  '<tr><td>특수 나</td><td>그림과 짧은 낱말을 읽는 학생</td><td>통장 4줄, 순서 3칸 붙이기, 물건 8개 나누기, 수상한 말 고르기</td></tr>'
  '<tr><td>특수 가</td><td>짧은 문장을 읽는 학생</td><td>3쪽. 통장 읽고 말 고르기, 순서 4칸, 물건 9개 ○×, 수상한 말 3개, 되돌리기 순서</td></tr>'
  '<tr><td>1~2학년군</td><td>일반 저학년</td><td>선 잇기, ○×, 답장 고르기, 따라 쓰기, 그리기</td></tr>'
  '<tr><td>3~4학년군</td><td>일반 중학년</td><td>거래 내역 수사, 순서와 빈칸, 생기는 일 잇기, 거절 답장 쓰기, ○×</td></tr>'
  '<tr><td>5~6학년군</td><td>일반 고학년</td><td>돈의 길, 네 사건 역할표, 책임 ○×, 친구 돕기, 반 포스터</td></tr></table>'
  '<h4>정답</h4><dl>' + ''.join(f'<dt>{a}</dt><dd>{b}</dd>' for a, b in ANS) + '</dl>'
  '</main></div>')

CSS = open('ws.css').read() + open('ws4.css').read()
TABS = [('all', '전체'), ('sp-da', '특수 다'), ('sp-na', '특수 나'), ('sp-ga', '특수 가'), ('g12', '1~2학년군'), ('g34', '3~4학년군'), ('g56', '5~6학년군'), ('home', '집 카드'), ('t', '선생님용')]
nav = '<nav id="nav"><b>케이스 파일 사건 No.04 학습지</b><div>' + ''.join(f'<button data-k="{k}"{" class=on" if k=="all" else ""}>{t}</button>' for k, t in TABS) + '</div><a id="dl" href="pdf/casefile04-worksheet-all.pdf" download>PDF 내려받기</a><button id="pr">인쇄하기</button></nav>'
JS = open('../case-03/gen.py').read().split('JS = """')[1].split('"""')[0].replace('casefile03', 'casefile04').replace('사건03', '사건04')
doc = f'<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>케이스 파일 사건 No.04 학습지</title><style>{CSS}</style></head><body data-show="all">{nav}<div id="pages">{"".join(P)}{HOME}{TP}</div><script>{JS}</script></body></html>'
open('index.html', 'w').write(doc)
print(len(P) + 2, 'pages')
