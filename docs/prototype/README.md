# 사건 No.01 시험판 (참고용)

선생님과 화면·흐름을 맞춰 보려고 Claude가 만든 한 파일짜리 시험판이다. 실제 게임은 `game/`에서 Vite + TypeScript로 새로 만든다. 이 폴더의 코드를 그대로 옮기지 말고, 흐름·문구·연출을 보는 기준으로만 쓴다.

- 온라인 보기: 선생님 아티팩트 「케이스 파일 시험판」(링크는 PR 본문)
- 로컬 보기: `python3 -m http.server`를 저장소 맨 위에서 띄우고 `/docs/prototype/` 열기. `art/`, `voice/`는 `game/assets/`를 가리키는 링크다.
- 다시 만들기: 이 폴더에서 `python3 build.py` → `index.html`
- 이어받기·자동 검사 방법은 `docs/HANDOFF.md`, 검사 스크립트는 `tools/`

| 파일 | 내용 |
|---|---|
| `game.part.html` | 화면 틀과 CSS |
| `game.js` | 흐름·채점·결과표. 내용 데이터는 `game/content/case-01.json`으로 옮겨 두었다 |
| `_g1css.txt`, `_g1js.txt` | 여는 컷신(책상 → 폴더 → 만화 10컷) |
| `_logo.svg` | 로고 L5 |
| `_vo.json` | 문장 → 음성 파일 이름 대응표(탐정 문장은 a=설록, b=보라) |

## 실제 구현과 다른 점
- 시험판 기록 키는 `casefile-proto-results`.
- 사칭범 목소리 파일이 없을 때만 브라우저 음성으로 대신 읽는다.
- 수첩 글씨는 단순 닦아내기다(획순 마스크 아님).
