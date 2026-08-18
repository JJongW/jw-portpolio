# index.html Kaisei 오버홀 (v4) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Push the live `index.html` (v3, pure-typographic post-cleanup state) toward `DESIGN_VARIANCE:8 / MOTION_INTENSITY:7 / VISUAL_DENSITY:3` per the `design-taste-frontend` skill's Portfolio(Designer/studio) preset, using only typography/layout/whitespace/real-number moments (no images, per standing project decision) — narrow the palette to Kaisei's strict 2-color system, break the hero and section-header symmetry, and retarget the existing wipe transition from a decorative Korean word to the section's own real project count.

**Architecture:** Same single-file `index.html`, no build step. All 6 tasks are small, independent CSS/markup edits to an already-working, already-reviewed file — no JS logic changes except one content-only edit (wipe span text). No new mechanisms are introduced; existing ones (`.shead-row`/`.shead-num` numeral pattern, `.rv` reveal system, `wipeScale()`) are reused, not rebuilt.

**Tech Stack:** Vanilla HTML/CSS/JS, unchanged from the live site. No new dependencies, no new fonts.

## Global Constraints

- No build step. Single `index.html`, CDN-loaded fonts only.
- Palette after this plan: exactly `--paper:#F6F4EF; --ink:#171613; --dim:#6c6a63; --faint:#a6a39b; --bloom:#D9531F`. **`--leaf` is removed entirely** — no task may reintroduce it or leave a `var(--leaf)` reference anywhere in the file.
- Typography: Geist (`var(--display)`) for crisp Latin titles/wordmark, Pretendard (`var(--disp)`) for Korean, IBM Plex Mono (`var(--mono)`) for captions. **No serif is reintroduced anywhere in this plan.**
- **Zero `<img>` tags** — this plan adds no images. If any task's diff introduces an `<img>`, that task has gone out of scope.
- No card boxes/shadows/border-radius except circular buttons (`.launch .c`, `.nextbtn` — note: `.nextbtn` was already removed in the prior cleanup pass, don't resurrect it) and the nav pill.
- Dashed-divider (`1px dashed var(--line)`) and bracket-label (`[Label]`) conventions are unchanged — reuse them, don't invent new divider/label styles.
- **Real-number-only rule:** any numeral moment added by this plan must reflect an actually-counted piece of content on the page (e.g. the literal number of `.p` principle cards, the literal number of `.je` journey entries). Before hardcoding a number, grep-count the real elements and use that count. Fabricated/aesthetic numbers are not allowed (this is a `design-taste-frontend` hard rule, Section 9.F).
- Content (project copy, journey entries, contact info, hero wordmark "SHIN JONGWON") is unchanged — every task that touches markup near real content must carry it over verbatim.
- Mobile collapse must stay explicit: any new asymmetry (hero layout, project offsets) must have a `< 768px` (or the project's existing `640px` breakpoint, match whichever the touched section already uses) reset back to single-column/no-offset.
- New static layout changes (hero asymmetry, project offsets, spacing) are not animations and need no `prefers-reduced-motion` guard. The one task that touches an already-animated element (Task 6, the wipe transition) must not remove or weaken its existing reduced-motion guard.

---

## File Structure

Single file touched throughout: `index.html`. No other files change in this plan (unlike the prior two plans, `assets/scroll-math.mjs` is untouched — no new pure functions needed, `wipeScale()` already supports this).

---

### Task 1: Remove `--leaf` token, retarget its one consumer to `--bloom`

**Files:**
- Modify: `index.html` (`:root` token block, `#wipe span` color)

**Interfaces:**
- Produces: a palette with exactly one accent (`--bloom`). Every later task must reference `--bloom` for accent color, never `--leaf` (the token won't exist).

- [ ] **Step 1: Remove the `--leaf` declaration**

In the `:root{...}` block, find:

```css
    --bloom:#D9531F; --leaf:#5B7A4A;
```

Replace with:

```css
    --bloom:#D9531F;
```

- [ ] **Step 2: Retarget `#wipe span`'s color**

Find:

```css
  #wipe span{font-family:var(--disp);font-weight:900;font-size:clamp(48px,10vw,140px);
    color:var(--leaf);line-height:1;transform:scale(1);transform-origin:center;will-change:transform}
```

Replace `color:var(--leaf)` with `color:var(--bloom)`:

```css
  #wipe span{font-family:var(--disp);font-weight:900;font-size:clamp(48px,10vw,140px);
    color:var(--bloom);line-height:1;transform:scale(1);transform-origin:center;will-change:transform}
```

- [ ] **Step 3: Verify**

Run: `grep -n "leaf" index.html` — expected: no matches.
Run: `grep -c "var(--bloom)" index.html` — expected: count increases by 1 versus before this task (confirms the wipe span picked up the accent).

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "refactor: remove --leaf token, lock palette to single --bloom accent"
```

---

### Task 2: Hero — break center alignment, build asymmetric negative space

**Files:**
- Modify: `index.html` (`#hero`, `.hero-mid` CSS)

**Interfaces:**
- Consumes: nothing new.
- Produces: nothing consumed by later tasks — hero is self-contained.

- [ ] **Step 1: Replace the hero centering**

Find:

```css
  #hero{min-height:100svh;padding:100px clamp(24px,6vw,80px) 40px;position:relative;
    display:flex;flex-direction:column;justify-content:center;overflow:hidden}
```

Replace with:

```css
  #hero{min-height:100svh;padding:100px clamp(24px,6vw,80px) 40px;position:relative;
    display:flex;flex-direction:column;justify-content:center;overflow:hidden}
  .hero-mid{padding-right:clamp(10vw,20vw,30vw)}
```

(This adds a new rule right after `#hero` rather than editing `#hero` itself — the existing `.hero-mid{margin:auto 0}` rule stays where it is, further down; CSS allows this second `.hero-mid` rule to coexist and add the padding without conflicting, since `margin` and `padding-right` are different properties. Do not delete the original `.hero-mid{margin:auto 0}` rule.)

- [ ] **Step 2: Confirm the mobile fallback**

The `padding-right:clamp(10vw,20vw,30vw)` already scales down proportionally on narrow viewports since it's viewport-relative (`vw`), and the hero's own horizontal padding (`clamp(24px,6vw,80px)`) already has a small-screen floor. No separate mobile override is needed — verify by reasoning, not by adding new CSS: at 375px width, `20vw` ≈ 75px, which still leaves the wordmark comfortably readable and doesn't push it off-screen (the wordmark itself wraps via `<br />` between "SHIN" and "JONGWON", so it doesn't need much horizontal room). If you judge this insufficient, add `@media(max-width:640px){.hero-mid{padding-right:0}}` — but only add it if you have a concrete reason to believe the unmodified version breaks, not by default.

- [ ] **Step 3: Verify**

Run: `grep -n "hero-mid" index.html` — confirm both rules exist (`margin:auto 0` and the new `padding-right`).
Run: `grep -c "<h1 class=\"wordmark\">" index.html` — expected `1` (wordmark markup untouched).

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: break hero center alignment, build asymmetric negative space"
```

---

### Task 3: Extend the real-number moment to 01 관점 and 03 여정

**Files:**
- Modify: `index.html` (01 관점 and 03 여정 `.shead` blocks — markup only, no new CSS)

**Interfaces:**
- Consumes: the existing `.shead-row`/`.shead-num`/`.shead-num .num`/`.shead-num .numlbl` CSS classes (already defined, already used by the 02 작업 section — do not add new CSS rules for this task, reuse verbatim).

- [ ] **Step 1: Count the real content before hardcoding numbers**

Run: `grep -c 'class="p rv' index.html` — this counts the principle cards in 01 관점. Expected `3`. If the count is different, use the actual count you get, not the number `3` written in this plan.
Run: `grep -c 'class="je rv"' index.html` — this counts journey entries in 03 여정. Expected `7`. If different, use the actual count.

- [ ] **Step 2: Add the numeral to 01 관점**

Find:

```html
    <div class="shead">
      <h2 class="shead-title">ABOUT</h2>
    </div>
```

(this is inside `<section class="u"><div class="wrap">`, the first section after the hero) and replace with:

```html
    <div class="shead">
      <div class="shead-row">
        <h2 class="shead-title">ABOUT</h2>
        <div class="shead-num"><span class="num">3</span><span class="numlbl">[Principles]</span></div>
      </div>
    </div>
```

(Use the real count from Step 1 if it differs from `3`.)

- [ ] **Step 3: Add the numeral to 03 여정**

Find:

```html
    <div class="shead">
      <h2 class="shead-title">JOURNEY</h2>
    </div>
```

(inside `<section class="u" id="path">`) and replace with:

```html
    <div class="shead">
      <div class="shead-row">
        <h2 class="shead-title">JOURNEY</h2>
        <div class="shead-num"><span class="num">07</span><span class="numlbl">[Milestones]</span></div>
      </div>
    </div>
```

(Use the real count from Step 1 if it differs from `7`; match the zero-padded style of the existing `04` in 02 작업 — i.e. write single-digit counts as `0N`.)

- [ ] **Step 4: Do NOT add a numeral to Contact**

Leave the Contact section's `.shead` exactly as it is (title only, no `.shead-row`/`.shead-num`) — this is intentional per the design doc, not an oversight.

- [ ] **Step 5: Verify**

Run: `grep -c "shead-num" index.html` — expected `6` (3 sections × 2 elements each: the `.shead-num` wrapper div appears once per section in markup, but grep counts substring occurrences — just confirm the count is consistent with 3 total numeral moments now existing, i.e. `grep -c 'class="shead-num"' index.html` should be `3`).
Run: `grep -n "shead-title\">ABOUT\|shead-title\">WORK\|shead-title\">JOURNEY\|shead-title\">CONTACT" index.html` — confirm all 4 titles still present, Contact still has no adjacent `.shead-num`.

- [ ] **Step 6: Commit**

```bash
git add index.html
git commit -m "feat: extend real-number moment to 01 관점 (3 principles) and 03 여정 (7 milestones)"
```

---

### Task 4: Work list — break uniform alignment with per-item offset

**Files:**
- Modify: `index.html` (`.proj` CSS)

**Interfaces:**
- Consumes: nothing new.
- Produces: nothing consumed by later tasks.

- [ ] **Step 1: Add the offset rule**

Find:

```css
  .proj{padding:48px 0;border-top:1px dashed var(--line)}
```

Replace with:

```css
  .proj{padding:48px 0;border-top:1px dashed var(--line)}
  .proj:nth-child(even){margin-left:clamp(24px,6vw,64px)}
  @media(max-width:768px){.proj:nth-child(even){margin-left:0}}
```

- [ ] **Step 2: Verify**

Run: `grep -c "nth-child(even)" index.html` — expected `1`.
Run: `grep -c 'class="proj rv"' index.html` — expected `4` (unchanged, all 4 project blocks still present — this task only added CSS, no markup was touched).

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: offset alternate work-list items to break uniform alignment"
```

---

### Task 5: Expand whitespace (VISUAL_DENSITY 3)

**Files:**
- Modify: `index.html` (`.u`, `.shead` CSS)

**Interfaces:**
- Consumes: nothing new.
- Produces: nothing consumed by later tasks.

- [ ] **Step 1: Expand section vertical padding**

Find:

```css
  .u{padding:clamp(80px,14vh,160px) clamp(24px,6vw,80px)}
```

Replace with:

```css
  .u{padding:clamp(110px,20vh,220px) clamp(24px,6vw,80px)}
```

- [ ] **Step 2: Expand section-head bottom margin**

Find:

```css
  .shead{position:relative;padding-bottom:22px;margin-bottom:56px;border-bottom:1px dashed var(--line)}
```

Replace with:

```css
  .shead{position:relative;padding-bottom:22px;margin-bottom:72px;border-bottom:1px dashed var(--line)}
```

- [ ] **Step 3: Verify**

Run: `grep -n "clamp(110px,20vh,220px)" index.html` — confirm present.
Run: `grep -n "margin-bottom:72px" index.html` — confirm present.
Run: `grep -c "clamp(80px,14vh,160px)" index.html` — expected `0` (fully replaced, not left as a duplicate elsewhere).

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: expand section and section-head whitespace for density 3"
```

---

### Task 6: Retarget the wipe transition from a decorative word to the real project count

**Files:**
- Modify: `index.html` (`#wipe` markup only — no CSS or JS changes; Task 1 already retargeted the color)

**Interfaces:**
- Consumes: nothing new — the existing `updateWipe()` JS function already works generically on whatever text is inside `#wipe span` via `wipeEl.style.transform`; it does not need to know the span's content.

- [ ] **Step 1: Replace the wipe span's text content**

Find:

```html
  <div id="wipe" aria-hidden="true"><span>작업</span></div>
```

Replace with:

```html
  <div id="wipe" aria-hidden="true"><span>04</span></div>
```

(This reuses the real project count already established in the 02 작업 section's own `.shead-num .num` — "04". Do not invent a new number here; it must match the 02 작업 numeral exactly, since the wipe fires at the boundary of that exact section.)

- [ ] **Step 2: Verify**

Run: `grep -n '<div id="wipe"' index.html` — confirm the span now reads `04`.
Run: `grep -c "작업" index.html` — expected `0` (this was the last remaining occurrence of that decorative word in the file).
Run: `node -e "console.log('no scroll-math changes needed, JS untouched')"` — this task makes no JS edits; if you find yourself wanting to edit the `<script type="module">` block for this task, stop — that means something unexpected changed upstream, report it instead of proceeding.

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: retarget wipe transition to the real project count instead of decorative text"
```

---

### Final manual QA (not a task — controller/human step after all 6 commits)

No automated test suite covers this plan (it's pure CSS/markup, `assets/scroll-math.mjs` is untouched — `node assets/scroll-math.test.mjs` should still pass unchanged, confirming nothing there regressed). After all 6 tasks:

1. Run `python3 -m http.server 8000` from the project root and open `http://localhost:8000/`.
2. Hero: wordmark sits asymmetrically (not centered), with a deliberate empty zone before the vertical social links.
3. 01 관점: "3 [Principles]" numeral moment next to "ABOUT", matching the WORK section's existing pattern.
4. 02 작업: unchanged "04 [Projects]", but the 2nd and 4th project blocks (Articket, Nower) are now offset to the right relative to the 1st and 3rd.
5. 03 여정: "07 [Milestones]" numeral moment next to "JOURNEY".
6. Scrolling from 작업 into 여정: the wipe transition now scales up "04" instead of "작업".
7. Contact: still no numeral moment (unchanged).
8. Toggle `prefers-reduced-motion: reduce`: wipe still hides entirely, reveal system still shows everything immediately — this plan didn't touch any reduced-motion guard, so this should already pass; confirm it does.
9. Resize to 375px: hero, project offsets, and section numerals all collapse/reset cleanly, no horizontal overflow.
10. Confirm `grep -c "<img" index.html` is still `0` and `grep -n "leaf" index.html` has zero hits.
