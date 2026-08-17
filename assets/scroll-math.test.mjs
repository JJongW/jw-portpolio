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
