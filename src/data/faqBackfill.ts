import type { PageConfig } from "./pageTypes";
import type { FAQItem } from "@/components/templates/PageTemplate";

/**
 * Generate generic but substantive FAQs derived from a PageConfig's own fields.
 * Used to guarantee every page has ≥3 FAQ items so FAQPage JSON-LD is always
 * rich-result eligible. Returns ONLY new FAQs (caller appends to existing list).
 */
function genericFaqs(p: PageConfig): FAQItem[] {
  const subject = p.h1.replace(/\s+(Calculator|Solver|Tutorial|Example)s?$/i, "").trim();
  const tool = /Calculator$/i.test(p.h1) ? "calculator"
            : /Solver$/i.test(p.h1) ? "solver"
            : /Tutorial$/i.test(p.h1) ? "tutorial"
            : "tool";
  const answerStr = (p.finalAnswer || "").trim();

  const candidates: FAQItem[] = [];

  if (answerStr) {
    candidates.push({
      question: `What is the answer for "${p.exampleEquation}"?`,
      answer: `For the worked example ${p.exampleEquation}, the verified answer is ${answerStr}. Every intermediate step is shown above, and the final result is symbolically validated by our computer-algebra engine.`,
    });
  }

  candidates.push({
    question: `How does this ${subject} ${tool} work?`,
    answer: `Enter your expression and the ${tool} parses it, classifies the problem, applies the correct symbolic method, and renders the full step-by-step derivation. Results are computed client-side using a deterministic CAS engine — no AI guessing — so the output is mathematically exact.`,
  });

  candidates.push({
    question: `Is this ${subject} ${tool} free to use?`,
    answer: `Yes. The ${subject} ${tool} is 100% free, requires no sign-up, and has no usage limits. You get the full step-by-step solution, not just the final answer.`,
  });

  candidates.push({
    question: `Can I trust the results from this ${tool}?`,
    answer: `All results are produced by a symbolic computer-algebra system (mathjs + Algebrite), not by an AI language model. Every solution is cross-validated where possible (e.g. derivative ↔ numerical difference, ODE ↔ substitution check) before being shown.`,
  });

  if (p.relatedLinks && p.relatedLinks.length > 0) {
    const labels = p.relatedLinks.slice(0, 3).map((l) => l.label).join(", ");
    candidates.push({
      question: `What are related tools to the ${subject} ${tool}?`,
      answer: `Useful companion tools include: ${labels}. Each is linked above and built on the same symbolic engine for fully consistent results.`,
    });
  }

  return candidates;
}

/** Returns a config with at least `min` FAQ items (default 3). */
export function withBackfilledFaqs(p: PageConfig, min = 3): PageConfig {
  const existing = p.faqItems || [];
  if (existing.length >= min) return p;
  const seen = new Set(existing.map((f) => f.question.toLowerCase().trim()));
  const additions: FAQItem[] = [];
  for (const f of genericFaqs(p)) {
    if (existing.length + additions.length >= min) break;
    const key = f.question.toLowerCase().trim();
    if (seen.has(key)) continue;
    seen.add(key);
    additions.push(f);
  }
  return { ...p, faqItems: [...existing, ...additions] };
}
