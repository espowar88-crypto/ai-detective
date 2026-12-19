# 교사용 수업지도안과 교육과정 연계

4차시(사건 01~04)와 수료식의 교사용 수업지도안, 특수교육 기본 교육과정·공통 교육과정(일반교육) 연계표.

| 파일 | 내용 |
| --- | --- |
| `00-overview.md` | 단원 개요, 준비, 단계와 반응 방식, 촉진·강화·숙달 기준, 관찰 기록지, 마음 안전 약속 |
| `curriculum-map.md` | 사건별 성취기준 연계표(원문 그대로, 연결 정도 강함·보통·약함) |
| `case-01.md` ~ `case-04.md` | 차시별 지도안(목표·과제분석·40분 과정·칭찬 문장·학년군별 발문·평가·유의점). 4차시에 수료식 포함 |
| `index.html` | 인쇄용 화면(문서별 탭, 인쇄하기). `pdf/`는 A4 가로 PDF |

- 다시 만들기: `python3 gen.py <NotoSansKR[wght].ttf>` → `NODE_PATH=$(npm root -g) node topdf.js`. 글꼴은 Noto Sans KR(SIL OFL, 라이선스 `game/assets/fonts/licenses/`)을 쓰인 글자만 잘라 `fonts/`에 넣는다.
- 성취기준 원문 대조: 원문 PDF를 `pdftotext -layout`으로 바꾼 폴더를 두고 `python3 check_codes.py <폴더>`. 출처는 `curriculum-map.md` 머리말.
- 게임 문구는 2026-12-19 교육 문구 바로잡기(사건 01 "정보 도둑!", 03 "흉내 도둑!", 04 "자기가 한 일을 숨기려고")와 사건 04 제목 「수상한 친구의 부탁」에 맞췄다.
