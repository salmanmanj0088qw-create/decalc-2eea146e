import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const USubstitutionCalculatorPage = () => {
  return (
    <CalculatorPageTemplate
      seoTitle="U-Substitution Calculator — Integrate Step by Step"
      seoDescription="Free u-substitution calculator. Enter an integral and get a step-by-step solution using u-substitution (integration by substitution)."
      canonicalPath="/differential-equation-calculator/calculators/u-substitution-calculator/"
      h1="U-Substitution Calculator"
      subtitle="Solve integrals using u-substitution (integration by substitution) with detailed step-by-step solutions."
      exampleEquation="∫ 2x·cos(x²) dx"
      exampleDescription="Evaluate the integral ∫ 2x·cos(x²) dx using u-substitution."
      steps={[
        { number: 1, title: "Choose u", content: "Let u = x² (the inner function in the composition).", result: "u = x²" },
        { number: 2, title: "Find du", content: "Differentiate u: du/dx = 2x, so du = 2x dx.", result: "du = 2x dx" },
        { number: 3, title: "Substitute", content: "Replace x² with u and 2x dx with du.", result: "∫ cos(u) du" },
        { number: 4, title: "Integrate", content: "The integral of cos(u) is sin(u) + C.", result: "= sin(u) + C" },
        { number: 5, title: "Back-substitute", content: "Replace u with x².", result: "= sin(x²) + C" },
      ]}
      finalAnswer="∫ 2x·cos(x²) dx = sin(x²) + C"
      explanationTitle="What Is U-Substitution?"
      explanationContent={
        <div className="space-y-3">
          <p><strong className="text-foreground">U-substitution</strong> (also called integration by substitution) is the reverse of the chain rule. Just as the chain rule d/dx[f(g(x))] = f'(g(x))·g'(x) handles compositions in differentiation, u-substitution reverses this process for integration.</p>
          <p>U-substitution is essential when solving <strong className="text-foreground">separable differential equations</strong>. After separating variables, each side often requires u-substitution to evaluate. It's also the first technique to try for any non-trivial integral.</p>
          <p>The method was formalized by Euler and the Bernoulli family in the 18th century as part of the systematic development of integral calculus. Today it remains the most frequently used integration technique, solving the majority of integrals encountered in STEM courses.</p>
        </div>
      }
      detailedTheory="U-substitution rests on the chain rule in reverse. If F'(u) = f(u), then d/dx[F(g(x))] = f(g(x))·g'(x), so ∫f(g(x))·g'(x)dx = F(g(x)) + C. The substitution u = g(x), du = g'(x)dx transforms this into ∫f(u)du = F(u) + C. The key insight is recognizing the integrand as a product of a composite function f(g(x)) and the derivative of the inner function g'(x) (possibly up to a constant factor). For definite integrals, you must also transform the limits: ∫ₐᵇf(g(x))g'(x)dx = ∫_{g(a)}^{g(b)}f(u)du. Alternatively, you can back-substitute and evaluate at the original limits. When the exact derivative g'(x) doesn't appear as a factor, but differs by a constant multiple, you can still use u-substitution by adjusting: if only (1/k)g'(x) appears, multiply and divide by k. However, if g'(x) differs by more than a constant factor, u-substitution alone won't work, and you may need integration by parts, trig substitution, or partial fractions. In differential equations, u-substitution appears when solving separable equations (∫dy/g(y) often requires substitution), computing integrating factors (∫P(x)dx), and evaluating particular solution integrals."
      commonMistakes={[
        "Choosing the wrong u — the best u is usually the 'inner function' whose derivative (or a constant multiple) also appears in the integrand",
        "Forgetting to change dx to du — every part of the integrand must be expressed in terms of u",
        "Not converting limits for definite integrals — if u = g(x), the limits change from x = a,b to u = g(a),g(b)",
        "Forgetting to back-substitute — the final answer must be in terms of the original variable x, not u",
        "Trying u-substitution when it doesn't apply — if du doesn't appear (even up to a constant), try another technique",
        "Incorrectly handling the constant factor — if du = 3x²dx but only x²dx appears, you need ∫f(u)·(du/3), not ∫f(u)du"
      ]}
      proTips={[
        "Look for a function and its derivative together — this is the hallmark of u-substitution",
        "Common templates: ∫f(ax+b)dx → u = ax+b; ∫xf(x²)dx → u = x²; ∫f(sin(x))cos(x)dx → u = sin(x)",
        "For ∫f(ax+b)dx, the shortcut is (1/a)F(ax+b) + C — no formal substitution needed",
        "If stuck, try u = the 'ugly part' — the most complicated sub-expression often works",
        "For definite integrals, changing limits eliminates the need for back-substitution entirely",
        "When u-sub fails, try integration by parts (LIATE rule) or look for algebraic simplification first"
      ]}
      realWorldApplications="U-substitution is used throughout physics, engineering, and applied mathematics whenever integrals arise from real-world models. In physics, computing work done by a variable force W = ∫F(x)dx often requires substitution when force depends on a composite variable. In probability theory, computing expected values and probabilities for transformed random variables uses u-substitution (the change of variables formula for integrals). Electrical engineers use u-substitution when computing energy stored in capacitors and inductors with nonlinear characteristics. In signal processing, the Fourier transform ∫f(t)e^(−iωt)dt frequently requires u-substitution for non-standard signals. Economists apply it when integrating supply and demand curves that involve composite functions. In thermodynamics, computing entropy changes ΔS = ∫dQ/T often requires substitution when temperature varies with heat transfer."
      additionalExamples={[
        { equation: "∫ sin(3x) dx", answer: "−(1/3)cos(3x) + C", note: "u = 3x, du = 3dx. Factor: (1/3)∫sin(u)du" },
        { equation: "∫ x/(x²+1) dx", answer: "(1/2)ln(x²+1) + C", note: "u = x²+1, du = 2x dx → (1/2)∫du/u" },
        { equation: "∫ e^(√x)/√x dx", answer: "2e^(√x) + C", note: "u = √x, du = 1/(2√x)dx → 2∫e^u du" },
        { equation: "∫₀¹ x·e^(x²) dx", answer: "(e−1)/2", note: "u = x², limits become 0→1. Result: (1/2)[e¹−e⁰]" }
      ]}
      faqItems={[
        { question: "How do you choose u in u-substitution?", answer: "Choose u as the 'inner function' — typically the expression inside a composite function whose derivative also appears in the integrand (possibly up to a constant)." },
        { question: "What if du doesn't match exactly?", answer: "If du differs by a constant factor, multiply and divide to adjust. For example, if du = 2x dx but only x dx appears, write x dx = du/2." },
        { question: "When should I use u-substitution vs integration by parts?", answer: "Use u-sub when you see a function and its derivative together (chain rule pattern). Use parts when you have a product of different function types (LIATE rule)." },
        { question: "Can I use u-substitution for definite integrals?", answer: "Yes. Either change the limits (x-limits to u-limits) or back-substitute after integrating and evaluate at the original x-limits." },
        { question: "What if u-substitution doesn't work?", answer: "Try integration by parts, trig substitution, partial fractions, or algebraic manipulation. Not all integrals yield to u-substitution alone." },
      ]}
      relatedLinks={[
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Antiderivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator" },
        { label: "Integral of 1/x³", href: "/differential-equation-calculator/solve/integral-of-1-x-3" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., u-sub ∫ 2x·cos(x²) dx" buttonLabel="Integrate" solverContext="integral" />
      }
    />
  );
};

export default USubstitutionCalculatorPage;
