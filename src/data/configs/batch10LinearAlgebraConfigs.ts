import { PageConfig } from "../pageTypes";

const mainCalcLink = { label: "Differential Equation Calculator", href: "/differential-equation-calculator" };

export const batch10LinearAlgebraPages: PageConfig[] = [
  // ===== MATRIX OPERATIONS =====
      { number: 2, title: "Outer integral (x)", content: "∫₀¹ 2x dx = x² |₀¹ = 1", result: "= 1" },
    ],
    finalAnswer: "∬_R xy dA = 1",
    explanationTitle: "Iterated Integrals",
    explanationContent: "For a rectangular region, ∬_R f dA = ∫∫ f(x,y) dy dx. Integrate the inner variable first, treating the outer variable as constant.",
    faqItems: [{ question: "Does the order of integration matter?", answer: "For rectangular regions and continuous f, no (Fubini's theorem). For general regions, the limits change." }],
    relatedLinks: [mainCalcLink],
  },
      { number: 2, title: "Solve for v", content: "v'' = 0 → v' = C₁ → v = C₁x + C₂", result: "v = C₁x + C₂" },
      { number: 3, title: "Second solution", content: "y₂ = vx = C₁x² (ignoring y₁ part)", result: "y₂ = x²" },
    ],
    finalAnswer: "y₂ = x² (general solution: y = C₁x + C₂x²)",
    explanationTitle: "Reduction of Order",
    explanationContent: "If y₁ is known, set y₂ = v(x)·y₁ and substitute into the ODE. This reduces to a first-order ODE in v', which can be solved.",
    faqItems: [{ question: "When is this method useful?", answer: "When one solution is known (from inspection or other methods) and you need the second." }],
    relatedLinks: [mainCalcLink],
  },
];
