# 교육 문구 바로잡기 재녹음 (2026-12-19)

사건 01~04에서 교육적으로 부정확하거나 지나치게 일반화된 문구 14문장을 고쳤다. 고친 문장의 재녹음 목록과 대본이다.

- `rerecord.csv`: 사건, 장면, 화자, 기존 파일명, 새 파일명, 기존 대사, 수정 대사
- `교육문구_재녹음_통합안내.txt`: AI 스튜디오 생성 2번(설록·보라 6문장 / 반장님·안내 8문장) 대본과 순서표
- 기존 녹음(`game/assets/voice/<기존 파일명>.mp3`)은 지우거나 덮어쓰지 않는다. 시험판은 문장 글자로 녹음을 찾으므로(`_vo.json`), 고친 문장에서는 기존 녹음이 나오지 않고 브라우저 음성으로 읽는다.
- 새 녹음을 받으면 `game/assets/voice/<새 파일명>.mp3`로 넣고 `python3 docs/prototype/tools/mkvo9.py` → `python3 docs/prototype/build.py`. 탐정 대사는 설록(a)·보라(b) 따로 연결하고, 한쪽만 있어도 다른 탐정 목소리로 대신하지 않는다(`nofb`).
- 다른 대본 폴더(`takes/`, `case03/`, `case04/`, `chief-tone/`의 생성 대본·대응표)는 이미 받은 녹음 파일의 기록이라 옛 문장 그대로 둔다. 사건 01 문장별 대본(`game/content/case-01-voice.csv`, `case01-voice-script.csv`, `case01-chapter-cutscene-voice-script.csv`)은 새 문장으로 고쳤다.
