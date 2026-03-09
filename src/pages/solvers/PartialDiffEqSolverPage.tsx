import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const PartialDiffEqSolverPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="Partial Differential Equation Solver — Solve PDEs Step by Step"
      seoDescription="Free partial differential equation solver. Solve common PDEs including heat, wave, and Laplace equations using separation of variables."
      canonicalPath="/differential-equation-calculator/solvers/partial-differential-equation-solver/"
      h1="Partial Differential Equation Solver"
      subtitle="Solve common PDEs using separation of variables, Fourier series, and other analytical methods."
      exampleEquation="∂u/∂t = k·∂²u/∂x² (heat equation)"
      exampleDescription="Solve the heat equation on [0, L] with u(0,t) = u(L,t) = 0 and u(x,0) = sin(πx/L)."
      steps={[
        { number: 1, title: "Assume separable solution", content: "Let u(x,t) = X(x)·T(t).", result: "X·T' = k·X''·T" },
        { number: 2, title: "Separate variables", content: "T'/(kT) = X''/X = −λ.", result: "X'' + λX = 0,  T' + kλT = 0" },
        { number: 3, title: "Solve spatial equation", content: "With BCs X(0) = X(L) = 0: λₙ = (nπ/L)².", result: "Xₙ = sin(nπx/L)" },
        { number: 4, title: "Solve temporal equation", content: "Tₙ = e^(−k(nπ/L)²t).", result: "Tₙ = e^(−k(nπ/L)²t)" },
        { number: 5, title: "Apply initial condition", content: "u(x,0) = sin(πx/L) matches n = 1.", result: "u(x,t) = e^(−k(π/L)²t)·sin(πx/L)" },
      ]}
      finalAnswer="u(x,t) = e^(−k(π/L)²t)·sin(πx/L)"
      explanationTitle="What Is a Partial Differential Equation?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">partial differential equation (PDE)</strong> involves partial derivatives of a function of multiple variables.</p>
          <p><strong className="text-foreground">Separation of variables</strong> is the most common analytical method.</p>
        </div>
      }
      faqItems={[
        { question: "What is the difference between ODE and PDE?", answer: "An ODE has derivatives with respect to one variable. A PDE has partial derivatives with respect to multiple variables." },
        { question: "What is separation of variables for PDEs?", answer: "Assume u(x,t) = X(x)·T(t), substitute into the PDE, and separate into ODEs." },
        { question: "What are the main types of PDEs?", answer: "Heat equation (parabolic), wave equation (hyperbolic), and Laplace's equation (elliptic)." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
        { label: "Power Series Calculator", href: "/differential-equation-calculator/calculators/power-series-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., separation of variables ∂u/∂t = k·∂²u/∂x²" buttonLabel="Solve PDE" />
      }
    />
  );
};

export default PartialDiffEqSolverPage;
