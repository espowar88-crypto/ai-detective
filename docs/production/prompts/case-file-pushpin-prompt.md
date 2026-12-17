# 케이스 파일 · 압정 그림 프롬프트 (붉은 실 정리판용)

한 번에 시트 1장으로 만들어요. 받으면 Claude가 칸별로 잘라 투명 PNG(WebP)로 정리해요.
실과 그림자는 코드로 그리니까, 그림에는 **그림자를 넣지 말아 주세요.**

## 프롬프트 (그대로 붙여 넣기)

```
A sprite sheet of 4 push pins (thumbtacks) for a detective case board, arranged in a 2x2 grid, each pin centered in its own square cell with generous empty space around it.

Style: same as the previous character sheets — bold black ink outlines, flat colors with light halftone dot shading, comic / graphic-novel look. Not photorealistic.

Background: solid flat magenta #FF00FF everywhere (or fully transparent). No paper, no board, no table, no cast shadow on the background, no text, no labels, no grid lines.

Camera: slightly above, three-quarter top view, as if the pin is pushed into a board we are looking at from the front. The round head faces the viewer; only a short bit of the metal needle shows at the bottom-left, going into the board.

Cells:
1. Top-left: red pin (#C8554B), round dome head with a small white shine at the upper-left.
2. Top-right: the same red pin, tilted about 15 degrees to the right.
3. Bottom-left: mustard yellow pin (#D9A43A), same shape.
4. Bottom-right: off-white / cream pin (#F1EEE6), same shape.

All four pins the same size, about 40% of the cell width. Clean edges so they can be cut out easily.
```

## 쓰는 곳
- 빨간 압정: 단서 사진과 가운데 문자를 꽂는 기본 압정.
- 노란 압정: "지금 고른 단서" 표시(선택 상태).
- 흰 압정: 아직 잇지 않은 자리, 또는 '어른에게' 카드.
- 기울어진 빨간 압정: 같은 압정만 반복돼 보이지 않게 섞어 써요.

## 파일 이름 (보내 주실 때 상관없음, Claude가 이렇게 정리해요)
`pin_red.webp`, `pin_red_tilt.webp`, `pin_yellow.webp`, `pin_cream.webp`
