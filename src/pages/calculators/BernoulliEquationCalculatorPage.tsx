import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const BernoulliEquationCalculatorPage = () => {
  return (
    <CalculatorPageTemplate
      seoTitle="Bernoulli Equation Calculator — Solve Bernoulli DEs Online"
      seoDescription="Free Bernoulli equation calculator. Enter a Bernoulli differential equation and get a step-by-step solution using the substitution method."
      canonicalPath="/differential-equation-calculator/calculators/bernoulli-equation-calculator/"
      h1="Bernoulli Equation Calculator"
      subtitle="Solve Bernoulli differential equations of the form y' + P(x)y = Q(x)yⁿ step by step."
      exampleEquation="y' + y/x = x·y²"
      exampleDescription="Solve the Bernoulli equation y' + y/x = x·y² using the substitution v = y^(1−n)."
      steps={[
        { number: 1, title: "Identify Bernoulli form", content: "P(x) = 1/x, Q(x) = x, n = 2. This is a Bernoulli equation since n ≠ 0, 1.", result: "y' + (1/x)y = x·y²" },
        { number: 2, title: "Substitute v = y^(1−n)", content: "Let v = y^(1−2) = y⁻¹ = 1/y. Then v' = −y⁻²·y'.", result: "v = 1/y,  v' = −y⁻²y'" },
        { number: 3, title: "Transform the equation", content: "Divide original by y² and substitute: −v' + v/x = x, or v' − v/x = −x.", result: "v' − v/x = −x" },
        { number: 4, title: "Solve the linear ODE", content: "Integrating factor: μ = e^(∫−1/x dx) = 1/x. Multiply through: (v/x)' = −1.", result: "v/x = −x + C" },
        { number: 5, title: "Back-substitute", content: "v = −x² + Cx, and v = 1/y.", result: "y = 1/(Cx − x²)" },
      ]}
      finalAnswer="y = 1/(Cx − x²)"
      explanationTitle="What Is a Bernoulli Differential Equation?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">Bernoulli differential equation</strong> has the form y' + P(x)y = Q(x)yⁿ, where n is any real number. When n = 0 or n = 1, the equation is linear. For all other values of n, the substitution v = y^(1−n) converts it into a linear first-order ODE.</p>
          <p>Named after <strong className="text-foreground">Jacob Bernoulli</strong>, these equations appear in fluid dynamics, population models, and circuit analysis. The key insight is that the nonlinear term yⁿ can always be eliminated through a power substitution.</p>
        </div>
      }
      detailedTheory="The Bernoulli equation y' + P(x)y = Q(x)yⁿ is one of the earliest examples of a nonlinear ODE that can be solved exactly through a clever substitution. The method was discovered by Jacob Bernoulli around 1695 and further developed by Leibniz. The substitution v = y^(1−n) works because it linearizes the equation. Starting with y' + P(x)y = Q(x)yⁿ, we divide both sides by yⁿ to get y⁻ⁿy' + P(x)y^(1−n) = Q(x). Since v = y^(1−n), we have v' = (1−n)y^(−n)y', so y⁻ⁿy' = v'/(1−n). Substituting gives v'/(1−n) + P(x)v = Q(x), which simplifies to the linear ODE v' + (1−n)P(x)v = (1−n)Q(x). This linear equation is then solved using the integrating factor method: μ(x) = e^(∫(1−n)P(x)dx). The final step is back-substituting v = y^(1−n) to recover y. Special cases deserve attention: when n = 0, the equation is already linear; when n = 1, it becomes separable. For n = 2, the substitution v = 1/y is particularly elegant. For fractional values of n, the substitution still works but may introduce domain restrictions. The Bernoulli equation is closely related to the Riccati equation y' = P(x) + Q(x)y + R(x)y², which reduces to a Bernoulli equation when P(x) = 0. The Riccati equation itself is important in optimal control theory and matrix differential equations. Understanding the Bernoulli equation also provides insight into how nonlinear equations can sometimes be tamed through appropriate variable transformations — a principle that extends to many other areas of differential equations and mathematical physics."
      commonMistakes={[
        "Forgetting to identify n correctly — it's the exponent on y in the Q(x)yⁿ term",
        "Using the substitution when n = 0 or n = 1 — these cases are already linear or separable",
        "Getting the sign wrong on v' = (1−n)y^(−n)y' — the chain rule factor (1−n) is critical",
        "Forgetting to divide the entire equation by yⁿ before substituting",
        "Not simplifying the transformed linear ODE before finding the integrating factor",
        "Losing singular solutions — y = 0 may be a solution that the substitution misses when n > 1"
      ]}
      proTips={[
        "Always check for singular solutions: y = 0 is often a solution lost during the division by yⁿ",
        "For n = 2, the substitution v = 1/y is the simplest — memorize this common case",
        "Verify your answer by substituting back into the original Bernoulli equation",
        "If P(x) and Q(x) are constants, the resulting linear ODE has constant coefficients and is easy to solve",
        "Compare with the Riccati equation: if there's no P(x) term (just y' = Q(x)y + R(x)yⁿ), check if Riccati methods apply",
        "Practice identifying Bernoulli form: the key signature is a linear term P(x)y plus a nonlinear term Q(x)yⁿ"
      ]}
      realWorldApplications="Bernoulli equations model several important real-world phenomena. In population dynamics, the logistic equation dP/dt = rP − sP² is a Bernoulli equation with n = 2. This models population growth with a carrying capacity, where growth slows as the population approaches environmental limits. In fluid mechanics, Bernoulli's principle (different from the ODE) relates pressure and velocity, but the differential form of certain flow problems does produce Bernoulli-type ODEs. In pharmacokinetics, drug concentration models with nonlinear clearance rates often follow Bernoulli equations. In electrical engineering, certain nonlinear circuit elements (like tunnel diodes) produce current-voltage relationships that lead to Bernoulli-type differential equations. The equation also appears in heat transfer problems where radiation (proportional to T⁴) competes with conduction, producing equations of the form T' + αT = βT⁴. In economics, the Solow growth model dk/dt = sf(k) − δk with Cobb-Douglas production f(k) = kⁿ yields a Bernoulli equation that describes capital accumulation."
      additionalExamples={[
        { equation: "y' − y = −y³", answer: "y = ±1/√(1 + Ce^(2x))", note: "Bernoulli with n=3: substitute v = y⁻² to linearize" },
        { equation: "y' + (2/x)y = y³/x²", answer: "y = ±x/√(x² + C)", note: "n=3 example with variable coefficients — integrating factor μ = x⁴" },
        { equation: "xy' + y = x²y²", answer: "y = 1/(x + Cx⁻¹)", note: "Divide by xy² first, then substitute v = 1/y" },
      ]}
      faqItems={[
        { question: "What is a Bernoulli equation in differential equations?", answer: "A Bernoulli equation is a first-order ODE of the form y' + P(x)y = Q(x)yⁿ. It's nonlinear when n ≠ 0,1 but can be transformed into a linear equation using the substitution v = y^(1−n)." },
        { question: "How do you solve a Bernoulli equation?", answer: "Substitute v = y^(1−n) to transform it into a linear first-order ODE. Solve the linear ODE using an integrating factor, then back-substitute to find y." },
        { question: "What is the difference between Bernoulli and linear equations?", answer: "A linear first-order ODE has the form y' + P(x)y = Q(x). A Bernoulli equation adds a yⁿ term: y' + P(x)y = Q(x)yⁿ. When n = 0 or 1, the Bernoulli equation reduces to a linear equation." },
        { question: "Can Bernoulli equations have singular solutions?", answer: "Yes. The constant function y = 0 is often a singular solution that is lost when dividing by yⁿ during the substitution process. Always check y = 0 separately." },
        { question: "What is the relationship between Bernoulli and Riccati equations?", answer: "A Riccati equation y' = P(x) + Q(x)y + R(x)y² reduces to a Bernoulli equation when P(x) = 0. Conversely, a Bernoulli equation with n = 2 is a special Riccati equation." },
        { question: "Why is the Bernoulli equation important?", answer: "It demonstrates that nonlinear ODEs can sometimes be solved exactly through clever substitutions. This principle extends to many other nonlinear equations in physics and engineering." },
      ]}
      relatedLinks={[
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
        { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., y' + y/x = x·y² (Bernoulli)" buttonLabel="Solve" />
      }
    />
  );
};

export default BernoulliEquationCalculatorPage;
