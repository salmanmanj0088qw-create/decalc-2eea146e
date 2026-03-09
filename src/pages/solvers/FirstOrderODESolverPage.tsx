import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const FirstOrderODESolverPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="First Order ODE Solver — Step-by-Step Solutions"
      seoDescription="Free first order ODE solver. Enter any first-order differential equation and get the complete solution with step-by-step work using separation, integrating factors, or exact methods."
      canonicalPath="/differential-equation-calculator/solvers/first-order-ode-solver/"
      h1="First Order ODE Solver"
      subtitle="Solve any first-order ordinary differential equation step by step — separable, linear, exact, Bernoulli, and more."
      exampleEquation="dy/dx = 2xy"
      exampleDescription="Solve the separable first-order ODE dy/dx = 2xy."
      steps={[
        { number: 1, title: "Identify as separable", content: "dy/dx = 2xy can be written as (1/y)dy = 2x dx.", result: "(1/y) dy = 2x dx" },
        { number: 2, title: "Integrate both sides", content: "∫(1/y) dy = ∫2x dx.", result: "ln|y| = x² + C₁" },
        { number: 3, title: "Solve for y", content: "Exponentiate both sides.", result: "y = Ce^(x²)" },
      ]}
      finalAnswer="y = Ce^(x²)"
      explanationTitle="How to Solve First-Order ODEs"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">first-order ODE</strong> involves only the first derivative y' and can be written as y' = f(x,y). The solution method depends on the equation's classification:</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong className="text-foreground">Separable</strong>: y' = g(x)h(y) — separate variables and integrate both sides</li>
            <li><strong className="text-foreground">Linear</strong>: y' + P(x)y = Q(x) — use integrating factor μ = e^(∫P dx)</li>
            <li><strong className="text-foreground">Exact</strong>: M dx + N dy = 0 with ∂M/∂y = ∂N/∂x — find potential function F(x,y)</li>
            <li><strong className="text-foreground">Bernoulli</strong>: y' + Py = Qyⁿ — substitute v = y^(1−n) to linearize</li>
          </ul>
          <p>The Picard-Lindelöf theorem guarantees existence and uniqueness when f and ∂f/∂y are continuous near the initial point.</p>
        </div>
      }
      detailedTheory="First-order ODEs are the foundation of differential equations theory and applied mathematics. The existence and uniqueness theorem (Picard-Lindelöf) states that if f(x,y) and ∂f/∂y are continuous in a rectangle containing (x₀,y₀), then the IVP y' = f(x,y), y(x₀) = y₀ has a unique solution on some interval. Separable equations y' = g(x)h(y) are solved by rewriting as dy/h(y) = g(x)dx and integrating — but equilibrium solutions where h(y₀) = 0 must be checked separately. Linear equations y' + P(x)y = Q(x) are solved systematically by the integrating factor μ = e^(∫P dx), transforming the left side into d/dx[μy]. Exact equations M dx + N dy = 0 satisfy ∂M/∂y = ∂N/∂x and have a potential function F(x,y) = C as their solution. Bernoulli equations y' + Py = Qyⁿ are linearized by substituting v = y^(1−n). Homogeneous equations y' = F(y/x) use v = y/x to produce a separable equation. The qualitative theory — direction fields, phase lines, stability of equilibria — provides insight without explicit solutions. Autonomous equations y' = f(y) are analyzed via phase line diagrams showing equilibria and their stability."
      commonMistakes={[
        "Not classifying the equation before choosing a method — trying separation on a non-separable equation wastes time and leads nowhere",
        "Forgetting equilibrium (singular) solutions when dividing by h(y) in separable equations — always check h(y) = 0 cases separately",
        "Not putting linear equations in standard form y' + Py = Q before computing the integrating factor — the coefficient of y' must be 1",
        "Introducing two constants of integration (one per side) instead of combining into a single constant C",
        "For exact equations, forgetting to check ∂M/∂y = ∂N/∂x before attempting to find F(x,y)",
        "Not verifying solutions by substituting back into the original ODE — this catches computational errors immediately"
      ]}
      proTips={[
        "Classification checklist: (1) Separable? (2) Linear? (3) Exact? (4) Bernoulli? (5) Homogeneous? Try in this order for efficiency",
        "For y' + Py = Q with constant P, the solution is always y = Q/P + Ce^(−Px) — memorize this pattern for speed",
        "Direction fields give qualitative behavior before solving — sketch them for intuition about solution shape",
        "For IVPs, find the general solution first, then apply the initial condition to determine C",
        "Existence of a unique solution is guaranteed by Picard-Lindelöf — always check continuity conditions first",
        "Use substitution v = y/x for equations where f(x,y) = F(y/x) — this reduces to a separable equation in v"
      ]}
      realWorldApplications="First-order ODEs model an enormous range of real-world phenomena across every scientific discipline. In population biology, the logistic equation dP/dt = rP(1 − P/K) models growth with carrying capacity — used in ecology, fisheries management, and epidemiology. Newton's law of cooling dT/dt = −k(T − Tₐ) predicts temperature equilibration, used in forensic science to estimate time of death. First-order reaction kinetics dC/dt = −kC governs radioactive decay, drug metabolism, and chemical reactions. RL and RC circuit equations in electrical engineering are first-order linear ODEs. In finance, continuous compound interest dA/dt = rA + D(t) models investment growth with deposits. Mixing problems in chemical engineering produce linear ODEs solvable by integrating factors. The SIR epidemiological model includes first-order equations for disease spread dynamics."
      additionalExamples={[
        { equation: "dy/dx = xy", answer: "y = Ce^(x²/2)", note: "Separable: dy/y = x dx → ln|y| = x²/2 + C" },
        { equation: "y' − 2y = e^(3x)", answer: "y = e^(3x) + Ce^(2x)", note: "Linear: μ = e^(−2x), integrate e^(−2x)·e^(3x) = e^(x)" },
        { equation: "(2xy+3)dx + (x²−1)dy = 0", answer: "x²y + 3x − y = C", note: "Exact: ∂M/∂y = 2x = ∂N/∂x ✓" },
        { equation: "y' + y = y², y(0) = 1/2", answer: "y = 1/(1 + e^x)", note: "Bernoulli (n=2): v = 1/y gives v' − v = −1" }
      ]}
      faqItems={[
        { question: "What is a first-order differential equation?", answer: "A differential equation involving only the first derivative (dy/dx or y'). The general form is y' = f(x,y)." },
        { question: "What methods solve first-order ODEs?", answer: "Separation of variables, integrating factors, exact equations, Bernoulli substitution, homogeneous substitution (v=y/x), and numerical methods like Euler's." },
        { question: "How do I know if an equation is separable?", answer: "It's separable if you can write it as dy/dx = g(x)·h(y) — the right side factors into a function of x only times a function of y only." },
        { question: "What is an integrating factor?", answer: "For y' + P(x)y = Q(x), the integrating factor μ = e^(∫P dx) transforms the left side into d/dx[μy], making the equation directly integrable." },
        { question: "When does a unique solution exist?", answer: "The Picard-Lindelöf theorem guarantees a unique local solution when f(x,y) and ∂f/∂y are continuous in a neighborhood of the initial point (x₀,y₀)." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., dy/dx = 2xy or y' + 3y = 6" buttonLabel="Solve" />
      }
    />
  );
};

export default FirstOrderODESolverPage;
