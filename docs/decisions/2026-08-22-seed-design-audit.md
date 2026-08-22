# SEED 디자인 시스템 감사 리포트

- 감사 대상: seed-design.io 홈페이지 + Foundations(Spacing/Motion/Layout/Typography/Radius/Color) + Components(Action Button)
- 비교 대상: `/Users/sjw/ted.urssu/jw_portpolio/index.html` 현재 상태 (2026-08-22, 이 감사 시점 기준)
- 방법: 실제 페이지에서 `getComputedStyle` / DOM 텍스트 추출로 측정한 값만 기록. 눈대중 추정은 표시하지 않고 "육안 비교"라고 명시함.
- 코드 변경 없음. 이 문서는 순수 조사 결과물.

## 핵심 요약

- **간격 스케일 자체가 다름.** SEED는 2px 단위 정수 스케일(2/4/6/8…64px)과 명명된 시맨틱 토큰(`nav-to-title`, `global-gutter` 등)을 쓰는데, 내 사이트는 `clamp()` 기반 뷰포트-스케일 값(`--gutter`, `--edge`, `--band`)을 쓴다. 값이 겹치는 지점도 있지만 체계 자체가 다른 두 시스템이라 "SEED 토큰을 썼다"고 보기는 어렵다.
- **모션 타이밍/이징이 SEED 토큰과 무관하다.** 내 사이트는 `--ease:cubic-bezier(.16,1,.3,1)` 하나만 거의 전역 사용 중인데, SEED는 목적별로 6개 커브(`linear/easing/enter/exit/enter-expressive/exit-expressive`)와 6단계 duration(`d1~d6`, 50~300ms)을 구분해서 쓴다. 겹치는 값이 하나도 없음.
- **Radius는 부분적으로만 맞음.** `--r-frame:24px`, `--r-panel:20px`은 SEED 스케일(…16/20/24…)에 정확히 있는 값이지만, `--r-card:26px`는 SEED 스케일에 없는 임의값.
- **스크롤 스티키 메커니즘은 이번 세션에서 SEED 실측 DOM을 보고 만든 게 맞다** (about/work/articles의 sticky-top-110px + 24vh gap + 95vh lead-in + 40vh hold-out) — 이 부분은 실제로 SEED 패턴을 따라간 유일한 항목.
- **레이아웃 그리드(컬럼/거터/breakpoint 체계), 타이포 스케일(t1~t14), 커서/텍스트 stagger 애니메이션은 전혀 반영 안 됨** — 애초에 시도한 적이 없음.

---

## 1. 레이아웃/그리드

| 항목 | SEED 실측값 | 내 사이트 현재 | 상태 |
|---|---|---|---|
| 콘텐츠 최대 너비 | 1040px 기본, 넓은 탐색 필요시 최대 1280px | 없음 — `--gutter:clamp(24px,19.375vw,372px)`로 좌우 인셋만 줌 (1920 기준 실사용폭 ≈1176px, 우연히 근접) | 불일치 (체계 다름) |
| Breakpoint | base 0–479px / sm 480–767px / md 768–1279px / lg 1280–1439px / xl 1440px+ | `@media(max-width:900px)` 단일 분기점만 존재 | 미구현 (SEED만큼 세분화 안 됨) |
| Gutter (컬럼 사이) | base/sm: 16px · md/lg/xl: 32px | `--edge:clamp(16px,1.25vw,24px)` (모바일 16px은 일치, 데스크톱은 24px으로 SEED의 32px보다 작음) | 부분 일치 |
| Margin (화면 끝 여백) | base/sm: 12px · md/lg/xl: 24px | 별도 margin 토큰 없음, edge와 동일 값 재사용 | 불일치 |
| Dashboard 그리드 컬럼 수 | Low 8 / Middle 12 / High Full-width | 컬럼 그리드 시스템 자체가 없음(카드 grid만 존재) | 해당 없음 (내 사이트는 Contents Layout 성격, Dashboard 아님) |

**⚠️ 정정 (2026-08-22 후속 확인)**: 위 "콘텐츠 최대 너비"/"Gutter"/"Margin" 행은 Foundations 문서표 숫자를 그대로 인용한 것인데, **실제 seed-design.io 페이지를 열어 좌우 여백을 직접 측정하니 문서표와 다르다.** 1920px 화면에서 "SEED의 디자인 원칙" 제목의 실제 좌측 시작 위치는 384px — 이는 `max-width:1200px` 컨테이너를 `margin:auto`로 중앙 정렬하고 `padding:24px`를 더한 결과((1920-1200)/2+24=384)다. 즉 SEED 페이지의 큰 좌우 여백은 "Margin/Gutter 토큰이 크다"가 아니라 **콘텐츠 폭을 1200px로 고정하고 가운데 정렬하는 메커니즘**에서 나온다. 문서표의 Gutter(16-32px)·Margin(12-24px)은 컨테이너 내부 패딩일 뿐, 페이지 레벨 좌우 여백을 좌우하는 값이 아니다.

내 사이트의 원래 `--gutter:clamp(24px,19.375vw,372px)`는 1920px에서 372px → 콘텐츠 폭 1176px로, SEED 실측 1200px과 사실상 일치한다. **이 값은 원래부터 SEED와 맞았고, 손댈 필요가 없었다.**
## 2. 간격/리듬 토큰

**SEED 공식 spacing scale (Foundations → Spacing):**
`dimension.x1=2px, x2=4px, x3=6px, x4=8px, x5=10px, x6=12px, x7=14px, x8=16px, x9=18px, x10=20px, x12=24px, x13=28px, x14=32px, x16=36px, x18=40px, x20=48px, x22=52px, x24=56px, x32=64px` *(문서 상 표기: x1~x16 이름과 px 값이 1:1 대응하지 않는 구간이 있어, 위는 관찰된 px 시퀀스를 순서대로 나열한 것)*

**명명된 시맨틱 토큰:**

| 토큰 | 값 | 설명 |
|---|---|---|
| `spacing-x.between-chips` | `x2` = 4px | Chip 사이 수평 간격 |
| `spacing-x.global-gutter` | `x4` = 8px | 화면 전체 기본 수평 padding |
| `spacing-y.component-default` | `x3` = 6px | 컴포넌트 간 기본 수직 간격 |
| `spacing-y.nav-to-title` | `x5` = 10px | 네비게이션-타이틀 간격 |
| `spacing-y.screen-bottom` | `x14` = 32px | 화면 하단 여백 |
| `spacing-y.between-text` | `x1.5` = 3px | 텍스트 요소 간 수직 간격 |

**⚠️ 중요한 구분**: 이번 세션에서 "SEED의 디자인 원칙" 섹션 DOM을 직접 읽어서 얻은 `sticky top:110px`, `gap:24vh`, `pt:95dvh`, `pb:40vh` 값은 **위 표의 공식 spacing 토큰과는 다른 값**이다. 공식 `nav-to-title` 토큰은 10px일 뿐이고, 110px/24vh/95vh/40vh는 그 특정 섹션의 실측 레이아웃 수치이지 이름 붙은 디자인 토큰이 아니다. 즉 "SEED 토큰을 그대로 가져왔다"기보다 "SEED의 한 섹션이 실제로 렌더링된 수치를 측정해서 재현했다"가 정확한 표현.

| 항목 | SEED | 내 사이트 | 상태 |
|---|---|---|---|
| sticky-top offset | 110px (실측, 원칙 섹션) | `--seed-sticky-top:110px` | 일치 |
| 카드 사이 gap | 24vh (실측) | `--seed-card-gap:24vh` | 일치 |
| lead-in (첫 카드 전 여백) | 95dvh (실측) | `--seed-lead-in:95vh` | 일치 (dvh→vh만 차이) |
| hold-out (마지막 카드 뒤 여백) | 40vh (실측) | `--seed-hold-out:40vh` | 일치 |
| 공식 spacing 스케일(2px 단위 정수) 사용 여부 | 전역 사용 | 미사용 — `clamp()` 뷰포트 스케일 별도 체계 | 불일치 |

## 3. 타이포/컬러

**Type scale (Foundations → Typography, t1~t14):**

| 토큰 | font-size / line-height | weight |
|---|---|---|
| t1 | 11px / 15px | Regular |
| t2 | 12px / 16px | Regular |
| t3 | 13px / 18px | Regular |
| t4 | 14px / 19px | Regular |
| t5 | 16px / 22px | Regular |
| t6 | 18px / 24px | Bold |
| t7 | 20px / 27px | Bold |
| t8 | 22px / 30px | Bold |
| t9 | 24px / 32px | Bold |
| t10 | 26px / 35px | Bold |
| t11 | 28px / 38px | Bold |
| t12 | 32px / 42px | Bold |
| t13 | 40px / 52px | Bold |
| t14 | 48px / 60px | Bold |

내 사이트는 `clamp()` 기반 유동 타이포(`.h2{font-size:clamp(26px,2.19vw,42px)}` 등)라서 이 고정 스케일과 1:1 비교가 안 됨 — **체계 자체가 다름** (SEED는 고정 스텝, 내 사이트는 뷰포트 연속 보간).

**폰트**: SEED는 `"Pretendard Variable", Pretendard, -apple-system, ...` 단일 패밀리 전역 사용. 내 사이트는 `--sans:"Inter","Pretendard",...` (라틴 Inter / 한글 Pretendard 분기) — **한글 폰트는 일치**(Pretendard), 라틴 처리 방식만 다름.

**컬러**: SEED 다크 테마 배경 `rgb(23,23,23)` ≈ `#171717` — 내 사이트 `--shell:#171410`과 육안상 거의 동일 (거의 일치, hex는 다르지만 명도/색상 차이가 미미함). 브랜드 오렌지(당근 오렌지)는 정확한 hex를 추출하지 못함(육안 비교만 가능) — 내 `--brand:#EF6A2C`보다 SEED 쪽이 채도·명도가 살짝 더 높아 보임. **정확한 매칭 여부는 확인 불가로 남김.**

## 4. 스크롤/모션 메커니즘

**SEED 공식 모션 토큰 (Foundations → Motion):**

| 항목 | 값 |
|---|---|
| 매크로/마이크로 기준 | 0.2초 이하 = micro, 초과 = macro |
| `timing-function.linear` | `cubic-bezier(0,0,1,1)` |
| `timing-function.easing` (기능적 micro motion) | `cubic-bezier(0.35,0,0.35,1)` |
| `timing-function.enter` | `cubic-bezier(0,0,0.15,1)` |
| `timing-function.exit` | `cubic-bezier(0.35,0,1,1)` |
| `timing-function.enter-expressive` | `cubic-bezier(0.03,0.4,0.1,1)` |
| `timing-function.exit-expressive` | `cubic-bezier(0.35,0,0.95,0.55)` |
| `timing-function.pressed-scale` | `cubic-bezier(0,0,0.15,1)` |
| `duration.d1`~`d6` | 50 / 100 / 150 / 200 / 250 / 300ms |
| `duration.color-transition` | d3 = 150ms |
| `duration.pressed-scale` | d3 = 150ms |

| 항목 | SEED | 내 사이트 | 상태 |
|---|---|---|---|
| 이징 커브 | 목적별 6종 구분 사용 | `--ease:cubic-bezier(.16,1,.3,1)` 하나로 전역 통일(hover/reveal/색전환 전부) | 불일치 — SEED 커브 중 어떤 것과도 안 겹침 |
| duration | 50~300ms, 6단계 | 250ms(hover류), 400ms(theme), 500ms(card hover), 450ms(reveal) 등 제각각 | 불일치 — d1~d6 어디에도 정확히 안 맞음(250ms=d5와 우연히 근접한 것 하나뿐) |
| sticky-scroll 갤러리 패턴 | "SEED의 디자인 원칙" 등에서 확인 (섹션 참고) | about/work/articles에 적용(현재 work/articles는 되돌릴지 논의 중) | 부분 일치 — 메커니즘은 재현했으나 SEED 자체 이징/듀레이션 토큰은 안 씀 |
| 스크롤 리빌(요소 등장) 애니메이션 | 홈 히어로에서 관찰 가능하나 정확한 stagger 타이밍 미확인(관찰 난이도 높음) | `.rv` + IntersectionObserver, opacity+translateY(14px), 0.45s, `.d1~.d4`로 60~200ms 순차 지연 | 비교 불가 (SEED 쪽 실측 실패로 정확한 대조 불가) |

## 5. 마이크로 인터랙션

| 항목 | SEED | 내 사이트 | 상태 |
|---|---|---|---|
| 버튼 hover | 배경색 단순 변화(더 밝은 오렌지), transform 없음 | `.card:hover{translateY(-4px)}`, `.principle:hover{translateY(-3px)}` — 살짝 들어올리는 방식 | 불일치 (SEED는 색상 변화 위주, 내 사이트는 이동 위주) |
| 커스텀 커서 | **없음** — 기본 브라우저 포인터 커서 그대로 사용 확인 | 없음 | 일치 (둘 다 미구현) |
| nav 활성 상태 | 확인 안 됨(도큐먼트 사이트 자체 사이드바는 단순 배경색 강조, Tailwind 기본 트랜지션 0.15s cubic-bezier(0.4,0,0.2,1) — **이건 SEED 자체 토큰이 아니라 문서사이트가 쓰는 Tailwind 기본값**이라 대표성 없음) | scroll-spy 기반 `.is-active` 클래스, `getBoundingClientRect` 기준 | 비교 불가 |
| 텍스트 등장(stagger) 애니메이션 | 확인 안 됨 — 단어/줄 단위 stagger 여부 실측 실패 | 없음 — 섹션 단위 fade만 있고 텍스트 자체 stagger는 없음 | 미구현 (SEED 쪽도 명확히 확인 못 해서 "SEED를 안 따라갔다"고 단정은 어려움) |

---

## 다음 단계 후보 (범위 결정은 별도)

- 간격 시스템을 SEED처럼 2px 정수 스케일 + 시맨틱 토큰 이름으로 재설계할지, 지금의 `clamp()` 뷰포트 스케일을 유지할지 결정 필요 (두 체계는 병존 가능하지만 "SEED 토큰"이라 부르려면 전자가 맞음)
- 모션 이징/듀레이션을 SEED의 6커브/6듀레이션 토큰으로 교체할지
- `--r-card:26px` → SEED 스케일에 있는 24px 또는 28px 근접값으로 조정할지
- 브랜드 오렌지 정확한 hex 재확인(직접 SEED 컴포넌트 소스나 Figma에서 뽑아야 정확함, 스크린샷 육안으로는 한계)
- 텍스트 stagger 애니메이션, 커스텀 커서 — SEED 쪽도 명확히 안 쓰는 것으로 보이므로 굳이 새로 만들 필요는 없어 보임(재확인 권장)
- work/articles 카드 레이아웃: 4열 그리드로 되돌릴지, 지금의 세로 스택(sticky+one-at-a-time)을 유지할지 — 이건 이미 별도로 논의 중
