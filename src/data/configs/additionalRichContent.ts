/**
 * additionalRichContent.ts
 * 
 * Extended rich content for specific high-priority pages.
 * Imported and merged with the main richContentExpansion.
 */

import { RichContent } from "./richContentExpansion";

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
};
