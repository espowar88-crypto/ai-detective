# 케이스 파일 · 최종 엔딩(수료식) 그림 프롬프트

2026-12-19. 선생님 요청: 배경 깊이감, 인물 표정 바뀌기, 자연스러운 눈 깜빡임. 들썩임 없음.

## 왜 이렇게 만드나요

- **눈 깜빡임과 표정 바꾸기는 '같은 그림에서 눈·입만 바뀐 그림'이 있어야 자연스러워요.** 자세가 다른 그림끼리 바꾸면 인물이 순간이동한 것처럼 보여요. 그래서 인물마다 **기본 그림 1장을 먼저 만들고, 그 그림을 첨부해서 '눈만 감은 그림', '표정만 바꾼 그림'을 고쳐 그리기(편집)**로 만들어요.
- 배경은 이미 있는 겹 배경(사무소 멀리·중간·가까이, 증거판 멀리·중간·가까이)을 써요. 인물을 그 사이에 끼워 넣어 깊이감을 만들어요. 새 배경은 의뢰인 장면 4개만 필요해요.

## 만드는 순서

1. 아래 **기본 그림**(B)을 하나씩 만들어요. 화풍 참고로 그 인물의 예전 그림을 꼭 첨부해 주세요(괄호 안 파일).
2. 방금 만든 기본 그림을 첨부하고 **편집 프롬프트** E1(눈 감기), E2(표정 바꾸기)를 돌려요. 편집 결과는 **크기·자리·자세가 기본 그림과 똑같아야** 해요. 몸이나 머리가 조금이라도 움직였으면 다시 돌려 주세요.
3. 파일 이름은 표대로. 바탕은 투명, 안 되면 초록 #00FF00 단색(초록 옷인 하늘이는 마젠타 #FF00FF 단색).

공통 규칙: 지금까지와 같은 화풍(굵은 잉크 선, 단색 채색, 옅은 망점, 코믹·그래픽 노블). 그림 안에 글자·숫자·로고·칸 선·바닥 그림자 없음. 한 장에 한 사람. 1024×1024.

## 편집 프롬프트 (모든 인물에 같이 써요)

**E1. 눈 감기(깜빡임)**
```
Edit the attached image. Change ONLY the eyes: close both eyes naturally as in the middle of a blink (relaxed closed eyelids drawn as a soft curved line with eyelashes, same eyebrow position). Do NOT change anything else: same pose, same head position and angle, same mouth, same hair, same clothes, same hands, same colors, same line weight, same framing and canvas size, same background. The result must line up exactly with the original when placed on top of it.
```

**E2. 표정 바꾸기** (인물마다 아래 표의 '바뀐 표정'을 `<표정>` 자리에 넣어요)
```
Edit the attached image. Change ONLY the facial expression to: <표정>. Keep the eyes OPEN. Do NOT change anything else: same pose, same head position and angle, same hair, same clothes, same hands, same colors, same line weight, same framing and canvas size, same background. The result must line up exactly with the original when placed on top of it.
```

**E4. 말하는 입(입 모양 움직임용, 있으면 말할 때 입이 움직여요)**: 기본 그림과 E2 결과에 각각 한 번씩
```
Edit the attached image. Change ONLY the mouth: open it naturally mid-speech, as if saying "ah" (a medium open mouth, same smile mood as now). Do NOT change anything else: same eyes, same pose, same head position and angle, same hair, same clothes, same hands, same colors, same line weight, same framing and canvas size, same background. The result must line up exactly with the original when placed on top of it.
```
파일 이름은 뒤에 `_talk`(예: end_chief_read_talk, end_chief_read_smile_talk). 반장님·탐정만 있으면 충분해요(의뢰인은 선택).

**E3. 바뀐 표정에서 눈 감기**: E2 결과를 첨부하고 E1을 한 번 더 돌려요(바뀐 표정에서도 깜빡이게).

## 그림 목록

### 1. 반장님 (참고: chief_explain, chief_cheer)

| 파일 | 프롬프트 |
|---|---|
| end_chief_read | B1 |
| end_chief_read_blink | B1 → E1 |
| end_chief_read_smile | B1 → E2 `a warm, relieved smile, eyebrows relaxed, as if good news just arrived` |
| end_chief_read_smile_blink | 위 결과 → E1 |
| end_chief_stand | B2 |
| end_chief_stand_blink | B2 → E1 |
| end_chief_stand_proud | B2 → E2 `a proud, beaming smile with slightly raised cheeks, looking at the children with pride` |
| end_chief_stand_proud_blink | 위 결과 → E1 |

B1
```
A single character illustration of the same elderly detective chief as the attached reference (wavy silver hair, round glasses, white mustache and short beard, white shirt, navy vest with a gold star badge, dark tie), same bold ink comic style with flat colors and light halftone. He is seated, seen from the chest up as if behind a desk (the desk itself is NOT drawn, the image is cut off at mid-chest), holding an opened plain white letter with both hands at chest height, reading it with calm, attentive, slightly serious eyes, eyes clearly OPEN, mouth closed. Three-quarter view facing slightly to the right. The letter paper is blank (no text, no logo). Transparent background (or flat #00FF00). No text, no cast shadow. 1024x1024, figure centered with margin around the hair.
```

B2
```
A single character illustration of the same elderly detective chief as the attached reference, same bold ink comic style. He stands facing the viewer, seen from the waist up, hands gently clasped in front of his vest, kind gentle smile with eyes clearly OPEN, head very slightly tilted. Transparent background (or flat #00FF00). No text, no cast shadow. 1024x1024, figure centered with margin around the hair.
```

### 2. 설록 탐정 (참고: hero_default, hero_happy)

| 파일 | 프롬프트 |
|---|---|
| end_hero_side | B3 |
| end_hero_side_blink | B3 → E1 |
| end_hero_side_smile | B3 → E2 `a bright happy smile, mouth open, eyebrows raised` |
| end_hero_side_smile_blink | 위 결과 → E1 |
| end_hero_front | B4 |
| end_hero_front_blink | B4 → E1 |
| end_hero_front_cheer | B4 → E2 `an excited, proud grin showing teeth, eyes sparkling` |
| end_hero_front_cheer_blink | 위 결과 → E1 |

B3
```
A single character illustration of the same boy detective as the attached reference (messy black hair, gray coat, mustard scarf, small notebook), same bold ink comic style. Standing, seen from the waist up, body turned three-quarters to the LEFT, looking to the left at someone just out of frame with curious, attentive eyes clearly OPEN, mouth slightly open as if listening, notebook held at his side. Transparent background (or flat #00FF00). No text, no cast shadow. 1024x1024, figure centered with margin around the hair.
```

B4
```
A single character illustration of the same boy detective as the attached reference, same bold ink comic style. Facing the viewer directly, seen from the chest up, close-up, warm confident smile, eyes clearly OPEN looking straight at the viewer, one hand raised to shoulder height with the palm forward in a friendly "you did it" gesture. Transparent background (or flat #00FF00). No text, no cast shadow. 1024x1024, figure centered with margin around the hair.
```

### 3. 보라 탐정 (참고: hero2_default, hero2_happy)

설록과 똑같이, 파일 이름만 `end_hero2_…`. B3·B4의 "boy detective"를 "girl detective"로, 인상착의를 참고 그림대로 바꿔 주세요.

### 4. 의뢰인 넷 (수료식에서 감사 인사)

| 파일 | 참고 그림 | 기본 그림(B5)의 인물 설명 | E2 표정 |
|---|---|---|---|
| end_sky, _blink, _smile, _smile_blink | friend_happy | 하늘: the small round-faced boy with brown bowl cut, bandage on nose, green hoodie, orange bag strap | `a huge happy grin, eyes still open` |
| end_dao, … | dao_happy | 다온: the girl with brown pigtails, yellow headphones around neck, purple sweatshirt | 같음 |
| end_jun, … | jun_relieved | 준호: the boy with glasses, neat black hair, navy zip jacket | 같음 |
| end_min, … | min_smile | 민재: the boy with buzz-cut, gray raglan T-shirt with red sleeves, black backpack strap | 같음 |

B5 (인물 설명만 바꿔서 넷 다)
```
A single character illustration of the same child as the attached reference: <인물 설명>. Same bold ink comic style with flat colors and light halftone. Seen from the waist up, facing the viewer, a gentle grateful smile with eyes clearly OPEN, both hands holding a small round gold star badge (blank, no symbol) against the chest. Transparent background (or flat #FF00FF for the green-hoodie boy, #00FF00 for the others). No text, no cast shadow. 1024x1024, figure centered with margin around the hair.
```

### 5. 의뢰인 배경 4장 (겹 배경, 각 장면마다 '멀리'와 '가까이' 2장)

| 파일 | 프롬프트 |
|---|---|
| bg_end_sky_far / _near | B6 `a quiet apartment entrance hallway with a mailbox wall and a parcel shelf` |
| bg_end_dao_far / _near | B6 `a cozy kid's bedroom with a desk and a window, afternoon light` |
| bg_end_jun_far / _near | B6 `a warm living room with a sofa and a family photo frame on the wall` |
| bg_end_min_far / _near | B6 `a school hallway near the classroom door with lockers` |

B6
```
Background illustration in the same bold ink comic style with flat colors and light halftone (match the attached background reference bg_office_mid): <장면>. No people, no text, no logos. Landscape 1536x1024. Generate TWO versions: (1) FAR layer: the full room/space, slightly softer, nothing in the bottom-left and bottom-right foreground; (2) NEAR layer: ONLY foreground objects at the very bottom edge and sides (e.g., a plant, a chair back, a table edge) on a transparent (or flat #FF00FF) background, everything else empty.
```

### 6. 소품

| 파일 | 프롬프트 |
|---|---|
| end_letter | `A single prop illustration in the same ink comic style: an opened plain white envelope with a folded blank letter sliding out, a simple generic police-cap emblem (no text, no real logo) printed small on the envelope corner. Transparent background. 1024x1024.` |

## 다 합치면

반장님 8 + 설록 8 + 보라 8 + 의뢰인 16 + 배경 8 + 소품 1 = **49장**. 꼭 먼저 필요한 순서: 반장님 B1 묶음(4장) → 설록·보라 B4 묶음(8장) → 의뢰인(16장) → 나머지.

받으면 제가 하는 일: 바탕 지우기, 기본 그림과 편집 그림을 픽셀 단위로 맞추기(자동 정렬), 크기 맞춰 `game/assets/art/`에 넣기.
