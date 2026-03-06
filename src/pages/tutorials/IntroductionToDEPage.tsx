import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const IntroductionToDEPage = () => (
  <TutorialPageTemplate
    seoTitle="Introduction to Differential Equations — Basics & Classification"
    seoDescription="A beginner-friendly introduction to differential equations. Learn what ODEs and PDEs are, their classification by order, linearity, and solution methods."
    canonicalPath="/differential-equation-calculator/tutorials/introduction-to-differential-equations/"
    h1="Introduction to Differential Equations"
    subtitle="A comprehensive beginner's guide to differential equations: what they are, why they matter, and how to classify them."
    exampleEquation="dy/dx = 2x → y = x² + C"
    exampleDescription="Solve the simplest differential equation: dy/dx = 2x."
    steps={[
      { number: 1, title: "Recognize the equation type", content: "dy/dx = 2x is a first-order ODE. It's already separated.", result: "First-order, separable ODE" },
      { number: 2, title: "Integrate both sides", content: "∫dy = ∫2x dx.", result: "y = x² + C" },
      { number: 3, title: "Interpret the solution", content: "The general solution is a family of parabolas y = x² + C, one for each value of C.", result: "Family of parabolas shifted vertically" },
    ]}
    finalAnswer="y = x² + C"
    explanationTitle="What Are Differential Equations?"
    explanationContent={
      <div className="space-y-3">
        <p>A <strong className="text-foreground">differential equation</strong> is an equation that relates a function to its derivatives. They describe how quantities change and are the mathematical language of physics, engineering, biology, and economics.</p>
        <p>Key classifications: <strong className="text-foreground">ODE vs PDE</strong> (one independent variable vs multiple), <strong className="text-foreground">order</strong> (highest derivative), <strong className="text-foreground">linear vs nonlinear</strong>, and <strong className="text-foreground">homogeneous vs nonhomogeneous</strong>.</p>
        <p>Examples: Newton's law F = ma → mx'' = F(x,x',t), population growth dP/dt = rP, radioactive decay dN/dt = −λN, heat diffusion ∂u/∂t = k∂²u/∂x².</p>
      </div>
    }
    faqItems={[
      { question: "What is a differential equation?", answer: "An equation involving derivatives of an unknown function. For example, dy/dx = 2x asks: what function y(x) has derivative 2x? Answer: y = x² + C." },
      { question: "What is the difference between ODE and PDE?", answer: "An ODE (ordinary DE) has one independent variable. A PDE (partial DE) has multiple independent variables with partial derivatives." },
      { question: "What is the order of a differential equation?", answer: "The order is the highest derivative that appears. y' + y = 0 is first-order. y'' + y = 0 is second-order." },
      { question: "Is differential equations hard?", answer: "Differential equations builds on calculus. With solid integration skills and a systematic approach to classification, most introductory DE courses are manageable." },
    ]}
    relatedLinks={[
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Separation of Variables", href: "/differential-equation-calculator/methods/separation-of-variables" },
      { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
    ]}
  />
);

export default IntroductionToDEPage;
