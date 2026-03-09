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
      detailedTheory="Partial derivatives extend the concept of differentiation to functions of multiple variables. For f(x,y), the partial derivative ∂f/∂x is defined as the limit lim(h→0)[f(x+h,y)−f(x,y)]/h, which is simply the ordinary derivative of f with y held fixed. Similarly, ∂f/∂y = lim(h→0)[f(x,y+h)−f(x,y)]/h. Geometrically, ∂f/∂x gives the slope of the surface z = f(x,y) in the x-direction, and ∂f/∂y gives the slope in the y-direction. The gradient vector ∇f = (∂f/∂x, ∂f/∂y) points in the direction of steepest ascent and has magnitude equal to the maximum rate of change. Second-order partial derivatives include ∂²f/∂x² (differentiate twice w.r.t. x), ∂²f/∂y² (twice w.r.t. y), and the mixed partials ∂²f/∂x∂y and ∂²f/∂y∂x. Clairaut's theorem guarantees that if both mixed partials are continuous, they are equal: ∂²f/∂x∂y = ∂²f/∂y∂x. This symmetry is crucial — the exactness test for differential equations (∂M/∂y = ∂N/∂x) is essentially Clairaut's theorem applied to the potential function. The Laplacian ∇²f = ∂²f/∂x² + ∂²f/∂y² appears in virtually every fundamental PDE: Laplace's equation ∇²f = 0 (electrostatics, steady-state heat), the heat equation ∂u/∂t = k∇²u, the wave equation ∂²u/∂t² = c²∇²u, and Schrödinger's equation iℏ∂ψ/∂t = −(ℏ²/2m)∇²ψ + Vψ. The chain rule for partial derivatives handles composite functions: if z = f(x,y) and x = x(s,t), y = y(s,t), then ∂z/∂s = (∂f/∂x)(∂x/∂s) + (∂f/∂y)(∂y/∂s). This multivariable chain rule is essential for coordinate transformations (Cartesian to polar, cylindrical, or spherical coordinates) used throughout physics and engineering."
      commonMistakes={[
        "Not treating the other variable as a constant — ∂/∂x(xy²) = y², not 2xy",
        "Confusing ∂ (partial) with d (ordinary) — use ∂ for multivariable functions, d for single-variable",
        "Forgetting the chain rule for composite functions — ∂/∂x(f(g(x,y))) requires the chain rule",
        "Assuming ∂²f/∂x∂y always equals ∂²f/∂y∂x — this requires continuity of the mixed partials (Clairaut's theorem)",
        "Not recognizing that constants include any variable being held fixed — in ∂f/∂x, both y and any other variable are constants",
        "Confusing the gradient with the derivative — the gradient ∇f is a VECTOR, not a scalar"
      ]}
      proTips={[
        "When computing ∂f/∂x, mentally replace y with a number (like y = 5) to clarify what's constant",
        "The gradient ∇f points in the direction of steepest increase — perpendicular to level curves f = const",
        "For exactness testing: compute ∂M/∂y and ∂N/∂x; equality means the equation M dx + N dy = 0 is exact",
        "Use subscript notation for efficiency: fₓ = ∂f/∂x, fy = ∂f/∂y, fₓy = ∂²f/∂x∂y",
        "The Hessian matrix H = [[fₓₓ, fₓy],[fyx, fyy]] determines whether critical points are maxima, minima, or saddle points",
        "For PDEs, classify using the discriminant of the principal part: B²−4AC determines elliptic, parabolic, or hyperbolic type"
      ]}
      realWorldApplications="Partial derivatives are ubiquitous in science and engineering. In thermodynamics, equations of state relate pressure, volume, and temperature through partial derivatives: (∂P/∂V)_T is the isothermal compressibility. Maxwell relations, derived from the equality of mixed partials, connect measurable quantities to fundamental thermodynamic potentials. In fluid mechanics, the Navier-Stokes equations (which govern all fluid flow) are PDEs involving partial derivatives of velocity, pressure, and density. In electromagnetism, Maxwell's equations — ∇×E = −∂B/∂t and ∇×B = μ₀J + μ₀ε₀∂E/∂t — use partial derivatives and curl (which involves partial derivatives). In economics, partial derivatives give marginal quantities: ∂C/∂q (marginal cost), ∂U/∂x (marginal utility). In machine learning, the gradient ∇L = (∂L/∂w₁, ..., ∂L/∂wₙ) of the loss function drives gradient descent optimization for training neural networks. In finance, the Black-Scholes PDE for option pricing involves partial derivatives with respect to time and underlying asset price. In medical imaging, CT reconstruction and MRI use PDEs (Radon transform inversion) that fundamentally rely on partial derivative theory."
      additionalExamples={[
        { equation: "f(x,y) = eˣcos(y)", answer: "∂f/∂x = eˣcos(y), ∂f/∂y = −eˣsin(y)", note: "Mixed partials: fₓy = −eˣsin(y) = fyx ✓ — satisfies Clairaut's theorem" },
        { equation: "f(x,y,z) = x²yz³", answer: "∂f/∂x = 2xyz³, ∂f/∂y = x²z³, ∂f/∂z = 3x²yz²", note: "Three-variable function — treat the other two as constants for each partial" },
        { equation: "f(r,θ) = r²sin(2θ)", answer: "∂f/∂r = 2r·sin(2θ), ∂f/∂θ = 2r²cos(2θ)", note: "Polar coordinate function — common in physics and engineering" },
      ]}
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
        { question: "What is the gradient vector?", answer: "∇f = (∂f/∂x, ∂f/∂y) points in the direction of steepest ascent of f. Its magnitude gives the maximum rate of change. It's perpendicular to level curves." },
        { question: "What is the Laplacian?", answer: "∇²f = ∂²f/∂x² + ∂²f/∂y² (in 2D). It measures the average deviation of f from its value at a point and appears in the heat, wave, and Laplace equations." },
      ]}
      relatedLinks={[
        { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
        { label: "Implicit Differentiation Tutorial", href: "/differential-equation-calculator/tutorials/implicit-differentiation-partial-derivatives" },
        { label: "PDE Solver", href: "/differential-equation-calculator/solvers/partial-differential-equation-solver" },
        { label: "Exactness Tutorial", href: "/differential-equation-calculator/tutorials/exactness-of-differential-equation" },
      ]}
    />
  );
};

export default PartialDerivativesTutorialPage;
