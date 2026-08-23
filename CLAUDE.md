# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

Personal portfolio site + asset pipeline for 신종원 (Shin Jongwon). No framework, no build step — `index.html` is a single self-contained static file (HTML/CSS/JS inline) meant to be opened directly or deployed as-is. `gen-assets.mjs` is a standalone Node script that batch-generates the watercolor botanical illustration assets used on the site via an image-generation API.

Read `README.md` (Korean) first — it has the confirmed identity/positioning copy, the 4 featured projects (Roam, Articket, 오디가, Nower), and the visual direction decisions. Treat it as the source of truth for content/positioning, not something to infer from code.

## Commands

There is no build, lint, or test tooling (`npm test` is a stub). Workflow is:

```bash
open index.html                 # preview the site directly in a browser (file:// 로 동작 — ES module 의존 없음)
python3 -m http.server 8000     # 필요하면 http://localhost:8000/ 로도 확인
open design/design-lab.html     # font/color/texture exploration sandbox
```

Asset generation (regenerates files in `assets/`):
```bash
npm i @google/genai sharp                                       # once
node --env-file="/Users/sjw/ted.urssu/Roam/.env" gen-assets.mjs # uses GEMINI_API_KEY_2 from sibling Roam project's .env
node list-models.mjs                                             # check which image models the API key supports
```
- `IMAGE_MODEL=gemini-2.5-flash-image node ... gen-assets.mjs` — force the cheaper/faster model instead of the default `gemini-3-pro-image`.
- Set `DRY_RUN = true` inside `gen-assets.mjs` to print prompts without calling the API.

## Architecture

**`index.html`** — the live site. Everything (styles, fonts via CDN, scroll/reveal animations) lives inline in one file; there's no component system or templating. Sections are plain `<section>`/`div` blocks in document order; find a section by its content, not by a build manifest.

- 현재 구현은 Figma `MlNLItTzJ2ewyZ7A4ls6yU` node `11:1104` 디자인을 따른다. 토큰은 `:root`에 그대로 옮겨져 있다: `--paper #F4EFE4` / `--surface #fff` / `--sand #E9DFC9` / `--ink #171410` / `--ink-deep #1C0F06` / `--muted #7D766A` / `--brand #EF6A2C` / `--shell #171410`, 반경 `--r-card 26` `--r-frame 24` `--r-panel 20` `--r-pill 999`. 색을 바꾸려면 여기만 건드린다.
- 1920 기준 고정값은 뷰포트 스케일로 옮겼다: `--gutter: clamp(24px,19.375vw,372px)`(디자인의 좌우 372px 인셋), `--edge: clamp(16px,1.25vw,24px)`, `--band: clamp(88px,10.4vw,200px)`.
- 폰트 3축: 히어로 대제목 **GmarketSansBold**(noonfonts CDN), 라틴 UI **Inter**, 한글 본문 **Pretendard**(가변, `pretendardvariable.min.css`), 메타/모노 라벨 **IBM Plex Mono**. `--sans`는 `Inter, Pretendard` 순서라 라틴은 Inter, 한글은 Pretendard로 자동 분기된다.
- 다크 모드는 nav의 `#theme-toggle` 버튼 → `html[data-theme="dark"]`에서 토큰만 재정의하고 `localStorage.theme`에 저장한다. 최초 진입은 항상 라이트(OS 설정 무시) — `localStorage`에 저장된 선택이 있을 때만 그걸 따른다.
- 인터랙션은 3개뿐: 스크롤 리빌(`.rv` + IntersectionObserver, `.d1~.d4` 지연), 섹션별 네이티브 스크롤 스냅(`scroll-snap-type` + `scroll-padding-top:180px`), 캔버스 필름 그레인. 전부 `prefers-reduced-motion`에서 꺼진다. Lenis(JS 스무스 스크롤)는 네이티브 scroll-snap과 충돌해 모션이 부자연스러워져서 제거했다 — 다시 넣지 말 것.
- CDN 주의: 예전에 쓰던 `gh/orioncactus/pretendard@.../woff2/PretendardVariable.woff2` 는 **404**다. `gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css` 를 쓴다.
- `assets/scroll-math.mjs`는 이전 디자인의 단어 하이라이트·와이프 연출용이라 현재 페이지에서는 참조하지 않는다(테스트는 그대로 유효).

**`gen-assets.mjs`** — asset factory, not app code. Key structure:
- `STYLE` (top of file): the fixed watercolor-botanical style prompt suffix — do not casually edit, it's the locked "brush" for every generated asset.
- `CURATED`: hand-specified core asset list (name, aspect ratio, subject prompt) — these are the ones actually wired into the site.
- `SPECIES`/`SILHOUETTE`/`LEAVES`/`BLOOMS`/`COMPOSITION` + `buildCombos()`: variable pools for bulk exploratory generation (controlled by `USE_COMBOS`/`MAX_COMBO`), used to browse options before curating.
- Provider is pluggable (`genOpenAI` vs `genGemini`, selected by `PROVIDER`), but Gemini is the active path — it also feeds `ref.jpg`/`ref2.jpg` in as style-reference images alongside the text prompt, which is what keeps generations visually consistent.
- `removeBg()` does naive HSL-threshold background removal (strips near-white, low-saturation "paper" pixels) rather than a real matting model — expect rough edges on soft/light subjects; adjust the `L`/`S` thresholds if the cutout looks wrong before reaching for a different removal method.
- Every generated asset is written twice: `<name>.png` (background) and `<name>_nobg.png` (transparent cutout).

**`botanical-prompt-kit.md`** — the reusable prompt/variable system behind `gen-assets.mjs`, written to be portable to other image-gen tools too. Consult it before hand-writing new botanical prompts.

**`design/design-lab.html`** — standalone sandbox for testing fonts/colors/textures/shapes in isolation before they land in `index.html`. Not linked from the live site.

**`writing/`** — long-form copy (retrospective, launch/promo hooks) staged for external publishing (velog, LinkedIn, etc.), not rendered by the site.

**`assets/`** — generated output only (plus a couple of manually placed `x-*` exploratory PNGs). Treat as regeneratable; the paired `_nobg` variants are what index.html actually references.

## Working conventions

- The site is content-heavy Korean copy tightly bound to the identity/positioning decisions in `README.md` — don't rewrite hero copy, project descriptions, or the 3원칙 without checking README first.
- Visual direction is locked: thin hand-drawn watercolor botanical (vermilion-orange + green on white cold-press paper), paired with restrained editorial typography, max white space. New visual assets or UI additions should match this, not introduce a new style.
- `README.md`'s "진행 상태 & 다음 할 일" section tracks what's actually in progress — check it before assuming a task (e.g. "redesign index.html with watercolor assets") is unstarted or already done.
