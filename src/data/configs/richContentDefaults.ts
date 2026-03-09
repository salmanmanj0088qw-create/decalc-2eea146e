/**
 * richContentDefaults.ts
 * 
 * Shared RichContent interface and category defaults.
 * Extracted to break circular dependency between richContentExpansion and additionalRichContent.
 */

export interface RichContent {
  detailedTheory?: string;
  commonMistakes?: string[];
  proTips?: string[];
  realWorldApplications?: string;
  additionalExamples?: { equation: string; answer: string; note: string }[];
  extraFaqs?: { question: string; answer: string }[];
}

// =====================================================================
// CATEGORY-BASED DEFAULT RICH CONTENT
// =====================================================================

export const calculatorDefaults: RichContent = {
  detailedTheory: "Calculators in differential equations serve as essential tools for verifying hand computations and exploring mathematical relationships. The underlying algorithms implement symbolic computation techniques developed over centuries of mathematical research. Modern computational approaches combine algebraic manipulation with numerical methods to provide both exact symbolic answers and approximate numerical solutions. Understanding how these calculators work helps build mathematical intuition: they apply the same rules you would use by hand, but systematically and without arithmetic errors. The key insight is that most differential equation solving reduces to pattern recognition followed by algorithmic transformation. Calculators excel at this because they can store thousands of patterns and apply them instantly. However, the human role remains crucial: setting up the problem correctly, interpreting results in context, and verifying that solutions make physical or mathematical sense.",
  commonMistakes: [
    "Entering equations in the wrong format - always check the expected input syntax before submitting",
    "Forgetting to include all terms of the equation, especially constant terms or coefficients",
    "Misinterpreting the output notation - different calculators use different conventions for constants of integration",
    "Not verifying the solution by substituting back into the original equation",
    "Confusing similar-looking functions like ln(x) and log(x), or sinh(x) and sin(x)",
    "Forgetting domain restrictions - solutions may only be valid for certain ranges of x"
  ],
  proTips: [
    "Always simplify your equation before entering it into the calculator for cleaner results",
    "Use parentheses liberally to avoid ambiguity in your input expressions",
    "Compare results with multiple methods when possible to verify correctness",
    "Keep track of arbitrary constants - they represent the general solution family",
    "Learn to read error messages - they often indicate exactly what needs to be fixed",
    "Practice converting between different solution forms (exponential, trigonometric, etc.)"
  ],
  realWorldApplications: "Differential equation calculators find applications across virtually every field of science and engineering. In physics, they help model everything from simple harmonic motion to quantum mechanical systems. Engineers use them to design control systems, analyze structural vibrations, and optimize electrical circuits. In biology, these tools model population dynamics, disease spread, and neural activity. Economists apply differential equations to model market dynamics, interest rates, and economic growth. Environmental scientists use them for climate modeling and pollution dispersion analysis. The ability to quickly solve differential equations enables rapid prototyping and what-if analysis that would be impractical with hand calculations alone.",
  additionalExamples: [
    { equation: "dy/dx = 2xy", answer: "y = Ce^(x²)", note: "Separable first-order equation solved by integration" },
    { equation: "y'' + 4y = 0", answer: "y = C₁cos(2x) + C₂sin(2x)", note: "Second-order homogeneous with complex roots" },
    { equation: "y' + y = e^x", answer: "y = (1/2)e^x + Ce^(-x)", note: "First-order linear solved via integrating factor" }
  ],
  extraFaqs: [
    { question: "How accurate are online differential equation calculators?", answer: "High-quality calculators use computer algebra systems (CAS) that perform exact symbolic manipulation, giving mathematically precise answers. Numerical methods may introduce small rounding errors, typically negligible for practical purposes." },
    { question: "Can calculators solve all differential equations?", answer: "No. Many nonlinear equations have no closed-form solution. In such cases, calculators provide numerical approximations or series solutions. Some equations require specialized techniques beyond standard algorithms." },
    { question: "Should I rely on calculators for exams?", answer: "Use calculators for practice and verification, but develop hand-solving skills for exams. Understanding the process is more valuable than just getting answers." },
    { question: "What is the difference between symbolic and numerical solutions?", answer: "Symbolic solutions give exact formulas (like y = Ce^x). Numerical solutions give approximate values at specific points (like y(1) ≈ 2.718). Symbolic is preferred when possible; numerical is used when symbolic fails." },
    { question: "How do I interpret the constant C in solutions?", answer: "The constant C represents the family of all solutions. Each value of C gives a different particular solution. Initial conditions determine the specific value of C for your problem." }
  ]
};

export const solverDefaults: RichContent = {
  detailedTheory: "Differential equation solvers implement systematic algorithms for transforming equations into their solutions. The theoretical foundation rests on existence and uniqueness theorems that guarantee when solutions exist and when they are unique. For linear equations with constant coefficients, the characteristic equation method provides a complete algorithmic solution. For variable coefficients, power series methods and special function theory come into play. Nonlinear equations require more sophisticated approaches: phase plane analysis, Lyapunov stability theory, and qualitative methods that describe solution behavior without finding explicit formulas. Modern solvers combine multiple techniques, automatically selecting the most appropriate method based on equation structure. Understanding these underlying methods helps you interpret results correctly and recognize when a solver might struggle with a particular equation type.",
  commonMistakes: [
    "Not putting the equation in standard form before applying solution methods",
    "Forgetting to check for singular points that might require special treatment",
    "Applying methods designed for linear equations to nonlinear problems",
    "Missing particular solutions when the homogeneous solution overlaps with forcing terms",
    "Neglecting to verify solutions by substitution, especially for complex equations",
    "Confusing general solutions (with arbitrary constants) and particular solutions (specific constants)"
  ],
  proTips: [
    "Classify your equation first: order, linearity, coefficient type - this determines the solution method",
    "For nonhomogeneous equations, always find the homogeneous solution first",
    "When undetermined coefficients fails, variation of parameters always works (for linear equations)",
    "Use Laplace transforms for initial value problems - they incorporate initial conditions automatically",
    "Check your answer by substituting back into the original equation",
    "Look for special structure: separable, exact, Bernoulli, Riccati - each has its own method"
  ],
  realWorldApplications: "Differential equation solvers are indispensable tools in modern science and engineering. Mechanical engineers use them to analyze vibrating systems, from car suspensions to earthquake-resistant buildings. Electrical engineers solve circuit equations to design filters, amplifiers, and control systems. Chemical engineers model reaction kinetics and diffusion processes. Aerospace engineers compute trajectories and analyze flight dynamics. In medicine, pharmacokinetic models predict drug concentrations over time. Climate scientists solve coupled systems of PDEs to model atmospheric and oceanic dynamics. The ability to solve differential equations quickly and accurately enables the design and optimization of complex systems that would be impossible to analyze otherwise.",
  additionalExamples: [
    { equation: "y'' - 4y' + 4y = e^(2x)", answer: "y = (C₁ + C₂x + x²/2)e^(2x)", note: "Resonance case: forcing matches homogeneous solution" },
    { equation: "xy' + y = x²", answer: "y = x²/3 + C/x", note: "Linear first-order solved by integrating factor μ = x" },
    { equation: "(2xy + 3)dx + (x² - 1)dy = 0", answer: "x²y + 3x - y = C", note: "Exact equation: ∂M/∂y = ∂N/∂x = 2x" }
  ],
  extraFaqs: [
    { question: "What makes an equation 'solvable' versus 'unsolvable'?", answer: "Most differential equations cannot be solved in terms of elementary functions. An equation is 'solvable' if we can express its solution using known functions. Unsolvable equations require numerical methods, series solutions, or qualitative analysis." },
    { question: "How do I know which method to use?", answer: "Classification is key. First-order linear → integrating factor. Separable → separate and integrate. Second-order constant coefficients → characteristic equation. Nonhomogeneous → undetermined coefficients or variation of parameters." },
    { question: "What is the superposition principle?", answer: "For linear equations, the sum of any two solutions is also a solution. This lets us build general solutions from simpler pieces and handle multiple forcing terms separately." },
    { question: "Why do some equations have infinitely many solutions?", answer: "The general solution contains arbitrary constants (C₁, C₂, etc.) representing a family of curves. Initial or boundary conditions select one specific solution from this family." },
    { question: "Can I solve systems of differential equations?", answer: "Yes. Systems are solved using matrix methods (eigenvalues/eigenvectors), Laplace transforms, or numerical methods. The techniques extend naturally from single equations." }
  ]
};

export const solveDefaults: RichContent = {
  detailedTheory: "Quick-solve pages address specific mathematical operations that appear repeatedly in differential equations work. These fundamental operations - derivatives, integrals, limits, and algebraic manipulations - form the building blocks of more complex solution procedures. Mastering these atomic operations is essential because they appear in virtually every differential equation solution. For derivatives, the chain rule, product rule, and quotient rule combine with knowledge of elementary function derivatives to handle any differentiable expression. For integrals, pattern recognition is key: identifying which technique (substitution, parts, partial fractions, trig substitution) applies to each integrand. Understanding why these formulas work, not just memorizing them, enables you to derive them when needed and recognize when they apply in novel situations.",
  commonMistakes: [
    "Forgetting the chain rule when differentiating composite functions",
    "Dropping the constant of integration in indefinite integrals",
    "Sign errors when applying quotient or product rules",
    "Confusing d/dx[f(g(x))] with f'(x)·g'(x) - the chain rule requires f'(g(x))·g'(x)",
    "Not simplifying expressions before differentiating or integrating",
    "Forgetting domain restrictions (e.g., ln(x) requires x > 0)"
  ],
  proTips: [
    "Memorize the derivatives of all six trig functions and their inverses",
    "Know the integral table cold: polynomials, exponentials, trig, inverse trig",
    "When stuck on an integral, try u-substitution first - it solves most cases",
    "Use logarithmic differentiation for products, quotients, or variable exponents",
    "Check derivatives by integrating your answer and seeing if you recover the original",
    "Factor and simplify before integrating - it often reveals a simpler approach"
  ],
  realWorldApplications: "These fundamental calculus operations underpin all quantitative science. Derivatives measure rates of change: velocity from position, acceleration from velocity, marginal cost from total cost, reaction rate from concentration. Integrals accumulate: total distance from velocity, total energy from power, population from birth rate. In differential equations specifically, recognizing integral and derivative patterns lets you transform equations into solvable forms. Engineers constantly use these operations for design calculations. Scientists use them to formulate and test mathematical models of natural phenomena. Financial analysts apply them to pricing models and risk assessment. The fluency to perform these operations quickly and accurately is foundational to technical work.",
  additionalExamples: [
    { equation: "d/dx[sin(3x)]", answer: "3cos(3x)", note: "Chain rule: derivative of outer times derivative of inner" },
    { equation: "∫xe^x dx", answer: "xe^x - e^x + C", note: "Integration by parts: u = x, dv = e^x dx" },
    { equation: "d/dx[ln(x² + 1)]", answer: "2x/(x² + 1)", note: "Chain rule with logarithm" }
  ],
  extraFaqs: [
    { question: "Why are derivatives and integrals inverses?", answer: "The Fundamental Theorem of Calculus proves this: differentiating an integral recovers the original function (up to constants). This deep connection unifies differential and integral calculus." },
    { question: "When should I use the quotient rule vs. rewriting?", answer: "Often, rewriting f/g as f·g^(-1) and using the product rule is cleaner. The quotient rule is faster for simple ratios but messier for complex ones." },
    { question: "How do I recognize which integration technique to use?", answer: "Substitution: composite functions with a 'template' derivative. Parts: products of different function types. Partial fractions: rational functions. Trig sub: square roots of quadratics." },
    { question: "What if I can't find an antiderivative?", answer: "Some functions (like e^(-x²)) have no elementary antiderivative. Use numerical integration, series expansions, or define the integral as a new special function." },
    { question: "How important is memorization vs. understanding?", answer: "Both matter. Memorize common derivatives and integrals for speed. Understand the rules so you can derive forgotten formulas and handle unfamiliar cases." }
  ]
};

export const tutorialDefaults: RichContent = {
  detailedTheory: "Tutorials provide the conceptual foundation that transforms procedural knowledge into deep understanding. Differential equations emerged from physics in the 17th century, when Newton and Leibniz simultaneously invented calculus to describe motion. The field expanded rapidly as mathematicians developed techniques for different equation classes: Bernoulli (1695), Euler (1740s), Laplace (1780s), Fourier (1820s), and many others. Modern differential equations theory unifies these classical methods with abstract frameworks from functional analysis and dynamical systems. Understanding this theoretical context helps you see why particular techniques work and when they apply. The existence and uniqueness theorems, for instance, tell you before solving whether a unique solution exists - crucial information when modeling real systems.",
  commonMistakes: [
    "Memorizing procedures without understanding why they work",
    "Skipping steps when studying worked examples - each step teaches something",
    "Not practicing enough problems after reading theory",
    "Ignoring conditions and assumptions that specify when a method applies",
    "Conflating different types of equations that look similar but require different approaches",
    "Rushing through foundational material that later techniques depend on"
  ],
  proTips: [
    "Work through every example yourself before looking at the solution",
    "Create a reference sheet of equation types and their corresponding solution methods",
    "Connect new concepts to ones you already understand",
    "Study the historical development - it often reveals why methods evolved as they did",
    "Teach the material to someone else - it reveals gaps in your own understanding",
    "Practice with varied problems, not just repetitive drill"
  ],
  realWorldApplications: "The concepts covered in these tutorials apply throughout science and engineering. First-order equations model exponential growth (population, compound interest, radioactive decay), Newton's law of cooling, mixing problems, and RL circuits. Second-order equations describe mechanical vibrations, RLC circuits, and wave phenomena. Systems of equations model interacting populations, coupled oscillators, and electrical networks. Partial differential equations govern heat flow, wave propagation, fluid dynamics, and quantum mechanics. The mathematical techniques you learn here are the same ones used by working scientists and engineers worldwide. Understanding the theory helps you build appropriate models and interpret their predictions correctly.",
  additionalExamples: [
    { equation: "Population: dP/dt = rP", answer: "P = P₀e^(rt)", note: "Exponential growth - foundation of population dynamics" },
    { equation: "Cooling: dT/dt = -k(T - Tₐ)", answer: "T = Tₐ + (T₀ - Tₐ)e^(-kt)", note: "Newton's law of cooling - approaches ambient temperature" },
    { equation: "Vibration: y'' + ω²y = 0", answer: "y = A cos(ωt) + B sin(ωt)", note: "Simple harmonic motion - basis of all oscillatory systems" }
  ],
  extraFaqs: [
    { question: "How should I study differential equations effectively?", answer: "Combine theory reading with problem practice. Understand why methods work, not just how. Build connections between related concepts. Review regularly to reinforce long-term memory." },
    { question: "What prerequisites do I need?", answer: "Strong calculus (derivatives, integrals, series) and comfort with algebra. Linear algebra helps for systems and advanced topics. Some physics provides intuition for applications." },
    { question: "Are differential equations used in data science?", answer: "Yes! Neural networks as continuous dynamical systems (neural ODEs), Bayesian inference with SDEs, time series modeling, and physics-informed machine learning all use differential equations heavily." },
    { question: "How do computers solve differential equations?", answer: "Symbolically using computer algebra systems (like Mathematica or SymPy) that apply the same rules humans use. Numerically using algorithms like Runge-Kutta that approximate solutions step by step." },
    { question: "What comes after ordinary differential equations?", answer: "Partial differential equations (PDEs), dynamical systems and chaos theory, stochastic differential equations, functional differential equations, and numerical methods for complex systems." }
  ]
};

export const exampleDefaults: RichContent = {
  detailedTheory: "Worked examples are the bridge between theory and practice. Educational research consistently shows that studying worked examples - solutions where every step is explicitly shown and explained - is one of the most effective learning strategies for mathematics. Each example demonstrates not just what to do, but why: the reasoning that guides method selection, the algebraic manipulations that simplify expressions, and the verification that confirms correctness. As you study examples, you build a mental library of problem templates that you can adapt to new situations. The goal is to internalize the problem-solving process so that when you encounter a similar equation, you recognize which template applies and how to modify it for your specific case.",
  commonMistakes: [
    "Passive reading without actively working through the steps yourself",
    "Skipping verification - always check that the solution satisfies the original equation",
    "Not identifying which aspects of the example generalize to other problems",
    "Forgetting to consider whether the solution makes physical or mathematical sense",
    "Missing special cases or singular solutions that the example might not cover",
    "Failing to practice variations of the example to build flexible problem-solving skills"
  ],
  proTips: [
    "Cover the solution and try solving the problem yourself first",
    "After studying an example, create a similar problem and solve it",
    "Identify the key decision points: where does the method choice happen?",
    "Note which techniques appear repeatedly across different examples",
    "Keep an error log of mistakes you make and review it before exams",
    "Explain the solution to someone else to solidify your understanding"
  ],
  realWorldApplications: "The examples in this collection model real phenomena: population growth in ecology, radioactive decay in nuclear physics, drug concentration in pharmacology, temperature change in thermodynamics, circuit behavior in electronics, and mechanical vibration in engineering. By working through these examples, you develop intuition for how differential equations capture physical behavior. The exponential decay model, for instance, appears in so many contexts (radioactivity, cooling, drug elimination, capacitor discharge) that recognizing it becomes automatic. This pattern recognition is what separates experts from novices: experts quickly see the underlying structure while novices get lost in surface details.",
  additionalExamples: [
    { equation: "dQ/dt = -kQ, Q(0) = Q₀", answer: "Q = Q₀e^(-kt)", note: "Exponential decay - half-life is t₁/₂ = ln(2)/k" },
    { equation: "y'' - 5y' + 6y = 0, y(0) = 1, y'(0) = 0", answer: "y = 3e^(2x) - 2e^(3x)", note: "IVP with distinct real roots" },
    { equation: "y' = y(1 - y/K)", answer: "y = K/(1 + (K/y₀ - 1)e^(-t))", note: "Logistic growth - S-curve approaching capacity K" }
  ],
  extraFaqs: [
    { question: "How many examples should I study before trying problems on my own?", answer: "Study 2-3 examples of each type, actively working through them. Then attempt problems independently, returning to examples only when stuck. Balance is key - too much passive reading slows learning." },
    { question: "What if I understand the example but can't solve similar problems?", answer: "This is common. The fix is deliberate practice: attempt problems, identify where you get stuck, study that specific technique, then try again. Problem-solving skill requires active struggle, not just observation." },
    { question: "Should I memorize solutions to examples?", answer: "Memorize patterns and methods, not specific solutions. Understand why each step is taken so you can adapt the approach to different equations." },
    { question: "How do I know if I truly understand an example?", answer: "Can you solve a variation without looking at the solution? Can you explain each step to someone else? Can you identify which aspects would change for a different equation?" },
    { question: "What's the best way to organize my example notes?", answer: "Group by equation type and solution method. Include the general template, a worked example, and common variations. Note connections to other methods and typical applications." }
  ]
};
