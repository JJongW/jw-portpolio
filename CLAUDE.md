# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

Personal portfolio site + asset pipeline for 신종원 (Shin Jongwon). The site is a **Vite + React + TypeScript + Framer Motion** single-page app (`src/`) — originally built as a single self-contained `index.html` static file, migrated to this stack to replace hand-rolled scroll-interaction JS with Framer Motion primitives (`useScroll`/`useVelocity`/`useSpring`/`useTransform`). `scripts/gen-assets.mjs` is a standalone Node script (unrelated to the app build) that batch-generates the watercolor botanical illustration assets used on the site via an image-generation API.

Read `README.md` (Korean) first — it has the confirmed identity/positioning copy, the 4 featured projects (Roam, Articket, 오디가, Nower), and the visual direction decisions. Treat it as the source of truth for content/positioning, not something to infer from code. `DESIGN.md` (Korean) is the companion doc for the *design system* side — tokens (color/type/spacing/radius/motion), component index, and the bespoke interaction patterns (seam radius, Work scrub, footer curtain, article conventions), structured after seed-design.io's Foundations/Components/Patterns/Develop/Updates IA. Check it before adding new colors, radii, or UI conventions — extend existing tokens/patterns rather than inventing new ones.

## Commands

```bash
npm run dev       # Vite dev server (HMR)
npm run build     # tsc -b type-check, then vite build → dist/
npm run preview   # serve the production build locally
npm test          # vitest run (unit tests, e.g. src/data/articles.test.ts)
```

Asset generation (regenerates files under `public/assets/`; tooling lives in `scripts/`, separate from the app — it has its own `scripts/package.json`):
```bash
cd scripts && npm i @google/genai sharp                                       # once
node --env-file="/Users/sjw/ted.urssu/Roam/.env" scripts/gen-assets.mjs      # uses GEMINI_API_KEY_2 from sibling Roam project's .env
node scripts/list-models.mjs                                                  # check which image models the API key supports
```
- `IMAGE_MODEL=gemini-2.5-flash-image node ... scripts/gen-assets.mjs` — force the cheaper/faster model instead of the default `gemini-3-pro-image`.
- Set `DRY_RUN = true` inside `scripts/gen-assets.mjs` to print prompts without calling the API.

## Architecture

**`src/`** — the live app. `main.tsx` mounts `App.tsx`, which sets up `react-router-dom` (`BrowserRouter`) with two routes: `/` → `pages/Home.tsx` (Nav, Hero, About, Work, Journey, Articles, Footer, Grain), `/article/:id` → `pages/Article.tsx`. Actual current tree (run `find src -type f` to re-verify if it drifts):
```
src/
  main.tsx, App.tsx, vite-env.d.ts
  components/   Nav, Hero, About, Work, Journey, Articles, Footer, Grain, Reveal
  pages/        Home, Article
  data/         work.ts, journey.ts, articles.ts (+ articles.test.ts)
  hooks/        useThemeToggle.ts
  styles/       tokens.css, global.css, frames.css, nav.css, hero.css, about.css,
                work.css, journey.css, articles.css, article.css, footer.css,
                card.css, reveal.css
```
Each component owns its own CSS import (`import "../styles/x.css"`) except `frames.css`, which is imported once from `main.tsx` because its `.page-scroll`/`.frame`/`.gutter` rules are shared across Hero/About/Work/Journey/Articles rather than belonging to any one of them — `.page-scroll`'s `position:relative`/`z-index:1` is load-bearing (without it the fixed footer paints over page content). Don't move that import without checking the comment in `main.tsx`.

- 현재 구현은 Figma `MlNLItTzJ2ewyZ7A4ls6yU` node `11:1104` 디자인을 따른다. 토큰은 `src/styles/tokens.css`의 `:root`에 그대로 옮겨져 있다: `--paper #F4EFE4` / `--surface #fff` / `--sand #E9DFC9` / `--ink #171410` / `--ink-deep #1C0F06` / `--muted #7D766A` / `--brand #EF6A2C` / `--shell #171410`, 반경 `--r-card 26` `--r-frame 24` `--r-panel 20` `--r-pill 999`. 색을 바꾸려면 여기만 건드린다.
- 1920 기준 고정값은 뷰포트 스케일로 옮겼다: `--gutter: clamp(24px,19.375vw,372px)`(디자인의 좌우 372px 인셋), `--edge: clamp(16px,1.25vw,24px)`, `--band: clamp(88px,10.4vw,200px)`.
- 폰트 3축: 히어로 대제목 **GmarketSansBold**(noonfonts CDN), 라틴 UI **Inter**, 한글 본문 **Pretendard**(가변, `pretendardvariable.min.css`), 메타/모노 라벨 **IBM Plex Mono**. `--sans`는 `Inter, Pretendard` 순서라 라틴은 Inter, 한글은 Pretendard로 자동 분기된다.
- 다크 모드는 `src/hooks/useThemeToggle.ts`(Nav의 토글 버튼에서 호출) → `html[data-theme="dark"]`에서 토큰만 재정의하고 `localStorage.theme`에 저장한다. 최초 진입은 항상 라이트(OS 설정 무시) — `localStorage`에 저장된 선택이 있을 때만 그걸 따른다.
- 스크롤 인터랙션은 Framer Motion 프리미티브로 구현됐다: `About.tsx`의 hero→about 이음매 라운드는 `useScroll`/`useVelocity`/`useSpring`으로 스크롤 속도에 비례해 코너 radius를 키웠다가 정지 시 감쇠시키는 방식(정적 CSS 라운드가 아님 — 값을 튜닝하려면 실제 트랙패드/마우스휠로 검증할 것, CDP/스크린샷 자동화 스크롤은 진짜 관성 velocity를 만들지 못해 항상 flat으로 보일 수 있다. `docs/decisions/2026-08-23-seed-sidebyside-diff.md` §12 참고). `Work.tsx`는 `useScroll`(section 기준)로 가로 카드 트랙을 스크롤 진행률에 맞춰 스크럽하며, 900px 미만에서는 CSS만으로 일반 `overflow-x:auto` 가로 스크롤 행으로 폴백한다(`work.css`). `Footer.tsx`는 `position:fixed` 커튼 리빌 + `ResizeObserver`로 실측한 footer 높이만큼의 spacer(`#foot-spacer`)를 깔아 아래 콘텐츠를 밀어낸다. `Reveal.tsx`는 Framer Motion `whileInView`(IntersectionObserver 기반) 진입 애니메이션을 감싼 공용 컴포넌트다. 전부 `useReducedMotion`/`prefers-reduced-motion`에서 꺼진다.
- CDN 주의: 예전에 쓰던 `gh/orioncactus/pretendard@.../woff2/PretendardVariable.woff2` 는 **404**다. `gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css` 를 쓴다.
- 아티클 리딩 페이지(`pages/Article.tsx`/`styles/article.css`)는 2026-08-25에 seed-design.io 아티클 와이어프레임을 그대로 참고해 개정됐다: 본문+스티키 목차(ToC) 2단 grid를 걷어내고 헤더·본문·이전/다음 내비 전부를 `.a-col`(`max-width:var(--col)`, `margin-inline:auto`) 단일 중앙 컬럼으로 재구성(2단 grid는 넓은 화면에서 ToC의 빈 grid 트랙이 우측 절반을 잡아먹어 본문이 왼쪽으로 쏠려 보이는 버그였음), `h2` 섹션 번호(`01`/`02`) 제거, 상세 히어로의 kicker 필 배지 자체를 뺌(홈 리스트 카드의 kicker 인덱스 표기는 유지), `.a-back`/`.a-meta`/인용/노트/`a-end` 전체에 걸쳐 있던 10.5~11.5px 모노스페이스·대문자·트래킹 마이크로타이포를 전부 읽히는 크기의 일반 sans로 교체, 메타 줄 점 구분자는 겹치지 않게 하나씩만, 글 끝에 `articles` 배열 순서 기반 이전/다음 글 카드(`.a-pagenav`) 신설. 자세한 배경은 `DESIGN.md` §4.6.

**`scripts/`** — asset-gen tooling, independent of the built app (own `package.json`/deps, not imported by `src/`):
- `gen-assets.mjs` — asset factory. `STYLE` (top of file) is the fixed watercolor-botanical style prompt suffix — do not casually edit, it's the locked "brush" for every generated asset. `CURATED` is the hand-specified core asset list actually wired into the site. `SPECIES`/`SILHOUETTE`/`LEAVES`/`BLOOMS`/`COMPOSITION` + `buildCombos()` are variable pools for bulk exploratory generation (controlled by `USE_COMBOS`/`MAX_COMBO`). Provider is pluggable (`genOpenAI` vs `genGemini`, selected by `PROVIDER`), but Gemini is the active path — it also feeds `ref.jpg`/`ref2.jpg` in as style-reference images alongside the text prompt. `removeBg()` does naive HSL-threshold background removal (strips near-white, low-saturation "paper" pixels) rather than a real matting model — expect rough edges on soft/light subjects; adjust the `L`/`S` thresholds if the cutout looks wrong. Every generated asset is written twice: `<name>.png` (background) and `<name>_nobg.png` (transparent cutout).
- `botanical-prompt-kit.md` — the reusable prompt/variable system behind `gen-assets.mjs`, written to be portable to other image-gen tools too. Consult it before hand-writing new botanical prompts.
- `list-models.mjs`, `ref.jpg`/`ref2.jpg` — supporting files for the generator.

**`public/assets/`** — the asset files actually referenced by the live app (served as-is by Vite); `_nobg` variants are the transparent cutouts components use.

**`design/design-lab.html`** — standalone sandbox for testing fonts/colors/textures/shapes in isolation before they land in the app. Not linked from the live site, not part of the Vite build.

**`writing/`** — long-form copy (retrospective, launch/promo hooks) staged for external publishing (velog, LinkedIn, etc.), not rendered by the site.

**`docs/archive/`** — superseded material kept for reference: prior redesign specs (`docs/archive/*-design.md`), the pre-migration static `index-legacy.html`/`article-legacy.html`, retired exploratory image assets, and old design-reference screenshots. Treat as read-only history, not something to build against. `docs/decisions/` holds the still-relevant design/migration decision docs (e.g. `2026-08-23-react-migration-design.md`, `2026-08-23-seed-sidebyside-diff.md`).

## Working conventions

- **응답 언어/톤**: 이 프로젝트에서 사용자에게 답할 땐 항상 한국어로, 겸손한 톤으로 말한다. 코드/커밋 메시지/PR 본문은 예외(기존 관례대로 영어 유지).
- The site is content-heavy Korean copy tightly bound to the identity/positioning decisions in `README.md` — don't rewrite hero copy, project descriptions, or the 3원칙 without checking README first.
- Visual direction is locked: thin hand-drawn watercolor botanical (vermilion-orange + green on white cold-press paper), paired with restrained editorial typography, max white space. New visual assets or UI additions should match this, not introduce a new style.
- `README.md`'s "진행 상태 & 다음 할 일" section tracks what's actually in progress — check it before assuming a task is unstarted or already done.
