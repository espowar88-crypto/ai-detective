# 케이스 파일 · 사건 No.04 그림 프롬프트 (10번 생성)

기획: `docs/cases/case-04.md` (빌려 달라는 부탁, 제목 「수상한 친구의 부탁」(12-19 확정)). 게임 채팅 화면, 은행 앱 거래 내역, 은행 통화 화면, 순서판, 바구니·비밀 상자 자리, 조직 역할표, 수료증 틀은 그림 없이 코드로 만들어요. 아래 10장만 만들어 주시면 돼요.

| 순서 | 시트 | 꼭 필요? | 파일 이름(제가 잘라서 붙임) |
|---|---|---|---|
| 1 | 나래 표정 2×2 | 꼭 | nae_worried, nae_surprised, nae_firm, nae_relieved |
| 2 | 민재 표정 2×2 | 꼭 | min_shocked, min_sorry, min_confess, min_smile |
| 3 | 나래·민재 장면 2×2 | 꼭 | nae_game, nae_card, min_store, both_door |
| 4 | 딥페이커 1×2 | 꼭 | dp_avatar, dp_silhouette |
| 5 | 민재 엄마·할머니 1×3 | 꼭 | minmom_phone, minmom_smile, grandma_phone |
| 6 | 순서 카드 2×2 | 꼭 | step_lend, step_send, step_withdraw, step_blocked |
| 7 | 빌려주면 생기는 일 1×3 | 꼭 | res_bank, res_money, res_police_call |
| 8 | 아이콘 4×4 | 꼭 | ic4_… (아래) |
| 9 | 엔딩 1×2 | 꼭 | end_newcard, end_report |
| 10 | 빌려주지 않아요 배지 | 꼭 | badge_nolend |

**공통 규칙**
- 화풍은 지금까지와 같게: 굵은 잉크 선, 단색 채색, 옅은 망점, 코믹·그래픽 노블 느낌.
- 바탕은 투명. 투명이 안 되면 **초록 #00FF00 단색**으로 해 주세요(초록 옷은 쓰지 않아요).
- 그림 안에 글자, 숫자, 로고, 칸 선, 그림자를 넣지 않아요. 휴대폰·ATM·통장 화면은 빈 회색으로 두고, 글자·숫자는 제가 코드로 얹어요.
- 순서: 시트 1·2를 먼저 만들고, 시트 3·6·7·9에는 시트 1·2 결과를, 시트 6·7·9에는 시트 5 결과도 꼭 첨부해 주세요.
- 시트 1을 만들 때 `friend_happy`(하늘), `dao_happy`(다온), `jun_worried`(준호), `hero2_default`(보라)를 화풍 참고로 첨부하고 "이 아이들과 닮지 않게"를 지켜 주세요.
- **딥페이커는 끝까지 사람 얼굴이 나오지 않아요.** 게임 캐릭터(아바타)와 뒷모습 실루엣만 써요. 무섭거나 위협적인 느낌은 넣지 않아요.
- 은행·편의점·게임에 실제 회사 이름이나 로고를 넣지 않아요.

---

## 시트 1. 나래 표정 2×2

```
A 2x2 character expression sheet of a NEW Korean girl named Narae, same art style as the attached references: bold black ink outlines, flat colors, light halftone shading, comic / graphic-novel look. Narae must look clearly DIFFERENT from the attached children (the small round-faced boy with a bowl cut and green hoodie, the girl with pigtails and purple sweatshirt, the boy with glasses and navy jacket, and the girl detective): Narae is an upper-elementary-school girl (about 12 years old, 6th grade), slim, chin-length straight black bob haircut with a small red hair clip on one side, bright eyes, wearing a mustard-yellow hooded sweatshirt (no logo) and dark jeans. She holds a smartphone with a plain light gray screen.

Background: fully transparent (or solid flat green #00FF00 if transparency is not possible). No text, no labels, no grid lines, no cast shadows.

Each cell shows Narae from the waist up, same size and position:
1. Top-left: thinking and a little tempted, looking at her phone, one finger on her chin, eyebrows slightly raised.
2. Top-right: surprised, eyes wide, mouth open in a small "oh!", phone held in front of her.
3. Bottom-left: firm and confident, shaking her head with one hand raised palm-out as if saying "no, I won't lend it", calm determined face.
4. Bottom-right: relieved and happy, warm smile, phone held against her chest.

Friendly and gentle, not scary. Landscape 1536x1024. Equal sized cells, ample empty space along the center divisions and outer margins. All hair must fit.
```

쓰는 곳: 1장 질문 카드(nae_worried), 4장 메시지가 올 때(nae_surprised), 4장 거절(nae_firm), 3장·엔딩(nae_relieved)

---

## 시트 2. 민재 표정 2×2 (시트 1 첨부)

```
A 2x2 character expression sheet of a NEW Korean boy named Minjae, same ink comic style as the attached sheet of Narae. Minjae is Narae's classmate (about 12 years old, 6th grade), a little taller and sturdier than Narae, very short buzz-cut black hair, round friendly face, slightly thick eyebrows, wearing a plain gray T-shirt with red sleeves (raglan baseball style, no logo, no numbers) and a small black backpack strap on one shoulder. He must look clearly different from the other boys in the series (no glasses, no hoodie, no bowl cut).

Background: fully transparent (or solid flat green #00FF00). No text, no labels, no grid lines, no cast shadows.

Each cell shows Minjae from the waist up, same size and position:
1. Top-left: shocked and confused, holding a blank plastic card (no text, no numbers) in one hand, mouth open, as if the card just didn't work.
2. Top-right: sorry and ashamed, head slightly down, hands clasped in front, eyes looking to the side.
3. Bottom-left: confessing honestly, looking up at an adult just out of frame, both hands slightly raised, worried but brave.
4. Bottom-right: relieved and smiling widely, giving a small thumbs-up.

Friendly and gentle, not scary. Landscape 1536x1024. Equal sized cells, ample empty space between cells.
```

쓰는 곳: 여는 컷신(min_shocked, min_sorry), 1장(min_confess), 5장 끝·엔딩(min_smile)

---

## 시트 3. 나래·민재 장면 2×2 (시트 1·2 첨부)

```
A 2x2 sheet in the same ink comic style, using the SAME girl Narae (chin-length black bob with red hair clip, mustard-yellow hoodie) and the SAME boy Minjae (buzz cut, gray T-shirt with red sleeves) from the attached sheets.

Background: fully transparent (or solid flat green #00FF00). No text, no labels, no grid lines, no cast shadows. All screens are plain light gray with nothing on them.

1. Top-left: Narae sitting at her desk in the evening, playing a game on her smartphone held sideways in both hands, smiling and absorbed.
2. Top-right: Narae holding up a blank plastic card (no text, no numbers) in one hand and her phone in the other, tilting her head, unsure.
3. Bottom-left: Minjae at a simple convenience-store counter (counter top only, a few snack bags, a small blank card reader), holding out his blank card, surprised and embarrassed. No store name, no signs.
4. Bottom-right: Narae and Minjae standing side by side, Narae knocking with one hand (as if on a door just out of frame to the right), Minjae a half-step behind her, both a little anxious.

Friendly and gentle. Match the references exactly: faces, hair, clothes. Landscape 1536x1024. Equal sized cells, ample empty space between cells.
```

쓰는 곳: 여는 컷신 2·4·5·7컷

---

## 시트 4. 딥페이커 1×2

딥페이커는 게임 속 닉네임이에요. 아바타는 게임 화면 안에 나오고, 실루엣은 6장 조직 역할표의 '카드를 모으는 사람' 칸에 써요.

```
A 1x2 sheet, same ink comic style (bold black outlines, flat colors, light halftone).

Background: fully transparent (or solid flat green #00FF00). No text, no letters, no numbers, no logos, no grid lines, no cast shadows.

1. Left: a cute, cool-looking online game avatar (a chibi-style game character, NOT a real person): a young adventurer with spiky silver hair, a gaming headset, a short purple cape, and a big friendly grin, holding out a pair of glowing golden wings as a gift with both hands. It should look friendly and generous, like a popular player in a game.
2. Right: the real person behind the avatar, seen only from BEHIND as a dark navy silhouette: a person in a hooded jacket sitting at a computer desk with a monitor (plain glowing gray screen) and a stack of several blank plastic cards on the desk. The face is never visible. Calm and mysterious, NOT scary, no weapons, no red eyes.

Landscape 1536x1024, two equal halves with empty space between.
```

쓰는 곳: 여는 컷신 2·3컷과 4장 채팅 프로필(dp_avatar), 6장 역할표(dp_silhouette)

---

## 시트 5. 민재 엄마·할머니 1×3 (시트 2 첨부)

할머니는 사건 03 준호 할머니와 다른 사람이에요(딥페이커 조직에게 속은 할머니). 순서 카드에만 나와요.

```
A 1x3 character sheet in the same ink comic style as the attached reference.

Background: fully transparent (or solid flat green #00FF00). No text, no labels, no grid lines, no cast shadows.

1. Left: Minjae's mother, a Korean woman in her early 40s, short wavy dark hair, round glasses on a chain, wearing a soft coral-pink knit cardigan over a white shirt. She is holding a smartphone to her ear, listening carefully, kind and calm (not angry).
2. Center: the SAME mother, smiling warmly with relief, one hand on her chest, as if saying "thank you for telling me".
3. Right: a Korean grandmother in her early 70s, gray hair in a small bun, wearing a light lavender cardigan, holding a smartphone to her ear with a worried, confused face, as if being told something urgent on the phone. She must look clearly different from a grandmother with short permed white hair. Gentle, not pitiful.

Each panel shows the person from the waist up, same size and position. Landscape 1536x1024, three equal panels with empty space between.
```

쓰는 곳: 2장 엄마 허락 전화(minmom_phone), 5장·엔딩(minmom_smile), 2장 순서 카드(grandma_phone)

---

## 시트 6. 순서 카드 2×2 (시트 2·4·5 첨부)

2장 '일어난 순서 맞추기' 사진 카드예요. 카드 한 장마다 한 장면만, 한눈에 무슨 일인지 보이게.

```
A 2x2 sheet of four story cards, same ink comic style, using the SAME boy Minjae, the SAME hooded silhouette (seen only from behind, face never shown), and the SAME grandmother from the attached sheets.

Background: fully transparent (or solid flat green #00FF00). No text, no letters, no numbers, no logos, no grid lines, no cast shadows. All screens are plain light gray.

1. Top-left: Minjae holding out his blank plastic card toward a gloved hand that reaches in from the right edge of the frame (the person is not shown, only the hand and sleeve of a dark hooded jacket). Minjae looks unsure.
2. Top-right: the grandmother standing at a bank ATM machine (no logo, blank gray screen), phone held to her ear with one hand, pressing buttons with the other, worried and hurried.
3. Bottom-left: the hooded silhouette seen from BEHIND standing at an ATM, holding Minjae's blank card, taking out a small stack of plain banknotes (no numbers, no faces on the notes). Face never visible. Calm, not scary.
4. Bottom-right: Minjae looking at his phone (blank gray screen) with a sad, surprised face, and next to him a large blank card with a big padlock over it, meaning "the card is blocked".

Landscape 1536x1024. Equal sized cells, ample empty space between cells.
```

쓰는 곳: 2장 순서판(step_lend → step_send → step_withdraw → step_blocked). 다 단계 2칸은 step_lend, step_blocked만 써요.

---

## 시트 7. 빌려주면 생기는 일 1×3 (시트 2·5 첨부)

4장에서 딥페이커 메시지가 올 때마다 한 장씩 나오는 장면 카드예요. 2장에서 민재에게 실제로 일어난 일이에요.

```
A 1x3 sheet in the same ink comic style, using the SAME boy Minjae and the SAME mother (short wavy hair, glasses, coral-pink cardigan) from the attached sheets.

Background: fully transparent (or solid flat green #00FF00). No text, no letters, no numbers, no logos, no grid lines, no cast shadows.

1. Left: Minjae and his mother sitting side by side on a waiting bench at a bank, holding a small blank number ticket, both looking a little tired and worried. A plain counter in the background, no signs.
2. Center: an open bank passbook (blank pages, no writing) with a few gold coins flying INTO it from the left and the same coins flying OUT of it to the right, with simple curved arrows, meaning "someone else's money came in and went out".
3. Right: Minjae's mother at home answering a cordless home phone, serious and attentive face, and a small police officer's cap floating beside the phone (meaning "the police called"). Not frightening.

Landscape 1536x1024, three equal panels with empty space between.
```

쓰는 곳: 4장 '빌려주면 생기는 일' 카드(res_bank, res_money, res_police_call)

---

## 시트 8. 아이콘 4×4

3장 물건 나누기, 2장 확인 문제, 4장 보기에 써요. 하나만 보고도 뜻을 알 수 있게 크고 단순하게.

```
A 4x4 grid of 16 simple icons, same ink comic style (bold black outlines, flat colors, light halftone), each icon centered in its own cell with plenty of empty space, all the same size.

Background: fully transparent (or solid flat green #00FF00). No text, no letters, no numbers, no logos, no grid lines, no shadows.

Row 1 (things you may lend): (1) a yellow pencil, (2) a pink eraser, (3) a closed picture book with a plain cover, (4) a folded blue umbrella.
Row 2 (things you must not lend): (5) a blank plastic bank card (no text, no numbers), (6) a smartphone with a plain gray screen, (7) a game controller with a small closed padlock on it (meaning a game password), (8) a closed bank passbook (blank cover).
Row 3: (9) a blank sign-up form on a clipboard with a pen and a small name tag (no writing, meaning "signing up with my name"), (10) a woven basket, (11) a cardboard delivery box with tape (no labels), (12) two banknotes and a coin (plain, no numbers, no faces).
Row 4: (13) a police officer's cap, (14) a group of four simple people silhouettes standing together (meaning "everyone does it"), (15) a gift box with a ribbon, (16) a chat bubble going into a trash can (meaning "delete the chat").

Landscape 1536x1536. Equal cells, ample empty space between icons.
```

파일 이름: ic4_pencil, ic4_eraser, ic4_book, ic4_umbrella / ic4_card, ic4_phone, ic4_game_pw, ic4_bankbook / ic4_signup, ic4_basket, ic4_package, ic4_money / ic4_police, ic4_crowd, ic4_gift, ic4_delete

쓰는 곳: 3장 물건 10개와 바구니, 1장 '뭘 준대?'(ic4_money), 2장 확인 문제 '바로 잡히니까'(ic4_police), 4장 수상한 말 '다들 해'(ic4_crowd)·'아이템 줄게'(ic4_gift)·택배(ic4_package)·'대화 지우기'(ic4_delete).

---

## 시트 9. 엔딩 1×2 (시트 1·2·5 첨부)

```
A 1x2 sheet in the same ink comic style, using the SAME girl Narae, the SAME boy Minjae and the SAME mother of Minjae from the attached sheets.

Background: fully transparent (or solid flat green #00FF00). No text, no labels, no logos, no grid lines, no cast shadows. All screens and cards are blank.

1. Left: at a bank counter, Minjae happily receiving a NEW blank plastic card from a friendly bank clerk's hand (only the hand and sleeve of the clerk shown), his mother standing behind him smiling with a hand on his shoulder.
2. Right: at home on a sofa, Narae and her mother (a Korean woman in her early 40s with a long low ponytail and a navy cardigan, clearly different from Minjae's mother) looking at Narae's phone together, Narae pressing a button with a determined smile, her mother nodding proudly.

Warm and cozy. Landscape 1536x1024, two equal halves with empty space between.
```

쓰는 곳: 엔딩 1·2컷(end_newcard), 3·4컷(end_report)

---

## 시트 10. 빌려주지 않아요 배지 (기존 배지 다섯 첨부)

엔딩 배지예요. `badge_stop`, `badge_find`, `badge_protect`, `badge_ask`, `badge_check` 다섯 장을 함께 첨부해 주세요.

```
A single badge icon in EXACTLY the same design as the attached badges: a golden-yellow five-pointed star with a thick dark navy outline and rounded points, and a cream-colored circle in the center with a dark navy outline. Same proportions, same line thickness, same flat colors and soft shading as the attached badges.

Inside the cream circle: one simple blank plastic card, tilted slightly, filled in muted blue (#4A6FA5) with a dark navy outline, and a small closed padlock in muted red (#C8554B) hanging on its lower right corner. Nothing else inside the circle.

Background: fully transparent (or solid flat green #00FF00). No text, no letters, no numbers, no ribbon, no sparkles, no cast shadows.
Square 1024x1024, the badge centered with a little empty space around it.
```

파일 이름: badge_nolend. 쓰는 곳: 엔딩 배지, 사건 파일 고르기의 No.04 완료 표시, 수료증(배지 다섯 개를 모아 코드로 그려요).

---

## 다시 쓰는 그림 (만들지 않아요)
- 탐정 둘(hero_*, hero2_*), 반장님(chief_*), 사무소 배경(bg_office_*), 상징 넷(symbol_*: 멈춰요, 어른에게, 비밀 상자, 이상해요), 압정·붉은 실, 수첩, 돋보기, AAC.
- 6장 증거 카드: 사건 01 택배 문자 화면(코드), 사건 02 운영자 실루엣, 사건 03 '처음 보는 번호' 통화 화면(코드).
- 4장 수상한 말 '비밀로 해'는 `ic_secret`, '같이 놀자'는 `ic3_game`을 다시 써요.
