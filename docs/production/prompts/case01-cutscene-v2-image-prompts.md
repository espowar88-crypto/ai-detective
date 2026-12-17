# 케이스 파일 · 사건 No.01 여는 컷신 고침 — 그림 프롬프트

컷신 기획(고침판)과 하늘이 새 모습에 따라 다시 만들 그림이에요. 모두 4번 생성(시트 3장 + 고를 수 있는 배경 1장)이에요.

**공통 규칙**
- 화풍은 지난 그림과 같게 해 주세요: 굵은 잉크 선, 단색 채색, 옅은 망점, 코믹·그래픽 노블 느낌.
- 바탕은 **마젠타 #FF00FF 단색**(또는 투명)으로, 그림자는 넣지 않아요. 그림자는 코드로 붙여요.
- 그림 안에 글자·로고·숫자를 넣지 않아요.
- 순서: 시트 1 → 시트 2 → 시트 3. 시트 2를 만들 때는 시트 1 결과를 꼭 첨부해 주세요.
- 첨부할 참고 그림: 시트 1·3에는 `hero_default`, `hero2_default`(화풍 참고, "이 아이와 닮지 않게"), 시트 2에는 시트 1 결과.

---

## 시트 1. 하늘이 표정 (2×2) · 꼭 필요

새 하늘이의 기준 그림이에요. 설록이와 확 달라 보이는 것이 가장 중요해요(어린 나이, 밤색 바가지 머리, 초록 후드티).

```
A 2x2 character expression sheet of a NEW Korean boy named Haneul, same art style as the attached detective reference: bold black ink outlines, flat colors, light halftone shading, comic / graphic-novel look. Haneul must look clearly DIFFERENT from the attached detective boy: Haneul is a younger lower-elementary-school kid (about 8 years old), small and round-faced with chubby cheeks, light chestnut-brown hair in a short rounded bowl cut with one cowlick sticking up on top (NOT black, NOT spiky, NOT messy), a small bandage on the nose, wearing a bright green hoodie and an orange messenger bag strap across the chest.

Background: solid flat magenta #FF00FF. No text, no labels, no grid lines, no cast shadows.

Each cell shows Haneul from the waist up, same size and position:
1. Top-left: worried, looking down at a smartphone held in both hands (plain light gray screen), small question mark near the head.
2. Top-right: holding the phone out toward the viewer with one hand, mouth open as if saying "look at this", the other hand open.
3. Bottom-left: relieved, hand on chest, small smile, phone lowered.
4. Bottom-right: happy, big smile, thumbs up.

Friendly and gentle, not scary.
```

파일 이름(제가 정리): `friend_worried`, `friend_show`, `friend_relief`, `friend_happy`
쓰는 곳: 컷신 4·6컷, 1장 질문 카드, 엔딩

---

## 시트 2. 하늘이 전화 받기 (2×2) · 꼭 필요

4장 전화 장면과 컷신 8컷(불안한 하늘)에 써요.

```
A 2x2 character sheet of the SAME boy Haneul from the attached sheet (young lower-elementary kid, round face, light chestnut-brown bowl cut with one cowlick, bandage on nose, bright green hoodie, orange messenger bag strap), same ink comic style.

Background: solid flat magenta #FF00FF. No text, no labels, no grid lines, no cast shadows.

Each cell shows Haneul from the waist up, same size and position:
1. Top-left: surprised, looking at a ringing smartphone held in front of the chest (small motion lines around the phone, no text on screen).
2. Top-right: holding the phone to the ear, listening, eyebrows raised, unsure and a little worried.
3. Bottom-left: nervous and uneasy (hand on chest), looking up at the viewer as if asking a question, phone held loosely. Worried, NOT crying, NOT terrified.
4. Bottom-right: determined, pressing a simple round red end-call button on the phone with one finger, phone held out toward the viewer.
```

파일 이름(제가 정리): `friend_ring`, `friend_listen`, `friend_uneasy`, `friend_hangup`
쓰는 곳: 컷신 8컷, 4장 전화 두 통, 학습지

---

## 시트 3. 지루한 탐정 (1×2) · 꼭 필요

컷신 2컷 "하암… 오늘은 사건이 없네."에 써요. 고른 탐정에 따라 한 장씩 나와요.

```
A 1x2 sheet (two panels side by side) using the two detectives from the attached references (boy detective Seollok and girl detective Bora: gray trench coat, yellow scarf), same ink comic style.

Background: solid flat magenta #FF00FF. No text, no labels, no cast shadows.

1. Left: Seollok sitting at a desk, chin resting on one hand, yawning with eyes half closed, bored. A closed empty file folder on the desk.
2. Right: Bora in the same pose and framing, chin on hand, yawning, bored. A closed empty file folder on the desk.

Show them from the chest up behind the desk edge. Lazy, funny afternoon mood, not sad.
```

파일 이름(제가 정리): `hero_bored`, `hero2_bored`

---

## (골라서) 배경. 낮의 탐정 사무소 · 있으면 좋음

지금 사무소 배경(`bg_office_*`)은 밤 장면이에요. 컷신 1컷 "오늘도 한가한 탐정 사무소"를 낮으로 하고 싶으실 때만 만들어 주세요. 없으면 지금 밤 배경을 그대로 쓰고 문장은 그대로 둬요.

```
A wide 16:9 background illustration (1920x1080) of a small cozy detective office in the afternoon, same ink comic style as the attached references: bold black ink outlines, flat colors, light halftone shading. Warm sunlight through a window with blinds, a wooden desk with an empty file tray and a desk lamp (off), a cork board with no papers, a wall clock (no numbers), a coat rack, and a frosted-glass office door on the right side. No people. No text, no logos, no numbers anywhere. Calm, quiet, slightly sleepy mood. Leave the center-left area simple for characters.
```

파일 이름(제가 정리): `bg_office_day`

---

받으시면 zip으로 보내 주세요. 칸별로 잘라 투명 바탕 WebP로 바꾸고, 같은 이름의 지난 그림을 교체할게요.
