import assert from "node:assert/strict";
import { clamp, activeWordCount, wipeScale } from "./scroll-math.mjs";

// clamp
assert.equal(clamp(5, 0, 10), 5);
assert.equal(clamp(-5, 0, 10), 0);
assert.equal(clamp(15, 0, 10), 10);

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
