import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const FirstOrderODESolverPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="First Order ODE Solver — Solve First-Order Differential Equations"
      seoDescription="Free first-order ODE solver. Enter a first-order differential equation and get step-by-step solutions using separation of variables, integrating factors, or exact methods."
      canonicalPath="/differential-equation-calculator/solvers/first-order-ode-solver/"
      h1="First Order ODE Solver"
      subtitle="Solve first-order ordinary differential equations using separation of variables, integrating factors, and exact equation methods."
      exampleEquation="dy/dx = 2xy"
      exampleDescription="Solve the separable first-order ODE dy/dx = 2xy."
      steps={[
        { number: 1, title: "Identify as separable", content: "dy/dx = 2xy can be written as (1/y)dy = 2x dx.", result: "(1/y) dy = 2x dx" },
        { number: 2, title: "Integrate both sides", content: "∫(1/y) dy = ∫2x dx.", result: "ln|y| = x² + C₁" },
        { number: 3, title: "Solve for y", content: "Exponentiate both sides.", result: "y = Ce^(x²)" },
      ]}
      finalAnswer="y = Ce^(x²)"
      explanationTitle="Solving First-Order Ordinary Differential Equations"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">first-order ODE</strong> involves only the first derivative of the unknown function.</p>
          <p>Common solution methods include: <strong className="text-foreground">separation of variables</strong>, <strong className="text-foreground">integrating factors</strong>, <strong className="text-foreground">exact equations</strong>, and <strong className="text-foreground">Bernoulli substitution</strong>.</p>
        </div>
      }
      faqItems={[
        { question: "What is a first-order differential equation?", answer: "A differential equation involving only the first derivative (dy/dx or y')." },
        { question: "What methods solve first-order ODEs?", answer: "Separation of variables, integrating factors, exact equations, Bernoulli substitution, and numerical methods." },
        { question: "What is the difference between first and second order?", answer: "A first-order ODE has only y'. A second-order ODE includes y''." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., dy/dx = 2xy" buttonLabel="Solve" />
      }
    />
  );
};

export default FirstOrderODESolverPage;
