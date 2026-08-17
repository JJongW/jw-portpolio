# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

Personal portfolio site + asset pipeline for 신종원 (Shin Jongwon). No framework, no build step — `index.html` is a single self-contained static file (HTML/CSS/JS inline) meant to be opened directly or deployed as-is. `gen-assets.mjs` is a standalone Node script that batch-generates the watercolor botanical illustration assets used on the site via an image-generation API.

Read `README.md` (Korean) first — it has the confirmed identity/positioning copy, the 4 featured projects (Roam, Articket, 오디가, Nower), and the visual direction decisions. Treat it as the source of truth for content/positioning, not something to infer from code.

## Commands

There is no build, lint, or test tooling (`npm test` is a stub). Workflow is:

```bash
open index.html                 # preview the site directly in a browser
python3 -m http.server 8000       # ...then open http://localhost:8000/ — required since index.html now uses an ES module <script>, which file:// origins block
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

**`index.html`** — the live site. Everything (styles, fonts via CDN `@font-face`, scroll/reveal animations) lives inline in one file; there's no component system or templating. CSS custom properties in `:root` (`--bg`, `--ink`, `--accent`, etc.) define the palette — change theme colors there. Sections are plain `<section>`/`div` blocks in document order; find a section by its content, not by a build manifest.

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
