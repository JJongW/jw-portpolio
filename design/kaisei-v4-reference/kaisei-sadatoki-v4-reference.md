# KAISEI SADATOKI Portfolio V4 — 디자인/인터랙션 레퍼런스

> 출처: https://kaiseisadatoki-v4.vercel.app/ (2026-08-16 실측)
> 측정 환경: Chrome, viewport 1920×995, DPR 2
> 스크린샷: `./refs/01~09*.jpg`

---

## 0. 한 줄 요약

**단 2색(버밀리언 × 크림) + 장식적 디스플레이 세리프 + 전면 필름 그레인**으로 밀어붙인 일본식 에디토리얼 포트폴리오.
UMANO가 "스크롤 = 타임라인"이라면, 이쪽은 **"페이지 = 지면(紙面)"**. 여백을 과감하게 비우고 큰 타입과 사진 한 장으로 화면을 구성한다.

기술 스택 (실측)
- **Astro** + `ClientRouter`(View Transitions) → **멀티페이지 구조**, 전환은 부드럽게 스왑
- **GSAP** (`window.gsapVersions` 확인). Lenis 같은 스무스 스크롤 라이브러리는 **없음**(네이티브 스크롤)
- 텍스트/요소 등장은 `.ink-anim` 클래스 하나로 통일 (opacity 0 → 1)
- 전역 `<canvas id="canvas">`로 **매 프레임 그려지는 필름 그레인**
- CSS 총 6KB. 유틸리티 클래스 + BEM 혼합(`.l-wrapper`, `.c-textloop`, `.p-about-info__...`)

페이지: `/` (Top) · `/about` · `/service` · `/work` · `/contact`

---

## 1. 디자인 토큰

### 1.1 컬러 — 딱 3개

```css
--cream:      #fffdf1;  /* body 배경 */
--vermillion: #e56a44;  /* 텍스트·선·아이콘 전부. body의 기본 color */
--sand:       #e1dbc3;  /* 일본어 워터마크 전용 (opacity .6로 더 죽임) */
```

```css
body{ background-color:#fffdf1; color:#e56a44; }
```

- 텍스트 컬러를 `body`에 한 번만 선언하고 **전부 상속**시킨다. 검정·회색이 아예 없음.
- 반전 구간(풀블리드 사진 위)에서만 `#fffdf1` 텍스트를 얹는다.
- 이미지는 필터 없음(`filter:none`, `object-fit:cover`) — 사진 원본의 색이 유일한 "제4의 색".

### 1.2 폰트

| 용도 | 폰트 | 비고 |
|---|---|---|
| 디스플레이 (영문 대제목) | **The Night Watch** (self-host woff2) | 장식적 디스플레이 세리프. 사이트의 얼굴 |
| 일본어 워터마크 | **Zen Old Mincho** 400 | `自己紹介 / 提供物 / 連絡先` 등 |
| 본문·UI 전부 | **Inter** (variable 100–900, 기본 500) | |

### 1.3 타이포 스케일 — 전부 `clamp()` 유동형

CSS 원문 그대로:

```css
.text-7xl{ font-size:clamp(4rem, 2.5915rem + 6.0094vw, 8rem);
           line-height:1; font-family:"Zen Old Mincho",serif;
           font-weight:500; color:#e1dbc3 }          /* 일본어 워터마크 */

.text-6xl{ font-size:clamp(3.5rem, 2.7277rem + 3.2952vw, 8rem);
           letter-spacing:-.02em; line-height:1;
           font-family:"The Night Watch",serif }      /* 페이지 대제목 */

.text-3xl{ font-size:clamp(2rem, 1.8239rem + .7512vw, 2.5rem);   letter-spacing:-.02em; line-height:1.2 }
.text-lg { font-size:clamp(.875rem, .787rem + .3756vw, 1.125rem); letter-spacing:-.02em; line-height:1.2 }
.text-base{font-size:clamp(.8125rem,.7685rem + .1878vw,.9375rem); letter-spacing:-.02em; line-height:1.2 }
.text-sm { font-size:clamp(.75rem, .706rem + .1878vw, .875rem);   letter-spacing:-.02em; line-height:1.2 }
.text-xs { font-size:clamp(.625rem, .583rem + .1878vw, .75rem);   letter-spacing:-.02em; line-height:1.2 }
```

실측 (1920 기준)
- 페이지 대제목(`SERVICE`, `CONTACT`, 홈 로고): **106.9px / line-height 1.0 / -0.02em**
- 일본어 워터마크: **128px**, `#e1dbc3`, opacity **0.6**
- 푸터 `THANKYOU`: **~276px** (화면 폭을 거의 채움)
- About 나이 숫자 `23`: **311px** (`.js-age` — 카운트업 대상)
- 본문/라벨: 13–16px

**규칙**: `line-height`를 리셋 CSS에서 전역 `1`로 깔고, 본문 클래스에서만 1.2로 올린다. letter-spacing은 전 사이즈 `-0.02em` 고정(라벨만 -0.03em).

### 1.4 레이아웃

```css
.l-wrapper{ padding-inline: clamp(16px, 2.27px + 3.661vw, 96px) }   /* 좌우 96px @1920 */
.header   { padding-top: clamp(24px,18.366px + 1.502vw,40px);
            padding-inline: clamp(16px,7.549px + 2.254vw,40px);
            display:flex; justify-content:space-between }
.page-header__wrapper{ padding: 48px 0 64px }
@media(min-width:1024px){ .page-header__wrapper{ padding: 72px 0 80px } }
```

- **max-width 컨테이너 없음.** 좌우 패딩만으로 잡고 요소는 화면 끝까지 간다 → 여백감이 큼
- 구분선: `border-bottom: 1px dashed #e56a44` (점선 = 지면 느낌의 핵심 디테일)
- 브레이크포인트는 **1024px 하나만** 사용

---

## 2. 전역 장치

### 2.1 커스텀 커서 (`.pointer`)

```css
.pointer{ position:fixed; width:50px; height:50px; border-radius:50%;
          border:1px solid #e56a44; pointer-events:none; z-index:9999;
          display:none }                     /* JS가 데스크톱에서만 켬 */
.pointer__dot{ position:absolute; top:50%; left:50%;
               transform:translate(-50%,-50%);
               width:6px; height:6px; border-radius:50%;
               background-color:#e56a44 }
```

- 50px 링 + 6px 점의 **2단 구조**. 링이 마우스를 지연 추종하고 점은 즉시 따라오는 전형적 패턴
- UMANO(8px 점 하나)와 비교하면 훨씬 "존재감 있는" 커서

### 2.2 필름 그레인 (canvas)

```css
#canvas{ position:fixed; inset:0; pointer-events:none }
```

실측: 1920×995 캔버스에 **검정(0,0,0) + 알파 0~25 랜덤 픽셀**을 깔고 **매 프레임 다시 그린다**(프레임 간 값이 바뀜) → 정지 이미지가 아니라 **살아 움직이는 그레인**.

```js
const ctx = canvas.getContext('2d')
function draw(){
  const img = ctx.createImageData(canvas.width, canvas.height)
  const d = img.data
  for(let i=0;i<d.length;i+=4){ d[i]=d[i+1]=d[i+2]=0; d[i+3]=Math.random()*25 }
  ctx.putImageData(img,0,0)
  requestAnimationFrame(draw)
}
```
> 성능이 걱정되면 작은 타일(256×256)을 만들어 `repeat`으로 채우고 프레임마다 오프셋만 바꾸는 방식으로 대체.

### 2.3 텍스트 마스크 리빌

```css
.text-wrapper{ display:inline-block; overflow:hidden }
.text-inner  { display:inline-block }        /* GSAP이 y:100% → 0 */
.ink-anim    { opacity:0 }                   /* GSAP이 → 1 */
```

- **등장 애니메이션은 이 2종류가 전부.** 마스크 슬라이드업 + 페이드인.
- 실측: 페이지 진입 후 `.ink-anim` opacity 0 → 1 이 **약 350–450ms**에 걸쳐 (요소별 stagger) 진행
- 한 페이지에 `.ink-anim`이 12개 내외 — 헤더 로고, 네비 각 항목, 제목, 라벨, 스크롤 표시까지 전부 개별 대상

### 2.4 상단 텍스트 루프 (홈 전용)

```css
.c-textloop{ display:flex; overflow:hidden; background-color:#e56a44;
             padding:12px 0; color:#fffdf1; font-weight:400 }
.c-textloop__container{ display:flex; gap:16px; padding:0 6px }
.c-textloop span{ white-space:nowrap }
```

- 문구 `I'm available and open to international work.` 반복
- CSS 키프레임이 아니라 **GSAP이 `translateX`를 계속 갱신**(실측 `matrix(1,0,0,1,-1178,0)`) → 속도/방향 제어가 쉬움
- 바 높이 ≈ 41px

### 2.5 헤더 & 네비 호버

```css
.header__list{ display:flex; gap:32px }              /* ≥1024 */
.header__list-link{ display:flex; gap:4px }
.header__list-hover{ opacity:0; transition:opacity .3s ease-in-out }
.header__list-link:hover .header__list-hover{ opacity:1 }
```

- 링크 옆에 숨은 요소(인덱스 번호/기호)가 호버 시 페이드인. **밑줄·색변화 없음** → 절제된 호버
- 모바일은 햄버거(`.header__menu`), 데스크톱에선 `display:none`

### 2.6 페이지 전환 (Astro View Transitions)

- `ClientRouter` 사용 → 링크 클릭 시 **URL·DOM 즉시 스왑**(약 100ms), 이어서 새 페이지의 `.ink-anim`이 페이드인
- 즉, 전환 자체엔 커튼/오버레이가 없고 **"내용이 다시 잉크로 찍히는"** 인상만 준다
- 스크롤은 상단으로 리셋

---

## 3. 페이지별 구성

### 3.1 `/` Top — `refs/01`

전체가 **1화면(스크롤 없음)**. 지면 레이아웃 그 자체.

```
[상단]  좌상단 커서 링 / 폭 전체 오렌지 텍스트 루프 바
[중앙]  KAISEISADATOKI  (The Night Watch, ~107px, 좌측 정렬)
        WEB DESIGN & DEVELOPMENT / Based in Japan   (Inter 16, 2줄)
        (여백)
        소개 문단 4줄 (Inter 14, 최대 폭 ~340px)
[우측]  세로 텍스트 Instagram / LinkedIn (writing-mode 세로)
[하단]  Version: Portfolio-V4 | Local Time: Iwate, Japan 0 13 | [Menu] 01 About 02 Service 03 Work 04 Contact | ○ Next Page
```

- **Local Time이 실시간으로 갱신**되고 콜론이 `blink` 애니메이션(1s infinite)으로 깜빡임
- 하단 메뉴는 `01~04` 넘버링 + 라벨의 2열 그리드
- 우하단 `○ Next Page` = 원형 아웃라인 버튼 + 라벨 (사이트 공통 버튼 언어)

### 3.2 페이지 헤더(About/Service/Work/Contact 공통) — `refs/02`, `refs/05`, `refs/08`

```
.page-header
  ├ 일본어 워터마크(우측 정렬, Zen Old Mincho 128px, #e1dbc3 · opacity .6)
  ├ 영문 대제목 (The Night Watch ~107px, 좌측, 1~3줄)
  ├ 라벨 (About me / What I can do / Get in touch — Inter 14)
  ├ "Scroll" 표시 (우측 하단, 세로로 무한 루프하는 텍스트 2벌)
  └ 1px dashed #e56a44 구분선
```

- 워터마크는 **우상단, 제목은 좌측** → 대각선 긴장감
- `Scroll` 은 같은 텍스트 2개를 `translateY`로 순환시켜 위로 흐르게 함 (실측 두 벌이 +10.6px / −12.9px 로 어긋나 있음)

### 3.3 `/about` — `refs/02` ~ `refs/04` (문서 높이 3,778px)

1. 페이지 헤더 — `I'm front-end developer & designer` / 워터마크 `自己紹介`
2. **INFO** 블록 — 좌측 사진(수상 트로피/포스터), 우측에 초대형 숫자 `23`(311px)과 `[Age]` 라벨
   - 2열 정보 그리드: `[Profile]` / `[Stack]` / `[Award]` / `[Language]`
   - 라벨은 `[대괄호]` 표기 — 사이트 전체의 라벨 규칙
   - `.js-age` → 숫자 카운트업 연출 대상
3. **APPROACH** — 풀블리드 사진(콘크리트/명함) 위에 흰 텍스트. 제목은 The Night Watch, 항목 3개
   - `Communication` / `Precision` / `Exploration` — Inter 40/48 + 본문 15
4. 푸터

> 색 반전 구간을 "배경 사진"으로 만드는 게 이 사이트의 유일한 톤 브레이크. 별도 다크 컬러를 도입하지 않는다.

### 3.4 `/service` — `refs/05`, `refs/06` (3,744px)

- 워터마크 `提供物`
- 항목 3개를 **좌 `[01]` 번호 · 중앙 영문 타이틀 · 우 이미지 + 설명** 3열로 반복
  - `[01] DESIGN` `画面設計` / `[02] DEVELOPMENT` `機能実装` / `[03] MOTION`
  - 각 항목마다 **일본어 워터마크가 한 번 더** 배경으로 깔림(`#e1dbc3`)
- 이미지는 우측 정렬 고정 폭, 설명문은 이미지 바로 아래

### 3.5 `/work` — `refs/07` (3,678px)

- 케이스 리스트: 좌측 텍스트 / 우측 이미지 2열
- 각 항목: 제목(Inter 40) · 설명 3줄 · 메타 3열(`Year` / `Stack` / `Role`) · `○ Launch Website` 원형 버튼
- 예: `NOOTSPACES` (2026 / Astro / Design & Development), `Business Card` (2026 / — / Design)

### 3.6 `/contact` — `refs/08`, `refs/09` (1,974px)

- 워터마크 `連絡先`, 제목 `CONTACT`, 라벨 `Get in touch`
- 좌: 인물 사진 / 우: 인사 문단 + `[Mail]` + `[Social]`
- 사진 위에 일본어 카피 `お仕事承っております`를 **반투명으로 오버랩**
- 최하단: **초대형 `THANKYOU`** (The Night Watch ~276px, 화면 폭 꽉 참). 스크롤로 뷰포트에 들어올 때 나타남

### 3.7 공통 푸터

```
[Menu] Top/About/Service/Work/Contact   [Social] LinkedIn/Instagram/Awwwards   [Mail] k25ts09@outlook.jp
[Credit] Design & Development by Kaisei
```

- 우측 3열 정렬, 왼쪽 절반은 **의도적으로 비움**
- 아래에 초대형 워터마크 타입 (`THANKYOU`)

---

## 4. 재현 체크리스트

1. **색은 2개만.** 배경 `#fffdf1` / 전경 `#e56a44`. `body`에 color를 걸고 전부 상속시킨다.
2. **모든 폰트 사이즈는 `clamp()`**, letter-spacing `-0.02em`, line-height 전역 리셋 1 → 본문만 1.2.
3. 디스플레이 세리프는 **크게, 그리고 한 페이지에 한두 번만**. 나머지는 전부 Inter 13–16px.
4. 일본어(또는 제2언어) 텍스트를 **워터마크 레이어**로 쓴다 — `#e1dbc3`, opacity .6, 우측 정렬.
5. 구분은 선으로: `1px dashed`. 박스·카드·그림자·라운드를 **쓰지 않는다**(라운드는 원형 버튼과 커서뿐).
6. 등장 연출은 `.ink-anim`(fade) + `.text-wrapper/.text-inner`(mask slide) **두 가지로 통일**, 350–450ms stagger.
7. 전역 캔버스 필름 그레인(알파 0–25, 매 프레임 재생성)을 깐다. 이게 없으면 그냥 평범한 미니멀 사이트가 된다.
8. 커서는 50px 링 + 6px 점, `pointer-events:none`, 데스크톱에서만.
9. 여백을 두려워하지 말 것. 홈은 한 화면, 푸터 좌측 절반은 비어 있다.

---

## 5. 스니펫

### 5.1 유동 타이포 유틸

```css
:root{ --cream:#fffdf1; --vermillion:#e56a44; --sand:#e1dbc3 }
*{ line-height:1 }
body{ background:var(--cream); color:var(--vermillion);
      font-family:Inter,sans-serif; font-weight:500; font-size:16px }
.display{ font-family:"The Night Watch",serif;
          font-size:clamp(3.5rem, 2.7277rem + 3.2952vw, 8rem);
          letter-spacing:-.02em; line-height:1 }
.jp-watermark{ font-family:"Zen Old Mincho",serif;
          font-size:clamp(4rem, 2.5915rem + 6.0094vw, 8rem);
          color:var(--sand); opacity:.6; line-height:1; text-align:right }
.divider{ border-bottom:1px dashed var(--vermillion) }
```

### 5.2 등장 애니메이션 (GSAP)

```js
gsap.utils.toArray('.ink-anim').forEach((el,i)=>{
  gsap.to(el,{ opacity:1, duration:.45, ease:'power2.out', delay:i*0.04,
    scrollTrigger:{ trigger:el, start:'top 85%' } })
})
gsap.utils.toArray('.text-wrapper').forEach(w=>{
  gsap.from(w.querySelector('.text-inner'),
    { yPercent:110, duration:.9, ease:'expo.out',
      scrollTrigger:{ trigger:w, start:'top 85%' } })
})
```

### 5.3 커서

```js
const ring = document.querySelector('.pointer')
let x=0,y=0,rx=0,ry=0
addEventListener('mousemove',e=>{ x=e.clientX; y=e.clientY })
;(function loop(){ rx+=(x-rx)*0.15; ry+=(y-ry)*0.15
  ring.style.transform=`translate(${rx-25}px,${ry-25}px)`
  requestAnimationFrame(loop) })()
if (matchMedia('(min-width:1024px)').matches) ring.style.display='block'
```

### 5.4 텍스트 루프 바

```js
const track = document.querySelector('.c-textloop__container')
let off=0
gsap.ticker.add(()=>{ off=(off-1.2)%(track.scrollWidth/2)
  gsap.set(track,{ x:off }) })
// span을 2벌 복제해서 이어붙여 둘 것
```

---

## 6. 그대로 베끼면 안 되는 것

- **The Night Watch** 는 디스플레이 세리프 라이선스 폰트. 대체 후보: Bodoni Moda, Playfair Display, Ogg(유료), Editorial New(유료). 이 사이트 인상의 절반은 이 폰트에서 나오므로 대체 선정에 시간을 쓸 것.
- Zen Old Mincho는 Google Fonts(무료) — 그대로 사용 가능.
- 사진(인물·수상 포스터·명함)은 전부 본인 저작물. 구조만 참고.
- 버밀리언 `#e56a44` × 크림 `#fffdf1` 조합은 특징이 강하다. 그대로 쓰면 "따라 했다"가 바로 보이므로 **색상값은 프로젝트 브랜드로 치환**하고, "2색 + 워터마크색" 이라는 **구조만** 가져올 것.

---

## 7. UMANO와 비교 (같은 폴더의 다른 레퍼런스)

| | UMANO | KAISEI V4 |
|---|---|---|
| 구조 | 원페이지 13,000px | 5페이지, 각 1–4천px |
| 스크롤 | Lenis + sticky pin 스크러빙 | 네이티브 + GSAP ScrollTrigger 등장 연출만 |
| 색 | 오렌지/잉크/페이퍼 3톤 + 베이지 카드 | **2색 + 워터마크색** |
| 타입 | 세리프(제목) × Inter(본문) | 동일 구조지만 디스플레이가 훨씬 장식적 |
| 질감 | 노이즈 PNG opacity .02 | **캔버스 실시간 그레인 (알파 0–25)** |
| 커서 | 8px 점 | 50px 링 + 6px 점 |
| 인상 | 프로덕트/서비스 세일즈 | 지면/작품집 |

두 사이트를 섞는다면: **KAISEI의 지면 감각(2색·워터마크·점선·그레인) + UMANO의 스크롤 스크러빙**이 자연스러운 조합.

---

## 8. 스크린샷 인덱스

| 파일 | 내용 |
|---|---|
| `refs/01-home.jpg` | 홈 1화면(텍스트 루프 바, 로고, 하단 메타) |
| `refs/02-about-hero.jpg` | About 페이지 헤더 + 워터마크 `自己紹介` |
| `refs/03-about-info.jpg` | INFO 블록, 초대형 `23`, 2열 정보 그리드 |
| `refs/04-about-approach.jpg` | 풀블리드 사진 위 흰 텍스트 APPROACH |
| `refs/05-service-hero.jpg` | Service 헤더 + `[01] DESIGN` 3열 구성 |
| `refs/06-service-items.jpg` | 항목 반복, 일본어 배경 워터마크 |
| `refs/07-work.jpg` | Work 케이스 리스트 + 원형 버튼 |
| `refs/08-contact.jpg` | Contact 헤더 + 사진 위 일본어 오버랩 |
| `refs/09-footer-thankyou.jpg` | 초대형 `THANKYOU` 푸터 |
