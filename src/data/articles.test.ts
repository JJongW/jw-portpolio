import { describe, it, expect } from "vitest";
import { getArticleById, articles } from "./articles";

describe("getArticleById", () => {
  it("returns the matching article for a known id", () => {
    const result = getArticleById("1");
    expect(result?.title).toBe("Roam에서 동선을 중심에서 내린 이유");
  });

  it("returns undefined for an unknown id", () => {
    expect(getArticleById("does-not-exist")).toBeUndefined();
  });

  it("returns undefined for a 'soon' placeholder id", () => {
    expect(getArticleById("4")).toBeUndefined();
  });

  it("has exactly three real (non-soon) articles", () => {
    expect(articles.filter((a) => !a.soon)).toHaveLength(3);
  });
});
