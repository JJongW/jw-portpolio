# DESIGN.md — 신종원 포트폴리오 디자인 시스템

이 문서는 `seed-design.io`(당근 디자인 시스템 SEED)의 정보 구조 — Foundations / Components / Patterns / Develop / Updates — 를 따라, 이 포트폴리오 사이트 하나만을 위한 축소판 디자인 시스템 문서로 만든 것이다. 컴포넌트 라이브러리가 아니라 **단일 사이트의 토큰·패턴·결정을 한곳에 모아두는 참조 문서**이므로, 실제 값은 전부 `src/styles/tokens.css`와 각 컴포넌트 코드에서 그대로 가져왔다. 값이 바뀌면 코드가 먼저고, 이 문서가 따라온다.

정체성/포지셔닝 카피(3원칙, 대표 프로젝트 등)의 소스 오브 트루스는 `README.md`다. 여기서는 그 카피를 만드는 **틀**(색·타입·간격·모션·패턴)만 다룬다.

---

## 1. Get Started

```bash
npm run dev        # Vite 개발 서버 (HMR)
npm run build      # tsc -b 타입체크 → vite build → dist/
npm run preview    # 프로덕션 빌드 로컬 서빙
npm test           # vitest run
```

새 UI를 추가하기 전에:
1. `README.md` §1 "확정된 방향"을 읽고 정체성·카피와 어긋나지 않는지 확인한다.
2. 이 문서 §2 Foundations의 기존 토큰으로 표현 가능한지부터 본다 — 새 색상·새 반경·새 폰트를 만들기 전에.
3. 비주얼 방향(수채 보태니컬 + 정제된 편집 타이포)은 잠겨 있다. 새로운 스타일을 들여오는 대신 기존 결을 확장한다.

---

## 하지 말 것

- 색은 바탕(`--paper`), 글자(`--ink`), 포인트(`--brand`) 세 계열만 씁니다. 네 번째 색을 만들지 않습니다.
- 어두운 섹션에 주황 번짐 효과를 넣지 않습니다. 단색으로 둡니다.
- 근거 없는 숫자나 결과를 화면에 쓰지 않습니다.

## 2. Foundations

### 2.1 색 — `tokens.css`

라이트가 기본값이며, `localStorage.theme`에 사용자가 명시적으로 고른 값이 있을 때만 다크로 전환된다(OS 설정은 무시). 토글은 `useThemeToggle.ts` → `html[data-theme="dark"]`.

| 토큰 | 라이트 | 다크 | 용도 |
|---|---|---|---|
| `--paper` | `#F8F7F5` | `#100F0E` | 페이지 배경 |
| `--surface` | `#FFFFFF` | `#1B1A18` | 카드/패널 배경 |
| `--sand` | `#EFECE8` | `#262421` | 보조 배경(태그, 인용, 카드 등) |
| `--ink` | `#17161A` | `#F5F3F0` | 본문 텍스트 |
| `--ink-deep` | `#1C0F06` | `#1C0F06` | 브랜드 배경 위 텍스트(고정) |
| `--muted` | `#75716D` | `#9C9791` | 보조 텍스트 |
| `--brand` | `#EF6A2C` | `#FF8442` | 단일 액센트(주황) — 다크에서만 한 단계 밝게 |
| `--shell` / `--shell-ink` | `#131211` / `#F5F3F0` | `#0A0908` / `#F5F3F0` | 다크 프레임(`.frame--dark`) 전용 |
| `--line` / `--line-soft` | ink 12%/8% 알파 | 동일 비율 | 구분선 |

원칙: 액센트는 `--brand` 하나뿐이다. 새 컴포넌트에 다른 색을 쓰지 않는다. 색을 바꿀 일이 있으면 `:root`/`[data-theme="dark"]` 여기서만 바꾼다.

### 2.2 타이포그래피 — 3축

| 역할 | 폰트 | 토큰 | 비고 |
|---|---|---|---|
| 히어로 대제목 | GmarketSansBold | `--display` | noonfonts CDN, `font-weight:700` 고정 |
| 라틴 UI | Inter | `--sans` (1순위) | 시스템 폴백 포함 |
| 한글 본문 | Pretendard Variable | `--sans` (2순위) | `pretendardvariable.min.css`(v1.3.9) — 구 CDN(`.../woff2/PretendardVariable.woff2`)는 404이므로 쓰지 않는다 |
| 메타/라벨/모노 | IBM Plex Mono | `--mono` | kicker, 날짜, 목차 라벨 등 |

`--sans`가 `Inter, Pretendard` 순서라 라틴 문자는 Inter로, 한글은 자동으로 Pretendard로 분기된다 — 언어별로 폰트를 직접 스위칭하지 않는다.

### 2.3 스페이싱 · 레이아웃 토큰

- 스케일: `--sp-2`부터 `--sp-64`까지 8px 근사 단계 (`2 4 6 8 10 12 14 16 18 20 24 28 32 36 40 48 52 56 64`).
- 뷰포트 반응형 3종(1920 기준 고정값을 clamp로 이식):
  - `--gutter: clamp(24px,19.375vw,372px)` — 좌우 인셋(디자인 원본 372px).
  - `--edge: clamp(16px,1.25vw,24px)` — 프레임 바깥 여백.
  - `--band: clamp(88px,10.4vw,200px)`(900px 이상에서만; 그 아래는 `--sp-64` 고정).
- 아티클 리딩 페이지는 `#top:has(.a-hero)` 스코프에서 `--gutter`/`--col`을 따로 좁힌다 — 본문+목차 2열이 들어갈 공간을 만들기 위해서다(`article.css` 상단 주석 참고).

### 2.4 반경

`--r-card:16px` · `--r-frame:24px` · `--r-panel:20px` · `--r-pill:999px` · `--r-seam:48px`(hero→about 이음매 전용, 정적 값이 아니라 스크롤 속도로 구동됨 — §4.1 참고).

### 2.5 모션 토큰

이징: `--ease-linear` `--ease-func` `--ease-enter` `--ease-exit` `--ease-enter-x` `--ease-exit-x`. 듀레이션: `--d1`(50ms)부터 `--d6`(300ms). 전부 `prefers-reduced-motion:reduce`에서 무력화되거나(`#grain`처럼 `display:none`) 정적 상태로 즉시 스냅한다.

---

## 3. Components

파일 경로 기준, 각 컴포넌트가 자기 CSS를 직접 import한다(`frames.css`만 예외 — `main.tsx`에서 한 번 로드, 이유는 코드 주석 참고).

| 컴포넌트 | 파일 | 역할 |
|---|---|---|
| Nav | `components/Nav.tsx` | 고정 상단 필/캡슐 네비, 다크모드 토글 포함 |
| Hero | `components/Hero.tsx` | 랜딩 히어로, `id="top"` |
| About | `components/About.tsx` | hero→about 이음매(SeamRadius) 소유 |
| Work | `components/Work.tsx` | 가로 스크럽 카드 트랙(≥900px), `overflow-x:auto` 폴백(<900px) |
| Journey | `components/Journey.tsx` | 타임라인 |
| Articles | `components/Articles.tsx` | 홈의 아티클 카드 그리드 |
| Footer | `components/Footer.tsx` | `position:fixed` 커튼 리빌 + `ResizeObserver` spacer |
| Reveal | `components/Reveal.tsx` | 공용 `whileInView` 진입 애니메이션 래퍼 |
| Grain | `components/Grain.tsx` | 고정 그레인 오버레이(`#grain`, `pointer-events:none`) |
| Article (page) | `pages/Article.tsx` | 리딩 페이지 — 진행바, 목차, 본문, 이전/다음 내비 |

---

## 4. Patterns

시각적 장식이 아니라 전부 실제 상호작용을 구동하는 로직에 묶여 있다 — 정적 CSS로 재현할 수 없는 것들이다.

### 4.1 스크롤 속도 기반 이음매 라운드 (hero → about)
`useSeamRadius.ts` — `useScroll`/`useVelocity`/`useSpring`으로 스크롤 속도에 비례해 `#about`의 코너 반경을 `0 → var(--r-seam)`까지 키웠다가, 정지하면 감쇠시켜 되돌린다. **정적 스크린샷/CDP 자동화 스크롤로는 관성 velocity가 안 생겨 항상 flat으로 보인다** — 튜닝은 실제 트랙패드/마우스휠로 검증할 것.

### 4.2 Work 가로 스크럽
`useScroll`(섹션 기준)으로 가로 카드 트랙을 스크롤 진행률에 맞춰 스크럽. 900px 미만은 CSS 전용 `overflow-x:auto` 가로 스크롤로 폴백(`work.css`) — 모바일에서 JS 스크럽을 쓰지 않는다.

### 4.3 Footer 커튼 리빌
`position:fixed` 푸터가 커튼처럼 드러나고, `ResizeObserver`로 실측한 푸터 높이만큼 `#foot-spacer`를 깔아 아래 콘텐츠를 밀어낸다. 푸터 실제 높이가 바뀌면(카피 변경 등) 스페이서가 자동으로 따라간다.

### 4.4 Reveal 진입 애니메이션
`Reveal.tsx`가 Framer Motion `whileInView`(IntersectionObserver)를 감싼 공용 컴포넌트. `delay` prop(0~3)으로 스태거를 표현 — 개별 컴포넌트에서 커스텀 IntersectionObserver를 새로 만들지 않는다.

### 4.5 다크모드
`useThemeToggle.ts` → `html[data-theme="dark"]`에서 §2.1 토큰만 재정의. 최초 진입은 항상 라이트(OS 설정 무시), `localStorage`에 저장된 선택이 있을 때만 그걸 따른다.

### 4.6 아티클 리딩 페이지 (2026-08-25 개정)
`seed-design.io`의 아티클 페이지 와이어프레임을 그대로 따라 다음을 확정했다:
- **단일 중앙 정렬 컬럼으로 전면 재구성** — 원래는 본문(`--col`, 최대 700px, 왼쪽 정렬) 옆에 스티키 목차(ToC)가 CSS grid `1fr` 트랙으로 붙는 2단 구성이었다. grid item은 기본으로 자기 트랙 폭만큼 stretch되는데, ToC 자체 텍스트는 그 넓은 트랙을 채우지 않으니 — 넓은 화면에서는 "본문은 왼쪽에 붙어있고 오른쪽 절반은 텅 빈, 보이지 않는 트랙"이 그대로 드러나는 버그였다(2026-08-25 스크린샷 리포트: "왼쪽눈만 달림?"). SEED 아티클은 애초에 사이드바가 없는 단일 컬럼(`max-width` + `margin-inline:auto`)이라 이 실패 모드 자체가 생기지 않는다. 그래서 ToC를 완전히 제거하고, 히어로·본문·이전/다음 내비 전부를 `.a-col`(`max-width:var(--col)`, `margin-inline:auto`) 하나로 감쌌다. 헤딩 수집/활성 헤딩 추적 로직도 ToC와 함께 삭제(스크롤 진행바만 남음). 이 페이지 전용으로 좁혀뒀던 `--gutter`/`--edge`/`--band` 오버라이드도 더는 필요 없어 제거 — 사이트 공통 gutter를 그대로 쓰고 `.a-col`이 그 안에서 중앙 정렬된다.
- **상세 히어로에서 kicker 필 배지를 완전히 뺐다** — SEED 아티클엔 제목 위에 컬러 배지가 없다. `articles.ts`의 `kicker` 필드는 홈 리스트 카드(인덱스 표기용)에서만 쓰고, 상세 페이지에는 렌더링하지 않는다.
- **섹션 번호 붙이지 않기** — `h2` 앞에 `01`/`02` 카운터 접두어를 붙이지 않는다(`counter(sec, decimal-leading-zero)` 제거).
- **뒤로가기 링크를 "배지처럼" 꾸미지 않는다** — `.a-back`은 더 이상 모노스페이스·대문자·letter-spacing을 쓰지 않는다. 그냥 15px 본문 폰트로, 일반 링크처럼 읽힌다.
- **작은 메타 텍스트를 전부 읽을 수 있는 크기로 올렸다** — `.a-meta`(16px), `.a-pagenav-dir`(14px), `.pull cite`(14px), `.note b`(13px), `.a-end`(14px) 전부 10.5~11.5px 모노스페이스·대문자·트래킹 조합을 버리고 일반 sans, 읽히는 크기로 바꿨다. `.prose code`만 모노 유지(인라인 코드는 관례상 정당).
- **메타 줄엔 구분 점을 쓰지 않는다** (2026-11-12 개정) — 날짜, 읽는 시간, 태그를 `gap`(18px) 간격만으로 나눈다. 예전엔 `::before`로 `·`를 넣었지만, 가운데 점이 장식처럼 보여 뺐다.
- **이전/다음 글 내비게이션** — 리딩 페이지 하단에 `articles` 배열 순서 기준 prev/next 카드 2장(`.a-pagenav`), `.a-col` 안에서 본문과 같은 폭으로 중앙 정렬. 첫/마지막 글에서는 반대쪽 칸이 투명 스페이서로 남아 레이아웃이 한쪽으로 쏠리지 않는다.
- 본문 강조(`.prose strong`의 브랜드색 마커, `.prose .pull` 인용 카드, `.prose .note` 노트 박스)는 SEED의 볼드+밑줄 스타일로 갈아타지 않고 유지했다 — 이건 우리 브랜드의 수채·주황 정체성이지, 고칠 이유가 없는 관례였다.

---

## 5. Content Principles

- 비주얼 DNA는 잠겨 있다: **얇고 섬세한 손그림 수채 보태니컬**(주황 꽃 + 가는 초록 잎, 흰 코드프레스 종이) × **정제된 편집 타이포**. 새 UI/에셋은 이 결을 따른다, 새 스타일을 들여오지 않는다.
- 색은 수술칼처럼 절제 — 액센트는 `--brand` 하나. 흰 여백을 최대로 쓴다.
- 카피는 `README.md`의 확정 카피(3원칙, 프로젝트 설명)를 재작성하지 않는다. 아티클 본문처럼 새로 쓰는 글은 담담한 톤(과장 부사·이모지·em dash 없이)을 유지한다.
- 에셋은 `scripts/gen-assets.mjs`로 생성한다 — 손으로 그린 장식 SVG나 스톡 이미지를 섞지 않는다(`scripts/botanical-prompt-kit.md`가 프롬프트 시스템 레퍼런스).

---

## 6. Develop

- 스택: Vite + React + TypeScript + Framer Motion. 라우팅은 `react-router-dom`(`BrowserRouter`, `/`와 `/article/:id`).
- 에셋 생성은 앱 빌드와 완전히 분리된 도구다(`scripts/` 자체 `package.json`) — `cd scripts && npm i @google/genai sharp` 후 `node --env-file=".../Roam/.env" scripts/gen-assets.mjs`.
- `design/design-lab.html`은 실제 사이트에 물리지 않는 독립 샌드박스 — 폰트/색/질감을 여기서 먼저 실험한다.
- `docs/archive/`는 읽기 전용 히스토리(마이그레이션 이전 정적 HTML, 폐기된 탐색 에셋). `docs/decisions/`가 지금도 유효한 결정 문서.

---

## 7. Updates

이 문서 자체의 변경 이력. 사이트 전체 변경사는 git log가 정본이고, 여기엔 **디자인 시스템 차원의 결정**만 남긴다.

- **2026-08-25** — 아티클 리딩 페이지를 `seed-design.io` 아티클 와이어프레임 기준으로 개정(§4.6), 3차에 걸쳐. 1차: `h2` 섹션 넘버링 제거, 이전/다음 글 내비게이션(`.a-pagenav`) 신설. 2차: 상세 히어로 kicker 필 배지 완전 제거, 뒤로가기 링크·메타·ToC·인용·노트·글 끝 메타에 퍼져 있던 모노스페이스·대문자·10.5~11.5px 마이크로타이포를 전부 읽히는 크기의 일반 sans로 교체. 3차(실사용 스크린샷에서 발견된 레이아웃 버그 수정): 본문+스티키 ToC 2단 grid를 완전히 걷어내고 `.a-col` 단일 중앙 컬럼으로 재구성 — 넓은 화면에서 ToC의 빈 grid 트랙이 우측 절반을 통째로 잡아먹어 본문이 왼쪽으로 쏠려 보이던 버그였다. 이 DESIGN.md를 SEED의 Foundations/Components/Patterns/Develop/Updates 구조를 따라 신설.
- **2026-08-25** — `docs/archive/assets/cover/`에 새로 만든 인물 일러스트(주황 톤, 투명 배경 `_mb` 접미사)를 `public/assets/cover/`로 리사이즈·압축해 옮기고(원본 1.1~2MB → 100~600KB, 최대 700~1200px) 4곳에 배치: About/Thinking 원칙 카드 3장 내부(빈 공간 채움, `pen_note_mb`/`man_study_mb`/`study_alone_mb`), Journey/Attempts 섹션 상단 배너(`people4_talk_mb`), 아티클 상세 히어로(`.a-figure`, 글 내용에 맞춰 `man_study_mb`/`triangle_phy_mb`), 홈 아티클 카드 썸네일(`.card-cover`, 상세 히어로와 동일 이미지 재사용). `.a-figure`가 예전엔 보태니컬 에셋(위아래 여백 큰 원본) 전용으로 확대·크롭·multiply 블렌드하던 방식이었는데, 이번 일러스트는 이미 꽉 찬 구도라 그 방식이 안 맞아 `object-fit:contain` 방식으로 교체했다 — 이후 아티클 히어로 이미지는 기본적으로 이 방식을 쓴다.
- 그 이전 결정(SEED 사이드바이사이드 대조, hero/about 이음매 라운드 설계, React 마이그레이션 설계)은 `docs/decisions/2026-08-22-seed-design-audit.md`, `docs/decisions/2026-08-23-seed-sidebyside-diff.md`, `docs/decisions/2026-08-23-react-migration-design.md`에 원문이 있다.
