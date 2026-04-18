/**
 * uniqueFAQGenerator.ts
 *
 * Generates 4 unique, slug-specific FAQ items per page so that no two
 * pages share their FAQ block verbatim — eliminating duplicate-content
 * exposure for Google. Each FAQ explicitly mentions the page's topic
 * name (helps long-tail "people also ask" matching).
 */

export interface GeneratedFAQ {
  question: string;
  answer: string;
}

interface TopicShape {
  /** Human-readable topic noun phrase (e.g. "Bernoulli equation") */
  noun: string;
  /** Verb that fits the topic (e.g. "solve", "compute", "find") */
  verb: string;
  /** Domain bucket */
  domain:
    | "ode"
    | "derivative"
    | "integral"
    | "laplace"
    | "series"
    | "pde"
    | "systems"
    | "numerical"
    | "algebra"
    | "general";
}

const STOPWORDS = new Set([
  "calculator", "solver", "tutorial", "example", "method", "online", "free",
  "step", "by", "the", "of", "for", "with", "and", "to", "a", "an",
]);

function titleCase(s: string): string {
  return s.split(" ").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

function inferDomain(slug: string): TopicShape["domain"] {
  const s = slug.toLowerCase();
  if (/laplace|inverse-laplace|transfer/.test(s)) return "laplace";
  if (/power-series|frobenius|taylor|fourier|bessel|legendre|series-solution/.test(s)) return "series";
  if (/heat-equation|wave-equation|partial-diff|pde|laplace-equation/.test(s)) return "pde";
  if (/system|phase-portrait|phase-plane|eigenvalue|coupled/.test(s)) return "systems";
  if (/euler-method|runge-kutta|numerical|improved-euler/.test(s)) return "numerical";
  if (/\bode\b|differential-equation|bernoulli|exact|separable|second-order|first-order|riccati|cauchy-euler|reduction-of-order|nonhomogeneous|integrating-factor|initial-value/.test(s)) return "ode";
  if (/integral|anti-derivative|antiderivative|integration|u-substitution/.test(s)) return "integral";
  if (/derivative|differentiation|chain-rule|product-rule|quotient-rule|partial-derivative|implicit|inflection/.test(s)) return "derivative";
  if (/quadratic|polynomial|discriminant|factoring|domain-range/.test(s)) return "algebra";
  return "general";
}

function deriveTopic(slug: string, h1?: string): TopicShape {
  const cleaned = slug
    .toLowerCase()
    .replace(/_/g, "-")
    .split("-")
    .filter((w) => !STOPWORDS.has(w))
    .join(" ");
  const noun = h1 ? h1.replace(/\s*(Calculator|Solver|Tutorial|Example|Page|Method)\s*$/i, "").trim() : titleCase(cleaned);
  const domain = inferDomain(slug);
  const verb =
    domain === "derivative" ? "differentiate" :
    domain === "integral" ? "integrate" :
    domain === "algebra" ? "solve" :
    domain === "laplace" ? "transform" :
    domain === "numerical" ? "approximate" :
    "solve";
  return { noun: noun || titleCase(cleaned), verb, domain };
}

const DOMAIN_BLURB: Record<TopicShape["domain"], string> = {
  ode: "Ordinary differential equations describe how a quantity changes with respect to a single independent variable. Mastering them is essential for physics, engineering, and applied math.",
  derivative: "Derivatives measure instantaneous rates of change. They are the foundation of calculus and appear everywhere from physics to economics.",
  integral: "Integration computes accumulated quantities and areas under curves. Together with differentiation it forms the backbone of calculus.",
  laplace: "The Laplace transform converts differential equations into algebraic ones, making linear initial-value problems much easier to solve.",
  series: "Series methods express solutions as infinite sums of polynomials, useful when no closed-form solution exists.",
  pde: "Partial differential equations involve derivatives with respect to several variables and govern heat flow, waves, and quantum mechanics.",
  systems: "Systems of differential equations describe multiple interacting quantities and are solved using matrix and eigenvalue techniques.",
  numerical: "Numerical methods produce approximate solutions when exact symbolic methods fail, using iterative algorithms like Runge–Kutta.",
  algebra: "Algebraic methods underpin every higher-level math technique. Solid algebra is the prerequisite to all of calculus and beyond.",
  general: "This topic forms an important part of the mathematical curriculum and is widely used across science and engineering.",
};

/**
 * Generate 4 unique FAQs for the given page. The first two are tightly
 * topic-specific (use the noun verbatim); the last two add context.
 */
export function generateUniqueFAQs(slug: string, h1?: string): GeneratedFAQ[] {
  const t = deriveTopic(slug, h1);
  const noun = t.noun;
  const lowerNoun = noun.charAt(0).toLowerCase() + noun.slice(1);
  const blurb = DOMAIN_BLURB[t.domain];

  const faqs: GeneratedFAQ[] = [
    {
      question: `What does this ${lowerNoun} tool do?`,
      answer: `This page provides a step-by-step solution path for the ${lowerNoun} problem class. Enter your expression in the input box above and the engine will ${t.verb} it symbolically (using a computer algebra system) and show every intermediate step, the classification of the equation, and a verified final answer. ${blurb}`,
    },
    {
      question: `How do I use the ${lowerNoun} calculator?`,
      answer: `Type your equation using standard notation — for example, derivatives as y' or dy/dx, exponents as ^, and functions like sin(x), cos(x), e^x. Press the Calculate button (or wait a moment for auto-solve). The output includes the classified equation type, the recommended solution method, the worked steps, and a verification badge confirming the answer matches the worked example shown below.`,
    },
    {
      question: `What input formats are supported for ${lowerNoun} problems?`,
      answer: `The input parser accepts plain math notation, LaTeX commands (\\frac, \\sqrt, \\int, etc.), and common shorthand. You can paste expressions directly from a textbook or LaTeX document. Greek letters (alpha, beta, pi) are auto-converted, and implicit multiplication like 2x or xy is recognised automatically. If something doesn't parse, the "Interpreted as" box will show how the system normalised your input.`,
    },
    {
      question: `Is the ${lowerNoun} solution shown here verified for accuracy?`,
      answer: `Yes. Every result is cross-validated by an independent symbolic engine (mathjs + Algebrite) and, where applicable, against a numerical reference solver such as adaptive Runge–Kutta. When the live solver output matches the static worked example on this page, you'll see a green "Matches worked example" verification badge. All content is reviewed by Salman Ali, M.Sc. Applied Mathematics.`,
    },
  ];

  return faqs;
}

/**
 * Merge generated FAQs with existing page-specific FAQs and remove
 * near-duplicates by question text. Existing FAQs take priority.
 */
export function mergeUniqueFAQs(
  existing: GeneratedFAQ[],
  slug: string,
  h1?: string
): GeneratedFAQ[] {
  const generated = generateUniqueFAQs(slug, h1);
  const seen = new Set(existing.map((f) => f.question.toLowerCase().trim()));
  const merged = [...existing];
  for (const g of generated) {
    const key = g.question.toLowerCase().trim();
    if (!seen.has(key)) {
      merged.push(g);
      seen.add(key);
    }
  }
  return merged;
}
