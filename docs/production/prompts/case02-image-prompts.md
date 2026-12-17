# 케이스 파일 · 사건 No.02 그림 프롬프트 (7번 생성)

태블릿 홈 화면, 프로필·게시판·쪽지 화면, 정보 조각 판, 붉은 실, 사건 파일 고르기 화면의 폴더 4개는 그림 없이 코드로 만들어요. 아래 7장만 만들어 주시면 돼요.

| 순서 | 시트 | 꼭 필요? | 파일 이름(제가 잘라서 붙임) |
|---|---|---|---|
| 1 | 다온 표정 2×2 | 꼭 | dao_worried, dao_show, dao_confess, dao_happy |
| 2 | 다온 장면 2×2 | 꼭 | dao_game, dao_excited, dao_puzzled, dao_door |
| 3 | 운영자 실루엣 1×2 | 꼭 | op_laptop, op_shrug |
| 4 | 사진 두 장 1×2 | 꼭 | photo_profile, photo_snowman |
| 5 | 아이콘 4×3 | 꼭 | ic2_name … (아래) |
| 6 | 꾸밈 3×3 | 꼭 | sticker_*, avatar_*, tool_* |
| 7 | 다온 방 배경 16:9 | 있으면 좋음 | bg_daon_room |

**공통 규칙**
- 화풍은 지금까지와 같게: 굵은 잉크 선, 단색 채색, 옅은 망점, 코믹·그래픽 노블 느낌.
- 바탕은 투명. 투명이 안 되면 **초록 #00FF00 단색**으로 해 주세요. 다온이 옷이 보라색이라, 지금까지 쓰던 마젠타 바탕을 지우면 옷 색까지 지워질 수 있어요.
- 그림 안에 글자, 숫자, 로고, 칸 선, 그림자를 넣지 않아요. 이름표와 표지판도 빈 칸으로 그리고, 글자는 제가 코드로 얹어요.
- 순서: 시트 1을 먼저 만들고, 시트 2·4에는 시트 1 결과를 꼭 첨부해 주세요.
- 시트 1을 만들 때 `hero2_default`(보라 탐정)와 `friend_happy`(하늘)를 화풍 참고로 첨부하고, "이 두 아이와 닮지 않게"를 지켜 주세요.

---

## 시트 1. 다온 표정 2×2

```
A 2x2 character expression sheet of a NEW Korean girl named Daon, same art style as the attached references: bold black ink outlines, flat colors, light halftone shading, comic / graphic-novel look. Daon must look clearly DIFFERENT from the attached girl detective and the attached small boy: Daon is an upper-elementary-school girl (about 10 years old), slim face, dark brown hair tied in two low pigtails with small yellow hair ties, wearing a plain purple sweatshirt (no logo) and yellow over-ear headphones resting around her neck. She holds a tablet with a plain light gray screen.

Background: fully transparent (or solid flat green #00FF00 if transparency is not possible). No text, no labels, no grid lines, no cast shadows.

Each cell shows Daon from the waist up, same size and position:
1. Top-left: worried, looking down at the tablet held in both hands, eyebrows slightly raised.
2. Top-right: holding the tablet out toward the viewer with both hands, as if saying "please look at this".
3. Bottom-left: hesitant and shy, one hand touching the back of her neck, looking a little down, about to confess something. Not crying.
4. Bottom-right: happy and proud, big smile, holding the tablet against her chest.

Friendly and gentle, not scary. Landscape 1536x1024. Equal sized cells, ample empty space along the center divisions and outer margins. All hair must fit.
```

쓰는 곳: 1장 질문 카드(dao_worried, dao_show), 5장 끝 컷신(dao_show), 6장 털어놓기(dao_confess), 엔딩 3컷(dao_happy)

---

## 시트 2. 다온 장면 2×2 (시트 1 첨부)

```
A 2x2 character sheet of the SAME girl Daon from the attached sheet (about 10 years old, dark brown low pigtails with yellow hair ties, plain purple sweatshirt, yellow headphones), same ink comic style.

Background: fully transparent (or solid flat green #00FF00). No text, no labels, no grid lines, no cast shadows.

Each cell shows Daon from the waist up, same size and position:
1. Top-left: playing a game on the tablet, headphones ON her ears, focused and having fun, tablet screen plain light gray.
2. Top-right: excited, eyes sparkling, both hands holding the tablet up close to her face, mouth open as if saying "wow, it's free!".
3. Bottom-left: puzzled, head tilted, one finger on her cheek, tablet lowered, a small question mark near her head.
4. Bottom-right: standing and knocking with one hand (as if on a door just out of frame to the right), holding the tablet in the other arm, a little anxious.

Friendly and gentle, not scary. Match the reference exactly: face, hair, sweatshirt, headphones. Landscape 1536x1024. Equal sized cells, ample empty space between cells.
```

쓰는 곳: 여는 컷신 1·3·6·7컷

---

## 시트 3. 운영자 실루엣 1×2

No.01 사칭범(택배·수사팀)과 같은 사람으로 보이지 않게, 노트북 앞의 평범한 실루엣으로 해요. 첨부: `scam_courier`(화풍 참고, "이 사람과 다르게").

```
A 1x2 sheet of a silhouette figure called "the operator", same ink comic style as the attached reference but clearly a DIFFERENT person: a young adult with a hoodie hood down and a casual cap, shown only as a solid dark navy silhouette with a thin white rim light outline. No face details at all.

Background: fully transparent (or solid flat green #00FF00). No text, no labels, no grid lines, no cast shadows.

1. Left: sitting at a desk typing on a laptop, seen from the side, the laptop screen glowing softly (no text on screen).
2. Right: same figure standing, shrugging with both palms up, head slightly down, looking disappointed and a little silly, as if saying "oh well, it didn't work".

Not scary, not threatening, no weapons, no glowing eyes. Landscape 1536x1024, two equal halves with empty space between.
```

쓰는 곳: 여는 컷신 4컷(op_laptop), 엔딩 2컷(op_shrug)

---

## 시트 4. 사진 두 장 1×2 (시트 1 첨부)

화면 속 '다온이가 올린 사진'으로 써요. 사진처럼 보이되 화풍은 같게 해요.

```
A 1x2 sheet of two separate rectangular snapshot pictures (each 4:3, side by side with empty space between), drawn in the same ink comic style as the attached reference, with flat colors.

1. Left: a profile photo of the SAME girl Daon from the attached sheet (dark brown low pigtails, yellow hair ties, purple sweatshirt), smiling at the camera, chest-up. A plain white rectangular name tag is pinned on her sweatshirt. The name tag must be completely BLANK.
2. Right: a cheerful snowman in front of an apartment building entrance on a winter day. Behind the snowman, clearly visible on the building wall, a plain rectangular sign plate — the sign must be completely BLANK. Also some trees and sky. No person in this picture.

Outside the two pictures: fully transparent (or solid flat green #00FF00). No text, no letters, no numbers anywhere. Landscape 1536x1024.
```

쓰는 곳: 2장 프로필(얼굴·이름표 찾기), 3장 사진첩(표지판 찾기·스티커). 이름표와 표지판 글자("김다온", "○○아파트 101동")는 코드로 얹어요.

---

## 시트 5. 아이콘 4×3

정보 조각 판의 칸과 카드에 써요. 하나만 보고도 뜻을 알 수 있게 크고 단순하게.

```
A 4x3 grid of 12 simple icons, same ink comic style (bold black outlines, flat colors, light halftone), each icon centered in its own cell with plenty of empty space, all the same size.

Background: fully transparent (or solid flat green #00FF00). No text, no letters, no numbers, no grid lines, no shadows.

Row 1: (1) a blank white name tag with a clip, (2) a small school building with a flag, (3) a simple house, (4) a child's smiling face (generic, round, not Daon).
Row 2: (5) a smartphone with a blank screen, (6) a key, (7) a paint palette with a brush (meaning "favorite color"), (8) a cute green dragon plush toy.
Row 3: (9) a gift box with a ribbon, (10) a closed padlock, (11) a chat speech bubble with a small padlock on it, (12) a gift card (blank card, no text).

Landscape 1536x1152. Equal cells, ample empty space between icons.
```

파일 이름: ic2_name, ic2_school, ic2_home, ic2_face / ic2_phone, ic2_key, ic2_color, ic2_dragon / ic2_gift, ic2_lock, ic2_chat_lock, ic2_giftcard
쓰는 곳: 판의 칸 여섯(이름·학교·사는 곳·얼굴·전화번호·비밀번호), 1장 보기(좋아하는 색·캐릭터), 쪽지(선물 상자), 5장 세 카드(상품권 X, 대화 자물쇠), 6장 자물쇠

---

## 시트 6. 꾸밈 3×3

```
A 3x3 grid of 9 items, same ink comic style, each centered in its own cell with plenty of empty space, all about the same size.

Background: fully transparent (or solid flat green #00FF00). No text, no letters, no numbers, no grid lines, no shadows.

Row 1 (die-cut stickers with a thick white border): (1) a yellow star sticker, (2) a pink heart sticker, (3) a brown teddy bear face sticker.
Row 2 (game avatar portraits in round frames, cute and simple): (4) a green baby dragon, (5) an orange cat, (6) a small friendly robot.
Row 3 (detective tools): (7) a sheet of colorful round stickers, (8) a paintbrush with a blue tip, (9) a pink rubber eraser.

Cute and clear. Landscape 1536x1536 or square.
```

파일 이름: sticker_star, sticker_heart, sticker_bear / avatar_dragon, avatar_cat, avatar_robot / tool_sticker(가려요), tool_brush(바꿔요), tool_eraser(지워요)

---

## 시트 7. 다온 방 배경 16:9 (있으면 좋음)

없으면 코드로 그린 어두운 방으로 대신해요.

```
A 16:9 background illustration, same ink comic style (bold outlines, flat colors, light halftone): a Korean child's bedroom in the evening, lamp light on, a desk by the window with a dark blue evening sky outside, a bed with a plain blanket, a small bookshelf. Calm and cozy, NOT scary. Leave the center and lower-left area fairly empty so a character can be placed there. No people, no text, no posters with writing, no logos. 1920x1080.
```

쓰는 곳: 여는 컷신 1~6컷
