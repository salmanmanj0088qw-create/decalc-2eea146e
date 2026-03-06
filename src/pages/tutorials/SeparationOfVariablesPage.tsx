import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const SeparationOfVariablesPage = () => (
  <TutorialPageTemplate
    seoTitle="Separation of Variables — Method, Steps & Examples"
    seoDescription="Learn the separation of variables method for solving differential equations. Step-by-step tutorial with examples showing how to separate, integrate, and solve."
    canonicalPath="/differential-equation-calculator/methods/separation-of-variables/"
    h1="Separation of Variables"
    subtitle="Master the separation of variables technique for solving first-order ODEs and PDEs."
    exampleEquation="dy/dx = y·sin(x)"
    exampleDescription="Solve dy/dx = y·sin(x) by separating variables."
    steps={[
      { number: 1, title: "Separate variables", content: "Move all y terms to one side and x terms to the other.", result: "dy/y = sin(x) dx" },
      { number: 2, title: "Integrate both sides", content: "∫(1/y) dy = ∫sin(x) dx.", result: "ln|y| = −cos(x) + C₁" },
      { number: 3, title: "Solve for y", content: "Exponentiate both sides.", result: "y = Ce^(−cos(x))" },
    ]}
    finalAnswer="y = Ce^(−cos(x))"
    explanationTitle="The Method of Separation of Variables"
    explanationContent={
      <div className="space-y-3">
        <p><strong className="text-foreground">Separation of variables</strong> works when a first-order ODE can be written as g(y)dy = f(x)dx. You integrate both sides independently and solve for y.</p>
        <p>This is usually the first method taught in a differential equations course because it's the most intuitive. It also extends to PDEs, where assuming u(x,t) = X(x)T(t) separates a PDE into ordinary differential equations.</p>
      </div>
    }
    faqItems={[
      { question: "What is separation of variables?", answer: "A method for solving DEs by rewriting them so all x terms (including dx) are on one side and all y terms (including dy) are on the other, then integrating both sides." },
      { question: "When can you use separation of variables?", answer: "When the ODE can be written as dy/dx = f(x)·g(y). If the right side is a product of a function of x alone and a function of y alone, the equation is separable." },
      { question: "Can you use separation of variables for PDEs?", answer: "Yes! For PDEs, assume u(x,t) = X(x)T(t), substitute, and separate into ODEs. This works for the heat, wave, and Laplace equations with appropriate boundary conditions." },
    ]}
    relatedLinks={[
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
      { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
      { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
    ]}
  />
);

export default SeparationOfVariablesPage;
