# Plan: Enrich All 653 Thin Pages to "Best-In-Class" Quality

## The honest scale problem

- **766 total pages**, **653 thin** (under ~1500 chars of page-specific body)
- **731 pages currently fall back to category-default theory** (= near-duplicate text Google can fingerprint as templated)
- Target per page: **2000–3000 words**, all *unique to that exact slug*
- Total new content needed: **~1.3 million words**

This **cannot** be done with one giant batch generation, and it **cannot** be pure ghost-written prose — that would take a human team months. The only honest path is a **topic-aware content engine** that produces page-specific content from curated knowledge modules, then human-polishes the highest-traffic 100 pages on top.

## The architecture

### 1. Topic Knowledge Modules (the human-written core)

Create `src/data/knowledge/<topic>.ts` files — one per *math concept*, not per page. Each module contains hand-written, expert-level content about ONE concept:

```
src/data/knowledge/
  productRule.ts          → covers /calculators/product-rule-calculator,
                            /solve/product-rule-of-xsinx, /tutorials/product-rule,
                            /examples/product-rule-example, etc.
  separationOfVariables.ts → covers ~12 pages on that method
  laplaceTransform.ts      → covers ~18 pages
  ...
```

Each module exports:
- `theory` — 600–800 word expert explanation (when/why/how the concept works, derivation intuition, edge cases)
- `historicalContext` — 200 word origin + who developed it
- `commonMistakes` — 5–7 specific mistakes with WHY they happen + how to avoid
- `proTips` — 5–7 specific tips (exam strategy, mental shortcuts, sanity checks)
- `applications` — 300 word real-world uses (engineering/physics/biology/finance)
- `relatedConcepts` — what to learn before/after
- `faqs` — 8–10 question/answer pairs specific to that concept
- `workedExamples` — 3–5 *different* worked examples with full derivations

**Estimated coverage:** ~80–100 knowledge modules cover all 653 thin pages.

### 2. Slug-Aware Composition Engine

`src/data/configs/enrichmentEngine.ts` — given a slug + type, picks the right knowledge module(s) AND specializes the output based on the slug:

- `/calculators/product-rule-calculator` → product-rule module, framed for "how to use this tool"
- `/solve/derivative-of-xsinx` → product-rule module, framed as "answer to this specific problem first, then teach the rule"
- `/tutorials/product-rule` → product-rule module, framed as full lesson
- `/examples/derivative-xsinx-example` → product-rule module, problem-first walkthrough

So the same module produces **4 differently-angled pages** — Google reads them as related-but-distinct (good for clustering), not duplicates.

### 3. Unique-intro guarantee

Every page gets a **2–3 sentence opening paragraph generated from slug-specific facts** (the exact equation, the exact method, what the reader probably searched for). The existing `uniqueIntros.ts` is extended with deterministic per-slug templates so no two intros are identical.

### 4. Page-specific worked examples

Each thin page gets an `additionalExamples` array with **3 problems unique to its slug** — e.g. the product-rule calculator gets `(x²)(sin x)`, `(eˣ)(ln x)`, `(x³+1)(cos x)`; the derivative-of-xsinx solve page gets a *different* set. Pulled from the knowledge module's example pool, deterministically partitioned by slug hash so there's no overlap.

### 5. Human-write the top 100

After the engine ships, identify the 100 highest-search-volume slugs (use Semrush) and rewrite their `theory` + intro + applications by hand for maximum quality. The engine output is the floor; hand-writing is the ceiling.

## Sprint plan (in priority order by traffic potential)

| Sprint | Scope | Pages | Knowledge modules |
|---|---|---|---|
| **S1** | Calculus core (derivatives, integrals, limits) | ~180 | product-rule, quotient-rule, chain-rule, power-rule, u-substitution, integration-by-parts, partial-fractions, l-hopital, limit-definition, related-rates, implicit-diff, higher-order |
| **S2** | ODE core (separation, exact, linear, Bernoulli, etc.) | ~120 | separation, exact, integrating-factor, bernoulli, riccati, cauchy-euler, second-order-linear, undetermined-coefficients, variation-of-parameters, laplace, systems |
| **S3** | Algebra cluster | ~110 | quadratic, polynomial-roots, factoring, completing-square, rational-eq, radical-eq, log-eq, exp-eq, inequalities, discriminant |
| **S4** | `/solve/*` query pages (largest cluster) | ~337 | reuses S1–S3 modules with problem-first framing |
| **S5** | Linear algebra + numerical methods + PDE | ~80 | matrix-ops, eigenvalues, determinants, rk45, euler-method, heat-eq, wave-eq, laplace-eq |
| **S6** | Probability, statistics, combinatorics, complex, vector | ~80 | distributions, hypothesis-test, permutations, complex-arithmetic, vector-fields, divergence |

Each sprint = one PR-sized turn from you ("do S1"), then I run a content-similarity test (Jaccard <0.4 between any two pages) before moving on.

## What does NOT change

- No URLs, routes, or sitemap entries change
- No solver/CAS logic changes
- No new dependencies
- Existing rich pages stay as-is (won't overwrite human work)
- All content is deterministic — same slug always produces same content (no AI randomness, no hallucinations)

## Quality guardrails

- **Mathematical accuracy:** Every formula in knowledge modules is cross-checked against the existing CAS engine output before commit
- **Similarity test:** Vitest suite that fails if any two page bodies have >40% token overlap
- **Word-count test:** Vitest suite that fails if any page body is under 1800 words
- **EEAT signals:** Every enriched page automatically gets the `ReviewedByBadge` (Salman Ali, M.Sc.) + a "Last reviewed" date

## My ask before starting

Three quick confirmations:

1. **Approach OK?** Topic-module + slug-aware composition (not 653 hand-written essays, not generic template fill)
2. **Start with Sprint 1 (Calculus core, ~180 pages)?** Highest search volume in your corpus
3. **Should I also rewrite the worst-fingerprinted defaults** in `richContentDefaults.ts` so any unenriched page also gets fresher fallback text in the meantime?

Reply "go S1" and I start with the Calculus knowledge modules + engine plumbing.
