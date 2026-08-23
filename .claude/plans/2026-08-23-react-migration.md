# React + Framer Motion Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current single-file static site (`index.html` + `article.html`) with a Vite + React + TypeScript + Framer Motion app that renders identically, replacing every hand-rolled scroll effect with Framer Motion primitives, and clean up the repository around it.

**Architecture:** Vite SPA, `react-router-dom` with exactly two routes (`/` and `/article/:id`). Content (work/journey/article data) lives in typed `src/data/*.ts` files, not hardcoded JSX. Framer Motion (`useScroll`, `useVelocity`, `useSpring`, `useTransform`) replaces the vanilla-JS scroll-scrub, velocity-radius, and reveal-on-scroll code.

**Tech Stack:** Vite, React 18, TypeScript, framer-motion, react-router-dom, Vitest (data-layer tests only).

## Global Constraints

- Feature parity only in this pass — port the current visual result 1:1, no new sections/content. Source of truth for every visual value (colors, spacing, radii, breakpoints, copy) is the current `index.html` (672 lines) and `article.html` (620 lines) in the repo root — copy values verbatim, do not re-derive or eyeball them.
- Fonts stay CDN-loaded (Google Fonts Inter/IBM Plex Mono, jsdelivr Pretendard variable, jsdelivr GmarketSansBold) exactly as currently linked — no local font bundling.
- `prefers-reduced-motion` must disable every Framer Motion animation (via `useReducedMotion()`), matching the current per-effect `reduce.matches` checks.
- No test framework exists for visual/animation components in this project and none is being added now — component tasks are verified by running `npm run dev` and checking the browser, not by unit tests. Only the pure-logic data layer (`src/data/articles.ts`'s lookup helper) gets a real Vitest test, because it's the one piece of actual branching logic being ported.
- `--r-card` currently drifts between `16px` (index.html, SEED-corrected) and `26px` (article.html, stale) — unify to `16px` (the SEED-correct value) everywhere in the new tokens file.
- Two assets currently believed "unused exploratory botanical PNGs" are actually referenced by `article.html`'s two article hero images — `assets/x-orange-tree-sparse-and-airy-sparse-leaves-a-single-bloom_nobg.png` (article `roam-retrospective`) and `assets/x-lavender-sprig-windswept-and-leaning-densely-layered-leave_nobg.png` (article `roam-launch-note`). These two must land in `public/assets/`, not the archive.

---

### Task 1: Scaffold the Vite + React + TypeScript project

**Files:**
- Create: `package.json` (overwrite existing — current one only has `gen-assets.mjs` deps, those move to a separate `scripts/package.json` in Task 14)
- Create: `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`
- Create: `index.html` (new Vite entry, replaces current content — current content is preserved via Task 14's archive step, done *before* this overwrite)
- Create: `src/main.tsx`, `src/App.tsx`, `src/vite-env.d.ts`

**Interfaces:**
- Produces: a working `npm run dev` Vite dev server and `npm run build` production build, which every later task builds on top of.

- [ ] **Step 1: Archive the current root `index.html` and `article.html` before they get overwritten**

```bash
mkdir -p docs/archive
cp index.html docs/archive/index-legacy.html
cp article.html docs/archive/article-legacy.html
```

- [ ] **Step 2: Write the new root `package.json`**

```json
{
  "name": "jw-portfolio",
  "private": true,
  "version": "2.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "dependencies": {
    "framer-motion": "^11.11.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.27.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.11",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.2",
    "typescript": "^5.6.3",
    "vite": "^5.4.9",
    "vitest": "^2.1.3"
  }
}
```

- [ ] **Step 3: Write `vite.config.ts`**

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
```

- [ ] **Step 4: Write `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 5: Write `tsconfig.node.json`**

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 6: Write the new Vite entry `index.html`**

Port the `<head>` exactly from `docs/archive/index-legacy.html` lines 1–13 (doctype, lang, meta charset/viewport/description/theme-color, the three `preconnect` links, the two Google Fonts / Pretendard `<link>` tags) — drop the inline `<style>` block (moves to `src/styles`) and the inline `<script>` (moves to `src/main.tsx`).

```html
<!doctype html>
<html lang="ko" data-theme="light">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>신종원, 문제를 먼저 정의하는 개발자</title>
    <meta name="description" content="iOS에서 시작해 제품 전체를 만드는 풀스택 개발자 신종원. 기능보다 문제를 먼저 정의합니다." />
    <meta name="theme-color" content="#F4EFE4" />
    <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet" />
    <link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 7: Write a placeholder `src/main.tsx` and `src/App.tsx` (real content lands in Task 13)**

`src/App.tsx`:
```tsx
export default function App() {
  return <div>scaffold ok</div>;
}
```

`src/main.tsx`:
```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

`src/vite-env.d.ts`:
```ts
/// <reference types="vite/client" />
```

- [ ] **Step 8: Install and verify**

```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```
Expected: dev server starts, `http://localhost:5173` shows "scaffold ok".

- [ ] **Step 9: Commit**

```bash
git add package.json package-lock.json vite.config.ts tsconfig.json tsconfig.node.json index.html src/main.tsx src/App.tsx src/vite-env.d.ts docs/archive/index-legacy.html docs/archive/article-legacy.html
git commit -m "chore: scaffold Vite + React + TypeScript project, archive legacy static HTML"
```

---

### Task 2: Port design tokens and global styles

**Files:**
- Create: `src/styles/tokens.css`
- Create: `src/styles/global.css`
- Modify: `src/main.tsx` (import both stylesheets)

**Interfaces:**
- Produces: every CSS custom property (`--paper`, `--brand`, `--sp-*`, `--ease-*`, etc.) and base element resets that every component task below assumes exist.

- [ ] **Step 1: Write `src/styles/tokens.css`**

Port verbatim from `docs/archive/index-legacy.html` lines 20–91 (the `:root` block, the `@media(min-width:901px)` band override, and the `[data-theme="dark"]` block) plus the `@font-face` at lines 15–18. Apply the one required fix from Global Constraints: this file already has `--r-card:16px` at line 39 — keep it at `16px` (do not use article.html's stale `26px`).

```css
@font-face{font-family:"GmarketSansBold";font-weight:700;font-style:normal;font-display:swap;
  src:url("https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansBold.woff") format("woff");}

:root{
  --paper:#F4EFE4; --surface:#FFFFFF; --sand:#E9DFC9;
  --ink:#171410; --ink-deep:#1C0F06; --muted:#7D766A;
  --brand:#EF6A2C; --shell:#171410; --shell-ink:#F4EFE4;
  --line:rgba(23,20,16,.12); --line-soft:rgba(23,20,16,.08);
  --line-brand:rgba(28,15,6,.18);
  --nav-bg:rgba(255,255,255,.55); --grain-op:.5;

  --r-card:16px; --r-frame:24px; --r-panel:20px; --r-pill:999px; --r-seam:48px;

  --sp-2:2px;--sp-4:4px;--sp-6:6px;--sp-8:8px;--sp-10:10px;--sp-12:12px;
  --sp-14:14px;--sp-16:16px;--sp-18:18px;--sp-20:20px;--sp-24:24px;
  --sp-28:28px;--sp-32:32px;--sp-36:36px;--sp-40:40px;--sp-48:48px;
  --sp-52:52px;--sp-56:56px;--sp-64:64px;

  --gutter:clamp(24px,19.375vw,372px);
  --edge:clamp(16px,1.25vw,24px);
  --band:var(--sp-48);

  --seed-sticky-top:110px;
  --seed-card-gap:24vh;
  --seed-lead-in:95vh;
  --seed-hold-out:65vh;

  --sans:"Inter","Pretendard",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",system-ui,sans-serif;
  --mono:"IBM Plex Mono",ui-monospace,"SF Mono",Menlo,monospace;
  --display:"GmarketSansBold","Pretendard","Inter",sans-serif;

  --ease-linear:cubic-bezier(0,0,1,1);
  --ease-func:cubic-bezier(.35,0,.35,1);
  --ease-enter:cubic-bezier(0,0,.15,1);
  --ease-exit:cubic-bezier(.35,0,1,1);
  --ease-enter-x:cubic-bezier(.03,.4,.1,1);
  --ease-exit-x:cubic-bezier(.35,0,.95,.55);
  --d1:50ms;--d2:100ms;--d3:150ms;--d4:200ms;--d5:250ms;--d6:300ms;
}
@media(min-width:901px){
  :root{ --band:var(--sp-64); }
}
[data-theme="dark"]{
  --paper:#12100D; --surface:#1E1B16; --sand:#2A241B;
  --ink:#F4EFE4; --ink-deep:#1C0F06; --muted:#9A9285;
  --shell:#0B0A08; --shell-ink:#F4EFE4;
  --line:rgba(244,239,228,.14); --line-soft:rgba(244,239,228,.09);
  --nav-bg:rgba(30,27,22,.55); --grain-op:.35;
}
```

- [ ] **Step 2: Write `src/styles/global.css`**

Port verbatim from `docs/archive/index-legacy.html` lines 93–105 (universal box-sizing reset, `html`/`body`/`a`/`img`/`ol,ul`/`::selection`, `#grain` base rules).

```css
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{font-family:var(--sans);background:var(--paper);color:var(--ink);
  line-height:1.5;word-break:keep-all;overflow-wrap:anywhere;
  -webkit-font-smoothing:antialiased;overflow-x:clip;
  transition:background var(--d3) var(--ease-func),color var(--d3) var(--ease-func)}
a{color:inherit;text-decoration:none}
img{display:block;max-width:100%}
ol,ul{list-style:none}
::selection{background:var(--brand);color:#fff}

#grain{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:var(--grain-op);mix-blend-mode:overlay}
@media(prefers-reduced-motion:reduce){#grain{display:none}}
```

- [ ] **Step 3: Import both stylesheets in `src/main.tsx`**

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/tokens.css";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

- [ ] **Step 4: Verify**

```bash
npm run dev
```
Expected: page background is `#F4EFE4` (paper), no console errors about missing CSS custom properties.

- [ ] **Step 5: Commit**

```bash
git add src/styles/tokens.css src/styles/global.css src/main.tsx
git commit -m "feat: port design tokens and global styles from legacy index.html"
```

---

### Task 3: Content data layer (`work`, `journey`, `articles`)

**Files:**
- Create: `src/data/work.ts`
- Create: `src/data/journey.ts`
- Create: `src/data/articles.ts`
- Test: `src/data/articles.test.ts`

**Interfaces:**
- Produces:
  - `WorkItem` type + `workItems: WorkItem[]` (consumed by `Work.tsx` in Task 9)
  - `JourneyItem` type + `journeyItems: JourneyItem[]` (consumed by `Journey.tsx` in Task 10)
  - `Article` type + `articles: Article[]` + `getArticleById(id: string): Article | undefined` (consumed by `Articles.tsx` in Task 11 and `pages/Article.tsx` in Task 13)

- [ ] **Step 1: Write `src/data/work.ts`**

Content ported from `docs/archive/index-legacy.html` lines 413–441 (the four `.work-track .card` articles).

```ts
export type WorkItem = {
  id: string;
  kicker: string;
  title: string;
  desc: string;
  tone: "sand" | "brand" | "white" | "outline";
  meta: string;
  linkLabel: string;
  linkHref: string;
};

export const workItems: WorkItem[] = [
  {
    id: "roam",
    kicker: "01 — LIVE",
    title: "Roam",
    desc: "전시·박람회 AI 관람 동행자. 풀스택 단독 개발.",
    tone: "sand",
    meta: "Next.js · Supabase",
    linkLabel: "roam.ai.kr ↗",
    linkHref: "https://roam.ai.kr",
  },
  {
    id: "articket",
    kicker: "02 — iOS",
    title: "Articket",
    desc: "공연·티켓 발견 & 예매 앱. Clean Architecture.",
    tone: "brand",
    meta: "Swift · UIKit",
    linkLabel: "GitHub ↗",
    linkHref: "https://github.com/JJongW",
  },
  {
    id: "odiga",
    kicker: "03 — WEB",
    title: "오디가",
    desc: "큐레이션 지도 + AI 추천.",
    tone: "white",
    meta: "React",
    linkLabel: "GitHub ↗",
    linkHref: "https://github.com/JJongW",
  },
  {
    id: "nower",
    kicker: "04 — iOS/macOS",
    title: "Nower",
    desc: "캘린더·투두. iCloud 동기화.",
    tone: "outline",
    meta: "SwiftUI",
    linkLabel: "GitHub ↗",
    linkHref: "https://github.com/JJongW/Nower",
  },
];
```

- [ ] **Step 2: Write `src/data/journey.ts`**

Content ported from `docs/archive/index-legacy.html` lines 452–471 (the four `.bento-tile` articles).

```ts
export type JourneyItem = {
  id: string;
  year: string;
  title: string;
  desc: string;
  tone: "brand" | "sand" | "white" | "outline";
};

export const journeyItems: JourneyItem[] = [
  {
    id: "exhibition",
    year: "2020–2024",
    title: "전자전시회 · 하드웨어 + SW",
    desc: "무인 QR 사물함, 자동 서빙 로봇 제작.",
    tone: "brand",
  },
  {
    id: "youersu",
    year: "2022–2026",
    title: "유어슈 · iOS 개발팀",
    desc: "MVC → MVVM-Clean 전환. RxSwift·SwiftUI·Tuist.",
    tone: "sand",
  },
  {
    id: "hackathon",
    year: "2026.05",
    title: "Startup DNA Hackathon 최우수상",
    desc: "이후 Articket으로 이어졌다.",
    tone: "white",
  },
  {
    id: "roam-launch",
    year: "2026",
    title: "HCI 칼리지 10기 → Roam 출시",
    desc: "문제 정의부터 구현·운영까지.",
    tone: "outline",
  },
];
```

- [ ] **Step 3: Write `src/data/articles.ts`**

Two real articles ported verbatim, plus two "coming soon" placeholder cards. For `bodyHtml`, copy the `.prose` element's **inner HTML** verbatim:
- `roam-retrospective`: copy from `docs/archive/article-legacy.html` starting at the `<article class="prose">` opening tag on line 302 through its matching closing `</article>` on line 376 — take only what's *inside* those tags.
- `roam-launch-note`: copy the equivalent `.prose` inner HTML block for the second article (starts a few lines after line 383's `data-doc="roam-launch-note"` opening, ends before that article's closing `</div>` around line 448).

The `figure`/hero image path for each article is copied from its `<header class="a-hero">` block: `roam-retrospective` uses `assets/x-orange-tree-sparse-and-airy-sparse-leaves-a-single-bloom_nobg.png`, `roam-launch-note` uses `assets/x-lavender-sprig-windswept-and-leaning-densely-layered-leave_nobg.png` (see Global Constraints — these two assets stay live).

```ts
export type Article = {
  id: string;
  kicker: string;
  title: string;
  desc: string;
  tone: "sand" | "brand" | "white" | "outline";
  soon?: boolean;
  meta?: string;
  readMinutes?: number;
  heroImage?: string;
  dek?: string;
  tags?: string[];
  bodyHtml?: string;
};

export const articles: Article[] = [
  {
    id: "roam-retrospective",
    kicker: "01 — RETROSPECTIVE",
    title: "Roam 제작 회고",
    desc: "동선을 짜주는 앱을 만들다가, 동선을 버린 이야기.",
    tone: "sand",
    meta: "Roam · Next.js · Supabase",
    readMinutes: 12,
    heroImage: "/assets/x-orange-tree-sparse-and-airy-sparse-leaves-a-single-bloom_nobg.png",
    dek: "전시·박람회 가이드 Roam을 두 달간 만든 회고. “AI가 최적 동선을 짜주는 앱”으로 시작했다가, 동선을 버리고 “먼저 다녀온 친구”로 방향을 통째로 틀었다. 잘한 것보다 어디서 틀었고 뭘 배웠는지를 담담하게 적었다.",
    tags: ["회고", "기획", "UX"],
    bodyHtml: "<!-- PASTE the .prose inner HTML from docs/archive/article-legacy.html lines ~303-375 here verbatim -->",
  },
  {
    id: "roam-launch-note",
    kicker: "02 — LAUNCH",
    title: "Roam 런칭 노트",
    desc: "출시 직전에 정리한 메시지와 훅.",
    tone: "brand",
    meta: "Roam",
    readMinutes: 5,
    heroImage: "/assets/x-lavender-sprig-windswept-and-leaning-densely-layered-leave_nobg.png",
    dek: "Roam 회고를 발행하면서 채널별로 훅을 따로 잡았다. 복붙 대신 각 채널의 결에 맞는 앵글을 골랐고, 그 기준을 함께 남긴다.",
    tags: [],
    bodyHtml: "<!-- PASTE the .prose inner HTML for roam-launch-note from docs/archive/article-legacy.html here verbatim -->",
  },
  {
    id: "soon-1",
    kicker: "03 — 준비 중",
    title: "—",
    desc: "다음 글을 쓰는 중입니다.",
    tone: "white",
    soon: true,
  },
  {
    id: "soon-2",
    kicker: "04 — 준비 중",
    title: "—",
    desc: "다음 글을 쓰는 중입니다.",
    tone: "outline",
    soon: true,
  },
];

export function getArticleById(id: string): Article | undefined {
  return articles.find((a) => a.id === id && !a.soon);
}
```

**Important:** the two `<!-- PASTE ... -->` placeholders are the one spot in this plan where the actual prose HTML must be copied in by hand from `docs/archive/article-legacy.html` before Step 4 — the article bodies are several thousand words each and reproducing them a second time inside this plan file would just be redundant duplication of text that already exists verbatim in the archived file. Copy-paste, don't retype.

- [ ] **Step 4: Write `src/data/articles.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import { getArticleById, articles } from "./articles";

describe("getArticleById", () => {
  it("returns the matching article for a known id", () => {
    const result = getArticleById("roam-retrospective");
    expect(result?.title).toBe("Roam 제작 회고");
  });

  it("returns undefined for an unknown id", () => {
    expect(getArticleById("does-not-exist")).toBeUndefined();
  });

  it("returns undefined for a 'soon' placeholder id", () => {
    expect(getArticleById("soon-1")).toBeUndefined();
  });

  it("has exactly two real (non-soon) articles", () => {
    expect(articles.filter((a) => !a.soon)).toHaveLength(2);
  });
});
```

- [ ] **Step 5: Run the test to verify it fails (module doesn't fully exist yet if done out of order) then passes**

```bash
npm run test -- src/data/articles.test.ts
```
Expected: 4 passed.

- [ ] **Step 6: Commit**

```bash
git add src/data/work.ts src/data/journey.ts src/data/articles.ts src/data/articles.test.ts
git commit -m "feat: add typed content data layer for work/journey/articles"
```

---

### Task 4: `useThemeToggle` hook

**Files:**
- Create: `src/hooks/useThemeToggle.ts`

**Interfaces:**
- Produces: `useThemeToggle(): { theme: "light" | "dark"; toggle: () => void }` — sets `document.documentElement.dataset.theme` and the `<meta name="theme-color">` tag as a side effect, persists to `localStorage`. Consumed by `Nav.tsx` (Task 6).

- [ ] **Step 1: Write the hook**

Logic ported from `docs/archive/index-legacy.html` lines 540–557.

```ts
import { useCallback, useEffect, useState } from "react";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#12100D" : "#F4EFE4");
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* ignore (private browsing etc.) */
  }
}

export function useThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return (localStorage.getItem("theme") as Theme | null) ?? "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  return { theme, toggle };
}
```

- [ ] **Step 2: Verify it compiles**

```bash
npx tsc -b --noEmit
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useThemeToggle.ts
git commit -m "feat: add useThemeToggle hook"
```

---

### Task 5: `Grain` component

**Files:**
- Create: `src/components/Grain.tsx`

**Interfaces:**
- Produces: `<Grain />` — a `<canvas id="grain">` that self-animates via `requestAnimationFrame`, no props. Consumed by `Home.tsx` and `Article.tsx`.

- [ ] **Step 1: Write the component**

Logic ported from `docs/archive/index-legacy.html` lines 599–612, converted to a `useEffect` with cleanup (the original had no cleanup since it never unmounted; React requires cancelling the rAF loop on unmount).

```tsx
import { useEffect, useRef } from "react";

export default function Grain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let rafId = 0;

    function resize() {
      canvas!.width = innerWidth;
      canvas!.height = innerHeight;
    }
    resize();
    addEventListener("resize", resize);

    function draw() {
      frame++;
      if (frame % 3 === 0) {
        const img = ctx!.createImageData(canvas!.width, canvas!.height);
        const d = img.data;
        for (let i = 0; i < d.length; i += 4) {
          d[i] = d[i + 1] = d[i + 2] = 128;
          d[i + 3] = Math.random() * 12;
        }
        ctx!.putImageData(img, 0, 0);
      }
      rafId = requestAnimationFrame(draw);
    }
    rafId = requestAnimationFrame(draw);

    return () => {
      removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas id="grain" ref={canvasRef} aria-hidden="true" />;
}
```

- [ ] **Step 2: Verify it compiles**

```bash
npx tsc -b --noEmit
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/Grain.tsx
git commit -m "feat: add Grain film-grain canvas component"
```

---

### Task 6: CSS for nav, frames, and hero

**Files:**
- Create: `src/styles/nav.css`
- Create: `src/styles/frames.css`
- Create: `src/styles/hero.css`

**Interfaces:**
- Produces: the class names `.nav`, `.nav.nav--hidden`, `.nav-wm`, `.nav-links`, `.nav-toggle`, `.page-scroll`, `.frame`, `.frame--light`, `.frame--dark`, `.gutter`, `.hero`, `.hero-inner`, `.hero-top`, `.badge`, `.hero-note`, `.hero-main`, `.hero-title`, `.hero-art` — consumed by `Nav.tsx` (Task 7) and `Hero.tsx` (Task 8).

- [ ] **Step 1: Write `src/styles/nav.css`**

Port verbatim from `docs/archive/index-legacy.html` lines 107–127.

```css
.nav{position:fixed;top:22px;left:50%;transform:translateX(-50%);z-index:100;
  display:flex;align-items:center;gap:22px;padding:12px 14px 12px 22px;
  background:var(--nav-bg);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);
  border:1px solid var(--line-soft);border-radius:var(--r-pill);
  box-shadow:0 8px 24px -8px rgba(0,0,0,.28);max-width:calc(100vw - 32px);
  transition:transform var(--d4) var(--ease-func),opacity var(--d4) var(--ease-func)}
.nav.nav--hidden{transform:translate(-50%,-140%);opacity:0}
@media(prefers-reduced-motion:reduce){.nav{transition:none}}
.nav-wm{font-size:13.5px;font-weight:800;letter-spacing:.27px;white-space:nowrap;color:var(--ink)}
.nav-links{display:flex;gap:22px}
.nav-links a{font-size:12.5px;font-weight:600;color:var(--muted);white-space:nowrap;
  transition:color var(--d3) var(--ease-func)}
.nav-links a:hover,.nav-links a.is-active{color:var(--ink)}
.nav-toggle{font-family:var(--mono);font-size:10.5px;font-weight:600;letter-spacing:.63px;
  text-transform:uppercase;color:var(--muted);background:none;cursor:pointer;
  border:1px solid var(--line-soft);border-radius:var(--r-pill);padding:7px 13px;
  white-space:nowrap;flex:none;
  transition:color var(--d3) var(--ease-func),border-color var(--d3) var(--ease-func)}
.nav-toggle:hover{color:var(--ink);border-color:var(--line)}
@media(max-width:640px){.nav{gap:14px;padding:10px 12px 10px 16px}.nav-links{display:none}}
```

- [ ] **Step 2: Write `src/styles/frames.css`**

Port verbatim from `docs/archive/index-legacy.html` lines 129–147, 176, 199–212 (the `.page-scroll`, `.frame`, `.frame--light`, `.frame--dark`, `.gutter`, `#about{display:block;min-height:0}`, and the full `#about` full-bleed + velocity-radius rule with its explanatory comments — keep the comments, they're load-bearing context for the next engineer).

```css
.page-scroll{position:relative;z-index:1}
.frame{padding:20px var(--edge)}
.frame--light{background:var(--paper)}
/* .frame--light must stay position:static — giving it its own z-index traps
   #about's z-index inside light's stacking context so it can never out-rank
   the sibling .frame--dark. See docs/decisions/2026-08-23-seed-sidebyside-diff.md
   §10/§11 for the full incident writeup. */
.frame--dark{background:var(--shell);color:var(--shell-ink);border-radius:0;
  padding:var(--r-frame) var(--edge) 0;position:relative;z-index:1;
  margin-top:calc(-1 * var(--r-seam))}
.gutter{padding-inline:var(--gutter)}

#about{display:block;min-height:0;background:var(--paper);position:relative;z-index:2;
  border-radius:0;margin-inline:calc(-1 * var(--edge))}
/* #about's own box must be full-bleed (cancel .frame's padding-inline) even
   though its content is separately inset via .split.gutter — otherwise
   .frame--dark shows a square nick outside the curve at both edges instead
   of the curve reaching the real corner (see §13 of the same doc above).
   border-radius here is the *rest* value (0) — the SeamRadius component
   (Task 8) drives it up to var(--r-seam) via inline style during active
   scroll velocity, then eases back down. */
```

- [ ] **Step 3: Write `src/styles/hero.css`**

Port verbatim from `docs/archive/index-legacy.html` lines 149–165.

```css
.hero{background:var(--paper);border-radius:var(--r-frame);overflow:hidden;
  min-height:min(1200px,92vh);padding:clamp(110px,7.8vw,150px) 0 20px;
  display:flex;flex-direction:column;justify-content:center}
.hero-inner{display:flex;flex-direction:column;gap:clamp(32px,2.9vw,56px)}
.hero-top{display:flex;align-items:flex-start;justify-content:space-between;gap:24px}
.badge{display:inline-block;background:var(--brand);color:var(--ink-deep);
  border-radius:var(--r-pill);padding:7px 16px;
  font-size:12px;font-weight:700;letter-spacing:.84px;text-transform:uppercase;white-space:nowrap}
.hero-note{max-width:267px;text-align:right;color:var(--muted);
  font-size:13.5px;font-weight:600;line-height:20.25px;padding-right:20px}
.hero-main{display:grid;grid-template-columns:minmax(0,1fr) auto;
  gap:clamp(32px,8.3vw,160px);align-items:center}
.hero-title{font-family:var(--display);font-weight:700;
  font-size:clamp(52px,6.25vw,120px);line-height:1.04;letter-spacing:-.028em;color:var(--ink)}
.hero-art{width:clamp(220px,24.2vw,464px);aspect-ratio:1;border-radius:var(--r-panel);overflow:hidden}
.hero-art img{width:100%;height:100%;object-fit:cover}
```

- [ ] **Step 4: Commit**

```bash
git add src/styles/nav.css src/styles/frames.css src/styles/hero.css
git commit -m "feat: port nav/frames/hero CSS"
```

---

### Task 7: `Nav` component

**Files:**
- Create: `src/components/Nav.tsx`

**Interfaces:**
- Consumes: `useThemeToggle()` from Task 4.
- Produces: `<Nav />` — no props, reads `location` internally for active-link state. Consumed by `Home.tsx` and `Article.tsx`.

- [ ] **Step 1: Write the component**

Logic ported from `docs/archive/index-legacy.html` lines 348–357 (markup) and 572–597 (scroll-driven active-link sync + hide/show behavior). Both scroll listeners are combined into one rAF-batched handler (the original used two separate `ticking` flags for two separate listeners — collapse to one, same effect, simpler).

```tsx
import { useEffect, useRef, useState } from "react";
import { useThemeToggle } from "../hooks/useThemeToggle";
import "../styles/nav.css";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#articles", label: "Articles" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const { theme, toggle } = useThemeToggle();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hidden, setHidden] = useState(true);
  const ticking = useRef(false);

  useEffect(() => {
    function sync() {
      const y = window.scrollY + innerHeight * 0.35;
      let active = 0;
      let best = -1;
      LINKS.forEach((link, i) => {
        const target = document.querySelector(link.href);
        if (!target) return;
        const top = target.getBoundingClientRect().top + window.scrollY;
        if (top <= y && top > best) {
          best = top;
          active = i;
        }
      });
      setActiveIndex(active);
      setHidden(window.scrollY < 80);
    }

    function onScroll() {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(() => {
          sync();
          ticking.current = false;
        });
      }
    }

    sync();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav${hidden ? " nav--hidden" : ""}`} aria-label="주요">
      <a className="nav-wm" href="#top">SHIN JONGWON</a>
      <div className="nav-links">
        {LINKS.map((link, i) => (
          <a key={link.href} href={link.href} className={i === activeIndex ? "is-active" : undefined}>
            {link.label}
          </a>
        ))}
      </div>
      <button
        className="nav-toggle"
        type="button"
        aria-pressed={theme === "dark"}
        onClick={toggle}
      >
        {theme === "dark" ? "Light" : "Dark"}
      </button>
    </nav>
  );
}
```

- [ ] **Step 2: Verify it compiles**

```bash
npx tsc -b --noEmit
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/Nav.tsx
git commit -m "feat: add Nav component with scroll hide/show and active-link sync"
```

---

### Task 8: `Hero` and `About` components (with the velocity-driven seam radius)

**Files:**
- Create: `src/components/Hero.tsx`
- Create: `src/components/About.tsx`
- Create: `src/styles/about.css`

**Interfaces:**
- Consumes: `workItems`-style pattern is not used here (About uses its own inline principle data — it's fixed editorial copy, not a growing list like work/journey, so it stays inline JSX per the "don't over-abstract" guidance in the design spec).
- Produces: `<Hero />` and `<About />` — no props. `About` internally owns the `useVelocity`/`useSpring`-driven border-radius on its root element. Both consumed by `Home.tsx` (Task 13).

- [ ] **Step 1: Write `src/styles/about.css`**

Port verbatim from `docs/archive/index-legacy.html` lines 167–175, 213–236 (section shell comment, `.band`, `.band--tight`, `.h2`, `.split`, `.principles,.cards`, `.principle` and its tone variants).

```css
.band{padding-block:var(--band);min-height:min(1200px,92vh);
  display:flex;flex-direction:column;justify-content:center}
.band--tight{padding-block:clamp(56px,5vw,96px);min-height:min(1200px,92vh);
  display:flex;flex-direction:column;justify-content:center}
.h2{font-size:clamp(26px,2.19vw,42px);font-weight:800;letter-spacing:-.015em;line-height:1.22}
.split{display:flex;gap:64px;align-items:flex-start}
.split .h2{position:sticky;top:var(--seed-sticky-top)}

.principles,.cards{display:flex;flex-direction:column;gap:20px;flex:1;min-width:0;
  padding:var(--seed-lead-in) 0 var(--seed-hold-out)}
@media(min-width:901px){.principles,.cards{gap:var(--seed-card-gap)}}
.principle{border-radius:var(--r-card);padding:30px;min-height:420px;max-width:640px;
  display:flex;flex-direction:column;justify-content:space-between;gap:32px}
.principle:hover{filter:brightness(1.06)}
.principle .n{font-size:13px;font-weight:800;opacity:.6}
.principle h3{font-size:19px;font-weight:800;letter-spacing:-.01em;padding-top:18px}
.principle p{font-size:13px;line-height:20.15px;opacity:.78;margin-top:8px}
.p--brand{background:var(--brand);color:var(--ink-deep)}
.p--white{background:var(--surface);color:var(--ink)}
.p--sand{background:var(--sand);color:var(--ink)}
[data-theme="dark"] .p--sand{color:var(--ink)}

@media(max-width:900px){
  .split{display:block;gap:32px}
  .split .h2{position:static}
  .principles,.cards{padding:0;gap:20px}
}
@media(max-width:560px){
  .principle{padding:22px;min-height:0}
}
```

- [ ] **Step 2: Write `src/components/Hero.tsx`**

Markup ported from `docs/archive/index-legacy.html` lines 367–382. `Reveal` is the scroll-reveal wrapper built in Task 12 — for this task, stub it as a plain `<div>` (Task 12 swaps it in) so Hero/About aren't blocked waiting on the reveal system.

```tsx
import "../styles/hero.css";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-inner gutter">
        <div className="hero-top">
          <span className="badge">Full-Stack Product Developer</span>
          <p className="hero-note">
            iOS로 시작해 제품 전체를 만든다.<br />기획·UX·디자인·개발까지 혼자 끝까지 간다.
          </p>
        </div>
        <div className="hero-main">
          <h1 className="hero-title">문제를<br />먼저<br />정의한다</h1>
          <figure className="hero-art">
            <img
              src="/assets/portpolio_asset/human_take_photo.png"
              width={464}
              height={464}
              alt="카메라를 든 사람 일러스트"
            />
          </figure>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 3: Write `src/components/About.tsx`**

Markup ported from `docs/archive/index-legacy.html` lines 384–402. The velocity-radius logic is ported from lines 618–634, replacing the manual `lastY`/lerp loop with Framer Motion's `useScroll` + `useVelocity` + `useSpring`, and the manual `about.style.borderRadius` write with a `motion.section` + `useTransform` mapping the spring value to a clamped `0–48px` radius string.

```tsx
import { useReducedMotion, useScroll, useSpring, useTransform, useVelocity, motion } from "framer-motion";
import "../styles/about.css";

const PRINCIPLES = [
  { n: "01", title: "문제부터 의심한다", desc: "기능이 아니라 사용자의 맥락을 먼저 정의한다.", tone: "p--brand" },
  { n: "02", title: "혼자 끝까지 간다", desc: "기획·UX·디자인·개발·데이터·운영까지 직접 세운다.", tone: "p--white" },
  { n: "03", title: "실패를 감추지 않는다", desc: "조용한 실패를 시끄럽게 만들어 표면으로 끌어올린다.", tone: "p--sand" },
] as const;

const MAX_RADIUS = 48;

export default function About() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const springVelocity = useSpring(velocity, { stiffness: 300, damping: 40 });
  const radius = useTransform(springVelocity, (v) =>
    Math.min(MAX_RADIUS, Math.abs(v) * 0.12)
  );
  const borderRadius = useTransform(radius, (r) => `0 0 ${r.toFixed(1)}px ${r.toFixed(1)}px`);

  return (
    <motion.section
      className="band"
      id="about"
      style={reduceMotion ? undefined : { borderRadius }}
    >
      <div className="split gutter">
        <h2 className="h2">사고하는 방식에 대한 태도</h2>
        <div className="principles">
          {PRINCIPLES.map((p) => (
            <article key={p.n} className={`principle ${p.tone}`}>
              <div className="n">{p.n}</div>
              <div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
```

Note on the velocity→radius constant (`* 0.12`): the original vanilla version used `Math.abs(dy_per_frame) * 2.2` where `dy` was a raw per-frame scrollY delta (pixels per ~16ms frame). `useVelocity` in Framer Motion reports pixels **per second**, which is roughly 60× a per-frame delta — so the equivalent constant is `2.2 / 60 ≈ 0.0367`, but because `useSpring` on top of `useVelocity` already smooths and phase-shifts the signal, `0.12` is a starting point, not a derived-exact value. **This needs manual tuning against a real trackpad scroll in Task 15's verification step** — watch the seam during an actual fast scroll and adjust the multiplier and spring `stiffness`/`damping` until it looks like the SEED reference (curves during momentum, flat at rest), the same way the original constant was reached by trial in this session.

- [ ] **Step 4: Verify it compiles and renders**

```bash
npm run dev
```
Expected: hero renders with photo, About section renders three principle cards, no console errors.

- [ ] **Step 5: Commit**

```bash
git add src/components/Hero.tsx src/components/About.tsx src/styles/about.css
git commit -m "feat: add Hero and About components, port velocity-driven seam radius to Framer Motion"
```

---

### Task 9: `Work` component (Framer-driven horizontal scrub)

**Files:**
- Create: `src/components/Work.tsx`
- Create: `src/styles/work.css`

**Interfaces:**
- Consumes: `workItems` from `src/data/work.ts` (Task 3).
- Produces: `<Work />` — no props. Consumed by `Home.tsx`.

- [ ] **Step 1: Write `src/styles/work.css`**

Port verbatim from `docs/archive/index-legacy.html` lines 178–198.

```css
.work-wrap{position:relative;height:100vh}
.work-pin{position:sticky;top:0;height:100vh;overflow:hidden;
  display:flex;flex-direction:column;justify-content:center;gap:var(--sp-40)}
.work-track{display:flex;gap:var(--sp-24);will-change:transform}
.work-track .card{flex:0 0 clamp(280px,32vw,420px)}
@media(prefers-reduced-motion:reduce){
  .work-wrap{height:auto}
  .work-pin{position:static;height:auto}
  .work-track{flex-wrap:wrap;transform:none!important}
}
@media(max-width:900px){
  .work-wrap{height:auto}
  .work-pin{position:static;height:auto}
  .work-track{overflow-x:auto;transform:none!important;scroll-snap-type:x proximity;
    padding-bottom:var(--sp-16)}
  .work-track .card{scroll-snap-align:start;flex-basis:80vw}
}
```

Also port the shared `.card`/tone classes from lines 243–260 (these are reused by both Work and Articles — put them in a new shared file):

- [ ] **Step 2: Write `src/styles/card.css`** (shared by Work and Articles)

```css
.card{border-radius:var(--r-card);padding:28px;min-height:230px;max-width:640px;
  display:flex;flex-direction:column}
.card:hover{filter:brightness(1.06)}
.card .kicker{font-family:var(--mono);font-size:11px;font-weight:600;letter-spacing:.44px;opacity:.65}
.card h3{font-size:23px;font-weight:800;letter-spacing:-.01em;margin-top:20px}
.card .desc{font-size:12.5px;line-height:19.38px;opacity:.75;margin-top:8px}
.card .meta{margin-top:auto;padding-top:16px;border-top:1px solid var(--line);
  display:flex;align-items:center;justify-content:space-between;gap:16px;opacity:.72;
  font-family:var(--mono);font-size:11px;font-weight:500}
.card .meta a{transition:opacity var(--d3) var(--ease-func)}
.card .meta a:hover{opacity:.6}
.c--sand{background:var(--sand);color:var(--ink)}
.c--brand{background:var(--brand);color:var(--ink-deep)}
.c--brand .meta{border-top-color:var(--line-brand)}
.c--white{background:var(--surface);color:var(--ink)}
.c--outline{background:var(--sand);color:var(--ink-deep);border:1px solid var(--line)}
[data-theme="dark"] .c--outline{color:var(--ink)}
.card--soon{opacity:.55}
```

- [ ] **Step 3: Write `src/components/Work.tsx`**

Markup ported from `docs/archive/index-legacy.html` lines 410–444. Scroll-scrub logic ported from lines 649–668, replacing the manual `-section.getBoundingClientRect().top / runway` + `track.style.transform` writes with `useScroll({ target: sectionRef, offset: ["start start", "end end"] })` feeding `useTransform` directly into a `motion.div`'s `x`. Framer's `offset:["start start","end end"]` on a section whose height already equals `100vh + scrollable` (set via a `useLayoutEffect` measuring the track, same as the original `layout()` function) reproduces the same 0→1 progress range as the manual version.

```tsx
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { workItems } from "../data/work";
import "../styles/work.css";
import "../styles/card.css";

export default function Work() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [sectionHeight, setSectionHeight] = useState<number>();
  const [scrollable, setScrollable] = useState(0);

  const isNarrow = typeof window !== "undefined" && matchMedia("(max-width:900px)").matches;
  const disabled = reduceMotion || isNarrow;

  useLayoutEffect(() => {
    if (disabled) return;
    function layout() {
      const track = trackRef.current;
      if (!track || !track.parentElement) return;
      const s = Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
      setScrollable(s);
      setSectionHeight(s > 0 ? innerHeight + s : innerHeight);
    }
    layout();
    addEventListener("resize", layout, { passive: true });
    return () => removeEventListener("resize", layout);
  }, [disabled]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollable]);

  return (
    <section
      className="work-wrap"
      id="work"
      ref={sectionRef}
      style={disabled ? undefined : { height: sectionHeight }}
    >
      <div className="work-pin">
        <h2 className="h2 gutter">
          고민해보면서 프로덕트로<br />만들어본 경험
        </h2>
        <motion.div
          className="work-track gutter"
          ref={trackRef}
          style={disabled ? undefined : { x }}
        >
          {workItems.map((item) => (
            <article key={item.id} className={`card c--${item.tone}`}>
              <div className="kicker">{item.kicker}</div>
              <h3>{item.title}</h3>
              <p className="desc">{item.desc}</p>
              <div className="meta">
                <span>{item.meta}</span>
                <a href={item.linkHref} target="_blank" rel="noopener">{item.linkLabel}</a>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Verify**

```bash
npm run dev
```
Expected: work section renders 4 cards; on desktop width, scrolling through the section moves the cards horizontally; on a narrow viewport (resize below 900px) the cards fall back to a horizontally-scrollable row instead.

- [ ] **Step 5: Commit**

```bash
git add src/components/Work.tsx src/styles/work.css src/styles/card.css
git commit -m "feat: add Work component with Framer Motion horizontal scroll-scrub"
```

---

### Task 10: `Journey` component

**Files:**
- Create: `src/components/Journey.tsx`
- Create: `src/styles/journey.css`

**Interfaces:**
- Consumes: `journeyItems` from `src/data/journey.ts` (Task 3).
- Produces: `<Journey />` — no props. Consumed by `Home.tsx`.

- [ ] **Step 1: Write `src/styles/journey.css`**

Port verbatim from `docs/archive/index-legacy.html` lines 262–281 — the `nth-child(4n+…)` repeating pattern is the whole point of this component (lets `journeyItems` grow past 4 without touching CSS), keep it exactly as-is.

```css
.bento{display:grid;grid-template-columns:4fr 3fr 5fr;
  grid-auto-rows:minmax(140px,1fr);grid-auto-flow:row dense;gap:var(--sp-12)}
.bento-tile{border-radius:12px;padding:24px;display:flex;flex-direction:column;
  justify-content:flex-end}
.bento-tile:hover{filter:brightness(1.06)}
.bento-tile:nth-child(4n+1){grid-column:1;grid-row:span 2}
.bento-tile:nth-child(4n+2){grid-column:2;grid-row:span 1}
.bento-tile:nth-child(4n+3){grid-column:2;grid-row:span 1}
.bento-tile:nth-child(4n){grid-column:3;grid-row:span 2}
.tl-year{font-family:var(--mono);font-size:12px;font-weight:600;opacity:.7;white-space:nowrap}
.tl-title{font-size:17px;font-weight:800;letter-spacing:-.01em;margin-top:10px}
.tl-desc{font-size:12.5px;opacity:.75;margin-top:6px;line-height:1.5}
@media(max-width:900px){
  .bento{grid-template-columns:1fr;grid-template-rows:none}
  .bento-tile{grid-column:1!important;grid-row:auto!important;min-height:140px}
}
```

- [ ] **Step 2: Write `src/components/Journey.tsx`**

Markup structure ported from `docs/archive/index-legacy.html` lines 446–473, now data-driven.

```tsx
import { journeyItems } from "../data/journey";
import "../styles/journey.css";

export default function Journey() {
  return (
    <section className="band--tight" id="journey">
      <h2 className="h2 gutter" style={{ paddingBottom: "var(--sp-40)" }}>여정</h2>
      <div className="bento gutter">
        {journeyItems.map((item) => (
          <article key={item.id} className={`bento-tile c--${item.tone}`}>
            <div className="tl-year">{item.year}</div>
            <div className="tl-title">{item.title}</div>
            <div className="tl-desc">{item.desc}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Verify**

```bash
npm run dev
```
Expected: 4 bento tiles render in the large/small/small/large pattern.

- [ ] **Step 4: Commit**

```bash
git add src/components/Journey.tsx src/styles/journey.css
git commit -m "feat: add Journey bento grid component"
```

---

### Task 11: `Articles` component

**Files:**
- Create: `src/components/Articles.tsx`
- Create: `src/styles/articles.css`

**Interfaces:**
- Consumes: `articles` from `src/data/articles.ts` (Task 3), `react-router-dom`'s `Link`.
- Produces: `<Articles />` — no props. Consumed by `Home.tsx`.

- [ ] **Step 1: Write `src/styles/articles.css`**

Port verbatim from `docs/archive/index-legacy.html` lines 238–242.

```css
.cards-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--sp-20)}
@media(max-width:900px){.cards-grid{grid-template-columns:1fr;gap:var(--sp-40)}}
```

- [ ] **Step 2: Write `src/components/Articles.tsx`**

Markup ported from `docs/archive/index-legacy.html` lines 475–503. Real articles link to `/article/:id` via `react-router-dom`'s `Link`; "soon" placeholders render as non-interactive `<article>` (matching the original, which used `<a>` only for the two real cards and plain `<article>` for the two placeholders).

```tsx
import { Link } from "react-router-dom";
import { articles } from "../data/articles";
import "../styles/articles.css";

export default function Articles() {
  return (
    <section className="band" id="articles">
      <h2 className="h2 gutter" style={{ paddingBottom: "var(--sp-40)" }}>종원의 아티클</h2>
      <div className="cards-grid gutter">
        {articles.map((a) =>
          a.soon ? (
            <article key={a.id} className={`card c--${a.tone} card--soon`}>
              <div className="kicker">{a.kicker}</div>
              <h3>{a.title}</h3>
              <p className="desc">{a.desc}</p>
              <div className="meta"><span>—</span><span>—</span></div>
            </article>
          ) : (
            <Link key={a.id} to={`/article/${a.id}`} className={`card c--${a.tone}`}>
              <div className="kicker">{a.kicker}</div>
              <h3>{a.title}</h3>
              <p className="desc">{a.desc}</p>
              <div className="meta">
                <span>약 {a.readMinutes}분</span>
                <span>읽기 ↗</span>
              </div>
            </Link>
          )
        )}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Verify**

```bash
npm run dev
```
Expected: 4 article cards render, first two are clickable links (browser shows a URL preview to `/article/roam-retrospective` etc. on hover), last two look dimmed and inert.

- [ ] **Step 4: Commit**

```bash
git add src/components/Articles.tsx src/styles/articles.css
git commit -m "feat: add Articles component"
```

---

### Task 12: `Footer`, `SeamRadius` cleanup, and the `Reveal` scroll-in wrapper

**Files:**
- Create: `src/components/Footer.tsx`
- Create: `src/components/Reveal.tsx`
- Create: `src/styles/footer.css`
- Create: `src/styles/reveal.css`
- Modify: `src/components/Hero.tsx`, `src/components/About.tsx` (swap the plain wrappers for `<Reveal>`)

**Interfaces:**
- Produces: `<Footer />` (no props) and `<Reveal delay?: 1|2|3>` (wraps children, fades/translates them in on scroll-into-view via Framer's `whileInView`, replacing the `IntersectionObserver` + `.rv`/`.in` class-toggle approach). Consumed by `Home.tsx`, `Article.tsx`, and retrofitted into `Hero`/`About`.

- [ ] **Step 1: Write `src/styles/footer.css`**

Port verbatim from `docs/archive/index-legacy.html` lines 283–312.

```css
.foot{background:var(--brand);color:var(--ink-deep);
  padding:calc(clamp(56px,5vw,96px) + var(--r-frame)) 0 clamp(60px,7.3vw,140px);
  border-radius:0;position:fixed;inset:auto 0 0 0;z-index:0}
#foot-spacer{display:block}
@media(prefers-reduced-motion:reduce){
  .foot{position:relative;inset:auto}
  #foot-spacer{display:none}
}
.foot-top{display:flex;align-items:flex-start;justify-content:space-between;gap:40px;flex-wrap:wrap;
  padding:0 clamp(24px,3.3vw,64px) 40px var(--edge);border-bottom:1px solid var(--line-brand)}
.foot-copy{font-size:12.5px;font-weight:600;color:var(--ink-deep);opacity:.7}
.foot-cols{display:flex;gap:32px}
.foot-col{display:flex;flex-direction:column;gap:7px;min-width:74px}
.foot-col h4{font-size:11px;font-weight:900;letter-spacing:.66px;text-transform:uppercase;
  color:var(--ink-deep);opacity:.55;margin-bottom:3px}
.foot-col a{font-size:12.5px;font-weight:600;color:var(--ink-deep);opacity:.85;
  transition:opacity var(--d3) var(--ease-func)}
.foot-col a:hover{opacity:1}
.foot-wm{padding:12px 0 12px 20px;overflow:hidden}
.foot-wm span{display:block;font-size:clamp(44px,9.9vw,190px);font-weight:900;
  letter-spacing:-.03em;line-height:.82;color:var(--ink-deep);white-space:nowrap}
```

- [ ] **Step 2: Write `src/components/Footer.tsx`**

Markup ported from `docs/archive/index-legacy.html` lines 510–534. Spacer-height logic ported from lines 636–645 (`ResizeObserver` replaces the manual `resize` listener + `foot.offsetHeight` read, since it also catches content-driven height changes the original's resize-only listener would miss — a small, deliberate improvement, not scope creep, since it's the same mechanism just watching the right thing).

```tsx
import { useEffect, useRef, useState } from "react";
import "../styles/footer.css";

export default function Footer() {
  const footRef = useRef<HTMLElement>(null);
  const [spacerHeight, setSpacerHeight] = useState(0);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || !footRef.current) return;
    const el = footRef.current;
    const observer = new ResizeObserver(() => setSpacerHeight(el.offsetHeight));
    observer.observe(el);
    setSpacerHeight(el.offsetHeight);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div id="foot-spacer" aria-hidden="true" style={{ height: spacerHeight }} />
      <footer className="foot" id="contact" ref={footRef}>
        <div className="foot-top">
          <small className="foot-copy">© 2026 Shin Jongwon</small>
          <div className="foot-cols">
            <nav className="foot-col" aria-label="메뉴">
              <h4>Menu</h4>
              <a href="#work">Work</a>
              <a href="#about">About</a>
              <a href="#articles">Articles</a>
            </nav>
            <nav className="foot-col" aria-label="더 보기">
              <h4>More</h4>
              <a href="https://github.com/JJongW" target="_blank" rel="noopener">GitHub</a>
              <a href="https://velog.io/" target="_blank" rel="noopener">Velog</a>
            </nav>
            <nav className="foot-col" aria-label="연락처">
              <h4>Contact</h4>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener">LinkedIn</a>
              <a href="mailto:shinjw4675@gmail.com">Email</a>
            </nav>
          </div>
        </div>
        <div className="foot-wm" aria-hidden="true"><span>SHIN JONGWON</span></div>
      </footer>
    </>
  );
}
```

- [ ] **Step 3: Write `src/styles/reveal.css`**

Port verbatim from `docs/archive/index-legacy.html` lines 314–327, minus the class-toggle mechanics (Framer's `whileInView` animates inline style/transform directly, so `.rv`/`.in`/`.d1-d4` classes aren't needed — only the reduced-motion guard matters here, and Framer's `useReducedMotion` already handles that in the component, so this file only needs to exist if any non-Framer CSS transition still references these tokens; check after Task 15's full-page pass whether it's still needed at all).

```css
@media(prefers-reduced-motion:reduce){
  .rv{opacity:1!important;transform:none!important}
}
```

- [ ] **Step 4: Write `src/components/Reveal.tsx`**

Replaces the `IntersectionObserver` + `.rv`/`.in` + `.d1`–`.d4` delay-class system from `docs/archive/index-legacy.html` lines 559–570 with Framer's built-in `whileInView`.

```tsx
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const DELAYS = { 0: 0, 1: 0.05, 2: 0.1, 3: 0.15 } as const;

export default function Reveal({
  children,
  delay = 0,
  as: Component = "div",
  className,
}: {
  children: ReactNode;
  delay?: 0 | 1 | 2 | 3;
  as?: keyof typeof motion;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const MotionComponent = motion[Component] as typeof motion.div;

  if (reduceMotion) {
    const Plain = Component as unknown as "div";
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <MotionComponent
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px", amount: 0.15 }}
      transition={{ duration: 0.3, delay: DELAYS[delay], ease: [0.03, 0.4, 0.1, 1] }}
    >
      {children}
    </MotionComponent>
  );
}
```

- [ ] **Step 5: Wrap the reveal-worthy elements in `Hero.tsx` and `About.tsx` with `<Reveal>`**

In `src/components/Hero.tsx`, replace the plain `<div className="hero-top">` with `<Reveal className="hero-top">`, and give `.hero-title`/`.hero-art` `delay={1}`/`delay={2}` respectively (matching the original's `.rv.d1`/`.rv.d2` on those two elements at lines 375–379 of the legacy file). In `src/components/About.tsx`, wrap the `<h2>` and each `.principle` article in `<Reveal>` with delays `1`/`2`/`3` matching the original's `.rv.d1`/`.rv.d2`/`.rv.d3` at lines 386–399.

- [ ] **Step 6: Verify**

```bash
npm run dev
```
Expected: scrolling to the About section fades/slides the three principle cards in with a staggered delay; footer renders at the bottom with correct spacer height (no gap or overlap when scrolled all the way down).

- [ ] **Step 7: Commit**

```bash
git add src/components/Footer.tsx src/components/Reveal.tsx src/styles/footer.css src/styles/reveal.css src/components/Hero.tsx src/components/About.tsx
git commit -m "feat: add Footer and Reveal (Framer whileInView) components"
```

---

### Task 13: Assemble `Home` page, `Article` page, routing, and `App.tsx`

**Files:**
- Create: `src/pages/Home.tsx`
- Create: `src/pages/Article.tsx`
- Create: `src/styles/article.css`
- Modify: `src/App.tsx`
- Modify: `src/components/Journey.tsx`, `src/components/Articles.tsx` (wrap in `<Reveal>`, deferred from Tasks 10/11 so those tasks weren't blocked on `Reveal` existing yet)

**Interfaces:**
- Consumes: every component from Tasks 5–12, `getArticleById` from Task 3.
- Produces: the running app — this is the task where `npm run dev` first shows the complete site.

- [ ] **Step 1: Retrofit `<Reveal>` into `Journey.tsx` and `Articles.tsx`**

In `Journey.tsx`, wrap the `<h2>` in `<Reveal>` and each `.bento-tile` in `<Reveal delay={...}>` cycling `0/1/2/3` by index (matching the original's `.rv`/`.rv.d1`/`.rv.d2`/`.rv.d3` at lines 452–467 of the legacy file — the pattern repeats every 4 items, same as the CSS grid pattern, so `index % 4` maps directly to `0/1/2/3`). Do the same in `Articles.tsx` for its four cards.

- [ ] **Step 2: Write `src/pages/Home.tsx`**

Assembles everything, matching the two-frame structure from `docs/archive/index-legacy.html` lines 365–505 (`.page-scroll` > `.frame.frame--light` containing Hero+About, `.frame.frame--dark` containing Work+Journey+Articles).

```tsx
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import About from "../components/About";
import Work from "../components/Work";
import Journey from "../components/Journey";
import Articles from "../components/Articles";
import Footer from "../components/Footer";
import Grain from "../components/Grain";

export default function Home() {
  return (
    <>
      <Grain />
      <Nav />
      <div className="page-scroll">
        <div className="frame frame--light">
          <Hero />
          <About />
        </div>
        <div className="frame frame--dark">
          <Work />
          <Journey />
          <Articles />
        </div>
      </div>
      <Footer />
    </>
  );
}
```

- [ ] **Step 3: Write `src/styles/article.css`**

Port from `docs/archive/article-legacy.html` lines 1–260 the article-specific rules not already covered by the shared stylesheets: `.progress`/`#progress-bar`, `.a-hero`, `.a-back`, `.a-head`, `.a-kicker`, `.a-title`, `.a-dek`, `.a-meta`, `.a-tags`, `.a-figure`, `.a-layout`, `.prose` (and its `h2`/`p`/`blockquote.pull`/`.note`/`ul`/`code`/`.a-end`), `.toc` and its responsive collapse. Copy these rules verbatim — they're article-page-only and don't exist in `index-legacy.html`.

- [ ] **Step 4: Write `src/pages/Article.tsx`**

Logic ported from `docs/archive/article-legacy.html` lines 538–588 (id resolution + 404 fallback, reading-progress bar, TOC auto-generation and scrollspy), rebuilt as React state/refs instead of direct DOM queries.

```tsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { getArticleById } from "../data/articles";
import Nav from "../components/Nav";
import Grain from "../components/Grain";
import Reveal from "../components/Reveal";
import "../styles/article.css";

type Heading = { id: string; text: string };

export default function Article() {
  const { id } = useParams<{ id: string }>();
  const article = id ? getArticleById(id) : undefined;
  const proseRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeHeading, setActiveHeading] = useState(0);

  useEffect(() => {
    if (article?.title) {
      document.title = `${article.title} — 종원의 아티클`;
      const meta = document.querySelector('meta[name="description"]');
      if (meta && article.desc) meta.setAttribute("content", article.desc);
    }
  }, [article]);

  useEffect(() => {
    const prose = proseRef.current;
    if (!prose) return;
    const heads = Array.from(prose.querySelectorAll("h2")).map((h) => ({
      id: h.id,
      text: h.textContent ?? "",
    }));
    setHeadings(heads);
  }, [article]);

  useEffect(() => {
    const prose = proseRef.current;
    if (!prose) return;
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const top = prose!.getBoundingClientRect().top + scrollY;
        const len = prose!.offsetHeight - innerHeight * 0.65;
        const p = len > 0 ? (scrollY - top + innerHeight * 0.35) / len : 0;
        setProgress(Math.max(0, Math.min(1, p)));

        const y = scrollY + 180;
        let active = 0;
        const heads = Array.from(prose!.querySelectorAll("h2"));
        heads.forEach((h, i) => {
          if (h.getBoundingClientRect().top + scrollY <= y) active = i;
        });
        setActiveHeading(active);
        ticking = false;
      });
    }
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    onScroll();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [article]);

  const progressPercent = useMemo(() => `${progress * 100}%`, [progress]);

  if (!id || !article || !article.bodyHtml) {
    return <Navigate to="/#articles" replace />;
  }

  return (
    <>
      <Grain />
      <Nav />
      <div className="progress" aria-hidden="true">
        <i style={{ width: progressPercent }} />
      </div>
      <div className="frame frame--light" id="top">
        <div className="gutter">
          <header className="a-hero">
            <a className="a-back" href="/#articles">← 종원의 아티클</a>
            <div className="a-head">
              <Reveal as="span" className="a-kicker" delay={1}>{article.kicker}</Reveal>
              <Reveal as="h1" className="a-title" delay={1}>
                <span dangerouslySetInnerHTML={{ __html: article.title }} />
              </Reveal>
              {article.dek && (
                <Reveal as="p" className="a-dek" delay={2}>{article.dek}</Reveal>
              )}
              <Reveal className="a-meta" delay={2}>
                <span>2026.08</span>
                <i className="dot" />
                <span>읽는 데 약 {article.readMinutes}분</span>
                {article.tags && article.tags.length > 0 && (
                  <>
                    <i className="dot" />
                    <span className="a-tags">
                      {article.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </span>
                  </>
                )}
              </Reveal>
            </div>
            {article.heroImage && (
              <Reveal as="figure" className="a-figure" delay={3}>
                <img src={article.heroImage} alt="아티클 대표 이미지" />
              </Reveal>
            )}
          </header>

          <div className="a-layout">
            <article
              className="prose"
              ref={proseRef}
              dangerouslySetInnerHTML={{ __html: article.bodyHtml }}
            />
            <aside className="toc" aria-label="목차">
              {headings.length > 0 && (
                <>
                  <h4>목차</h4>
                  <ol>
                    {headings.map((h, i) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`} className={i === activeHeading ? "is-active" : undefined}>
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
```

- [ ] **Step 5: Write `src/App.tsx`**

```tsx
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Article from "./pages/Article";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/article/:id" element={<Article />} />
      </Routes>
    </BrowserRouter>
  );
}
```

- [ ] **Step 6: Verify the full app**

```bash
npm run dev
```
Expected: `/` shows the complete home page (nav, hero, about, work, journey, articles, footer) matching `docs/archive/index-legacy.html` visually. Clicking an article card navigates to `/article/roam-retrospective` and renders the full article with a working TOC and progress bar. Navigating to `/article/does-not-exist` redirects to `/#articles`.

- [ ] **Step 7: Commit**

```bash
git add src/pages/Home.tsx src/pages/Article.tsx src/styles/article.css src/App.tsx src/components/Journey.tsx src/components/Articles.tsx
git commit -m "feat: assemble Home and Article pages, wire up routing"
```

---

### Task 14: Repository cleanup

**Files:**
- Move: `assets/portpolio_asset/human_take_photo.png` → `public/assets/portpolio_asset/human_take_photo.png`
- Move: `assets/x-orange-tree-sparse-and-airy-sparse-leaves-a-single-bloom_nobg.png`, `assets/x-lavender-sprig-windswept-and-leaning-densely-layered-leave_nobg.png` → `public/assets/`
- Move (to archive): everything else in `assets/`, `design/kaisei-v4-reference/`, `design/umano-reference/`, `docs/decisions/2026-08-17-*.md`, `docs/decisions/2026-08-18-*.md`
- Move: `gen-assets.mjs`, `list-models.mjs`, `botanical-prompt-kit.md`, `ref.jpg`, `ref2.jpg` → `scripts/`
- Create: `scripts/package.json` (the old root `package.json`'s `@google/genai`/`sharp` deps move here)
- Delete: `_to_delete/`
- Modify: `.gitignore` (drop the now-unused `_to_delete/` line)

**Interfaces:**
- No code interfaces — this task only moves files and must not change any behavior the app depends on. Run after Task 13 specifically so the app is fully working (and its two real image references verified) before assets are shuffled around it.

- [ ] **Step 1: Move the live assets into `public/`**

```bash
mkdir -p public/assets/portpolio_asset
git mv assets/portpolio_asset/human_take_photo.png public/assets/portpolio_asset/human_take_photo.png
git mv "assets/x-orange-tree-sparse-and-airy-sparse-leaves-a-single-bloom_nobg.png" public/assets/
git mv "assets/x-lavender-sprig-windswept-and-leaning-densely-layered-leave_nobg.png" public/assets/
```

- [ ] **Step 2: Archive everything else in `assets/`**

```bash
mkdir -p docs/archive/assets
git mv assets/*.png assets/*.mjs docs/archive/assets/ 2>/dev/null || true
# assets/ should now be empty except portpolio_asset/ (already moved) — remove it if so
rmdir assets/portpolio_asset assets 2>/dev/null || true
```

- [ ] **Step 3: Archive stale design references and superseded decision docs**

```bash
mkdir -p docs/archive/design
git mv design/kaisei-v4-reference docs/archive/design/
git mv design/umano-reference docs/archive/design/
git mv docs/decisions/2026-08-17-index-pure-type-redesign-design.md docs/archive/
git mv docs/decisions/2026-08-17-index-watercolor-redesign-design.md docs/archive/
git mv docs/decisions/2026-08-18-index-kaisei-overhaul-design.md docs/archive/
```

- [ ] **Step 4: Move asset-generation tooling into `scripts/`**

```bash
mkdir -p scripts
git mv gen-assets.mjs scripts/
git mv list-models.mjs scripts/
git mv botanical-prompt-kit.md scripts/
git mv ref.jpg scripts/
git mv ref2.jpg scripts/
```

- [ ] **Step 5: Write `scripts/package.json`** (isolates the asset-gen tooling's deps from the app's `package.json`)

```json
{
  "name": "portfolio-asset-scripts",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "dependencies": {
    "@google/genai": "^2.17.1",
    "sharp": "^0.35.3"
  }
}
```

- [ ] **Step 6: Delete `_to_delete/` and tidy `.gitignore`**

```bash
rm -rf _to_delete
```

Remove the `_to_delete/` line from `.gitignore` (it no longer needs to exist since the directory is gone and won't be recreated).

- [ ] **Step 7: Verify the app still builds and runs after the asset move**

```bash
npm run build
npm run preview
```
Expected: build succeeds, hero photo and both article hero images load correctly from `/assets/...` in the preview build (this is the actual regression check for Step 1 — if either image 404s, the `public/` path is wrong).

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "chore: archive unused assets and stale design references, move asset-gen tooling to scripts/"
```

---

### Task 15: Final visual verification and `CLAUDE.md` rewrite

**Files:**
- Modify: `CLAUDE.md`

**Interfaces:**
- None — documentation + manual QA task, closes out the migration.

- [ ] **Step 1: Manual visual regression pass**

Run `npm run dev`, and for each of the three effects this session fought hardest to get right, check both desktop (~1920px) and mobile (~390px) widths:
1. Hero→About→dark seam: scroll through it with a real trackpad/mouse wheel (not a scrollbar drag) and confirm the corner curves during active scrolling and flattens at rest. Tune `About.tsx`'s velocity multiplier and spring `stiffness`/`damping` (see the note left in Task 8 Step 3) until it matches.
2. Work section: confirm the horizontal card scrub tracks scroll position 1:1 on desktop, and falls back to a normal horizontally-scrollable row under 900px width.
3. Footer: scroll to the very bottom and confirm it's revealed flush with no gap or overlap (this is the `ResizeObserver`-driven spacer from Task 12 — if it's off, check that `Footer.tsx`'s `spacerHeight` state is actually updating).

- [ ] **Step 2: Rewrite `CLAUDE.md`**

Replace the "What this repo is" / "Commands" / "Architecture" sections to describe the new stack: Vite + React + TypeScript + Framer Motion, `npm run dev`/`build`/`preview`/`test`, the `src/` structure from this plan's Task 1–13 file list, `scripts/` for asset generation (with the updated `node --env-file=... scripts/gen-assets.mjs` command path), and `docs/archive/` for superseded material. Remove every sentence describing the old single-`index.html`-file architecture — it's no longer true.

- [ ] **Step 3: Commit**

```bash
git add CLAUDE.md
git commit -m "docs: rewrite CLAUDE.md for the React + Framer Motion architecture"
```

---

## Self-Review Notes

- **Spec coverage:** every section of `docs/decisions/2026-08-23-react-migration-design.md` maps to a task — tooling (Task 1), tokens/styles (Tasks 2, 6, 8–12), data layer (Task 3), each component (Tasks 4–12), routing (Task 13), cleanup (Task 14), `CLAUDE.md` (Task 15).
- **Type consistency check:** `WorkItem.tone`/`JourneyItem.tone`/`Article.tone` all use the same four-value union (`"sand" | "brand" | "white" | "outline"`) matching the four `c--*`/`p--*` CSS classes ported in Tasks 6/9/10/11 — verified consistent across Task 3's type defs and every component that consumes them.
- **Known manual-tuning step, not a gap:** the exact velocity→radius multiplier in `About.tsx` (Task 8) cannot be derived on paper from the original per-frame constant — it's flagged explicitly as needing a real-scroll check in Task 15 Step 1, the same way the original constant was reached by trial during this session.
