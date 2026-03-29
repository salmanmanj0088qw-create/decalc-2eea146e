import { PageConfig } from "../pageTypes";

const mainCalcLink = { label: "Differential Equation Calculator", href: "/differential-equation-calculator" };

export const batch9ODEPages: PageConfig[] = [
  // ===== SEPARABLE ODEs =====
      { number: 2, title: "Second derivative", content: "f''(x) = 6x − 6", result: "f''(x) = 6x − 6" },
      { number: 3, title: "Inflection point", content: "f''(x) = 0 → x = 1", result: "Inflection at x = 1" },
    ],
    finalAnswer: "f''(x) = 6x − 6; inflection point at x = 1",
    explanationTitle: "The Second Derivative",
    explanationContent: "f''(x) > 0: concave up (cup shape). f''(x) < 0: concave down (cap shape). f''(x) = 0: possible inflection point.",
    commonMistakes: ["Assuming f''=0 always means inflection (need sign change)", "Confusing concavity with increasing/decreasing"],
    faqItems: [{ question: "What is concavity?", answer: "Concave up means the curve bends upward (holds water). Concave down means it bends downward." }],
    relatedLinks: [mainCalcLink],
  },
      { number: 2, title: "Factor", content: "(x²−4)/(x−2) = (x−2)(x+2)/(x−2) = x+2", result: "x + 2" },
      { number: 3, title: "Evaluate", content: "lim = 2 + 2 = 4", result: "= 4" },
    ],
    finalAnswer: "lim(x→2) (x²−4)/(x−2) = 4",
    explanationTitle: "Evaluating Limits",
    explanationContent: "Try direct substitution first. If 0/0, factor and cancel, use L'Hôpital's rule, or rationalize. If ∞/∞, divide by highest power or use L'Hôpital's.",
    commonMistakes: ["Dividing by zero without recognizing the indeterminate form", "Applying L'Hôpital to non-indeterminate forms"],
    faqItems: [{ question: "When can I use L'Hôpital's rule?", answer: "Only for 0/0 or ∞/∞ indeterminate forms." }],
    relatedLinks: [mainCalcLink],
  },
  {
    slug: "summation-calculator",
    type: "calculator",
    keywords: ["summation calculator", "sigma notation calculator"],
    seoTitle: "Summation Calculator — Evaluate Σ Expressions",
    seoDescription: "Calculate finite and infinite sums. Supports arithmetic, geometric, and power series.",
    h1: "Summation Calculator",
    subtitle: "Evaluate Σ_{n=a}^{b} f(n) for any expression.",
    exampleEquation: "Σ_{n=1}^{100} n",
    exampleDescription: "Sum of first 100 natural numbers.",
    steps: [
      { number: 1, title: "Apply formula", content: "Σ n = n(n+1)/2", result: "100(101)/2" },
      { number: 2, title: "Compute", content: "= 5050", result: "5050" },
    ],
    finalAnswer: "Σ_{n=1}^{100} n = 5050",
    explanationTitle: "Common Summation Formulas",
    explanationContent: "Σ n = n(n+1)/2. Σ n² = n(n+1)(2n+1)/6. Σ n³ = [n(n+1)/2]². Σ rⁿ = (1−rⁿ⁺¹)/(1−r).",
    faqItems: [{ question: "Who discovered this formula?", answer: "Attributed to young Gauss, who reportedly found it by pairing numbers: 1+100, 2+99, ..., 50+51." }],
    relatedLinks: [mainCalcLink],
  },
];
