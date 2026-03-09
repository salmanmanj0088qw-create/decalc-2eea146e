/**
 * additionalRichContent.ts
 * 
 * Extended rich content for specific high-priority pages.
 * Imported and merged with the main richContentExpansion.
 */

import { RichContent, calculatorDefaults, solverDefaults, solveDefaults, tutorialDefaults } from "./richContentExpansion";

// =====================================================================
// LAPLACE TRANSFORM PAGES
// =====================================================================
export const laplaceContent: RichContent = {
  detailedTheory: "The Laplace transform, defined as F(s) = L[f(t)] = ∫₀^∞ e^(-st)f(t)dt, converts time-domain functions into s-domain functions. This transform is particularly powerful for solving initial value problems because it converts differential equations into algebraic equations and incorporates initial conditions automatically through the derivative property: L[f'(t)] = sF(s) - f(0) and L[f''(t)] = s²F(s) - sf(0) - f'(0). The transform linearizes the solution process: transform the equation, solve algebraically for Y(s), then invert to find y(t). Pierre-Simon Laplace developed this transform in the late 18th century, though Oliver Heaviside popularized its engineering applications in the early 20th century. The key to mastery is memorizing common transform pairs and developing fluency with partial fractions for inverting rational functions in s.",
  commonMistakes: [
    "Forgetting initial condition terms when transforming derivatives",
    "Errors in partial fraction decomposition - always verify by recombining",
    "Confusing the first shifting theorem L[e^(at)f(t)] = F(s-a) with the second shifting theorem L[f(t-a)u(t-a)] = e^(-as)F(s)",
    "Not checking the region of convergence Re(s) > a",
    "Missing the s in L[cos(at)] = s/(s²+a²) versus L[sin(at)] = a/(s²+a²)",
    "Incorrect handling of Heaviside step functions and time shifts"
  ],
  proTips: [
    "Build a comprehensive Laplace table and keep it handy - you will reference it constantly",
    "For partial fractions with distinct poles, use the cover-up method for speed",
    "For repeated poles, use the differentiation technique or Heaviside expansion",
    "L[tⁿf(t)] = (-1)ⁿ(dⁿF/dsⁿ) - useful for generating new transform pairs",
    "The final value theorem: lim(t→∞)f(t) = lim(s→0)sF(s) - great for checking steady-state",
    "Use Laplace for piecewise forcing - it handles discontinuities elegantly"
  ],
  realWorldApplications: "The Laplace transform is the mathematical foundation of modern control engineering. Transfer functions H(s) = Y(s)/U(s) characterize system input-output relationships. Bode plots, root locus, and Nyquist diagrams all operate in the s-domain. In electrical engineering, circuit analysis using impedances (sL for inductors, 1/sC for capacitors) is Laplace transformed circuit theory. Mechanical vibration analysis, acoustic system design, and signal processing all rely heavily on Laplace techniques. The transform handles impulsive forcing (Dirac delta), discontinuous inputs (Heaviside step), and complex periodic forcing that would be difficult or impossible with time-domain methods alone.",
  additionalExamples: [
    { equation: "L[t²e^(3t)]", answer: "2/(s-3)³", note: "Use first shifting: L[t²] = 2/s³, then shift s to s-3" },
    { equation: "L⁻¹[s/(s²+4s+8)]", answer: "e^(-2t)cos(2t)", note: "Complete the square: s/((s+2)²+4), then use shifting" },
    { equation: "L[u(t-2)·sin(t-2)]", answer: "e^(-2s)/(s²+1)", note: "Second shifting theorem with delay a=2" }
  ],
  extraFaqs: [
    { question: "When should I use Laplace transforms versus other methods?", answer: "Use Laplace for IVPs (initial conditions are incorporated automatically), discontinuous or impulsive forcing, and control systems analysis. For pure general solutions, the characteristic equation method may be faster." },
    { question: "What is the inverse Laplace transform?", answer: "The operation that recovers f(t) from F(s). For rational functions, use partial fractions to decompose F(s) into standard forms, then look up each piece in the transform table." },
    { question: "How do I handle a repeated root in partial fractions?", answer: "For a factor (s-a)ⁿ in the denominator, include terms A₁/(s-a) + A₂/(s-a)² + ... + Aₙ/(s-a)ⁿ. Find coefficients by clearing denominators or using the differentiation formula." },
    { question: "What is the convolution theorem?", answer: "L[f*g] = F(s)G(s) where (f*g)(t) = ∫₀ᵗf(τ)g(t-τ)dτ. This lets you multiply transforms instead of convolving functions - very useful for finding particular solutions." },
    { question: "Can Laplace solve partial differential equations?", answer: "Yes, for certain PDEs. Transform with respect to one variable (usually time), reducing the PDE to an ODE in the other variable, then solve and invert." }
  ]
};

// =====================================================================
// NUMERICAL METHODS PAGES
// =====================================================================
export const numericalMethodsContent: RichContent = {
  detailedTheory: "Numerical methods approximate solutions to differential equations when analytical solutions are impossible or impractical. The fundamental idea is discretization: replace continuous derivatives with finite differences. Euler's method, the simplest, uses y_{n+1} = y_n + h·f(x_n, y_n) with local error O(h²) and global error O(h). The Runge-Kutta family improves accuracy by evaluating f at multiple points per step. The classical RK4 method achieves O(h⁵) local error and O(h⁴) global error using four function evaluations per step: k₁ = hf(x,y), k₂ = hf(x+h/2, y+k₁/2), k₃ = hf(x+h/2, y+k₂/2), k₄ = hf(x+h, y+k₃), then y_{n+1} = y_n + (k₁+2k₂+2k₃+k₄)/6. Adaptive methods like Dormand-Prince adjust step size automatically to control error. For stiff equations (disparate time scales), implicit methods like backward Euler or BDF are required.",
  commonMistakes: [
    "Using step size h that is too large, causing instability or large errors",
    "Applying explicit methods to stiff equations - they require prohibitively small h",
    "Confusing local error (per step) with global error (accumulated over interval)",
    "Not checking convergence by comparing results with smaller h",
    "Implementing RK4 with the wrong coefficients (k₁ through k₄)",
    "Forgetting that numerical solutions are approximations - always estimate error"
  ],
  proTips: [
    "Start with h = (b-a)/100 for interval [a,b], then halve h and compare results",
    "If the solution oscillates wildly, the equation may be stiff - use an implicit method",
    "For high accuracy needs, use adaptive RK45 (Runge-Kutta-Fehlberg) which adjusts h automatically",
    "Vectorize your code - RK4 extends naturally to systems of ODEs",
    "Use Richardson extrapolation to improve accuracy without smaller steps",
    "Verify your implementation on equations with known analytical solutions"
  ],
  realWorldApplications: "Numerical methods are essential for real-world differential equations. Weather prediction solves millions of coupled ODEs numerically. Spacecraft trajectory optimization uses numerical integration. Molecular dynamics simulations propagate equations of motion for thousands of atoms. Computational fluid dynamics solves discretized Navier-Stokes equations. Circuit simulators (SPICE) use numerical methods for transient analysis. Finite element analysis for structural engineering involves massive systems of discretized PDEs. Neural network training optimizes via gradient descent, essentially solving an ODE in parameter space. Any complex dynamical system that cannot be solved analytically relies on numerical methods.",
  additionalExamples: [
    { equation: "y' = y, y(0) = 1, h = 0.1", answer: "y(0.1) ≈ 1.1 (Euler), ≈ 1.1052 (RK4), exact = e^(0.1) ≈ 1.1052", note: "RK4 matches exact solution to 4 decimals" },
    { equation: "y' = -10y, y(0) = 1, h = 0.3", answer: "Euler unstable! |1 - 10h| = |1 - 3| = 2 > 1", note: "Stability requires h < 0.2 for this stiff equation" },
    { equation: "y' = y², y(0) = 1", answer: "Blows up at t = 1. Numerical methods detect this as y → ∞", note: "Nonlinear equation with finite-time singularity" }
  ],
  extraFaqs: [
    { question: "What is the difference between local and global error?", answer: "Local error is the error introduced in one step (assuming perfect input). Global error accumulates over all steps. For Euler: local O(h²), global O(h). For RK4: local O(h⁵), global O(h⁴)." },
    { question: "What makes an equation 'stiff'?", answer: "Stiff equations have solution components with vastly different time scales. Explicit methods require tiny steps to follow the fast component, even when only the slow component matters. Implicit methods are required." },
    { question: "How do I choose the step size?", answer: "Start with a reasonable guess, solve, halve the step size, and compare. When results agree to desired precision, the smaller h is adequate. Adaptive methods automate this." },
    { question: "Can I use these methods for systems of ODEs?", answer: "Yes! Treat y as a vector. All methods extend naturally: y_{n+1} = y_n + h·f(x_n, y_n) where y and f are vectors." },
    { question: "What are implicit methods and when are they needed?", answer: "Implicit methods solve an equation for y_{n+1} (like y_{n+1} = y_n + h·f(x_{n+1}, y_{n+1})). They are stable for stiff problems but require solving a nonlinear equation each step." }
  ]
};

// =====================================================================
// SYSTEMS OF DIFFERENTIAL EQUATIONS
// =====================================================================
export const systemsContent: RichContent = {
  detailedTheory: "Systems of differential equations model interconnected phenomena where multiple quantities evolve together. The general first-order linear system X' = AX (where X is a vector and A is a matrix) is solved using linear algebra: find eigenvalues λ and eigenvectors v of A, then the general solution is X(t) = c₁e^(λ₁t)v₁ + c₂e^(λ₂t)v₂ + ... For complex eigenvalues α ± βi, real solutions involve e^(αt)(cos(βt) and sin(βt)) combined with real and imaginary parts of the eigenvector. Phase portraits visualize system behavior: nodes (both eigenvalues same sign), saddles (opposite signs), spirals (complex with nonzero real part), and centers (pure imaginary). Nonlinear systems X' = F(X) are analyzed by linearization near equilibria and Lyapunov stability theory. The theory extends to higher dimensions, where rich phenomena like chaos can emerge.",
  commonMistakes: [
    "Forgetting that eigenvalues can be complex even when A is real",
    "Not finding enough linearly independent eigenvectors for repeated eigenvalues",
    "Confusing left and right eigenvectors (use right eigenvectors: Av = λv)",
    "Errors in the exponential matrix e^(At) formula for defective matrices",
    "Linearizing incorrectly - the Jacobian must be evaluated at the equilibrium point",
    "Assuming linearized stability implies global stability (it only implies local)"
  ],
  proTips: [
    "For 2×2 systems, trace = λ₁+λ₂ and det = λ₁·λ₂ determine the classification",
    "Stable equilibria require all eigenvalues have negative real parts",
    "For defective matrices (repeated eigenvalue, missing eigenvector), use generalized eigenvectors",
    "The matrix exponential e^(At) = I + At + (At)²/2! + ... is the solution operator",
    "Phase portraits reveal qualitative behavior even without explicit solutions",
    "Convert higher-order ODEs to first-order systems for analysis"
  ],
  realWorldApplications: "Systems of ODEs are ubiquitous in modeling interacting components. Population ecology uses predator-prey (Lotka-Volterra) and competition models. Epidemiology models (SIR, SEIR) track disease spread through coupled equations. Chemical reaction networks involve systems where concentrations interact. Electrical circuits with multiple loops require systems of equations. Mechanical systems with multiple masses and springs couple through forces. Neural networks and brain models involve systems of hundreds or thousands of coupled neurons. Climate models couple atmospheric, oceanic, and ice sheet dynamics. Economic models track interacting markets, prices, and quantities through systems of differential equations.",
  additionalExamples: [
    { equation: "x' = -x + y, y' = -y", answer: "x = (C₁ + C₂t)e^(-t), y = C₂e^(-t)", note: "Repeated eigenvalue λ = -1 with defective 2×2 matrix" },
    { equation: "x' = y, y' = -x (harmonic oscillator)", answer: "x = C₁cos(t) + C₂sin(t), y = -C₁sin(t) + C₂cos(t)", note: "Pure imaginary eigenvalues ±i: center (closed orbits)" },
    { equation: "x' = x - 2y, y' = 3x - 4y", answer: "Eigenvalues λ = -1, -2: stable node", note: "Both eigenvalues negative: solutions spiral in" }
  ],
  extraFaqs: [
    { question: "How do I convert a second-order ODE to a system?", answer: "Let x₁ = y and x₂ = y'. Then x₁' = x₂ and x₂' = y'' can be written in terms of x₁, x₂ from the original equation. This gives a first-order 2×2 system." },
    { question: "What is a phase portrait?", answer: "A plot of solution trajectories in the state space (x vs y plane for 2D systems). It shows how solutions evolve and reveals stability, periodic orbits, and other qualitative features." },
    { question: "How do eigenvalues determine stability?", answer: "For linear systems: all eigenvalues with negative real part → asymptotically stable. Any eigenvalue with positive real part → unstable. Pure imaginary eigenvalues → marginally stable (center)." },
    { question: "What if the matrix has repeated eigenvalues?", answer: "If there are enough independent eigenvectors, the solution is still a sum of exponentials. If not (defective matrix), you need generalized eigenvectors and terms like te^(λt)." },
    { question: "Can these methods handle nonlinear systems?", answer: "Not directly. For nonlinear systems, linearize around equilibria (Jacobian matrix) to determine local behavior. Global behavior requires Lyapunov methods, phase plane analysis, or numerical simulation." }
  ]
};

// =====================================================================
// SERIES SOLUTIONS
// =====================================================================
export const seriesContent: RichContent = {
  detailedTheory: "Series solutions represent solutions as infinite sums y = Σaₙ(x-x₀)ⁿ. This method is essential when standard techniques fail, particularly for ODEs with variable coefficients. The procedure: assume y = Σaₙxⁿ, compute y' and y'', substitute into the ODE, collect powers of x, and match coefficients to get a recurrence relation for the aₙ. For regular singular points (where the ODE has particular singular behavior), the Frobenius method assumes y = xʳΣaₙxⁿ = Σaₙx^(n+r). The indicial equation determines r from the lowest-power terms. This generates at least one solution; the second may involve logarithms. Series methods produce the classical special functions: Bessel (cylindrical geometry), Legendre (spherical geometry), Hermite (quantum harmonic oscillator), Laguerre (hydrogen atom), and many others.",
  commonMistakes: [
    "Not recognizing whether a point is ordinary, regular singular, or irregular singular",
    "Choosing the wrong type of series (regular power series vs Frobenius)",
    "Errors in shifting indices when matching powers of x",
    "Forgetting that series solutions may only converge in a limited radius",
    "Not checking convergence of the resulting series",
    "Missing the second solution when the Frobenius indicial roots differ by an integer"
  ],
  proTips: [
    "Check the classification first: ordinary point → regular series, regular singular → Frobenius",
    "Write out the first several terms explicitly before trying to find the pattern",
    "The radius of convergence is usually the distance to the nearest singular point",
    "If indicial roots differ by an integer, the second solution may need logarithms",
    "Know the standard special functions and when they arise",
    "Use recurrence relations to compute as many terms as needed"
  ],
  realWorldApplications: "Series solutions generate the special functions of mathematical physics. Bessel functions Jₙ(x) solve problems with cylindrical symmetry: heat in cylinders, vibrating circular membranes (drums), electromagnetic waveguides. Legendre polynomials Pₙ(x) arise in spherical geometry: gravitational and electrostatic potentials, quantum angular momentum. Hermite polynomials Hₙ(x) describe quantum harmonic oscillator wave functions. Laguerre polynomials appear in the hydrogen atom radial equation. Airy functions describe light near caustics and quantum tunneling through barriers. These special functions, all derived by series methods, are as fundamental to mathematical physics as trigonometric and exponential functions are to elementary mathematics.",
  additionalExamples: [
    { equation: "y'' + xy = 0 (Airy)", answer: "y = c₁Ai(x) + c₂Bi(x)", note: "Airy functions: oscillatory for x < 0, exponential for x > 0" },
    { equation: "(1-x²)y'' - 2xy' + 2y = 0 (Legendre n=1)", answer: "y = c₁x + c₂(...).", note: "P₁(x) = x is a polynomial solution" },
    { equation: "x²y'' + xy' + (x² - 1)y = 0 (Bessel n=1)", answer: "y = c₁J₁(x) + c₂Y₁(x)", note: "Bessel functions of order 1" }
  ],
  extraFaqs: [
    { question: "When should I use series methods?", answer: "When standard methods (characteristic equation, integrating factors, etc.) fail. This typically happens with variable coefficients. Series are also needed to study behavior near singular points." },
    { question: "What is a regular singular point?", answer: "A point x₀ where the equation has singular coefficients, but in a controlled way: after multiplying by (x-x₀)², the coefficients become analytic. Frobenius method works at regular singular points." },
    { question: "How do I find the radius of convergence?", answer: "Typically, the distance from x₀ to the nearest singular point of the ODE. Use the ratio test on the series coefficients to verify." },
    { question: "What are the classical special functions?", answer: "Bessel (J, Y), Legendre (P, Q), Hermite (H), Laguerre (L), Chebyshev (T, U), Airy (Ai, Bi), and hypergeometric functions. Each solves a specific standard ODE from mathematical physics." },
    { question: "How are special functions computed in practice?", answer: "By series, asymptotic expansions, recurrence relations, or numerical integration, depending on the argument range and precision needed. Libraries like MATLAB, scipy, and Mathematica have built-in implementations." }
  ]
};

// =====================================================================
// DERIVATIVE PAGES - Unique per-topic content
// =====================================================================
export const derivativeSolveContent: RichContent = {
  detailedTheory: "Derivatives measure instantaneous rates of change and form the foundation of differential calculus. The derivative f'(x) = lim(h→0)[f(x+h)-f(x)]/h captures the slope of the tangent line at every point. The key differentiation rules — power, product, quotient, and chain — combine with elementary function derivatives to differentiate any expression built from polynomials, exponentials, logarithms, and trigonometric functions. In differential equations, derivatives appear as the unknown: given a relationship involving y and its derivatives, find y. Every derivative formula you master is a building block for solving DEs. The chain rule deserves special emphasis because it appears in nearly every DE solution method: separation of variables, substitution, implicit differentiation, and Laplace transforms all rely on it heavily. Understanding derivatives as linear operators (the derivative of a sum is the sum of derivatives, the derivative of a constant multiple is the constant times the derivative) provides the theoretical foundation for superposition in linear DEs.",
  commonMistakes: [
    "Forgetting the chain rule when differentiating composite functions like sin(3x) or e^(x²)",
    "Sign errors with trigonometric derivatives — remember cos differentiates to -sin",
    "Confusing d/dx[f·g] = f'g + fg' (product rule) with f'·g' (wrong)",
    "Not simplifying before differentiating — expand or factor first when possible",
    "Forgetting that d/dx[constant] = 0 and d/dx[x] = 1",
    "Mixing up logarithmic bases — d/dx[log_a(x)] = 1/(x·ln(a))"
  ],
  proTips: [
    "Memorize all six trig derivatives and their inverse trig counterparts",
    "For products of three or more functions, apply the product rule iteratively or use logarithmic differentiation",
    "Check your derivative by integrating — you should recover the original (plus constant)",
    "The chain rule pattern: 'derivative of outer evaluated at inner, times derivative of inner'",
    "When stuck, try rewriting using identities or algebraic manipulation before differentiating",
    "Higher derivatives of trig functions cycle with period 4: sin → cos → -sin → -cos → sin"
  ],
  realWorldApplications: "Derivatives are omnipresent in science and engineering. Velocity is the derivative of position (v = ds/dt), acceleration is the derivative of velocity (a = dv/dt). In economics, marginal cost is d(TotalCost)/d(quantity) and marginal revenue is d(Revenue)/d(quantity). Engineers use derivatives to find maximum stress in beams, optimal dimensions for containers, and rates of heat transfer. In machine learning, gradient descent uses derivatives to minimize loss functions. In physics, force equals mass times the second derivative of position (F = ma = mx''). Every optimization problem in science, business, and engineering reduces to finding where a derivative equals zero.",
  additionalExamples: [
    { equation: "d/dx[x⁴ - 3x² + 7]", answer: "4x³ - 6x", note: "Power rule applied term by term" },
    { equation: "d/dx[e^(2x)·sin(x)]", answer: "e^(2x)(2sin(x) + cos(x))", note: "Product rule + chain rule" },
    { equation: "d/dx[ln(cos(x))]", answer: "-tan(x)", note: "Chain rule: (1/cos(x))·(-sin(x)) = -tan(x)" }
  ],
  extraFaqs: [
    { question: "What is the most important differentiation rule?", answer: "The chain rule. It handles composite functions and appears in virtually every calculus and DE problem. Master it first." },
    { question: "How do derivatives relate to differential equations?", answer: "DEs are equations involving derivatives of an unknown function. Knowing derivative formulas helps you verify solutions and recognize patterns in DE solving." },
    { question: "When is implicit differentiation used?", answer: "When y is defined implicitly by an equation like x² + y² = 1, rather than explicitly as y = f(x). Differentiate both sides treating y as a function of x." },
    { question: "What does it mean if f'(x) = 0?", answer: "The function has a critical point (potential max, min, or inflection). Use the second derivative test: f''(x) > 0 means local min, f''(x) < 0 means local max." },
    { question: "Can every function be differentiated?", answer: "Not every function. Continuous functions may fail to be differentiable at corners, cusps, or vertical tangents. The Weierstrass function is continuous everywhere but differentiable nowhere." }
  ]
};

// =====================================================================
// INTEGRAL PAGES - Unique per-topic content  
// =====================================================================
export const integralSolveContent: RichContent = {
  detailedTheory: "Integration reverses differentiation: given f(x), find F(x) such that F'(x) = f(x). The indefinite integral ∫f(x)dx = F(x) + C represents the family of all antiderivatives, differing by an arbitrary constant. The Fundamental Theorem of Calculus bridges definite and indefinite integrals: ∫ₐᵇf(x)dx = F(b) - F(a). Integration techniques form a hierarchy: direct recognition (reverse derivative table), substitution (undoing the chain rule), integration by parts (undoing the product rule), partial fractions (for rational functions), and trigonometric substitution (for square roots of quadratics). Unlike differentiation, which is purely algorithmic, integration often requires creative insight and pattern recognition. Many functions have no elementary antiderivative (e^(-x²), sin(x)/x, x^x), requiring numerical methods, series, or special functions. In differential equations, integration appears when separating variables, computing integrating factors, evaluating particular solutions via variation of parameters, and inverting Laplace transforms.",
  commonMistakes: [
    "Forgetting the constant of integration +C in indefinite integrals",
    "Applying the wrong technique — each technique has specific indicators",
    "In u-substitution: forgetting to change dx to du, or not converting limits for definite integrals",
    "Thinking ∫f·g dx = ∫f dx · ∫g dx — the integral of a product is NOT the product of integrals",
    "Confusing ∫1/x dx = ln|x| with the power rule (which fails at n = -1)",
    "Not simplifying the integrand before choosing a technique"
  ],
  proTips: [
    "Always try u-substitution first — it solves the majority of integrals students encounter",
    "For integration by parts, use LIATE to choose u: Logarithmic, Inverse trig, Algebraic, Trig, Exponential",
    "Simplify before integrating: factor, expand, use trig identities, or split fractions",
    "For rational functions, degree of numerator must be less than denominator before partial fractions",
    "Check every integral by differentiating your answer — you must recover the original integrand",
    "Tabular integration (the DI method) speeds up repeated integration by parts significantly"
  ],
  realWorldApplications: "Integration computes accumulated quantities from rates: total distance from velocity, total energy from power, total mass from density. In physics, work = ∫F·dx, impulse = ∫F dt, and electric potential = -∫E·dr. In probability, P(a < X < b) = ∫ₐᵇf(x)dx where f is the probability density. Engineers compute areas, volumes, centers of mass, and moments of inertia using integrals. Signal processing uses integral transforms (Fourier, Laplace) for frequency analysis. In differential equations, integration is the core operation: separating variables produces integrals on both sides, and the solution depends on evaluating them correctly.",
  additionalExamples: [
    { equation: "∫sin²(x)dx", answer: "x/2 - sin(2x)/4 + C", note: "Use half-angle identity: sin²(x) = (1-cos(2x))/2" },
    { equation: "∫dx/(x²+4)", answer: "(1/2)arctan(x/2) + C", note: "Standard form: ∫dx/(x²+a²) = (1/a)arctan(x/a) + C" },
    { equation: "∫x²e^x dx", answer: "e^x(x²-2x+2) + C", note: "Integration by parts applied twice (tabular method)" }
  ],
  extraFaqs: [
    { question: "How do I know which integration technique to use?", answer: "Pattern match: composite function with derivative present → substitution. Product of different types → parts. Rational function → partial fractions. Square root of quadratic → trig sub." },
    { question: "Why is +C important?", answer: "The constant C represents the family of all antiderivatives. Dropping it means losing generality. In DEs, C is determined by initial conditions." },
    { question: "What if the integral has no closed form?", answer: "Use numerical methods (Simpson's rule, Gaussian quadrature), series expansion, or define the result as a special function (erf, Si, Li, etc.)." },
    { question: "How do integrals appear in differential equations?", answer: "When separating variables: ∫g(y)dy = ∫f(x)dx. When using integrating factors: multiply by μ and integrate both sides. When finding particular solutions via variation of parameters." },
    { question: "What is the most important integral to memorize?", answer: "∫e^(ax)dx = (1/a)e^(ax) + C — it appears in every linear constant-coefficient DE solution." }
  ]
};

// =====================================================================
// ODE QUICK-SOLVE PAGES - Unique content
// =====================================================================
export const odeSolveContent: RichContent = {
  detailedTheory: "Quick-solve ODE pages address specific equations that appear frequently in courses and applications. Each equation type has a standard solution method: separable equations are solved by isolating variables and integrating both sides; first-order linear equations use integrating factors; second-order constant-coefficient equations use the characteristic polynomial. The key insight is pattern recognition: identifying which type of equation you have determines which method to apply. Mastering these standard forms builds the foundation for handling more complex equations, because many advanced techniques (Bernoulli substitution, exact equations, variation of parameters) ultimately reduce problems to these standard solvable forms. Every equation on these pages represents a complete, self-contained solving procedure that you should be able to execute from start to finish.",
  commonMistakes: [
    "Not recognizing the equation type — classification determines the method",
    "Forgetting to include the constant of integration, which represents the general solution family",
    "For second-order equations, not checking the discriminant before assuming the root type",
    "Dividing by zero when separating variables — check for equilibrium solutions first",
    "Not verifying the answer by substituting back into the original equation",
    "Confusing homogeneous (right side = 0) with nonhomogeneous (right side nonzero)"
  ],
  proTips: [
    "For y' = f(x)g(y): separate → ∫dy/g(y) = ∫f(x)dx. Check g(y)=0 for equilibrium solutions",
    "For y' + P(x)y = Q(x): integrating factor μ = e^(∫P dx). Multiply through and integrate",
    "For ay'' + by' + cy = 0: characteristic ar² + br + c = 0. Three cases from discriminant",
    "For nonhomogeneous: find yₕ first, then find yₚ, and combine y = yₕ + yₚ",
    "Always verify: substitute your solution into the original DE and check equality",
    "Express solutions in both exponential and trig/hyperbolic forms when appropriate"
  ],
  realWorldApplications: "These standard ODE forms model fundamental physical processes. y' = ky describes exponential growth/decay (populations, radioactivity, compound interest). y' + y = f(t) models RC circuits and drug pharmacokinetics. y'' + ω²y = 0 describes oscillations (springs, pendulums, LC circuits). y'' + 2γy' + ω²y = 0 models damped vibrations (car suspensions, seismometers). y'' + ω²y = F₀cos(Ωt) describes forced oscillations and resonance. Each equation type captures a fundamental physical phenomenon, and learning to solve them gives you the tools to analyze the systems that govern the physical world.",
  additionalExamples: [
    { equation: "y' = -2y + 4", answer: "y = 2 + Ce^(-2x)", note: "Equilibrium at y = 2, exponential approach" },
    { equation: "y'' + 2y' + 5y = 0", answer: "y = e^(-x)(C₁cos(2x) + C₂sin(2x))", note: "Underdamped: complex roots -1 ± 2i" },
    { equation: "y' = xy, y(0) = 1", answer: "y = e^(x²/2)", note: "Separable: ln|y| = x²/2" }
  ],
  extraFaqs: [
    { question: "How do I classify a differential equation quickly?", answer: "Check: (1) Order — highest derivative present. (2) Linear or nonlinear. (3) Constant or variable coefficients. (4) Homogeneous or nonhomogeneous. This classification determines the solution method." },
    { question: "What is the general solution vs particular solution?", answer: "General: contains arbitrary constants (C₁, C₂). Particular: specific values of constants determined by initial/boundary conditions." },
    { question: "Why do second-order equations have two arbitrary constants?", answer: "Because a second-order ODE requires two integrations, each introducing a constant. Two initial conditions (y(x₀) and y'(x₀)) determine both constants uniquely." },
    { question: "What is the physical meaning of eigenvalues in the characteristic equation?", answer: "They determine system behavior: negative real parts → decay (stable), positive → growth (unstable), imaginary parts → oscillation, zero → constant/marginal." },
    { question: "How do I handle equations that don't fit standard forms?", answer: "Try substitution (v = y/x for homogeneous, v = y^(1-n) for Bernoulli), series methods, numerical methods, or Laplace transforms." }
  ]
};

// =====================================================================
// EXACT EQUATIONS & INTEGRATING FACTOR PAGES
// =====================================================================
export const exactEquationsContent: RichContent = {
  detailedTheory: "An exact equation M(x,y)dx + N(x,y)dy = 0 is one where there exists a function F(x,y) such that ∂F/∂x = M and ∂F/∂y = N. The solution is then F(x,y) = C. The exactness test is ∂M/∂y = ∂N/∂x (equality of mixed partials). When the equation is not exact, an integrating factor μ can sometimes make it exact. If (∂M/∂y - ∂N/∂x)/N depends only on x, then μ = e^(∫[(∂M/∂y - ∂N/∂x)/N]dx). If (∂N/∂x - ∂M/∂y)/M depends only on y, then μ = e^(∫[(∂N/∂x - ∂M/∂y)/M]dy). The concept of exactness connects to conservative vector fields in physics: an exact equation corresponds to a conservative force field where the work done around any closed path is zero. This connection to vector calculus provides deep geometric intuition for the method.",
  commonMistakes: [
    "Not checking the exactness condition ∂M/∂y = ∂N/∂x before proceeding",
    "Forgetting the function of y (or x) when integrating M (or N) to find F",
    "Sign errors when computing partial derivatives",
    "Confusing which integrating factor formula to use (depends on x only vs y only)",
    "Not recognizing that many linear first-order equations are exact after multiplying by the integrating factor",
    "Forgetting that the solution is F(x,y) = C (implicit), not solved for y"
  ],
  proTips: [
    "Always test exactness first: compute ∂M/∂y and ∂N/∂x before doing anything else",
    "When integrating ∂F/∂x = M, the 'constant' of integration is a function of y — call it g(y)",
    "Determine g(y) by differentiating F with respect to y and setting it equal to N",
    "If not exact, check both integrating factor formulas before giving up",
    "The method extends naturally to three dimensions: gradient fields in R³",
    "Verify by computing ∂F/∂x and ∂F/∂y to confirm they match M and N"
  ],
  realWorldApplications: "Exact equations correspond to conservative systems in physics, where energy is conserved. The potential function F(x,y) represents total energy, and F = C describes level curves of constant energy. In thermodynamics, exact differentials distinguish state functions (like entropy, internal energy) from path-dependent quantities (like heat and work). In fluid mechanics, exact equations describe irrotational flow where a velocity potential exists. In circuit theory, exact equations model lossless circuits where energy oscillates between inductors and capacitors without dissipation. The integrating factor method extends to non-conservative systems by finding the right 'lens' through which the system appears conservative.",
  additionalExamples: [
    { equation: "(2xy + 3)dx + (x² - 1)dy = 0", answer: "F = x²y + 3x - y = C", note: "Check: ∂M/∂y = 2x = ∂N/∂x ✓ Exact!" },
    { equation: "(y² + 1)dx + (2xy + 1)dy = 0", answer: "F = xy² + x + y = C", note: "∂M/∂y = 2y = ∂N/∂x ✓" },
    { equation: "y dx - x dy = 0", answer: "y/x = C (or x/y = C)", note: "Not exact, but μ = 1/y² or 1/x² makes it exact" }
  ],
  extraFaqs: [
    { question: "What makes an equation exact?", answer: "∂M/∂y = ∂N/∂x. This means M dx + N dy is the total differential of some function F(x,y), so F(x,y) = C is the solution." },
    { question: "What if the equation is not exact?", answer: "Try to find an integrating factor μ(x) or μ(y) that makes it exact. Multiply the equation by μ and re-check the exactness condition." },
    { question: "How does this relate to conservative forces?", answer: "A force field F = (M, N) is conservative iff M dx + N dy = 0 is exact. The potential function satisfies -∇V = F." },
    { question: "Is the solution always implicit?", answer: "Yes, F(x,y) = C is implicit. You may or may not be able to solve for y explicitly, depending on the form of F." },
    { question: "Can you always find an integrating factor?", answer: "Not always. Integrating factors are guaranteed to exist but may not have a simple closed form. The standard formulas only work when the factor depends on x alone or y alone." }
  ]
};

// =====================================================================
// QUADRATIC/ALGEBRA PAGES
// =====================================================================
export const algebraContent: RichContent = {
  detailedTheory: "Algebraic equation solving forms the foundation for all higher mathematics, including differential equations. The quadratic formula x = (-b ± √(b²-4ac))/(2a) solves any quadratic ax² + bx + c = 0 and directly underpins the characteristic equation method for second-order ODEs. Factoring techniques (grouping, difference of squares, sum/difference of cubes) provide faster solutions when applicable. Polynomial long division and synthetic division reduce higher-degree polynomials to manageable factors. The Rational Root Theorem identifies potential rational roots. The Factor Theorem connects roots to factors: r is a root iff (x-r) is a factor. Vieta's formulas relate coefficients to sums and products of roots. Understanding these algebraic tools is essential because the characteristic equation of a linear constant-coefficient ODE is precisely a polynomial equation whose roots determine the solution form.",
  commonMistakes: [
    "Sign errors in the quadratic formula — the ± applies to the entire √(b²-4ac) expression",
    "Forgetting to set the equation equal to zero before applying solution methods",
    "Not checking the discriminant to determine the number and type of roots",
    "Incorrect factoring when the leading coefficient a is not 1",
    "Losing solutions by dividing both sides by a variable expression (might be zero)",
    "Confusing factors with roots: (x-r) = 0 means r is the root, not -r"
  ],
  proTips: [
    "Always check the discriminant D = b²-4ac first: D > 0 (two real), D = 0 (one repeated), D < 0 (two complex)",
    "For characteristic equations, the roots directly determine the DE solution form",
    "Completing the square is useful for both solving and understanding vertex form",
    "For higher-degree polynomials, try rational roots ±(factors of constant)/(factors of leading coeff) first",
    "Factor before solving when possible — it is faster and shows structure more clearly",
    "Complex roots always come in conjugate pairs for polynomials with real coefficients"
  ],
  realWorldApplications: "Algebraic equations arise in every engineering optimization: maximizing profit, minimizing cost, finding equilibrium points. In differential equations, the characteristic polynomial ar² + br + c = 0 determines whether a system oscillates, decays, or grows. The discriminant D = b² - 4ac classifies spring-mass systems as underdamped (D < 0, oscillatory), critically damped (D = 0, fastest non-oscillatory return), or overdamped (D > 0, slow exponential return). In circuit design, polynomial equations determine resonant frequencies and filter characteristics. In control theory, the roots of the characteristic polynomial (poles) determine system stability.",
  additionalExamples: [
    { equation: "x² - 5x + 6 = 0", answer: "x = 2, x = 3", note: "Factors as (x-2)(x-3) = 0" },
    { equation: "2x² + 3x - 5 = 0", answer: "x = 1, x = -5/2", note: "Quadratic formula or factor as (2x+5)(x-1)" },
    { equation: "x³ - 6x² + 11x - 6 = 0", answer: "x = 1, 2, 3", note: "Rational root theorem finds x=1, then factor out (x-1)" }
  ],
  extraFaqs: [
    { question: "How does the quadratic formula relate to differential equations?", answer: "The characteristic equation of ay'' + by' + cy = 0 is exactly ar² + br + c = 0. The quadratic formula finds the roots that determine the solution form." },
    { question: "What are complex roots and when do they appear?", answer: "When D = b²-4ac < 0, roots are complex: r = (-b ± i√|D|)/(2a). In DEs, this means oscillatory solutions involving sin and cos." },
    { question: "Can cubic and quartic equations be solved by formula?", answer: "Yes, but the formulas are extremely complex. In practice, numerical methods or the rational root theorem are preferred for degree 3+." },
    { question: "What is the Factor Theorem?", answer: "r is a root of polynomial p(x) if and only if (x-r) is a factor. This lets you factor polynomials by finding roots." },
    { question: "Why is completing the square useful?", answer: "It converts ax²+bx+c to a(x-h)²+k form, revealing the vertex. In DEs, it helps identify complex roots: s²+4s+8 = (s+2)²+4 shows roots at -2±2i." }
  ]
};

// Export all additional content
export const additionalContentMap: Record<string, RichContent> = {
  // Laplace-related pages
  "laplace-transform-calculator": laplaceContent,
  "laplace-transform-solver": laplaceContent,
  "inverse-laplace-calculator": laplaceContent,
  "laplace-transform-tutorial": laplaceContent,
  
  // Numerical methods pages
  "euler-method-calculator": numericalMethodsContent,
  "improved-euler-method-calculator": numericalMethodsContent,
  "runge-kutta-calculator": numericalMethodsContent,
  "runge-kutta-method": numericalMethodsContent,
  "numerical-methods-overview": numericalMethodsContent,
  
  // Systems pages
  "systems-of-differential-equations": systemsContent,
  "coupled-ode-solver": systemsContent,
  "matrix-exponential-calculator": systemsContent,
  "phase-portrait-calculator": systemsContent,
  "eigenvalue-eigenvector-calculator": systemsContent,
  
  // Series solution pages
  "power-series-calculator": seriesContent,
  "power-series-solver": seriesContent,
  "frobenius-method-solver": seriesContent,
  "taylor-series-calculator": seriesContent,
  "series-solutions-tutorial": seriesContent,
  "bessel-equation-solver": seriesContent,
  "legendre-equation-solver": seriesContent,
  "hermite-equation-solver": seriesContent,
  "airy-equation-solver": seriesContent,
  
  // Derivative solve pages
  "derivative-of-ln-x": derivativeSolveContent,
  "derivative-of-arctan-x": derivativeSolveContent,
  "derivative-of-arcsin-x": derivativeSolveContent,
  "derivative-of-e-to-the-3x": derivativeSolveContent,
  "derivative-of-x-cubed": derivativeSolveContent,
  "derivative-of-1-over-x": derivativeSolveContent,
  "derivative-of-sec-x": derivativeSolveContent,
  "derivative-of-cot-x": derivativeSolveContent,
  "derivative-of-csc-x": derivativeSolveContent,
  "derivative-of-x-to-the-n": derivativeSolveContent,
  "derivative-of-tan-x": derivativeSolveContent,
  "derivative-of-sin-2x": derivativeSolveContent,
  "derivative-of-cos-2x": derivativeSolveContent,
  "derivative-of-e-to-the-x-squared": derivativeSolveContent,
  "derivative-of-sqrt-x": derivativeSolveContent,
  "derivative-of-x-squared": derivativeSolveContent,
  "derivative-of-e-to-the-2x": derivativeSolveContent,
  
  // Integral solve pages
  "integral-of-e-x": integralSolveContent,
  "integral-of-sin-x": integralSolveContent,
  "integral-of-cos-x": integralSolveContent,
  "integral-of-tan-x": integralSolveContent,
  "integral-of-1-over-x": integralSolveContent,
  "integral-of-x-squared": integralSolveContent,
  "integral-of-e-2x": integralSolveContent,
  "integral-of-sin-squared-x": integralSolveContent,
  "integral-of-cos-squared-x": integralSolveContent,
  "integral-of-sec-x": integralSolveContent,
  "integral-of-ln-x": integralSolveContent,
  "integral-of-sec-squared-x": integralSolveContent,
  "integral-of-1-over-x-squared": integralSolveContent,
  
  // ODE quick-solve pages
  "solve-y-prime-plus-y-equals-0": odeSolveContent,
  "solve-y-double-prime-plus-y-equals-0": odeSolveContent,
  "solve-y-prime-equals-ky": odeSolveContent,
  "solve-y-double-prime-minus-y-equals-0": odeSolveContent,
  "solve-y-prime-plus-2y-equals-6": odeSolveContent,
  "solve-y-double-prime-plus-4y-equals-0": odeSolveContent,
  
  // Exact equations and integrating factor pages
  "exact-equation-calculator": exactEquationsContent,
  "exact-equation-solver": exactEquationsContent,
  "integrating-factor-calculator": exactEquationsContent,
  "integrating-factor-method-tutorial": exactEquationsContent,
  
  // Algebra pages
  "quadratic-formula-calculator": algebraContent,
  "quadratic-equation-solver": algebraContent,
  "polynomial-equation-solver": algebraContent,
  "discriminant-calculator": algebraContent,
  "factoring-calculator": algebraContent,
  "completing-the-square-calculator": algebraContent,
  "linear-equation-solver-step-by-step": algebraContent,
  "algebra-solver-online": algebraContent,
  
  // Chebyshev
  "chebyshev-equation-solver": seriesContent,
  
  // ===== BATCH 2: Cluster 12-20 pages =====
  // Algebra calculators (Cluster 12)
  "linear-equation-calculator": algebraContent,
  "quadratic-factor-calculator": algebraContent,
  "factoring-polynomials-calculator": algebraContent,
  "simplify-algebraic-expressions": algebraContent,
  "expand-algebraic-expressions": algebraContent,
  
  // Calculus tools (Cluster 13)
  "derivative-calculator": derivativeSolveContent,
  "limit-calculator": derivativeSolveContent,
  "continuity-calculator": derivativeSolveContent,
  
  // Graphing tools (Cluster 14)
  "graphing-calculator": calculatorDefaults,
  "function-graph-calculator": calculatorDefaults,
  "parametric-graph-calculator": calculatorDefaults,
  "polar-graph-calculator": calculatorDefaults,
  "3d-graph-calculator": calculatorDefaults,
  
  // Polynomial solvers (Cluster 15)
  "polynomial-roots-calculator": algebraContent,
  "synthetic-division-calculator": algebraContent,
  "long-division-polynomials": algebraContent,
  "polynomial-graph-calculator": algebraContent,
  
  // Linear algebra (Cluster 16)
  "matrix-calculator": systemsContent,
  "determinant-calculator": systemsContent,
  "inverse-matrix-calculator": systemsContent,
  "eigenvalue-calculator": systemsContent,
  "vector-calculator": systemsContent,
  
  // Log/Exp (Cluster 17)
  "logarithm-equation-solver": algebraContent,
  "expand-logarithms-calculator": algebraContent,
  "logarithm-properties-guide": algebraContent,
  "exponent-rules-calculator": algebraContent,
  "scientific-notation-calculator": calculatorDefaults,
  
  // Integral/Derivative calculators (Cluster 18)
  "indefinite-integral-calculator": integralSolveContent,
  "triple-integral-calculator": integralSolveContent,
  
  // AI solvers (Cluster 19)
  "ai-math-calculator": calculatorDefaults,
  "ai-algebra-solver": algebraContent,
  "ai-calculus-solver": integralSolveContent,
  
  // Learning tutorials (Cluster 20)
  "calculus-tutorial": tutorialDefaults,
  "algebra-tutorial": tutorialDefaults,
  "trigonometry-tutorial": tutorialDefaults,
  "linear-algebra-tutorial": tutorialDefaults,
  "differential-equations-tutorial": tutorialDefaults,
  
  // ===== BATCH 2: Cluster 1-8 pages =====
  // DE calculator variants (Cluster 1)
  "first-order-differential-equation-calculator": solverDefaults,
  "second-order-differential-equation-calculator": solverDefaults,
  "linear-differential-equation-calculator": solverDefaults,
  "exact-differential-equation-calculator": exactEquationsContent,
  "system-of-differential-equations-calculator": systemsContent,
  "laplace-transform-differential-equation-solver": laplaceContent,
  "initial-value-problem-calculator": solverDefaults,
  
  // Method pages (Cluster 2)
  "separation-of-variables-method": solverDefaults,
  "integrating-factor-method": exactEquationsContent,
  "reduction-of-order-method": solverDefaults,
  "variation-of-parameters-method": solverDefaults,
  "laplace-transform-method": laplaceContent,
  "power-series-solution-method": seriesContent,
  "euler-method-differential-equation": numericalMethodsContent,
  "numerical-solution-of-differential-equations": numericalMethodsContent,
  "orthogonal-trajectories-method": solverDefaults,
  
  // Theory pages (Cluster 3)
  "order-of-differential-equations": tutorialDefaults,
  "degree-of-differential-equations": tutorialDefaults,
  "linear-vs-nonlinear-differential-equations": tutorialDefaults,
  "initial-value-problem-explained": tutorialDefaults,
  "boundary-value-problem-explained": tutorialDefaults,
  "applications-of-differential-equations": tutorialDefaults,
  
  // Equation solvers (Cluster 5)
  "cubic-equation-solver": algebraContent,
  "quartic-equation-solver": algebraContent,
  "rational-equation-solver": algebraContent,
  "exponential-equation-solver": algebraContent,
  "system-of-equations-solver": systemsContent,
  "matrix-equation-solver": systemsContent,
  "augmented-matrix-calculator": systemsContent,
  
  // Batch 2 missing pages
  "separable-equation-calculator": solverDefaults,
  "logarithm-calculator": algebraContent,
  "fourier-series-calculator": seriesContent,
  "exponent-calculator": algebraContent,
  "multi-step-equations-solver": algebraContent,
  "polynomial-equation-solver-batch2": algebraContent,
  // coupled-ode-solver already mapped above
  "cauchy-euler-solver": solverDefaults,
  "linear-ode-calculator": solverDefaults,
  "phase-plane-analysis": systemsContent,
  "nonlinear-differential-equations": solverDefaults,
  "eigenvalue-method-differential-equations": systemsContent,
  "order-and-degree-of-de": tutorialDefaults,
};
