/**
 * richContentExpansion.ts
 * 
 * Comprehensive rich content (detailedTheory, commonMistakes, proTips,
 * realWorldApplications, additionalExamples, extended faqItems) for ALL page types.
 * Merged into PageConfig entries via the mergeRichContent helper.
 */

// Re-export shared types and defaults
export { type RichContent, calculatorDefaults, solverDefaults, solveDefaults, tutorialDefaults, exampleDefaults } from "./richContentDefaults";
import { type RichContent, calculatorDefaults, solverDefaults, solveDefaults, tutorialDefaults, exampleDefaults } from "./richContentDefaults";

// Import additional topic-specific content
import { additionalContentMap } from "./additionalRichContent";
// Import programmatic slug-specific content generator
import { generateSlugContent } from "./slugContentGenerator";

export const derivativeContent: RichContent = {
  detailedTheory: "Differentiation is the mathematical process of finding the instantaneous rate of change of a function. The derivative f'(x) = lim(h→0) [f(x+h)-f(x)]/h measures the slope of the tangent line at each point. Key rules: Power rule d/dx[xⁿ] = nxⁿ⁻¹, Product rule d/dx[fg] = f'g + fg', Quotient rule d/dx[f/g] = (f'g - fg')/g², Chain rule d/dx[f(g(x))] = f'(g(x))·g'(x). The chain rule is particularly important in differential equations because it explains why y = e^(rx) solves constant-coefficient equations: each derivative brings down a factor of r. Implicit differentiation extends these rules to implicitly defined functions like x² + y² = 1. Higher derivatives f'', f''', ... measure how rates of change themselves change (e.g., acceleration = second derivative of position).",
  commonMistakes: [
    "Forgetting the chain rule when differentiating composite functions",
    "Confusing d/dx[f(g(x))] = f'(g(x)) (wrong) with f'(g(x))·g'(x) (correct)",
    "Sign errors in the quotient rule - the denominator is squared, not the numerator",
    "Not recognizing when implicit differentiation is needed",
    "Forgetting that d/dx[constant] = 0",
    "Mixing up logarithmic bases - d/dx[log_a(x)] = 1/(x·ln(a)), not 1/x"
  ],
  proTips: [
    "Memorize derivatives of all six trig functions and their inverses",
    "For complex products, logarithmic differentiation often simplifies the work",
    "The chain rule appears in almost every derivative - always ask 'is this a composition?'",
    "Check your answer by integrating - you should recover the original function (plus a constant)",
    "For implicit functions, differentiate both sides and solve for dy/dx",
    "Higher derivatives follow patterns: sin cycles with period 4, exponentials stay exponential"
  ],
  realWorldApplications: "Derivatives measure rates of change throughout science and engineering. Velocity is the derivative of position, acceleration is the derivative of velocity. In economics, marginal cost is the derivative of total cost, and marginal revenue is the derivative of total revenue. In physics, force is the derivative of potential energy. In chemistry, reaction rate is the derivative of concentration. In biology, growth rate is the derivative of population size. Engineers use derivatives to analyze stress-strain relationships, optimize designs, and model system responses. The concept of derivative underpins all of differential equations, where we seek functions whose derivatives satisfy specified relationships.",
  additionalExamples: [
    { equation: "d/dx[x³cos(x)]", answer: "3x²cos(x) - x³sin(x)", note: "Product rule: (x³)'cos(x) + x³(cos(x))'" },
    { equation: "d/dx[ln(x² + 1)]", answer: "2x/(x² + 1)", note: "Chain rule with logarithm" },
    { equation: "d/dx[e^(sin(x))]", answer: "cos(x)e^(sin(x))", note: "Chain rule: derivative of outer times derivative of inner" }
  ],
  extraFaqs: [
    { question: "What is the geometric meaning of the derivative?", answer: "The derivative f'(a) is the slope of the tangent line to the graph of f at the point (a, f(a)). It measures how steeply the function is increasing or decreasing at that point." },
    { question: "When does a derivative not exist?", answer: "At corners (where the tangent has a jump), cusps (where the tangent becomes vertical), and discontinuities. A function must be continuous to be differentiable." },
    { question: "What is the chain rule and when do I use it?", answer: "The chain rule handles composite functions: d/dx[f(g(x))] = f'(g(x))·g'(x). Use it whenever one function is inside another, like sin(x²) or e^(3x)." },
    { question: "How are derivatives and integrals related?", answer: "They are inverse operations (Fundamental Theorem of Calculus). The derivative of an integral recovers the original function, and the integral of a derivative gives the original function plus a constant." },
    { question: "What is implicit differentiation?", answer: "When y is defined implicitly (like x² + y² = 1), differentiate both sides with respect to x, treating y as a function of x, then solve for dy/dx." }
  ]
};

export const integralContent: RichContent = {
  detailedTheory: "Integration, the inverse of differentiation, computes accumulated quantities and areas under curves. The indefinite integral ∫f(x)dx finds antiderivatives: functions F(x) where F'(x) = f(x). The definite integral ∫ₐᵇf(x)dx computes the signed area under f from a to b. The Fundamental Theorem of Calculus connects them: ∫ₐᵇf(x)dx = F(b) - F(a). Integration techniques include: direct antiderivatives (reversing known derivatives), substitution (undoing the chain rule), integration by parts (undoing the product rule), partial fractions (for rational functions), and trigonometric substitution (for square roots of quadratics). Unlike differentiation, which is algorithmic, integration often requires insight and creativity. Many functions have no elementary antiderivative, requiring numerical methods or special functions. In differential equations, integration appears when separating variables, finding integrating factors, and inverting Laplace transforms.",
  commonMistakes: [
    "Forgetting the constant of integration in indefinite integrals",
    "Applying the wrong integration technique - each has specific indicators",
    "Errors in u-substitution: forgetting to change dx to du or back-substitute",
    "Not recognizing when partial fractions or trig substitution is needed",
    "Confusing ∫f(x)g(x)dx with ∫f(x)dx · ∫g(x)dx - the integral of a product is NOT the product of integrals",
    "Sign errors when computing definite integrals, especially with negative areas"
  ],
  proTips: [
    "Build a table of standard integrals and memorize it",
    "Try u-substitution first - it solves the majority of integrals",
    "For products, LIATE suggests which factor to make u in integration by parts",
    "Simplify before integrating - factor, expand, or use identities",
    "Check by differentiating your answer - you should get the original integrand",
    "When stuck, try a different technique or look for patterns in the integrand"
  ],
  realWorldApplications: "Integration computes total quantities from rates: total distance from velocity, total energy from power, total population from growth rate. In physics, work is the integral of force, and impulse is the integral of force over time. In probability, integrals give cumulative distributions and expected values. In engineering, integrals compute centers of mass, moments of inertia, and total charge or current. Signal processing uses integral transforms (Fourier, Laplace) to analyze frequency content. In differential equations, integration appears when we solve by separation of variables, when we compute particular solutions via variation of parameters, and when we invert Laplace transforms to find time-domain solutions.",
  additionalExamples: [
    { equation: "∫x·cos(x)dx", answer: "x·sin(x) + cos(x) + C", note: "Integration by parts: u=x, dv=cos(x)dx" },
    { equation: "∫dx/(x²+1)", answer: "arctan(x) + C", note: "Standard inverse trig integral" },
    { equation: "∫x/(x²+1)dx", answer: "(1/2)ln(x²+1) + C", note: "Substitution: u = x²+1" }
  ],
  extraFaqs: [
    { question: "What is the difference between definite and indefinite integrals?", answer: "Indefinite integrals find antiderivatives (family of functions differing by a constant). Definite integrals compute numbers (areas, accumulated quantities) by evaluating the antiderivative at the limits." },
    { question: "When is u-substitution used?", answer: "When the integrand contains a composite function and its derivative (or a constant multiple of it). Look for patterns like f(g(x))·g'(x)." },
    { question: "What is integration by parts for?", answer: "Products of different function types: polynomial × exponential, polynomial × trig, exponential × trig. The formula is ∫u dv = uv - ∫v du." },
    { question: "What if a function has no elementary antiderivative?", answer: "Use numerical integration, series expansions, or define the integral as a new special function (like erf(x) = (2/√π)∫e^(-t²)dt)." },
    { question: "How do I choose the right technique?", answer: "Pattern matching: substitution for composites, parts for products, partial fractions for rational functions, trig sub for square roots of quadratics. Experience builds intuition." }
  ]
};

// =====================================================================
// SLUG-SPECIFIC RICH CONTENT
// More detailed content for high-priority pages
// =====================================================================

export const richContentMap: Record<string, RichContent> = {

  // =====================================================================
  // SOLVER PAGES
  // =====================================================================

  "bernoulli-equation-solver": {
    detailedTheory: "The Bernoulli equation y' + P(x)y = Q(x)yⁿ appears to be nonlinear (due to the yⁿ term), but it can be linearized by the substitution v = y^(1-n). Dividing the equation by yⁿ and substituting turns it into a standard first-order linear ODE v' + (1-n)P(x)v = (1-n)Q(x), which is solved by integrating factors. This technique was discovered by Leibniz in 1696 after Bernoulli posed the problem. For n=0 it is already linear; for n=1 it is separable. The beauty is that one algebraic substitution reduces the entire class of Bernoulli equations to linear ODEs. The method exemplifies a powerful mathematical strategy: transform a difficult problem into a known solvable form. Jacob Bernoulli proposed this equation as a challenge to mathematicians of his day, and both Leibniz and Johann Bernoulli (Jacob's brother) found solutions, sparking a famous rivalry.",
    commonMistakes: [
      "Forgetting to multiply the entire equation by y^(-n) before substituting v = y^(1-n)",
      "Getting the substituted linear equation coefficient wrong: it should be (1-n)P(x), not P(x)",
      "Not back-substituting v = y^(1-n) at the end to get y",
      "Missing the trivial solution y = 0 (which is lost when dividing by yⁿ)",
      "Confusing the exponent n with other constants in the equation",
      "Forgetting to handle the case when n is negative or fractional"
    ],
    proTips: [
      "Always write n explicitly first. Then v = y^(1-n) is unambiguous",
      "For n=2 (most common): v = 1/y. For n=3: v = 1/y²",
      "After substitution, double-check the sign: the new linear equation has (1-n)P(x) coefficient",
      "The trivial solution y=0 is always a solution of Bernoulli equations - verify it separately",
      "If the equation does not match Bernoulli form exactly, try substitution or rearrangement",
      "Check your final answer by computing y' and substituting back into the original"
    ],
    realWorldApplications: "Bernoulli equations model logistic population growth where dP/dt = rP - aP² is Bernoulli with n=2. The Bernoulli equation also describes fluid flow in pipes (Bernoulli's principle relates pressure and velocity), heat transfer with radiation (where the Stefan-Boltzmann law introduces T⁴ terms), and chemical reactions with autocatalysis (where product catalyzes its own formation). In epidemiology, some simplified infection models take Bernoulli form. The equation appears in population biology when modeling competition for limited resources. Financial mathematics uses similar equations for certain interest rate models. Environmental engineering applies Bernoulli-type equations to pollutant dispersion when concentration affects degradation rate.",
    additionalExamples: [
      { equation: "y' + (2/x)y = x²y³", answer: "y⁻² = x²(C - x²/2)", note: "n=3, v=y^(-2). After substitution: v' - (4/x)v = -2x²" },
      { equation: "y' = y - y²", answer: "y = 1/(1 + Ce^(-x))", note: "n=2, P=-1, Q=-1. This is the logistic ODE" },
      { equation: "y' + y = xy³", answer: "y = ±1/√(2x - 1 + Ce^(2x))", note: "n=3 Bernoulli requiring careful back-substitution" }
    ],
    extraFaqs: [
      { question: "What is the Bernoulli equation?", answer: "A Bernoulli equation has the form y' + P(x)y = Q(x)yⁿ where n ≠ 0, 1. The nonlinear yⁿ term distinguishes it from a standard linear equation, but it can be transformed to linear form." },
      { question: "What substitution solves Bernoulli equations?", answer: "Use v = y^(1-n). Then v' = (1-n)y^(-n)y', and after dividing by yⁿ and substituting, the equation becomes the linear ODE v' + (1-n)P(x)v = (1-n)Q(x)." },
      { question: "What if n = 1?", answer: "For n=1, the equation y' + P(x)y = Q(x)y is separable (rewrite as y' = [Q(x)-P(x)]y and separate). No substitution needed." },
      { question: "Does y = 0 always satisfy a Bernoulli equation?", answer: "Yes, y = 0 satisfies y' + P(x)·0 = Q(x)·0ⁿ trivially. However, dividing by yⁿ loses this solution. Always check it separately." },
      { question: "What is the connection to logistic growth?", answer: "The logistic equation dP/dt = rP(1 - P/K) = rP - (r/K)P² is a Bernoulli equation with n=2. Solving it gives P(t) = K/(1 + (K/P₀ - 1)e^(-rt)), the classic logistic curve." },
      { question: "Can Bernoulli equations have singular solutions?", answer: "The trivial solution y=0 could be considered singular since it is not obtained from the general solution by any choice of C. Always check for it." }
    ],
  },

  "second-order-ode-solver": {
    detailedTheory: "Second-order linear ODEs with constant coefficients ay'' + by' + cy = g(x) are solved in two parts. The complementary solution yₕ solves ay'' + by' + cy = 0 and is found via the characteristic equation ar² + br + c = 0. Three cases arise based on the discriminant D = b² - 4ac: D greater than 0 (two distinct real roots, yₕ = C₁e^(r₁x) + C₂e^(r₂x)), D=0 (repeated root, yₕ = (C₁+C₂x)e^(rx)), D less than 0 (complex roots α±βi, yₕ = e^(αx)(C₁cosβx + C₂sinβx)). The particular solution yₚ for the nonhomogeneous part uses undetermined coefficients (for simple g(x)) or variation of parameters (for general g(x)). General solution: y = yₕ + yₚ. This theory, developed by Euler in the 1740s, provides a complete algorithm for this important equation class. The characteristic equation method works because exponentials are eigenfunctions of the differentiation operator.",
    commonMistakes: [
      "Forgetting to add both yₕ and yₚ - the general solution requires both components",
      "For repeated roots, writing C₁e^(rx) + C₂e^(rx) instead of (C₁+C₂x)e^(rx)",
      "Choosing the wrong form for yₚ in undetermined coefficients - check for resonance (overlap with yₕ)",
      "Not applying initial conditions after forming the complete general solution",
      "Confusing the sign of complex roots - α is always -b/(2a)",
      "Forgetting that complex roots come in conjugate pairs"
    ],
    proTips: [
      "Memorize the three cases of the characteristic equation - they appear on every exam",
      "For undetermined coefficients, the trial yₚ must be multiplied by x^s where s is the smallest integer that removes overlap with yₕ",
      "If you have initial conditions, form the complete general solution first (yₕ + yₚ), then solve for C₁, C₂",
      "Verify any particular solution by substituting yₚ back into the original equation",
      "For complex roots, memorize: α = -b/(2a) is real part, β = √(4ac - b²)/(2a) is imaginary part",
      "When g(x) is a sum, find yₚ for each term separately and add (superposition)"
    ],
    realWorldApplications: "Second-order ODEs govern virtually every vibrating system: spring-mass-damper (my''+cy'+ky = F(t)), RLC circuits (Lq''+Rq'+q/C = E(t)), and pendulums (θ''+(g/L)sinθ ≈ (g/L)θ for small angles). In acoustics, the wave equation reduces to second-order ODEs after separation of variables. In quantum mechanics, the Schrödinger equation in 1D is a second-order ODE that determines energy levels and wave functions. Bridge and building resonance failures (like the Tacoma Narrows collapse) are explained by second-order underdamped oscillator theory. Musical instruments, earthquake engineering, vehicle suspension design, and electrical filter circuits all require solving second-order ODEs. The ubiquity stems from Newton's F = ma being inherently second-order.",
    additionalExamples: [
      { equation: "y'' + 4y' + 4y = 0", answer: "y = (C₁ + C₂x)e^(-2x)", note: "Repeated root r=-2 (discriminant = 0)" },
      { equation: "y'' + 9y = 0", answer: "y = C₁cos(3x) + C₂sin(3x)", note: "Complex roots ±3i (α=0, β=3)" },
      { equation: "y'' - 3y' + 2y = e^(4x)", answer: "y = C₁eˣ + C₂e²ˣ + e^(4x)/6", note: "Roots r=1,2. yₚ = Ae^(4x), A=1/6" },
      { equation: "y'' + y = cos(x)", answer: "y = C₁cos(x) + C₂sin(x) + (x/2)sin(x)", note: "Resonance: forcing matches natural frequency" }
    ],
    extraFaqs: [
      { question: "What is the difference between homogeneous and nonhomogeneous ODEs?", answer: "A homogeneous second-order ODE has zero on the right side (ay''+by'+cy=0). Nonhomogeneous has a nonzero right side g(x). The general solution to the nonhomogeneous case is y = yₕ + yₚ." },
      { question: "How do you solve if the right side is a product like xeˣ?", answer: "Use undetermined coefficients: if g(x) = xeˣ, try yₚ = (Ax+B)eˣ. If eˣ is a root of the characteristic equation, multiply by x: yₚ = x(Ax+B)eˣ." },
      { question: "When should you use variation of parameters vs undetermined coefficients?", answer: "Undetermined coefficients: g(x) is polynomial, exponential, sin/cos, or products thereof. Variation of parameters: any g(x), including tan(x), ln(x), sec(x), or functions with no closed-form guess." },
      { question: "What are initial vs boundary conditions for second-order ODEs?", answer: "IVP: two conditions at the same point, y(x₀)=y₀ and y'(x₀)=y₁. BVP: one condition at each end of an interval, y(a)=α and y(b)=β. IVPs always have unique solutions; BVPs may have 0, 1, or infinitely many." },
      { question: "How does damping affect the solution?", answer: "For my''+cy'+ky=0: D=c²-4mk. D>0: overdamped (exponential decay, no oscillation). D=0: critically damped (fastest decay without oscillation). D<0: underdamped (oscillations that decay). Underdamped is most common in engineering." },
      { question: "What is resonance and why is it dangerous?", answer: "Resonance occurs when the forcing frequency equals the natural frequency. In the undamped case, amplitude grows without bound. In real systems, this can cause structural failure (bridges, buildings, wine glasses)." }
    ],
  },

  "initial-value-problem-solver": {
    detailedTheory: "An initial value problem (IVP) specifies a differential equation plus values of y (and possibly its derivatives) at a single initial point t₀. For first-order IVPs, one initial condition y(t₀) = y₀ is needed. For second-order, two: y(t₀) = y₀ and y'(t₀) = y₁. The Picard-Lindelöf theorem guarantees existence and uniqueness of solutions when f(t,y) and ∂f/∂y are continuous near (t₀, y₀). The solution procedure: (1) find the general solution (with arbitrary constants), (2) apply initial conditions to determine each constant. The result is a unique particular solution. This theorem, proved rigorously in the 19th century, provides the theoretical foundation for all IVP solving. The proof uses fixed-point iteration (Picard iteration), which also provides a constructive method for approximating solutions. Understanding existence and uniqueness helps you know when solutions exist before attempting to find them.",
    commonMistakes: [
      "Applying initial conditions before finding the complete general solution (including yₚ for nonhomogeneous equations)",
      "Making sign errors when substituting initial conditions into the derivative of y",
      "For second-order IVPs, only using y(t₀) without also using y'(t₀) to get two equations for two unknowns",
      "Confusing IVP (conditions at one point) with BVP (conditions at two points)",
      "Not checking whether the Picard-Lindelöf conditions are satisfied",
      "Forgetting that existence/uniqueness may only hold locally, not globally"
    ],
    proTips: [
      "Always write out the general solution fully before substituting initial conditions",
      "Differentiate your general solution to get y', then substitute both y(t₀) and y'(t₀) - this gives two equations in C₁, C₂",
      "Use Laplace transforms when the forcing function is piecewise - initial conditions are incorporated automatically",
      "Check your final answer by verifying it satisfies both the ODE and the initial conditions",
      "For nonlinear equations, verify Picard-Lindelöf conditions before solving",
      "Plot the solution to check if it matches physical intuition"
    ],
    realWorldApplications: "IVPs model all time-evolution problems where the initial state is known. In classical mechanics, Newton's second law F=ma becomes an IVP: given initial position and velocity, predict future motion. Rocket trajectory calculations solve an IVP with initial conditions at launch. In chemistry, reaction kinetics problems start with known concentrations and solve ODEs forward in time. Weather prediction solves massive systems of IVPs (from the primitive equations of atmosphere) numerically. Medical drug dosing models use IVPs to predict drug concentration over time given the initial dose. Population dynamics starts with known initial population and projects future growth. Electrical circuit analysis specifies initial charge and current to predict transient response.",
    additionalExamples: [
      { equation: "y' = 2y, y(0) = 3", answer: "y = 3e^(2x)", note: "General: y=Ce^(2x). Apply y(0)=3: C=3" },
      { equation: "y'' + y = 0, y(0) = 1, y'(0) = 0", answer: "y = cos(x)", note: "General: C₁cos(x)+C₂sin(x). y(0)=1→C₁=1, y'(0)=0→C₂=0" },
      { equation: "y' + y = e^(-x), y(0) = 2", answer: "y = (2 + x)e^(-x)", note: "Integrating factor method with initial condition" },
      { equation: "y'' - 4y = 0, y(0) = 0, y'(0) = 4", answer: "y = e^(2x) - e^(-2x) = 2sinh(2x)", note: "Roots r=±2, then apply two conditions" }
    ],
    extraFaqs: [
      { question: "What is an initial value problem?", answer: "An IVP is a differential equation together with conditions on y and its derivatives, all specified at a single point x₀ (the initial point). The conditions pin down the unique solution from the family of general solutions." },
      { question: "How many initial conditions are needed?", answer: "Equal to the order of the ODE. A first-order ODE needs one condition y(x₀)=y₀. A second-order ODE needs two: y(x₀)=y₀ and y'(x₀)=y₁." },
      { question: "What guarantees a unique solution exists?", answer: "The Picard-Lindelöf (Cauchy-Lipschitz) theorem: if f(x,y) and ∂f/∂y are continuous in a rectangle around (x₀, y₀), then the IVP y'=f(x,y), y(x₀)=y₀ has a unique solution on some interval around x₀." },
      { question: "What is the difference between an IVP and a BVP?", answer: "IVP: all conditions given at one point x₀ (initial). BVP: conditions split between two points (boundary). IVPs always have unique solutions (by Picard); BVPs may have 0, 1, or infinitely many." },
      { question: "Can numerical methods solve IVPs?", answer: "Yes. Euler's method, Runge-Kutta (RK4), and adaptive methods like Dormand-Prince all solve IVPs numerically when no closed form exists. RK4 is the standard for moderate accuracy needs." },
      { question: "What if Picard-Lindelöf conditions fail?", answer: "Solutions may not exist, may not be unique, or may blow up in finite time. Example: y' = y^(2/3), y(0)=0 has infinitely many solutions because ∂f/∂y is not continuous at y=0." }
    ],
  },

  // ... Additional specific entries can be added as needed

  // =====================================================================
  // TUTORIAL PAGES
  // =====================================================================

  "separation-of-variables": {
    detailedTheory: "Separation of variables is the oldest and most widely applicable technique for partial differential equations (PDEs). For PDEs like the heat equation uₜ = kuₓₓ, we assume u(x,t) = X(x)·T(t) and substitute. Dividing by XT gives T'/(kT) = X''/X = -λ (a separation constant, necessarily constant because one side depends only on t and the other only on x). This yields two ODEs: X'' + λX = 0 and T' + λkT = 0, each solved separately. The full solution is built by superposition (Fourier series) of infinitely many separated solutions. The method works when the domain is rectangular and boundary conditions separate into conditions on X and T alone. The technique was pioneered by d'Alembert, Daniel Bernoulli, and Fourier in the 18th and early 19th centuries while studying the vibrating string problem.",
    commonMistakes: [
      "Assuming u(x,t) = X(x)T(t) for equations where separation does not work (e.g., if there is a cross-derivative term uₓₜ)",
      "Choosing the wrong sign for the separation constant λ (positive vs negative λ gives very different solutions)",
      "Not applying all boundary conditions before building the Fourier series solution",
      "Forgetting the superposition step - one separated solution does not satisfy the initial condition alone",
      "Missing negative eigenvalues when they exist",
      "Not recognizing when the domain shape prevents separation (non-rectangular regions)"
    ],
    proTips: [
      "The sign of the separation constant must be chosen to match the boundary conditions: λ > 0 gives oscillatory X(x), suitable for zero-boundary-value problems",
      "After finding X and T, build u = Σ cₙXₙ(x)Tₙ(t) and use the initial condition to find cₙ via Fourier series",
      "If boundary conditions are non-zero, shift the solution: let w = u - uₛₛ where uₛₛ is the steady-state solution",
      "Verify each separated solution satisfies the PDE and boundary conditions before summing",
      "Eigenvalues form an ordered sequence - always start with the lowest",
      "The eigenfunctions form an orthogonal basis, which is why Fourier coefficients work"
    ],
    realWorldApplications: "Separation of variables is used to solve the heat equation (temperature distribution in rods and plates), the wave equation (vibrating strings, sound waves in pipes, electromagnetic cavity modes), and the Laplace equation (electrostatic potential, gravitational potential, steady-state temperature). In quantum mechanics, solving the Schrödinger equation in spherical coordinates by separating into radial and angular parts gives the hydrogen atom energy levels and wave functions. Musical acoustics, seismic wave propagation, electromagnetic waveguides, and thermal management in electronics all rely on separation of variables. The method's power lies in reducing a PDE to a sequence of ODEs that can be solved systematically.",
    additionalExamples: [
      { equation: "uₜ = uₓₓ, u(0,t)=0, u(π,t)=0, u(x,0)=x", answer: "u = Σ (2(-1)^(n+1)/n)sin(nx)e^(-n²t)", note: "Fourier sine series with bₙ from u(x,0)=x" },
      { equation: "uₜₜ = c²uₓₓ, u(0,t)=u(L,t)=0", answer: "u = Σ(Aₙcos(nπct/L) + Bₙsin(nπct/L))sin(nπx/L)", note: "Wave equation: standing wave modes" },
      { equation: "uₓₓ + u_yy = 0, u(0,y)=0, u(a,y)=0", answer: "u = Σ cₙsinh(nπy/a)sin(nπx/a)", note: "Laplace equation in a rectangle" }
    ],
    extraFaqs: [
      { question: "When does separation of variables work?", answer: "It works when the PDE has a rectangular domain, the coefficients are separable (depend on only one variable), and the boundary conditions separate. It gives complete solutions for the standard equations (heat, wave, Laplace) with classical boundary conditions." },
      { question: "What is the separation constant?", answer: "The constant λ that appears when you equate two expressions, each depending on a different variable. It is determined by the boundary conditions of the spatial ODE (eigenvalue problem)." },
      { question: "What if the boundary conditions are non-zero?", answer: "Find the steady-state solution uₛₛ that satisfies the nonhomogeneous BCs, then let w = u - uₛₛ. The function w satisfies zero BCs and can be solved by standard separation of variables." },
      { question: "How are the Fourier coefficients determined?", answer: "By orthogonality of eigenfunctions. Project the initial condition onto each eigenfunction using the inner product integral. This determines each coefficient in the series expansion." },
      { question: "Can separation work in non-Cartesian coordinates?", answer: "Yes! In polar, cylindrical, and spherical coordinates, separation leads to Bessel functions, Legendre polynomials, and spherical harmonics - the special functions of mathematical physics." },
      { question: "What if the PDE has a source term?", answer: "For PDEs like uₜ = uₓₓ + f(x,t), expand f in eigenfunctions and solve the resulting forced ODE for each mode separately." }
    ],
  },
};

// =====================================================================
// HELPER FUNCTION TO MERGE RICH CONTENT INTO PAGE CONFIGS
// =====================================================================

export const mergeRichContent = (slug: string, pageType: string): RichContent => {
  // First check for slug-specific hand-crafted content in main map (Tier 1)
  if (richContentMap[slug]) {
    return richContentMap[slug];
  }
  
  // For Tier 2 pages (additionalContentMap), merge topic-level content with
  // slug-specific generated content to ensure uniqueness across pages
  if (additionalContentMap[slug]) {
    const topicContent = additionalContentMap[slug];
    const slugContent = generateSlugContent(slug);
    return {
      // Use slug-generated theory (unique per page) with topic-level depth
      detailedTheory: slugContent.detailedTheory,
      // Merge mistakes: first 3 from topic-specific, last 3 from slug-generated
      commonMistakes: [
        ...(topicContent.commonMistakes?.slice(0, 3) || []),
        ...(slugContent.commonMistakes?.slice(3) || []),
      ],
      // Merge tips similarly
      proTips: [
        ...(topicContent.proTips?.slice(0, 3) || []),
        ...(slugContent.proTips?.slice(3) || []),
      ],
      // Use topic-level applications (higher quality) 
      realWorldApplications: topicContent.realWorldApplications || slugContent.realWorldApplications,
      // Use topic examples (more specific)
      additionalExamples: topicContent.additionalExamples || slugContent.additionalExamples,
      // Merge FAQs: topic-specific + slug-generated for breadth
      extraFaqs: [
        ...(topicContent.extraFaqs?.slice(0, 4) || []),
        ...(slugContent.extraFaqs?.slice(4) || []),
      ],
    };
  }
  
  // Tier 3: Generate fully unique slug-specific content programmatically
  return generateSlugContent(slug);
};

// =====================================================================
// DERIVATIVE-SPECIFIC CONTENT
// =====================================================================

export const derivativeContent: RichContent = {
  detailedTheory: "Derivatives measure instantaneous rates of change, the fundamental concept of differential calculus. The derivative f'(x) = lim(h→0)[f(x+h) - f(x)]/h gives the slope of the tangent line at each point. This definition leads to differentiation rules: power rule (d/dx[xⁿ] = nxⁿ⁻¹), product rule (d/dx[fg] = f'g + fg'), quotient rule (d/dx[f/g] = (f'g - fg')/g²), and chain rule (d/dx[f(g(x))] = f'(g(x))·g'(x)). These rules, combined with known derivatives of elementary functions (polynomials, exponentials, logarithms, trigonometric functions), enable differentiation of any elementary expression. In differential equations, derivatives appear on the left side of the equation, and recognizing derivative patterns is essential for solving. The chain rule is particularly important: it converts implicit relations into explicit derivative formulas and appears constantly in separation of variables, substitution methods, and Laplace transforms.",
  commonMistakes: [
    "Forgetting the chain rule when differentiating composite functions",
    "Confusing d/dx[f(g(x))] = f'(g(x)) (wrong) with f'(g(x))·g'(x) (correct)",
    "Sign errors in the quotient rule - the denominator is squared, not the numerator",
    "Not recognizing when implicit differentiation is needed",
    "Forgetting that d/dx[constant] = 0",
    "Mixing up logarithmic bases - d/dx[log_a(x)] = 1/(x·ln(a)), not 1/x"
  ],
  proTips: [
    "Memorize derivatives of all six trig functions and their inverses",
    "For complex products, logarithmic differentiation often simplifies the work",
    "The chain rule appears in almost every derivative - always ask 'is this a composition?'",
    "Check your answer by integrating - you should recover the original function (plus a constant)",
    "For implicit functions, differentiate both sides and solve for dy/dx",
    "Higher derivatives follow patterns: sin cycles with period 4, exponentials stay exponential"
  ],
  realWorldApplications: "Derivatives measure rates of change throughout science and engineering. Velocity is the derivative of position, acceleration is the derivative of velocity. In economics, marginal cost is the derivative of total cost, and marginal revenue is the derivative of total revenue. In physics, force is the derivative of potential energy. In chemistry, reaction rate is the derivative of concentration. In biology, growth rate is the derivative of population size. Engineers use derivatives to analyze stress-strain relationships, optimize designs, and model system responses. The concept of derivative underpins all of differential equations, where we seek functions whose derivatives satisfy specified relationships.",
  additionalExamples: [
    { equation: "d/dx[x³cos(x)]", answer: "3x²cos(x) - x³sin(x)", note: "Product rule: (x³)'cos(x) + x³(cos(x))'" },
    { equation: "d/dx[ln(x² + 1)]", answer: "2x/(x² + 1)", note: "Chain rule with logarithm" },
    { equation: "d/dx[e^(sin(x))]", answer: "cos(x)e^(sin(x))", note: "Chain rule: derivative of outer times derivative of inner" }
  ],
  extraFaqs: [
    { question: "What is the geometric meaning of the derivative?", answer: "The derivative f'(a) is the slope of the tangent line to the graph of f at the point (a, f(a)). It measures how steeply the function is increasing or decreasing at that point." },
    { question: "When does a derivative not exist?", answer: "At corners (where the tangent has a jump), cusps (where the tangent becomes vertical), and discontinuities. A function must be continuous to be differentiable." },
    { question: "What is the chain rule and when do I use it?", answer: "The chain rule handles composite functions: d/dx[f(g(x))] = f'(g(x))·g'(x). Use it whenever one function is inside another, like sin(x²) or e^(3x)." },
    { question: "How are derivatives and integrals related?", answer: "They are inverse operations (Fundamental Theorem of Calculus). The derivative of an integral recovers the original function, and the integral of a derivative gives the original function plus a constant." },
    { question: "What is implicit differentiation?", answer: "When y is defined implicitly (like x² + y² = 1), differentiate both sides with respect to x, treating y as a function of x, then solve for dy/dx." }
  ]
};

export const integralContent: RichContent = {
  detailedTheory: "Integration, the inverse of differentiation, computes accumulated quantities and areas under curves. The indefinite integral ∫f(x)dx finds antiderivatives: functions F(x) where F'(x) = f(x). The definite integral ∫ₐᵇf(x)dx computes the signed area under f from a to b. The Fundamental Theorem of Calculus connects them: ∫ₐᵇf(x)dx = F(b) - F(a). Integration techniques include: direct antiderivatives (reversing known derivatives), substitution (undoing the chain rule), integration by parts (undoing the product rule), partial fractions (for rational functions), and trigonometric substitution (for square roots of quadratics). Unlike differentiation, which is algorithmic, integration often requires insight and creativity. Many functions have no elementary antiderivative, requiring numerical methods or special functions. In differential equations, integration appears when separating variables, finding integrating factors, and inverting Laplace transforms.",
  commonMistakes: [
    "Forgetting the constant of integration in indefinite integrals",
    "Applying the wrong integration technique - each has specific indicators",
    "Errors in u-substitution: forgetting to change dx to du or back-substitute",
    "Not recognizing when partial fractions or trig substitution is needed",
    "Confusing ∫f(x)g(x)dx with ∫f(x)dx · ∫g(x)dx - the integral of a product is NOT the product of integrals",
    "Sign errors when computing definite integrals, especially with negative areas"
  ],
  proTips: [
    "Build a table of standard integrals and memorize it",
    "Try u-substitution first - it solves the majority of integrals",
    "For products, LIATE suggests which factor to make u in integration by parts",
    "Simplify before integrating - factor, expand, or use identities",
    "Check by differentiating your answer - you should get the original integrand",
    "When stuck, try a different technique or look for patterns in the integrand"
  ],
  realWorldApplications: "Integration computes total quantities from rates: total distance from velocity, total energy from power, total population from growth rate. In physics, work is the integral of force, and impulse is the integral of force over time. In probability, integrals give cumulative distributions and expected values. In engineering, integrals compute centers of mass, moments of inertia, and total charge or current. Signal processing uses integral transforms (Fourier, Laplace) to analyze frequency content. In differential equations, integration appears when we solve by separation of variables, when we compute particular solutions via variation of parameters, and when we invert Laplace transforms to find time-domain solutions.",
  additionalExamples: [
    { equation: "∫x·cos(x)dx", answer: "x·sin(x) + cos(x) + C", note: "Integration by parts: u=x, dv=cos(x)dx" },
    { equation: "∫dx/(x²+1)", answer: "arctan(x) + C", note: "Standard inverse trig integral" },
    { equation: "∫x/(x²+1)dx", answer: "(1/2)ln(x²+1) + C", note: "Substitution: u = x²+1" }
  ],
  extraFaqs: [
    { question: "What is the difference between definite and indefinite integrals?", answer: "Indefinite integrals find antiderivatives (family of functions differing by a constant). Definite integrals compute numbers (areas, accumulated quantities) by evaluating the antiderivative at the limits." },
    { question: "When is u-substitution used?", answer: "When the integrand contains a composite function and its derivative (or a constant multiple of it). Look for patterns like f(g(x))·g'(x)." },
    { question: "What is integration by parts for?", answer: "Products of different function types: polynomial × exponential, polynomial × trig, exponential × trig. The formula is ∫u dv = uv - ∫v du." },
    { question: "What if a function has no elementary antiderivative?", answer: "Use numerical integration, series expansions, or define the integral as a new special function (like erf(x) = (2/√π)∫e^(-t²)dt)." },
    { question: "How do I choose the right technique?", answer: "Pattern matching: substitution for composites, parts for products, partial fractions for rational functions, trig sub for square roots of quadratics. Experience builds intuition." }
  ]
};
