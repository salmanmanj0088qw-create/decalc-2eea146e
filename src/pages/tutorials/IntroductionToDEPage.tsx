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
    detailedTheory="Differential equations are equations involving unknown functions and their derivatives. They arise naturally whenever we describe how a quantity changes over time or space. The simplest differential equation, dy/dx = f(x), is solved by direct integration. But most differential equations require specialized techniques. Classification is the first step in solving any DE. By order: the order equals the highest derivative present. A first-order ODE involves only y', while a second-order ODE involves y''. By linearity: a linear DE has the form aₙ(x)y⁽ⁿ⁾ + ... + a₁(x)y' + a₀(x)y = g(x), where the unknown y and its derivatives appear linearly (no products like yy' or powers like y²). Nonlinear DEs are generally much harder to solve. By type: ODEs have one independent variable; PDEs have multiple. The heat equation ∂u/∂t = k∂²u/∂x² is a PDE because u depends on both x and t. By homogeneity: if g(x) = 0 in the linear form above, the equation is homogeneous; otherwise nonhomogeneous. Solutions to nonhomogeneous equations have the structure y = yc + yp (complementary + particular). The Existence and Uniqueness Theorem (Picard-Lindelöf) guarantees that under mild conditions (continuity of f and ∂f/∂y), the initial value problem y' = f(x,y), y(x₀) = y₀ has a unique solution in some neighborhood of x₀. This theorem is foundational — it tells us when solutions exist and when they're unique. Historical development spans centuries: Newton and Leibniz introduced DEs alongside calculus in the 1680s. Euler, Bernoulli, and Lagrange developed systematic solution methods in the 1700s. Fourier's work on heat conduction (1807) launched the theory of PDEs. Today, differential equations remain central to mathematical modeling in every scientific discipline."
    commonMistakes={[
      "Confusing the order of a DE with the degree — order is the highest derivative, degree is its power",
      "Assuming all DEs have closed-form solutions — many require numerical methods or series solutions",
      "Forgetting the constant of integration — the general solution of an nth-order ODE has n arbitrary constants",
      "Misclassifying linear vs nonlinear — y·y' is nonlinear even though y and y' are each first-degree",
      "Not checking initial/boundary conditions — they're essential for finding particular solutions",
      "Assuming techniques for ODEs work directly for PDEs — PDEs require specialized methods"
    ]}
    proTips={[
      "Always classify the DE first: order, linearity, and type determine which solution method to use",
      "For first-order ODEs, try in this order: separable → exact → integrating factor → Bernoulli → Riccati",
      "The superposition principle only works for LINEAR equations — it fails for nonlinear DEs",
      "Phase plane analysis provides qualitative behavior without explicit solutions — invaluable for nonlinear systems",
      "Dimensional analysis can verify solutions: if dy/dx has units of 1/s, then y must have units of time × (dy/dx units)",
      "When stuck on a DE, plot the slope field — it reveals solution behavior even when analytical methods fail"
    ]}
    realWorldApplications="Differential equations are the mathematical backbone of modern science and engineering. In physics, Newton's second law F = ma is the differential equation m·d²x/dt² = F(x,dx/dt,t), governing everything from falling objects to planetary orbits. Maxwell's equations — a system of PDEs — describe all electromagnetic phenomena and underpin modern telecommunications. In engineering, circuit analysis uses DE models (RLC circuits satisfy Ld²q/dt² + Rdq/dt + q/C = E(t)), and control systems use transfer functions derived from DEs. In biology, population dynamics, enzyme kinetics, neural firing patterns, and disease spread (SIR models) are all modeled by differential equations. In economics, the Solow growth model, option pricing (Black-Scholes PDE), and optimal control theory rely heavily on DEs. In medicine, pharmacokinetic models describe drug absorption, distribution, and elimination using compartmental DEs. Even machine learning connects to DEs through neural ODEs, which treat deep networks as continuous dynamical systems."
    additionalExamples={[
      { equation: "y' + 2y = 0", answer: "y = Ce⁻²ˣ", note: "First-order linear homogeneous — exponential decay" },
      { equation: "y'' + 4y = 0", answer: "y = C₁cos(2x) + C₂sin(2x)", note: "Second-order with complex roots — oscillatory solution" },
      { equation: "y' = y² (nonlinear)", answer: "y = −1/(x + C)", note: "Separable nonlinear equation — solution has a vertical asymptote (finite-time blowup)" },
    ]}
    faqItems={[
      { question: "What is a differential equation?", answer: "An equation involving derivatives of an unknown function. For example, dy/dx = 2x asks: what function y(x) has derivative 2x? Answer: y = x² + C." },
      { question: "What is the difference between ODE and PDE?", answer: "An ODE (ordinary DE) has one independent variable. A PDE (partial DE) has multiple independent variables with partial derivatives." },
      { question: "What is the order of a differential equation?", answer: "The order is the highest derivative that appears. y' + y = 0 is first-order. y'' + y = 0 is second-order." },
      { question: "Is differential equations hard?", answer: "Differential equations builds on calculus. With solid integration skills and a systematic approach to classification, most introductory DE courses are manageable." },
      { question: "What is the general solution vs particular solution?", answer: "The general solution contains arbitrary constants (one per order). A particular solution satisfies specific initial or boundary conditions, fixing those constants." },
      { question: "What are the main methods for solving DEs?", answer: "Separation of variables, integrating factors, exact equations, undetermined coefficients, variation of parameters, Laplace transforms, power series, and numerical methods." },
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
