import { PageConfig } from "../pageTypes";

const mainCalcLink = { label: "Differential Equation Calculator", href: "/differential-equation-calculator" };

/**
 * Batch 2: Missing page configs for slugs referenced in relatedLinks
 * across cluster1to8, cluster12to20, solverConfigs, and calculatorConfigs.
 */
export const batch2MissingPages: PageConfig[] = [
  // ===== MISSING CALCULATORS =====
  {
    slug: "separable-equation-calculator",
    type: "calculator",
    keywords: ["separable equation calculator", "separable ode calculator", "separate variables calculator"],
    seoTitle: "Separable Equation Calculator — Solve Separable ODEs Step by Step",
    seoDescription: "Solve separable differential equations dy/dx = f(x)g(y) by separating variables and integrating both sides. Free step-by-step solutions.",
    h1: "Separable Equation Calculator",
    subtitle: "Separate variables in dy/dx = f(x)·g(y) and integrate each side independently.",
    exampleEquation: "dy/dx = x·y²",
    exampleDescription: "Separate and integrate.",
    steps: [
      { number: 1, title: "Separate variables", content: "dy/y² = x dx.", result: "∫y⁻² dy = ∫x dx" },
      { number: 2, title: "Integrate both sides", content: "-1/y = x²/2 + C.", result: "-1/y = x²/2 + C" },
      { number: 3, title: "Solve for y", content: "y = -2/(x² + C₁).", result: "y = -2/(x² + C₁)" },
    ],
    finalAnswer: "y = -2/(x² + C)",
    explanationTitle: "What Is a Separable Equation?",
    explanationContent: "A separable ODE can be written as dy/dx = f(x)·g(y), where the right side factors into a function of x times a function of y. The solution method: move all y terms to one side and all x terms to the other, then integrate. This is the simplest and most fundamental ODE technique. Always check for equilibrium solutions where g(y) = 0, as these are lost when dividing by g(y).",
    detailedTheory: "Separable equations are the gateway to ODE theory. The method works because the chain rule in reverse lets us write ∫[1/g(y)]dy = ∫f(x)dx. The implicit function theorem guarantees local solvability for y when ∂/∂y is nonzero. Equilibrium solutions g(y₀) = 0 are constant solutions y = y₀ that partition the phase line. Between equilibria, solutions are monotone. The Picard-Lindelöf theorem ensures uniqueness when f and g are Lipschitz continuous. Many physical models are separable: exponential growth/decay (dy/dt = ky), logistic growth (dy/dt = ry(1-y/K)), and Newton's cooling (dT/dt = -k(T-Tₐ)).",
    commonMistakes: [
      "Forgetting equilibrium solutions y = y₀ where g(y₀) = 0 — these are lost when dividing by g(y)",
      "Not including absolute value inside logarithms: ∫dy/y = ln|y|, not ln(y)",
      "Confusing which side gets which variable — all y and dy on one side, all x and dx on the other",
      "Dropping the constant of integration — it appears on one side only",
      "Not checking whether the equation is actually separable before attempting separation",
    ],
    proTips: [
      "Always check g(y) = 0 for equilibrium (constant) solutions before separating",
      "After separation, sometimes the integrals produce implicit solutions — that's fine",
      "If you get ln|y| = ..., exponentiate both sides: |y| = e^(...), then y = ±e^(...) = Ae^(...)",
      "Many seemingly non-separable equations become separable with substitution (e.g., v = y/x for homogeneous equations)",
    ],
    realWorldApplications: "Separable equations model: radioactive decay (dN/dt = -λN → N = N₀e^(-λt)), population growth (dP/dt = rP), Newton's cooling (dT/dt = -k(T-Tₐ)), chemical reaction rates (dC/dt = -kCⁿ), and terminal velocity (m dv/dt = mg - bv). The logistic equation dP/dt = rP(1-P/K) is separable and models population with carrying capacity.",
    additionalExamples: [
      { equation: "dy/dx = y/x", answer: "y = Cx", note: "∫dy/y = ∫dx/x → ln|y| = ln|x| + C₁" },
      { equation: "dy/dx = e^(x+y)", answer: "e^(-y) = -e^x + C", note: "e^(x+y) = e^x·e^y → ∫e^(-y)dy = ∫e^x dx" },
      { equation: "dy/dx = cos(x)/sin(y)", answer: "-cos(y) = sin(x) + C", note: "sin(y)dy = cos(x)dx" },
    ],
    faqItems: [
      { question: "How do I know if an equation is separable?", answer: "Try to write dy/dx as a product f(x)·g(y). If the right side factors this way, it's separable." },
      { question: "What are equilibrium solutions?", answer: "Constant solutions y = y₀ where g(y₀) = 0. They divide the phase line into regions where y is increasing or decreasing." },
      { question: "Can all first-order ODEs be separated?", answer: "No. Only equations of the form dy/dx = f(x)·g(y) are separable. Linear, exact, and Bernoulli equations require other methods." },
      { question: "What if I can't evaluate the integral?", answer: "Leave the solution in implicit integral form, or use numerical methods. Not all separable equations have closed-form solutions." },
    ],
    relatedLinks: [
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      { label: "Separation of Variables Tutorial", href: "/differential-equation-calculator/tutorials/separation-of-variables" },
      mainCalcLink,
    ],
  },


  {
    slug: "fourier-series-calculator",
    type: "calculator",
    keywords: ["fourier series calculator", "fourier coefficients calculator"],
    seoTitle: "Fourier Series Calculator — Find Coefficients Step by Step",
    seoDescription: "Compute Fourier series coefficients a₀, aₙ, bₙ for periodic functions. Full step-by-step decomposition.",
    h1: "Fourier Series Calculator",
    subtitle: "Decompose periodic functions into sine and cosine harmonics: f(x) = a₀/2 + Σ(aₙcos(nx) + bₙsin(nx)).",
    exampleEquation: "f(x) = x on [-π, π]",
    exampleDescription: "Find the Fourier series.",
    steps: [
      { number: 1, title: "a₀", content: "a₀ = (1/π)∫₋ₚᵖ x dx = 0 (odd function).", result: "a₀ = 0" },
      { number: 2, title: "aₙ", content: "aₙ = (1/π)∫₋ₚᵖ x·cos(nx) dx = 0 (product of odd × even = odd).", result: "aₙ = 0" },
      { number: 3, title: "bₙ", content: "bₙ = (1/π)∫₋ₚᵖ x·sin(nx) dx = 2(-1)^(n+1)/n.", result: "bₙ = 2(-1)^(n+1)/n" },
    ],
    finalAnswer: "f(x) = 2Σ[(-1)^(n+1)/n]sin(nx)",
    explanationTitle: "Fourier Series in PDEs",
    explanationContent: "Fourier series decompose periodic functions into sinusoidal components. In PDEs, initial conditions are expanded in Fourier series to match eigenfunctions from separation of variables. The coefficients determine each mode's contribution to the solution. Parseval's theorem relates the energy in the time domain to the frequency domain.",
    faqItems: [
      { question: "When do you use sine vs cosine series?", answer: "Use sine series for odd extensions (zero BC), cosine for even extensions (zero-derivative BC). Full Fourier for periodic functions." },
      { question: "What is Gibbs phenomenon?", answer: "Near discontinuities, Fourier partial sums overshoot by ~9%. This persists no matter how many terms you include." },
      { question: "How do Fourier series connect to PDEs?", answer: "Separation of variables in PDEs produces eigenfunctions (sines/cosines). The initial condition is expanded in these eigenfunctions — that expansion is the Fourier series." },
      { question: "What is convergence of Fourier series?", answer: "At points of continuity, the series converges to f(x). At jumps, it converges to the average of left and right limits." },
    ],
    relatedLinks: [
      { label: "Heat Equation Solver", href: "/differential-equation-calculator/solvers/heat-equation-solver" },
      { label: "Wave Equation Solver", href: "/differential-equation-calculator/solvers/wave-equation-solver" },
      mainCalcLink,
    ],
  },


  // ===== MISSING SOLVERS =====
  {
    slug: "multi-step-equations-solver",
    type: "solver",
    keywords: ["multi step equations solver", "solve multi step equations"],
    seoTitle: "Multi-Step Equations Solver — Solve Step by Step",
    seoDescription: "Solve multi-step linear equations with distribution, combining like terms, and variable isolation. Step-by-step solutions.",
    h1: "Multi-Step Equations Solver",
    subtitle: "Solve equations requiring multiple algebraic operations: distribute, combine, isolate.",
    exampleEquation: "3(2x - 4) + 5 = 2x + 9",
    exampleDescription: "Solve for x.",
    steps: [
      { number: 1, title: "Distribute", content: "6x - 12 + 5 = 2x + 9.", result: "6x - 7 = 2x + 9" },
      { number: 2, title: "Collect x terms", content: "4x = 16.", result: "4x = 16" },
      { number: 3, title: "Divide", content: "x = 4.", result: "x = 4" },
    ],
    finalAnswer: "x = 4",
    explanationTitle: "Multi-Step Equation Strategy",
    explanationContent: "Steps: (1) Distribute. (2) Combine like terms on each side. (3) Move variable terms to one side. (4) Move constants to the other. (5) Divide by the coefficient. These skills are essential for manipulating DEs: isolating terms, rearranging into standard form, and simplifying solutions.",
    faqItems: [
      { question: "What is a multi-step equation?", answer: "An equation requiring more than one algebraic step: distributing, combining, and isolating the variable." },
      { question: "What if x appears on both sides?", answer: "Move all x terms to one side by adding or subtracting, then isolate." },
      { question: "Can there be no solution?", answer: "Yes — if simplification gives a contradiction like 0 = 5, there's no solution (inconsistent)." },
    ],
    relatedLinks: [
      { label: "Linear Equation Calculator", href: "/differential-equation-calculator/calculators/linear-equation-calculator" },
      mainCalcLink,
    ],
  },

  {
    slug: "polynomial-equation-solver",
    type: "solver",
    keywords: ["polynomial equation solver", "solve polynomial equation"],
    seoTitle: "Polynomial Equation Solver — Find All Roots Step by Step",
    seoDescription: "Solve polynomial equations of any degree. Factor, use rational root theorem, and find all real and complex roots.",
    h1: "Polynomial Equation Solver",
    subtitle: "Find all real and complex roots of polynomial equations using factoring, rational root theorem, and numerical methods.",
    exampleEquation: "x³ - 6x² + 11x - 6 = 0",
    exampleDescription: "Find all roots.",
    steps: [
      { number: 1, title: "Try x = 1", content: "1 - 6 + 11 - 6 = 0 ✓.", result: "(x-1) is a factor" },
      { number: 2, title: "Synthetic division", content: "x² - 5x + 6.", result: "(x-2)(x-3)" },
      { number: 3, title: "All roots", content: "x = 1, 2, 3.", result: "Three real roots" },
    ],
    finalAnswer: "x = 1, 2, 3",
    explanationTitle: "Solving Polynomial Equations",
    explanationContent: "Strategy: (1) Try rational root theorem candidates ±p/q. (2) Once a root is found, use synthetic division to reduce degree. (3) Repeat until quadratic, then use quadratic formula. The characteristic polynomial of a linear DE is a polynomial — finding its roots gives the general solution.",
    faqItems: [
      { question: "What is the rational root theorem?", answer: "Possible rational roots are ±(factors of constant term)/(factors of leading coefficient)." },
      { question: "Can all polynomials be solved?", answer: "Over the complex numbers, every degree-n polynomial has exactly n roots (Fundamental Theorem of Algebra). Formulas exist for degree ≤ 4; degree ≥ 5 requires numerical methods in general (Abel-Ruffini theorem)." },
      { question: "How does this connect to DEs?", answer: "The characteristic equation of an nth-order linear constant-coefficient DE is a degree-n polynomial. Its roots determine the form of the general solution." },
    ],
    relatedLinks: [
      { label: "Polynomial Roots Calculator", href: "/differential-equation-calculator/calculators/polynomial-roots-calculator" },
      { label: "Factoring Polynomials Calculator", href: "/differential-equation-calculator/calculators/factoring-polynomials-calculator" },
      mainCalcLink,
    ],
  },

  {
    slug: "coupled-ode-solver",
    type: "solver",
    keywords: ["coupled ode solver", "coupled differential equations solver"],
    seoTitle: "Coupled ODE Solver — Solve Systems of ODEs Step by Step",
    seoDescription: "Solve coupled systems of ordinary differential equations using eigenvalue methods. Find general solutions for X' = AX.",
    h1: "Coupled ODE Solver",
    subtitle: "Solve coupled linear systems X' = AX using eigenvalues and eigenvectors.",
    exampleEquation: "x' = 3x - y, y' = x + y",
    exampleDescription: "Solve the coupled system.",
    steps: [
      { number: 1, title: "Matrix form", content: "A = [[3,-1],[1,1]]. det(A-λI) = (3-λ)(1-λ)+1 = λ²-4λ+4.", result: "λ = 2 (repeated)" },
      { number: 2, title: "Eigenvector", content: "(A-2I)v = 0 → v = [1,1].", result: "One eigenvector" },
      { number: 3, title: "Generalized eigenvector", content: "(A-2I)w = v → w = [1,0].", result: "Generalized eigenvector" },
      { number: 4, title: "Solution", content: "X = C₁[1,1]e²ᵗ + C₂([1,1]t + [1,0])e²ᵗ.", result: "Defective node" },
    ],
    finalAnswer: "X(t) = C₁[1,1]e²ᵗ + C₂([1,1]t + [1,0])e²ᵗ",
    explanationTitle: "Solving Coupled ODEs",
    explanationContent: "Write as X' = AX. Find eigenvalues and eigenvectors. For distinct eigenvalues: X = Σcᵢvᵢe^(λᵢt). For repeated eigenvalues with defective matrix: use generalized eigenvectors. Complex eigenvalues give oscillatory solutions. Phase portraits classify equilibria as nodes, saddles, spirals, or centers.",
    faqItems: [
      { question: "What is a defective matrix?", answer: "A matrix with a repeated eigenvalue but fewer linearly independent eigenvectors than the multiplicity. Requires generalized eigenvectors." },
      { question: "What does the phase portrait look like?", answer: "Depends on eigenvalues: real same sign → node, opposite signs → saddle, complex → spiral or center." },
      { question: "Can this handle nonlinear systems?", answer: "Not directly. Linearize near equilibria using the Jacobian to analyze local behavior." },
    ],
    relatedLinks: [
      { label: "Systems of DE Solver", href: "/differential-equation-calculator/solvers/systems-of-differential-equations" },
      { label: "Eigenvalue Calculator", href: "/differential-equation-calculator/calculators/eigenvalue-calculator" },
      mainCalcLink,
    ],
  },

  {
    slug: "cauchy-euler-solver",
    type: "solver",
    keywords: ["cauchy euler solver", "euler cauchy equation solver", "equidimensional equation"],
    seoTitle: "Cauchy-Euler Equation Solver — Solve ax²y'' + bxy' + cy = 0",
    seoDescription: "Solve Cauchy-Euler (equidimensional) differential equations using the substitution y = xʳ. Step-by-step solutions.",
    h1: "Cauchy-Euler Equation Solver",
    subtitle: "Solve ax²y'' + bxy' + cy = 0 by assuming y = xʳ and finding r from the indicial equation.",
    exampleEquation: "x²y'' + 3xy' + y = 0",
    exampleDescription: "Solve the Cauchy-Euler equation.",
    steps: [
      { number: 1, title: "Assume y = xʳ", content: "r(r-1) + 3r + 1 = 0 → r² + 2r + 1 = 0.", result: "(r+1)² = 0" },
      { number: 2, title: "Repeated root", content: "r = -1 (repeated).", result: "Need y₂ = x⁻¹ln(x)" },
      { number: 3, title: "General solution", content: "y = (C₁ + C₂ln(x))/x.", result: "y = (C₁ + C₂ln|x|)/x" },
    ],
    finalAnswer: "y = (C₁ + C₂ln|x|)/x",
    explanationTitle: "Cauchy-Euler Equations",
    explanationContent: "Cauchy-Euler (equidimensional) equations have the form ax²y'' + bxy' + cy = 0 where the power of x matches the derivative order. The substitution y = xʳ produces an algebraic equation ar(r-1) + br + c = 0. Three cases: distinct real r₁, r₂ → y = C₁x^r₁ + C₂x^r₂; repeated r → y = (C₁ + C₂ln|x|)x^r; complex α ± βi → y = x^α(C₁cos(β·ln|x|) + C₂sin(β·ln|x|)). Alternatively, the substitution x = eᵗ converts to a constant-coefficient ODE.",
    detailedTheory: "The Cauchy-Euler equation is characterized by the property that xⁿy⁽ⁿ⁾ always produces a polynomial in r when y = xʳ. This is because d/dx[xʳ] = rxʳ⁻¹ and x·(rxʳ⁻¹) = rxʳ, so the power of x is preserved. The substitution t = ln(x) transforms x²y'' + bxy' + cy = 0 into ÿ + (b-1)ẏ + cy = 0 with constant coefficients, connecting Euler equations to the standard theory. Euler equations arise near regular singular points of variable-coefficient ODEs, making them important in Frobenius theory. The solutions xʳ, xʳln(x) mirror eʳˣ, xeʳˣ from constant-coefficient theory.",
    commonMistakes: [
      "Forgetting the r(r-1) term: y'' contributes r(r-1), not r², from the second derivative of xʳ",
      "Missing the ln(x) factor for repeated roots — analogous to the x factor in constant-coefficient case",
      "Not handling x < 0 properly: use |x| or restrict to x > 0",
      "Confusing the indicial equation with a standard characteristic equation",
    ],
    proTips: [
      "The substitution x = eᵗ converts to constant coefficients — use this if the indicial equation is confusing",
      "For nonhomogeneous Cauchy-Euler, use variation of parameters after finding yₕ",
      "Complex roots α ± βi give oscillatory solutions in ln(x) rather than x — they oscillate faster and faster near x = 0",
    ],
    faqItems: [
      { question: "What is a Cauchy-Euler equation?", answer: "An ODE of the form ax²y'' + bxy' + cy = 0 where the power of x equals the derivative order. Also called an equidimensional or Euler equation." },
      { question: "Why does y = xʳ work?", answer: "Because x^n·(d/dx)^n[xʳ] produces r(r-1)...(r-n+1)·xʳ, keeping the power of x constant throughout the equation." },
      { question: "What if the roots are complex?", answer: "Complex roots α ± βi give y = x^α(C₁cos(β·ln|x|) + C₂sin(β·ln|x|)), analogous to complex roots in constant-coefficient equations." },
      { question: "How does this relate to Frobenius method?", answer: "Cauchy-Euler equations are the simplest case of ODEs with regular singular points. The Frobenius method generalizes the y = xʳ approach to include power series corrections." },
    ],
    relatedLinks: [
      { label: "Frobenius Method Solver", href: "/differential-equation-calculator/solvers/frobenius-method-solver" },
      { label: "Reduction of Order Solver", href: "/differential-equation-calculator/solvers/reduction-of-order" },
      mainCalcLink,
    ],
  },

  {
    slug: "linear-ode-calculator",
    type: "calculator",
    keywords: ["linear ode calculator", "linear first order ode calculator"],
    seoTitle: "Linear ODE Calculator — Solve y' + P(x)y = Q(x) Step by Step",
    seoDescription: "Solve first-order linear ODEs using integrating factors. Enter y' + P(x)y = Q(x) for step-by-step solutions.",
    h1: "Linear ODE Calculator",
    subtitle: "Solve y' + P(x)y = Q(x) using the integrating factor μ = e^(∫P(x)dx).",
    exampleEquation: "y' + 2y = e^(-x)",
    exampleDescription: "Solve using integrating factor.",
    steps: [
      { number: 1, title: "Integrating factor", content: "μ = e^(∫2dx) = e^(2x).", result: "μ = e^(2x)" },
      { number: 2, title: "Multiply", content: "d/dx[e^(2x)y] = e^(x).", result: "Exact derivative" },
      { number: 3, title: "Integrate", content: "e^(2x)y = e^x + C.", result: "y = e^(-x) + Ce^(-2x)" },
    ],
    finalAnswer: "y = e^(-x) + Ce^(-2x)",
    explanationTitle: "First-Order Linear ODEs",
    explanationContent: "Every first-order linear ODE y' + P(x)y = Q(x) is solvable by the integrating factor μ = e^(∫P dx). Multiplying through gives d/dx[μy] = μQ, which integrates directly. The method always works — the challenge is computing the integrals.",
    faqItems: [
      { question: "Does this always work?", answer: "Yes, for any first-order linear ODE. The method is guaranteed to produce the solution, assuming you can evaluate the integrals." },
      { question: "What if P(x) is a constant?", answer: "Then μ = e^(px) is a simple exponential. This is the easiest case and models RL circuits and exponential decay." },
      { question: "How is this different from separable?", answer: "Linear equations have y' + P(x)y = Q(x) structure. Separable equations have dy/dx = f(x)·g(y) structure. Some equations are both." },
    ],
    relatedLinks: [
      { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      mainCalcLink,
    ],
  },

  {
    slug: "characteristic-equation-calculator",
    type: "calculator",
    keywords: ["characteristic equation calculator online", "find characteristic equation"],
    seoTitle: "Characteristic Equation Calculator — Find & Solve ar² + br + c = 0",
    seoDescription: "Find the characteristic equation of any constant-coefficient ODE and solve for roots. Step-by-step solutions.",
    h1: "Characteristic Equation Calculator",
    subtitle: "Convert ay'' + by' + cy = 0 to its characteristic polynomial and find roots.",
    exampleEquation: "y'' + 5y' + 6y = 0",
    exampleDescription: "Find and solve the characteristic equation.",
    steps: [
      { number: 1, title: "Write characteristic", content: "r² + 5r + 6 = 0.", result: "r² + 5r + 6 = 0" },
      { number: 2, title: "Factor", content: "(r+2)(r+3) = 0.", result: "r = -2, -3" },
      { number: 3, title: "Solution", content: "y = C₁e⁻²ˣ + C₂e⁻³ˣ.", result: "Distinct real roots" },
    ],
    finalAnswer: "y = C₁e⁻²ˣ + C₂e⁻³ˣ",
    explanationTitle: "The Characteristic Equation",
    explanationContent: "For ay'' + by' + cy = 0, replace y with eʳˣ to get ar² + br + c = 0. Roots determine the solution: real distinct → sum of exponentials, repeated → polynomial × exponential, complex → exponential × trig.",
    faqItems: [
      { question: "What are the three cases?", answer: "Discriminant D = b²-4ac > 0: two real roots. D = 0: repeated root. D < 0: complex conjugate roots." },
      { question: "How does this extend to higher order?", answer: "For nth-order: replace y⁽ⁿ⁾ with rⁿ. The characteristic polynomial is degree n with n roots." },
      { question: "Why do exponentials work?", answer: "Because d/dx[eʳˣ] = reʳˣ. Substituting y = eʳˣ converts the DE into a polynomial equation in r." },
    ],
    relatedLinks: [
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      mainCalcLink,
    ],
  },

  // ===== MISSING LEARN/APPLICATION PAGES =====



  {
    slug: "order-and-degree-of-de",
    type: "tutorial",
    keywords: ["order and degree of differential equation", "order degree de"],
    seoTitle: "Order and Degree of Differential Equations — Complete Guide",
    seoDescription: "Learn to identify the order (highest derivative) and degree (power of highest derivative) of any differential equation.",
    h1: "Order and Degree of Differential Equations",
    subtitle: "Two fundamental properties that classify every differential equation.",
    exampleEquation: "(y'')² + 3y' - y = 0",
    exampleDescription: "Identify order and degree.",
    steps: [
      { number: 1, title: "Highest derivative", content: "y'' → order 2.", result: "Second-order" },
      { number: 2, title: "Power of highest derivative", content: "(y'')² → degree 2.", result: "Degree 2" },
    ],
    finalAnswer: "Order 2, Degree 2",
    explanationTitle: "Order vs Degree",
    explanationContent: "Order = highest derivative present. Degree = power of that highest derivative (only when the DE is polynomial in derivatives). Degree is undefined for non-polynomial forms like sin(y'') or e^(y'). Order determines how many initial conditions are needed and which methods apply.",
    faqItems: [
      { question: "Is order always defined?", answer: "Yes — every DE has an order (the highest derivative present)." },
      { question: "When is degree undefined?", answer: "When the DE is not polynomial in derivatives: sin(y'), e^(y''), √(y') before squaring, etc." },
      { question: "Why do order and degree matter?", answer: "Order determines the number of initial conditions needed. Degree affects solvability — most standard methods assume degree 1." },
    ],
    relatedLinks: [
      { label: "Introduction to DEs", href: "/differential-equation-calculator/tutorials/introduction-to-differential-equations" },
      mainCalcLink,
    ],
  },
];
