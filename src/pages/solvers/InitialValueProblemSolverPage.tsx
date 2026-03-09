import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const InitialValueProblemSolverPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="Initial Value Problem Solver — Solve IVPs Step by Step"
      seoDescription="Free initial value problem calculator. Solve differential equations with given initial conditions to find the particular solution."
      canonicalPath="/differential-equation-calculator/solvers/initial-value-problem-solver/"
      h1="Initial Value Problem Solver"
      subtitle="Solve differential equations with initial conditions to find the unique particular solution."
      exampleEquation="y' = 3y,  y(0) = 2"
      exampleDescription="Solve the IVP y' = 3y with y(0) = 2."
      steps={[
        { number: 1, title: "Separate variables", content: "dy/y = 3 dx.", result: "dy/y = 3 dx" },
        { number: 2, title: "Integrate both sides", content: "ln|y| = 3x + C₁.", result: "ln|y| = 3x + C₁" },
        { number: 3, title: "Solve for y", content: "y = Ce^(3x).", result: "y = Ce^(3x)" },
        { number: 4, title: "Apply initial condition", content: "y(0) = 2: C·e⁰ = 2 → C = 2.", result: "C = 2" },
      ]}
      finalAnswer="y(x) = 2e^(3x)"
      explanationTitle="What Is an Initial Value Problem?"
      explanationContent={
        <div className="space-y-3">
          <p>An <strong className="text-foreground">initial value problem (IVP)</strong> pairs a differential equation with conditions specifying the solution's value (and possibly derivatives) at a single point x₀. For example: y' = f(x,y), y(x₀) = y₀.</p>
          <p>The <strong className="text-foreground">Existence and Uniqueness Theorem</strong> (Picard-Lindelöf) guarantees a unique local solution when f(x,y) and ∂f/∂y are continuous near (x₀, y₀). This theorem is the theoretical backbone of IVP theory.</p>
          <p>IVPs are distinguished from <strong className="text-foreground">boundary value problems (BVPs)</strong>, which specify conditions at two or more points and may have zero, one, or infinitely many solutions.</p>
        </div>
      }
      detailedTheory="Initial value problems are the most common formulation in applications because they model systems evolving from a known starting state. For an nth-order ODE, n initial conditions y(x₀), y'(x₀), ..., y^(n-1)(x₀) are needed to select a unique solution from the general solution family. The Picard-Lindelöf theorem provides both existence (a solution exists on some interval containing x₀) and uniqueness (no two solutions can satisfy the same initial conditions). The proof uses Picard iteration: starting from y₀(x) = y₀, define yₙ₊₁(x) = y₀ + ∫_{x₀}^x f(t, yₙ(t))dt. Under the Lipschitz condition |f(x,y₁) − f(x,y₂)| ≤ L|y₁ − y₂|, this sequence converges uniformly to the unique solution. The maximal interval of existence extends until the solution approaches a singularity or tends to infinity. For linear equations, the interval of existence extends to the entire domain of continuity of the coefficient functions — there are no finite-time blowups. For nonlinear equations, finite-time blowup is possible: y' = y² with y(0) = 1 gives y = 1/(1−x), which blows up at x = 1. Numerical methods (Euler, Runge-Kutta, adaptive methods) approximate IVP solutions when analytical methods fail."
      commonMistakes={[
        "Applying initial conditions before finding the complete general solution — always find y = yc + yp first, then determine constants",
        "Using the wrong number of initial conditions — nth-order ODE requires n conditions: y(x₀), y'(x₀), ..., y^(n-1)(x₀)",
        "Confusing IVPs with BVPs — IVPs specify conditions at one point, BVPs specify conditions at two or more points",
        "Not checking existence conditions — if f(x,y) or ∂f/∂y is discontinuous at the initial point, uniqueness may fail",
        "Forgetting to check the interval of existence — nonlinear solutions may blow up at finite x values",
        "Making arithmetic errors when substituting initial conditions — verify by plugging the particular solution back into the IVP"
      ]}
      proTips={[
        "For y = yc + yp with n constants, the n initial conditions give a system of n linear equations for C₁, ..., Cₙ",
        "Laplace transforms handle IVPs naturally — initial conditions are automatically incorporated during the transform step",
        "For systems X' = AX, X(0) = X₀, the solution is X(t) = e^(At)X₀ — the matrix exponential solves IVPs directly",
        "If analytical methods fail, use numerical methods: Euler for quick estimates, RK4 for accuracy",
        "Always verify: substitute your particular solution back into both the ODE and the initial conditions",
        "For nonlinear IVPs, check whether the solution exists globally or blows up — this has physical implications"
      ]}
      realWorldApplications="Every time-dependent physical system starts from initial conditions, making IVPs ubiquitous in science and engineering. In physics, projectile motion (position and velocity at launch), orbital mechanics (position and velocity at epoch), and quantum state evolution all formulate as IVPs. In engineering, control systems are initialized at operating points, and transient analysis of circuits starts from initial voltages and currents. In medicine, pharmacokinetic models predict drug concentration starting from the initial dose. Population biology models begin from observed initial populations. Weather forecasting initializes atmospheric models from current observations (the 'initial condition problem'). Financial models for option pricing start from current market conditions. The sensitivity of solutions to initial conditions — quantified by Lyapunov exponents — determines whether a system is chaotic (extreme sensitivity) or stable (bounded response to perturbations)."
      additionalExamples={[
        { equation: "y'' + 4y = 0, y(0)=1, y'(0)=0", answer: "y = cos(2x)", note: "General: C₁cos(2x)+C₂sin(2x). ICs: C₁=1, C₂=0" },
        { equation: "y' = y², y(0) = 1", answer: "y = 1/(1−x), x < 1", note: "Solution blows up at x=1 — finite-time singularity" },
        { equation: "y'' − y = 0, y(0)=0, y'(0)=1", answer: "y = sinh(x)", note: "General: C₁eˣ+C₂e^(−x). ICs give sinh(x)=(eˣ−e^(−x))/2" },
      ]}
      faqItems={[
        { question: "What is an initial value problem?", answer: "A differential equation paired with conditions specifying the value of the solution (and possibly its derivatives) at a single point x₀." },
        { question: "What is the difference between IVP and BVP?", answer: "An IVP specifies all conditions at one point (e.g., y(0)=1, y'(0)=2). A BVP specifies conditions at two or more points (e.g., y(0)=1, y(1)=0)." },
        { question: "How many initial conditions are needed?", answer: "The number equals the order of the ODE. First-order needs one condition, second-order needs two (typically y and y' at the same point)." },
        { question: "What does the Existence and Uniqueness Theorem say?", answer: "If f(x,y) and ∂f/∂y are continuous near (x₀,y₀), then the IVP y'=f(x,y), y(x₀)=y₀ has a unique solution on some interval containing x₀." },
        { question: "Can an IVP have no solution or multiple solutions?", answer: "If the existence conditions fail, there may be no solution or multiple solutions. Example: y' = √|y|, y(0) = 0 has infinitely many solutions." },
      ]}
      relatedLinks={[
        { label: "General Solution Calculator", href: "/differential-equation-calculator/solvers/general-solution-calculator" },
        { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
        { label: "Improved Euler Method Calculator", href: "/differential-equation-calculator/calculators/improved-euler-method-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., y' = 3y, y(0) = 2" buttonLabel="Solve IVP" />
      }
    />
  );
};

export default InitialValueProblemSolverPage;
