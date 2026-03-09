import ProgrammaticSolverTemplate from "@/components/templates/ProgrammaticSolverTemplate";

const IntegralOf5XPage = () => (
  <ProgrammaticSolverTemplate
    seoTitle="Integral of 5/x — Step-by-Step Solution"
    seoDescription="Find the integral of 5/x step by step. Learn how the natural logarithm rule applies to this integral."
    canonicalPath="/differential-equation-calculator/solve/integral-5-x/"
    h1="Integral of 5/x"
    subtitle="Evaluate ∫(5/x)dx using the logarithm rule for integration."
    exampleEquation="∫ (5/x) dx"
    exampleDescription="Compute the antiderivative of 5/x."
    steps={[
      { number: 1, title: "Factor out the constant", content: "∫(5/x)dx = 5·∫(1/x)dx. Constants can always be pulled outside the integral sign.", result: "5 · ∫(1/x) dx" },
      { number: 2, title: "Apply the logarithm rule", content: "∫(1/x)dx = ln|x| + C. This is the fundamental antiderivative of 1/x.", result: "5 · ln|x| + C" },
      { number: 3, title: "Write the final result", content: "Combine the constant factor with the logarithmic antiderivative.", result: "∫(5/x) dx = 5·ln|x| + C" },
    ]}
    finalAnswer="∫ (5/x) dx = 5·ln|x| + C"
    explanationTitle="How to Integrate 5/x"
    explanationContent={
      <div className="space-y-3">
        <p>The integral of <strong className="text-foreground">5/x</strong> uses the fundamental rule ∫(1/x)dx = ln|x| + C. Since 5 is a constant multiplier, we apply the <strong className="text-foreground">Constant Multiple Rule</strong>: ∫k·f(x)dx = k·∫f(x)dx. This gives us 5·ln|x| + C immediately.</p>
        <p>The Constant Multiple Rule is one of the most basic and powerful properties of integration. It states that constants pass through the integral sign unchanged. This property follows directly from the linearity of the Riemann integral and applies to both definite and indefinite integrals. Combined with the sum rule (∫[f+g] = ∫f + ∫g), it means integration is a <strong className="text-foreground">linear operator</strong>.</p>
        <p>This integral appears frequently when solving <strong className="text-foreground">separable differential equations</strong> where terms like a/y arise during variable separation. For example, the ODE dy/dx = 5/x is immediately separable: dy = (5/x)dx, and integrating both sides gives y = 5·ln|x| + C. This represents a family of logarithmic curves shifted vertically by C.</p>
        <p>More generally, any integral of the form ∫(a/x)dx where a is a constant evaluates to a·ln|x| + C. Recognizing this pattern instantly — without needing to write out intermediate steps — is a crucial skill for calculus students. It saves time on exams and makes solving differential equations much more efficient.</p>
      </div>
    }
    detailedTheory="The integral ∫(5/x)dx exemplifies the interplay between the constant multiple rule and the logarithmic integral, two foundational concepts that recur throughout calculus and differential equations. The constant multiple rule ∫k·f(x)dx = k·∫f(x)dx is a direct consequence of the linearity of the definite integral, which in turn follows from the properties of Riemann sums: Σk·f(xᵢ)Δx = k·Σf(xᵢ)Δx. This linearity is preserved in the transition from sums to integrals and extends to the Lebesgue integral in measure theory. The logarithmic integral ∫(1/x)dx = ln|x| + C is unique among power-function antiderivatives because it transitions from algebraic to transcendental. The natural logarithm ln(x) is transcendental in the sense that it cannot be expressed as a finite combination of algebraic operations. This transcendence is what makes the n = −1 case special: while xⁿ⁺¹/(n+1) is algebraic for all n ≠ −1, the limiting case n → −1 'escapes' the algebraic world into the transcendental. In Galois theory and differential algebra, this phenomenon is formalized through the Liouville-Risch algorithm, which determines whether an antiderivative can be expressed in elementary terms. The combination 5·ln|x| represents a logarithmic function scaled vertically by a factor of 5. Geometrically, this scaling stretches the graph of ln|x| away from the x-axis, making it grow faster (for x > 1) and decay faster (for 0 < x < 1) compared to ln|x| alone. The derivative d/dx[5·ln|x|] = 5/x confirms the antiderivative, completing the verification cycle that every calculus student should practice."
    commonMistakes={[
      "Trying to use the power rule: writing ∫(5/x)dx = 5·x⁰/0, which is undefined — remember, the power rule does not apply when n = −1.",
      "Forgetting to factor out the constant first: jumping directly to a wrong formula instead of recognizing 5 as a constant multiplier.",
      "Writing 5·ln(x) instead of 5·ln|x|: omitting the absolute value restricts validity to x > 0 only.",
      "Absorbing the 5 into the logarithm incorrectly: writing ln|5x| instead of 5·ln|x| — these differ by ln(5), which affects the constant C.",
      "Omitting the constant of integration: every indefinite integral needs + C to represent the general antiderivative family.",
      "Confusing ∫(5/x)dx with ∫(5x)dx: the latter equals 5x²/2 + C using the power rule — completely different results."
    ]}
    proTips={[
      "Always verify by differentiating: d/dx[5·ln|x|] = 5/x confirms the answer instantly.",
      "Note that 5·ln|x| + C₁ = ln|x⁵| + C₁, using the log power rule. Both forms are correct but 5·ln|x| + C is conventional.",
      "For definite integrals: ∫ₐᵇ(5/x)dx = 5·[ln|b| − ln|a|] = 5·ln|b/a|. Use log properties to simplify.",
      "In differential equations, when you see dy/y = 5dx/x, recognize it integrates to ln|y| = 5·ln|x| + C, giving y = Kx⁵ (a power law).",
      "Generalize: ∫(a/x)dx = a·ln|x| + C for any constant a. This pattern appears in hundreds of integration problems.",
      "When 5/x appears inside a substitution, treat the 5 as a constant factor and focus on the 1/u integral after substituting."
    ]}
    realWorldApplications="The integral ∫(5/x)dx and its generalization ∫(a/x)dx appear across numerous scientific and engineering applications. In chemistry, first-order reaction kinetics follow the rate law d[A]/dt = −k[A], which separates to d[A]/[A] = −k dt. If the rate constant involves a factor (like 5), the integrated form becomes ln|[A]| = −5t + C, describing how reactant concentration decreases exponentially over time. In electrical engineering, the voltage across a capacitor in an RC circuit satisfies dV/V = −dt/(RC), and when the time constant RC = 1/5, the integral ∫(5/V)dV governs the discharge curve. In population ecology, per-capita growth rates that depend on resource availability produce separable equations with 1/N terms scaled by growth-rate constants. The integral 5·ln|N| might represent the cumulative growth potential of a population with intrinsic growth rate 5. In economics, the concept of elasticity is defined as (dQ/Q)/(dP/P), and integrating constant-elasticity demand functions produces logarithmic relationships scaled by the elasticity parameter. In information theory, entropy calculations involve integrals of the form ∫p(x)·ln(p(x))dx, where scaling factors appear naturally from probability distributions. Even in music acoustics, the logarithmic relationship between frequency and pitch — where perceived intervals scale logarithmically — connects to integrals of the 1/f type with various scaling constants."
    faqItems={[
      { question: "What is the integral of 5/x?", answer: "∫(5/x)dx = 5·ln|x| + C. Factor out the constant 5 and apply the logarithm rule ∫(1/x)dx = ln|x| + C." },
      { question: "Why is it ln|x| and not ln(x)?", answer: "The absolute value ensures the function is defined for negative x values. ln|x| has domain x ≠ 0, while ln(x) only allows x > 0." },
      { question: "Is 5·ln|x| the same as ln|x⁵|?", answer: "Yes, by the logarithm power rule: 5·ln|x| = ln|x⁵|. Both are valid forms of the antiderivative, differing only in convention." },
      { question: "Can I write the answer as ln|5x| + C?", answer: "No — ln|5x| = ln(5) + ln|x|, which differs from 5·ln|x| by a constant. These are NOT equivalent antiderivatives." },
      { question: "How do I verify the answer?", answer: "Differentiate: d/dx[5·ln|x| + C] = 5·(1/x) = 5/x ✓. The derivative matches the integrand, confirming the result." },
      { question: "What if the integral is definite, like ∫₁ᵉ(5/x)dx?", answer: "Evaluate: 5·[ln|e| − ln|1|] = 5·[1 − 0] = 5. The definite integral from 1 to e equals exactly 5." },
    ]}
    additionalExamples={[
      { equation: "∫ (3/x) dx", answer: "3·ln|x| + C", note: "Same pattern: factor out the constant 3, apply the log rule." },
      { equation: "∫₁ᵉ² (5/x) dx", answer: "5·ln(e²) = 5·2 = 10", note: "Definite integral: 5·[ln(e²) − ln(1)] = 5·2 = 10." },
      { equation: "∫ (−5/x) dx", answer: "−5·ln|x| + C", note: "Negative constants work the same way: the negative sign stays outside." },
      { equation: "∫ (5/(2x)) dx", answer: "(5/2)·ln|x| + C", note: "Rewrite as (5/2)·(1/x), then apply the constant multiple rule." },
    ]}
    relatedLinks={[
      { label: "Integral of dx/x", href: "/differential-equation-calculator/solve/integral-dx-x" },
      { label: "Integral of 1/x³", href: "/differential-equation-calculator/solve/integral-of-1-x-3" },
      { label: "Anti-Derivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator" },
      { label: "U-Substitution Calculator", href: "/differential-equation-calculator/calculators/u-substitution-calculator" },
      { label: "Separation of Variables Tutorial", href: "/differential-equation-calculator/tutorials/separation-of-variables" },
    ]}
  />
);

export default IntegralOf5XPage;
