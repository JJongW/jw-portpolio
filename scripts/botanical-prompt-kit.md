# Botanical Asset — 이미지 AI 프롬프트 키트

목표: "melting" 나무 같은 **느슨한 디지털 과슈 손그림** 결로, 포폴에 쓸 식물 모티프 세트를 뽑는다.
핵심 규칙 두 가지 —
1. 아래 **STYLE 블록을 모든 프롬프트에 그대로 붙인다** (결을 고정).
2. **① 나무(히어로)를 먼저 확정** → 그 이미지를 **스타일 레퍼런스로 재사용**해 나머지를 뽑는다. 그래야 세트가 통일된다.

---

## 0. 팔레트 (프롬프트에 그대로 넣어도 됨)

```
cream paper #F1EAD9 · forest #2F5D34 · leaf #4E7D3A · light green #6F9B47 · sage #A7C079
burnt orange #E0722C · tangerine #EF9A3D · apricot #F4B85A · yellow center #F2CF6B
powder blue accent #9EC9DB · warm brown #8A5E35
```

---

## 1. STYLE 블록 (모든 프롬프트 끝에 붙이기)

**영문 (권장 — 대부분의 이미지 AI가 영어에 강함):**
```
Loose hand-painted digital gouache illustration. Soft dry-brush strokes and gentle
stippled texture, visible brush dabs, absolutely no outlines. Slightly naive yet
refined, cozy storybook mood. Muted warm palette: burnt orange and soft tangerine,
layered sage-to-forest greens, a few tiny powder-blue leaf accents, warm brown.
Painted on a warm off-white cream watercolor-paper background with subtle paper grain.
Minimal composition — the subject is small and sits in a large field of empty negative
space. Calm, editorial, artisanal. NOT vector, not flat, not 3D, not a photo,
no outline, no lettering.
```
**한글 버전 (한국형 툴/카카오 등에):**
```
느슨한 손그림 디지털 과슈 일러스트. 마른 붓질과 은은한 스티플 질감, 붓 자국이 보이고
윤곽선은 전혀 없음. 약간 서툰 듯 우아한, 아늑한 그림책 무드. 뮤트한 따뜻한 팔레트 —
번트 오렌지·부드러운 귤색, 세이지에서 짙은 초록으로 겹친 잎, 아주 작은 파우더 블루 포인트,
따뜻한 갈색. 따뜻한 크림색 수채 종이(미세한 결) 위에 그림. 미니멀한 구도 — 대상은 작고
넓은 여백 한가운데에 놓임. 차분하고 편집적이고 손맛 나는. 벡터·플랫·3D·사진 아님, 윤곽선·글자 없음.
```

---

## 2. 에셋별 프롬프트 (STYLE 블록을 뒤에 붙여 사용)

### ① 오렌지 나무 — HERO (제일 먼저 확정)
```
A single small orange tree. A soft rounded canopy built from layered loose green
brush-dabs, scattered with a few small orange fruits and two or three tiny
powder-blue leaf accents. A slender warm-brown trunk. The whole tree is small and
floats near the center of a large empty cream page. [+ STYLE 블록]
비율: 4:5 (세로)
```

### ② 꽃 가지 — 섹션 구분/스팟
```
A delicate sprig of small orange blossoms on one thin curving green stem with a few
little leaves. Airy and loose, painted small at the center of a cream page with lots
of empty space around it. [+ STYLE 블록]
비율: 3:4 (세로)
```

### ③ 작은 잎 가지 — 악센트/불릿
```
A single slender leafy twig with a few soft green leaves, very minimal, painted small
and centered on a cream paper background with generous empty space. [+ STYLE 블록]
비율: 1:1
```

### ④ 한 송이 — 작은 마크
```
One tiny orange flower with a soft yellow center and two small green leaves, painted
very small, centered, surrounded by wide empty cream space. [+ STYLE 블록]
비율: 1:1
```

### ⑤ 늘어진 덩굴 — 프레이밍/여백 장식
```
A long thin trailing vine curving gently downward, with sparse tiny orange flowers
and small leaves along it. Delicate, painted along one side of a tall cream page with
lots of empty space. [+ STYLE 블록]
비율: 2:3 (세로)
```

---

## 3. 툴별 사용법

### Midjourney (v6/v7)
- 프롬프트 뒤에 파라미터: `--ar 4:5 --style raw --no outline vector text`
- **일관성**: 나무를 먼저 뽑고, 그 이미지 URL을 스타일 레퍼런스로 → `--sref <이미지URL>` 를 ②③④⑤에 붙이면 같은 붓결로 나옴.
- ⚠️ 미드저니는 투명 배경이 안 됨 → 크림 종이 배경 그대로 두면 돼요(어차피 이 결과 맞음). 잘라내야 하면 제가 처리.

### ChatGPT / DALL·E 3
- STYLE 블록 + 에셋 문장을 그대로 붙여넣기.
- **투명 배경 원하면** 끝에 `Isolated subject on a transparent background, PNG.` 추가. (크림 종이 결을 살리려면 빼고 종이 배경으로.)
- **일관성**: 나무를 먼저 만든 뒤, 다음 요청에 "**앞 이미지와 정확히 같은 붓질·팔레트·종이 결로**, 이번엔 [꽃 가지]" 라고 이어서 요청.

### Gemini / Imagen
- 위와 동일. 투명 배경 지원이 좋아 `isolated on transparent background` 잘 먹혀요.
- 나무 이미지를 첨부하고 "이 스타일 유지하며 [다음 모티프]" 로 이어가면 세트가 맞음.

---

## 4. 뽑을 때 체크리스트
- [ ] 배경: **크림 종이** 또는 **투명** 중 하나로 통일 (섞지 말기)
- [ ] 5개 모두 **같은 붓결·팔레트** (히어로를 레퍼런스로)
- [ ] 각 모티프는 **작게 + 여백 넉넉히** (꽉 채우지 말 것)
- [ ] 글자·윤곽선 없음
- [ ] 해상도: 가능한 크게 (2048px+ 권장)

## 5. 뽑고 나서
파일명은 `tree / sprig / leaf / bloom / vine` 로 저장해서 **여기 채팅에 올리거나 Roam 폴더에 넣어**주세요.
그럼 제가 — 팔레트 미세 통일, 종이 위 합성, 여백 배치, 은은한 모션(스크롤에 살짝 흔들리는 잎 등), 그리고 이 결로 **포폴 전체를 다시** — 전부 맡을게요.

---

## 6. 더 다양하게 뽑는 법 — 변주 시스템

**원리: STYLE는 고정, 변수만 바꾼다.** 아래 메뉴에서 골라 조합하면 결은 한 세트로 유지되면서 모양만 확 다양해진다.

### 변수 메뉴 (골라서 문장에 끼워넣기)
| 변수 | 옵션 |
|---|---|
| **종류** | orange tree · olive tree · lemon tree · eucalyptus · fern · lavender · wildflower sprig · wisteria vine · ginkgo · pine · clover · single tulip · potted herb · dandelion |
| **실루엣** | round canopy · tall & slender · windswept leaning · sparse & airy · lush & full · weeping/cascading · spreading wide · tiny bonsai |
| **잎 밀도·수** | just 3 leaves · sparse · lightly leafed · densely layered · bare with a few buds |
| **꽃 수** | no flowers · a single bloom · a few blossoms · abundant tiny flowers |
| **구도** | centered · off to one side · anchored at the bottom · trailing from the top corner · in a small ceramic pot |
| **팔레트 포인트** (초록·오렌지 베이스는 유지) | + coral · + mustard · + dusty pink · + terracotta |

**조합 예:** `a tall slender olive tree, sparse airy leaves, no flowers, placed off to one side` + STYLE 블록.

### 툴별 "한 번에 많이" 기법
- **미드저니 — 순열 프롬프트**: 중괄호로 조합을 한 방에 폭발시킴
  ```
  a small {orange, olive, lemon} tree, {sparse, lush} canopy, {centered, leaning} --ar 4:5 --chaos 25
  ```
  `--chaos 10~40` ↑ 일수록 구도·모양 다양성 ↑. 결과에서 🔄(재생성)·V1~V4(변주), 시드 바꾸면 또 달라짐.
- **ChatGPT · Gemini**: "이 스타일 유지하면서 **서로 다른 나무 6종**을 각각 모양·잎 수·구도 다르게 한 번에 만들어줘" → 이어서 "더 성기게 / 더 풍성하게 / 잎 3장만 / 왼쪽으로 기울여"로 미세 조정.

### 탐색용 '견본 시트' 프롬프트 (한 이미지에 여러 개)
```
A tidy grid of 9 different tiny plants — various small trees, sprigs, and wildflowers,
each with a different silhouette and leaf density — evenly spaced on one cream page.
[+ STYLE 블록]
--ar 1:1
```
이걸로 잔뜩 뽑아 훑어보고, 마음에 드는 실루엣만 골라 **크게 재생성**하면 효율적이다.
