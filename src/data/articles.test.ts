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
