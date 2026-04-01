// Re-export types from pageTypes for backward compatibility
export type { PageType, PageConfig } from "./pageTypes";
export { getCanonicalPath } from "./pageTypes";
import type { PageConfig, PageType } from "./pageTypes";
import { FAQItem, SolutionStep, RelatedLink } from "@/components/templates/PageTemplate";

const mainCalcLink: RelatedLink = { label: "Differential Equation Calculator", href: "/differential-equation-calculator" };

// ======================================================================
// CALCULATOR PAGES
// ======================================================================
export const calculatorPages: PageConfig[] = [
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
      { number: 1, title: "Recall the exponential transform formula", content: "The standard result is L{e^(at)} = 1/(s - a) for s > a.", result: "L{e^(at)} = 1/(s - a)" },
      { number: 2, title: "Apply with a = 3", content: "Substitute a = 3 directly into the formula.", result: "L{e^(3t)} = 1/(s - 3)" },
      { number: 3, title: "State the region of convergence", content: "The Laplace integral converges only when Re(s) > a.", result: "Valid for s > 3" },
    ],
    finalAnswer: "L{e^(3t)} = 1/(s - 3), s > 3",
    explanationTitle: "What Is the Laplace Transform?",
    explanationContent: "The Laplace transform is defined as F(s) = L{f(t)} = ∫₀^∞ e^(-st)f(t)dt. It converts a time-domain function f(t) into a frequency-domain function F(s). The power of this transform lies in its derivative property: L{f'(t)} = sF(s) - f(0) and L{f''(t)} = s²F(s) - sf(0) - f'(0). These formulas turn differential equations into algebraic equations in s, which are vastly easier to solve. Once you solve for Y(s) algebraically, you invert back to y(t) using partial fractions and standard inverse transform tables.",
    detailedTheory: "The Laplace transform exists for functions of exponential order — those satisfying |f(t)| <= Me^(ct) for constants M, c. The transform maps the initial value problem into the s-domain where initial conditions are incorporated automatically (through the terms f(0), f'(0) in the derivative formulas). The convolution theorem states L{f*g} = F(s)G(s), where f*g = ∫₀ᵗ f(t-τ)g(τ)dτ. This is enormously useful for solving DEs with time-varying input forces. Key transform pairs every student must memorize: L{1} = 1/s, L{t} = 1/s², L{tⁿ} = n!/s^(n+1), L{sin(at)} = a/(s²+a²), L{cos(at)} = s/(s²+a²), L{e^(at)sin(bt)} = b/((s-a)²+b²), L{e^(at)cos(bt)} = (s-a)/((s-a)²+b²). The Heaviside step function and Dirac delta function extend Laplace to discontinuous and impulsive forcing.",
    commonMistakes: [
      "Forgetting to include initial conditions when transforming derivatives — L{y'} = sY - y(0), not just sY.",
      "Applying the transform to nonlinear terms — Laplace does not distribute over products like L{y·y'} ≠ Y·(sY - y₀).",
      "Forgetting the region of convergence s > a when stating the result.",
      "Mistakes in partial fraction decomposition when finding the inverse — always verify by checking denominators.",
      "Confusing L{e^(at)f(t)} = F(s-a) (first shifting theorem) with L{f(t-a)u(t-a)} = e^(-as)F(s) (second shifting theorem).",
    ],
    proTips: [
      "Build a personal Laplace table with the 20 most common transforms — you will look these up on every problem.",
      "For inverse Laplace of s/(s²+4), recognize it immediately as cos(2t) rather than computing from scratch.",
      "Use partial fractions with the cover-up method for distinct poles — it's much faster than simultaneous equations.",
      "For repeated poles like 1/(s-1)², use L^{-1}{1/(s-a)^n} = t^(n-1)e^(at)/(n-1)!.",
      "Always check units: if t is in seconds, s is in Hz (inverse seconds).",
    ],
    realWorldApplications: "The Laplace transform is the mathematical language of control engineering. Every transfer function H(s) in a feedback control system is a Laplace-domain ratio of output to input. Bode plots, root locus diagrams, and Nyquist diagrams all live in the s-domain. In electrical engineering, circuit analysis uses Laplace to find transient responses of RLC networks — replacing inductors with sL and capacitors with 1/(sC) instantly converts a circuit into an algebraic impedance problem. In mechanical vibrations, Laplace handles the response to arbitrary forcing functions and is essential for modal analysis of multi-degree-of-freedom systems. Signal processing uses the bilateral Laplace transform (which extends to the z-transform for discrete systems).",
    additionalExamples: [
      { equation: "L{sin(4t)}", answer: "4/(s² + 16)", note: "Standard sin formula: L{sin(at)} = a/(s²+a²) with a=4." },
      { equation: "L{t²e^(2t)}", answer: "2/(s-2)³", note: "First shifting theorem: L{t²} = 2/s³, shift by a=2." },
      { equation: "L{3cos(5t) - 2e^(-t)}", answer: "3s/(s²+25) - 2/(s+1)", note: "Linearity of Laplace: split and apply term by term." },
    ],
    faqItems: [
      { question: "What is the Laplace transform used for?", answer: "It transforms differential equations into algebraic equations, which are much easier to solve. Initial conditions are incorporated automatically. It is widely used in control engineering, circuit analysis, signal processing, and mechanical vibrations." },
      { question: "How do you find the inverse Laplace transform?", answer: "Use partial fraction decomposition to express Y(s) as a sum of simple fractions of the form A/(s-a), (As+B)/(s²+bs+c), A/(s-a)^n etc. Then apply the standard inverse transform table to each piece." },
      { question: "What is the Laplace transform of a derivative?", answer: "L{f'(t)} = sF(s) - f(0). For the second derivative: L{f''(t)} = s²F(s) - sf(0) - f'(0). Notice that initial conditions appear naturally, which is why Laplace is ideal for IVPs." },
      { question: "What is the convolution theorem?", answer: "L{(f*g)(t)} = F(s)·G(s), where (f*g)(t) = ∫₀ᵗ f(τ)g(t-τ)dτ is the convolution. This is used to solve DEs with complicated forcing functions by treating the forcing separately." },
      { question: "What is the first shifting theorem?", answer: "L{e^(at)f(t)} = F(s-a). This means if you know L{f(t)} = F(s), then multiply f(t) by e^(at) shifts the s-variable by a. For example L{e^(2t)sin(3t)} = 3/((s-2)²+9)." },
      { question: "When should I use Laplace vs other methods?", answer: "Use Laplace when: (1) you have initial conditions and want a particular solution directly, (2) the forcing function is piecewise or impulsive (Heaviside, Dirac delta), (3) you are working in a control systems context. For pure general solutions, characteristic equations may be faster." },
      { question: "Does the Laplace transform work for nonlinear DEs?", answer: "No. The Laplace transform is a linear operator, so it only works for linear DEs. Nonlinear DEs require other techniques like separation of variables, substitution, numerical methods, or phase plane analysis." },
    ],
    relatedLinks: [
      { label: "Laplace Transform Tutorial", href: "/differential-equation-calculator/tutorials/laplace-transform" },
      { label: "Initial Value Problem Solver", href: "/differential-equation-calculator/solvers/initial-value-problem-solver" },
      { label: "Partial Fraction Decomposition", href: "/differential-equation-calculator/calculators/partial-fraction-calculator" },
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
      { number: 1, title: "Set dy/dt = 0", content: "Equilibrium solutions occur where the right-hand side equals zero.", result: "y(3 - y) = 0" },
      { number: 2, title: "Solve for y", content: "Factor: y = 0 or 3 - y = 0.", result: "y* = 0 and y* = 3" },
      { number: 3, title: "Classify stability via linearization", content: "Compute f'(y) = 3 - 2y. Evaluate at each equilibrium.", result: "f'(0) = 3 > 0 → unstable; f'(3) = -3 < 0 → stable" },
      { number: 4, title: "Check phase line", content: "For y in (0,3): f > 0, solutions increase toward y=3. For y > 3: f < 0, solutions decrease toward y=3.", result: "Phase line confirms y=3 attracts, y=0 repels." },
    ],
    finalAnswer: "y = 0 (unstable), y = 3 (stable/asymptotically stable)",
    explanationTitle: "Understanding Equilibrium Solutions and Stability",
    explanationContent: "An equilibrium solution of an autonomous DE dy/dt = f(y) is a constant solution y = y* where f(y*) = 0. The system at these points is stationary — no change occurs. Classification uses the linearization criterion: if f'(y*) < 0, small perturbations decay and the equilibrium is stable (attracting). If f'(y*) > 0, perturbations grow and the equilibrium is unstable (repelling). If f'(y*) = 0, higher-order analysis or a phase line is needed — the equilibrium may be semi-stable.",
    detailedTheory: "The rigorous framework for stability analysis comes from Lyapunov's stability theory (developed 1892). For scalar autonomous equations dy/dt = f(y), stability is simple to determine: draw the phase line by analyzing the sign of f(y) between equilibria. Where f > 0, y increases; where f < 0, y decreases. An equilibrium is stable if f changes from + to - as y increases through it (solutions converge from both sides). Semi-stable equilibria occur when f is positive on both sides (solutions approach from one side, flee from the other). The logistic equation dy/dt = ry(1-y/K) is the canonical example: y=0 unstable, y=K stable (the carrying capacity K is a globally attracting equilibrium for y > 0).",
    commonMistakes: [
      "Forgetting to check all solutions of f(y) = 0 — there may be more than two.",
      "Checking f'(y*) > 0 and concluding stability incorrectly — f' > 0 means unstable.",
      "Not considering the case f'(y*) = 0, which requires higher-order terms.",
      "Applying the criterion f'(y*) < 0 to non-autonomous equations where it doesn't apply directly.",
    ],
    proTips: [
      "Draw the phase line: plot y-axis vertically, mark equilibria, and draw arrows up (f>0) or down (f<0).",
      "For logistic-type equations, the equilibrium at the carrying capacity is always stable.",
      "The sign of f'(y*) is the stability indicator: negative = stable, positive = unstable.",
      "For polynomial f(y), factor completely to find all equilibria at once.",
    ],
    realWorldApplications: "Equilibrium analysis is fundamental in ecology (predator-prey equilibria where populations stabilize), pharmacology (steady-state drug concentration in the body), economics (market equilibrium prices), and electrical circuits (operating point of transistors and amplifiers). The logistic growth model dP/dt = rP(1 - P/K) predicts that populations stabilize at the carrying capacity K — a stable equilibrium. In epidemiology, the DFE (Disease-Free Equilibrium) and EE (Endemic Equilibrium) of SEIR models are found by setting all derivatives to zero, and their stability determines whether an epidemic dies out or persists.",
    additionalExamples: [
      { equation: "dy/dt = y² - 4", answer: "y*=±2; y=-2 stable, y=2 unstable", note: "f'(y)=2y. f'(-2)=-4<0. f'(2)=4>0." },
      { equation: "dy/dt = sin(y)", answer: "y*=nπ; even n unstable, odd n stable", note: "f'(y)=cos(y). cos(nπ)=(-1)^n." },
    ],
    faqItems: [
      { question: "How do you find equilibrium solutions?", answer: "Set the right-hand side f(y) of dy/dt = f(y) equal to zero and solve for y. Each solution is an equilibrium (critical) point." },
      { question: "What is the difference between stable and unstable equilibria?", answer: "A stable equilibrium attracts nearby solutions — if you start near it, you converge to it. An unstable equilibrium repels nearby solutions — even tiny perturbations drive solutions away. Mathematically: f'(y*) < 0 → stable, f'(y*) > 0 → unstable." },
      { question: "What is a semi-stable equilibrium?", answer: "A semi-stable equilibrium attracts solutions from one side but repels from the other. This occurs when f(y) has the same sign on both sides of y*. For example, in dy/dt = y², y=0 is semi-stable: solutions below increase toward 0, but solutions above increase away from 0." },
      { question: "What is the phase line (phase portrait)?", answer: "The phase line is a diagram of the y-axis with equilibria marked as dots and arrows showing whether f(y)>0 (upward) or f(y)<0 (downward) between equilibria. It gives a complete qualitative picture of all solutions without solving the equation." },
      { question: "How does stability change as a parameter varies?", answer: "This is bifurcation theory. As a parameter r changes, equilibria can appear, disappear, or change stability. The logistic equation dP/dt = rP(1-P/K) has r=0 as a bifurcation: for r>0 the equilibrium P=K exists and is stable; for r<0, P=0 is stable and P=K is negative (non-physical)." },
      { question: "Can non-autonomous equations have equilibria?", answer: "Not in the constant-solution sense. For non-autonomous dy/dt = f(t,y), you look for steady states differently (e.g., periodic solutions or long-time limits). The autonomous case dy/dt = f(y) is special because constant solutions y = y* satisfy f(y*)=0." },
    ],
    relatedLinks: [
      { label: "Slope Field Calculator", href: "/differential-equation-calculator/calculators/slope-field-calculator" },
      { label: "Logistic Growth Equation", href: "/differential-equation-calculator/tutorials/logistic-growth-equation" },
      { label: "Stability Analysis Tutorial", href: "/differential-equation-calculator/tutorials/stability-analysis-tutorial" },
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
    exampleDescription: "Test for exactness and solve.",
    steps: [
      { number: 1, title: "Identify M and N", content: "M(x,y) = 2xy + 3, N(x,y) = x² + 4y.", result: "M = 2xy + 3, N = x² + 4y" },
      { number: 2, title: "Test for exactness", content: "Check if ∂M/∂y = ∂N/∂x.", result: "∂M/∂y = 2x, ∂N/∂x = 2x → Exact ✓" },
      { number: 3, title: "Find potential function F", content: "F = ∫M dx = x²y + 3x + g(y).", result: "F = x²y + 3x + g(y)" },
      { number: 4, title: "Determine g(y)", content: "∂F/∂y = x² + g'(y) = N = x² + 4y.", result: "g(y) = 2y²" },
      { number: 5, title: "Write the solution", content: "The implicit solution is F(x,y) = C.", result: "x²y + 3x + 2y² = C" },
    ],
    finalAnswer: "x²y + 3x + 2y² = C",
    explanationTitle: "What Is an Exact Differential Equation?",
    explanationContent: "An exact differential equation M(x,y)dx + N(x,y)dy = 0 is one where the left side is the total differential of some function F(x,y). The test for exactness is ∂M/∂y = ∂N/∂x. When exact, the solution is the implicit equation F(x,y) = C.",
    faqItems: [
      { question: "How do you test if an equation is exact?", answer: "Compute ∂M/∂y and ∂N/∂x. If they are equal, the equation is exact." },
      { question: "What if the equation is not exact?", answer: "You may be able to find an integrating factor that makes it exact." },
    ],
    relatedLinks: [
      { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
      { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "autonomous-equation-calculator",
    type: "calculator",
    keywords: ["autonomous equation calculator", "autonomous differential equation", "autonomous ode"],
    seoTitle: "Autonomous Equation Calculator — Analyze Autonomous DEs",
    seoDescription: "Analyze autonomous differential equations dy/dt = f(y). Find equilibria, classify stability, and sketch phase portraits step by step.",
    h1: "Autonomous Equation Calculator",
    subtitle: "Analyze autonomous differential equations: find equilibria, stability, and phase portraits.",
    exampleEquation: "dy/dt = y² - 4",
    exampleDescription: "Find equilibria and stability for dy/dt = y² - 4.",
    steps: [
      { number: 1, title: "Find equilibria", content: "Set y² - 4 = 0.", result: "y = ±2" },
      { number: 2, title: "Analyze stability", content: "f'(y) = 2y. f'(2) = 4 > 0 → unstable; f'(-2) = -4 < 0 → stable.", result: "y = -2 is stable, y = 2 is unstable" },
      { number: 3, title: "Phase line analysis", content: "For y < -2: f(y) > 0 (increasing). For -2 < y < 2: f(y) < 0 (decreasing). For y > 2: f(y) > 0 (increasing).", result: "Solutions approach y = -2 from both sides; diverge from y = 2" },
    ],
    finalAnswer: "y = -2 (stable), y = 2 (unstable)",
    explanationTitle: "What Is an Autonomous Differential Equation?",
    explanationContent: "An autonomous DE has the form dy/dt = f(y), where the right side depends only on y, not on t. This means the equation's behavior is the same at all times. Autonomous equations are analyzed using phase line analysis: equilibria where f(y) = 0, and stability determined by the sign of f'(y) at each equilibrium.",
    faqItems: [
      { question: "What makes a DE autonomous?", answer: "The right-hand side depends only on y, not explicitly on t. For example, dy/dt = y² - 1 is autonomous, but dy/dt = ty is not." },
    ],
    relatedLinks: [
      { label: "Equilibrium Solution Calculator", href: "/differential-equation-calculator/calculators/equilibrium-solution-calculator" },
      { label: "Slope Field Calculator", href: "/differential-equation-calculator/calculators/slope-field-calculator" },
      mainCalcLink,
    ],
  },
];

// ======================================================================
// SOLVER PAGES
// ======================================================================
export const solverPages: PageConfig[] = [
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
      { number: 1, title: "Separate variables", content: "dy/y = cos(x)dx.", result: "dy/y = cos(x)dx" },
      { number: 2, title: "Integrate both sides", content: "∫(1/y)dy = ∫cos(x)dx.", result: "ln|y| = sin(x) + C" },
      { number: 3, title: "Solve for y", content: "Exponentiate.", result: "y = Ae^(sin(x))" },
    ],
    finalAnswer: "y = Ae^(sin(x))",
    explanationTitle: "How to Solve Separable Equations",
    explanationContent: "A separable equation dy/dx = f(x)g(y) is solved by moving all y terms to one side and all x terms to the other: dy/g(y) = f(x)dx. Then integrate both sides independently. Always check for constant solutions where g(y) = 0.",
    faqItems: [
      { question: "What are singular solutions in separable equations?", answer: "When you divide by g(y), you lose solutions where g(y₀) = 0. These constant solutions should be checked separately." },
    ],
    relatedLinks: [
      { label: "Separation of Variables Method", href: "/differential-equation-calculator/methods/separation-of-variables" },
      mainCalcLink,
    ],
  },
  {
    slug: "linear-first-order-solver",
    type: "solver",
    keywords: ["linear first order ode solver", "solve linear first order de", "y'+p(x)y=q(x) solver"],
    seoTitle: "Linear First-Order ODE Solver — Integrating Factor Method",
    seoDescription: "Solve first-order linear ODEs y' + P(x)y = Q(x) using the integrating factor method. Complete step-by-step solutions.",
    h1: "Linear First-Order ODE Solver",
    subtitle: "Solve any first-order linear differential equation using the integrating factor method.",
    exampleEquation: "y' - 3y = 6",
    exampleDescription: "Solve y' - 3y = 6.",
    steps: [
      { number: 1, title: "Identify P(x) and Q(x)", content: "P(x) = -3, Q(x) = 6.", result: "P = -3, Q = 6" },
      { number: 2, title: "Integrating factor", content: "μ = e^(∫-3dx) = e^(-3x).", result: "μ = e^(-3x)" },
      { number: 3, title: "Multiply and integrate", content: "d/dx[e^(-3x)y] = 6e^(-3x) → e^(-3x)y = -2e^(-3x) + C.", result: "y = -2 + Ce^(3x)" },
    ],
    finalAnswer: "y = -2 + Ce^(3x)",
    explanationTitle: "The Integrating Factor Method",
    explanationContent: "For y' + P(x)y = Q(x), compute μ(x) = e^(∫P(x)dx). Multiply through by μ to get d/dx[μy] = μQ. Integrate both sides and solve for y. This method always works for first-order linear equations.",
    faqItems: [
      { question: "Does the integrating factor method always work?", answer: "Yes, for any first-order linear ODE. The only challenge is computing the integrals ∫P(x)dx and ∫μQ(x)dx." },
    ],
    relatedLinks: [
      { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "constant-coefficient-solver",
    type: "solver",
    keywords: ["constant coefficient ode solver", "constant coefficient differential equation", "linear constant coefficient"],
    seoTitle: "Constant Coefficient ODE Solver — Free Step-by-Step Solutions",
    seoDescription: "Solve linear ODEs with constant coefficients using the characteristic equation method. Handles all root types: real, repeated, complex.",
    h1: "Constant Coefficient ODE Solver",
    subtitle: "Solve linear ODEs with constant coefficients by finding roots of the characteristic equation.",
    exampleEquation: "y'' + 2y' + 5y = 0",
    exampleDescription: "Solve with complex roots.",
    steps: [
      { number: 1, title: "Characteristic equation", content: "r² + 2r + 5 = 0.", result: "r² + 2r + 5 = 0" },
      { number: 2, title: "Find roots", content: "r = (-2 ± √(4-20))/2 = -1 ± 2i.", result: "r = -1 ± 2i" },
      { number: 3, title: "General solution", content: "Complex roots α±βi give e^(αx)(C₁cos(βx)+C₂sin(βx)).", result: "y = e^(-x)(C₁cos(2x) + C₂sin(2x))" },
    ],
    finalAnswer: "y = e^(-x)(C₁cos(2x) + C₂sin(2x))",
    explanationTitle: "Linear ODEs with Constant Coefficients",
    explanationContent: "For equations like ay'' + by' + cy = 0, the characteristic equation ar² + br + c = 0 completely determines the solution. Real distinct roots give exponentials, repeated roots add polynomial factors, and complex roots produce oscillatory solutions modulated by exponentials.",
    faqItems: [
      { question: "What if the characteristic equation has degree 3 or higher?", answer: "The same principle applies. Find all roots (possibly using numerical methods) and build the solution from the corresponding exponential/oscillatory terms." },
    ],
    relatedLinks: [
      { label: "Characteristic Equation Calculator", href: "/differential-equation-calculator/calculators/characteristic-equation-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "third-order-ode-solver",
    type: "solver",
    keywords: ["third order ode solver", "third order differential equation", "solve third order de"],
    seoTitle: "Third Order ODE Solver — Solve 3rd Order DEs Step by Step",
    seoDescription: "Solve third-order linear differential equations with constant coefficients. Find characteristic roots and build the general solution.",
    h1: "Third Order ODE Solver",
    subtitle: "Solve third-order linear ODEs by finding roots of the cubic characteristic equation.",
    exampleEquation: "y''' - 6y'' + 11y' - 6y = 0",
    exampleDescription: "Solve the third-order ODE y''' - 6y'' + 11y' - 6y = 0.",
    steps: [
      { number: 1, title: "Characteristic equation", content: "r³ - 6r² + 11r - 6 = 0.", result: "r³ - 6r² + 11r - 6 = 0" },
      { number: 2, title: "Factor", content: "Try r = 1: 1 - 6 + 11 - 6 = 0 ✓. Factor out (r-1).", result: "(r-1)(r²-5r+6) = (r-1)(r-2)(r-3) = 0" },
      { number: 3, title: "Roots", content: "r₁ = 1, r₂ = 2, r₃ = 3.", result: "Three distinct real roots" },
      { number: 4, title: "General solution", content: "y = C₁eˣ + C₂e²ˣ + C₃e³ˣ.", result: "y = C₁eˣ + C₂e²ˣ + C₃e³ˣ" },
    ],
    finalAnswer: "y = C₁eˣ + C₂e²ˣ + C₃e³ˣ",
    explanationTitle: "Solving Third-Order Linear ODEs",
    explanationContent: "Third-order ODEs require finding roots of a cubic characteristic equation. Use the rational root theorem to find one root, then factor the cubic into a linear factor times a quadratic. The quadratic can be solved with the quadratic formula. Three initial conditions are needed for a particular solution.",
    faqItems: [
      { question: "How many initial conditions does a third-order ODE need?", answer: "Three: typically y(x₀), y'(x₀), and y''(x₀)." },
    ],
    relatedLinks: [
      { label: "Characteristic Equation Calculator", href: "/differential-equation-calculator/calculators/characteristic-equation-calculator" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      mainCalcLink,
    ],
  },
];

// ======================================================================
// EXAMPLE PAGES
// ======================================================================
export const examplePages: PageConfig[] = [
  {
    slug: "solve-y-prime-equals-2x",
    type: "example",
    keywords: ["solve y'=2x", "dy/dx = 2x"],
    seoTitle: "Solve y' = 2x — Step-by-Step Differential Equation Example",
    seoDescription: "Step-by-step solution to the differential equation dy/dx = 2x. Learn how to integrate and find the general solution y = x² + C.",
    h1: "Solve y' = 2x — Worked Example",
    subtitle: "A beginner-friendly example showing how to solve by direct integration.",
    exampleEquation: "dy/dx = 2x",
    exampleDescription: "Find the general solution of dy/dx = 2x.",
    steps: [
      { number: 1, title: "Recognize the equation type", content: "This is directly integrable — y' equals a function of x only.", result: "dy = 2x dx" },
      { number: 2, title: "Integrate both sides", content: "∫dy = ∫2x dx.", result: "y = x² + C" },
    ],
    finalAnswer: "y = x² + C",
    explanationTitle: "Direct Integration of Differential Equations",
    explanationContent: "When a differential equation has the form dy/dx = f(x), the solution is found by direct integration: y = ∫f(x)dx + C. The constant C represents the family of solution curves.",
    faqItems: [
      { question: "Why is there a constant C?", answer: "Antiderivatives are only determined up to a constant. Each value of C gives a different solution curve." },
    ],
    relatedLinks: [
      { label: "Anti-Derivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator" },
      { label: "Introduction to DEs", href: "/differential-equation-calculator/tutorials/introduction-to-differential-equations" },
      mainCalcLink,
    ],
  },
  {
    slug: "radioactive-decay-equation",
    type: "example",
    keywords: ["radioactive decay differential equation", "radioactive decay equation", "half-life de"],
    seoTitle: "Radioactive Decay Differential Equation — Solved Example",
    seoDescription: "Solve the radioactive decay equation dN/dt = -λN. Find the exponential decay formula and calculate half-life.",
    h1: "Radioactive Decay Differential Equation",
    subtitle: "Model radioactive decay as a first-order separable ODE and derive the half-life formula.",
    exampleEquation: "dN/dt = -0.000121N, N(0) = 1000",
    exampleDescription: "Model C-14 decay (half-life ≈ 5730 years) starting with 1000 atoms.",
    steps: [
      { number: 1, title: "Identify the DE", content: "dN/dt = -λN with λ = 0.000121.", result: "First-order separable DE" },
      { number: 2, title: "Separate and integrate", content: "dN/N = -0.000121 dt.", result: "N(t) = Ce^(-0.000121t)" },
      { number: 3, title: "Apply IC", content: "N(0) = 1000.", result: "N(t) = 1000e^(-0.000121t)" },
    ],
    finalAnswer: "N(t) = 1000e^(-0.000121t)",
    explanationTitle: "The Radioactive Decay Equation",
    explanationContent: "Radioactive decay follows dN/dt = -λN. The solution N(t) = N₀e^(-λt) shows exponential decay. The half-life t₁/₂ = ln(2)/λ ≈ 0.693/λ.",
    faqItems: [
      { question: "How is half-life related to the decay constant?", answer: "t₁/₂ = ln(2)/λ ≈ 0.693/λ." },
    ],
    relatedLinks: [
      { label: "Separable Equation Calculator", href: "/differential-equation-calculator/calculators/separable-equation-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "rl-circuit-differential-equation",
    type: "example",
    keywords: ["rl circuit differential equation", "rl circuit ode", "inductor resistor circuit de"],
    seoTitle: "RL Circuit Differential Equation — Solved Example",
    seoDescription: "Solve the RL circuit equation L(dI/dt) + RI = V step by step. Find current as a function of time.",
    h1: "RL Circuit Differential Equation",
    subtitle: "Model an RL circuit as a first-order linear ODE and solve for current.",
    exampleEquation: "0.5(dI/dt) + 10I = 20, I(0) = 0",
    exampleDescription: "Find current in an RL circuit with L=0.5H, R=10Ω, V=20V.",
    steps: [
      { number: 1, title: "Standard form", content: "dI/dt + 20I = 40.", result: "P(t) = 20, Q(t) = 40" },
      { number: 2, title: "Integrating factor", content: "μ = e^(20t).", result: "μ = e^(20t)" },
      { number: 3, title: "Solve", content: "I = 2 + Ce^(-20t). Apply I(0) = 0: C = -2.", result: "I(t) = 2(1 - e^(-20t))" },
    ],
    finalAnswer: "I(t) = 2(1 - e^(-20t)) amperes",
    explanationTitle: "RL Circuit Analysis",
    explanationContent: "An RL circuit with a constant voltage source V satisfies L(dI/dt) + RI = V. This is a first-order linear ODE with solution I(t) = V/R(1 - e^(-Rt/L)). The current rises exponentially from 0 to V/R with time constant τ = L/R.",
    faqItems: [
      { question: "What is the time constant?", answer: "τ = L/R. After one time constant, the current reaches about 63.2% of its final value." },
    ],
    relatedLinks: [
      { label: "Linear ODE Calculator", href: "/differential-equation-calculator/calculators/linear-ode-calculator" },
      { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "rc-circuit-differential-equation",
    type: "example",
    keywords: ["rc circuit differential equation", "rc circuit ode", "capacitor resistor de"],
    seoTitle: "RC Circuit Differential Equation — Solved Example",
    seoDescription: "Solve the RC circuit equation R(dQ/dt) + Q/C = V. Find charge and current as functions of time.",
    h1: "RC Circuit Differential Equation",
    subtitle: "Model an RC circuit as a first-order linear ODE and solve for charge.",
    exampleEquation: "100(dQ/dt) + Q/0.01 = 10, Q(0) = 0",
    exampleDescription: "R=100Ω, C=0.01F, V=10V.",
    steps: [
      { number: 1, title: "Simplify", content: "dQ/dt + Q = 0.1.", result: "dQ/dt + Q = 0.1" },
      { number: 2, title: "Solve", content: "Q = 0.1 + Ce^(-t). Apply Q(0) = 0.", result: "Q(t) = 0.1(1 - e^(-t))" },
      { number: 3, title: "Find current", content: "I = dQ/dt = 0.1e^(-t).", result: "I(t) = 0.1e^(-t)" },
    ],
    finalAnswer: "Q(t) = 0.1(1 - e^(-t)), I(t) = 0.1e^(-t)",
    explanationTitle: "RC Circuit Analysis",
    explanationContent: "An RC circuit satisfies R(dQ/dt) + Q/C = V. The charge Q(t) = CV(1 - e^(-t/RC)) rises to its maximum value CV with time constant τ = RC. The current I(t) = (V/R)e^(-t/RC) starts at V/R and decays exponentially.",
    faqItems: [
      { question: "What is the time constant of an RC circuit?", answer: "τ = RC. After τ seconds, the capacitor is about 63.2% charged." },
    ],
    relatedLinks: [
      { label: "RL Circuit DE Example", href: "/differential-equation-calculator/examples/rl-circuit-differential-equation" },
      mainCalcLink,
    ],
  },
  {
    slug: "mixing-problem-differential-equation",
    type: "example",
    keywords: ["mixing problem differential equation", "mixing tank de", "brine problem de"],
    seoTitle: "Mixing Problem Differential Equation — Solved Example",
    seoDescription: "Solve mixing tank problems using differential equations. Find the amount of substance in a tank as a function of time.",
    h1: "Mixing Problem Differential Equation",
    subtitle: "Model mixing/dilution tank problems as first-order linear ODEs.",
    exampleEquation: "dA/dt = 5 - A/20, A(0) = 0",
    exampleDescription: "Brine flows into a 100-gal tank at 5 gal/min with 1 lb/gal salt. Tank starts with pure water. Well-mixed outflow at 5 gal/min.",
    steps: [
      { number: 1, title: "Set up rate equation", content: "Rate in = 5 lb/min. Rate out = A/20 lb/min (A/100 · 5).", result: "dA/dt = 5 - A/20" },
      { number: 2, title: "Solve linear ODE", content: "Integrating factor: e^(t/20).", result: "A = 100 + Ce^(-t/20)" },
      { number: 3, title: "Apply IC", content: "A(0) = 0: C = -100.", result: "A(t) = 100(1 - e^(-t/20))" },
    ],
    finalAnswer: "A(t) = 100(1 - e^(-t/20)) lbs of salt",
    explanationTitle: "Mixing Problems in DEs",
    explanationContent: "Mixing problems model the amount of substance in a tank: dA/dt = (rate in) - (rate out). The rate in is (flow rate in)(concentration in). The rate out is (A/volume)(flow rate out). This gives a first-order linear ODE.",
    faqItems: [
      { question: "What if the volume changes?", answer: "If inflow ≠ outflow, the volume V(t) changes with time. Replace the constant volume with V(t) = V₀ + (rate_in - rate_out)·t in the ODE." },
    ],
    relatedLinks: [
      { label: "Linear ODE Calculator", href: "/differential-equation-calculator/calculators/linear-ode-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "logistic-growth-ivp",
    type: "example",
    keywords: ["logistic growth initial value problem", "solve logistic equation ivp", "logistic growth example"],
    seoTitle: "Logistic Growth IVP — Solved Example with Step-by-Step Solution",
    seoDescription: "Solve a logistic growth initial value problem dP/dt = rP(1 - P/K). Find the population as a function of time.",
    h1: "Logistic Growth IVP — Worked Example",
    subtitle: "Solve a logistic growth equation with an initial condition using partial fractions.",
    exampleEquation: "dP/dt = 0.5P(1 - P/100), P(0) = 10",
    exampleDescription: "Population with growth rate r=0.5, carrying capacity K=100, initial population 10.",
    steps: [
      { number: 1, title: "Separate variables", content: "dP/[P(1 - P/100)] = 0.5 dt.", result: "Use partial fractions on the left" },
      { number: 2, title: "Partial fractions", content: "1/[P(1-P/100)] = 1/P + (1/100)/(1-P/100).", result: "[1/P + 1/(100-P)]dP = 0.5 dt" },
      { number: 3, title: "Integrate", content: "ln|P| - ln|100-P| = 0.5t + C₁.", result: "ln(P/(100-P)) = 0.5t + C₁" },
      { number: 4, title: "Apply IC and solve", content: "At t=0, P=10: C₁ = ln(10/90) = ln(1/9). Solve for P.", result: "P(t) = 100/(1 + 9e^(-0.5t))" },
    ],
    finalAnswer: "P(t) = 100/(1 + 9e^(-0.5t))",
    explanationTitle: "The Logistic Growth Model",
    explanationContent: "The logistic equation dP/dt = rP(1 - P/K) models population growth with a carrying capacity K. The solution is P(t) = K/(1 + ((K-P₀)/P₀)e^(-rt)). The population follows an S-shaped curve, growing rapidly at first then leveling off at K.",
    faqItems: [
      { question: "What happens as t → ∞?", answer: "P(t) → K = 100. The population approaches the carrying capacity." },
      { question: "At what population does the growth rate peak?", answer: "At P = K/2 = 50. This is the inflection point of the logistic curve." },
    ],
    relatedLinks: [
      { label: "Logistic Growth Tutorial", href: "/differential-equation-calculator/tutorials/logistic-growth-equation" },
      { label: "Population Growth DE", href: "/differential-equation-calculator/tutorials/population-growth-differential-equation" },
      mainCalcLink,
    ],
  },
  {
    slug: "separable-equation-example",
    type: "example",
    keywords: ["separable equation example", "separable de example", "separation of variables example"],
    seoTitle: "Separable Equation Example — Step-by-Step Solution",
    seoDescription: "Complete worked example of solving a separable differential equation by separating variables and integrating both sides.",
    h1: "Separable Equation Example",
    subtitle: "Step-by-step solution of a separable differential equation.",
    exampleEquation: "dy/dx = (1+y²)/(1+x²)",
    exampleDescription: "Solve dy/dx = (1+y²)/(1+x²) with y(0) = 1.",
    steps: [
      { number: 1, title: "Separate", content: "dy/(1+y²) = dx/(1+x²).", result: "dy/(1+y²) = dx/(1+x²)" },
      { number: 2, title: "Integrate", content: "arctan(y) = arctan(x) + C.", result: "arctan(y) = arctan(x) + C" },
      { number: 3, title: "Apply IC", content: "y(0) = 1: arctan(1) = arctan(0) + C → π/4 = C.", result: "C = π/4" },
      { number: 4, title: "Solve for y", content: "y = tan(arctan(x) + π/4).", result: "y = (x + 1)/(1 - x) using tan addition" },
    ],
    finalAnswer: "y = (x + 1)/(1 - x)",
    explanationTitle: "Solving Separable Equations by Example",
    explanationContent: "This example demonstrates the full process: separate variables, integrate, apply initial conditions, and simplify. The arctangent integral and tangent addition formula make this a rich example combining calculus and trigonometry.",
    faqItems: [
      { question: "What is the domain of the solution?", answer: "The solution y = (1+x)/(1-x) has a vertical asymptote at x = 1, so the domain is x < 1." },
    ],
    relatedLinks: [
      { label: "Separable Equation Calculator", href: "/differential-equation-calculator/calculators/separable-equation-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "laplace-transform-ivp-example",
    type: "example",
    keywords: ["laplace transform ivp example", "solve ivp using laplace", "laplace transform example"],
    seoTitle: "Solve an IVP Using Laplace Transforms — Worked Example",
    seoDescription: "Step-by-step example of solving an initial value problem using Laplace transforms. Transform, solve algebraically, and invert.",
    h1: "Laplace Transform IVP Example",
    subtitle: "Solve an initial value problem using the Laplace transform method.",
    exampleEquation: "y'' + 4y = 0, y(0) = 2, y'(0) = 0",
    exampleDescription: "Solve using Laplace transforms.",
    steps: [
      { number: 1, title: "Take Laplace transform", content: "L{y''} + 4L{y} = 0 → s²Y - 2s + 4Y = 0.", result: "(s² + 4)Y = 2s" },
      { number: 2, title: "Solve for Y(s)", content: "Y(s) = 2s/(s² + 4).", result: "Y(s) = 2s/(s² + 4)" },
      { number: 3, title: "Inverse transform", content: "L⁻¹{s/(s² + 4)} = cos(2t).", result: "y(t) = 2cos(2t)" },
    ],
    finalAnswer: "y(t) = 2cos(2t)",
    explanationTitle: "The Laplace Transform Method for IVPs",
    explanationContent: "The Laplace transform method: (1) Take L of both sides, using initial conditions. (2) Solve the algebraic equation for Y(s). (3) Use partial fractions and inverse transform tables to find y(t). This method automatically incorporates initial conditions.",
    faqItems: [
      { question: "Why use Laplace over other methods?", answer: "Laplace handles initial conditions directly, works well with piecewise/discontinuous forcing, and avoids solving homogeneous + particular solutions separately." },
    ],
    relatedLinks: [
      { label: "Laplace Transform Calculator", href: "/differential-equation-calculator/calculators/laplace-transform-calculator" },
      { label: "Laplace Transform Tutorial", href: "/differential-equation-calculator/tutorials/laplace-transform" },
      mainCalcLink,
    ],
  },
  {
    slug: "wronskian-example",
    type: "example",
    keywords: ["wronskian example", "wronskian calculation example", "compute wronskian"],
    seoTitle: "Wronskian Example — Step-by-Step Computation",
    seoDescription: "Complete worked example computing the Wronskian of two functions to test linear independence.",
    h1: "Wronskian Computation Example",
    subtitle: "Step-by-step computation of the Wronskian determinant.",
    exampleEquation: "W(sin(x), cos(x))",
    exampleDescription: "Compute the Wronskian of sin(x) and cos(x).",
    steps: [
      { number: 1, title: "Set up", content: "y₁ = sin(x), y₂ = cos(x). y₁' = cos(x), y₂' = -sin(x).", result: "W = |sin(x)  cos(x)| / |cos(x)  -sin(x)|" },
      { number: 2, title: "Compute determinant", content: "W = sin(x)·(-sin(x)) - cos(x)·cos(x).", result: "W = -sin²(x) - cos²(x) = -1" },
      { number: 3, title: "Conclusion", content: "W = -1 ≠ 0 everywhere.", result: "sin(x) and cos(x) are linearly independent" },
    ],
    finalAnswer: "W(sin(x), cos(x)) = -1 → Linearly independent",
    explanationTitle: "Interpreting the Wronskian",
    explanationContent: "A nonzero Wronskian at any point guarantees linear independence. For solutions of a linear ODE, the Wronskian is either identically zero (dependent) or never zero (independent) — Abel's theorem.",
    faqItems: [
      { question: "Can the Wronskian be negative?", answer: "Yes. The sign doesn't matter; only whether it's zero or nonzero determines independence." },
    ],
    relatedLinks: [
      { label: "Wronskian Calculator", href: "/differential-equation-calculator/calculators/wronskian-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "euler-method-example",
    type: "example",
    keywords: ["euler method example", "euler's method worked example", "euler approximation example"],
    seoTitle: "Euler's Method Example — Step-by-Step Numerical Approximation",
    seoDescription: "Complete worked example of Euler's method for approximating solutions to differential equations. Shows each step of the iteration.",
    h1: "Euler's Method — Worked Example",
    subtitle: "Approximate the solution to a DE numerically using Euler's method.",
    exampleEquation: "dy/dx = x + y, y(0) = 1, h = 0.1",
    exampleDescription: "Approximate y(0.3) using Euler's method with step size h = 0.1.",
    steps: [
      { number: 1, title: "Step 1: x₀=0, y₀=1", content: "y₁ = y₀ + h·f(x₀,y₀) = 1 + 0.1·(0+1).", result: "y₁ = 1.1 at x₁ = 0.1" },
      { number: 2, title: "Step 2: x₁=0.1, y₁=1.1", content: "y₂ = 1.1 + 0.1·(0.1+1.1).", result: "y₂ = 1.22 at x₂ = 0.2" },
      { number: 3, title: "Step 3: x₂=0.2, y₂=1.22", content: "y₃ = 1.22 + 0.1·(0.2+1.22).", result: "y₃ = 1.362 at x₃ = 0.3" },
    ],
    finalAnswer: "y(0.3) ≈ 1.362",
    explanationTitle: "Euler's Method",
    explanationContent: "Euler's method uses the tangent line approximation: y_{n+1} = y_n + h·f(x_n, y_n). Starting from the initial condition, each step advances by h in x and updates y along the tangent. Smaller h gives better accuracy but requires more steps.",
    faqItems: [
      { question: "How accurate is Euler's method?", answer: "The global error is O(h). Halving h roughly halves the error. For better accuracy, use improved Euler or Runge-Kutta methods." },
    ],
    relatedLinks: [
      { label: "Euler Method Calculator", href: "/differential-equation-calculator/calculators/improved-euler-method-calculator" },
      mainCalcLink,
    ],
  },
];

// ======================================================================
// SOLVE (PROGRAMMATIC LONG-TAIL) PAGES
// ======================================================================
export const solvePages: PageConfig[] = [
  {
    slug: "derivative-of-e-to-the-x",
    type: "solve",
    keywords: ["derivative of e^x", "d/dx e^x"],
    seoTitle: "Derivative of e^x — Step-by-Step Solution",
    seoDescription: "Find the derivative of e^x step by step. Learn why e^x is its own derivative.",
    h1: "Derivative of e^x",
    subtitle: "The exponential function e^x is unique: it equals its own derivative.",
    exampleEquation: "d/dx [e^x] = ?",
    exampleDescription: "Find the derivative of e^x.",
    steps: [
      { number: 1, title: "Apply the derivative rule", content: "d/dx [e^x] = e^x.", result: "d/dx [e^x] = e^x" },
      { number: 2, title: "Verify", content: "lim(h→0) [e^(x+h) - e^x]/h = e^x.", result: "Verified ✓" },
    ],
    finalAnswer: "d/dx [e^x] = e^x",
    explanationTitle: "Why Is e^x Its Own Derivative?",
    explanationContent: "The function e^x is the solution to dy/dx = y with y(0) = 1. The number e ≈ 2.71828 is chosen precisely so that d/dx[e^x] = e^x.",
    faqItems: [
      { question: "What is the derivative of e^(ax)?", answer: "d/dx[e^(ax)] = a·e^(ax) by the chain rule." },
    ],
    relatedLinks: [
      { label: "Chain Rule Calculator", href: "/differential-equation-calculator/calculators/chain-rule-derivative-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "ax2-plus-bx-plus-c",
    type: "solve",
    keywords: ["ax2+bx+c", "ax²+bx+c", "standard form quadratic"],
    seoTitle: "ax² + bx + c — Quadratic Equation Standard Form Explained",
    seoDescription: "Understand the standard form quadratic ax² + bx + c = 0. Find roots using the quadratic formula.",
    h1: "ax² + bx + c — Quadratic Standard Form",
    subtitle: "The complete guide to the standard form quadratic equation.",
    exampleEquation: "2x² - 5x + 3 = 0",
    exampleDescription: "Solve using the quadratic formula.",
    steps: [
      { number: 1, title: "Identify coefficients", content: "a = 2, b = -5, c = 3.", result: "a = 2, b = -5, c = 3" },
      { number: 2, title: "Discriminant", content: "Δ = 25 - 24 = 1.", result: "Δ = 1 > 0 → two real roots" },
      { number: 3, title: "Quadratic formula", content: "x = (5 ± 1)/4.", result: "x = 3/2 or x = 1" },
    ],
    finalAnswer: "x = 3/2 or x = 1",
    explanationTitle: "Understanding ax² + bx + c",
    explanationContent: "The discriminant Δ = b² - 4ac determines root count. The vertex is at x = -b/(2a). Quadratic equations arise as characteristic equations of second-order ODEs.",
    faqItems: [
      { question: "How does this relate to differential equations?", answer: "The characteristic equation of ay'' + by' + cy = 0 is ar² + br + c = 0." },
    ],
    relatedLinks: [
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "derivative-of-x-squared",
    type: "solve",
    keywords: ["derivative of x^2", "d/dx x²", "derivative of x squared"],
    seoTitle: "Derivative of x² — Step-by-Step Solution",
    seoDescription: "Find d/dx[x²] = 2x using the power rule. Simple step-by-step solution.",
    h1: "Derivative of x²",
    subtitle: "Apply the power rule: d/dx[x²] = 2x.",
    exampleEquation: "d/dx [x²] = ?",
    exampleDescription: "Find the derivative of x² using the power rule.",
    steps: [
      { number: 1, title: "Power rule", content: "d/dx[xⁿ] = nxⁿ⁻¹. Here n = 2.", result: "d/dx[x²] = 2x²⁻¹ = 2x" },
    ],
    finalAnswer: "d/dx [x²] = 2x",
    explanationTitle: "The Power Rule",
    explanationContent: "The power rule d/dx[xⁿ] = nxⁿ⁻¹ is the most fundamental differentiation rule. For x², n = 2, giving 2x. This result means x² has slope 2x: at x=1 the slope is 2, at x=3 the slope is 6.",
    faqItems: [
      { question: "What is the derivative of x³?", answer: "d/dx[x³] = 3x² by the power rule." },
    ],
    relatedLinks: [
      { label: "Chain Rule Calculator", href: "/differential-equation-calculator/calculators/chain-rule-derivative-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "derivative-of-cos-x",
    type: "solve",
    keywords: ["derivative of cos x", "d/dx cos x"],
    seoTitle: "Derivative of cos(x) — Step-by-Step Solution",
    seoDescription: "Find d/dx[cos(x)] = -sin(x) step by step.",
    h1: "Derivative of cos(x)",
    subtitle: "d/dx[cos(x)] = -sin(x).",
    exampleEquation: "d/dx [cos(x)] = ?",
    exampleDescription: "Find the derivative of cos(x).",
    steps: [
      { number: 1, title: "Apply the rule", content: "d/dx[cos(x)] = -sin(x).", result: "-sin(x)" },
      { number: 2, title: "Note the negative sign", content: "The negative distinguishes it from d/dx[sin(x)] = cos(x).", result: "d/dx[cos(x)] = -sin(x)" },
    ],
    finalAnswer: "d/dx [cos(x)] = -sin(x)",
    explanationTitle: "Derivative of cos(x)",
    explanationContent: "Using the limit definition or the unit circle, d/dx[cos(x)] = -sin(x). The negative sign is crucial and often forgotten.",
    faqItems: [
      { question: "What is d/dx[cos(ax)]?", answer: "d/dx[cos(ax)] = -a·sin(ax) by the chain rule." },
    ],
    relatedLinks: [
      { label: "Chain Rule Calculator", href: "/differential-equation-calculator/calculators/chain-rule-derivative-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "derivative-of-e-to-the-2x",
    type: "solve",
    keywords: ["derivative of e^2x", "d/dx e^(2x)"],
    seoTitle: "Derivative of e^(2x) — Step-by-Step Solution",
    seoDescription: "Find d/dx[e^(2x)] = 2e^(2x) using the chain rule.",
    h1: "Derivative of e^(2x)",
    subtitle: "Apply the chain rule: d/dx[e^(2x)] = 2e^(2x).",
    exampleEquation: "d/dx [e^(2x)] = ?",
    exampleDescription: "Find the derivative of e^(2x).",
    steps: [
      { number: 1, title: "Chain rule", content: "d/dx[e^(u)] = e^(u) · u'. Here u = 2x, u' = 2.", result: "d/dx[e^(2x)] = 2e^(2x)" },
    ],
    finalAnswer: "d/dx [e^(2x)] = 2e^(2x)",
    explanationTitle: "Chain Rule with Exponentials",
    explanationContent: "For d/dx[e^(f(x))], the chain rule gives e^(f(x)) · f'(x). With f(x) = 2x, f'(x) = 2.",
    faqItems: [
      { question: "What is d/dx[e^(3x²)]?", answer: "d/dx[e^(3x²)] = 6x·e^(3x²) by the chain rule." },
    ],
    relatedLinks: [
      { label: "Chain Rule Calculator", href: "/differential-equation-calculator/calculators/chain-rule-derivative-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "integral-of-sec-x-tan-x",
    type: "solve",
    keywords: ["integral of sec(x)tan(x)", "antiderivative of secx tanx"],
    seoTitle: "Integral of sec(x)tan(x) — Step-by-Step Solution",
    seoDescription: "Find ∫sec(x)tan(x)dx = sec(x) + C.",
    h1: "Integral of sec(x)tan(x)",
    subtitle: "∫sec(x)tan(x)dx = sec(x) + C.",
    exampleEquation: "∫sec(x)tan(x)dx = ?",
    exampleDescription: "Find the indefinite integral.",
    steps: [
      { number: 1, title: "Recall", content: "d/dx[sec(x)] = sec(x)tan(x).", result: "∫sec(x)tan(x)dx = sec(x) + C" },
    ],
    finalAnswer: "∫sec(x)tan(x)dx = sec(x) + C",
    explanationTitle: "Standard Integral Result",
    explanationContent: "Since d/dx[sec(x)] = sec(x)tan(x), the antiderivative is sec(x) + C.",
    faqItems: [
      { question: "What is d/dx[sec(x)]?", answer: "d/dx[sec(x)] = sec(x)tan(x)." },
    ],
    relatedLinks: [
      { label: "Anti-Derivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator" },
      mainCalcLink,
    ],
  },
];

// ======================================================================
// TUTORIAL PAGES
// ======================================================================
export const tutorialPages: PageConfig[] = [
  {
    slug: "order-of-differential-equation",
    type: "tutorial",
    keywords: ["order of differential equation", "degree of differential equation"],
    seoTitle: "Order of a Differential Equation — Complete Tutorial",
    seoDescription: "Learn how to determine the order and degree of a differential equation with examples.",
    h1: "Order of a Differential Equation",
    subtitle: "How to classify differential equations by order and degree.",
    exampleEquation: "y''' + 2y'' - y' + y = 0",
    exampleDescription: "Determine the order and degree.",
    steps: [
      { number: 1, title: "Find the highest derivative", content: "The equation contains y'''.", result: "Highest derivative: y''' (third derivative)" },
      { number: 2, title: "Determine the order", content: "Order = highest derivative present.", result: "Order = 3" },
      { number: 3, title: "Determine the degree", content: "Highest power of the highest derivative.", result: "Degree = 1 (y''' appears to the first power)" },
    ],
    finalAnswer: "Order = 3, Degree = 1",
    explanationTitle: "Order vs Degree",
    explanationContent: "The order of a DE is the highest derivative present. The degree is the power of the highest-order derivative (only defined when the equation is polynomial in derivatives).",
    faqItems: [
      { question: "What is a first-order DE?", answer: "A DE whose highest derivative is y' (first derivative)." },
      { question: "Can the degree be undefined?", answer: "Yes, if the equation involves non-polynomial expressions of derivatives (e.g., sin(y'))." },
    ],
    relatedLinks: [
      { label: "Introduction to DEs", href: "/differential-equation-calculator/tutorials/introduction-to-differential-equations" },
      mainCalcLink,
    ],
  },
  {
    slug: "linear-vs-nonlinear-de",
    type: "tutorial",
    keywords: ["linear vs nonlinear differential equation", "linear de", "nonlinear de"],
    seoTitle: "Linear vs Nonlinear Differential Equations — Tutorial",
    seoDescription: "Learn the difference between linear and nonlinear differential equations with clear examples and classification rules.",
    h1: "Linear vs Nonlinear Differential Equations",
    subtitle: "How to determine if a differential equation is linear or nonlinear.",
    exampleEquation: "y'' + sin(y) = 0",
    exampleDescription: "Classify y'' + sin(y) = 0.",
    steps: [
      { number: 1, title: "Check linearity criteria", content: "y and its derivatives must appear to the first power only, with no products of y terms.", result: "sin(y) is nonlinear in y" },
      { number: 2, title: "Classify", content: "Since sin(y) is not linear in y, the equation is nonlinear.", result: "Nonlinear second-order ODE" },
    ],
    finalAnswer: "Nonlinear (sin(y) is not a linear function of y)",
    explanationTitle: "What Makes a DE Linear?",
    explanationContent: "A DE is linear if y and all its derivatives appear only to the first power and are not multiplied together. The coefficients can be functions of x. Examples: y' + 2y = x is linear. y·y' = 1, y'' + y² = 0, and y'' + sin(y) = 0 are nonlinear.",
    faqItems: [
      { question: "Is y' + xy = x² linear?", answer: "Yes. y and y' appear to the first power only. The coefficient x and forcing function x² are functions of x, which is allowed." },
    ],
    relatedLinks: [
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      mainCalcLink,
    ],
  },
  {
    slug: "existence-uniqueness-theorem",
    type: "tutorial",
    keywords: ["existence and uniqueness theorem", "picard theorem", "existence uniqueness ode"],
    seoTitle: "Existence & Uniqueness Theorem — Differential Equations Tutorial",
    seoDescription: "Understand the existence and uniqueness theorem for ODEs. Learn when a differential equation has a unique solution.",
    h1: "Existence and Uniqueness Theorem",
    subtitle: "When does an initial value problem have a unique solution?",
    exampleEquation: "y' = f(x,y), y(x₀) = y₀",
    exampleDescription: "State conditions for existence and uniqueness.",
    steps: [
      { number: 1, title: "Existence condition", content: "f(x,y) must be continuous in a region containing (x₀, y₀).", result: "Continuity of f → solution exists" },
      { number: 2, title: "Uniqueness condition", content: "∂f/∂y must also be continuous in that region.", result: "Continuity of ∂f/∂y → solution is unique" },
      { number: 3, title: "Example failure", content: "y' = y^(2/3), y(0) = 0. Here ∂f/∂y = (2/3)y^(-1/3) is not continuous at y = 0.", result: "Uniqueness fails: y = 0 and y = (x/3)³ both satisfy the IVP" },
    ],
    finalAnswer: "Both f and ∂f/∂y continuous near (x₀, y₀) ⟹ unique solution exists",
    explanationTitle: "The Picard-Lindelöf Theorem",
    explanationContent: "If f(x,y) is continuous near (x₀, y₀), a solution to y' = f(x,y), y(x₀) = y₀ exists. If ∂f/∂y is also continuous there, the solution is unique. This theorem is fundamental: it tells us when our initial value problem is well-posed.",
    faqItems: [
      { question: "What happens when uniqueness fails?", answer: "Multiple solutions pass through the same initial point. This occurs at points where ∂f/∂y is discontinuous or undefined." },
    ],
    relatedLinks: [
      { label: "Initial Value Problem Solver", href: "/differential-equation-calculator/solvers/initial-value-problem-solver" },
      { label: "Introduction to DEs", href: "/differential-equation-calculator/tutorials/introduction-to-differential-equations" },
      mainCalcLink,
    ],
  },
  {
    slug: "phase-portrait-tutorial",
    type: "tutorial",
    keywords: ["phase portrait", "phase plane", "phase portrait differential equation"],
    seoTitle: "Phase Portraits — Differential Equations Tutorial",
    seoDescription: "Learn to sketch and analyze phase portraits for systems of differential equations. Classify equilibria: nodes, spirals, saddles, centers.",
    h1: "Phase Portraits Tutorial",
    subtitle: "Classify equilibria and sketch phase portraits for 2D systems.",
    exampleEquation: "x' = -x + y, y' = -y",
    exampleDescription: "Sketch the phase portrait and classify the equilibrium at the origin.",
    steps: [
      { number: 1, title: "Write as matrix system", content: "X' = AX where A = [[-1, 1], [0, -1]].", result: "A = [[-1, 1], [0, -1]]" },
      { number: 2, title: "Find eigenvalues", content: "det(A - λI) = (-1-λ)² = 0.", result: "λ = -1 (repeated)" },
      { number: 3, title: "Classify", content: "Repeated negative eigenvalue → stable degenerate node.", result: "Stable degenerate node (star/improper node)" },
    ],
    finalAnswer: "Stable degenerate node at the origin",
    explanationTitle: "Phase Portrait Classification",
    explanationContent: "For X' = AX, eigenvalues of A determine behavior: real distinct with same sign → node, opposite sign → saddle, complex with nonzero real part → spiral, pure imaginary → center, repeated → degenerate node. Negative real parts mean stable.",
    faqItems: [
      { question: "What is a saddle point?", answer: "An equilibrium with one positive and one negative eigenvalue. Solutions approach along one direction and recede along the other." },
    ],
    relatedLinks: [
      { label: "Systems of DE Solver", href: "/differential-equation-calculator/solvers/systems-of-differential-equations" },
      { label: "Equilibrium Calculator", href: "/differential-equation-calculator/calculators/equilibrium-solution-calculator" },
      mainCalcLink,
    ],
  },
];

// ======================================================================
// METHOD PAGES
// ======================================================================
export const methodPages: PageConfig[] = [
  {
    slug: "runge-kutta-method",
    type: "method",
    keywords: ["runge kutta method", "rk4 method", "runge-kutta 4th order"],
    seoTitle: "Runge-Kutta Method (RK4) — Step-by-Step Tutorial",
    seoDescription: "Learn the 4th-order Runge-Kutta method for numerical ODE solving. Step-by-step algorithm with worked example.",
    h1: "Runge-Kutta Method (RK4)",
    subtitle: "The most widely used numerical method for solving ODEs.",
    exampleEquation: "y' = x + y, y(0) = 1, h = 0.1",
    exampleDescription: "Approximate y(0.1) using RK4.",
    steps: [
      { number: 1, title: "Compute k₁", content: "k₁ = h·f(x₀,y₀) = 0.1·(0+1) = 0.1.", result: "k₁ = 0.1" },
      { number: 2, title: "Compute k₂", content: "k₂ = h·f(x₀+h/2, y₀+k₁/2) = 0.1·(0.05+1.05) = 0.11.", result: "k₂ = 0.11" },
      { number: 3, title: "Compute k₃", content: "k₃ = h·f(x₀+h/2, y₀+k₂/2) = 0.1·(0.05+1.055) = 0.1105.", result: "k₃ = 0.1105" },
      { number: 4, title: "Compute k₄", content: "k₄ = h·f(x₀+h, y₀+k₃) = 0.1·(0.1+1.1105) = 0.12105.", result: "k₄ = 0.12105" },
      { number: 5, title: "Update y", content: "y₁ = y₀ + (k₁+2k₂+2k₃+k₄)/6.", result: "y(0.1) ≈ 1.11034" },
    ],
    finalAnswer: "y(0.1) ≈ 1.11034",
    explanationTitle: "Why RK4?",
    explanationContent: "The 4th-order Runge-Kutta method combines four slope estimates (k₁ through k₄) to achieve O(h⁴) accuracy — much better than Euler's O(h). It's the default numerical ODE solver in most scientific software.",
    faqItems: [
      { question: "How does RK4 compare to Euler's method?", answer: "RK4 has global error O(h⁴) vs O(h) for Euler. With h=0.1, RK4 is roughly 1000× more accurate." },
    ],
    relatedLinks: [
      { label: "Euler Method Calculator", href: "/differential-equation-calculator/calculators/improved-euler-method-calculator" },
      mainCalcLink,
    ],
  },
  {
    slug: "integrating-factor-method-tutorial",
    type: "method",
    keywords: ["integrating factor method steps", "integrating factor technique"],
    seoTitle: "Integrating Factor Method — Step-by-Step Guide",
    seoDescription: "Master the integrating factor method for first-order linear ODEs. Detailed guide with examples.",
    h1: "Integrating Factor Method",
    subtitle: "A systematic approach to solving y' + P(x)y = Q(x).",
    exampleEquation: "y' + (2/x)y = x²",
    exampleDescription: "Solve using an integrating factor.",
    steps: [
      { number: 1, title: "Integrating factor", content: "μ = e^(∫2/x dx) = e^(2ln|x|) = x².", result: "μ = x²" },
      { number: 2, title: "Multiply through", content: "x²y' + 2xy = x⁴ → d/dx[x²y] = x⁴.", result: "d/dx[x²y] = x⁴" },
      { number: 3, title: "Integrate", content: "x²y = x⁵/5 + C → y = x³/5 + C/x².", result: "y = x³/5 + C/x²" },
    ],
    finalAnswer: "y = x³/5 + C/x²",
    explanationTitle: "When to Use Integrating Factors",
    explanationContent: "Use this method for any first-order linear ODE y' + P(x)y = Q(x). The integrating factor μ = e^(∫P dx) always works. The challenge is computing the integrals.",
    faqItems: [
      { question: "Can integrating factors be used for nonlinear equations?", answer: "Sometimes. Certain nonlinear equations can be made exact by multiplying by a suitable function, but there's no general formula." },
    ],
    relatedLinks: [
      { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
      mainCalcLink,
    ],
  },
];

// ======================================================================
// IMPORTS FROM BULK CONFIG FILES
// ======================================================================
import { extraCalculatorPages } from "./configs/calculatorConfigs";
import { extraSolverPages } from "./configs/solverConfigs";
import { extraExamplePages } from "./configs/exampleConfigs";
import { extraTutorialPages } from "./configs/tutorialConfigs";
import { extraSolvePages, extraMethodPages } from "./configs/solveConfigs";
import { applicationPages } from "./configs/applicationConfigs";
import { learnPages } from "./configs/learnConfigs";
import { additionalSolvePages } from "./configs/additionalSolveConfigs";
import { onlineSolverPages } from "./configs/onlineSolverConfigs";
import { basicCalculatorPages } from "./configs/basicCalculatorConfigs";
import { advancedToolPages } from "./configs/advancedToolConfigs";
import { cluster1to8MissingPages } from "./configs/cluster1to8MissingConfigs";
import { cluster12to20MissingPages } from "./configs/cluster12to20MissingConfigs";
import { batch2MissingPages } from "./configs/batch2MissingConfigs";
import { batch3ExpansionPages } from "./configs/batch3ExpansionConfigs";
import { batch4ExpansionPages } from "./configs/batch4ExpansionConfigs";
import { batch5ExpansionPages } from "./configs/batch5ExpansionConfigs";
import { batch6ExpansionPages } from "./configs/batch6ExpansionConfigs";
import { batch7AlgebraPages } from "./configs/batch7AlgebraConfigs";
import { batch8CalculusPages } from "./configs/batch8CalculusConfigs";
import { batch9ODEPages } from "./configs/batch9ODEConfigs";
import { batch10LinearAlgebraPages } from "./configs/batch10LinearAlgebraConfigs";
import { batch11PhysicsPages } from "./configs/batch11PhysicsConfigs";
import { batch12AdvancedPages } from "./configs/batch12AdvancedConfigs";
import { queryAlgebraPages } from "./configs/queryAlgebraConfigs";
import { queryDerivativePages } from "./configs/queryDerivativeConfigs";
import { queryIntegralPages } from "./configs/queryIntegralConfigs";
import { queryODEPages } from "./configs/queryODEConfigs";
import { queryAlgebraExpansionPages } from "./configs/queryAlgebraExpansionConfigs";
import { queryDerivativeExpansionPages } from "./configs/queryDerivativeExpansionConfigs";
import { queryIntegralExpansionPages } from "./configs/queryIntegralExpansionConfigs";
import { queryODEExpansionPages } from "./configs/queryODEExpansionConfigs";
import { emathhelpGapPages } from "./configs/emathhelpGapConfigs";
// ======================================================================
// LOOKUP FUNCTIONS
// ======================================================================
const allPages = (): PageConfig[] => {
  const raw: PageConfig[] = [
    ...calculatorPages,
    ...extraCalculatorPages,
    ...solverPages,
    ...extraSolverPages,
    ...examplePages,
    ...extraExamplePages,
    ...solvePages,
    ...extraSolvePages,
    ...additionalSolvePages,
    ...tutorialPages,
    ...extraTutorialPages,
    ...applicationPages,
    ...learnPages,
    ...methodPages,
    ...extraMethodPages,
    ...onlineSolverPages,
    ...basicCalculatorPages,
    ...advancedToolPages,
    ...cluster1to8MissingPages,
    ...cluster12to20MissingPages,
    ...batch2MissingPages,
    ...batch3ExpansionPages,
    ...batch4ExpansionPages,
    ...batch5ExpansionPages,
    ...batch6ExpansionPages,
    ...batch7AlgebraPages,
    ...batch8CalculusPages,
    ...batch9ODEPages,
    ...batch10LinearAlgebraPages,
    ...batch11PhysicsPages,
    ...batch12AdvancedPages,
    ...queryAlgebraPages,
    ...queryDerivativePages,
    ...queryIntegralPages,
    ...queryODEPages,
    ...queryAlgebraExpansionPages,
    ...queryDerivativeExpansionPages,
    ...queryIntegralExpansionPages,
    ...queryODEExpansionPages,
    ...emathhelpGapPages,
  ];
  // Deduplicate by slug, keeping first occurrence
  const seen = new Set<string>();
  return raw.filter(p => {
    const key = `${p.type}:${p.slug}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

export const findPage = (type: PageType, slug: string): PageConfig | undefined => {
  return allPages().find(p => p.type === type && p.slug === slug);
};

export const getPagesByType = (type: PageType): PageConfig[] => {
  return allPages().filter(p => p.type === type);
};
