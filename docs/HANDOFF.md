# 이어받기 안내 (2026-12-19 기준)

다른 계정·새 세션에서 이 프로젝트를 이어받을 때 가장 먼저 읽는 문서다. 규칙은 모두 `AGENTS.md`에 있고, 여기에는 지금까지 한 일과 다음에 할 일, 파일 위치만 적는다.

지금 상태: **사건 No.01~04와 최종 엔딩(수료식)까지 시험판이 모두 완성되어 `main`에 합쳐졌다(12-19).** 다음 일은 교실 시험과 실제 구현(Vite+TS, GPT 담당)이다.

## 1. 지금 상태 한눈에

| 사건 | 기획 | 시험판 | 음성 | 학습지 |
|---|---|---|---|---|
| No.01 수상한 택배 문자 | `docs/cases/case-01.md` | 완성 | 녹음 거의 다 (보충 2개 대기) | `docs/worksheets/case-01/` |
| No.02 공짜 날개의 비밀 | `docs/cases/case-02.md` | 완성 | 232개 반영, 보충 80개 대기 | `docs/worksheets/case-02/` |
| No.03 수상한 엄마의 전화 | `docs/cases/case-03.md` | 완성(`game3.js`) | 220개 완비 | `docs/worksheets/case-03/` |
| No.04 수상한 친구의 부탁 | `docs/cases/case-04.md` | 완성(`game4.js`) | 216개+반장님 말투 61개 | `docs/worksheets/case-04/` |
| 최종 엔딩 수료식 | `docs/cases/ending.md` | 완성(`game5.js`) | 16개 완비 | 없음 |

- 최종 엔딩: 네 사건을 모두 마친 반에서, 마지막 사건의 결과 안내 음성이 끝나고 4~5초 뒤 저절로 시작한다(`autoFin5`). 선생님 메뉴에서도 열 수 있다. 4쪽 11칸 만화이고, 마지막 칸에서 수료증이 날아와 붙는다. 아이폰 사파리는 가벼운 판(`body.lite5`, `?lite=1`로 시험)으로 돈다.
- 컷신 건너뛰기는 꾹 누르기(1.2초, 테두리 빛이 한 바퀴)로 넘어가고, 키보드는 바로 넘어간다(12-19 선생님 요청).
- 수료식만 보는 주소: https://espowar88-crypto.github.io/ai-detective/ending/
- 선생님 아이폰에서는 claude.ai 아티팩트가 열리지 않는다. 휴대폰 미리보기는 gh-pages로 한다.
- 공개 시험판: https://espowar88-crypto.github.io/ai-detective/ (`gh-pages` 브랜치, 녹음 포함판의 기준)
- PR #2~#7은 모두 합쳐졌다. 새 작업은 `main`에서 `claude/<할-일>` 브랜치를 만든다. `main`에 직접 푸시 금지.
- 기획 원본은 선생님 계정의 Claude Doc이었다. 새 계정에서는 열 수 없으므로 이 저장소의 `docs/cases/*.md`가 원본을 대신한다.

## 2. 시험판 구조 (`docs/prototype/`)

실제 구현(Vite+TS, GPT 담당)이 아니라 선생님과 화면을 맞춰 보는 한 파일 시험판이다.

- `python3 build.py` → `index.html`. `game.part.html`의 표시를 채운다: `/*G1CSS*/`←`_g1css.txt`, `/*G1JS*/`←`_g1js.txt`, `/*GAMEJS*/`←`game.js`(`/*VOMAP*/`←`_vo.json`), `/*GAME2JS*/`←`game2.js`, `/*SFXLIST*/`←`sfx/`.
- `game.js` 공통 흐름 + No.01, `game2.js` No.02 전부. `setCase(n)`, `CASE`, `CC`로 사건을 바꾼다. No.03은 `game3.js`를 새로 만들고 build.py에 `/*GAME3JS*/` 표시를 더하는 방식을 권한다.
- 세 번째 화면은 '사건 파일 고르기'(No.01, No.02, No.03·04 준비 중). No.03을 열 때 여기 카드를 바꾼다.
- 음성: `speak()`가 문장을 `voKey()`(한글·숫자·영문·!? 외 제거)로 바꿔 `_vo.json`에서 파일을 찾고, 없으면 브라우저 음성(ko-KR). No.02 키는 `2|` 접두. 탐정 대사는 `hero`(a=설록) / `hero2`(b=보라). No.03은 `3|` 접두를 쓰면 된다.
- 선생님 메뉴(톱니·ESC): 단계 다/나/가, 말 빠르기, 움직임 줄이기, 효과음, **빠르게 모드**(음성이 안 끝나도 다음 장면으로. 속도를 올리는 기능이 아님), 사건별 학습지 버튼(`WS_URLS`).
- 컷신 말풍선은 `--px/--py`(말하는 사람 입 위치)를 꼭 적는다. 외곽선은 `decorBubs()`가 SVG로 그린다.
- 말풍선 규칙(12-21 선생님): 꼬리는 말하는 사람 쪽을 가리키기만 하고 인물 그림에 닿지 않게, 말풍선 몸통도 인물을 되도록 가리지 않게 둔다. 인물과 가까우면 `--tl`(sbox는 넷째 칸 `[x,y,tl]`)로 꼬리를 줄인다. 검사는 `tools/bubover.js`(겹침), `tools/bubfit.js`(꼬리 길이), `tools/cutshots.js`(모든 컷신 찍기).
- 인물 방향(12-21 선생님): 컷신 칸 오른쪽(55% 넘음)에 있는 인물은 왼쪽을, 왼쪽(45% 안 됨)에 있는 인물은 오른쪽을 보게 좌우를 뒤집는다(칸 안쪽을 보게). 그림이 그려진 방향은 `game.js`의 `FACE_DIR`(없으면 탐정·반장님은 오른쪽, 정면 그림은 뒤집지 않음). 새 인물 그림을 넣으면 `FACE_DIR`에 방향을 적는다. 뒤집힌 인물을 가리키는 꼬리의 `--px`도 거울 위치로 맞춘다.
- 글꼴은 쓰는 글자만 잘라 넣었다. 새 대사로 새 글자가 생기면 저장소 맨 위에서 `python3 docs/prototype/subset_fonts.py <원본 TTF 폴더>`를 다시 돌린다(원본: Google Fonts의 Anton, Black Han Sans, Do Hyeon, Nanum Gothic Coding, Nanum Pen Script, Noto Sans KR).
- claude.ai 아티팩트는 파일 512개 한도라 녹음을 다 못 넣는다. 녹음 판은 GitHub Pages가 기준.

### gh-pages 올리기
공개판의 모든 HTML은 `</body>` 바로 앞에 방문자 수 세기 한 줄이 있어야 한다. `docs/`의 원본에는 없으므로 **복사한 뒤 다시 넣는다**:
`<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "2a18a3984c8043f098da6a431ae208f4"}'></script>`

`gh-pages`는 고아 브랜치이고 `index.html`과 `art/ voice/ fonts/ sfx/` 실제 파일, `.nojekyll`만 있다. 시험판을 고칠 때마다 `docs/prototype/index.html`과 바뀐 자산을 그 브랜치에 복사해 커밋·푸시한다(선생님이 Pages 공개를 승인함).

공개 주소는 둘이다: GitHub Pages(위)와 Cloudflare Pages https://ai-detective-6uy.pages.dev (선생님 계정, gh-pages 브랜치를 GitHub 연결로 자동 배포). 둘 다 끄지 않는다.
링크 미리보기 대표 이미지는 gh-pages 루트 `og.jpg`(원본 `game/assets/og/og.jpg`, 1200×630, `make-og.mjs`로 첫 화면을 찍어 만듦). 오픈그래프 태그는 `game.part.html` 머리에 있고 이미지 주소는 Cloudflare 주소로 고정.

### 자동 검사 (`docs/prototype/tools/`)
Playwright 스크립트들이 `/home/user/work/proto/index.html`과 `/tmp/audit.js`를 가정한다. 쓰기 전에:
```
ln -s "$(pwd)/docs/prototype" /home/user/work/proto
cp docs/prototype/tools/audit.js /tmp/audit.js
node docs/prototype/tools/p6d.js 가     # No.01 끝까지 (다/나/가)
node docs/prototype/tools/c2.js 가      # No.02 끝까지
node docs/prototype/tools/c2f.js 다     # No.02 빠르게 모드
node docs/prototype/tools/c2L.js 가     # 브라우저 음성으로 읽힌 문장 기록(녹음 빠진 문장 찾기)
```
`errors []`면 통과. 한글 인자는 백그라운드 실행 때 깨지니 앞에서 실행한다.
- `bub2.js` 말풍선 잘라 보기, `cq.js` 컷신 하나씩, `fm.js` 여는 컷신 시간, `tm.js` 선생님 메뉴 화면, `ws2shot.js`/`ws2pdf.js` 학습지 스크린샷·PDF.
- 음성 처리: `proc.sh`(ffmpeg 앞뒤 무음 자름 + loudnorm -16 LUFS, 44.1kHz 모노 64k), `mkvo.py`(녹음 대응표 → 파일 이름·`_vo.json`, 2~4장 번호+앱 이름 이어 붙임), `stt.py`/`stt2.py`(faster-whisper 받아쓰기 검수, `HF_HUB_DISABLE_XET=1`, PyAV 대신 ffmpeg로 numpy 디코딩).

## 3. 제작 자료 (`docs/production/`)

- `prompts/` 선생님이 GPT로 그림을 만들 때 쓴 프롬프트. 받은 그림은 투명 WebP로 `game/assets/art/`에 넣었다. 새 그림 바탕은 투명이나 초록 `#00FF00`(보라 옷 인물 때문에 마젠타 피함).
- `voice/` 음성 대본과 지침. 녹음은 **인물당 한 파일**로 받아 쉼 기준으로 문장마다 자르는 방식(`takes/`, `takes2/`, `voice-takes-map.csv` 순서 ↔ 파일 이름). 실제로는 선생님이 문장별로 잘라 보내 주기도 한다.
  - 음성 도구: Gemini TTS 목소리(보라·하늘 = Leda, 설록 = Puck). 다온·운영자는 다른 목소리.
  - `takes2/` = 아직 안 받은 보충 80문장(No.02 탐정 det037~071 a/b, c02_chf012~014, c02_nar082~086, No.01 c01_chf020~021). 받으면 1차와 같은 방식으로 넣는다.
  - 소리 바꿈 규칙: 화면 "○○월드"는 소리로 "게임", "No.01"은 "첫 번째 사건".
- `case01-sfx-list.md` 효과음 목록. 저장소가 공개라 효과음은 CC0만(Kenney, Freesound CC0). 지금 파일은 `game/assets/sfx/`(CREDITS 포함).

## 4. 사건 No.03에서 정해진 것 (2026-12-17 밤, 선생님과 합의)

기획 전문은 `docs/cases/case-03.md`. 요점:
- 목표: 목소리·얼굴이 진짜 같아도 확인하고 움직인다. 활동 방식은 '확인 열쇠'(가족 암호 묻기 / 끊고 저장된 번호로 다시 걸기 / 다른 어른에게 묻기) + 함정 카드(목소리 듣고 판단, 시키는 대로 하기).
- 의뢰인 준호(3학년, 임시). 4장 가짜 엄마 요구는 **아이 휴대폰 인증번호**(현관 비밀번호는 뺌). 5장 가짜 엄마 메신저는 게임 아이디·비밀번호 요구.
- 2장은 '목소리 흉내 기계 조종하기': 재료 3초 넣기 → 웃긴 문장 카드 → 목소리 다이얼 → '?' 카드에서 엄마 목소리 반전 → 확인 문제 1개만 채점. 귀로 가려내는 문제는 내지 않는다. 기계는 미리 녹음한 소리를 트는 것(오프라인).
- 단계별 열쇠: 다 = 어른에게 묻기 / 나 = + 가족 암호 / 가 = + 다시 걸기, 함정 카드 2장. 영상통화 흉내(이모)는 가 단계만.
- 진짜 엄마와 가짜 엄마는 **같은 목소리**로 녹음해야 한다(다르면 목소리 차이로 풀림).
- 우리 집 진짜 가족 암호는 교실에서 말하거나 적지 않는다. 학습지 '집에 가져가는 카드'로 가족과 정한다.
- 2026-12-18 선생님 결정: 의뢰인 준호 5학년 / 이모 영상통화는 모든 단계, 일그러짐 없이, 모르는 번호로("폰 두고 나와서 친구 폰이야") / 게임 음성이 AI라는 건 엔딩 뒤 선생님이 직접 / 제목 「수상한 엄마의 전화」 / 인증번호는 확인해서 진짜 엄마여도 주지 않음. 그림 프롬프트 `docs/production/prompts/case03-image-prompts.md`, 음성 대본 `docs/production/voice/case03/`(브랜치 `claude/case03-plan`). 시험판은 선생님이 기획 확정을 말한 뒤 시작.

### No.03 시험판 순서 (권장)
1. 선생님께 남은 결정 4개를 먼저 확인한다.
2. 그림 받을 목록과 프롬프트를 만든다(준호 표정 2×2 + 전화 받는 장면, 엄마 1×3, 할머니, 이모, 목소리 흉내 기계 소품, 열쇠·함정 카드 아이콘, 준호네 거실·식탁 배경). `docs/production/prompts/case02-image-prompts.md` 형식을 따른다.
3. 음성 대본을 인물별 take 파일로 만든다(`takes/` 형식). 엄마는 진짜·가짜 대사를 한 목소리로.
4. 그림·음성이 오기 전에도 시험판을 코드 그림·브라우저 음성으로 먼저 만든다.
5. 다·나·가 자동 검사(오류 0), 말풍선·줄바꿈 검사, gh-pages 갱신.
6. 학습지는 `docs/worksheets/case-02/gen.py`를 복사해 만든다(특수 다·나·가 + 일반 1~2·3~4·5~6학년군 + 선생님용, 16쪽).

## 5. 선생님에 대해 알아 둘 것

- 인천의 특수교사. 대상은 특수교육대상 학생을 포함한 초등 1~6 전체, 반 전체가 전자칠판 한 대를 함께 보며 말로 답한다.
- 무조건 동의하지 말고 근거를 들어 반대 의견도 말하기를 원한다. 모르는 건 모른다고 한다. 답은 한국어 완성된 문장으로.
- 1차시를 답습하지 말고 사건마다 목표에 맞는 새 활동 방식을 원한다(No.01 단서·도장·전화, No.02 정보 조각 판, No.03 확인 열쇠).
- 시간은 오히려 남으니 분량을 줄이지 말 것. 개별 학생 측정은 필요 없다(반 전체 기록).
- 실제 사례를 반영하되 무섭게 겁주지 않고, 무서운 장면 뒤에는 바로 어른이 안심시키는 장면.
- 112·119 같은 공공기관 번호는 실제 번호, 나머지 기관·번호·링크는 지어낸 것.

## 6. AGENTS.md 수정 제안 (선생님 확인 필요, PR 본문에 적을 것)
- 6장 흐름이 사건마다 다르므로 `game/core/` 설명의 장 순서를 "사건마다 6개 장"으로 일반화.
- 장 정리 컷신 문구 규칙 정리.
- 새 효과음(뽁, 딸깍) 자리 추가.
