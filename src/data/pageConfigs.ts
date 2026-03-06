import { FAQItem, SolutionStep, RelatedLink } from "@/components/templates/PageTemplate";

export type PageType = "calculator" | "solver" | "example" | "tutorial" | "method" | "solve";

export interface PageConfig {
  slug: string;
  type: PageType;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  subtitle: string;
  exampleEquation: string;
  exampleDescription: string;
  steps: SolutionStep[];
  finalAnswer: string;
  explanationTitle: string;
  explanationContent: string;
  faqItems: FAQItem[];
  relatedLinks: RelatedLink[];
  /** Primary keyword(s) targeted by this page */
  keywords: string[];
}

/** Helper to build canonical path from type + slug */
export const getCanonicalPath = (type: PageType, slug: string) => {
  const prefix = "/differential-equation-calculator";
  switch (type) {
    case "calculator": return `${prefix}/calculators/${slug}`;
    case "solver": return `${prefix}/solvers/${slug}`;
    case "example": return `${prefix}/examples/${slug}`;
    case "tutorial": return `${prefix}/tutorials/${slug}`;
    case "method": return `${prefix}/methods/${slug}`;
    case "solve": return `${prefix}/solve/${slug}`;
  }
};

const mainCalcLink: RelatedLink = { label: "Differential Equation Calculator", href: "/differential-equation-calculator" };

// ======================================================================
// CALCULATOR PAGES (20)
// ======================================================================
export const calculatorPages: PageConfig[] = [
  {
    slug: "characteristic-equation-calculator",
    type: "calculator",
    keywords: ["characteristic equation calculator", "characteristic equation", "auxiliary equation"],
    seoTitle: "Characteristic Equation Calculator — Free Step-by-Step Solver",
    seoDescription: "Find the characteristic equation of a differential equation. Get roots, solution type, and general solution with full step-by-step work.",
    h1: "Characteristic Equation Calculator",
    subtitle: "Convert any linear ODE with constant coefficients into its characteristic polynomial and solve for roots instantly.",
    exampleEquation: "y'' - 5y' + 6y = 0",
    exampleDescription: "Find the characteristic equation and solve for the general solution.",
    steps: [
      { number: 1, title: "Write the characteristic equation", content: "Replace y'' with r², y' with r, y with 1.", result: "r² - 5r + 6 = 0" },
      { number: 2, title: "Factor the polynomial", content: "Find two numbers that multiply to 6 and add to -5.", result: "(r - 2)(r - 3) = 0" },
      { number: 3, title: "Find the roots", content: "Set each factor equal to zero.", result: "r₁ = 2, r₂ = 3" },
      { number: 4, title: "Write the general solution", content: "Distinct real roots give y = C₁e^(r₁x) + C₂e^(r₂x).", result: "y(x) = C₁e²ˣ + C₂e³ˣ" },
    ],
    finalAnswer: "y(x) = C₁e²ˣ + C₂e³ˣ",
    explanationTitle: "What Is a Characteristic Equation?",
    explanationContent: "The characteristic equation (also called the auxiliary equation) is a polynomial equation obtained from a linear ODE with constant coefficients by replacing each derivative with a power of r. For a second-order ODE ay'' + by' + cy = 0, the characteristic equation is ar² + br + c = 0. The roots of this polynomial determine the form of the general solution: distinct real roots give exponentials, repeated roots give exponentials with polynomial multipliers, and complex roots give oscillatory solutions with sines and cosines.",
    faqItems: [
      { question: "How do you find the characteristic equation of a differential equation?", answer: "Replace y with 1, y' with r, y'' with r², y''' with r³, etc. The resulting polynomial in r is the characteristic equation." },
      { question: "What if the characteristic equation has complex roots?", answer: "Complex roots α ± βi give solutions of the form e^(αx)(C₁cos(βx) + C₂sin(βx))." },
      { question: "What is the characteristic equation used for?", answer: "It converts a differential equation problem into an algebra problem, making it easier to find the general solution." },
    ],
    relatedLinks: [
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "laplace-transform-calculator",
    type: "calculator",
    keywords: ["laplace transform calculator", "laplace calculator", "inverse laplace transform calculator"],
    seoTitle: "Laplace Transform Calculator — Free Step-by-Step Solutions",
    seoDescription: "Compute Laplace transforms and inverse Laplace transforms step by step. Solve differential equations using the Laplace method for free.",
    h1: "Laplace Transform Calculator",
    subtitle: "Transform differential equations into algebraic equations using Laplace transforms, with detailed step-by-step solutions.",
    exampleEquation: "L{e^(3t)} = ?",
    exampleDescription: "Find the Laplace transform of e^(3t).",
    steps: [
      { number: 1, title: "Apply the Laplace transform definition", content: "Use the formula L{e^(at)} = 1/(s - a).", result: "L{e^(3t)} = 1/(s - 3)" },
      { number: 2, title: "State the region of convergence", content: "The transform converges for s > a.", result: "Valid for s > 3" },
    ],
    finalAnswer: "L{e^(3t)} = 1/(s - 3), s > 3",
    explanationTitle: "What Is the Laplace Transform?",
    explanationContent: "The Laplace transform converts a function of time f(t) into a function of complex frequency F(s) = ∫₀^∞ e^(-st)f(t)dt. This is extremely useful for solving linear ODEs with constant coefficients, especially initial value problems. The transform converts derivatives into algebraic operations: L{f'(t)} = sF(s) - f(0), making differential equations into algebraic equations that can be solved using partial fractions and then inverted back to the time domain.",
    faqItems: [
      { question: "What is the Laplace transform used for?", answer: "It transforms differential equations into algebraic equations, which are much easier to solve. It's widely used in engineering, physics, and control theory." },
      { question: "How do you find the inverse Laplace transform?", answer: "Use partial fraction decomposition to break F(s) into simple terms, then apply known inverse transform formulas to each term." },
      { question: "What is the Laplace transform of a derivative?", answer: "L{f'(t)} = sF(s) - f(0). For the second derivative: L{f''(t)} = s²F(s) - sf(0) - f'(0)." },
    ],
    relatedLinks: [
      { label: "Laplace Transform Tutorial", href: "/differential-equation-calculator/tutorials/laplace-transform" },
      { label: "Initial Value Problem Solver", href: "/differential-equation-calculator/solvers/initial-value-problem-solver" },
      mainCalcLink,
    ],
  },
  {
    slug: "wronskian-calculator",
    type: "calculator",
    keywords: ["wronskian calculator", "wronskian", "wronskian determinant"],
    seoTitle: "Wronskian Calculator — Test Linear Independence of Solutions",
    seoDescription: "Calculate the Wronskian determinant to test linear independence of solutions. Free step-by-step Wronskian computation.",
    h1: "Wronskian Calculator",
    subtitle: "Compute the Wronskian determinant to verify linear independence of solutions to differential equations.",
    exampleEquation: "W(e^x, e^(2x))",
    exampleDescription: "Compute the Wronskian of y₁ = eˣ and y₂ = e²ˣ.",
    steps: [
      { number: 1, title: "Set up the Wronskian matrix", content: "W = |y₁  y₂| / |y₁' y₂'|", result: "W = |eˣ   e²ˣ| / |eˣ  2e²ˣ|" },
      { number: 2, title: "Compute the determinant", content: "W = y₁·y₂' - y₂·y₁'", result: "W = eˣ·2e²ˣ - e²ˣ·eˣ = 2e³ˣ - e³ˣ" },
      { number: 3, title: "Simplify", content: "Factor the common term.", result: "W = e³ˣ" },
      { number: 4, title: "Interpret the result", content: "Since W ≠ 0, the solutions are linearly independent.", result: "y₁ and y₂ form a fundamental set of solutions" },
    ],
    finalAnswer: "W(eˣ, e²ˣ) = e³ˣ ≠ 0 → Linearly independent",
    explanationTitle: "What Is the Wronskian?",
    explanationContent: "The Wronskian is a determinant used to test whether a set of solutions to a differential equation are linearly independent. For two functions y₁ and y₂, the Wronskian is W(y₁, y₂) = y₁y₂' - y₂y₁'. If W ≠ 0 at some point, the functions are linearly independent and form a fundamental set of solutions. The Wronskian is also used in the variation of parameters method to find particular solutions to nonhomogeneous equations.",
    faqItems: [
      { question: "What does a Wronskian of zero mean?", answer: "If the Wronskian is zero everywhere, the functions might be linearly dependent. However, a zero Wronskian does not always guarantee dependence." },
      { question: "How is the Wronskian used in variation of parameters?", answer: "The Wronskian appears in the denominators of the variation of parameters formulas: u₁' = -y₂g(x)/W and u₂' = y₁g(x)/W." },
    ],
    relatedLinks: [
      { label: "Variation of Parameters", href: "/differential-equation-calculator/methods/variation-of-parameters" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      mainCalcLink,
    ],
  },
  {
    slug: "separable-equation-calculator",
    type: "calculator",
    keywords: ["separable equation calculator", "separable differential equation calculator", "separable equations"],
    seoTitle: "Separable Equation Calculator — Solve Separable DEs Step by Step",
    seoDescription: "Solve separable differential equations step by step. Separate variables, integrate both sides, and get the general solution instantly.",
    h1: "Separable Equation Calculator",
    subtitle: "Solve separable differential equations by separating variables and integrating both sides.",
    exampleEquation: "dy/dx = xy",
    exampleDescription: "Solve the separable equation dy/dx = xy.",
    steps: [
      { number: 1, title: "Separate variables", content: "Move all y terms to one side and x terms to the other.", result: "dy/y = x dx" },
      { number: 2, title: "Integrate both sides", content: "Integrate the left side with respect to y and the right side with respect to x.", result: "∫(1/y)dy = ∫x dx → ln|y| = x²/2 + C" },
      { number: 3, title: "Solve for y", content: "Exponentiate both sides.", result: "y = Ae^(x²/2) where A = ±e^C" },
    ],
    finalAnswer: "y = Ae^(x²/2)",
    explanationTitle: "What Is a Separable Differential Equation?",
    explanationContent: "A separable differential equation is one that can be written in the form dy/dx = f(x)g(y), where the right-hand side is a product of a function of x alone and a function of y alone. To solve it, you separate the variables: dy/g(y) = f(x)dx, then integrate both sides. Separable equations are the simplest class of ODEs and are often the first type students learn to solve. Many important equations in physics and biology are separable, including population growth models and Newton's law of cooling.",
    faqItems: [
      { question: "How do you know if a differential equation is separable?", answer: "A DE is separable if you can write dy/dx as a product f(x)·g(y). If the variables can be completely separated to different sides, it's separable." },
      { question: "What is the difference between separable and linear equations?", answer: "Separable equations can be split into f(x)dx = g(y)dy. Linear first-order equations have the form y' + P(x)y = Q(x). Some equations are both separable and linear." },
      { question: "Can all first-order ODEs be solved by separation of variables?", answer: "No. Only equations where the right-hand side factors as f(x)·g(y) are separable. Non-separable equations require other methods like integrating factors." },
    ],
    relatedLinks: [
      { label: "Separation of Variables Method", href: "/differential-equation-calculator/methods/separation-of-variables" },
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "homogeneous-equation-calculator",
    type: "calculator",
    keywords: ["homogeneous equation calculator", "homogeneous differential equation", "homogeneous ode"],
    seoTitle: "Homogeneous Equation Calculator — Solve Homogeneous DEs Free",
    seoDescription: "Solve homogeneous differential equations step by step. Use substitution v = y/x to reduce and solve homogeneous ODEs.",
    h1: "Homogeneous Equation Calculator",
    subtitle: "Solve homogeneous differential equations using the substitution y = vx with step-by-step solutions.",
    exampleEquation: "dy/dx = (x + y)/x",
    exampleDescription: "Solve the homogeneous equation dy/dx = (x + y)/x.",
    steps: [
      { number: 1, title: "Verify homogeneity", content: "Check if f(tx, ty) = f(x, y). Here (tx + ty)/(tx) = (x+y)/x ✓", result: "The equation is homogeneous of degree 0" },
      { number: 2, title: "Substitute y = vx", content: "Let y = vx, so dy/dx = v + x(dv/dx).", result: "v + x(dv/dx) = (x + vx)/x = 1 + v" },
      { number: 3, title: "Simplify and separate", content: "Subtract v from both sides.", result: "x(dv/dx) = 1 → dv = dx/x" },
      { number: 4, title: "Integrate", content: "Integrate both sides.", result: "v = ln|x| + C → y/x = ln|x| + C" },
    ],
    finalAnswer: "y = x(ln|x| + C)",
    explanationTitle: "What Is a Homogeneous Differential Equation?",
    explanationContent: "A first-order ODE dy/dx = f(x,y) is homogeneous if f(tx, ty) = f(x, y) for all t. This means the right side depends only on the ratio y/x. The standard method uses the substitution v = y/x (or y = vx), which transforms the equation into a separable equation in v and x. Don't confuse this with 'homogeneous linear equations' (where the right side equals zero) — they're different concepts despite sharing the name.",
    faqItems: [
      { question: "How do you test if an equation is homogeneous?", answer: "Replace x with tx and y with ty. If the equation simplifies back to the original (the t's cancel), it's homogeneous." },
      { question: "What substitution do you use for homogeneous equations?", answer: "Use y = vx where v is a new variable. Then dy/dx = v + x(dv/dx). This converts the homogeneous equation into a separable equation." },
    ],
    relatedLinks: [
      { label: "Separable Equation Calculator", href: "/differential-equation-calculator/calculators/separable-equation-calculator" },
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      mainCalcLink,
    ],
  },
  {
    slug: "linear-ode-calculator",
    type: "calculator",
    keywords: ["linear ode calculator", "linear differential equation calculator", "first order linear ode"],
    seoTitle: "Linear ODE Calculator — Solve First-Order Linear DEs Free",
    seoDescription: "Solve first-order linear differential equations y' + P(x)y = Q(x) step by step using integrating factors. Free online calculator.",
    h1: "Linear ODE Calculator",
    subtitle: "Solve first-order linear differential equations y' + P(x)y = Q(x) using the integrating factor method.",
    exampleEquation: "y' + 2y = e^(-x)",
    exampleDescription: "Solve the first-order linear ODE y' + 2y = e^(-x).",
    steps: [
      { number: 1, title: "Identify P(x) and Q(x)", content: "Compare with standard form y' + P(x)y = Q(x).", result: "P(x) = 2, Q(x) = e^(-x)" },
      { number: 2, title: "Find the integrating factor", content: "μ(x) = e^(∫P(x)dx) = e^(∫2dx).", result: "μ(x) = e^(2x)" },
      { number: 3, title: "Multiply both sides by μ(x)", content: "d/dx[e^(2x)·y] = e^(2x)·e^(-x) = e^x.", result: "d/dx[e^(2x)·y] = e^x" },
      { number: 4, title: "Integrate and solve", content: "e^(2x)·y = ∫e^x dx = e^x + C.", result: "y = e^(-x) + Ce^(-2x)" },
    ],
    finalAnswer: "y = e^(-x) + Ce^(-2x)",
    explanationTitle: "How to Solve First-Order Linear ODEs",
    explanationContent: "A first-order linear ODE has the form y' + P(x)y = Q(x). The solution method uses an integrating factor μ(x) = e^(∫P(x)dx). Multiplying the entire equation by μ converts the left side into the derivative of μ·y, allowing direct integration. The general solution is y = (1/μ)∫μQ(x)dx + C/μ. This method always works for first-order linear equations, making it one of the most powerful techniques in differential equations.",
    faqItems: [
      { question: "What makes a differential equation linear?", answer: "A DE is linear if y and its derivatives appear only to the first power and are not multiplied together. For example, y' + 2y = x is linear; y·y' = x is nonlinear." },
      { question: "What is an integrating factor?", answer: "An integrating factor is a function μ(x) that, when multiplied through an equation, makes the left side an exact derivative. For y' + P(x)y = Q(x), μ(x) = e^(∫P(x)dx)." },
    ],
    relatedLinks: [
      { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      mainCalcLink,
    ],
  },
  {
    slug: "equilibrium-solution-calculator",
    type: "calculator",
    keywords: ["equilibrium solution calculator", "equilibrium solution differential equation", "equilibrium solutions", "equilibrium points ode"],
    seoTitle: "Equilibrium Solution Calculator — Find Critical Points of DEs",
    seoDescription: "Find equilibrium solutions and critical points of autonomous differential equations. Determine stability with step-by-step analysis.",
    h1: "Equilibrium Solution Calculator",
    subtitle: "Find and classify equilibrium solutions (critical points) of autonomous differential equations.",
    exampleEquation: "dy/dt = y(3 - y)",
    exampleDescription: "Find and classify the equilibrium solutions of dy/dt = y(3 - y).",
    steps: [
      { number: 1, title: "Set dy/dt = 0", content: "Equilibrium solutions occur where the derivative equals zero.", result: "y(3 - y) = 0" },
      { number: 2, title: "Solve for y", content: "Factor and find all solutions.", result: "y = 0 or y = 3" },
      { number: 3, title: "Classify stability", content: "Check the sign of f'(y) at each equilibrium. f'(y) = 3 - 2y.", result: "f'(0) = 3 > 0 → unstable; f'(3) = -3 < 0 → stable" },
    ],
    finalAnswer: "y = 0 (unstable), y = 3 (stable, asymptotically stable)",
    explanationTitle: "What Are Equilibrium Solutions?",
    explanationContent: "An equilibrium solution (also called a critical point or steady state) of an autonomous DE dy/dt = f(y) is a constant solution y = y₀ where f(y₀) = 0. At these points, the system is in balance and the solution doesn't change over time. Equilibrium solutions can be stable (nearby solutions converge to them), unstable (nearby solutions diverge), or semi-stable. Classifying stability is crucial in applications like population dynamics, circuit analysis, and chemical kinetics.",
    faqItems: [
      { question: "How do you find equilibrium solutions?", answer: "Set the right-hand side of dy/dt = f(y) equal to zero and solve for y. Each solution y₀ is an equilibrium." },
      { question: "What is a stable vs unstable equilibrium?", answer: "A stable equilibrium attracts nearby solutions. An unstable equilibrium repels them. Check the sign of f'(y) at the equilibrium: negative means stable, positive means unstable." },
      { question: "What is an autonomous differential equation?", answer: "An autonomous DE has the form dy/dt = f(y) — the right side depends only on y, not explicitly on t. This makes analysis of equilibria particularly clean." },
    ],
    relatedLinks: [
      { label: "Slope Field Calculator", href: "/differential-equation-calculator/calculators/slope-field-calculator" },
      { label: "Logistic Growth Equation", href: "/differential-equation-calculator/tutorials/logistic-growth-equation" },
      { label: "Population Growth DE", href: "/differential-equation-calculator/tutorials/population-growth-differential-equation" },
      mainCalcLink,
    ],
  },
  {
    slug: "exact-equation-calculator",
    type: "calculator",
    keywords: ["exact equation calculator", "exact differential equation calculator", "test for exactness"],
    seoTitle: "Exact Equation Calculator — Test & Solve Exact DEs Step by Step",
    seoDescription: "Test differential equations for exactness and solve them step by step. Find potential functions for M(x,y)dx + N(x,y)dy = 0.",
    h1: "Exact Equation Calculator",
    subtitle: "Test for exactness and solve exact differential equations M(x,y)dx + N(x,y)dy = 0.",
    exampleEquation: "(2xy + 3)dx + (x² + 4y)dy = 0",
    exampleDescription: "Test for exactness and solve (2xy + 3)dx + (x² + 4y)dy = 0.",
    steps: [
      { number: 1, title: "Identify M and N", content: "M(x,y) = 2xy + 3, N(x,y) = x² + 4y.", result: "M = 2xy + 3, N = x² + 4y" },
      { number: 2, title: "Test for exactness", content: "Check if ∂M/∂y = ∂N/∂x.", result: "∂M/∂y = 2x, ∂N/∂x = 2x → Exact ✓" },
      { number: 3, title: "Find potential function F", content: "F = ∫M dx = ∫(2xy + 3)dx = x²y + 3x + g(y).", result: "F = x²y + 3x + g(y)" },
      { number: 4, title: "Determine g(y)", content: "∂F/∂y = x² + g'(y) = N = x² + 4y, so g'(y) = 4y, g(y) = 2y².", result: "g(y) = 2y²" },
      { number: 5, title: "Write the solution", content: "The implicit solution is F(x,y) = C.", result: "x²y + 3x + 2y² = C" },
    ],
    finalAnswer: "x²y + 3x + 2y² = C",
    explanationTitle: "What Is an Exact Differential Equation?",
    explanationContent: "An exact differential equation M(x,y)dx + N(x,y)dy = 0 is one where the left side is the total differential of some function F(x,y), meaning ∂F/∂x = M and ∂F/∂y = N. The test for exactness is ∂M/∂y = ∂N/∂x. When exact, the solution is the implicit equation F(x,y) = C, found by integrating M with respect to x (or N with respect to y) and matching cross-partial terms.",
    faqItems: [
      { question: "How do you test if an equation is exact?", answer: "Compute ∂M/∂y and ∂N/∂x. If they are equal, the equation is exact." },
      { question: "What if the equation is not exact?", answer: "You may be able to find an integrating factor that makes it exact. Common integrating factors depend on x only, y only, or xy." },
    ],
    relatedLinks: [
      { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
      { label: "Exactness Tutorial", href: "/differential-equation-calculator/tutorials/exactness-of-differential-equation" },
      { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
      mainCalcLink,
    ],
  },
];

// ======================================================================
// SOLVER PAGES (additional)
// ======================================================================
export const solverPages: PageConfig[] = [
  {
    slug: "bernoulli-equation-solver",
    type: "solver",
    keywords: ["bernoulli equation solver", "solve bernoulli differential equation", "bernoulli ode"],
    seoTitle: "Bernoulli Equation Solver — Solve Bernoulli DEs Step by Step",
    seoDescription: "Solve Bernoulli differential equations y' + P(x)y = Q(x)yⁿ using substitution. Free step-by-step solver.",
    h1: "Bernoulli Equation Solver",
    subtitle: "Solve Bernoulli differential equations y' + P(x)y = Q(x)yⁿ by reducing to a linear ODE.",
    exampleEquation: "y' + y = y²",
    exampleDescription: "Solve the Bernoulli equation y' + y = y² (n = 2).",
    steps: [
      { number: 1, title: "Identify Bernoulli form", content: "y' + P(x)y = Q(x)yⁿ with P=1, Q=1, n=2.", result: "n = 2 → substitution v = y^(1-n) = y^(-1) = 1/y" },
      { number: 2, title: "Apply substitution", content: "v = 1/y → v' = -y'/y². Divide original by y²: y'/y² + 1/y = 1.", result: "-v' + v = 1 → v' - v = -1" },
      { number: 3, title: "Solve linear ODE", content: "Integrating factor: μ = e^(-x).", result: "d/dx[e^(-x)v] = -e^(-x) → e^(-x)v = e^(-x) + C" },
      { number: 4, title: "Back-substitute", content: "v = 1 + Ce^x → 1/y = 1 + Ce^x.", result: "y = 1/(1 + Ce^x)" },
    ],
    finalAnswer: "y = 1/(1 + Ce^x)",
    explanationTitle: "What Is a Bernoulli Differential Equation?",
    explanationContent: "A Bernoulli equation has the form y' + P(x)y = Q(x)yⁿ where n ≠ 0, 1. It's nonlinear because of the yⁿ term, but the clever substitution v = y^(1-n) transforms it into a first-order linear ODE that can be solved with an integrating factor. When n = 0 it's already linear; when n = 1 it's separable. The Bernoulli equation appears in fluid dynamics, population models, and many engineering applications.",
    faqItems: [
      { question: "What substitution do you use for Bernoulli equations?", answer: "Use v = y^(1-n). For example, if n = 2, use v = y^(-1) = 1/y. If n = 3, use v = y^(-2)." },
      { question: "Is a Bernoulli equation linear or nonlinear?", answer: "It's nonlinear due to the yⁿ term, but it can be transformed into a linear equation using the Bernoulli substitution." },
    ],
    relatedLinks: [
      { label: "Bernoulli Equation Calculator", href: "/differential-equation-calculator/calculators/bernoulli-equation-calculator" },
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      mainCalcLink,
    ],
  },
  {
    slug: "homogeneous-ode-solver",
    type: "solver",
    keywords: ["homogeneous ode solver", "homogeneous differential equation solver", "solve homogeneous de"],
    seoTitle: "Homogeneous ODE Solver — Free Step-by-Step Solutions",
    seoDescription: "Solve homogeneous ordinary differential equations step by step. Handles both first-order homogeneous substitution and higher-order homogeneous linear ODEs.",
    h1: "Homogeneous ODE Solver",
    subtitle: "Solve homogeneous differential equations using appropriate substitutions and methods.",
    exampleEquation: "y'' + 4y' + 4y = 0",
    exampleDescription: "Solve the second-order homogeneous ODE with repeated roots.",
    steps: [
      { number: 1, title: "Write the characteristic equation", content: "Replace derivatives with powers of r.", result: "r² + 4r + 4 = 0" },
      { number: 2, title: "Factor", content: "This is a perfect square.", result: "(r + 2)² = 0 → r = -2 (repeated root)" },
      { number: 3, title: "Write the general solution", content: "For repeated root r, y = (C₁ + C₂x)e^(rx).", result: "y = (C₁ + C₂x)e^(-2x)" },
    ],
    finalAnswer: "y = (C₁ + C₂x)e^(-2x)",
    explanationTitle: "Solving Homogeneous Linear ODEs",
    explanationContent: "A homogeneous linear ODE with constant coefficients has the form aₙy⁽ⁿ⁾ + ... + a₁y' + a₀y = 0. The characteristic equation gives roots that determine the solution form. Distinct real roots r₁, r₂ give y = C₁e^(r₁x) + C₂e^(r₂x). A repeated root r with multiplicity k gives terms e^(rx), xe^(rx), ..., x^(k-1)e^(rx). Complex conjugate roots α ± βi give e^(αx)(C₁cos(βx) + C₂sin(βx)).",
    faqItems: [
      { question: "What happens when the characteristic equation has repeated roots?", answer: "For a root r repeated k times, the solution includes e^(rx), xe^(rx), x²e^(rx), ..., x^(k-1)e^(rx)." },
      { question: "What is a homogeneous linear ODE?", answer: "It's a linear ODE where the right-hand side equals zero: aₙy⁽ⁿ⁾ + ... + a₁y' + a₀y = 0." },
    ],
    relatedLinks: [
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Characteristic Equation Calculator", href: "/differential-equation-calculator/calculators/characteristic-equation-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "separable-equation-solver",
    type: "solver",
    keywords: ["separable equation solver", "separable de solver", "solve separable differential equation"],
    seoTitle: "Separable Equation Solver — Solve Separable DEs Instantly",
    seoDescription: "Solve separable differential equations dy/dx = f(x)g(y) by separating variables and integrating. Free step-by-step solutions.",
    h1: "Separable Equation Solver",
    subtitle: "Enter your separable differential equation and get the complete solution with separation and integration steps.",
    exampleEquation: "dy/dx = y·cos(x)",
    exampleDescription: "Solve the separable equation dy/dx = y·cos(x).",
    steps: [
      { number: 1, title: "Separate variables", content: "Divide both sides by y, multiply both sides by dx.", result: "dy/y = cos(x)dx" },
      { number: 2, title: "Integrate both sides", content: "∫(1/y)dy = ∫cos(x)dx.", result: "ln|y| = sin(x) + C" },
      { number: 3, title: "Solve for y", content: "Exponentiate both sides.", result: "y = Ae^(sin(x)) where A = ±e^C" },
    ],
    finalAnswer: "y = Ae^(sin(x))",
    explanationTitle: "How to Solve Separable Equations",
    explanationContent: "A separable equation dy/dx = f(x)g(y) is solved by moving all y terms to one side and all x terms to the other: dy/g(y) = f(x)dx. Then integrate both sides independently. The left side becomes an integral in y, the right side an integral in x. Finally, solve for y if possible. Always check for constant solutions where g(y) = 0, as these may be lost when dividing by g(y).",
    faqItems: [
      { question: "What are singular solutions in separable equations?", answer: "When you divide by g(y), you lose solutions where g(y₀) = 0. These constant solutions y = y₀ are called singular solutions and should be checked separately." },
    ],
    relatedLinks: [
      { label: "Separation of Variables Method", href: "/differential-equation-calculator/methods/separation-of-variables" },
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      mainCalcLink,
    ],
  },
];

// ======================================================================
// EXAMPLE PAGES (additional)
// ======================================================================
export const examplePages: PageConfig[] = [
  {
    slug: "solve-y-prime-equals-2x",
    type: "example",
    keywords: ["solve y'=2x", "dy/dx = 2x", "simplest differential equation example"],
    seoTitle: "Solve y' = 2x — Step-by-Step Differential Equation Example",
    seoDescription: "Step-by-step solution to the differential equation dy/dx = 2x. Learn how to integrate and find the general solution y = x² + C.",
    h1: "Solve y' = 2x — Worked Example",
    subtitle: "A beginner-friendly example showing how to solve the simplest type of differential equation by direct integration.",
    exampleEquation: "dy/dx = 2x",
    exampleDescription: "Find the general solution of dy/dx = 2x.",
    steps: [
      { number: 1, title: "Recognize the equation type", content: "This is a directly integrable equation — y' equals a function of x only.", result: "dy/dx = 2x → dy = 2x dx" },
      { number: 2, title: "Integrate both sides", content: "∫dy = ∫2x dx.", result: "y = x² + C" },
    ],
    finalAnswer: "y = x² + C",
    explanationTitle: "Direct Integration of Differential Equations",
    explanationContent: "When a differential equation has the form dy/dx = f(x), the solution is found by direct integration: y = ∫f(x)dx + C. This is the simplest class of DEs. The constant C represents the family of solution curves — each value of C gives a different parabola shifted vertically. An initial condition like y(0) = 1 would determine C = 1, giving the particular solution y = x² + 1.",
    faqItems: [
      { question: "Why is there a constant C in the answer?", answer: "The constant of integration C appears because antiderivatives are only determined up to a constant. Each value of C gives a different solution curve." },
      { question: "How do you find the particular solution?", answer: "Apply an initial condition. For example, if y(0) = 3, then 3 = 0² + C, so C = 3, giving y = x² + 3." },
    ],
    relatedLinks: [
      { label: "Anti-Derivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator" },
      { label: "Introduction to DEs", href: "/differential-equation-calculator/tutorials/introduction-to-differential-equations" },
      mainCalcLink,
    ],
  },
  {
    slug: "spring-mass-differential-equation",
    type: "example",
    keywords: ["spring mass differential equation", "spring mass system ode", "simple harmonic oscillator de"],
    seoTitle: "Spring-Mass Differential Equation — Solved Example",
    seoDescription: "Solve the spring-mass system my'' + ky = 0 step by step. Find the characteristic equation and general solution involving sine and cosine.",
    h1: "Spring-Mass System Differential Equation",
    subtitle: "Model a spring-mass system as a second-order ODE and solve it to find oscillatory motion.",
    exampleEquation: "y'' + 9y = 0",
    exampleDescription: "Solve y'' + 9y = 0 (spring constant k=9, mass m=1).",
    steps: [
      { number: 1, title: "Write the characteristic equation", content: "Replace y'' with r², y with 1.", result: "r² + 9 = 0" },
      { number: 2, title: "Solve for r", content: "r² = -9.", result: "r = ±3i (complex roots)" },
      { number: 3, title: "Write the general solution", content: "Complex roots ±βi give y = C₁cos(βx) + C₂sin(βx).", result: "y = C₁cos(3x) + C₂sin(3x)" },
    ],
    finalAnswer: "y(x) = C₁cos(3x) + C₂sin(3x)",
    explanationTitle: "The Spring-Mass System",
    explanationContent: "The undamped spring-mass system is modeled by my'' + ky = 0, where m is mass and k is the spring constant. The characteristic equation mr² + k = 0 always has purely imaginary roots r = ±i√(k/m), giving oscillatory solutions y = C₁cos(ωx) + C₂sin(ωx) where ω = √(k/m) is the natural frequency. This is simple harmonic motion — the object oscillates forever with constant amplitude. Adding damping (my'' + cy' + ky = 0) introduces exponential decay.",
    faqItems: [
      { question: "What is the natural frequency of a spring-mass system?", answer: "The natural frequency is ω = √(k/m) where k is the spring constant and m is the mass. It determines how fast the system oscillates." },
      { question: "How does damping change the solution?", answer: "Damping adds a cy' term, making the characteristic roots complex with a negative real part: r = -c/(2m) ± i·ω_d. The solution decays exponentially while oscillating." },
    ],
    relatedLinks: [
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Characteristic Equation Calculator", href: "/differential-equation-calculator/calculators/characteristic-equation-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "solve-dy-dx-equals-y",
    type: "example",
    keywords: ["solve dy/dx = y", "dy/dx = y solution", "exponential growth de"],
    seoTitle: "Solve dy/dx = y — Exponential Growth Equation Example",
    seoDescription: "Step-by-step solution of dy/dx = y using separation of variables. The fundamental exponential growth equation y = Ce^x explained.",
    h1: "Solve dy/dx = y — Exponential Growth",
    subtitle: "The most fundamental separable differential equation, showing how exponential growth emerges naturally.",
    exampleEquation: "dy/dx = y",
    exampleDescription: "Solve dy/dx = y by separation of variables.",
    steps: [
      { number: 1, title: "Separate variables", content: "Move y to the left, dx to the right.", result: "dy/y = dx" },
      { number: 2, title: "Integrate both sides", content: "∫(1/y)dy = ∫dx.", result: "ln|y| = x + C₁" },
      { number: 3, title: "Solve for y", content: "Exponentiate both sides.", result: "y = Ce^x where C = ±e^C₁" },
    ],
    finalAnswer: "y = Ce^x",
    explanationTitle: "Why dy/dx = y Gives Exponential Growth",
    explanationContent: "The equation dy/dx = y says 'the rate of change equals the current value.' This is the defining property of the exponential function. The solution y = Ce^x is the only function that equals its own derivative (up to a constant). This equation models unrestricted population growth, compound interest, radioactive decay (with a negative sign), and many other natural phenomena where the rate of change is proportional to the current amount.",
    faqItems: [
      { question: "What function is equal to its own derivative?", answer: "The exponential function e^x is the only function (up to a constant multiple) that equals its own derivative: d/dx(Ce^x) = Ce^x." },
      { question: "How is dy/dx = y related to population growth?", answer: "If a population P grows at a rate proportional to its size, dP/dt = kP. The solution P = P₀e^(kt) shows exponential growth." },
    ],
    relatedLinks: [
      { label: "Separable Equation Calculator", href: "/differential-equation-calculator/calculators/separable-equation-calculator" },
      { label: "Population Growth DE", href: "/differential-equation-calculator/tutorials/population-growth-differential-equation" },
      mainCalcLink,
    ],
  },
  {
    slug: "newtons-law-of-cooling",
    type: "example",
    keywords: ["newton's law of cooling differential equation", "cooling equation", "dT/dt = -k(T-Ts)"],
    seoTitle: "Newton's Law of Cooling — Differential Equation Solved",
    seoDescription: "Solve Newton's Law of Cooling dT/dt = -k(T - Tₛ) step by step. Find the temperature as a function of time with worked example.",
    h1: "Newton's Law of Cooling — DE Example",
    subtitle: "Model heat transfer using a first-order separable ODE and find temperature as a function of time.",
    exampleEquation: "dT/dt = -0.1(T - 20), T(0) = 90",
    exampleDescription: "An object at 90°C cools in a 20°C room with k = 0.1.",
    steps: [
      { number: 1, title: "Separate variables", content: "dT/(T - 20) = -0.1 dt.", result: "dT/(T - 20) = -0.1 dt" },
      { number: 2, title: "Integrate both sides", content: "∫dT/(T-20) = ∫-0.1 dt.", result: "ln|T - 20| = -0.1t + C₁" },
      { number: 3, title: "Solve for T", content: "Exponentiate and simplify.", result: "T = 20 + Ce^(-0.1t)" },
      { number: 4, title: "Apply initial condition", content: "T(0) = 90: 90 = 20 + C → C = 70.", result: "T(t) = 20 + 70e^(-0.1t)" },
    ],
    finalAnswer: "T(t) = 20 + 70e^(-0.1t)",
    explanationTitle: "Newton's Law of Cooling Explained",
    explanationContent: "Newton's Law of Cooling states that the rate of heat loss is proportional to the temperature difference between the object and its surroundings: dT/dt = -k(T - Tₛ). This is a first-order linear (and separable) ODE with solution T(t) = Tₛ + (T₀ - Tₛ)e^(-kt). The object's temperature exponentially approaches the ambient temperature Tₛ. The constant k depends on the object's properties and the surrounding medium.",
    faqItems: [
      { question: "What determines the cooling constant k?", answer: "k depends on the surface area, thermal conductivity, heat capacity of the object, and properties of the surrounding medium. Larger k means faster cooling." },
      { question: "Does the object ever reach ambient temperature exactly?", answer: "Mathematically, no — the exponential asymptotically approaches Tₛ but never reaches it. In practice, the difference becomes negligibly small." },
    ],
    relatedLinks: [
      { label: "Separable Equation Calculator", href: "/differential-equation-calculator/calculators/separable-equation-calculator" },
      { label: "Initial Value Problem Solver", href: "/differential-equation-calculator/solvers/initial-value-problem-solver" },
      mainCalcLink,
    ],
  },
  {
    slug: "radioactive-decay-equation",
    type: "example",
    keywords: ["radioactive decay differential equation", "exponential decay de", "dN/dt = -kN"],
    seoTitle: "Radioactive Decay Differential Equation — Solved Example",
    seoDescription: "Solve the radioactive decay equation dN/dt = -λN step by step. Find the half-life formula and exponential decay solution.",
    h1: "Radioactive Decay Differential Equation",
    subtitle: "Model radioactive decay using a first-order separable ODE and derive the half-life formula.",
    exampleEquation: "dN/dt = -0.693N/5730, N(0) = 1000",
    exampleDescription: "Carbon-14 decay with half-life 5730 years, starting with 1000 atoms.",
    steps: [
      { number: 1, title: "Identify the decay constant", content: "λ = 0.693/t₁/₂ = 0.693/5730 ≈ 0.000121.", result: "dN/dt = -0.000121N" },
      { number: 2, title: "Separate and integrate", content: "dN/N = -0.000121 dt → ln|N| = -0.000121t + C₁.", result: "N(t) = Ce^(-0.000121t)" },
      { number: 3, title: "Apply initial condition", content: "N(0) = 1000: C = 1000.", result: "N(t) = 1000e^(-0.000121t)" },
      { number: 4, title: "Verify half-life", content: "N(5730) = 1000e^(-0.693) ≈ 500 ✓.", result: "Half of the atoms remain after 5730 years" },
    ],
    finalAnswer: "N(t) = 1000e^(-0.000121t)",
    explanationTitle: "The Radioactive Decay Equation",
    explanationContent: "Radioactive decay follows dN/dt = -λN, where N is the number of radioactive atoms and λ is the decay constant. The solution N(t) = N₀e^(-λt) shows exponential decay. The half-life t₁/₂ = ln(2)/λ ≈ 0.693/λ is the time for half the atoms to decay. This is one of the most important applications of first-order ODEs in physics and is used in carbon dating, nuclear medicine, and radiation safety.",
    faqItems: [
      { question: "How is half-life related to the decay constant?", answer: "t₁/₂ = ln(2)/λ ≈ 0.693/λ. A larger decay constant means a shorter half-life (faster decay)." },
      { question: "Why is radioactive decay exponential?", answer: "Because each atom has a constant probability of decaying per unit time, independent of how many atoms remain. This gives dN/dt = -λN, whose solution is exponential." },
    ],
    relatedLinks: [
      { label: "Separable Equation Calculator", href: "/differential-equation-calculator/calculators/separable-equation-calculator" },
      { label: "Population Growth DE", href: "/differential-equation-calculator/tutorials/population-growth-differential-equation" },
      mainCalcLink,
    ],
  },
];

// ======================================================================
// SOLVE (PROGRAMMATIC LONG-TAIL) PAGES (additional)
// ======================================================================
export const solvePages: PageConfig[] = [
  {
    slug: "derivative-of-e-to-the-x",
    type: "solve",
    keywords: ["derivative of e^x", "d/dx e^x", "derivative of exponential function"],
    seoTitle: "Derivative of e^x — Step-by-Step Solution",
    seoDescription: "Find the derivative of e^x step by step. Learn why e^x is its own derivative and how this connects to differential equations.",
    h1: "Derivative of e^x",
    subtitle: "The exponential function e^x is unique: it equals its own derivative.",
    exampleEquation: "d/dx [e^x] = ?",
    exampleDescription: "Find the derivative of e^x from the definition.",
    steps: [
      { number: 1, title: "Apply the derivative rule for e^x", content: "The exponential function e^x has the special property that its derivative equals itself.", result: "d/dx [e^x] = e^x" },
      { number: 2, title: "Verify using the limit definition", content: "lim(h→0) [e^(x+h) - e^x]/h = e^x · lim(h→0) [e^h - 1]/h = e^x · 1.", result: "d/dx [e^x] = e^x ✓" },
    ],
    finalAnswer: "d/dx [e^x] = e^x",
    explanationTitle: "Why Is e^x Its Own Derivative?",
    explanationContent: "The function e^x is defined as the unique function that equals its own derivative with f(0) = 1. In other words, e^x is the solution to the initial value problem dy/dx = y, y(0) = 1. The number e ≈ 2.71828 is chosen precisely so that this property holds. For the general exponential a^x, the derivative is a^x · ln(a), and only when a = e does ln(a) = 1, giving the clean result d/dx[e^x] = e^x.",
    faqItems: [
      { question: "What is the derivative of e^(ax)?", answer: "By the chain rule: d/dx[e^(ax)] = a·e^(ax)." },
      { question: "Why is e^x important in differential equations?", answer: "Solutions to linear ODEs with constant coefficients are built from exponentials e^(rx), where r are roots of the characteristic equation." },
    ],
    relatedLinks: [
      { label: "Chain Rule Calculator", href: "/differential-equation-calculator/calculators/chain-rule-derivative-calculator" },
      { label: "Anti-Derivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "integral-of-sin-x",
    type: "solve",
    keywords: ["integral of sin x", "antiderivative of sin x", "integrate sinx"],
    seoTitle: "Integral of sin(x) — Step-by-Step Solution",
    seoDescription: "Find ∫sin(x)dx step by step. The antiderivative of sin(x) is -cos(x) + C. Complete explanation with verification.",
    h1: "Integral of sin(x)",
    subtitle: "Find the antiderivative of sin(x) and verify the result by differentiation.",
    exampleEquation: "∫sin(x)dx = ?",
    exampleDescription: "Find the indefinite integral of sin(x).",
    steps: [
      { number: 1, title: "Recall the antiderivative", content: "The derivative of -cos(x) is sin(x).", result: "∫sin(x)dx = -cos(x) + C" },
      { number: 2, title: "Verify by differentiation", content: "d/dx[-cos(x) + C] = sin(x) ✓.", result: "Verified: d/dx[-cos(x)] = sin(x)" },
    ],
    finalAnswer: "∫sin(x)dx = -cos(x) + C",
    explanationTitle: "Why Is the Integral of sin(x) Equal to -cos(x)?",
    explanationContent: "The integral (antiderivative) of sin(x) is -cos(x) + C because the derivative of -cos(x) is sin(x). Remember the differentiation rules: d/dx[sin(x)] = cos(x) and d/dx[cos(x)] = -sin(x). Working backwards, ∫cos(x)dx = sin(x) + C and ∫sin(x)dx = -cos(x) + C. The negative sign comes from the derivative rule for cosine.",
    faqItems: [
      { question: "What is the integral of cos(x)?", answer: "∫cos(x)dx = sin(x) + C." },
      { question: "What is the definite integral of sin(x) from 0 to π?", answer: "∫₀^π sin(x)dx = [-cos(x)]₀^π = -cos(π) + cos(0) = 1 + 1 = 2." },
    ],
    relatedLinks: [
      { label: "Anti-Derivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator" },
      { label: "U-Substitution Calculator", href: "/differential-equation-calculator/calculators/u-substitution-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "integral-of-cos-x",
    type: "solve",
    keywords: ["integral of cos x", "antiderivative of cos x", "integrate cosx"],
    seoTitle: "Integral of cos(x) — Step-by-Step Solution",
    seoDescription: "Find ∫cos(x)dx = sin(x) + C step by step with complete explanation and verification by differentiation.",
    h1: "Integral of cos(x)",
    subtitle: "The antiderivative of cos(x) is sin(x) + C.",
    exampleEquation: "∫cos(x)dx = ?",
    exampleDescription: "Find the indefinite integral of cos(x).",
    steps: [
      { number: 1, title: "Recall the antiderivative", content: "The derivative of sin(x) is cos(x).", result: "∫cos(x)dx = sin(x) + C" },
      { number: 2, title: "Verify", content: "d/dx[sin(x)] = cos(x) ✓.", result: "Verified" },
    ],
    finalAnswer: "∫cos(x)dx = sin(x) + C",
    explanationTitle: "The Integral of cos(x)",
    explanationContent: "Since d/dx[sin(x)] = cos(x), the antiderivative of cos(x) is sin(x) + C. This is one of the fundamental integration formulas that students should memorize. Together with ∫sin(x)dx = -cos(x) + C, these form the basis for integrating all trigonometric expressions using identities and substitution techniques.",
    faqItems: [
      { question: "What is ∫cos(ax)dx?", answer: "∫cos(ax)dx = (1/a)sin(ax) + C by u-substitution with u = ax." },
    ],
    relatedLinks: [
      { label: "Anti-Derivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "integral-of-e-to-the-x",
    type: "solve",
    keywords: ["integral of e^x", "antiderivative of e^x", "integrate e^x"],
    seoTitle: "Integral of e^x — Step-by-Step Solution",
    seoDescription: "Find ∫e^x dx = e^x + C. Step-by-step explanation of why e^x is its own antiderivative.",
    h1: "Integral of e^x",
    subtitle: "The exponential function e^x is its own antiderivative: ∫e^x dx = e^x + C.",
    exampleEquation: "∫e^x dx = ?",
    exampleDescription: "Find the indefinite integral of e^x.",
    steps: [
      { number: 1, title: "Apply the rule", content: "Since d/dx[e^x] = e^x, the antiderivative of e^x is itself.", result: "∫e^x dx = e^x + C" },
    ],
    finalAnswer: "∫e^x dx = e^x + C",
    explanationTitle: "Why Is e^x Its Own Antiderivative?",
    explanationContent: "The function e^x has the unique property of being its own derivative: d/dx[e^x] = e^x. Therefore, it is also its own antiderivative. This makes e^x absolutely fundamental in solving differential equations, as solutions to linear ODEs with constant coefficients are always built from exponential functions.",
    faqItems: [
      { question: "What is ∫e^(ax)dx?", answer: "∫e^(ax)dx = (1/a)e^(ax) + C." },
      { question: "What is ∫xe^x dx?", answer: "Use integration by parts: ∫xe^x dx = xe^x - e^x + C = e^x(x-1) + C." },
    ],
    relatedLinks: [
      { label: "Anti-Derivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "integral-of-1-over-x-squared",
    type: "solve",
    keywords: ["integral of 1/x^2", "integral of x^-2", "antiderivative of 1/x²"],
    seoTitle: "Integral of 1/x² — Step-by-Step Solution",
    seoDescription: "Find ∫(1/x²)dx = -1/x + C step by step using the power rule for integration.",
    h1: "Integral of 1/x²",
    subtitle: "Apply the power rule to find the antiderivative of x^(-2).",
    exampleEquation: "∫(1/x²)dx = ?",
    exampleDescription: "Find ∫x^(-2)dx using the power rule.",
    steps: [
      { number: 1, title: "Rewrite using exponents", content: "1/x² = x^(-2).", result: "∫x^(-2) dx" },
      { number: 2, title: "Apply the power rule", content: "∫x^n dx = x^(n+1)/(n+1) + C for n ≠ -1.", result: "x^(-2+1)/(-2+1) + C = x^(-1)/(-1) + C" },
      { number: 3, title: "Simplify", content: "x^(-1)/(-1) = -1/x.", result: "-1/x + C" },
    ],
    finalAnswer: "∫(1/x²)dx = -1/x + C",
    explanationTitle: "Integrating Negative Powers of x",
    explanationContent: "The power rule ∫x^n dx = x^(n+1)/(n+1) + C works for all n ≠ -1. For 1/x² = x^(-2), we get x^(-1)/(-1) = -1/x + C. The exception n = -1 gives ∫x^(-1)dx = ∫(1/x)dx = ln|x| + C, which requires the logarithm. This distinction is important and frequently tested.",
    faqItems: [
      { question: "Why doesn't the power rule work for ∫(1/x)dx?", answer: "For n = -1, the formula gives x^0/0, which is undefined. The antiderivative of 1/x is ln|x| + C, a special case." },
    ],
    relatedLinks: [
      { label: "Integral of 1/x³", href: "/differential-equation-calculator/solve/integral-of-1-x-3" },
      { label: "Anti-Derivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "integral-of-tan-x",
    type: "solve",
    keywords: ["integral of tan x", "antiderivative of tan x", "integrate tan x"],
    seoTitle: "Integral of tan(x) — Step-by-Step Solution",
    seoDescription: "Find ∫tan(x)dx = -ln|cos(x)| + C = ln|sec(x)| + C. Step-by-step solution using u-substitution.",
    h1: "Integral of tan(x)",
    subtitle: "Use u-substitution to find the antiderivative of tan(x).",
    exampleEquation: "∫tan(x)dx = ?",
    exampleDescription: "Find ∫tan(x)dx using u-substitution.",
    steps: [
      { number: 1, title: "Rewrite tan(x)", content: "tan(x) = sin(x)/cos(x).", result: "∫[sin(x)/cos(x)]dx" },
      { number: 2, title: "Apply u-substitution", content: "Let u = cos(x), du = -sin(x)dx.", result: "∫(-1/u)du" },
      { number: 3, title: "Integrate", content: "∫(-1/u)du = -ln|u| + C.", result: "-ln|cos(x)| + C" },
      { number: 4, title: "Simplify (optional)", content: "-ln|cos(x)| = ln|1/cos(x)| = ln|sec(x)|.", result: "ln|sec(x)| + C" },
    ],
    finalAnswer: "∫tan(x)dx = ln|sec(x)| + C",
    explanationTitle: "How to Integrate tan(x)",
    explanationContent: "The integral of tan(x) is found by rewriting it as sin(x)/cos(x) and applying u-substitution with u = cos(x). This technique of rewriting trigonometric functions as fractions of sine and cosine is a fundamental strategy for trigonometric integrals. Both forms -ln|cos(x)| + C and ln|sec(x)| + C are equivalent and correct.",
    faqItems: [
      { question: "What is the integral of sec(x)?", answer: "∫sec(x)dx = ln|sec(x) + tan(x)| + C. This is a more difficult integral that uses a clever multiplying trick." },
    ],
    relatedLinks: [
      { label: "U-Substitution Calculator", href: "/differential-equation-calculator/calculators/u-substitution-calculator" },
      { label: "Anti-Derivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "derivative-of-ln-x",
    type: "solve",
    keywords: ["derivative of ln x", "d/dx ln x", "derivative of natural log"],
    seoTitle: "Derivative of ln(x) — Step-by-Step Solution",
    seoDescription: "Find d/dx[ln(x)] = 1/x step by step. Complete explanation of the natural logarithm derivative with examples.",
    h1: "Derivative of ln(x)",
    subtitle: "The derivative of the natural logarithm: d/dx[ln(x)] = 1/x.",
    exampleEquation: "d/dx [ln(x)] = ?",
    exampleDescription: "Find the derivative of ln(x).",
    steps: [
      { number: 1, title: "Apply the rule", content: "The derivative of ln(x) is 1/x for x > 0.", result: "d/dx [ln(x)] = 1/x" },
      { number: 2, title: "Verify using inverse function theorem", content: "Since e^(ln(x)) = x, differentiating: e^(ln(x)) · (ln(x))' = 1, so (ln(x))' = 1/e^(ln(x)) = 1/x.", result: "Verified: d/dx[ln(x)] = 1/x" },
    ],
    finalAnswer: "d/dx [ln(x)] = 1/x",
    explanationTitle: "Why Is the Derivative of ln(x) Equal to 1/x?",
    explanationContent: "The natural logarithm ln(x) is the inverse of e^x. By the inverse function theorem, if f(x) = e^x and g(x) = ln(x), then g'(x) = 1/f'(g(x)) = 1/e^(ln(x)) = 1/x. This result connects logarithmic and exponential functions and is fundamental in calculus. It also explains why ∫(1/x)dx = ln|x| + C — the integral of 1/x is the only power rule exception because the derivative of ln(x) fills the gap.",
    faqItems: [
      { question: "What is the derivative of ln(ax)?", answer: "d/dx[ln(ax)] = 1/(ax) · a = 1/x by the chain rule. The constant a doesn't affect the derivative." },
      { question: "What is the derivative of ln(f(x))?", answer: "By the chain rule: d/dx[ln(f(x))] = f'(x)/f(x). This is called logarithmic differentiation." },
    ],
    relatedLinks: [
      { label: "Chain Rule Calculator", href: "/differential-equation-calculator/calculators/chain-rule-derivative-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "ax2-plus-bx-plus-c",
    type: "solve",
    keywords: ["ax2+bx+c", "ax²+bx+c", "standard form quadratic", "quadratic equation ax2 bx c"],
    seoTitle: "ax² + bx + c — Quadratic Equation Standard Form Explained",
    seoDescription: "Understand the standard form of a quadratic equation ax² + bx + c = 0. Learn how to find roots, vertex, discriminant, and graph parabolas.",
    h1: "ax² + bx + c — Quadratic Standard Form",
    subtitle: "The complete guide to the standard form quadratic equation: coefficients, roots, vertex, and discriminant.",
    exampleEquation: "2x² - 5x + 3 = 0",
    exampleDescription: "Solve 2x² - 5x + 3 = 0 using the quadratic formula.",
    steps: [
      { number: 1, title: "Identify coefficients", content: "a = 2, b = -5, c = 3.", result: "a = 2, b = -5, c = 3" },
      { number: 2, title: "Compute discriminant", content: "Δ = b² - 4ac = 25 - 24 = 1.", result: "Δ = 1 > 0 → two distinct real roots" },
      { number: 3, title: "Apply quadratic formula", content: "x = (-b ± √Δ)/(2a) = (5 ± 1)/4.", result: "x₁ = 6/4 = 3/2, x₂ = 4/4 = 1" },
    ],
    finalAnswer: "x = 3/2 or x = 1",
    explanationTitle: "Understanding ax² + bx + c",
    explanationContent: "The expression ax² + bx + c = 0 is the standard form of a quadratic equation. The coefficient a determines whether the parabola opens up (a > 0) or down (a < 0). The discriminant Δ = b² - 4ac tells you the number of real roots: Δ > 0 gives two roots, Δ = 0 gives one repeated root, and Δ < 0 gives no real roots (two complex roots). The vertex is at x = -b/(2a). Quadratic equations arise naturally as characteristic equations of second-order ODEs.",
    faqItems: [
      { question: "What does each coefficient mean?", answer: "a controls the width and direction of the parabola, b shifts the vertex horizontally, and c is the y-intercept (value at x = 0)." },
      { question: "How does ax² + bx + c relate to differential equations?", answer: "The characteristic equation of a second-order ODE ay'' + by' + cy = 0 is exactly ar² + br + c = 0, a quadratic equation." },
    ],
    relatedLinks: [
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      mainCalcLink,
    ],
  },
];

// ======================================================================
// TUTORIAL PAGES (additional)
// ======================================================================
export const tutorialPages: PageConfig[] = [
  {
    slug: "order-of-differential-equation",
    type: "tutorial",
    keywords: ["order of differential equation", "degree of differential equation", "first order vs second order"],
    seoTitle: "Order of a Differential Equation — Complete Tutorial",
    seoDescription: "Learn how to determine the order and degree of a differential equation. Understand classification with examples of first, second, and higher-order DEs.",
    h1: "Order of a Differential Equation",
    subtitle: "How to classify differential equations by order and degree, with examples of each type.",
    exampleEquation: "y''' + 2y'' - y' + y = 0",
    exampleDescription: "Determine the order and degree of y''' + 2y'' - y' + y = 0.",
    steps: [
      { number: 1, title: "Find the highest derivative", content: "The equation contains y''', y'', y', and y.", result: "Highest derivative: y''' (third derivative)" },
      { number: 2, title: "Determine the order", content: "The order is the highest derivative present.", result: "Order = 3 (third-order ODE)" },
      { number: 3, title: "Determine the degree", content: "The degree is the power of the highest derivative (when polynomial in derivatives).", result: "Degree = 1 (y''' appears to the first power)" },
    ],
    finalAnswer: "Third-order, first-degree linear ODE",
    explanationTitle: "Understanding Order and Degree",
    explanationContent: "The order of a differential equation is the order of the highest derivative present. A first-order DE contains only y', a second-order DE contains y'', etc. The degree is the power of the highest-order derivative, provided the equation is polynomial in its derivatives. For example, (y'')³ + y = 0 is second-order, third-degree. Non-polynomial equations like sin(y'') = x don't have a defined degree. The order determines how many initial conditions are needed for a unique solution.",
    faqItems: [
      { question: "How many initial conditions are needed?", answer: "An nth-order ODE needs n initial conditions for a unique solution: y(x₀), y'(x₀), ..., y^(n-1)(x₀)." },
      { question: "What is the difference between order and degree?", answer: "Order = highest derivative present. Degree = exponent on that highest derivative (must be polynomial form)." },
    ],
    relatedLinks: [
      { label: "Introduction to DEs", href: "/differential-equation-calculator/tutorials/introduction-to-differential-equations" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      mainCalcLink,
    ],
  },
  {
    slug: "superposition-principle",
    type: "tutorial",
    keywords: ["superposition principle differential equations", "principle of superposition ode", "linearity of solutions"],
    seoTitle: "Superposition Principle for Differential Equations — Tutorial",
    seoDescription: "Learn the superposition principle: how solutions to linear homogeneous DEs can be combined. Essential for understanding general solutions.",
    h1: "Superposition Principle for DEs",
    subtitle: "If y₁ and y₂ are solutions to a linear homogeneous ODE, then C₁y₁ + C₂y₂ is also a solution.",
    exampleEquation: "y'' + y = 0",
    exampleDescription: "Show that both sin(x) and cos(x) are solutions, and any combination C₁sin(x) + C₂cos(x) is too.",
    steps: [
      { number: 1, title: "Verify y₁ = sin(x)", content: "y₁'' + y₁ = -sin(x) + sin(x) = 0 ✓.", result: "sin(x) is a solution" },
      { number: 2, title: "Verify y₂ = cos(x)", content: "y₂'' + y₂ = -cos(x) + cos(x) = 0 ✓.", result: "cos(x) is a solution" },
      { number: 3, title: "Check linear combination", content: "y = C₁sin(x) + C₂cos(x). Then y'' + y = C₁(−sin + sin) + C₂(−cos + cos) = 0.", result: "Any C₁sin(x) + C₂cos(x) is a solution ✓" },
    ],
    finalAnswer: "y = C₁sin(x) + C₂cos(x) is the general solution",
    explanationTitle: "The Superposition Principle Explained",
    explanationContent: "For a linear homogeneous ODE L[y] = 0, the superposition principle states that if y₁ and y₂ are solutions, then any linear combination C₁y₁ + C₂y₂ is also a solution. This works because of linearity: L[C₁y₁ + C₂y₂] = C₁L[y₁] + C₂L[y₂] = C₁·0 + C₂·0 = 0. This principle does NOT apply to nonlinear equations. For an nth-order linear ODE, you need n linearly independent solutions to form the general solution.",
    faqItems: [
      { question: "Does superposition work for nonhomogeneous equations?", answer: "Partially. If yp is a particular solution to L[y] = g(x) and yh is the general homogeneous solution, then y = yh + yp is the general solution." },
      { question: "Does superposition work for nonlinear equations?", answer: "No. The sum of two solutions to a nonlinear equation is generally not a solution." },
    ],
    relatedLinks: [
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" },
      mainCalcLink,
    ],
  },
];

// ======================================================================
// AGGREGATE ALL PAGES
// ======================================================================
export const allDynamicPages: PageConfig[] = [
  ...calculatorPages,
  ...solverPages,
  ...examplePages,
  ...solvePages,
  ...tutorialPages,
];

/** Find a page config by type and slug */
export const findPage = (type: PageType, slug: string): PageConfig | undefined =>
  allDynamicPages.find(p => p.type === type && p.slug === slug);
