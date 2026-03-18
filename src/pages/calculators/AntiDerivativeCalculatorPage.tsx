import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const AntiDerivativeCalculatorPage = () => {
  return (
    <CalculatorPageTemplate
      seoTitle="Antiderivative Calculator — Find Integrals Step by Step"
      seoDescription="Free antiderivative calculator. Enter any function and get the indefinite integral with step-by-step solution using power rule, substitution, and more."
      canonicalPath="/differential-equation-calculator/calculators/anti-derivative-calculator/"
      h1="Antiderivative Calculator"
      subtitle="Find the antiderivative (indefinite integral) of any function with detailed steps."
      exampleEquation="∫ (3x² + 2x − 5) dx"
      exampleDescription="Find the antiderivative of 3x² + 2x − 5."
      steps={[
        { number: 1, title: "Apply the sum rule", content: "Break into separate integrals: ∫3x²dx + ∫2x dx − ∫5 dx.", result: "∫3x²dx + ∫2x dx − ∫5 dx" },
        { number: 2, title: "Apply the power rule to each term", content: "∫xⁿdx = xⁿ⁺¹/(n+1). For 3x²: 3·x³/3 = x³. For 2x: 2·x²/2 = x². For 5: 5x.", result: "x³ + x² − 5x" },
        { number: 3, title: "Add constant of integration", content: "Every indefinite integral includes an arbitrary constant C.", result: "x³ + x² − 5x + C" },
      ]}
      finalAnswer="∫(3x² + 2x − 5) dx = x³ + x² − 5x + C"
      explanationTitle="What Is an Antiderivative?"
      explanationContent={
        <div className="space-y-3">
          <p>An <strong className="text-foreground">antiderivative</strong> of a function f(x) is a function F(x) such that F'(x) = f(x). Finding antiderivatives is the reverse of differentiation and is fundamental to solving differential equations.</p>
          <p>The <strong className="text-foreground">indefinite integral</strong> ∫f(x)dx represents the most general antiderivative: F(x) + C, where C is an arbitrary constant. This constant arises because the derivative of any constant is zero.</p>
          <p>Antiderivatives are essential in differential equations — solving a first-order separable ODE requires integrating both sides. Techniques like u-substitution, integration by parts, and partial fractions extend the range of functions you can integrate.</p>
        </div>
      }
      detailedTheory="The concept of the antiderivative is rooted in the Fundamental Theorem of Calculus, which establishes the deep connection between differentiation and integration. The First Fundamental Theorem states that if F is an antiderivative of f on [a,b], then ∫ₐᵇ f(x)dx = F(b) − F(a). This means finding antiderivatives is the key to evaluating definite integrals. The Second Fundamental Theorem states that d/dx ∫ₐˣ f(t)dt = f(x), confirming that integration and differentiation are inverse operations. The power rule for integration, ∫xⁿdx = xⁿ⁺¹/(n+1) + C for n ≠ −1, is derived directly by reversing the power rule for derivatives. The special case n = −1 gives ∫(1/x)dx = ln|x| + C, which is fundamental in solving separable differential equations. Beyond the power rule, several systematic techniques exist for finding antiderivatives. U-substitution reverses the chain rule: if you spot a composition f(g(x))·g'(x), substitute u = g(x). Integration by parts reverses the product rule: ∫u dv = uv − ∫v du. Partial fraction decomposition handles rational functions by breaking them into simpler terms. Trigonometric substitution handles integrands involving √(a² − x²), √(a² + x²), or √(x² − a²). The existence of antiderivatives is guaranteed by the Fundamental Theorem for continuous functions, but not all antiderivatives can be expressed in terms of elementary functions. Famous examples include ∫e^(−x²)dx (the Gaussian integral) and ∫sin(x)/x dx (the sine integral), which require special functions or numerical methods."
      commonMistakes={[
        "Forgetting the constant of integration C — every indefinite integral must include it",
        "Applying the power rule when n = −1 — use ln|x| instead of x⁰/0",
        "Incorrect sign handling when integrating negative exponents like ∫x⁻³dx",
        "Forgetting to multiply by the reciprocal of the inner derivative when using substitution",
        "Confusing definite and indefinite integrals — indefinite gives a function, definite gives a number",
        "Not simplifying the integrand before attempting integration — algebra first saves effort"
      ]}
      proTips={[
        "Always verify your antiderivative by differentiating it — you should get back the original function",
        "Look for patterns: ∫f'(x)/f(x)dx = ln|f(x)| + C works for many rational functions",
        "For products of unlike functions, try integration by parts with LIATE priority (Log, Inverse trig, Algebraic, Trig, Exponential)",
        "When stuck, try rewriting the integrand: trig identities, algebraic manipulation, or completing the square",
        "Tabular integration (repeated integration by parts) saves massive time for polynomial × exponential/trig products",
        "For definite integrals, consider symmetry — odd functions over symmetric intervals always give zero"
      ]}
      realWorldApplications="Antiderivatives are the mathematical engine behind countless real-world calculations. In physics, integrating acceleration gives velocity, and integrating velocity gives position — this is how GPS systems track movement and how spacecraft navigate. In engineering, the total energy stored in a capacitor is found by integrating the voltage-charge relationship: E = ∫V dq = Q²/(2C). Electrical engineers compute total charge flow by integrating current over time. In probability and statistics, the cumulative distribution function is the antiderivative of the probability density function: F(x) = ∫₋∞ˣ f(t)dt. In economics, integrating a marginal cost function gives total cost, and consumer surplus is computed as the integral between the demand curve and the market price. In differential equations specifically, every separable ODE y' = f(x)g(y) is solved by computing two antiderivatives: ∫dy/g(y) = ∫f(x)dx. This makes antiderivative skills the single most important prerequisite for differential equations courses."
      additionalExamples={[
        { equation: "∫ sin(x) dx", answer: "−cos(x) + C", note: "Fundamental trigonometric integral — derivative of −cos(x) is sin(x)" },
        { equation: "∫ e^(3x) dx", answer: "(1/3)e^(3x) + C", note: "Chain rule in reverse: divide by the coefficient of x" },
        { equation: "∫ 1/(x² + 1) dx", answer: "arctan(x) + C", note: "Inverse trigonometric integral — appears in many DE solutions" },
        { equation: "∫ x·ln(x) dx", answer: "(x²/2)ln(x) − x²/4 + C", note: "Integration by parts with u = ln(x), dv = x dx" },
      ]}
      faqItems={[
        { question: "What is the antiderivative?", answer: "The antiderivative of f(x) is a function F(x) whose derivative equals f(x). It's written as ∫f(x)dx = F(x) + C. For example, the antiderivative of 2x is x² + C." },
        { question: "How do you find the antiderivative?", answer: "Use integration rules: the power rule (∫xⁿdx = xⁿ⁺¹/(n+1) + C), trigonometric integrals, u-substitution, integration by parts, or partial fractions depending on the function." },
        { question: "What is the difference between antiderivative and integral?", answer: "An antiderivative is a function. The indefinite integral represents the family of all antiderivatives (differing by a constant). A definite integral is a number representing area under a curve." },
        { question: "Why do we add + C to indefinite integrals?", answer: "Because the derivative of any constant is zero, there are infinitely many antiderivatives differing by a constant. The + C represents this entire family of solutions." },
        { question: "Can every function be integrated?", answer: "Every continuous function has an antiderivative (by the Fundamental Theorem), but not all can be expressed in elementary terms. Functions like e^(−x²) require special functions or numerical methods." },
        { question: "How are antiderivatives used in differential equations?", answer: "Solving separable ODEs requires integrating both sides. The antiderivative of the right side gives the explicit solution. Integration techniques like substitution and partial fractions are essential DE-solving skills." },
      ]}
      relatedLinks={[
        { label: "U-Substitution Calculator", href: "/differential-equation-calculator/calculators/u-substitution-calculator" },
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Integral of 1/x³", href: "/differential-equation-calculator/solve/integral-of-1-x-3" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., integral of 3x² + 2x − 5" buttonLabel="Find Antiderivative" solverContext="integral" />
      }
    />
  );
};

export default AntiDerivativeCalculatorPage;
