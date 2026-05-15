// Sitemap generator: enumerates all static + dynamic routes from page configs
// Run with: bun scripts/generate-sitemap.ts
import { writeFileSync } from "fs";
import { resolve } from "path";

// Stub the React/Helmet imports inside config files (they only export data)
// pageConfigs.ts re-exports from pageTypes which only imports types.
// But config files may import from PageTemplate purely for types — TS-only, runtime-safe with bun.

const { getPagesByType } = await import("../src/data/pageConfigs");
const { isLowConfidence } = await import("../src/data/lowConfidenceSlugs");
const allTypes = ["calculator", "solver", "example", "tutorial", "method", "solve"] as const;
const allPagesRaw = allTypes.flatMap((t) => getPagesByType(t));
// Sprint 1 — confidence gating: skip pages flagged as unverified so we
// don't tell Google about answers we can't yet stand behind.
const skipped = allPagesRaw.filter((p) => isLowConfidence(p.type, p.slug));
const allPages = allPagesRaw.filter((p) => !isLowConfidence(p.type, p.slug));
if (skipped.length > 0) {
  console.log(`⚠ Excluding ${skipped.length} low-confidence pages from sitemap`);
}

const DOMAIN = "https://www.diffcalculator.com";
const today = new Date().toISOString().split("T")[0];

type Entry = { loc: string; priority: string; changefreq: string };

const staticRoutes: Entry[] = [
  { loc: "/", priority: "1.0", changefreq: "weekly" },
  { loc: "/calculators", priority: "0.9", changefreq: "weekly" },
  { loc: "/solvers", priority: "0.9", changefreq: "weekly" },
  { loc: "/examples", priority: "0.8", changefreq: "weekly" },
  { loc: "/tutorials", priority: "0.9", changefreq: "weekly" },
  { loc: "/solve", priority: "0.8", changefreq: "weekly" },
  { loc: "/applications", priority: "0.7", changefreq: "monthly" },
  { loc: "/learn", priority: "0.7", changefreq: "monthly" },
  { loc: "/answers", priority: "0.85", changefreq: "weekly" },
  { loc: "/about", priority: "0.5", changefreq: "monthly" },
  { loc: "/methodology", priority: "0.6", changefreq: "monthly" },
  { loc: "/author", priority: "0.6", changefreq: "monthly" },
  { loc: "/glossary", priority: "0.85", changefreq: "monthly" },
  { loc: "/embed", priority: "0.7", changefreq: "monthly" },
  { loc: "/contact", priority: "0.4", changefreq: "yearly" },
  { loc: "/privacy-policy", priority: "0.3", changefreq: "yearly" },
  { loc: "/terms", priority: "0.3", changefreq: "yearly" },
  { loc: "/disclaimer", priority: "0.3", changefreq: "yearly" },
  // Sprint 2–10 cluster calculator pages (standalone React routes)
  { loc: "/calculators/statistics-calculator", priority: "0.85", changefreq: "monthly" },
  { loc: "/calculators/combinatorics-calculator", priority: "0.85", changefreq: "monthly" },
  { loc: "/calculators/vector-calculus-calculator", priority: "0.85", changefreq: "monthly" },
  { loc: "/calculators/linear-algebra-calculator", priority: "0.85", changefreq: "monthly" },
  { loc: "/calculators/complex-analysis-calculator", priority: "0.85", changefreq: "monthly" },
  { loc: "/calculators/numerical-methods-calculator", priority: "0.85", changefreq: "monthly" },
  { loc: "/calculators/fourier-calculator", priority: "0.85", changefreq: "monthly" },
  { loc: "/calculators/probability-calculator", priority: "0.85", changefreq: "monthly" },
  { loc: "/calculators/geometry-calculator", priority: "0.85", changefreq: "monthly" },
];

const typeToPrefix: Record<string, string> = {
  calculator: "/calculators",
  solver: "/solvers",
  example: "/examples",
  tutorial: "/tutorials",
  method: "/methods",
  solve: "/solve",
};

const typePriority: Record<string, string> = {
  calculator: "0.85",
  solver: "0.85",
  tutorial: "0.8",
  method: "0.75",
  example: "0.75",
  solve: "0.7",
};

const dynamicRoutes: Entry[] = allPages.map((p) => ({
  loc: `${typeToPrefix[p.type]}/${p.slug}`,
  priority: typePriority[p.type] ?? "0.6",
  changefreq: "monthly",
}));

// Deduplicate
const seen = new Set<string>();
const all: Entry[] = [...staticRoutes, ...dynamicRoutes].filter((e) => {
  if (seen.has(e.loc)) return false;
  seen.add(e.loc);
  return true;
});

// Group entries into per-type sitemaps so Google can crawl them in parallel
// and report per-type indexation in Search Console. Static + non-cluster URLs
// land in sitemap-core.xml.
const groups: Record<string, Entry[]> = {
  core: [],
  calculators: [],
  solvers: [],
  examples: [],
  tutorials: [],
  solve: [],
};
for (const e of all) {
  if (e.loc.startsWith("/calculators/")) groups.calculators.push(e);
  else if (e.loc.startsWith("/solvers/")) groups.solvers.push(e);
  else if (e.loc.startsWith("/examples/")) groups.examples.push(e);
  else if (e.loc.startsWith("/tutorials/") || e.loc.startsWith("/methods/")) groups.tutorials.push(e);
  else if (e.loc.startsWith("/solve/")) groups.solve.push(e);
  else groups.core.push(e);
}

const renderUrlset = (entries: Entry[]) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  entries
    .map(
      (e) =>
        `  <url><loc>${DOMAIN}${e.loc}</loc><lastmod>${today}</lastmod><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`
    )
    .join("\n") +
  `\n</urlset>\n`;

// Write per-type sitemaps
const writtenChildren: string[] = [];
for (const [name, entries] of Object.entries(groups)) {
  if (entries.length === 0) continue;
  const file = `sitemap-${name}.xml`;
  writeFileSync(resolve(`public/${file}`), renderUrlset(entries), "utf8");
  writtenChildren.push(file);
  console.log(`  ↳ ${file}: ${entries.length} URLs`);
}

// Write sitemap index
const indexXml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  writtenChildren
    .map((f) => `  <sitemap><loc>${DOMAIN}/${f}</loc><lastmod>${today}</lastmod></sitemap>`)
    .join("\n") +
  `\n</sitemapindex>\n`;
writeFileSync(resolve("public/sitemap-index.xml"), indexXml, "utf8");

// Keep flat /sitemap.xml as a single backward-compatible sitemap for crawlers
// that have already discovered it via robots.txt.
const xml = renderUrlset(all);
const out = resolve("public/sitemap.xml");
writeFileSync(out, xml, "utf8");
console.log(`✓ Sitemap written: ${all.length} URLs → ${out}`);
console.log(`✓ Sitemap index written: ${writtenChildren.length} child sitemaps → public/sitemap-index.xml`);

// IndexNow ping — submits up to 10,000 URLs to Bing + Yandex in one call.
// Google deprecated sitemap pings in 2023, so we focus on IndexNow-supporting
// engines. Only fires when SITEMAP_PING=1 (don't spam search engines on every
// dev rebuild). The key file is served from public/{KEY}.txt.
const KEY = "86df2f31e3864b76b78daf065212f0c0";
if (process.env.SITEMAP_PING === "1") {
  const urlList = all.map((e) => `${DOMAIN}${e.loc}`);
  const body = {
    host: "www.diffcalculator.com",
    key: KEY,
    keyLocation: `${DOMAIN}/${KEY}.txt`,
    urlList,
  };
  try {
    const res = await fetch("https://api.indexnow.org/IndexNow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(body),
    });
    console.log(`✓ IndexNow ping: ${res.status} (${urlList.length} URLs)`);
  } catch (err) {
    console.log(`⚠ IndexNow ping failed: ${(err as Error).message}`);
  }
}
