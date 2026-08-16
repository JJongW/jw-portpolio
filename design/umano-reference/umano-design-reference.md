# UMANO Design Studio — 디자인/인터랙션 레퍼런스

> 출처: https://umanodesign.studio/ (2026-08-16 실측)
> 측정 환경: Chrome, viewport 1920×995, DPR 2, 문서 전체 높이 13,207px
> 이 문서는 "이 사이트의 감성/인터랙션을 재현"하기 위한 구현 스펙이다. 수치는 실제 computed style에서 뽑은 값.
> 스크린샷: `./refs/01~11*.jpg`

---

## 0. 한 줄 요약

크림/오렌지 톤의 **에디토리얼 세리프 + 뉴트럴 산세리프** 조합에, **Lenis 스무스 스크롤 + 스크롤 스크러빙(sticky pin)** 을 전면에 쓴 원페이지 랜딩.
"스크롤 = 타임라인"이라는 구조가 핵심이고, 개별 요소 애니메이션은 절제되어 있다.

기술 스택 (실측)
- React + Vite (단일 번들 `index-*.js` ≈ 133KB, CSS는 4KB뿐 → **스타일 대부분이 JSX inline style**)
- **Lenis** 스무스 스크롤 (`window.lenis` 존재)
- GSAP/Framer Motion **없음**. 스크롤 진행률을 직접 계산해서 transform을 세팅하는 방식
- 전역 노이즈 텍스처 오버레이 + 커스텀 커서

---

## 1. 디자인 토큰

### 1.1 컬러 (`:root` 실제 정의)

```css
:root{
  /* Brand */
  --color-brand:#ff4405;          /* 토큰상 브랜드 */
  --color-brand-hover:#e53d04;
  --color-brand-purple:#6941c6;   /* 미사용에 가까움 */
  --color-brand-section:#53389e;

  /* Text */
  --color-text-primary:#181d27;
  --color-text-secondary:#414651;
  --color-text-tertiary:#535862;
  --color-text-quaternary:#717680;
  --color-text-white:#fff;

  /* Surface */
  --color-bg-primary:#fff;
  --color-bg-secondary:#fafafa;
  --color-border-primary:#d5d7da;
  --color-border-secondary:#e9eaeb;

  /* Status */
  --color-success-bg:#dcfae6; --color-success-text:#067647;
  --color-warning-bg:#fef0c7; --color-warning-text:#b54708;
  --color-error-bg:#fee4e2;   --color-error-text:#b42318;
  --color-info-bg:#eff8ff;    --color-info-text:#175cd3;
}
```

**실제 화면에서 쓰이는 값 (토큰보다 이쪽이 중요)**

| 역할 | 값 | 쓰임 |
|---|---|---|
| Hero 오렌지 | `#ff692e` | 히어로 배경, CTA 버튼, 액티브 nav 링크 |
| 잉크 블랙 | `#0a0d12` | 다크 섹션 배경, 커스텀 커서 점 |
| 히어로 텍스트 | `#140906` | 오렌지 위 헤드라인 (검정이 아니라 **웜 블랙**) |
| 페이지 베이스 | `#f2f3f5` | `body` / 푸터 배경 |
| 카드 베이지 | `#e7e8e6`, `#ede7db` | how-it-works 카드 배경 (카드마다 미묘하게 다름) |
| 섹션 베이지 | `#e7e8e6` | how-it-works 섹션 바닥 |
| Nav pill | `#f0f0f0` | 상단 알약 네비 |
| 본문 회색 | `#535862` | 서브카피 |

> 포인트: **순수 검정(#000)을 안 쓴다.** 웜 블랙(#140906) / 잉크(#0a0d12)로 미묘하게 톤을 준다.

### 1.2 그림자 / 라운드

```css
--shadow-xs:0 1px 2px 0 #0a0d120d;
--shadow-sm:0 1px 3px 0 #0a0d121a, 0 1px 2px 0 #0a0d120f;
--shadow-md:0 4px 8px -2px #0a0d121a, 0 2px 4px -2px #0a0d120f;
--shadow-lg:0 12px 16px 0 #0a0d1214, 0 4px 6px 0 #0a0d1208, 0 2px 2px 0 #0a0d120a;
--shadow-skeuomorphic:0 1px 2px 0 #0a0d120d, inset 0 -2px 0 0 #0a0d120d, inset 0 0 0 1px #0a0d122e;

--radius-sm:6px; --radius-md:8px; --radius-lg:10px;
--radius-xl:12px; --radius-2xl:16px; --radius-full:9999px;
```

실측 라운드 (토큰보다 큰 값들을 실제로 씀)

- 히어로 섹션: `border-radius: 0 0 42px 42px` (아래만 크게 깎임)
- how-it-works 카드: `33px`
- Nav pill: `55px`, CTA 버튼: `43px` (= pill)
- 다크 콘텐츠 블록 하단: 약 40px (푸터 리빌용)

### 1.3 타이포그래피

로드되는 폰트
- **AM Le Cygne** (Noir 700 / Clair 300, `.otf`) — 디스플레이 세리프. **모든 헤드라인**
- **Inter** (400/500/600/700, woff2, latin + latin-ext) — UI, 네비, 라벨, 리스트
- `TWK Lausanne` — CSS엔 지정돼 있으나 **실제로 로드되지 않음** → 폴백. 재현 시 Inter로 통일하거나 대체 그로테스크 사용

실측 스케일 (desktop 1920)

| 요소 | font | size / line-height | weight | letter-spacing |
|---|---|---|---|---|
| H1 히어로 | AM Le Cygne | 72 / 78 | 700 | -1.44px (-0.02em) |
| H2 대형 (Stories of our clients.) | AM Le Cygne | 120 / 114 | 700 | -3.6px (-0.03em) |
| H2 섹션 (Simple and transparent pricing.) | AM Le Cygne | 64 / 64 | 700 | -1.92px (-0.03em) |
| H2 소형 / 스크롤 하이라이트 문단 | AM Le Cygne | 36 / 44 | 700 | -0.72px (-0.02em) |
| H3 카드 타이틀 (Subscription) | AM Le Cygne | 30 / 36 | 700 | 0 |
| 히어로 서브카피 | (TWK→폴백) | 24 / 32 | 600 | -0.24px |
| 본문 | (TWK→폴백) | 18 / 25.2 (1.4) | 500 | -0.18px |
| UI/네비/리스트 | Inter | 16 / 24 | 500–600 | 0 |
| 캡션 | Inter | 14 이하 | 400–500 | 0 |

규칙
- **디스플레이는 전부 세리프 700**, 본문/UI는 전부 산세리프. 중간 웨이트 없음 → 대비가 성격을 만든다.
- 큰 글자일수록 letter-spacing을 -0.02 ~ -0.03em으로 조인다. line-height는 큰 제목에서 **1.0 미만**(120/114 = 0.95).
- `body { font-size:14px; -webkit-font-smoothing:antialiased }`

### 1.4 레이아웃 / 스페이싱

- 콘텐츠 컬럼 `max-width: 768px` (텍스트 섹션), 카드 그리드는 뷰포트 폭 기반
- 섹션 패딩: `96px 32px` (텍스트 섹션), 로고 스트립 `96px 0`
- 푸터 패딩: `40px 40px 48px`
- Nav: `position:fixed; top:16px`, 가운데 정렬, 컨테이너 `z-index:100`

---

## 2. 전역 레이어 구조 (z-index 맵)

```
2147483646  (브라우저 확장 오버레이 — 사이트와 무관)
    99998   커스텀 커서 점       8×8, border-radius 50%, bg #0a0d12,
                                transition: background .2s, opacity .15s
                                transform: translate(x,y) — 마우스를 lerp로 따라감(살짝 지연)
    99997   <canvas> 전체화면    position:fixed, pointer-events:none (대기 상태에선 빈 캔버스)
    99996   노이즈 오버레이      background: url(/noise.png) repeat; opacity:.02;
                                position:fixed; inset:0; pointer-events:none
      100   Nav 컨테이너 (fixed, top:16px)
        1   콘텐츠 래퍼 (relative) — 스크롤되는 본문 전체
        0   footer 래퍼 (position:fixed; bottom:0) — 본문 뒤에 깔려 있다가 드러남
```

- `body`/인터랙션 요소에 `cursor:none` → **네이티브 커서를 숨기고 위 8px 점으로 대체**
- 노이즈 `opacity .02`는 거의 안 보이지만 오렌지/다크 면의 "종이질감"을 만든다. 이 사이트 톤의 숨은 지분이 큼.

---

## 3. 스크롤 시스템

### 3.1 Lenis

```js
import Lenis from 'lenis'
const lenis = new Lenis({ /* 기본값 기반, duration ~1.2, wheelMultiplier 1 */ })
function raf(t){ lenis.raf(t); requestAnimationFrame(raf) }
requestAnimationFrame(raf)
```

- 관성 스크롤이 전체 인상을 좌우한다. **이거 없으면 아래 인터랙션이 전부 뻑뻑하게 느껴짐.**
- 스크롤 진행률은 `position:sticky` 컨테이너 + 부모 섹션 높이로 계산 (ScrollTrigger 미사용)

### 3.2 공통 패턴: sticky pin + progress

```jsx
// 부모: height = 100vh * N  (스크롤 여유)
// 자식: position:sticky; top:0; height:100vh
const p = clamp((scrollY - sectionTop) / (sectionH - vh), 0, 1) // 0→1
```

이 사이트는 이 패턴을 3번 쓴다. 섹션 높이는 아래 표대로 잡혀 있다.

| 섹션 | 문서상 top | 높이 | pin 스크롤 여유 |
|---|---|---|---|
| 스크롤 하이라이트 문단 | 1,433 | 2,488 | 2.5vh |
| `#how-it-works` | 3,921 | 4,975 | 5vh |
| `#clientstories` | 8,896 | 2,488 | 2.5vh |

### 3.3 이징 팔레트 (번들에서 추출)

```
cubic-bezier(0.16, 1, 0.3, 1)     ← expo-out. 폭/위치 변화의 기본값
cubic-bezier(0.76, 0, 0.24, 1)    ← in-out. 큰 전환
cubic-bezier(0.34, 1.56, 0.64, 1) ← back-out(살짝 튐). 뱃지/작은 요소
cubic-bezier(0.25,0.46,0.45,0.94) ← 부드러운 out
cubic-bezier(0.4, 0, 0.2, 1)      ← material standard
```

---

## 4. 섹션별 스펙

### 4.1 Nav (fixed pill) — `refs/01`, `refs/05`

- `position:fixed; top:16px`, 가운데. 알약: `bg #f0f0f0; border-radius:55px; padding:0 21px; height:~58px`
- **상태가 3개**이고 스크롤에 따라 **폭이 부드럽게 변한다** (width transition):
  1. 히어로 구간 — 폭 **487px** / 링크: `Design Studio`(오렌지 = 액티브) · `Design Academy` · CTA `Start today`(검정 pill)
  2. 본문 구간 — 폭 **621px** / 링크: `How it works` · `Client stories` · `Pricing` + CTA `Book a call`(오렌지 pill). 현재 섹션 링크가 `#ff692e`로 하이라이트
  3. **how-it-works 핀 구간** — 링크가 사라지고 **진행 도트 5개**로 치환. 현재 카드 도트만 길쭉한 알약(width 확장)으로 늘어남 (`refs/04`, `refs/05`)
- CTA: `bg #ff692e; color #fff; padding 10px 20px; border-radius 43px; font 16/600`

구현 팁: nav 내부를 `[logo][slot][cta]` 3칸으로 두고 slot만 교체 + 컨테이너에 `transition: width .4s cubic-bezier(0.16,1,0.3,1)`.

### 4.2 Hero — `refs/01`

- 풀블리드 오렌지 `#ff692e`, 높이 `1080px`(≈110vh), 하단만 `border-radius 0 0 42px 42px`
- H1 2줄 센터 정렬, 세리프 72/78
- 서브카피의 단어 하나가 **회전**한다:
  `We design your [Software → Landing Pages → Brand → Product → Flows → Mobile App] without limits, for a fixed price.`
  - 주기 **약 1.5초**
  - 바깥 `<span>`: `display:inline-block; overflow:hidden; transition: width .35s cubic-bezier(0.16,1,0.3,1)` → **단어 길이에 맞춰 폭이 밀린다** (앞뒤 문장이 자연스럽게 밀림)
  - 안쪽 요소: `transition: opacity .25s, transform .3s` → 페이드 + 살짝 이동으로 교체
- 아래에 손이 폰을 든 사진(webp, preload) + 폰 화면 안에 알림 카드 UI 합성. 스크롤에 따라 위로 올라오며 다음 섹션이 덮음

### 4.3 로고 스트립

- `padding: 96px 0`, 흰 배경, 문구 `Our designers have been part of these teams.` (Inter 16/500, `#535862`)
- 데스크톱은 로고 5개 정적 배치. 모바일용 `@keyframes logoMarquee`가 번들에 있으나 데스크톱에선 미실행

### 4.4 스크롤 워드 하이라이트 — `refs/02` → `refs/03`

가장 눈에 띄는 장치. 문단이 **단어 단위 `<span>`** 으로 쪼개져 있고, 스크롤 진행률에 따라 왼쪽부터 순서대로 색이 바뀐다.

```
비활성 단어: #f5f5f5 (거의 배경색과 동일)
활성 단어  : #181d27
폰트       : AM Le Cygne 700, 36/44, -0.72px
정렬       : 좌측 정렬, max-width 768px, 화면 세로 중앙(sticky)
```

구현:

```jsx
const words = text.split(' ')
// p: 0→1 섹션 진행률
const activeCount = Math.floor(p * words.length * 1.15) // 끝에서 살짝 남기고 다음 섹션 진입
words.map((w,i)=>(
  <span style={{color: i < activeCount ? '#181d27' : '#f5f5f5',
                transition:'color .25s linear'}}>{w} </span>
))
```

문구: *"Finding a product designer takes months. Starting with UMANO takes minutes. Unlimited requests. Fixed monthly price. No commitment."*

### 4.5 `#how-it-works` — 세로 스크롤 → 가로 캐러셀 — `refs/04`, `refs/05`

- 섹션 높이 4,975px, 내부 `position:sticky; top:0; height:100vh; overflow:hidden`
- 트랙: 카드 5장, 총 폭 **2,727px**, `transform: translateX(x)` 만 변경 (GPU only)

실측 매핑 (진행률 p = (scrollY-3920)/3980):

| p | translateX |
|---|---|
| 0.07 | +454px |
| 0.27 | −69px |
| 0.47 | −591px |
| 0.67 | −1114px |
| 0.87 | −1443px (여기서 정지) |

→ 근사식 **`x = 636 − 2600·p`** (p ≈ 0.8에서 클램프)

- 카드: `border-radius 33px`, 배경 `#e7e8e6` / `#ede7db` 교차, 상단 비주얼(3D 렌더·목업·아이콘 그리드) + 하단 텍스트(아이콘 + Inter 16/600 타이틀, 16/400 본문)
- 카드 5개 카피
  1. **Your designer, from day one** — A senior product designer fully dedicated to your company…
  2. **Unlimited design requests** — Submit as many tasks as you need. No per-task billing…
  3. **Delivered in 4 days or less** — Every task is delivered within 4 days…
  4. **Embedded in your workflow** — Slack, Jira, Notion, Figma, Linear…
  5. **Flexible and predictable** — One flat subscription. No surprises, no contracts…
- 진행 상태는 nav의 도트 5개로 표시(4.1 상태 3)

### 4.6 로고 줌 전환 — `refs/06`

가로 캐러셀이 끝나면 화면 전체가 **브랜드 마크(오렌지 잎)로 확대되며** 다크 섹션으로 전환된다.

- 실측: 컨테이너 `scale 1 → 3.94` (p 0.87 → 1.0 구간)
- 배경은 그 사이 `#e7e8e6` → `#0a0d12`
- 잎 심볼이 화면을 꽉 채우는 순간이 섹션 경계 = "와이프" 역할

```
transform: scale(1 + 2.94 * clamp((p-0.85)/0.15, 0, 1));
transform-origin: center;
```

### 4.7 `#clientstories` — 카드 플라이인 — `refs/07` → `refs/08`

- 배경 `#0a0d12`, 중앙에 초대형 세리프 `Stories of our clients.` (120/114, 색은 **회색 #6b6b6b 톤** — 카드보다 뒤로 물러남)
- 서브: `We've already helped 15+ startups deliver products, features, and brands…` (숫자는 스크롤 진입 시 **0 → 15+ 카운트업**)
- 케이스 카드 3장이 화면 밖에서 회전하며 날아 들어와 제목 위에 겹친다.

실측 (rotate = matrix에서 역산):

| 카드 | 시작 | 종료 |
|---|---|---|
| 1 | rotate 25°, 폭 410, opacity 0 | rotate **−12°**, 폭 351, opacity 1 |
| 2 | rotate 25°, 폭 410, opacity 0 | rotate **+10°**, 폭 340, opacity 1 |
| 3 | rotate 25°, 폭 410, opacity 0 | rotate **+2°**, 폭 293, opacity 1 |

- 스태거: 카드마다 진행률 오프셋 (대략 p 0.0 / 0.15 / 0.3에서 시작)
- 카드 = 스크린샷 목업 + 하단에 오렌지 pill 버튼 `Read use case →`
- 카드 아래 그림자 강함(`--shadow-lg` 이상), 다크 배경에서 떠 보이게

### 4.8 `#pricing` — `refs/09`

- 다크 배경 위 흰 카드 2장 (`Subscription` / `Mission`)
- 카드 상단: 흑백(그레이스케일) 사진, 하단: 흰 패널
- 헤더 행 = `제목(세리프 30/700)` 좌측 + `From 260€/day` 우측
- 피처 리스트: 아이콘 + Inter 16, 6줄
- 하단 CTA: 검정 풀와이드 버튼 `Book a call`
- 카피
  - Subscription — From **260€/day** — Unlimited design requests / 1 dedicated senior designer / Deliveries within 4 days / Weekly call / Monthly subscription / Pause or cancel anytime
  - Mission — From **850€/day** — Defined mission scope / 1 dedicated senior designer / Continuous delivery / Daily calls / Defined period / Full design ownership

### 4.9 `#faq` — `refs/10`

- 다크 배경, 제목 세리프 36/44 센터, 서브 `Everything you need to know before getting started.`
- 아코디언 5개, 각 행 `padding:24px`, 좌측에 `⊕` 아이콘(열리면 회전/⊖로 전환), 텍스트 Inter 16/600 흰색
- 열림: 높이 애니메이션(패널 `overflow:hidden`), `cursor:none` 유지(커스텀 커서)
- 항목: How much does it cost? / We already have a design team. Can you still help? / Who will be my designer? / What can you design? / How fast can you start?

### 4.10 푸터 리빌 — `refs/11`

고전적인 "커튼" 푸터.

```
footer 래퍼: position:fixed; bottom:0; z-index:0; height:614px
본문 래퍼  : position:relative; z-index:1; 하단 border-radius ≈ 40px
```

본문이 위로 밀려 올라가면서 뒤에 고정돼 있던 푸터가 드러난다. 본문 하단 라운드 때문에 "카드가 걷히는" 느낌.

푸터 구성
- 좌: 오렌지 카드(`#ff692e`, radius ~24px) 안에 로고 + `Senior product design, on demand.` (두 번째 줄은 투명도 낮춤)
- 우: 흰 카드 — `LINKS` / `COMPANY` 2열 링크, 하단에 카피라이트 + 검정 pill `Book a call`, 우상단에 잎 마크
- 최하단: 초대형 워터마크 텍스트 `hi@umanodesign.studio` (배경보다 살짝 밝은 회색, Inter 800급, 폭에 꽉 차게)

---

## 5. 인터랙션 규칙 요약 (재현용 체크리스트)

1. **Lenis 스무스 스크롤을 먼저 깐다.** 이게 전부의 기반.
2. 모든 스크롤 연출은 `sticky + progress(0→1)` 로 계산하고, **transform/opacity/color만** 건드린다. (layout 속성 애니메이션 금지)
3. 이징은 `cubic-bezier(0.16,1,0.3,1)`(expo-out)을 기본값으로, 큰 전환만 `(0.76,0,0.24,1)`.
4. 마이크로 트랜지션은 짧게: opacity .15~.25s, transform .3s, width .35s.
5. 전역 노이즈 오버레이(opacity .02)와 커스텀 커서(8px 점 + lerp 추종, `cursor:none`)를 잊지 말 것.
6. 섹션 경계는 **라운드 코너 + 배경색 전환**으로 만든다. (히어로 하단 42px, 본문 하단 40px)
7. 색은 3톤만: 오렌지 `#ff692e` / 잉크 `#0a0d12` / 페이퍼 `#f2f3f5`. 나머지는 베이지 카드와 회색 텍스트.
8. 타이포는 세리프 700(제목) × 산세리프 500/600(본문)의 2축만.

---

## 6. 재현용 스니펫

### 6.1 스크롤 진행률 훅

```jsx
function useScrollProgress(ref){
  const [p,setP] = useState(0)
  useEffect(()=>{
    const on = () => {
      const el = ref.current; if(!el) return
      const r = el.getBoundingClientRect()
      const total = el.offsetHeight - window.innerHeight
      setP(Math.min(1, Math.max(0, -r.top / total)))
    }
    window.addEventListener('scroll', on, {passive:true}); on()
    return () => window.removeEventListener('scroll', on)
  },[])
  return p
}
```

### 6.2 커스텀 커서

```jsx
useEffect(()=>{
  let x=0,y=0,cx=0,cy=0
  const move = e => { x=e.clientX; y=e.clientY }
  const loop = () => { cx+=(x-cx)*0.18; cy+=(y-cy)*0.18
    dot.current.style.transform = `translate(${cx-4}px,${cy-4}px)`
    requestAnimationFrame(loop) }
  window.addEventListener('mousemove',move); loop()
},[])
```
```css
* { cursor: none }
.cursor-dot{ position:fixed; top:0; left:0; width:8px; height:8px;
  border-radius:50%; background:#0a0d12; pointer-events:none; z-index:99998;
  transition: background .2s, opacity .15s }
```

### 6.3 노이즈 오버레이

```css
.noise{ position:fixed; inset:0; z-index:99996; pointer-events:none;
  opacity:.02; background-image:url('/noise.png'); background-repeat:repeat }
```

---

## 7. 그대로 베끼면 안 되는 것

- **폰트**: AM Le Cygne는 유료 폰트. 대체 후보 — Playfair Display(무료·비슷한 하이컨트라스트), Instrument Serif, PP Editorial New(유료). 본문은 Inter로 충분.
- 히어로 사진, 3D 렌더, 클라이언트 로고/케이스 스크린샷은 저작물. 구조만 참고.
- 브랜드 마크(잎)와 오렌지 팔레트는 UMANO의 아이덴티티. 톤 로직만 가져오고 색상값은 프로젝트 브랜드로 치환할 것.

---

## 8. 스크린샷 인덱스

| 파일 | 스크롤 위치 | 내용 |
|---|---|---|
| `refs/01-hero.jpg` | 0 | 히어로, nav 상태 1 |
| `refs/02-word-highlight-start.jpg` | 1,450 | 워드 하이라이트 시작(대부분 비활성) |
| `refs/03-word-highlight-end.jpg` | 2,700 | 워드 하이라이트 종료 직전 |
| `refs/04-howitworks-card1.jpg` | 4,100 | 가로 캐러셀 1~2번 카드, nav 도트 |
| `refs/05-howitworks-hscroll.jpg` | 6,000 | 캐러셀 중반, 도트 3번 활성 |
| `refs/06-logo-zoom-transition.jpg` | 7,800 | 잎 마크 스케일 전환 |
| `refs/07-clientstories-enter.jpg` | 9,400 | 케이스 카드 진입 |
| `refs/08-clientstories-settled.jpg` | 10,600 | 카드 3장 정착 |
| `refs/09-pricing.jpg` | 11,600 | 가격 카드 2장 |
| `refs/10-faq.jpg` | 12,500 | FAQ 아코디언 |
| `refs/11-footer-reveal.jpg` | bottom | 푸터 리빌 + 워터마크 |
