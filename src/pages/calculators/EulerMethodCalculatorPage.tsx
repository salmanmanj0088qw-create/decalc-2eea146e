import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const EulerMethodCalculatorPage = () => {
  return (
    <CalculatorPageTemplate
      seoTitle="Improved Euler Method Calculator — Heun's Method Step by Step"
      seoDescription="Free improved Euler method (Heun's method) calculator. Numerically solve differential equations with step-by-step computation of each iteration."
      canonicalPath="/differential-equation-calculator/calculators/improved-euler-method-calculator/"
      h1="Improved Euler Method Calculator"
      subtitle="Solve ODEs numerically using the improved Euler method (Heun's method) with step-by-step iterations."
      exampleEquation="y' = x + y,  y(0) = 1,  h = 0.1"
      exampleDescription="Approximate y(0.2) using the improved Euler method with step size h = 0.1."
      steps={[
        { number: 1, title: "Step 1: Predictor (x₀=0, y₀=1)", content: "k₁ = f(0,1) = 0+1 = 1. Predictor: ỹ₁ = 1 + 0.1(1) = 1.1.", result: "k₁ = 1,  ỹ₁ = 1.1" },
        { number: 2, title: "Step 1: Corrector", content: "k₂ = f(0.1, 1.1) = 0.1+1.1 = 1.2. y₁ = 1 + 0.1(1+1.2)/2 = 1 + 0.11 = 1.11.", result: "k₂ = 1.2,  y₁ = 1.11" },
        { number: 3, title: "Step 2: Predictor (x₁=0.1, y₁=1.11)", content: "k₁ = f(0.1, 1.11) = 1.21. ỹ₂ = 1.11 + 0.1(1.21) = 1.231.", result: "k₁ = 1.21,  ỹ₂ = 1.231" },
        { number: 4, title: "Step 2: Corrector", content: "k₂ = f(0.2, 1.231) = 1.431. y₂ = 1.11 + 0.1(1.21+1.431)/2 ≈ 1.2420.", result: "y(0.2) ≈ 1.2420" },
      ]}
      finalAnswer="y(0.2) ≈ 1.2420"
      explanationTitle="What Is the Improved Euler Method?"
      explanationContent={
        <div className="space-y-3">
          <p>The <strong className="text-foreground">improved Euler method</strong> (also called Heun's method) is a second-order numerical method for solving ODEs. It improves on basic Euler's method by using a predictor-corrector approach.</p>
          <p>This makes it <strong className="text-foreground">second-order accurate</strong> (error proportional to h²) compared to Euler's first-order accuracy (error proportional to h).</p>
        </div>
      }
      detailedTheory="The improved Euler method belongs to the family of explicit Runge-Kutta methods and is specifically a second-order method (RK2). The algorithm consists of two stages per step: a predictor and a corrector. Given y' = f(x,y) with current values (xₙ, yₙ), the predictor stage computes k₁ = f(xₙ, yₙ) and estimates ỹₙ₊₁ = yₙ + h·k₁ (this is just one regular Euler step). The corrector stage evaluates k₂ = f(xₙ₊₁, ỹₙ₊₁) and then computes the improved estimate yₙ₊₁ = yₙ + h(k₁ + k₂)/2. The key idea is averaging the slopes at both endpoints of the interval, which cancels out the first-order error term. The local truncation error for basic Euler is O(h²), meaning the global error accumulates to O(h). For the improved Euler method, the local truncation error is O(h³), giving a global error of O(h²). This means halving the step size reduces the error by a factor of 4, compared to only 2 for basic Euler. The method can be derived from the trapezoidal rule for integration: ∫ₐᵇ f(x)dx ≈ (b−a)[f(a)+f(b)]/2. Since we don't know f at the endpoint (it depends on the unknown y), we estimate it using the predictor step. Stability analysis shows that the improved Euler method has a larger stability region than basic Euler for stiff equations, though both are outperformed by implicit methods. The method serves as an excellent introduction to the Runge-Kutta family. The classical fourth-order Runge-Kutta (RK4) method extends this idea to four slope evaluations per step, achieving O(h⁴) accuracy. In practice, RK4 is the workhorse of numerical ODE solving, but understanding Heun's method first builds the conceptual foundation. Adaptive step-size methods like the Dormand-Prince (used in MATLAB's ode45) dynamically adjust h based on error estimates, combining efficiency with accuracy."
      commonMistakes={[
        "Confusing the predictor value ỹ with the final corrected value y — the predictor is temporary",
        "Forgetting to average the two slopes — the corrector uses (k₁ + k₂)/2, not just k₂",
        "Using the wrong function arguments — k₂ must be evaluated at (xₙ₊₁, ỹₙ₊₁), not (xₙ, yₙ)",
        "Mixing up improved Euler (Heun's) with the midpoint method — both are RK2 but with different formulas",
        "Choosing too large a step size — even second-order methods diverge with excessive h",
        "Not checking against the exact solution (when available) to validate step size adequacy"
      ]}
      proTips={[
        "Compare results with basic Euler at the same step size to see the accuracy improvement directly",
        "Use Richardson extrapolation: compute with h and h/2, then combine for even higher accuracy",
        "For homework problems, organize computations in a table with columns for xₙ, yₙ, k₁, ỹ, k₂, yₙ₊₁",
        "The improved Euler method is equivalent to the trapezoidal rule applied to the ODE — this connection helps intuition",
        "For stiff equations, consider implicit methods (backward Euler, Crank-Nicolson) instead",
        "Always verify by halving the step size — if results change significantly, h is too large"
      ]}
      realWorldApplications="Numerical ODE methods like the improved Euler method are indispensable in modern engineering and science. In aerospace, trajectory computations for satellites and rockets rely on numerical integration of equations of motion — the predictor-corrector philosophy of Heun's method is the foundation for more sophisticated integrators used in mission planning software. In weather forecasting, atmospheric models discretize PDEs using methods derived from the same principles, balancing accuracy against computational cost across millions of grid points. In pharmacology, drug concentration models (compartment models) are solved numerically when analytical solutions don't exist for complex multi-drug interactions. In robotics, real-time motion planning requires fast numerical integration of dynamics equations — second-order methods provide the right balance of speed and accuracy for control loop frequencies. In financial mathematics, stochastic differential equations (SDEs) modeling stock prices and interest rates use the Euler-Maruyama method, which extends basic Euler to SDEs, while higher-order methods like Milstein extend the improved Euler concept to stochastic settings."
      additionalExamples={[
        { equation: "y' = −2y, y(0) = 1, h = 0.1", answer: "y(0.1) ≈ 0.82 (exact: e⁻⁰·² ≈ 0.8187)", note: "Linear ODE — improved Euler gives much better accuracy than basic Euler's 0.80" },
        { equation: "y' = y − x², y(0) = 0.5, h = 0.2", answer: "y(0.2) ≈ 0.6280", note: "Nonlinear function of both x and y — predictor-corrector handles this well" },
        { equation: "y' = sin(x)·cos(y), y(0) = 0, h = 0.1", answer: "y(0.1) ≈ 0.00500", note: "Trigonometric ODE — numerical methods essential when no closed form exists" },
      ]}
      faqItems={[
        { question: "What is the improved Euler method?", answer: "A numerical method that predicts y_{n+1} using Euler's method, then corrects using the average of slopes at x_n and x_{n+1}." },
        { question: "How does the improved Euler differ from regular Euler?", answer: "Regular Euler uses the slope at only the start point. Improved Euler averages the slope at the start and end points, achieving second-order accuracy." },
        { question: "Is the improved Euler method the same as Heun's method?", answer: "Yes, the improved Euler method and Heun's method refer to the same algorithm. Both names are widely used in textbooks." },
        { question: "What is the order of accuracy?", answer: "The improved Euler method is second-order: the global error is O(h²). Halving the step size reduces the error by approximately a factor of 4." },
        { question: "When should I use improved Euler vs RK4?", answer: "Use improved Euler for quick estimates or when computational resources are limited. RK4 is preferred when higher accuracy is needed, as it's fourth-order with only twice the computational cost." },
        { question: "Can the improved Euler method handle systems of ODEs?", answer: "Yes — apply the predictor-corrector to each equation simultaneously. The predictor updates all variables, then the corrector refines all of them using the averaged slopes." },
      ]}
      relatedLinks={[
        { label: "General Solution Calculator", href: "/differential-equation-calculator/solvers/general-solution-calculator" },
        { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
        { label: "Slope Field Calculator", href: "/differential-equation-calculator/calculators/slope-field-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., euler method y' = x + y, y(0)=1, h=0.1" buttonLabel="Compute" />
      }
    />
  );
};

export default EulerMethodCalculatorPage;
