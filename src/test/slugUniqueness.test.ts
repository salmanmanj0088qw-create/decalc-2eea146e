import { describe, it, expect } from "vitest";
import { allPages } from "@/data/pageConfigs";

describe("Slug uniqueness", () => {
  it("should have no duplicate slugs across all config files", () => {
    const seen = new Map<string, number>();
    const duplicates: string[] = [];

    for (const page of allPages) {
      const count = (seen.get(page.slug) ?? 0) + 1;
      seen.set(page.slug, count);
      if (count === 2) duplicates.push(page.slug);
    }

    expect(duplicates, `Duplicate slugs found:\n${duplicates.join("\n")}`).toEqual([]);
  });
});
