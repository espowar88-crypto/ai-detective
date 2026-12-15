# 레퍼런스: 상업 페이지 수준 연출

> 선생님이 정리한 레퍼런스(2026-12-16). 게임 이름은 이후 「케이스 파일(진실은 증거 속에 있다!)」로 바뀌었다. 레퍼런스의 화면·그림·캐릭터를 베끼지 않고 연출 원칙만 가져온다.

기획: 「진짜일까, 가짜일까? AI 탐정」 — 초등학생 대상 사기 문자·개인정보·AI 그림 판별 웹 게임. Vite+TypeScript+GSAP, 태블릿/PC, 접근성(AAC, TTS, 큰 터치 영역) 필수.

조사일: 2026-12-16

## 1. 주제·구조가 가장 가까운 레퍼런스

### Google Interland (Be Internet Awesome)
- 7~12세 대상 온라인 안전 게임. 네 개의 땅(Kind Kingdom, Reality River, Mindful Mountain, Tower of Treasure)으로 구성.
- Reality River: 사기·피싱·가짜 URL 판별. Mindful Mountain: 개인정보 공유. Tower of Treasure: 비밀번호·비밀 보호.
- AI 탐정의 미니게임 4종 구조와 거의 1:1로 대응한다. 월드맵에서 미니게임을 고르는 허브 구조, 땅마다 배지/인증서 보상.
- 단점: 시간 제한과 점수가 있어 특수교육 대상에게는 그대로 쓰기 어렵다. AI 탐정은 시간 제한·실패 화면 없음이 차별점.
- 링크: https://gizmodo.com/download/interland-be-internet-awesome
- 분석: https://www.cloudspress.com/be-internet-awesome-is-googles-interland-game-a-good-way-to-teach-kids-online-safety/

### CyberSprinters (영국 NCSC)
- 7~11세 대상 온라인 안전 게임. 공공기관이 만든 교육 게임의 완성도 기준.
- 링크: Interland 기사 내 언급.

### Typing Hero (Spikes Asia 수상)
- 10~12세 대상 디지털 리터러시 웹 게임. 3D 캐릭터 7종, 모션 그래픽, UX/UI 포함 제작비 약 7만 달러 규모.
- 출시 6주 만에 62,000회 플레이. 악플·가짜뉴스 대응 자신감 128% 향상 조사 결과.
- 상업 페이지 수준 교육 게임의 제작 규모와 효과 측정 방식 참고.
- 링크: https://www2.spikes.asia/winners/2021/design/entry.cfm?entryid=1224&award=99&order=1&direction=2

## 2. 어린이 인터랙티브 디자인 레퍼런스

### National Geographic Kids (Oddtoe)
- 홈페이지를 쌍안경 장난감처럼 설계. 잡지 코너를 타이핑·퍼즐·퀴즈 모듈로 재구성.
- 3층 패럴랙스 몰입 장면(전경·중경·배경)으로 깊이감 표현.
- 퀴즈/이야기를 XML·텍스트 파일에서 읽는 리필 가능한 엔진 구조 — AI 탐정의 JSON 문항 구조와 같은 발상.
- 링크: https://www.oddtoe.com/national-geographic-kids-case-study/

### Tate Kids (Wondermind 등)
- Lovie Awards, Webby, SXSW 수상. 어린이 교육 웹사이트의 인터랙티브 영상·게임 완성도 기준.
- 링크: https://www.tate.org.uk/about-us/digital

### Unlocking Learning 2.0
- 난독증 등 학습 차이가 있는 어린이를 위한 모션 그래픽 플랫폼. 런던 디자인 어워즈 등 수상.
- 안내 캐릭터 KIBO, 음성 내레이션·자막, 감각 친화적 페이싱(빠르고 번쩍이는 연출 배제).
- AI 탐정의 감각 배려 규칙(번쩍임 제한, 움직임 줄이기)과 직접 연결되는 레퍼런스.
- 링크: https://121clicks.com/articlesreviews/motion-designer-xinxun-liao-accessible-platform-for-kids/

## 3. 모션·연출 수준 레퍼런스 (상업 페이지)

### GSAP Awwwards 계열
- 패럴랙스, 클립패스 전환, ScrollTrigger 핀 고정, 텍스트 리빌이 상업 페이지 모션의 기본 문법.
- AI 탐정 적용: 사건 카드 등장, 증거 스티커 비행, 도장 찍기, 시간 되감기 다이얼을 GSAP 타임라인 프리셋으로 통일.
- 링크: https://github.com/Fullstack-Empire/GSAP-Awwwards-Website
- 사례 모음: https://github.com/Z4YT0N/awwwards-collection

### Niccolò Miranda Paperfolio
- 일러스트와 종이 질감, WebGL 찢어지는 메뉴. 탐정 사무소·사건 파일 질감 연출 참고.
- 링크: https://www.awwwards.com/niccolo-miranda-paperfolio-wins-sotm-november-2021.html

## 4. AI 탐정에 가져올 패턴

- 허브 월드: 탐정 사무소 벽에 배지가 모이는 구조 (Interland 땅 구조 + 기획서 배지 벽).
- 미니게임마다 동사 하나: 돋보기로 조사, 도장으로 판단, 손바닥으로 멈춤, 건네기로 도움 요청 (NatGeo Kids 모듈=동사 원칙).
- 콘텐츠 엔진 분리: 문항 JSON, 음성 파일 id 매칭 (NatGeo Kids 리필 엔진).
- 감각 친화 페이싱: 등장 0.4초, 정답 0.6초 프리셋, 번쩍임 제한 (Unlocking Learning).
- 효과 측정: 교실 시험 전후 자신감·판별 정확도 조사 (Typing Hero 방식).
- 실패 없는 되감기: Interland의 점수·시간 제한과 반대되는 차별점으로 유지.

## 5. 링크 모음

- Interland 소개: https://gizmodo.com/download/interland-be-internet-awesome
- Interland 분석: https://www.cloudspress.com/be-internet-awesome-is-googles-interland-game-a-good-way-to-teach-kids-online-safety/
- Interland 게임 비평: http://medium.com/@yiweiwan/game-critique-interland-be-internet-awesome-f9d851e584a0
- Typing Hero 수상작: https://www2.spikes.asia/winners/2021/design/entry.cfm?entryid=1224&award=99&order=1&direction=2
- NatGeo Kids 케이스: https://www.oddtoe.com/national-geographic-kids-case-study/
- Tate Kids 수상 기록: https://www.tate.org.uk/about-us/digital
- Unlocking Learning: https://121clicks.com/articlesreviews/motion-designer-xinxun-liao-accessible-platform-for-kids/
- GSAP Awwwards 튜토리얼: https://github.com/Fullstack-Empire/GSAP-Awwwards-Website
- Awwwards 사례 모음: https://github.com/Z4YT0N/awwwards-collection

## 6. 보강한 레퍼런스 (Claude, 2026-12-16)

선생님 레퍼런스에 없던 부분 네 가지를 더했다: 접근성 기준, 국내 사기 예방 자료(내용 근거), 무료로 쓸 수 있는 소리·상징, 기술 라이선스.

### 접근성 기준 (규칙의 근거)

| 기준 | 내용 | 이 게임의 규칙 |
| --- | --- | --- |
| [WCAG 2.2 — 2.3.1 세 번 번쩍임](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) | 1초에 3번 넘게 번쩍이면 안 됨 | 번쩍임 금지, 전화 진동은 흔들림만 |
| [WCAG 2.2 새 기준](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/) — 2.5.8 누르는 곳 크기 | 최소 24×24px | 이 게임은 120×120px(지적장애 학생 운동 조절 고려) |
| WCAG 2.2 — 2.2.1 시간 조절 | 시간 제한이 있으면 늘리거나 끌 수 있어야 함 | 시간 제한 자체를 두지 않음 |
| WCAG 2.2 — 2.3.3 움직임 끄기(AAA) | 장식용 움직임을 끌 수 있어야 함 | `prefers-reduced-motion` + 선생님 메뉴 "움직임 줄이기" |
| 한국형 웹 콘텐츠 접근성 지침(KWCAG) 2.2 | 국내 공공 웹 기준(WCAG와 거의 같음) | 위와 같음 |

### 국내 사기 예방 자료 (문항 내용의 근거)

- [금융위원회 보도자료 목록](https://fsc.go.kr/no010101/82204): 메신저 피싱(가족 사칭 "엄마 폰 고장"), 스미싱(택배·당첨 문자) 유형. 문항 상황은 실제로 자주 일어나는 이 유형에서만 고른다.
- [대한민국 정책브리핑 카드뉴스](https://www.korea.kr/news/visualNewsView.do?newsId=148880635), [찾아가는 금융사기 예방 교육(서울)](https://mediahub.seoul.go.kr/archives/2012785): 어린이·주민 대상 예방 교육이 쓰는 행동 수칙(끊기, 확인하기, 알리기). 게임의 마지막 행동(멈춰요·끊기·어른에게)이 이 수칙과 같다.
- [찾기 쉬운 생활법령: 전자금융범죄 예방 요령](https://www.easylaw.go.kr/CSA/template/hwp/csm/1592/4-2-1-5/parsed/content.view.html): 인증번호·카드번호를 절대 알려 주지 않는다는 원칙.
- 쓰는 법: 내용(사기 수법, 행동 수칙)만 참고한다. 기관 이름·로고·전화번호·캐릭터는 게임에 넣지 않는다.

### 무료로 쓸 수 있는 소리·상징

| 자료 | 라이선스 | 쓰는 곳 |
| --- | --- | --- |
| [Kenney 효과음](https://kenney.nl/assets) | CC0(출처 표시 의무 없음) | 등장·정답 효과음 2가지 후보 |
| [Mulberry Symbols](https://globalsymbols.com/symbolsets/mulberry?locale=en) | CC BY-SA | AAC 상징 후보(출처 표시 필요) |
| [Global Symbols 상징 모음](https://globalsymbols.com/symbolsets) | 상징 세트마다 다름 | ARASAAC 등은 비상업(BY-NC-SA)이라 학교 수업용이면 가능, 확인 후 사용 |

외부 소리·그림을 쓰면 `CREDITS.md`에 이름·출처·라이선스를 적는다. 라이선스를 확인할 수 없는 자료는 쓰지 않는다.

### 기술

- [GSAP은 2025년부터 모든 플러그인까지 무료](https://webflow.com/blog/gsap-becomes-free)(Webflow 인수 후 표준 무료 라이선스). ScrollTrigger·Flip·Draggable·MorphSVG 등을 써도 된다. npm 패키지 `gsap`으로 넣고 CDN에서 불러오지 않는다(오프라인).
- [Gemini 음성 생성(TTS) 안내](https://ai.google.dev/gemini-api/docs/speech-generation): 음성은 선생님이 AI Studio에서 대본(`docs/VOICE_SCRIPT.md`)으로 만든다.

## 7. 레퍼런스에서 가져올 것과 가져오지 않을 것

| 가져온다 | 가져오지 않는다 |
| --- | --- |
| 허브(탐정 사무소)와 배지 모으기 | 점수 경쟁, 시간 제한, 목숨·게임오버 |
| 미니게임마다 동사 하나(조사·판단·멈춤·건네기) | 한 화면에 여러 동작을 섞기 |
| 3층 패럴랙스 깊이감, 종이·사건 파일 질감 | 화면 전체가 크게 움직이는 스크롤 연출(멀미·주의 분산) |
| 등장·정답 모션을 프리셋 하나로 통일 | 레퍼런스 사이트의 그림·캐릭터·로고·문구 그대로 쓰기 |
| 감각 친화 페이싱(Unlocking Learning) | 번쩍임, 빨강·흰색 빠른 전환, 큰 소리 |
| 콘텐츠를 JSON으로 분리(NatGeo Kids) | 실제 메신저·통신사 화면(특정 앱 모양)을 따라 그리기 |
| 교실 시험 전후 판별 정확도·자신감 비교(Typing Hero) | 학생 실명·사진 수집 |
