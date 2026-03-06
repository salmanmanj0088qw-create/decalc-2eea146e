import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const PartialDerivativesTutorialPage = () => {
  return (
    <TutorialPageTemplate
      seoTitle="Partial Derivatives — Complete Tutorial with Examples"
      seoDescription="Learn partial derivatives from scratch. This tutorial covers notation, rules, examples, and applications to differential equations. Step-by-step guide."
      canonicalPath="/differential-equation-calculator/tutorials/partial-derivatives-introduction/"
      h1="Partial Derivatives — A Complete Introduction"
      subtitle="Learn what partial derivatives are, how to compute them, and why they're essential for solving partial differential equations."
      exampleEquation="f(x,y) = x²y + 3xy² − 5y"
      exampleDescription="Find all first-order partial derivatives of f(x,y) = x²y + 3xy² − 5y."
      steps={[
        { number: 1, title: "Find ∂f/∂x (differentiate w.r.t. x, treat y as constant)", content: "Apply the power rule to each term containing x, treating y as a constant.", result: "∂f/∂x = 2xy + 3y²" },
        { number: 2, title: "Find ∂f/∂y (differentiate w.r.t. y, treat x as constant)", content: "Apply the power rule to each term containing y, treating x as a constant.", result: "∂f/∂y = x² + 6xy − 5" },
        { number: 3, title: "Verify (optional: find second-order mixed partials)", content: "Check that ∂²f/∂x∂y = ∂²f/∂y∂x (Clairaut's theorem).", result: "∂²f/∂x∂y = 2x + 6y = ∂²f/∂y∂x  ✓" },
      ]}
      finalAnswer="∂f/∂x = 2xy + 3y²,  ∂f/∂y = x² + 6xy − 5"
      explanationTitle="What Are Partial Derivatives?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">partial derivative</strong> measures how a multivariable function changes as one variable changes, while all other variables are held constant. The notation ∂f/∂x means "the rate of change of f with respect to x."</p>
          <p>Partial derivatives are the foundation of <strong className="text-foreground">partial differential equations (PDEs)</strong>, which model phenomena in physics, engineering, and finance — from heat conduction and wave propagation to option pricing.</p>
          <p><strong className="text-foreground">Key rules:</strong></p>
          <ul className="list-disc list-inside space-y-1">
            <li>Treat all other variables as constants when differentiating</li>
            <li>Apply the same differentiation rules (power rule, chain rule, product rule)</li>
            <li>Mixed partials are usually equal (Clairaut's theorem): ∂²f/∂x∂y = ∂²f/∂y∂x</li>
          </ul>
        </div>
      }
      tutorialContent={
        <div className="card-elevated p-6 sm:p-8">
          <h3 className="font-display font-semibold text-foreground mb-3 text-lg">Key Concept</h3>
          <p className="text-muted-foreground text-sm mb-4">
            When computing ∂f/∂x, pretend y is just a number (like 5). Then differentiate normally with respect to x.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="code-block">
              <div className="text-xs text-muted-foreground mb-1">∂/∂x notation</div>
              <div className="text-sm">∂f/∂x = lim(h→0) [f(x+h,y) − f(x,y)] / h</div>
            </div>
            <div className="code-block">
              <div className="text-xs text-muted-foreground mb-1">∂/∂y notation</div>
              <div className="text-sm">∂f/∂y = lim(h→0) [f(x,y+h) − f(x,y)] / h</div>
            </div>
          </div>
        </div>
      }
      faqItems={[
        { question: "What is the difference between a partial derivative and a regular derivative?", answer: "A regular (ordinary) derivative applies to functions of one variable. A partial derivative applies to functions of multiple variables, differentiating with respect to one while holding the others constant." },
        { question: "Why are partial derivatives important for differential equations?", answer: "Partial derivatives are the building blocks of PDEs. The heat equation, wave equation, and Laplace's equation all involve partial derivatives. They also appear when checking if an ODE is exact." },
        { question: "What is Clairaut's theorem?", answer: "Clairaut's theorem states that if the mixed partial derivatives are continuous, then the order of differentiation doesn't matter: ∂²f/∂x∂y = ∂²f/∂y∂x." },
        { question: "How do I find higher-order partial derivatives?", answer: "Simply take the partial derivative again. For ∂²f/∂x², first find ∂f/∂x, then differentiate that result with respect to x again." },
      ]}
      relatedLinks={[
        { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
        { label: "Implicit Differentiation Tutorial", href: "/differential-equation-calculator/tutorials/partial-implicit-differentiation" },
        { label: "PDE Solver", href: "/differential-equation-calculator/solvers/partial-differential-equation-solver" },
        { label: "Derivative of Inverse Functions", href: "/differential-equation-calculator/tutorials/how-to-find-derivative-of-inverse" },
      ]}
    />
  );
};

export default PartialDerivativesTutorialPage;
