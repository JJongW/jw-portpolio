export function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

export function progress(scrollY, sectionTop, sectionHeight, viewportHeight) {
  const total = sectionHeight - viewportHeight;
  if (total <= 0) return 1;
  return clamp((scrollY - sectionTop) / total, 0, 1);
}

export function activeWordCount(p, wordCount, lead = 1.15) {
  return Math.min(wordCount, Math.floor(p * wordCount * lead));
}

export function wipeScale(p, start, end, maxScale) {
  const local = clamp((p - start) / (end - start), 0, 1);
  return 1 + (maxScale - 1) * local;
}
