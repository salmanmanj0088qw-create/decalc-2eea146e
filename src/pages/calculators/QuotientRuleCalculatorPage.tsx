import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const QuotientRuleCalculatorPage = () => {
  return (
    <CalculatorPageTemplate
      seoTitle="Quotient Rule Calculator — Differentiate Fractions Step by Step"
      seoDescription="Free quotient rule calculator. Find the derivative of a fraction f(x)/g(x) using the quotient rule with step-by-step solutions."
      canonicalPath="/differential-equation-calculator/calculators/quotient-rule-calculator/"
      h1="Quotient Rule Calculator"
      subtitle="Differentiate rational functions using the quotient rule: d/dx[f/g] = (f'g − fg')/g²."
      exampleEquation="d/dx [(x² + 1)/(x − 3)]"
      exampleDescription="Find the derivative of (x² + 1)/(x − 3) using the quotient rule."
      steps={[
        { number: 1, title: "Identify f and g", content: "f(x) = x² + 1, g(x) = x − 3.", result: "f = x² + 1,  g = x − 3" },
        { number: 2, title: "Find f' and g'", content: "f'(x) = 2x, g'(x) = 1.", result: "f' = 2x,  g' = 1" },
        { number: 3, title: "Apply the quotient rule", content: "d/dx[f/g] = (f'g − fg')/g² = (2x(x−3) − (x²+1)(1))/(x−3)².", result: "(2x² − 6x − x² − 1)/(x − 3)²" },
        { number: 4, title: "Simplify", content: "Combine like terms.", result: "(x² − 6x − 1)/(x − 3)²" },
      ]}
      finalAnswer="d/dx [(x²+1)/(x−3)] = (x² − 6x − 1)/(x − 3)²"
      explanationTitle="What Is the Quotient Rule?"
      explanationContent="The quotient rule states that for h(x) = f(x)/g(x), the derivative is h'(x) = (f'(x)g(x) − f(x)g'(x)) / [g(x)]². It's derived from the product rule applied to f(x)·[g(x)]⁻¹."
      detailedTheory="The quotient rule is one of the fundamental differentiation rules in calculus. It can be derived from the product rule by writing f(x)/g(x) = f(x)·[g(x)]⁻¹ and applying the product rule combined with the chain rule: d/dx[f·g⁻¹] = f'·g⁻¹ + f·(−g⁻²·g') = f'/g − fg'/g² = (f'g − fg')/g². A helpful mnemonic is 'lo-d-hi minus hi-d-lo over lo-lo' (where 'lo' = denominator g, 'hi' = numerator f, 'd' = derivative). The quotient rule requires g(x) ≠ 0, which is why the domain of the derivative excludes points where the denominator vanishes. At such points, the original function has vertical asymptotes or removable discontinuities. In practice, the quotient rule often produces expressions that need significant simplification. Always expand the numerator fully and combine like terms before presenting the final answer. For expressions where the denominator is a simple power of x, it's often faster to rewrite as a product (multiply by x⁻ⁿ) and use the product rule instead. The quotient rule extends to higher derivatives through Leibniz's formula for quotients, though this becomes increasingly complex. For second derivatives of f/g, it's usually easier to differentiate the first derivative result again rather than memorize a second-derivative quotient formula. In differential equations, the quotient rule appears frequently when working with rational coefficient functions. The Wronskian W(y₁,y₂) = y₁y₂' − y₁'y₂ is structurally related to the quotient rule: d/dx[y₂/y₁] = W/(y₁)². The quotient rule is also essential in the reduction of order technique and variation of parameters, where ratios of solutions appear naturally."
      commonMistakes={[
        "Getting the subtraction order wrong — it's f'g − fg', not fg' − f'g (the numerator derivative comes first)",
        "Forgetting to square the denominator — the result is divided by [g(x)]², not g(x)",
        "Not simplifying the final expression — always expand and combine like terms in the numerator",
        "Using the quotient rule when simpler methods work — e.g., x³/x² = x can just be simplified first",
        "Forgetting the domain restriction — the derivative doesn't exist where g(x) = 0",
        "Sign errors when distributing the negative across multiple terms in f(x)g'(x)"
      ]}
      proTips={[
        "Use the mnemonic: 'lo d-hi minus hi d-lo, square the bottom and away we go'",
        "Consider rewriting f/g as f·g⁻¹ and using the product rule instead — sometimes it's cleaner",
        "For constant numerators (like 1/g(x)), the quotient rule simplifies to −g'(x)/[g(x)]²",
        "Always check if you can simplify the fraction BEFORE differentiating — cancel common factors first",
        "The quotient rule can be verified: cross-multiply your answer and check with the product rule",
        "For parametric derivatives dy/dx = (dy/dt)/(dx/dt), the quotient rule gives d²y/dx² systematically"
      ]}
      realWorldApplications="The quotient rule is essential in many scientific and engineering applications. In physics, rates of change involving ratios appear constantly: pressure P = F/A, density ρ = m/V, and velocity v = ds/dt all require the quotient rule when the numerator and denominator both vary with time or position. In electrical engineering, impedance Z = V/I in AC circuits depends on frequency, and differentiating impedance with respect to frequency requires the quotient rule to find resonance conditions. In economics, per-capita quantities like GDP per capita (GDP/population) change over time, and the quotient rule determines whether per-capita measures are improving or declining. In pharmacokinetics, drug concentration ratios between compartments drive dosing calculations. In machine learning, the softmax function σᵢ = eˣⁱ/Σeˣʲ requires the quotient rule for backpropagation through neural networks. In population biology, the per-capita growth rate (1/N)·dN/dt involves a quotient whose derivative reveals population stability."
      additionalExamples={[
        { equation: "d/dx [sin(x)/x]", answer: "(x·cos(x) − sin(x))/x²", note: "Important function: sinc(x) = sin(x)/x appears in signal processing" },
        { equation: "d/dx [eˣ/(1+eˣ)]", answer: "eˣ/(1+eˣ)²", note: "Derivative of the sigmoid function — fundamental in machine learning" },
        { equation: "d/dx [(x²−1)/(x²+1)]", answer: "4x/(x²+1)²", note: "Simplifies nicely after expanding: (2x(x²+1) − (x²−1)·2x) = 4x" },
      ]}
      faqItems={[
        { question: "What is the quotient rule formula?", answer: "d/dx[f(x)/g(x)] = [f'(x)g(x) − f(x)g'(x)] / [g(x)]²." },
        { question: "When do you use the quotient rule vs the power rule?", answer: "Use the quotient rule when you have a fraction with both numerator and denominator depending on x. If only the numerator depends on x, just differentiate normally." },
        { question: "Can you avoid the quotient rule?", answer: "Yes — rewrite f/g as f·g⁻¹ and use the product rule with the chain rule. Some students find this approach less error-prone." },
        { question: "How does the quotient rule relate to the product rule?", answer: "The quotient rule is derived from the product rule: d/dx[f·g⁻¹] = f'g⁻¹ + f·(−g⁻²g') = (f'g − fg')/g²." },
        { question: "What is the quotient rule for higher derivatives?", answer: "There's no simple closed-form quotient rule for higher derivatives. Instead, differentiate the first derivative result again using the quotient (or product) rule." },
        { question: "Why is the quotient rule important in differential equations?", answer: "Rational coefficient functions P(x)/Q(x) appear in many ODEs. The Wronskian ratio y₂/y₁ and reduction of order both use quotient-rule derivatives." },
      ]}
      relatedLinks={[
        { label: "Chain Rule Calculator", href: "/differential-equation-calculator/calculators/chain-rule-derivative-calculator" },
        { label: "Implicit Differentiation Calculator", href: "/differential-equation-calculator/calculators/implicit-differentiation-calculator" },
        { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., quotient rule (x² + 1)/(x − 3)" buttonLabel="Differentiate" solverContext="derivative" />
      }
    />
  );
};

export default QuotientRuleCalculatorPage;
