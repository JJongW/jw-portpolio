# index.html 순수 타이포/구조 리디자인 (v3) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Strip every botanical illustration `<img>` out of the live `index.html` and replace the image-dependent devices (hero vine, project leaf icons, image-based wipe transition, umano-style horizontal scroll-scrub carousel) with kaisei's actual typographic/structural language — crisp English section titles paired with large faint Korean watermarks, dashed dividers, bracket-labeled meta, a single big-number moment — applied for real this time, not just borrowed in name.

**Architecture:** Same single-file `index.html`, no build step. Non-image mechanisms already working in the live site (Lenis smooth scroll, nav pill, film grain canvas, custom cursor, scroll word-highlight, curtain-reveal footer) are untouched. The image-dependent work-section scroll-scrub carousel is deleted outright — with no images to scrub between, `carouselX()` has nothing left to compute, so that whole sticky-pin mechanism goes with it. The wipe transition keeps its exact `wipeScale()` math but retargets from an `<img>` to a text watermark element.

**Tech Stack:** Vanilla HTML/CSS/JS, same as live site. No new dependencies.

## Global Constraints

- No build step. Single `index.html`, CDN-loaded fonts/libs only — unchanged from the live site's convention.
- Palette unchanged: `--paper:#F6F4EF; --ink:#171613; --dim:#6c6a63; --faint:#a6a39b; --bloom:#D9531F; --leaf:#5B7A4A`.
- Typography: Pretendard for all Korean text and UI. Playfair Display 900 **only** for crisp English section titles and the hero wordmark — never on Korean, never italic. The large background watermark word in each section is **Korean, in Pretendard 900** (not Playfair — Playfair has no Hangul glyphs) at low opacity.
- **Zero `<img>` tags remain in `index.html` after this plan.** Every section that used to carry a botanical PNG is rebuilt without one.
- No card boxes/shadows/border-radius except circular buttons and the cursor ring (unchanged rule from v2).
- Dashed `1px dashed var(--line)` dividers under every section header (new, consistent — v2 only applied this in a few places).
- Bracket-style meta labels (`[Year]`, `[Stack]`, `[Role]`, `[Award]`, `[Mail]`, `[Social]`) replace the old inline meta lines wherever project/contact metadata appears.
- Animate only `transform`/`opacity`; every animated feature keeps a working `prefers-reduced-motion: reduce` fallback — this plan doesn't relax that bar anywhere it already existed, and any new animated element (the text-based wipe) gets the same guard the image version had.
- **Deviation from the design doc, decided during planning:** the design doc (`docs/decisions/2026-08-17-index-pure-type-redesign-design.md` §3.7) says to keep the nav pill's 3-state (hero/content/carousel) behavior. That's no longer coherent once the work-section carousel is deleted in Task 4 — there is nothing left for the "carousel" state to represent, and its dots would be inert. This plan simplifies the nav to **2 states (hero/content)** and removes the dots mechanism entirely. This is a plan-level correction, not something to re-litigate per task.
- Content (project copy, journey entries, contact info, all Korean prose) is unchanged from the live site — this is a structural/visual rebuild, not a content rewrite. Every task that touches copy must carry it over verbatim.
- The two real project link placeholders `[LinkedIn 링크]` / `[velog 링크]` stay as bracket placeholders (existing convention, unresolved separately).

---

## File Structure

- Modify: `assets/scroll-math.mjs` — remove `carouselX` (Task 1); possibly also remove `progress` in Task 8 if it ends up unused after nav simplification (Task 8 decides based on the final state, not assumed now).
- Modify: `assets/scroll-math.test.mjs` — mirror whatever is removed from the module.
- Modify: `index.html` — every section below the hero gets restructured; a new reusable `.shead` (section head: watermark + eyebrow + crisp title) pattern is introduced and reused by 01/02/03/Contact.

---

### Task 1: Remove `carouselX` from scroll-math (it will have no caller left)

**Files:**
- Modify: `assets/scroll-math.mjs`
- Modify: `assets/scroll-math.test.mjs`

**Interfaces:**
- Produces: `assets/scroll-math.mjs` now exports only `clamp, progress, activeWordCount, wipeScale`. Later tasks (4, 5, 8) must not import `carouselX` — if Task 4's own work finds a stray `import { ... carouselX ... }` still in `index.html`, removing it is part of Task 4's own scope, not this task's (this task only touches the two `assets/` files).

- [ ] **Step 1: Remove the function and its test assertions**

In `assets/scroll-math.mjs`, delete the `carouselX` function entirely:

```js
export function carouselX(p, trackWidth, viewportWidth, edgePad = 0) {
  const max = Math.max(0, trackWidth - viewportWidth + edgePad * 2);
  return -p * max + 0;
}
```

In `assets/scroll-math.test.mjs`, delete its import reference and its 4 assertions:

```js
import assert from "node:assert/strict";
import { clamp, progress, activeWordCount, wipeScale } from "./scroll-math.mjs";
```

(Remove `carouselX` from that import line, and delete the `// carouselX` comment block and its four `assert.equal(carouselX(...), ...)` lines.)

- [ ] **Step 2: Run the test suite**

Run: `node assets/scroll-math.test.mjs`
Expected: `all scroll-math assertions passed`, exit code 0, and no reference to `carouselX` anywhere in the output or the file.

- [ ] **Step 3: Verify no other file still imports it**

Run: `grep -rn "carouselX" /Users/sjw/ted.urssu/jw_portpolio/assets /Users/sjw/ted.urssu/jw_portpolio/index.html`
Expected at this point in the plan: it will still appear in `index.html` (Task 4 removes that usage) — confirm the only remaining hits are in `index.html`, not in `assets/`.

- [ ] **Step 4: Commit**

```bash
git add assets/scroll-math.mjs assets/scroll-math.test.mjs
git commit -m "refactor: remove carouselX from scroll-math (work carousel is being deleted)"
```

---

### Task 2: Global — remove hero image, add the reusable `.shead` section-head pattern

**Files:**
- Modify: `index.html` (hero image removal, new CSS block)

**Interfaces:**
- Produces: a `.shead` / `.shead-water` / `.shead-title` CSS pattern that Tasks 3, 4, 6, 7 all reuse verbatim for their section headers. Establishing this once here means later tasks copy a proven pattern instead of inventing four slightly different ones.

- [ ] **Step 1: Remove the hero image and its dead CSS**

In `index.html`, delete this line from the hero markup (inside `<header id="hero">`):

```html
    <img class="hero-vine" src="assets/vine_nobg.png" alt="" width="640" height="960" />
```

Delete its CSS rules from the `/* hero */` block:

```css
  .hero-vine{position:absolute;right:5vw;top:14vh;width:min(28vw,300px);height:auto;opacity:.95;
    animation:vinedrift 9s ease-in-out infinite alternate}
  @keyframes vinedrift{from{transform:translateY(0) rotate(0deg)}to{transform:translateY(16px) rotate(-1.5deg)}}
```

And delete the now-dead reduced-motion override for it:

```css
  @media(prefers-reduced-motion:reduce){.hero-vine{animation:none}}
```

- [ ] **Step 2: Add the `.shead` pattern CSS**

Add this new block to the `<style>`, right after the `.lbl` rule:

```css
  /* section head — crisp english title + large faint korean watermark */
  .shead{position:relative;padding-bottom:22px;margin-bottom:56px;border-bottom:1px dashed var(--line)}
  .shead-water{position:absolute;top:-14px;right:0;font-family:var(--disp);font-weight:900;
    font-size:clamp(64px,12vw,160px);color:var(--faint);opacity:.4;line-height:1;
    letter-spacing:-.02em;z-index:-1;pointer-events:none;user-select:none}
  .shead-title{font-family:var(--display);font-weight:900;font-size:clamp(34px,5vw,64px);
    color:var(--bloom);letter-spacing:-.01em;line-height:1;margin-top:6px}
  .shead-row{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:20px}
  .shead-num{display:flex;align-items:baseline;gap:10px}
  .shead-num .num{font-family:var(--disp);font-weight:900;font-size:clamp(40px,6vw,72px);
    color:var(--ink);line-height:1}
  .shead-num .numlbl{font-family:var(--mono);font-size:11px;color:var(--faint);letter-spacing:.05em}
  .mlbl{font-family:var(--mono);font-size:11px;color:var(--faint);letter-spacing:.03em;margin-right:8px}
```

- [ ] **Step 3: Verify**

Run: `grep -c "hero-vine\|vinedrift" index.html` — expected `0`.
Run: `grep -n "class=\"shead\"" index.html` — expected no match yet (no section uses it until Task 3) — this step just confirms the CSS rules were added without a syntax error; open `index.html` in a text editor and confirm the `<style>` block still parses as valid CSS by eye (matching braces).

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "refactor: remove hero botanical image, add reusable section-head CSS pattern"
```

---

### Task 3: 01 관점 — apply the section-head pattern

**Files:**
- Modify: `index.html` (01 관점 section markup only)

**Interfaces:**
- Consumes: `.shead`/`.shead-water`/`.shead-title` from Task 2.
- Produces: nothing new consumed elsewhere. Word-highlight (`#stmt`, `.stmt .w`) is untouched by this task — it has no image dependency and keeps working exactly as before.

- [ ] **Step 1: Replace the section's eyebrow line with a full `.shead` block**

Replace this single line inside the 01 관점 `<section class="u">`:

```html
    <div class="lbl rv">01 — 관점</div>
```

with:

```html
    <div class="shead">
      <span class="shead-water" aria-hidden="true">관점</span>
      <div class="lbl rv">01 — 관점</div>
      <h1 class="shead-title">ABOUT</h1>
    </div>
```

Leave everything after it (`<h2 class="stmt" id="stmt">...` and the `.prow` three principle cards) exactly as-is — do not touch the word-highlight markup, CSS, or JS.

- [ ] **Step 2: Verify**

Run: `grep -n "shead-water\">관점" index.html` — confirm the watermark span landed.
Run: `grep -c "id=\"stmt\"" index.html` — expected `1` (still there, untouched).

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: apply section-head pattern to 01 관점 (ABOUT / 관점 watermark)"
```

---

### Task 4: 02 작업 — delete the image carousel, rebuild as a plain kaisei-style list, simplify nav to 2 states

**Files:**
- Modify: `index.html` (work section markup + CSS + the shared module script)

**Interfaces:**
- Consumes: `.shead` pattern from Task 2.
- Produces: nothing new consumed elsewhere, but this task **removes** things Task 1 and later tasks care about: the `carouselX` import (Task 1 already removed the function itself; this task removes the now-broken import reference and all its call sites), the `#work-pin`/`#work-sticky`/`#work-track` DOM, and the `navdots` mechanism. After this task, `nav[data-state]` only ever becomes `"hero"` or `"content"`.

- [ ] **Step 1: Replace the entire work section markup**

Replace everything from `<!-- 02 WORK -->` through the closing `</section>` of the work section (currently the block containing `<div class="watermark">WORK</div>`, `#work-pin`, `#work-sticky`, `#work-track`, and the four `.proj` blocks) with:

```html
  <!-- 02 WORK -->
  <section class="u" id="work"><div class="wrap">
    <div class="shead">
      <span class="shead-water" aria-hidden="true">작업</span>
      <div class="lbl rv">02 — 만든 것들</div>
      <div class="shead-row">
        <h1 class="shead-title">WORK</h1>
        <div class="shead-num"><span class="num">04</span><span class="numlbl">[Projects]</span></div>
      </div>
    </div>

    <div class="proj rv">
      <div class="proj-name">Roam <span class="dot"></span></div>
      <div class="proj-hook">"동선을 짜주는 앱을 만들다가, <span class="ac">동선을 버렸다.</span>"</div>
      <p class="proj-desc">앱이 대신 판단하는 대신, 먼저 전시를 돌아본 친구(로미)가 판단할 재료를 놓아주는 AI 컴패니언으로 방향을 통째로 틀었습니다. 기획·개발·데이터·디자인 전 영역과 운영 콘솔·분석까지 혼자 맡았어요.</p>
      <div class="proj-meta3">
        <div><span class="mlbl">[Year]</span>2026</div>
        <div><span class="mlbl">[Stack]</span>Next.js 16 · React 19 · TypeScript · Supabase · Gemini</div>
        <div><span class="mlbl">[Role]</span>풀스택 단독 · LIVE</div>
      </div>
      <div class="plinks"><a class="launch" href="https://roam.ai.kr" target="_blank" rel="noopener"><span class="c"></span>roam.ai.kr</a><a class="al" href="[velog 링크]" target="_blank" rel="noopener">제작 회고 ↗</a><a class="al" href="https://github.com/JJongW/Roam" target="_blank" rel="noopener">GitHub ↗</a></div>
    </div>

    <div class="proj rv">
      <div class="proj-name">Articket</div>
      <div class="proj-hook">흩어진 공연·티켓 정보를 한곳에서.</div>
      <p class="proj-desc">분산된 공연·티켓 정보를 통합하는 iOS 앱. Clean Architecture 3계층 + Coordinator로 설계하고, 다중 예매처·Apple 로그인·오프라인 복원력까지 제품 수준으로 다뤘습니다. Next.js 관리자 콘솔과 함께 운영해요.</p>
      <div class="proj-meta3">
        <div><span class="mlbl">[Year]</span>2026</div>
        <div><span class="mlbl">[Stack]</span>Swift · UIKit · Clean Architecture · Supabase · Next.js Admin</div>
        <div><span class="mlbl">[Award]</span><span class="aw">Startup DNA 최우수상</span></div>
      </div>
      <div class="plinks"><a class="launch" href="https://github.com/JJongW" target="_blank" rel="noopener"><span class="c"></span>GitHub ↗</a></div>
    </div>

    <div class="proj rv">
      <div class="proj-name">오디가 <span class="sm">odiga</span></div>
      <div class="proj-hook">터미널에서 "홍대 점심 뭐 먹지?"</div>
      <p class="proj-desc">직접 가본 곳만 담은 큐레이션 지도. 웹뿐 아니라 터미널에서 자연어로 코스를 추천받는 CLI(<span style="font-family:var(--mono);font-size:.85em">npm i -g odiga</span>)까지. React·Vite, Next.js 어드민, Node CLI, LangChain·Gemini를 엮었어요.</p>
      <div class="proj-meta3">
        <div><span class="mlbl">[Year]</span>2026</div>
        <div><span class="mlbl">[Stack]</span>React · Vite · Node CLI · Supabase · Kakao Maps · LangChain · Gemini</div>
        <div><span class="mlbl">[Role]</span>풀스택</div>
      </div>
      <div class="plinks"><a class="launch" href="https://github.com/JJongW" target="_blank" rel="noopener"><span class="c"></span>GitHub ↗</a></div>
    </div>

    <div class="proj rv">
      <div class="proj-name">Nower</div>
      <div class="proj-hook">iCloud로 기기 사이를 오가는 일정.</div>
      <p class="proj-desc">SwiftUI(macOS)와 UIKit(iOS)을 함께 쓴 캘린더·투두 앱. iCloud 동기화로 기기 간 상태를 잇고, 공휴일 API·반복 일정을 처리합니다. Semantic Versioning·Conventional Commits로 릴리즈 체계까지.</p>
      <div class="proj-meta3">
        <div><span class="mlbl">[Year]</span>2026</div>
        <div><span class="mlbl">[Stack]</span>Swift · SwiftUI · UIKit · Clean Architecture · iCloud</div>
        <div><span class="mlbl">[Role]</span>v0.1.0</div>
      </div>
      <div class="plinks"><a class="launch" href="https://github.com/JJongW/Nower" target="_blank" rel="noopener"><span class="c"></span>GitHub ↗</a></div>
    </div>
  </div></section>
```

- [ ] **Step 2: Replace the work-section CSS**

Replace the entire `/* work */` block (from `#work{position:relative;padding-top:70px}` through the `@media(prefers-reduced-motion:reduce){ #work-pin{...} ... }` block at the end of the work styles) with:

```css
  /* work */
  .proj{padding:48px 0;border-top:1px dashed var(--line)}
  .proj-name{font-size:clamp(30px,4.6vw,52px);font-weight:830;letter-spacing:-.04em;line-height:1;display:flex;align-items:baseline;gap:16px}
  .proj-name .sm{font-size:.32em;font-weight:500;color:var(--faint);letter-spacing:0}
  .proj-name .dot{width:9px;height:9px;border-radius:50%;background:var(--bloom);display:inline-block;transform:translateY(-.4em)}
  .proj-hook{margin-top:20px;font-size:clamp(17px,2vw,22px);font-weight:640;letter-spacing:-.03em;line-height:1.32}
  .proj-hook .ac{color:var(--bloom)}
  .proj-desc{margin-top:14px;font-size:13.5px;line-height:1.7;color:var(--dim);max-width:64ch}
  .proj-meta3{margin-top:22px;display:flex;flex-wrap:wrap;gap:24px 40px;font-size:12.5px;color:var(--ink)}
  .proj-meta3 .aw{color:var(--bloom)}
  .plinks{margin-top:22px;display:flex;flex-wrap:wrap;align-items:center;gap:20px}
  .al{font-size:13px;font-weight:600;position:relative;padding-bottom:3px}
  .al::after{content:"";position:absolute;left:0;bottom:0;height:1px;width:100%;background:var(--ink);transform:scaleX(0);transform-origin:right;transition:transform .5s var(--ease)}
  .al:hover::after{transform:scaleX(1);transform-origin:left}
  .launch{display:inline-flex;align-items:center;gap:10px;font-size:13px;font-weight:600;color:var(--bloom)}
  .launch .c{width:30px;height:30px;border:1px solid var(--bloom);border-radius:50%;position:relative;flex:none}
  .launch .c::after{content:"";position:absolute;top:50%;left:50%;width:4px;height:4px;background:var(--bloom);border-radius:50%;transform:translate(-50%,-50%)}
```

(Note: `.proj-name`, `.dot`, `.al`, `.launch` rules already existed under the old work styles — this replaces them in place along with everything else in that block, so there's no duplication.)

- [ ] **Step 3: Simplify the nav CSS to 2 states**

In the `/* nav */` CSS block, delete these two lines (the carousel/dots-specific rules):

```css
  nav[data-state="carousel"] .navlinks{display:none}
  nav:not([data-state="carousel"]) .navdots{display:none}
```

and delete the `.navdots`/`.navdots .d`/`.navdots .d.active` rules entirely:

```css
  .navdots{display:flex;gap:8px;align-items:center}
  .navdots .d{width:6px;height:6px;border-radius:50%;background:var(--line);transition:width .3s var(--ease),background .3s var(--ease)}
  .navdots .d.active{width:18px;background:var(--bloom)}
```

- [ ] **Step 4: Simplify the nav markup**

Replace the nav's inner markup:

```html
    <div class="navlinks" id="navlinks"><a href="#work">WORK</a><a href="#path">PATH</a><a href="#contact">CONTACT</a></div>
    <div class="navdots" id="navdots" hidden></div>
```

with just:

```html
    <div class="navlinks" id="navlinks"><a href="#work">WORK</a><a href="#path">PATH</a><a href="#contact">CONTACT</a></div>
```

(The `data-state="hero"` attribute on `<nav id="nav">` itself stays — only the dots container goes.)

- [ ] **Step 5: Simplify `updateNavState` and remove the carousel-scrub JS entirely**

In the `<script type="module">` block, replace the whole `updateNavState` function and the import line:

```js
  import { progress, activeWordCount, carouselX, wipeScale } from "./assets/scroll-math.mjs";

  var nav = document.getElementById("nav");
  var workSection = document.getElementById("work");
  var pathSection = document.getElementById("path");

  function updateNavState(){
    var y = window.scrollY;
    var vh = innerHeight;
    var workTop = workSection.offsetTop;
    var workP = progress(y, workTop, workSection.offsetHeight, vh);
    var reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (y < vh * 0.6) nav.dataset.state = "hero";
    else if (!reducedMotion && workP > 0 && workP < 1 && y < pathSection.offsetTop) nav.dataset.state = "carousel";
    else nav.dataset.state = "content";
  }
  addEventListener("scroll", updateNavState, { passive: true });
  updateNavState();
```

with:

```js
  import { activeWordCount, wipeScale } from "./assets/scroll-math.mjs";

  var nav = document.getElementById("nav");

  function updateNavState(){
    nav.dataset.state = (window.scrollY < innerHeight * 0.6) ? "hero" : "content";
  }
  addEventListener("scroll", updateNavState, { passive: true });
  updateNavState();
```

(`workSection` and `pathSection` variables are dropped here since nothing in the simplified function needs them — **but check Task 5 and Task 6 before deleting them**: Task 5's wipe-transition JS needs a reference to the work section's end boundary, and may re-declare a `workSection`-equivalent lookup itself. Don't worry about that overlap now — just make this task's own diff self-consistent; Task 5 handles its own variable needs.)

Then delete the entire carousel-scrub block from the same script (`workPin`, `workTrack`, `navdots`, `projCount`, the `if (navdots) {...}` loop, and the whole `updateWorkScrub` function + its two `addEventListener` calls):

```js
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

Delete all of it — Task 5 replaces the wipe's own dependency on `workPin` with a fresh lookup scoped to its own needs.

- [ ] **Step 6: Verify**

Run: `grep -c "work-pin\|work-sticky\|work-track\|navdots\|updateWorkScrub\|carouselX" index.html` — expected `0`.
Run: `grep -c "class=\"proj rv\"" index.html` — expected `4`.
Run: `grep -n "roam.ai.kr\|Startup DNA\|npm i -g odiga\|iCloud" index.html` — spot-check the real copy survived.
Run: `grep -n "shead-num\">" index.html` or `grep -n "class=\"num\">04" index.html` — confirm the "04 [Projects]" number landed.

- [ ] **Step 7: Commit**

```bash
git add index.html
git commit -m "feat: rebuild work section as plain kaisei-style list, simplify nav to 2 states, drop image carousel"
```

---

### Task 5: Wipe transition — retarget from image to watermark-word text

**Files:**
- Modify: `index.html` (the `#wipe` markup, its CSS, and its JS in the shared module script)

**Interfaces:**
- Consumes: `wipeScale` from `assets/scroll-math.mjs` (already imported per Task 4's Step 5 edit — this task doesn't touch the import line further since `wipeScale` is already in it).
- Produces: nothing new consumed elsewhere.

- [ ] **Step 1: Replace the wipe markup**

Replace:

```html
  <div id="wipe" aria-hidden="true"><img src="assets/bloom_nobg.png" alt="" width="400" height="400" loading="lazy" decoding="async" /></div>
```

with:

```html
  <div id="wipe" aria-hidden="true"><span>작업</span></div>
```

- [ ] **Step 2: Replace the wipe CSS**

Replace:

```css
  /* wipe transition */
  #wipe{position:sticky;top:0;height:0;overflow:visible;z-index:40;pointer-events:none;
    display:flex;align-items:center;justify-content:center}
  #wipe img{width:120px;height:120px;transform:scale(1);transform-origin:center;will-change:transform}
  @media(prefers-reduced-motion:reduce){#wipe{display:none}}
```

with:

```css
  /* wipe transition */
  #wipe{position:sticky;top:0;height:0;overflow:visible;z-index:40;pointer-events:none;
    display:flex;align-items:center;justify-content:center}
  #wipe span{font-family:var(--disp);font-weight:900;font-size:clamp(48px,10vw,140px);
    color:var(--leaf);line-height:1;transform:scale(1);transform-origin:center;will-change:transform}
  @media(prefers-reduced-motion:reduce){#wipe{display:none}}
```

- [ ] **Step 3: Update the wipe JS**

In the `<script type="module">` block, find the wipe-related code:

```js
  var wipe = document.getElementById("wipe");
  var wipeImg = wipe ? wipe.querySelector("img") : null;

  function updateWipe(){
    if (!wipe || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var pinRect = workPin.getBoundingClientRect();
    var pinBottom = pinRect.bottom + window.scrollY;
    var zoneStart = pinBottom - innerHeight * 0.4;
    var zoneEnd = pinBottom + innerHeight * 0.1;
    var raw = (window.scrollY - zoneStart) / (zoneEnd - zoneStart);
    var p = Math.min(1, Math.max(0, raw));
    var scale = wipeScale(p, 0, 1, 9);
    wipeImg.style.transform = "scale(" + scale + ")";
    wipe.style.opacity = String(p <= 0 ? 0 : p < 0.8 ? 1 : Math.max(0, 1 - (p - 0.8) / 0.2));
    wipe.style.visibility = (p <= 0 || p >= 1) ? "hidden" : "visible";
  }
  addEventListener("scroll", updateWipe, { passive: true });
  updateWipe();
```

Replace it with (the transform target changes from `wipeImg` to `wipeEl`; the trigger-zone reference changes from the now-deleted `workPin` element to the work `<section>` itself, since that's still present after Task 4's rebuild):

```js
  var wipe = document.getElementById("wipe");
  var wipeEl = wipe ? wipe.querySelector("span") : null;
  var wipeBoundaryEl = document.getElementById("work");

  function updateWipe(){
    if (!wipe || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var boundaryRect = wipeBoundaryEl.getBoundingClientRect();
    var boundaryBottom = boundaryRect.bottom + window.scrollY;
    var zoneStart = boundaryBottom - innerHeight * 0.4;
    var zoneEnd = boundaryBottom + innerHeight * 0.1;
    var raw = (window.scrollY - zoneStart) / (zoneEnd - zoneStart);
    var p = Math.min(1, Math.max(0, raw));
    var scale = wipeScale(p, 0, 1, 6);
    wipeEl.style.transform = "scale(" + scale + ")";
    wipe.style.opacity = String(p <= 0 ? 0 : p < 0.8 ? 1 : Math.max(0, 1 - (p - 0.8) / 0.2));
    wipe.style.visibility = (p <= 0 || p >= 1) ? "hidden" : "visible";
  }
  addEventListener("scroll", updateWipe, { passive: true });
  updateWipe();
```

(Max scale is tuned down from 9 to 6 for the text version — a full word scaled 9× reads as a shapeless color-fill rather than an oversized character; 6× keeps "작업" legible-but-huge as it peaks.)

- [ ] **Step 4: Verify**

Run: `grep -c "wipeImg\|src=\"assets/bloom" index.html` — expected `0`.
Run: `grep -n "wipeEl\|wipeBoundaryEl" index.html` — confirm both appear.
Run: `grep -c "<img" index.html` — expected `0` (this is the first point in the plan where the file should have zero `<img>` tags left — confirm now rather than waiting for Task 8, since if this count isn't 0 yet something else in the plan's assumed prior-task state is off).

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "feat: retarget wipe transition from image to watermark-word text scale-up"
```

---

### Task 6: 03 여정 — apply the section-head pattern

**Files:**
- Modify: `index.html` (03 여정 section header only)

**Interfaces:**
- Consumes: `.shead` pattern from Task 2.

- [ ] **Step 1: Replace the section's eyebrow + headline opening**

Replace:

```html
    <div class="lbl rv">03 — 여정</div>
    <h2 class="stmt rv s1">하드웨어에서 AI까지,<br /><span class="dim">범위를 넓혀 왔다.</span></h2>
```

with:

```html
    <div class="shead">
      <span class="shead-water" aria-hidden="true">여정</span>
      <div class="lbl rv">03 — 여정</div>
      <h1 class="shead-title">JOURNEY</h1>
    </div>
    <h2 class="stmt rv s1" style="margin-top:40px">하드웨어에서 AI까지,<br /><span class="dim">범위를 넓혀 왔다.</span></h2>
```

Leave the `.jr`/`.je` timeline grid entirely untouched — it never had images and needs no other change.

- [ ] **Step 2: Verify**

Run: `grep -n "shead-water\">여정" index.html` — confirm it landed.
Run: `grep -c "class=\"je rv\"" index.html` — expected `7` (all journey entries still present, untouched).

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: apply section-head pattern to 03 여정 (JOURNEY / 여정 watermark)"
```

---

### Task 7: Contact — rebuild as kaisei's left-aligned title+watermark+bracket-info structure

**Files:**
- Modify: `index.html` (contact section markup + CSS)

**Interfaces:**
- Consumes: `.shead` pattern from Task 2, `.mlbl` bracket-label style from Task 2.
- Produces: nothing new consumed elsewhere — this is the last content section. The `#curtain-spacer`/`#curtain` fixed-positioning mechanism (from the live site's earlier curtain-reveal work) is **not** touched — only what's inside `<section class="contact" id="contact">` changes.

- [ ] **Step 1: Replace the contact section's inner markup**

Replace:

```html
    <section class="contact" id="contact">
      <div class="big rv">같이 만들 이야기가<br />있다면.</div>
      <a class="mail rv s1" href="mailto:shinjw4675@gmail.com">shinjw4675@gmail.com</a>
      <div class="csocials rv s2">
        <a href="https://github.com/JJongW" target="_blank" rel="noopener">GITHUB</a>
        <a href="[LinkedIn 링크]" target="_blank" rel="noopener">LINKEDIN</a>
        <a href="[velog 링크]" target="_blank" rel="noopener">VELOG</a>
      </div>
    </section>
```

with:

```html
    <section class="contact" id="contact">
      <div class="shead">
        <span class="shead-water" aria-hidden="true">연락</span>
        <div class="lbl rv">Get in touch</div>
        <h1 class="shead-title">CONTACT</h1>
      </div>
      <p class="contact-msg rv">같이 만들 이야기가 있다면 편하게 연락해 주세요.</p>
      <div class="contact-info rv s1">
        <div><span class="mlbl">[Mail]</span><a class="mail" href="mailto:shinjw4675@gmail.com">shinjw4675@gmail.com</a></div>
        <div class="contact-social">
          <span class="mlbl">[Social]</span>
          <a href="https://github.com/JJongW" target="_blank" rel="noopener">GitHub</a>
          <a href="[LinkedIn 링크]" target="_blank" rel="noopener">LinkedIn</a>
          <a href="[velog 링크]" target="_blank" rel="noopener">Velog</a>
        </div>
      </div>
    </section>
```

- [ ] **Step 2: Replace the contact CSS**

Replace:

```css
  .contact{text-align:center;padding:clamp(90px,15vh,160px) clamp(24px,6vw,80px) 40px}
  .contact .big{font-size:clamp(34px,6.5vw,84px);font-weight:840;letter-spacing:-.045em;line-height:1.02}
  .mail{display:inline-block;margin-top:40px;font-size:clamp(18px,2.4vw,26px);font-weight:600;position:relative;padding-bottom:6px}
  .mail::after{content:"";position:absolute;left:0;bottom:0;height:2px;width:100%;background:var(--bloom);transform:scaleX(1);transform-origin:left;transition:transform .5s var(--ease)}
  .mail:hover::after{transform:scaleX(0);transform-origin:right}
  .csocials{margin-top:52px;display:flex;justify-content:center;gap:28px;flex-wrap:wrap}
  .csocials a{font-size:12.5px;letter-spacing:.08em;color:var(--dim);position:relative;padding-bottom:4px}
  .csocials a::after{content:"";position:absolute;left:0;bottom:0;height:1px;width:100%;background:var(--dim);transform:scaleX(0);transform-origin:right;transition:transform .5s var(--ease)}
  .csocials a:hover::after{transform:scaleX(1);transform-origin:left}
```

with:

```css
  .contact{padding:clamp(70px,12vh,120px) clamp(24px,6vw,80px) 40px}
  .contact-msg{font-size:clamp(18px,2.4vw,26px);font-weight:640;letter-spacing:-.03em;max-width:36ch}
  .contact-info{margin-top:44px;display:flex;flex-direction:column;gap:18px;font-size:14px}
  .contact-info .mail{font-weight:600;position:relative;padding-bottom:4px}
  .contact-info .mail::after{content:"";position:absolute;left:0;bottom:0;height:2px;width:100%;background:var(--bloom);transform:scaleX(1);transform-origin:left;transition:transform .5s var(--ease)}
  .contact-info .mail:hover::after{transform:scaleX(0);transform-origin:right}
  .contact-social{display:flex;flex-wrap:wrap;gap:20px;align-items:baseline}
  .contact-social a{font-size:13px;font-weight:600;color:var(--dim);position:relative;padding-bottom:3px}
  .contact-social a::after{content:"";position:absolute;left:0;bottom:0;height:1px;width:100%;background:var(--dim);transform:scaleX(0);transform-origin:right;transition:transform .5s var(--ease)}
  .contact-social a:hover::after{transform:scaleX(1);transform-origin:left}
```

- [ ] **Step 3: Verify**

Run: `grep -n "mailto:shinjw4675@gmail.com" index.html` — confirm the real mail link survived.
Run: `grep -n "GitHub</a>\|LinkedIn</a>\|Velog</a>" index.html` — confirm all 3 social links present with their hrefs unchanged (GitHub real URL, LinkedIn/Velog bracket placeholders).
Run: `grep -c "class=\"big\"\|class=\"csocials\"" index.html` — expected `0` (old class names fully replaced).

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: rebuild contact section as kaisei-style left-aligned title+watermark+bracket-info layout"
```

---

### Task 8: Final dead-code sweep, `scroll-math.mjs` unused-export check, accessibility pass, manual QA

**Files:**
- Modify: `index.html`
- Possibly modify: `assets/scroll-math.mjs`, `assets/scroll-math.test.mjs` (only if Step 1 finds `progress` genuinely unused)

**Interfaces:** none — this is a cleanup/verification pass over everything the previous 7 tasks touched.

- [ ] **Step 1: Check whether `progress` is still used anywhere**

Run: `grep -n "progress(" index.html`

If there are zero call sites (expected, since Task 4 removed `updateNavState`'s only use of it), remove `progress` from the import line in `index.html`'s `<script type="module">` (it currently reads `import { activeWordCount, wipeScale } from "./assets/scroll-math.mjs";` after Task 4/5 — if `progress` was never re-added, this step is a no-op; if you find it still imported-but-unused, delete it from the import list), **and** remove the `progress` function from `assets/scroll-math.mjs` plus its test assertions from `assets/scroll-math.test.mjs`, then re-run `node assets/scroll-math.test.mjs` to confirm it still passes. If `clamp` also has no remaining external caller (check: `progress` and `wipeScale` both call `clamp` internally, so `clamp` should stay even if unexported-usage looks low from outside — do not remove `clamp`, it's an internal dependency of `wipeScale`, which is still used by the wipe transition).

- [ ] **Step 2: Confirm zero `<img>` tags remain**

Run: `grep -c "<img" index.html` — expected `0`.

- [ ] **Step 3: Confirm zero botanical asset references remain**

Run: `grep -n "assets/.*\.png" index.html` — expected no matches.

- [ ] **Step 4: Reduced-motion / anti-pattern checklist**

```bash
grep -n "reduced-motion" index.html          # expect: several matches (grain, cursor, hero-vine-removed-so-check-none-stale, .rv, .stmt .w, work-section-removed-so-check-none-stale, #wipe)
grep -n "outline:\s*none\|outline: none" index.html   # expect: no matches
grep -n "transition:\s*all\|transition: all" index.html  # expect: no matches
```

Fix any violations found. Specifically confirm the reduced-motion block that used to reference `#work-pin`/`#work-sticky`/`#work-track` (deleted in Task 4) has no orphaned remnant — Task 4's Step 2 CSS replacement should have already removed it entirely, this is a verification, not new work.

- [ ] **Step 5: Confirm content integrity end-to-end**

Run: `grep -n "roam.ai.kr\|Startup DNA\|npm i -g odiga\|iCloud\|shinjw4675@gmail.com" index.html` — every one of these distinctive real-content strings must still be present (spot-checks across Roam/Articket/오디가/Nower/contact).
Run: `grep -c "class=\"je rv\"" index.html` — expected `7` (journey entries).

- [ ] **Step 6: Full manual QA pass**

Run `open index.html` and walk the whole page top to bottom:
- Hero: wordmark, role tag, vertical socials, meta bar with live clock, no leftover image, no sentence-length copy.
- Nav pill: only 2 visible states now (hero → content) as you scroll — no dots ever appear.
- 01 관점: "관점" watermark behind, "ABOUT" crisp title, dashed divider, word-highlight still sweeps the headline, 3 principle cards unchanged.
- 02 작업: "작업" watermark, "WORK" title, "04 [Projects]" number, all 4 projects as a plain vertical list with `[Year]/[Stack]/[Role or Award]` bracket meta, dashed dividers between every item including the first, circle launch buttons work, no images, no sticky-scroll pinning at all (confirm the page scrolls through this section at normal speed, not 400vh of pinned scroll).
- Wipe: "작업" watermark word scales up and fades as you cross from work into journey.
- 03 여정: "여정" watermark, "JOURNEY" title, dashed divider, timeline content unchanged.
- Contact: "연락" watermark, "CONTACT" title (much bigger than before), left-aligned info panel with `[Mail]`/`[Social]` bracket labels, curtain-reveal mechanism still works scrolling to the bottom.
- Toggle `prefers-reduced-motion: reduce` in DevTools and re-walk: grain gone, cursor ring gone, word-highlight all-lit immediately, wipe hidden entirely, Lenis inertia off.
- Resize to 375px width and confirm nothing overflows horizontally.

- [ ] **Step 7: Commit**

```bash
git add index.html assets/scroll-math.mjs assets/scroll-math.test.mjs
git commit -m "chore: final dead-code sweep and accessibility pass for pure-type redesign"
```
