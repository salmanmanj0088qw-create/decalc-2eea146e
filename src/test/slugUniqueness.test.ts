import { describe, it, expect } from "vitest";
import { getPagesByType } from "@/data/pageConfigs";
import { PageType } from "@/data/pageTypes";

const getAllPages = () => {
  const types: PageType[] = ["calculator", "solver", "example", "tutorial", "method", "solve"];
  return types.flatMap(t => getPagesByType(t));
};

describe("Slug uniqueness", () => {
  it("should have no duplicate slugs across all config files", () => {
    const pages = getAllPages();
    const seen = new Map<string, number>();
    const duplicates: string[] = [];

    for (const page of pages) {
      const count = (seen.get(page.slug) ?? 0) + 1;
      seen.set(page.slug, count);
      if (count === 2) duplicates.push(page.slug);
    }

    expect(duplicates, `Duplicate slugs found:\n${duplicates.join("\n")}`).toEqual([]);
  });
});
