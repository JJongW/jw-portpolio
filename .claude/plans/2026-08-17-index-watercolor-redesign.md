# index.html 수채 보태니컬 리디자인 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle and re-interact `index.html` (v5, plain editorial typography) into the watercolor-botanical direction from `docs/decisions/2026-08-17-index-watercolor-redesign-design.md`, layering kaisei-v4's "지면" wireframe/texture language and umano's scroll-scrubbing mechanics on top of the **existing real content** (nav wordmark, 4 projects, journey timeline, contact) — this is a restyle + interaction layer, not a content rewrite.

**Architecture:** Single self-contained `index.html` file (no build step, no bundler — matches project convention in `CLAUDE.md`). All CSS stays inline in `<style>`, all JS stays inline in `<script>` at the bottom, except the handful of pure scroll-math functions which move to a small standalone ES module (`assets/scroll-math.mjs`) so they can be unit-tested with plain `node:assert` — the only piece of this project with genuine automated tests, everything else is markup/CSS/visual and gets verified by opening the file in a browser. External libraries (Lenis, Google Fonts) load via CDN `<script>`/`<link>` tags exactly like the existing Pretendard `@font-face`, no npm install.

**Tech Stack:** Vanilla HTML/CSS/JS, Lenis (CDN, smooth scroll), Pretendard + IBM Plex Mono + Playfair Display (fonts), Node.js `node:assert` for the one testable module.

## Global Constraints

- No build step. Everything CDN-loaded or inline, single `index.html` — do not introduce a bundler, framework, or npm script.
- Palette tokens: `--paper:#F6F4EF; --ink:#171613; --dim:#6c6a63; --faint:#a6a39b; --bloom:#D9531F; --leaf:#5B7A4A`.
- Typography: Pretendard for all Korean/UI text (unchanged). IBM Plex Mono for short latin/numeric captions. Playfair Display 900 **only** for latin-only display elements (hero wordmark, section watermark words) — **never on Korean text, never italic on Korean text.**
- No card boxes, shadows, or `border-radius` anywhere except circular buttons and the cursor ring (kaisei rule). Section/list dividers use `1px dashed` instead of solid hairlines.
- Animate only `transform`/`opacity`. Every new animated/scroll-driven feature must have a working `prefers-reduced-motion: reduce` fallback that keeps content fully usable (see Task 11).
- Every new `<img>` needs `alt=""` (decorative) and explicit `width`/`height`.
- Reuse the 11 already-selected assets in `assets/*_nobg.png` (see design doc §1). Don't generate new ones.
- The nav wordmark is **already resolved** as `SHIN JONGWON` in the current markup (`index.html:135`) — do not re-litigate the name-spelling open item from the design doc, just reuse it.
- `[velog 링크]` / `[LinkedIn 링크]` (index.html:183, 261-262) stay as bracket placeholders — real URLs are a separate, unresolved item outside this plan's scope.
- The document's actual section order is **hero → 01 관점 (philosophy/3원칙) → 02 만든 것들 (work) → 03 여정 (journey) → contact → footer**. Where the design doc talks generically about "About"/word-highlight and a wipe transition into "the next section," map those onto the real sections: word-highlight → the `.stmt` headline in 01 관점; wipe transition → the boundary between 02 work and 03 여정.

---

## File Structure

- Create: `assets/scroll-math.mjs` — pure functions (`clamp`, `progress`, `carouselX`, `activeWordCount`, `wipeScale`), zero DOM dependencies, imported by both `index.html` (as `<script type="module">`) and the test file.
- Create: `assets/scroll-math.test.mjs` — `node:assert/strict` tests for the above, run via `node assets/scroll-math.test.mjs`.
- Modify: `index.html` — `<style>` tokens/fonts, nav markup+CSS, hero markup+CSS, 01 관점 word-highlight, 02 work carousel restructure, wipe transition, contact/footer curtain, global overlay (grain canvas + cursor), bottom `<script>` (Lenis wiring, remove now-superseded old parallax code).

---

### Task 1: Pure scroll-math module

**Files:**
- Create: `assets/scroll-math.mjs`
- Create: `assets/scroll-math.test.mjs`

**Interfaces:**
- Produces: `clamp(v, min, max) → number`, `progress(scrollY, sectionTop, sectionHeight, viewportHeight) → number (0..1)`, `carouselX(p, trackWidth, viewportWidth, edgePad = 0) → number (≤0, px)`, `activeWordCount(p, wordCount, lead = 1.15) → integer`, `wipeScale(p, start, end, maxScale) → number (≥1)`. Consumed by Tasks 6, 7, 8 and the nav pill logic in Task 4.

- [ ] **Step 1: Write the failing test**

Create `assets/scroll-math.test.mjs`:

```js
import assert from "node:assert/strict";
import { clamp, progress, carouselX, activeWordCount, wipeScale } from "./scroll-math.mjs";

// clamp
assert.equal(clamp(5, 0, 10), 5);
assert.equal(clamp(-5, 0, 10), 0);
assert.equal(clamp(15, 0, 10), 10);

// progress
assert.equal(progress(0, 100, 1000, 800), 0, "before section starts");
assert.equal(progress(100, 100, 1000, 800), 0);
assert.equal(progress(300, 100, 1000, 800), 1, "scrollY-sectionTop(200) >= total(200)");
assert.equal(progress(150, 100, 1000, 800), 0.25, "halfway through the 200px scroll range");
assert.equal(progress(9999, 0, 100, 800), 1, "section shorter than viewport clamps to 1");

// carouselX
assert.equal(carouselX(0, 3000, 1200), 0);
assert.equal(carouselX(1, 3000, 1200), -1800);
assert.equal(carouselX(0.5, 3000, 1200), -900);
assert.equal(carouselX(1, 1000, 1200), 0, "track narrower than viewport never goes negative");

// activeWordCount
assert.equal(activeWordCount(0, 10), 0);
assert.equal(activeWordCount(1, 10), 10);
assert.equal(activeWordCount(0.5, 10), 5, "floor(0.5*10*1.15)=5");
assert.equal(activeWordCount(0.9, 10), 10, "lead factor caps at wordCount");

// wipeScale
assert.equal(wipeScale(0, 0.8, 1, 4), 1);
assert.equal(wipeScale(1, 0.8, 1, 4), 4);
assert.equal(wipeScale(0.9, 0.8, 1, 4), 2.5, "halfway between start/end");
assert.equal(wipeScale(0.5, 0.8, 1, 4), 1, "before the start point, scale stays at 1");

console.log("all scroll-math assertions passed");
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node assets/scroll-math.test.mjs`
Expected: `Error [ERR_MODULE_NOT_FOUND]: Cannot find module '.../assets/scroll-math.mjs'`

- [ ] **Step 3: Write minimal implementation**

Create `assets/scroll-math.mjs`:

```js
export function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

export function progress(scrollY, sectionTop, sectionHeight, viewportHeight) {
  const total = sectionHeight - viewportHeight;
  if (total <= 0) return 1;
  return clamp((scrollY - sectionTop) / total, 0, 1);
}

export function carouselX(p, trackWidth, viewportWidth, edgePad = 0) {
  const max = Math.max(0, trackWidth - viewportWidth + edgePad * 2);
  return -p * max;
}

export function activeWordCount(p, wordCount, lead = 1.15) {
  return Math.min(wordCount, Math.floor(p * wordCount * lead));
}

export function wipeScale(p, start, end, maxScale) {
  const local = clamp((p - start) / (end - start), 0, 1);
  return 1 + (maxScale - 1) * local;
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `node assets/scroll-math.test.mjs`
Expected: prints `all scroll-math assertions passed`, exit code 0.

- [ ] **Step 5: Commit**

```bash
git add assets/scroll-math.mjs assets/scroll-math.test.mjs
git commit -m "feat: add pure scroll-math module with tests"
```

---

### Task 2: Design tokens & fonts

**Files:**
- Modify: `index.html:9-18` (`:root` and `@font-face`)
- Modify: every `var(--bg)` / `var(--accent)` usage in the `<style>` block (lines ~21, 40-41, 55, 83, 94, 96, 100, 108, 124, 128)

**Interfaces:**
- Produces: CSS custom properties `--paper`, `--bloom`, `--leaf` used by every later task. `--bg`/`--accent` are removed — later tasks must reference the new names.

- [ ] **Step 1: Replace the token block**

In `index.html`, replace lines 9-18:

```html
<style>
  @font-face{font-family:"Pretendard";font-weight:45 920;font-display:swap;
    src:url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/woff2/PretendardVariable.woff2") format("woff2-variations");}
  :root{
    --paper:#F6F4EF; --ink:#171613; --dim:#6c6a63; --faint:#a6a39b;
    --line:rgba(23,22,19,.11); --line-soft:rgba(23,22,19,.06);
    --bloom:#D9531F; --leaf:#5B7A4A;
    --disp:"Pretendard",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",system-ui,sans-serif;
    --mono:"IBM Plex Mono",ui-monospace,"SF Mono",Menlo,monospace;
    --display:"Playfair Display",serif;
    --ease:cubic-bezier(.16,1,.3,1);
    --ease-big:cubic-bezier(.76,0,.24,1);
  }
  *{margin:0;padding:0;box-sizing:border-box}
</style>
```

Also add the Google Fonts `<link>`s for IBM Plex Mono + Playfair Display right after the existing `preconnect` line (`index.html:8`):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500&family=Playfair+Display:wght@700;900&display=swap" rel="stylesheet">
```

- [ ] **Step 2: Rename every remaining `var(--bg)` and `var(--accent)` reference**

Run this to find every remaining occurrence after Step 1:

```bash
grep -n "var(--bg)\|var(--accent)" index.html
```

Replace each `var(--bg)` with `var(--paper)` and each `var(--accent)` with `var(--bloom)` in place (body background/color, `.aura` gradient color, `.mk::after` background, `.pn` color, `.dot` background, `.aw` color, `.al.pri` color/`::after` background, `.mail::after` background). Use the Edit tool per line — do not bulk `sed`, several of these lines have other content on the same line worth reviewing individually.

- [ ] **Step 3: Verify no old token references remain**

Run: `grep -n "var(--bg)\|var(--accent)" index.html`
Expected: no output (empty).

- [ ] **Step 4: Manual verify**

Run `open index.html`. Confirm: page background is the new warm-cream `#F6F4EF`, the "먼저" underline mark and the project dots/award labels/primary links are now `#D9531F` (a deeper orange, not the old coral `#E25757`), no console errors about missing custom properties.

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "feat: swap palette tokens to watercolor-derived values, add Plex Mono/Playfair fonts"
```

---

### Task 3: Global overlay — film grain canvas + custom cursor

**Files:**
- Modify: `index.html` — add markup right after `<body>` (currently `index.html:133`), add CSS to `<style>`, add JS to the bottom `<script>` block.

**Interfaces:**
- Consumes: nothing from other tasks.
- Produces: `#grain` canvas element and `.pointer`/`.pointer-dot` cursor elements that later tasks don't need to touch, but must not be covered by `z-index` conflicts (grain sits at `z-index:5`, cursor at `z-index:9999`, nav pill in Task 4 must stay above grain but the cursor stays on top of everything).

- [ ] **Step 1: Add markup**

Right after the opening `<body>` tag:

```html
<canvas id="grain" aria-hidden="true"></canvas>
<div class="pointer" id="pointer" aria-hidden="true"><div class="pointer-dot"></div></div>
```

- [ ] **Step 2: Add CSS**

Append to the `<style>` block, before the `/* nav */` comment:

```css
  #grain{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:.5;mix-blend-mode:multiply}

  .pointer{position:fixed;top:0;left:0;width:44px;height:44px;border:1px solid var(--bloom);
    border-radius:50%;pointer-events:none;z-index:9999;display:none;transform:translate(-50%,-50%)}
  .pointer-dot{position:absolute;top:50%;left:50%;width:4px;height:4px;border-radius:50%;
    background:var(--bloom);transform:translate(-50%,-50%)}
  @media(hover:hover) and (pointer:fine){.pointer{display:block}}
  @media(prefers-reduced-motion:reduce){#grain{display:none}.pointer{display:none!important}}
```

- [ ] **Step 3: Add JS**

Inside the existing bottom `<script>` block (`index.html:267` onward), add before the closing `</script>`:

```js
  // film grain
  (function(){
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cv = document.getElementById("grain");
    var ctx = cv.getContext("2d");
    function resize(){ cv.width = innerWidth; cv.height = innerHeight; }
    resize(); addEventListener("resize", resize);
    function draw(){
      var img = ctx.createImageData(cv.width, cv.height);
      var d = img.data;
      for (var i = 0; i < d.length; i += 4) { d[i]=d[i+1]=d[i+2]=0; d[i+3] = Math.random()*14; }
      ctx.putImageData(img, 0, 0);
      requestAnimationFrame(draw);
    }
    draw();
  })();

  // custom cursor ring
  (function(){
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var ring = document.getElementById("pointer");
    var x=0, y=0, rx=0, ry=0;
    addEventListener("mousemove", function(e){ x=e.clientX; y=e.clientY; });
    (function loop(){
      rx += (x-rx)*0.18; ry += (y-ry)*0.18;
      ring.style.transform = "translate(" + rx + "px," + ry + "px)";
      requestAnimationFrame(loop);
    })();
  })();
```

- [ ] **Step 4: Manual verify**

Run `open index.html`. Confirm: a faint moving grain texture is visible over the whole page; moving the mouse shows a ring that trails slightly behind the cursor with a small solid dot at its center; in macOS System Settings → Accessibility → Display → Reduce Motion (or Chrome DevTools → Rendering → emulate `prefers-reduced-motion: reduce`), both the grain and the cursor ring disappear and the native cursor returns.

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "feat: add film grain overlay and custom cursor ring"
```

---

### Task 4: Nav → pill with 3 scroll states

**Files:**
- Modify: `index.html:134-137` (nav markup)
- Modify: `index.html:26-33` (nav CSS)
- Modify: bottom `<script>` block (state-switch JS, imports `progress` from `assets/scroll-math.mjs`)

**Interfaces:**
- Consumes: `progress` from `assets/scroll-math.mjs` (Task 1).
- Produces: `nav[data-state]` attribute (`"hero"|"content"|"carousel"`) that Task 7 reads to know when to render progress dots; a `#navdots` container Task 7 populates.

- [ ] **Step 1: Replace nav markup**

Replace `index.html:134-137`:

```html
  <nav id="nav" data-state="hero">
    <div class="wm">SHIN JONGWON</div>
    <div class="navlinks" id="navlinks"><a href="#work">WORK</a><a href="#path">PATH</a><a href="#contact">CONTACT</a></div>
    <div class="navdots" id="navdots" hidden></div>
  </nav>
```

- [ ] **Step 2: Replace nav CSS**

Replace `index.html:26-33`:

```css
  nav{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:100;
    background:var(--paper);border:1px solid var(--line);border-radius:55px;
    padding:12px 22px;display:flex;align-items:center;gap:26px;
    transition:gap .4s var(--ease)}
  .wm{font-size:13px;font-weight:650;letter-spacing:.02em;white-space:nowrap}
  .navlinks{display:flex;gap:26px}
  .navlinks a{font-size:11.5px;letter-spacing:.06em;position:relative;opacity:.85}
  .navlinks a::after{content:"";position:absolute;left:0;bottom:-4px;height:1px;width:100%;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform .4s var(--ease)}
  .navlinks a:hover::after{transform:scaleX(1);transform-origin:left}
  nav[data-state="carousel"] .navlinks{display:none}
  .navdots{display:flex;gap:8px;align-items:center}
  .navdots .d{width:6px;height:6px;border-radius:50%;background:var(--line);transition:width .3s var(--ease),background .3s var(--ease)}
  .navdots .d.active{width:18px;background:var(--bloom)}
  @media(max-width:640px){.navlinks{display:none}}
```

- [ ] **Step 3: Add state-switch JS**

Add to the bottom `<script>` block. This must be `type="module"` to import `progress` — split the existing inline script into a `type="module"` script since ES module imports require it:

```html
<script type="module">
  import { progress } from "./assets/scroll-math.mjs";

  var nav = document.getElementById("nav");
  var workSection = document.getElementById("work");
  var pathSection = document.getElementById("path");

  function updateNavState(){
    var y = window.scrollY;
    var vh = innerHeight;
    var workTop = workSection.offsetTop;
    var workP = progress(y, workTop, workSection.offsetHeight, vh);
    if (y < vh * 0.6) nav.dataset.state = "hero";
    else if (workP > 0 && workP < 1 && y < pathSection.offsetTop) nav.dataset.state = "carousel";
    else nav.dataset.state = "content";
  }
  addEventListener("scroll", updateNavState, { passive: true });
  updateNavState();

  window.__navUpdate = updateNavState; // Task 7 calls this after building dots
</script>
```

- [ ] **Step 4: Manual verify**

Run `open index.html`. Confirm: nav renders as a rounded pill centered at the top; scrolling from the hero into the "02 만든 것들" section keeps the WORK/PATH/CONTACT links visible (dots container is `hidden` until Task 7 fills it in — that's expected at this point in the plan); links still navigate via anchor links; pill stays fixed and centered at all viewport widths including mobile.

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "feat: rebuild nav as pill with hero/content/carousel scroll states"
```

---

### Task 5: Hero — kaisei cover, remove sentence copy

**Files:**
- Modify: `index.html:139-154` (hero markup)
- Modify: `index.html:38-66` (hero CSS) — most of this block is replaced
- Modify: bottom `<script>` module (live clock, remove old aura/hero parallax code — the parallax removal happens fully in Task 11, here just stop referencing `.aura`/`.hero-in` since they no longer exist)

**Interfaces:**
- Consumes: `vine_nobg.png` asset.
- Produces: nothing new consumed by later tasks (hero is self-contained), except the section boundary (`#hero` height) which Task 4's `updateNavState` already reads via `innerHeight`, not `#hero` directly — no change needed there.

- [ ] **Step 1: Replace hero markup**

Replace `index.html:139-154`:

```html
  <header id="hero">
    <img class="hero-vine" src="assets/vine_nobg.png" alt="" width="640" height="960" />
    <div class="social-v">
      <a href="https://github.com/JJongW" target="_blank" rel="noopener">GITHUB</a>
      <a href="[velog 링크]" target="_blank" rel="noopener">VELOG</a>
      <a href="[LinkedIn 링크]" target="_blank" rel="noopener">LINKEDIN</a>
    </div>
    <div class="hero-mid rv">
      <div class="wordmark">SHIN<br />JONGWON</div>
      <div class="role">FULL-STACK PRODUCT DEVELOPER<span class="l2">iOS로 시작해 제품 전체를 만든다</span></div>
    </div>
    <div class="hero-meta">
      <div>Based in <b>Seoul</b></div>
      <div>Local Time <b id="clock">--:--</b></div>
      <a class="nextbtn" href="#path"><span class="c"></span>Scroll</a>
    </div>
  </header>
```

- [ ] **Step 2: Replace hero CSS**

Replace `index.html:38-66` (from `/* hero */` through the `@keyframes fade` line):

```css
  /* hero */
  #hero{min-height:100svh;padding:100px clamp(24px,6vw,80px) 40px;position:relative;
    display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
  .hero-vine{position:absolute;right:5vw;top:14vh;width:min(28vw,300px);height:auto;opacity:.95;
    animation:vinedrift 9s ease-in-out infinite alternate}
  @keyframes vinedrift{from{transform:translateY(0) rotate(0deg)}to{transform:translateY(16px) rotate(-1.5deg)}}
  .social-v{position:absolute;right:20px;top:50%;transform:translateY(-50%) rotate(180deg);
    writing-mode:vertical-rl;display:flex;gap:22px;font-family:var(--mono);font-size:11px;color:var(--dim)}
  .hero-mid{margin:auto 0}
  .wordmark{font-family:var(--display);font-weight:900;font-size:clamp(52px,10vw,140px);
    color:var(--bloom);letter-spacing:-.01em;line-height:.92}
  .role{margin-top:20px;font-size:14px;font-weight:700;letter-spacing:.03em}
  .role .l2{display:block;margin-top:6px;font-weight:500;color:var(--dim);letter-spacing:-.02em}
  .hero-meta{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;
    border-top:1px dashed var(--line);padding-top:16px;font-family:var(--mono);font-size:11px;color:var(--dim)}
  .hero-meta b{color:var(--ink);font-weight:500}
  .nextbtn{display:flex;align-items:center;gap:10px;font-family:var(--disp);font-size:12px;color:var(--ink)}
  .nextbtn .c{width:34px;height:34px;border:1px solid var(--bloom);border-radius:50%;position:relative;flex:none}
  .nextbtn .c::after{content:"";position:absolute;top:50%;left:50%;width:4px;height:4px;
    background:var(--bloom);border-radius:50%;transform:translate(-50%,-50%)}
  @media(prefers-reduced-motion:reduce){.hero-vine{animation:none}}
```

- [ ] **Step 3: Add live clock JS**

Add inside the `type="module"` script from Task 4:

```js
  function tick(){
    var el = document.getElementById("clock");
    if (el) el.textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }
  tick(); setInterval(tick, 1000);
```

- [ ] **Step 4: Manual verify**

Run `open index.html`. Confirm: no sentence-length copy anywhere in the hero (only the wordmark + two short tag lines); `SHIN JONGWON` renders large in the Playfair Display serif in `--bloom` orange; the vine asset floats near the top-right with a slow drift; vertical GitHub/Velog/LinkedIn links sit on the right edge; bottom bar shows "Based in Seoul", a ticking clock, and a circular "Scroll" button that anchor-links to `#path`... **note:** `#path` is the 03 여정 section, not the immediately-next section — this is intentional per the design doc's "Scroll" cue being a general "see more" affordance, not a literal next-section jump; if this reads oddly once seen in the browser, change the `href` to `#work` instead (02 만든 것들, the actual next section) — use judgment during manual verify.

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "feat: rebuild hero as kaisei-style cover, remove sentence copy"
```

---

### Task 6: 01 관점 — word-highlight on the philosophy headline

**Files:**
- Modify: `index.html` (01 관점 section, currently `index.html:157-165`)
- Modify: bottom `type="module"` script (imports `activeWordCount` from Task 1)

**Interfaces:**
- Consumes: `activeWordCount` from `assets/scroll-math.mjs`, `progress` (already imported in Task 4's script).
- Produces: nothing consumed elsewhere.

- [ ] **Step 1: Restructure the headline into per-word spans**

Replace the `<h2 class="stmt rv s1">` line inside the 01 관점 section (`index.html:159`):

```html
    <h2 class="stmt" id="stmt">
      <span class="w">좋은</span> <span class="w">문제</span> <span class="w">정의가</span>
      <span class="w">있어야</span> <span class="w">좋은</span> <span class="w">구조와</span>
      <span class="w">구현이</span> <span class="w">나온다.</span>
    </h2>
```

(This drops the old `<br /><span class="dim">` two-line split — the word-highlight effect replaces the dim-color device with a scroll-driven one.)

- [ ] **Step 2: Add CSS for the word states**

Add near `.stmt` in the philosophy section's CSS (`index.html:79-80`):

```css
  .stmt{font-size:clamp(28px,4.6vw,58px);line-height:1.12;font-weight:800;letter-spacing:-.04em;max-width:20ch}
  .stmt .w{color:var(--line);transition:color .25s linear}
  .stmt .w.active{color:var(--ink)}
  @media(prefers-reduced-motion:reduce){.stmt .w{color:var(--ink)!important}}
```

- [ ] **Step 3: Wire the scroll-driven highlight**

Add to the `type="module"` script:

```js
  import { activeWordCount } from "./assets/scroll-math.mjs"; // add to the existing import line from Task 4/5

  var stmt = document.getElementById("stmt");
  var words = stmt ? Array.from(stmt.querySelectorAll(".w")) : [];
  function updateWordHighlight(){
    if (!stmt || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var r = stmt.getBoundingClientRect();
    var p = 1 - Math.min(1, Math.max(0, r.top / innerHeight));
    var active = activeWordCount(p, words.length);
    words.forEach(function(w, i){ w.classList.toggle("active", i < active); });
  }
  addEventListener("scroll", updateWordHighlight, { passive: true });
  updateWordHighlight();
```

(Note: this uses a simpler `1 - r.top/innerHeight` progress local to the headline's own entrance, not the section-wide `progress()` used elsewhere — the headline highlight should finish as it crosses the middle of the viewport, not track the whole 01 관점 section's scroll range.)

- [ ] **Step 4: Manual verify**

Run `open index.html`. Confirm: scrolling down, the words in "좋은 문제 정의가 있어야 좋은 구조와 구현이 나온다." light up from `--line` gray to `--ink` black one at a time as the headline crosses into view, fully lit by the time it's centered; with reduced-motion enabled, all words render `--ink` immediately (no gray flash).

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "feat: add scroll word-highlight to 01 관점 headline"
```

---

### Task 7: 02 만든 것들 — horizontal scroll-scrub carousel

**Files:**
- Modify: `index.html:167-238` (work section markup — wrap the existing 4 `.proj` blocks in a sticky-pin/track structure, keep all existing copy/links/stack info unchanged)
- Modify: `index.html:87-108` (`.proj`-family CSS)
- Modify: bottom `type="module"` script (imports `carouselX`, fills `#navdots` from Task 4)

**Interfaces:**
- Consumes: `carouselX` from `assets/scroll-math.mjs`; `#navdots`/`nav[data-state]` from Task 4; `sprig_nobg.png`, `x-lemon-tree-sparse-and-airy-densely-layered-leaves-no-flowe_nobg.png`, `x-wildflower-sprig-gently-weeping-cascading-sparse-leaves-a-_nobg.png`, `x-lavender-sprig-windswept-and-leaning-densely-layered-leave_nobg.png` assets (one per project, matching the design doc's asset list).
- Produces: `#work-pin` / `#work-track` ids that Task 8's wipe transition reads to know where the carousel ends.

- [ ] **Step 1: Wrap the existing project list**

Change the opening of the work section (`index.html:168`) and closing (`index.html:238`). The section becomes:

```html
  <section id="work">
    <div class="watermark">WORK</div>
    <div class="lbl rv" style="padding:0 clamp(24px,6vw,80px);max-width:1180px;margin:0 auto 0">02 — 만든 것들</div>
    <div id="work-pin">
      <div id="work-sticky">
        <div id="work-track" class="wrap">
          <!-- the 4 existing .proj blocks go here, UNCHANGED content, just re-parented -->
        </div>
      </div>
    </div>
  </section>
```

Move all four existing `.proj` blocks (the full content currently at `index.html:171-237`, including every `<div class="proj-h">`, `<div class="proj-body">`, hooks, descriptions, stacks, and links) inside `#work-track`, verbatim — do not rewrite any project copy.

Inside each `.proj` block, right after the opening `<div class="proj rv">` tag, add one botanical asset:

```html
    <div class="proj rv">
      <img class="proj-leaf" src="assets/sprig_nobg.png" alt="" width="200" height="260" />
      <div class="proj-h">...</div>
      ...
```

Use `sprig_nobg.png` for Roam, `x-lemon-tree-sparse-and-airy-densely-layered-leaves-no-flowe_nobg.png` for Articket, `x-wildflower-sprig-gently-weeping-cascading-sparse-leaves-a-_nobg.png` for 오디가, `x-lavender-sprig-windswept-and-leaning-densely-layered-leave_nobg.png` for Nower.

Also change the primary link style: in each project's `.plinks`, the primary link (`class="al pri"` for Roam, or the first GitHub link for the others) gets wrapped to match the circle-button convention:

```html
<a class="launch" href="https://roam.ai.kr" target="_blank" rel="noopener"><span class="c"></span>roam.ai.kr</a>
```

replacing the old `<a class="al pri" href="...">서비스 →</a>` pattern. Keep the other secondary links (제작 회고, GitHub) as plain `.al` text links, unchanged.

- [ ] **Step 2: Replace the work-section CSS**

Replace `index.html:87-108` (from `/* work */` through `.al.pri{...}`):

```css
  /* work */
  #work{position:relative;padding-top:70px}
  .watermark{position:absolute;top:0;right:clamp(24px,6vw,80px);z-index:0;
    font-family:var(--display);font-weight:900;font-size:clamp(70px,14vw,200px);
    color:var(--leaf);opacity:.15;letter-spacing:-.02em;line-height:1;pointer-events:none}
  #work-pin{height:400vh;position:relative}
  #work-sticky{position:sticky;top:0;height:100vh;overflow:hidden;display:flex;align-items:center}
  #work-track{display:flex;gap:100px;will-change:transform;padding:0 clamp(24px,6vw,80px)}

  .proj{flex:0 0 min(680px,82vw);position:relative;padding:20px 0}
  .proj-leaf{width:64px;height:auto;display:block;margin-bottom:20px}
  .proj-h{display:flex;align-items:baseline;justify-content:space-between;gap:20px;flex-wrap:wrap}
  .proj-name{font-size:clamp(30px,4.6vw,52px);font-weight:830;letter-spacing:-.04em;line-height:1;display:flex;align-items:baseline;gap:16px}
  .proj-name .sm{font-size:.32em;font-weight:500;color:var(--faint);letter-spacing:0}
  .proj-name .dot{width:9px;height:9px;border-radius:50%;background:var(--bloom);display:inline-block;transform:translateY(-.4em)}
  .proj-meta{font-size:12px;color:var(--faint);text-align:right;font-family:var(--mono);letter-spacing:.02em;line-height:1.6}
  .proj-meta .aw{color:var(--bloom)}
  .proj-body{margin-top:22px;display:grid;gap:22px;grid-template-columns:1fr;max-width:640px}
  .proj-hook{font-size:clamp(17px,2vw,22px);font-weight:640;letter-spacing:-.03em;line-height:1.32}
  .proj-hook .ac{color:var(--bloom)}
  .proj-desc{font-size:13.5px;line-height:1.7;color:var(--dim)}
  .proj-side{display:flex;flex-direction:column;gap:16px}
  .stack{font-family:var(--mono);font-size:11.5px;color:var(--faint);line-height:2;letter-spacing:.01em}
  .plinks{display:flex;flex-wrap:wrap;align-items:center;gap:20px}
  .al{font-size:13px;font-weight:600;position:relative;padding-bottom:3px}
  .al::after{content:"";position:absolute;left:0;bottom:0;height:1px;width:100%;background:var(--ink);transform:scaleX(0);transform-origin:right;transition:transform .5s var(--ease)}
  .al:hover::after{transform:scaleX(1);transform-origin:left}
  .launch{display:inline-flex;align-items:center;gap:10px;font-size:13px;font-weight:600;color:var(--bloom)}
  .launch .c{width:30px;height:30px;border:1px solid var(--bloom);border-radius:50%;position:relative;flex:none}
  .launch .c::after{content:"";position:absolute;top:50%;left:50%;width:4px;height:4px;background:var(--bloom);border-radius:50%;transform:translate(-50%,-50%)}

  @media(prefers-reduced-motion:reduce){
    #work-pin{height:auto}
    #work-sticky{position:static;height:auto;overflow:visible;display:block}
    #work-track{display:block;transform:none!important;padding:40px clamp(24px,6vw,80px)}
    .proj{padding:36px 0;border-top:1px dashed var(--line)}
  }
```

- [ ] **Step 3: Wire the scroll-scrub JS and nav dots**

Add to the `type="module"` script:

```js
  import { carouselX } from "./assets/scroll-math.mjs"; // add to the existing import line

  var workPin = document.getElementById("work-pin");
  var workTrack = document.getElementById("work-track");
  var navdots = document.getElementById("navdots");
  var projCount = workTrack.querySelectorAll(".proj").length;

  if (navdots) {
    for (var i = 0; i < projCount; i++) {
      var d = document.createElement("span");
      d.className = "d";
      navdots.appendChild(d);
    }
    navdots.hidden = false;
  }

  function updateWorkScrub(){
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var r = workPin.getBoundingClientRect();
    var total = workPin.offsetHeight - innerHeight;
    var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
    var x = carouselX(p, workTrack.scrollWidth, innerWidth, 24);
    workTrack.style.transform = "translateX(" + x + "px)";

    if (navdots) {
      var activeIdx = Math.min(projCount - 1, Math.floor(p * projCount));
      Array.from(navdots.children).forEach(function(dot, i){
        dot.classList.toggle("active", i === activeIdx);
      });
    }
  }
  addEventListener("scroll", updateWorkScrub, { passive: true });
  addEventListener("resize", updateWorkScrub);
  updateWorkScrub();
```

- [ ] **Step 4: Manual verify**

Run `open index.html`. Confirm: scrolling through the "02 만든 것들" section pins the viewport and moves the 4 project blocks horizontally left as you scroll, each with its botanical asset, full existing copy (hooks, descriptions, stack, links) intact; the nav pill switches to progress dots during this section (per Task 4's state) and the dot matching the currently-centered project is elongated/orange; the primary link for each project is now a circle button; with reduced-motion enabled, the section becomes a normal vertical scroll with dashed dividers between projects and no pinning/transform.

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "feat: convert work section to umano-style horizontal scroll-scrub carousel"
```

---

### Task 8: Scale-up wipe transition (work → 여정)

**Files:**
- Modify: `index.html` — add a wipe element between `#work` and the 03 여정 section (`id="path"`, currently opening at `index.html:241`)
- Modify: bottom `type="module"` script (imports `wipeScale`)

**Interfaces:**
- Consumes: `wipeScale` from `assets/scroll-math.mjs`; `bloom_nobg.png` asset; `#work-pin` bounding box (to know where the transition zone starts).

- [ ] **Step 1: Add the wipe markup**

Insert immediately before the 03 여정 `<section>` opening tag:

```html
  <div id="wipe" aria-hidden="true"><img src="assets/bloom_nobg.png" alt="" width="400" height="400" /></div>
```

- [ ] **Step 2: Add CSS**

```css
  #wipe{position:sticky;top:0;height:0;overflow:visible;z-index:40;pointer-events:none;
    display:flex;align-items:center;justify-content:center}
  #wipe img{width:120px;height:120px;transform:scale(1);transform-origin:center;will-change:transform}
  @media(prefers-reduced-motion:reduce){#wipe{display:none}}
```

- [ ] **Step 3: Wire the scale-on-scroll JS**

Add to the `type="module"` script:

```js
  import { wipeScale } from "./assets/scroll-math.mjs"; // add to the existing import line

  var wipe = document.getElementById("wipe");
  var wipeImg = wipe ? wipe.querySelector("img") : null;

  function updateWipe(){
    if (!wipe || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var pinBottom = workPin.offsetTop + workPin.offsetHeight;
    var zoneStart = pinBottom - innerHeight * 0.4;
    var zoneEnd = pinBottom + innerHeight * 0.1;
    var raw = (window.scrollY - zoneStart) / (zoneEnd - zoneStart);
    var p = Math.min(1, Math.max(0, raw));
    var scale = wipeScale(p, 0, 1, 9);
    wipeImg.style.transform = "scale(" + scale + ")";
    wipe.style.opacity = p > 0 ? "1" : "0";
  }
  addEventListener("scroll", updateWipe, { passive: true });
  updateWipe();
```

- [ ] **Step 4: Manual verify**

Run `open index.html`. Confirm: right as the horizontal project carousel finishes and the page transitions into "03 여정", a small bloom illustration appears centered and rapidly scales up to fill most of the viewport before fading out of the way as the journey section content takes over; no layout jump or horizontal scrollbar appears; with reduced-motion enabled, the element is hidden entirely and the section boundary is a plain cut with no transition.

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "feat: add scale-up botanical wipe transition between work and journey sections"
```

---

### Task 9: Contact/footer — curtain reveal

**Files:**
- Modify: `index.html:255-265` (contact section + footer)
- Modify: `index.html:120-130` (contact/footer CSS)

**Interfaces:**
- Consumes: nothing new.
- Produces: nothing consumed elsewhere (last section on the page).

- [ ] **Step 1: Restructure contact + footer as a fixed curtain**

Replace `index.html:255-265`:

```html
  <div id="curtain-spacer"></div>
  <div id="curtain">
    <section class="contact" id="contact">
      <div class="big rv">같이 만들 이야기가<br />있다면.</div>
      <a class="mail rv s1" href="mailto:shinjw4675@gmail.com">shinjw4675@gmail.com</a>
      <div class="csocials rv s2">
        <a href="https://github.com/JJongW" target="_blank" rel="noopener">GITHUB</a>
        <a href="[LinkedIn 링크]" target="_blank" rel="noopener">LINKEDIN</a>
        <a href="[velog 링크]" target="_blank" rel="noopener">VELOG</a>
      </div>
    </section>
    <footer><span>© 2026 SHIN JONGWON</span><span>문제를 정의하고, 끝까지 판다.</span></footer>
  </div>
```

- [ ] **Step 2: Replace the contact/footer CSS**

Replace `index.html:120-130`:

```css
  /* contact — curtain reveal */
  #curtain-spacer{height:70vh}
  #curtain{position:fixed;left:0;right:0;bottom:0;z-index:0;background:var(--paper);
    border-top:1px dashed var(--line)}
  #path, #hero, #work, .u{position:relative;z-index:1;background:var(--paper)}
  .contact{text-align:center;padding:clamp(90px,15vh,160px) clamp(24px,6vw,80px) 40px}
  .contact .big{font-size:clamp(34px,6.5vw,84px);font-weight:840;letter-spacing:-.045em;line-height:1.02}
  .mail{display:inline-block;margin-top:40px;font-size:clamp(18px,2.4vw,26px);font-weight:600;position:relative;padding-bottom:6px}
  .mail::after{content:"";position:absolute;left:0;bottom:0;height:2px;width:100%;background:var(--bloom);transform:scaleX(1);transform-origin:left;transition:transform .5s var(--ease)}
  .mail:hover::after{transform:scaleX(0);transform-origin:right}
  .csocials{margin-top:52px;display:flex;justify-content:center;gap:28px;flex-wrap:wrap}
  .csocials a{font-size:12.5px;letter-spacing:.08em;color:var(--dim);position:relative;padding-bottom:4px}
  .csocials a::after{content:"";position:absolute;left:0;bottom:0;height:1px;width:100%;background:var(--dim);transform:scaleX(0);transform-origin:right;transition:transform .5s var(--ease)}
  .csocials a:hover::after{transform:scaleX(1);transform-origin:left}
  footer{padding:32px clamp(24px,6vw,80px);display:flex;justify-content:space-between;border-top:1px dashed var(--line);font-size:11px;letter-spacing:.06em;color:var(--faint);flex-wrap:wrap;gap:8px}
```

The mechanism: `#curtain` is `position:fixed` at the bottom, sitting behind everything (`z-index:0`); every section before it gets `z-index:1` with an opaque `--paper` background, so as the user scrolls past `#curtain-spacer` the preceding content's bottom edge scrolls up and out, and the fixed curtain is revealed underneath — no JS needed for this part, it's pure CSS stacking (the "커튼" is really just "fixed footer behind normal-flow content," the same trick described in the design doc's umano reference §4.10).

- [ ] **Step 3: Manual verify**

Run `open index.html`. Confirm: scrolling to the very bottom of the page, the "03 여정" section's content scrolls up and away while the contact/footer block stays pinned at the bottom of the viewport until the spacer runs out, giving a "curtain lifting" feel; no double-scrollbar or content overlap; all links/mailto still work; dashed line separates `#curtain` from whatever is above it.

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: rebuild contact/footer as a curtain-reveal fixed panel"
```

---

### Task 10: Lenis smooth scroll

**Files:**
- Modify: `index.html` — add Lenis CDN `<script>` tag, wire it into the `type="module"` script's `requestAnimationFrame` loop.

**Interfaces:**
- Consumes: nothing.
- Produces: smooth inertial scroll for the whole page; every `addEventListener("scroll", ...)` added in Tasks 4/6/7/8 keeps working unchanged, since Lenis dispatches native `scroll` events by default.

- [ ] **Step 1: Add the Lenis CDN script**

Add right before the closing `</body>` tag, before the existing inline `<script>`/`<script type="module">` blocks:

```html
<script src="https://cdn.jsdelivr.net/gh/darkroomengineering/lenis@1.1.13/bundled/lenis.min.js"></script>
```

- [ ] **Step 2: Initialize Lenis**

Add at the very top of the `type="module"` script, before any of the earlier tasks' code:

```js
  var lenis = null;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && window.Lenis) {
    lenis = new window.Lenis();
    function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  }
```

- [ ] **Step 3: Manual verify**

Run `open index.html`. Confirm: scrolling anywhere on the page now has a smooth inertial "coast" instead of the native instant/discrete scroll; all previously-verified behaviors (nav pill state, word highlight, work carousel, wipe transition, curtain) still function correctly since they all listen for `scroll` events, which Lenis re-dispatches; with reduced-motion enabled, scroll returns to native/instant behavior (no `Lenis` instantiated).

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: wire in Lenis smooth scroll"
```

---

### Task 11: Accessibility pass, dead-code cleanup, final QA

**Files:**
- Modify: `index.html` — remove now-superseded old code, add missing `alt`/`width`/`height`, run the guideline checklist from `docs/decisions/2026-08-17-index-watercolor-redesign-design.md` §6.

**Interfaces:** none — this is a cleanup/verification pass over everything the previous tasks touched.

- [ ] **Step 1: Remove superseded code**

The original bottom `<script>` block (`index.html:267-289` in the pre-plan file) contained hero-line-reveal code (`.go` class on `#h1`) and a hero/aura parallax handler — both reference elements removed in Task 5 (`#h1`, `.aura`, `.hero-in`). Search and delete:

```bash
grep -n "getElementById(\"h1\")\|querySelector(\".aura\")\|querySelector(\".hero-in\")\|classList.add(\"go\")" index.html
```

Delete every matched block. Also check for the old `.hero-ey`, `h1.hero`, `.mk::after` `@keyframes rise`/`draw`/`fade` CSS rules — if `#h1`/`.hero-ey`/`h1.hero` no longer exist in the markup (confirmed via `grep -c "class=\"hero-ey\"\|id=\"h1\"" index.html` returning `0`), delete their now-dead CSS rules too (the `@keyframes rise`, `@keyframes draw`, `@keyframes fade`, `.hero-ey`, `h1.hero` and children, `.mk::after` block, `.hero-foot`, `.scrolldown` rules).

- [ ] **Step 2: Confirm every `<img>` has `alt` + `width` + `height`**

Run:

```bash
grep -n "<img" index.html
```

For each match, confirm `alt=""` (all images added in this plan are decorative botanical illustrations, no meaningful alt text needed) and explicit `width`/`height` attributes are present — every `<img>` added in Tasks 5, 7, and 8 already includes these; this step is a verification pass, not new work, unless the grep turns up an image missing one of the three.

- [ ] **Step 3: Run the reduced-motion / anti-pattern checklist**

```bash
grep -n "reduced-motion" index.html          # expect: multiple matches, one per animated feature added
grep -n "outline:\s*none\|outline: none" index.html   # expect: no matches
grep -n "transition:\s*all\|transition: all" index.html  # expect: no matches
```

Fix any violations found.

- [ ] **Step 4: Full manual QA pass**

Run `open index.html` and walk the whole page top to bottom:
- Hero: wordmark, vine, vertical socials, meta bar with live clock, scroll button — no leftover sentence copy.
- Nav pill: hero state → content state (links) → carousel state (dots) as you scroll into/through work.
- 01 관점: word-highlight sweeps the headline, 3 principle cards below unchanged.
- 02 work: horizontal scrub through all 4 projects, assets visible, all original copy/links intact, circle launch buttons work.
- Wipe: bloom scale transition into 03 여정.
- 03 여정: unchanged timeline content, still renders correctly (this plan didn't touch it — confirm no CSS regression leaked in from token renames in Task 2).
- Contact/footer: curtain reveal, mailto and social links work.
- Toggle `prefers-reduced-motion: reduce` in DevTools and re-walk the whole page: grain gone, cursor ring gone, vine static, word-highlight all-lit immediately, work section is a plain vertical dashed-divider list with no pinning, wipe hidden, Lenis inertia off (native scroll).
- Resize to a narrow mobile width (375px) and confirm nothing overflows horizontally, nav pill and hero remain usable.

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "chore: remove superseded v5 hero/parallax code, accessibility pass"
```
