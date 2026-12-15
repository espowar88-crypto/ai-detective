# 할 일 목록

담당: 선생님 / Claude / GPT. 상태: 할 일 → 하는 중 → PR → 끝.
일을 시작하기 전에 담당과 상태를 먼저 고쳐서, 두 AI가 같은 파일을 동시에 고치지 않게 한다.

## M0 준비 (~2026-12-21)

| 할 일 | 담당 | 상태 |
|---|---|---|
| 저장소 만들기(공개), Pages 켜기, main 보호 | 선생님 | 끝 |
| AGENTS.md, CLAUDE.md, docs/ 첫 커밋 | Claude | 끝 |
| 기획·지침·레퍼런스·대본·문항 구조 문서 올리기 | Claude | PR |
| 디자인·비주얼 정리 → docs/DESIGN.md 확정 | 선생님 | 하는 중 |
| Vite + TypeScript + GSAP 빈 프로젝트, npm 스크립트(dev / build / build:offline / test), `vite.config.ts`의 `base`를 Pages 경로(`/ai-detective/`)에 맞추기 | GPT | 할 일 |
| GitHub Actions: PR 빌드 아티팩트, main → Pages 배포, 태그 → 오프라인 HTML 릴리스 | Claude | 할 일 (빈 프로젝트 PR 뒤) |
| 학교안심 글꼴 2개 subset woff2 넣기 | Claude | 할 일 |

## M1 MVP 뼈대 (~2027-01-04)

| 할 일 | 담당 | 상태 |
|---|---|---|
| core: 모드(개별/함께) → 단계 → 사건 3개 × 2문제 → 배지·결과 → 선생님 결과(ESC), localStorage 기록 | GPT | 할 일 |
| ui: 카드·버튼·말풍선·AAC 줄, 모션 프리셋(docs/DESIGN.md) | GPT | 할 일 |
| 휴대폰 화면(HTML·CSS): 문자 목록, 문자 열기, 전화 수신(받기 밀기), 통화 중(말풍선, 잡았다, 끊기) | GPT | 할 일 |
| content/case-001.json (docs/CONTENT.md 기준) | Claude | 할 일 |
| 음성 생성(AI Studio, 대본 B01~B08) | 선생님 | 보류(비주얼 정리 뒤) |
| 음성 파일 자르기·이름 붙이기 | Claude | 보류 |
| 캐릭터·AAC 상징 그림 | 선생님 | 할 일 |

## M2 MVP 완성 (~2027-01-18)

| 할 일 | 담당 | 상태 |
|---|---|---|
| 나·가 단계, 시간 되감기, 함께 모드 "생각 시간" | GPT | 할 일 |
| Playwright 검사: 끝까지 진행, 레이아웃 넘침, 끌기 잔상 | GPT | 할 일 |
| 접근성·상황 검수, GPT PR 리뷰 | Claude | 할 일 |
