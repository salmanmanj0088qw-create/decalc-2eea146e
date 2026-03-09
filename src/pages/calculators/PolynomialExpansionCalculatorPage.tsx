import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const PolynomialExpansionCalculatorPage = () => {
  return (
    <CalculatorPageTemplate
      seoTitle="Polynomial Expansion Calculator — Expand Expressions Step by Step"
      seoDescription="Free polynomial expansion calculator. Expand expressions like (x+a)ⁿ using the binomial theorem or FOIL method with step-by-step solutions."
      canonicalPath="/differential-equation-calculator/calculators/polynomial-expansion-calculator/"
      h1="Polynomial Expansion Calculator"
      subtitle="Expand polynomial expressions using the binomial theorem, FOIL, and distribution."
      exampleEquation="(x + 3)⁴"
      exampleDescription="Expand (x + 3)⁴ using the binomial theorem."
      steps={[
        { number: 1, title: "Apply binomial theorem", content: "(x+3)⁴ = Σ C(4,k)·x^(4−k)·3^k for k = 0 to 4.", result: "C(4,0)x⁴ + C(4,1)x³·3 + C(4,2)x²·9 + C(4,3)x·27 + C(4,4)·81" },
        { number: 2, title: "Compute binomial coefficients", content: "C(4,0)=1, C(4,1)=4, C(4,2)=6, C(4,3)=4, C(4,4)=1.", result: "x⁴ + 12x³ + 54x² + 108x + 81" },
      ]}
      finalAnswer="(x + 3)⁴ = x⁴ + 12x³ + 54x² + 108x + 81"
      explanationTitle="What Is Polynomial Expansion?"
      explanationContent="Polynomial expansion rewrites a factored expression as a sum of terms. The binomial theorem provides a formula for expanding (a+b)ⁿ."
      detailedTheory="Polynomial expansion is the process of converting a product of polynomials (or a power of a polynomial) into a sum of individual terms. The most systematic approach for binomials is the Binomial Theorem: (a+b)ⁿ = Σₖ₌₀ⁿ C(n,k)·aⁿ⁻ᵏ·bᵏ, where C(n,k) = n!/(k!(n−k)!) are binomial coefficients. These coefficients form Pascal's Triangle, where each entry is the sum of the two entries above it. For n = 2, we get the familiar (a+b)² = a² + 2ab + b². For n = 3: (a+b)³ = a³ + 3a²b + 3ab² + b³. The FOIL method (First, Outer, Inner, Last) is a special case for multiplying two binomials: (a+b)(c+d) = ac + ad + bc + bd. For products of polynomials with more terms, systematic distribution is required: multiply each term in the first polynomial by every term in the second, then combine like terms. The multinomial theorem generalizes to expressions like (a+b+c)ⁿ, using multinomial coefficients n!/(k₁!k₂!k₃!) where k₁+k₂+k₃ = n. In differential equations, polynomial expansion appears in power series methods where you expand solutions as y = Σaₙxⁿ and multiply series together. Taylor series expansions are essentially polynomial expansions of functions around a point. The binomial series extends the binomial theorem to non-integer exponents: (1+x)ᵅ = Σₖ₌₀^∞ C(α,k)xᵏ for |x| < 1, where C(α,k) = α(α−1)···(α−k+1)/k!. This is fundamental in approximation theory and perturbation methods used extensively in physics and engineering."
      commonMistakes={[
        "Forgetting the middle terms — (a+b)² ≠ a² + b², it's a² + 2ab + b²",
        "Miscounting binomial coefficients — C(n,k) = n!/(k!(n−k)!), not n!/k!",
        "Sign errors with negative terms — (a−b)ⁿ alternates signs: +,−,+,−,...",
        "Not combining like terms after expanding a product of polynomials",
        "Forgetting that (a+b)ⁿ has n+1 terms, not n terms",
        "In power series: incorrectly multiplying two infinite series by treating them like finite polynomials"
      ]}
      proTips={[
        "Use Pascal's Triangle for quick binomial coefficient lookup up to n ≈ 10",
        "For (a−b)ⁿ, use the binomial theorem with b replaced by −b: signs alternate starting positive",
        "Check your expansion by substituting a simple value (like x = 1): both sides must agree",
        "The sum of binomial coefficients C(n,0) + C(n,1) + ... + C(n,n) = 2ⁿ — useful as a verification tool",
        "For large n, compute coefficients recursively: C(n,k+1) = C(n,k)·(n−k)/(k+1)",
        "In DEs, expand series products using the Cauchy product formula: (Σaₙxⁿ)(Σbₙxⁿ) = Σcₙxⁿ where cₙ = Σᵢ₌₀ⁿ aᵢbₙ₋ᵢ"
      ]}
      realWorldApplications="Polynomial expansion is fundamental across mathematics, science, and engineering. In probability theory, the binomial distribution P(k successes in n trials) = C(n,k)pᵏ(1−p)ⁿ⁻ᵏ directly uses binomial coefficients from polynomial expansion. In computer science, algorithms for symbolic computation (computer algebra systems like Mathematica and Maple) rely on efficient polynomial multiplication — the Fast Fourier Transform reduces the complexity from O(n²) to O(n log n). In physics, perturbation theory expands solutions in powers of a small parameter: the first few terms of (1+ε)ⁿ approximate physical quantities when exact solutions are unavailable. In signal processing, filter design involves expanding transfer function polynomials to determine frequency response characteristics. In combinatorics, generating functions encode counting problems as polynomial coefficients — the coefficient of xᵏ in (1+x)ⁿ counts the number of k-element subsets of an n-element set. Financial mathematics uses binomial expansion in the binomial options pricing model, where stock price movements are modeled as multiplicative binomial steps."
      additionalExamples={[
        { equation: "(2x − 1)³", answer: "8x³ − 12x² + 6x − 1", note: "Signs alternate because of the negative term: +, −, +, −" },
        { equation: "(x + y)⁵ (first 3 terms)", answer: "x⁵ + 5x⁴y + 10x³y²", note: "C(5,0)=1, C(5,1)=5, C(5,2)=10 from Pascal's Triangle row 5" },
        { equation: "(x² + 3x + 1)(x − 2)", answer: "x³ + x² − 5x − 2", note: "Distribute each term of the trinomial across the binomial, then combine" },
      ]}
      faqItems={[
        { question: "What is the binomial theorem?", answer: "(a+b)ⁿ = Σ C(n,k)·aⁿ⁻ᵏ·bᵏ for k = 0 to n. It provides a formula for expanding any power of a binomial." },
        { question: "How do you expand a polynomial?", answer: "For binomials, use the binomial theorem or repeated FOIL. For general products, distribute each term." },
        { question: "What is Pascal's Triangle?", answer: "A triangular array where each entry is the sum of the two above it. Row n gives the binomial coefficients for (a+b)ⁿ: 1, 1 1, 1 2 1, 1 3 3 1, 1 4 6 4 1, ..." },
        { question: "Does the binomial theorem work for negative or fractional exponents?", answer: "Yes, but it becomes an infinite series: (1+x)ᵅ = 1 + αx + α(α−1)x²/2! + ... for |x| < 1. This is the binomial series." },
        { question: "How many terms does (a+b)ⁿ have?", answer: "Exactly n+1 terms. For example, (a+b)⁴ has 5 terms: a⁴, a³b, a²b², ab³, b⁴." },
        { question: "How is polynomial expansion used in differential equations?", answer: "Power series solutions expand y = Σaₙxⁿ and require multiplying series together. The Cauchy product handles this systematically." },
      ]}
      relatedLinks={[
        { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
        { label: "Power Series Calculator", href: "/differential-equation-calculator/calculators/power-series-calculator" },
        { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., expand (x + 3)⁴" buttonLabel="Expand" />
      }
    />
  );
};

export default PolynomialExpansionCalculatorPage;
