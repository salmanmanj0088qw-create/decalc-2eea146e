import { PageConfig } from "../pageTypes";

const mainCalcLink = { label: "Differential Equation Calculator", href: "/differential-equation-calculator" };

export const batch8CalculusPages: PageConfig[] = [
  // ===== DEFINITE INTEGRALS =====
      { number: 2, title: "Factor", content: "(λ−1)(λ−3) = 0", result: "λ₁=1, λ₂=3" },
      { number: 3, title: "Eigenvectors", content: "λ=1: [1,−1]ᵀ; λ=3: [1,1]ᵀ", result: "v₁=[1,−1], v₂=[1,1]" },
    ],
    finalAnswer: "λ₁ = 1 (v = [1,−1]ᵀ), λ₂ = 3 (v = [1,1]ᵀ)",
    explanationTitle: "Eigenvalues and Eigenvectors",
    explanationContent: "Eigenvalues satisfy det(A−λI)=0. For each λ, solve (A−λI)v=0 to find eigenvectors. They're essential for diagonalization, systems of ODEs, and stability analysis.",
    faqItems: [{ question: "What if eigenvalues are complex?", answer: "Complex eigenvalues come in conjugate pairs and indicate rotation/oscillation." }],
    relatedLinks: [mainCalcLink],
  },
      { number: 2, title: "Wronskian", content: "W = cos(x)·cos(x) − sin(x)·(−sin(x)) = 1", result: "W = 1" },
      { number: 3, title: "Compute u₁'", content: "u₁' = −y₂·g/W = −sin(x)·sec(x) = −tan(x)", result: "u₁' = −tan(x)" },
      { number: 4, title: "Integrate", content: "u₁ = ln|cos(x)|, u₂ = x", result: "u₁ = ln|cos x|, u₂ = x" },
    ],
    finalAnswer: "y_p = cos(x)·ln|cos(x)| + x·sin(x)",
    explanationTitle: "Variation of Parameters Method",
    explanationContent: "Unlike undetermined coefficients, variation of parameters works for ANY g(x). The method replaces constants in y_h with functions u₁(x), u₂(x).",
    faqItems: [{ question: "When should I use this vs undetermined coefficients?", answer: "Use variation of parameters when g(x) is not a polynomial, exponential, sine/cosine, or combination thereof." }],
    relatedLinks: [mainCalcLink],
  },
];
