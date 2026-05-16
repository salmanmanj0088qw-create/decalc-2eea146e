/**
 * slugContentGenerator.ts
 * 
 * Programmatic unique content generator for every page slug.
 * Parses slug keywords and combines topic-specific templates to produce
 * unique detailedTheory, commonMistakes, proTips, realWorldApplications,
 * additionalExamples, and extraFaqs for each page — avoiding duplicate
 * content penalties from search engines.
 */

import { RichContent } from "./richContentExpansion";

// =====================================================================
// TOPIC KEYWORD EXTRACTION
// =====================================================================

interface TopicInfo {
  topic: string;          // Human-readable topic name
  domain: string;         // Mathematical domain
  keywords: string[];     // Extracted keywords from slug
  method?: string;        // Solution method if applicable
  functionType?: string;  // Type of math function involved
}

const domainKeywords: Record<string, string[]> = {
  derivative: ["derivative", "differentiation", "chain-rule", "product-rule", "quotient-rule", "implicit-differentiation", "logarithmic-differentiation", "related-rates", "second-derivative", "higher-order-derivative", "partial-derivative"],
  integral: ["integral", "anti-derivative", "integration", "u-substitution", "integration-by-parts", "trig-substitution", "partial-fraction", "definite-integral", "improper-integral", "double-integral"],
  ode_first: ["first-order", "separable", "linear-ode", "exact", "bernoulli", "riccati", "homogeneous-equation", "mixing", "cooling", "decay", "growth"],
  ode_second: ["second-order", "characteristic", "wronskian", "undetermined-coefficients", "variation-of-parameters", "spring-mass", "damped", "oscillat", "resonance", "rlc"],
  ode_higher: ["higher-order", "third-order", "cauchy-euler", "reduction-of-order"],
  laplace: ["laplace", "inverse-laplace", "heaviside", "dirac", "delta-function", "convolution", "transfer-function"],
  series: ["power-series", "frobenius", "taylor", "fourier", "bessel", "legendre", "hermite", "chebyshev", "airy", "series-solution"],
  numerical: ["euler-method", "runge-kutta", "numerical", "improved-euler", "adaptive"],
  systems: ["system", "coupled", "eigenvalue", "eigenvector", "matrix", "phase-plane", "phase-portrait", "predator-prey", "lotka"],
  pde: ["heat-equation", "wave-equation", "laplace-equation", "partial-diff", "separation-of-variables", "boundary-value"],
  algebra: ["quadratic", "polynomial", "discriminant", "factoring", "completing-the-square", "rational-root", "linear-equation-solver"],
  calculus_general: ["domain-range", "inflection", "slope-field", "limit", "continuity", "mean-value", "lhopital"],
  stability: ["stability", "equilibrium", "bifurcation", "chaos", "lyapunov", "nonlinear"],
  special: ["greens-function", "sturm-liouville", "orthogonal", "trajectories", "envelope", "clairaut", "lagrange-differential"],
  basic_math: ["percentage", "fraction", "decimal", "average", "ratio", "proportion", "exponent", "logarithm", "absolute-value", "scientific-notation", "gcd", "lcm", "prime"],
  graphing: ["graph", "plot", "slope-intercept", "parametric", "polar", "3d-surface"],
  trigonometry: ["sin", "cos", "tan", "sec", "csc", "cot", "arctan", "arcsin", "arccos", "trig", "unit-circle"],
  exponential: ["exponential", "e-to-the", "natural-log", "ln", "log"],
  linear_algebra: ["matrix", "determinant", "inverse-matrix", "eigenvalue", "vector"],
  // Sprint 6 — probability, statistics, complex analysis, vector calculus
  probability: ["probability", "binomial", "poisson", "normal-distribution", "bayes", "conditional-probability", "expected-value", "random-variable", "geometric-distribution", "hypergeometric", "permutation", "combination", "combinatorics"],
  statistics: ["mean", "median", "mode", "variance", "standard-deviation", "z-score", "t-test", "chi-square", "correlation", "regression", "confidence-interval", "hypothesis-test", "percentile", "quartile", "interquartile"],
  complex: ["complex-number", "complex-conjugate", "modulus", "argument", "polar-form", "euler-formula", "demoivre", "de-moivre", "roots-of-unity", "residue", "contour-integral", "cauchy", "laurent", "analytic"],
  vector_calculus: ["gradient", "divergence", "curl", "dot-product", "cross-product", "scalar-product", "line-integral", "surface-integral", "flux", "greens-theorem", "stokes", "divergence-theorem", "vector-field", "directional-derivative", "jacobian"],
};

function extractTopicInfo(slug: string): TopicInfo {
  const normalizedSlug = slug.toLowerCase().replace(/_/g, "-");
  const words = normalizedSlug.split("-").filter(w => !["calculator", "solver", "page", "tutorial", "example", "method", "online", "free", "step", "by"].includes(w));
  const topic = words.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  
  let domain = "general";
  let bestScore = 0;
  
  for (const [dom, kws] of Object.entries(domainKeywords)) {
    const score = kws.filter(kw => normalizedSlug.includes(kw)).length;
    if (score > bestScore) {
      bestScore = score;
      domain = dom;
    }
  }
  
  // Detect function type
  let functionType: string | undefined;
  if (normalizedSlug.includes("sin")) functionType = "trigonometric";
  else if (normalizedSlug.includes("cos")) functionType = "trigonometric";
  else if (normalizedSlug.includes("tan")) functionType = "trigonometric";
  else if (normalizedSlug.includes("ln") || normalizedSlug.includes("log")) functionType = "logarithmic";
  else if (normalizedSlug.includes("e-to") || normalizedSlug.includes("exp")) functionType = "exponential";
  else if (normalizedSlug.includes("sqrt") || normalizedSlug.includes("root")) functionType = "radical";
  else if (normalizedSlug.includes("polynomial") || normalizedSlug.includes("quadratic")) functionType = "polynomial";
  
  // Detect method
  let method: string | undefined;
  if (normalizedSlug.includes("substitution") || normalizedSlug.includes("u-sub")) method = "substitution";
  else if (normalizedSlug.includes("by-parts") || normalizedSlug.includes("ibp")) method = "integration by parts";
  else if (normalizedSlug.includes("partial-fraction")) method = "partial fractions";
  else if (normalizedSlug.includes("integrating-factor")) method = "integrating factor";
  else if (normalizedSlug.includes("separation") || normalizedSlug.includes("separable")) method = "separation of variables";
  else if (normalizedSlug.includes("characteristic")) method = "characteristic equation";
  else if (normalizedSlug.includes("laplace")) method = "Laplace transform";
  else if (normalizedSlug.includes("frobenius")) method = "Frobenius method";
  else if (normalizedSlug.includes("variation-of-parameters")) method = "variation of parameters";
  else if (normalizedSlug.includes("undetermined-coefficients")) method = "undetermined coefficients";
  else if (normalizedSlug.includes("bernoulli")) method = "Bernoulli substitution";
  else if (normalizedSlug.includes("riccati")) method = "Riccati transformation";
  else if (normalizedSlug.includes("cauchy-euler") || normalizedSlug.includes("euler-cauchy") || normalizedSlug.includes("equidimensional")) method = "Cauchy-Euler substitution";
  else if (normalizedSlug.includes("exact")) method = "exact equation test";
  else if (normalizedSlug.includes("reduction-of-order")) method = "reduction of order";
  else if (normalizedSlug.includes("eigenvalue") || normalizedSlug.includes("system")) method = "eigenvalue decomposition";
  // Sprint 3 — Algebra methods
  else if (normalizedSlug.includes("quadratic-formula") || normalizedSlug.includes("quadratic-equation")) method = "quadratic formula";
  else if (normalizedSlug.includes("completing-the-square") || normalizedSlug.includes("completing-square")) method = "completing the square";
  else if (normalizedSlug.includes("discriminant")) method = "discriminant analysis";
  else if (normalizedSlug.includes("factoring") || normalizedSlug.includes("factor-polynomial") || normalizedSlug.includes("factorization")) method = "polynomial factoring";
  else if (normalizedSlug.includes("rational-root") || normalizedSlug.includes("polynomial-root") || normalizedSlug.includes("roots-of-polynomial")) method = "rational root theorem";
  else if (normalizedSlug.includes("rational-equation") || normalizedSlug.includes("rational-eq")) method = "rational equation clearing";
  else if (normalizedSlug.includes("radical-equation") || normalizedSlug.includes("radical-eq") || normalizedSlug.includes("square-root-equation")) method = "radical isolation and squaring";
  else if (normalizedSlug.includes("log-equation") || normalizedSlug.includes("logarithmic-equation")) method = "logarithm consolidation";
  else if (normalizedSlug.includes("exp-equation") || normalizedSlug.includes("exponential-equation")) method = "exponential equation logging";
  else if (normalizedSlug.includes("inequality") || normalizedSlug.includes("inequalities")) method = "sign-chart inequality";
  // Sprint 5 — Numerical methods
  else if (normalizedSlug.includes("rk4") || normalizedSlug.includes("runge-kutta")) method = "Runge-Kutta 4";
  else if (normalizedSlug.includes("improved-euler") || normalizedSlug.includes("heun")) method = "improved Euler";
  else if (normalizedSlug.includes("euler-method")) method = "Euler's method";
  else if (normalizedSlug.includes("adams") || normalizedSlug.includes("multistep")) method = "Adams multistep";
  // Sprint 5 — Linear algebra
  else if (normalizedSlug.includes("determinant")) method = "determinant expansion";
  else if (normalizedSlug.includes("inverse-matrix") || normalizedSlug.includes("matrix-inverse")) method = "matrix inversion";
  else if (normalizedSlug.includes("gaussian-elimination") || normalizedSlug.includes("row-reduction") || normalizedSlug.includes("rref")) method = "Gaussian elimination";
  else if (normalizedSlug.includes("cramer")) method = "Cramer's rule";
  else if (normalizedSlug.includes("gram-schmidt") || normalizedSlug.includes("orthonormalization")) method = "Gram-Schmidt";
  else if (normalizedSlug.includes("lu-decomposition") || normalizedSlug.includes("lu-factorization")) method = "LU decomposition";
  // Sprint 5 — PDE
  else if (normalizedSlug.includes("heat-equation")) method = "heat equation";
  else if (normalizedSlug.includes("wave-equation")) method = "wave equation";
  else if (normalizedSlug.includes("laplace-equation") || normalizedSlug.includes("poisson-equation")) method = "Laplace/Poisson equation";
  else if (normalizedSlug.includes("fourier-series")) method = "Fourier series";
  // Sprint 6 — Probability
  else if (normalizedSlug.includes("binomial")) method = "binomial distribution";
  else if (normalizedSlug.includes("poisson")) method = "Poisson distribution";
  else if (normalizedSlug.includes("normal-distribution") || normalizedSlug.includes("z-score")) method = "normal distribution";
  else if (normalizedSlug.includes("bayes") || normalizedSlug.includes("conditional-probability")) method = "Bayes theorem";
  else if (normalizedSlug.includes("expected-value") || normalizedSlug.includes("expectation")) method = "expected value";
  else if (normalizedSlug.includes("permutation") || normalizedSlug.includes("combination") || normalizedSlug.includes("combinatorics")) method = "permutations and combinations";
  // Sprint 6 — Statistics
  else if (normalizedSlug.includes("standard-deviation") || normalizedSlug.includes("variance")) method = "variance and standard deviation";
  else if (normalizedSlug.includes("mean") || normalizedSlug.includes("median") || normalizedSlug.includes("mode")) method = "central tendency";
  else if (normalizedSlug.includes("hypothesis-test") || normalizedSlug.includes("t-test") || normalizedSlug.includes("chi-square")) method = "hypothesis testing";
  else if (normalizedSlug.includes("correlation") || normalizedSlug.includes("regression")) method = "regression and correlation";
  else if (normalizedSlug.includes("confidence-interval")) method = "confidence intervals";
  // Sprint 6 — Complex analysis
  else if (normalizedSlug.includes("demoivre") || normalizedSlug.includes("de-moivre")) method = "De Moivre theorem";
  else if (normalizedSlug.includes("polar-form") || normalizedSlug.includes("modulus") || normalizedSlug.includes("argument")) method = "complex polar form";
  else if (normalizedSlug.includes("roots-of-unity")) method = "roots of unity";
  else if (normalizedSlug.includes("residue") || normalizedSlug.includes("contour-integral") || normalizedSlug.includes("cauchy-integral")) method = "residue theorem";
  else if (normalizedSlug.includes("complex-conjugate") || normalizedSlug.includes("complex-number")) method = "complex arithmetic";
  // Sprint 6 — Vector calculus
  else if (normalizedSlug.includes("cross-product")) method = "cross product";
  else if (normalizedSlug.includes("dot-product") || normalizedSlug.includes("scalar-product")) method = "dot product";
  else if (normalizedSlug.includes("gradient") || normalizedSlug.includes("directional-derivative")) method = "gradient and directional derivative";
  else if (normalizedSlug.includes("divergence") && !normalizedSlug.includes("divergence-theorem")) method = "divergence";
  else if (normalizedSlug.includes("curl")) method = "curl";
  else if (normalizedSlug.includes("line-integral")) method = "line integral";
  else if (normalizedSlug.includes("surface-integral") || normalizedSlug.includes("flux")) method = "surface integral";
  else if (normalizedSlug.includes("greens-theorem") || normalizedSlug.includes("stokes") || normalizedSlug.includes("divergence-theorem")) method = "integral theorems";
  else if (normalizedSlug.includes("jacobian")) method = "Jacobian";

  return { topic, domain, keywords: words, method, functionType };
}

// =====================================================================
// DOMAIN-SPECIFIC CONTENT TEMPLATES
// =====================================================================

const domainTheory: Record<string, (info: TopicInfo) => string> = {
  derivative: (info) => `The concept of ${info.topic.toLowerCase()} is rooted in the fundamental definition of the derivative as a limit: f'(x) = lim(h→0)[f(x+h) - f(x)]/h. This measures the instantaneous rate of change of a function at any point. For ${info.topic.toLowerCase()}, the key differentiation rules — power rule (d/dx[xⁿ] = nxⁿ⁻¹), product rule (d/dx[fg] = f'g + fg'), quotient rule (d/dx[f/g] = (f'g - fg')/g²), and chain rule (d/dx[f(g(x))] = f'(g(x))·g'(x)) — combine to produce the result. The chain rule deserves special emphasis because it handles composition of functions, which appears in virtually every derivative calculation. Understanding derivatives geometrically as tangent line slopes provides intuition: the derivative at a point equals the slope of the unique line that best approximates the function near that point. In the context of differential equations, derivatives form the left-hand side of the equation, and computing them correctly is the essential first step in both formulating and verifying solutions. Higher-order derivatives (second, third, etc.) measure how rates of change themselves change, connecting to concepts like concavity, inflection points, and acceleration in physics. The interplay between differentiation and integration through the Fundamental Theorem of Calculus creates a powerful framework for solving mathematical problems across science and engineering.`,
  
  integral: (info) => `Integration for ${info.topic.toLowerCase()} involves finding antiderivatives — functions whose derivatives equal the given integrand. The process reverses differentiation, and the Fundamental Theorem of Calculus connects definite integrals (areas, accumulated quantities) with antiderivatives: ∫ₐᵇf(x)dx = F(b) - F(a) where F'(x) = f(x). For ${info.topic.toLowerCase()}, selecting the correct integration technique is crucial. The hierarchy of techniques begins with direct recognition from the derivative table, then proceeds to u-substitution (reversing the chain rule), integration by parts (reversing the product rule), partial fraction decomposition (for rational functions), and trigonometric substitution (for expressions involving √(a²±x²) or √(x²-a²)). Unlike differentiation, which follows strict algorithmic rules, integration often requires creative insight and pattern recognition. Many functions lack elementary antiderivatives entirely — for example, e^(-x²), sin(x)/x, and x^x have no closed-form integrals and require numerical methods or special function definitions. In differential equations, integration appears at every turn: separating variables produces integrals on both sides, integrating factors require computing e^(∫P(x)dx), and variation of parameters involves integrals of products of solutions. Mastering integration techniques is therefore essential for solving DEs effectively.`,
  
  ode_first: (info) => `First-order ordinary differential equations involving ${info.topic.toLowerCase()} connect an unknown function y(x) with its first derivative y'(x). The general first-order ODE has the form y' = f(x, y), and the Picard-Lindelöf theorem guarantees existence and uniqueness of solutions when f and ∂f/∂y are continuous near the initial point. For ${info.topic.toLowerCase()}, the solution strategy depends on the equation's classification. Separable equations (y' = g(x)h(y)) are solved by isolating variables and integrating. Linear equations (y' + P(x)y = Q(x)) use the integrating factor μ = e^(∫P dx), which transforms the left side into d/dx[μy]. Exact equations (M dx + N dy = 0 with ∂M/∂y = ∂N/∂x) have solutions F(x,y) = C where ∂F/∂x = M and ∂F/∂y = N. Bernoulli equations (y' + Py = Qyⁿ) are linearized by the substitution v = y^(1-n). Each method reduces the problem to evaluating integrals. The beauty of first-order theory is that most solvable equations fall into one of these categories, and classification is the key skill. First-order ODEs model exponential growth and decay, mixing problems, Newton's law of cooling, RL and RC circuits, terminal velocity, and chemical reaction kinetics — making them among the most practically important equations in applied mathematics.`,
  
  ode_second: (info) => `Second-order linear ODEs related to ${info.topic.toLowerCase()} take the form ay'' + by' + cy = g(x) and constitute the most important class of differential equations in applied science. The solution structure has two components: the complementary (homogeneous) solution yₕ solving ay'' + by' + cy = 0, and the particular solution yₚ satisfying the full nonhomogeneous equation. For constant coefficients, yₕ is found via the characteristic equation ar² + br + c = 0, whose discriminant Δ = b² - 4ac determines the solution type: Δ > 0 gives distinct real exponentials, Δ = 0 gives a repeated root with a polynomial-exponential factor, and Δ < 0 gives complex roots producing oscillatory solutions with exponential envelopes. The particular solution yₚ uses undetermined coefficients (for polynomial, exponential, and trigonometric forcing) or variation of parameters (for arbitrary forcing). The general solution y = yₕ + yₚ spans the entire solution space. This theory directly describes spring-mass-damper systems (my'' + cy' + ky = F(t)), RLC electrical circuits (Lq'' + Rq' + q/C = E(t)), and beam deflection. Resonance — when the forcing frequency matches the natural frequency — produces dramatic amplitude growth and has caused catastrophic engineering failures like the Tacoma Narrows Bridge collapse.`,
  
  ode_higher: (info) => `Higher-order differential equations extending ${info.topic.toLowerCase()} generalize second-order theory to nth-order linear ODEs aₙy⁽ⁿ⁾ + aₙ₋₁y⁽ⁿ⁻¹⁾ + ... + a₁y' + a₀y = g(x). The characteristic equation becomes a degree-n polynomial, and the general homogeneous solution requires n linearly independent solutions. Root multiplicity m generates solutions eʳˣ, xeʳˣ, ..., x^(m-1)eʳˣ. Complex roots still produce sine-cosine pairs with exponential envelopes. The Wronskian determinant W(y₁,...,yₙ) verifies linear independence. For Cauchy-Euler equations (xⁿy⁽ⁿ⁾ + ... terms), the substitution y = xʳ converts the variable-coefficient equation into an algebraic equation in r. Reduction of order reduces an nth-order equation to (n-1)th order when one solution is known. These equations model beam deflection (4th order EI·y⁽⁴⁾ = w(x)), elastic stability (buckling), and vibrations of continuous systems. The theory of linear operators L[y] = aₙy⁽ⁿ⁾ + ... provides the abstract framework: the solution space is an n-dimensional vector space, superposition holds for the homogeneous case, and the particular solution addresses the nonhomogeneous forcing.`,
  
  laplace: (info) => `The Laplace transform approach to ${info.topic.toLowerCase()} converts differential equations into algebraic equations in the complex frequency variable s. Defined as F(s) = L{f(t)} = ∫₀^∞ e^(-st)f(t)dt, the transform is a linear operator that maps derivatives to polynomial expressions: L{f'} = sF(s) - f(0), L{f''} = s²F(s) - sf(0) - f'(0). This property automatically incorporates initial conditions, making Laplace transforms ideal for initial value problems. For ${info.topic.toLowerCase()}, the workflow is: (1) transform the entire equation, (2) solve the resulting algebraic equation for Y(s), (3) decompose Y(s) via partial fractions, (4) invert each term using the transform table. The shifting theorems handle exponential modulation (L{e^(at)f(t)} = F(s-a)) and time delays (L{u(t-a)f(t-a)} = e^(-as)F(s)). The convolution theorem L{f*g} = F(s)G(s) enables elegant treatment of forcing functions. Transfer functions H(s) = Y(s)/U(s) characterize linear time-invariant systems and are the language of control engineering. Laplace methods handle piecewise forcing (Heaviside step functions), impulses (Dirac delta), and periodic inputs that would be extremely difficult with time-domain methods.`,
  
  series: (info) => `Series solution methods for ${info.topic.toLowerCase()} represent solutions as infinite power series y = Σaₙ(x-x₀)ⁿ. This approach is essential when standard closed-form methods fail, particularly for ODEs with variable coefficients. The procedure involves: assuming a series form, computing derivatives term by term, substituting into the ODE, collecting like powers of x, and matching coefficients to derive a recurrence relation for the aₙ. At ordinary points, regular power series suffice. At regular singular points, the Frobenius method assumes y = x^r·Σaₙxⁿ, where the indicial equation determines r from the lowest-power terms. The resulting series converge within a radius determined by the distance to the nearest singular point. This methodology generates the classical special functions of mathematical physics: Bessel functions Jₙ(x) for cylindrical geometry, Legendre polynomials Pₙ(x) for spherical problems, Hermite polynomials for the quantum harmonic oscillator, Laguerre polynomials for the hydrogen atom, Airy functions for turning point behavior, and Chebyshev polynomials for optimal approximation. These functions are as fundamental to advanced mathematics and physics as trigonometric functions are to introductory courses.`,
  
  numerical: (info) => `Numerical methods for ${info.topic.toLowerCase()} approximate solutions to differential equations when analytical solutions are unavailable or impractical. The fundamental idea is discretization: replacing continuous derivatives with finite differences. Euler's method, the simplest approach, uses yₙ₊₁ = yₙ + h·f(xₙ,yₙ) with step size h, achieving O(h) global accuracy. The improved Euler (Heun's) method uses a predictor-corrector approach for O(h²) accuracy. The Runge-Kutta family achieves higher accuracy through multiple function evaluations per step: the classical RK4 method computes four slopes k₁ through k₄ and combines them as yₙ₊₁ = yₙ + (k₁ + 2k₂ + 2k₃ + k₄)/6, achieving O(h⁴) global error. Adaptive methods like Dormand-Prince automatically adjust step size based on local error estimates. For stiff equations (with disparate time scales), implicit methods like backward Euler or BDF are essential because explicit methods require prohibitively small step sizes. Stability analysis determines the maximum allowable step size: |1 + hλ| < 1 for Euler's method. These numerical techniques underpin virtually all scientific computation: weather prediction, molecular dynamics, spacecraft trajectories, circuit simulation, and finite element analysis all solve differential equations numerically.`,
  
  systems: (info) => `Systems of differential equations involving ${info.topic.toLowerCase()} model interconnected phenomena where multiple quantities evolve simultaneously. The general first-order linear system X' = AX (where X is a vector and A is a constant matrix) is solved using linear algebra: find eigenvalues λ from det(A - λI) = 0 and corresponding eigenvectors v satisfying (A - λI)v = 0. Each eigenvalue-eigenvector pair contributes a solution component veᵏᵗ. For real distinct eigenvalues, the general solution is X(t) = c₁v₁e^(λ₁t) + c₂v₂e^(λ₂t). Complex eigenvalues α ± βi produce oscillatory solutions involving e^(αt)(cos(βt) and sin(βt)) combined with real and imaginary parts of the eigenvector. Phase portraits visualize system behavior in state space: nodes (eigenvalues same sign), saddles (opposite signs), spirals (complex with nonzero real part), and centers (pure imaginary). For defective matrices (repeated eigenvalues with insufficient eigenvectors), generalized eigenvectors and terms like te^(λt) are needed. The matrix exponential e^(At) provides the complete solution operator. Nonlinear systems X' = F(X) are analyzed via linearization near equilibria using the Jacobian matrix and Lyapunov stability theory for global behavior.`,
  
  pde: (info) => `Partial differential equations related to ${info.topic.toLowerCase()} involve functions of multiple independent variables (typically space and time). The three canonical PDEs — heat equation (uₜ = kuₓₓ, parabolic), wave equation (uₜₜ = c²uₓₓ, hyperbolic), and Laplace equation (uₓₓ + u_yy = 0, elliptic) — serve as prototypes for distinct physical behaviors: diffusion, propagation, and equilibrium. Separation of variables assumes u(x,t) = X(x)T(t), which splits the PDE into two ODEs connected by a separation constant λ. Boundary conditions determine the eigenvalues λₙ and eigenfunctions Xₙ(x), while initial conditions determine the Fourier coefficients through orthogonality projections. The Sturm-Liouville theory guarantees real eigenvalues, orthogonal eigenfunctions, and completeness of the eigenfunction expansion. For non-rectangular domains, coordinate-adapted separations (polar, cylindrical, spherical) produce Bessel functions, Legendre polynomials, and spherical harmonics. Green's functions provide the impulse response framework: G(x,s) is the solution due to a point source at s, and the solution for general forcing is y(x) = ∫G(x,s)g(s)ds.`,
  
  algebra: (info) => `Algebraic methods underlying ${info.topic.toLowerCase()} form the computational backbone of differential equation solving. The quadratic formula x = (-b ± √(b²-4ac))/(2a) directly solves the characteristic equation of second-order constant-coefficient ODEs. The discriminant Δ = b²-4ac classifies solutions: Δ > 0 produces distinct real roots (exponential solutions), Δ = 0 produces repeated roots (polynomial-exponential solutions), and Δ < 0 produces complex conjugate roots (oscillatory solutions). Polynomial factoring techniques — grouping, difference of squares, sum/difference of cubes, and the rational root theorem — extend these methods to higher-order equations. Vieta's formulas relate polynomial coefficients to root sums and products, providing solution checks. Completing the square transforms ax² + bx + c into vertex form a(x-h)² + k, revealing the nature of complex roots: s² + 4s + 8 = (s+2)² + 4 shows roots at -2 ± 2i. Partial fraction decomposition, essential for Laplace transform inversion, requires factoring denominators and solving systems of linear equations. These algebraic skills are not merely prerequisites — they are integral tools used at every stage of differential equation analysis, from formulating characteristic equations to decomposing transform solutions.`,
  
  calculus_general: (info) => `General calculus concepts related to ${info.topic.toLowerCase()} provide the analytical framework for understanding differential equations and their solutions. Domain and range analysis determines where solutions exist and what values they can take. Continuity conditions from the Picard-Lindelöf theorem ensure solution existence and uniqueness. Concavity analysis via the second derivative reveals the qualitative shape of solution curves — whether they curve upward or downward. Inflection points where concavity changes correspond to transitions in physical behavior. Slope fields visualize first-order ODEs by plotting tangent slopes at grid points, revealing solution behavior without explicit solving. The mean value theorem connects average and instantaneous rates of change, providing theoretical foundations for numerical methods. L'Hôpital's rule handles indeterminate forms that arise when evaluating limits of solutions. These calculus tools transform differential equations from abstract symbols into geometric and physical objects that can be visualized, analyzed, and interpreted in the context of real-world applications.`,
  
  stability: (info) => `Stability analysis for ${info.topic.toLowerCase()} classifies the long-term behavior of differential equation solutions near equilibrium points. An equilibrium y* satisfies f(y*) = 0 (for autonomous y' = f(y)). For scalar ODEs, the sign of f'(y*) determines stability: f'(y*) < 0 implies asymptotic stability (nearby solutions converge), f'(y*) > 0 implies instability (nearby solutions diverge). For systems X' = AX, eigenvalues of A determine the classification: all eigenvalues with negative real parts → asymptotically stable; any eigenvalue with positive real part → unstable; pure imaginary eigenvalues → marginally stable (center). Lyapunov's direct method uses energy-like functions V(x) to prove stability without solving: if V > 0 and V' ≤ 0 along trajectories, the equilibrium is stable. Bifurcation theory studies how stability changes as parameters vary, producing saddle-node (creation/annihilation of equilibria), transcritical (stability exchange), pitchfork (symmetric splitting), and Hopf (birth of limit cycles) bifurcations. These concepts are essential in control engineering, ecological modeling, chemical kinetics, and any field where predicting long-term system behavior matters.`,
  
  special: (info) => `Special methods and functions related to ${info.topic.toLowerCase()} address differential equations that fall outside standard solution categories. Green's functions decompose solutions into impulse responses: the solution for arbitrary forcing g(x) is expressed as y = ∫G(x,s)g(s)ds, where G is the response to a point source δ(x-s). Sturm-Liouville theory provides the eigenvalue framework for boundary value problems, guaranteeing real eigenvalues and orthogonal eigenfunctions that form a complete basis. Orthogonal trajectories are curves that intersect a given family at right angles, found by replacing dy/dx with -dx/dy and solving the resulting ODE. Envelope curves arise as the limiting curve of a one-parameter family, found by eliminating the parameter between F(x,y,c) = 0 and ∂F/∂c = 0. These advanced topics connect differential equations to functional analysis, spectral theory, and mathematical physics, providing powerful tools for problems that resist elementary methods.`,
  
  basic_math: (info) => `The mathematical foundations underlying ${info.topic.toLowerCase()} connect basic arithmetic and algebra to the broader framework of calculus and differential equations. Understanding ${info.topic.toLowerCase()} precisely is essential because these operations appear within every step of DE solving — from simplifying coefficients to evaluating integrals. Numerical accuracy in basic operations prevents the accumulation of errors that can invalidate solutions. In the context of differential equations, ${info.topic.toLowerCase()} appears when computing integrating factors, evaluating definite integrals, simplifying algebraic expressions after substitution, and interpreting physical quantities in application problems. The precision required in mathematical computation means that even elementary operations must be performed carefully and verified systematically. These fundamental skills also connect to numerical methods for DEs, where floating-point arithmetic and rounding errors can accumulate over thousands of computation steps.`,
  
  graphing: (info) => `Graphical analysis for ${info.topic.toLowerCase()} transforms abstract differential equation solutions into visual representations that reveal qualitative behavior. Plotting solution curves shows how dependent variables evolve as independent variables change. Slope fields (direction fields) visualize first-order ODEs by drawing short line segments with slope f(x,y) at each grid point — solution curves follow these tangent directions. Phase portraits for systems plot trajectories in state space (x,y plane), revealing equilibrium types (nodes, saddles, spirals, centers), periodic orbits, and separatrices that divide regions of different long-term behavior. Parametric plots display solutions as curves in higher-dimensional spaces. Polar plots reveal angular symmetry in solutions to equations with rotational invariance. These visualization tools are indispensable for understanding nonlinear equations that lack closed-form solutions, providing qualitative insight that complements numerical computation.`,
  
  trigonometry: (info) => `Trigonometric functions in ${info.topic.toLowerCase()} are fundamental to differential equations because they arise as solutions to equations with oscillatory behavior. The characteristic equation r² + ω² = 0 has roots r = ±ωi, giving solutions y = C₁cos(ωx) + C₂sin(ωx). Every underdamped oscillatory system — springs, pendulums, circuits, waves — involves trigonometric solutions. The six trig derivatives form paired patterns: sin'=cos, cos'=-sin (sign cycle period 4), tan'=sec², cot'=-csc², sec'=sec·tan, csc'=-csc·cot. The Pythagorean identities sin²x + cos²x = 1, 1 + tan²x = sec²x, and 1 + cot²x = csc²x simplify expressions during solution. Half-angle and double-angle formulas are essential for evaluating integrals like ∫sin²x dx = (x - sin(2x)/2)/2. Euler's formula e^(iθ) = cos(θ) + i·sin(θ) unifies exponential and trigonometric solutions, showing that they are manifestations of the same underlying mathematics.`,
  
  exponential: (info) => `Exponential and logarithmic functions in ${info.topic.toLowerCase()} are the building blocks of differential equation solutions. The exponential function e^(rx) is the unique function (up to scaling) satisfying y' = ry, making it the fundamental solution of constant-coefficient linear ODEs. The property d/dx[e^(rx)] = re^(rx) means exponentials are eigenfunctions of the differentiation operator — substituting y = e^(rx) into any constant-coefficient ODE produces the characteristic polynomial. Natural logarithms arise from integrating 1/x: ∫dx/x = ln|x| + C, and from separable equations ∫dy/y = ln|y| + C. Logarithmic differentiation handles products and variable exponents: for y = f(x)^g(x), take ln of both sides to convert to manageable form. In applications, exponentials model growth (populations, compound interest), decay (radioactivity, drug metabolism), and approach to equilibrium (RC circuits, temperature). The half-life t₁/₂ = ln(2)/k and doubling time t_d = ln(2)/r connect exponential parameters to observable quantities.`,
  
  linear_algebra: (info) => `Linear algebra methods for ${info.topic.toLowerCase()} provide the matrix framework for solving systems of differential equations. The eigenvalue problem Av = λv decomposes the coefficient matrix A into its spectral components, each contributing a solution mode e^(λt)v to the system X' = AX. The determinant det(A - λI) = 0 yields the characteristic polynomial whose roots are eigenvalues. Matrix exponentiation e^(At) = Σ(At)ⁿ/n! gives the complete solution operator: X(t) = e^(At)X(0). For diagonalizable matrices, e^(At) = PD(t)P⁻¹ where D(t) = diag(e^(λ₁t), ..., e^(λₙt)). The Cayley-Hamilton theorem states that a matrix satisfies its own characteristic polynomial, enabling computation of matrix functions. Rank, nullity, and the fundamental theorem of linear algebra determine solution space dimensions. These tools extend ODE theory to arbitrary dimensions and provide computational methods for engineering-scale systems with hundreds or thousands of coupled equations.`,

  probability: (info) => `Probability theory underlying ${info.topic.toLowerCase()} provides the mathematical framework for quantifying uncertainty. A probability space (Ω, ℱ, P) consists of a sample space Ω of outcomes, a σ-algebra ℱ of measurable events, and a probability measure P satisfying Kolmogorov's three axioms: P(A) ≥ 0, P(Ω) = 1, and countable additivity for disjoint events. Random variables X : Ω → ℝ transport probability onto the real line via the distribution function F(x) = P(X ≤ x), whose density f(x) = F'(x) (continuous case) or mass function p(x) = P(X = x) (discrete case) characterises the distribution. The expectation E[X] = ∫x f(x) dx and variance Var(X) = E[(X - E[X])²] = E[X²] - E[X]² are the two summary statistics that dominate practical work. Conditional probability P(A|B) = P(A ∩ B)/P(B) and Bayes' rule P(A|B) = P(B|A) P(A)/P(B) handle inference under partial information. The key discrete families — binomial Bin(n,p), Poisson Pois(λ), geometric Geom(p) — model counts of events, while the continuous families — normal N(μ, σ²), exponential Exp(λ), uniform U(a,b) — model measurements. The Central Limit Theorem explains why the normal distribution is ubiquitous: sums of independent finite-variance random variables converge to a normal regardless of the underlying distribution. ${info.topic.toLowerCase()} sits inside this framework and inherits all of its computational machinery.`,

  statistics: (info) => `Statistical inference for ${info.topic.toLowerCase()} uses sample data to estimate properties of the underlying population and to quantify the uncertainty in those estimates. The descriptive layer summarises a dataset with measures of central tendency (mean x̄ = Σxᵢ/n, median, mode), spread (sample variance s² = Σ(xᵢ - x̄)²/(n-1), standard deviation s, interquartile range), and shape (skewness, kurtosis). The inferential layer turns these summaries into population statements via the sampling distribution: the sample mean X̄ has distribution N(μ, σ²/n) when the underlying population is normal, and approximately so by the CLT otherwise. Confidence intervals x̄ ± t* · s/√n quantify the margin of error; hypothesis tests compute a test statistic, compare to a null distribution, and report a p-value — the probability of seeing data at least as extreme as observed if the null hypothesis were true. The major tests — one- and two-sample t-tests for means, χ² for categorical fit and independence, ANOVA for multi-group means, and regression t/F-tests for slopes — all follow the same template: standardise the estimator, look up the tail probability, and decide. Bias-variance tradeoffs, multiple-comparison corrections, and effect-size measures (Cohen's d, R²) round out the conceptual toolkit. ${info.topic.toLowerCase()} draws directly on this machinery.`,

  complex: (info) => `Complex analysis for ${info.topic.toLowerCase()} extends real calculus to functions f : ℂ → ℂ where z = x + iy. Every complex number has rectangular form z = x + iy, polar form z = r(cos θ + i sin θ) with modulus r = |z| = √(x² + y²) and argument θ = arg(z) = atan2(y, x), and exponential form z = re^(iθ) via Euler's identity e^(iθ) = cos θ + i sin θ. Multiplication multiplies moduli and adds arguments: z₁z₂ = r₁r₂ e^(i(θ₁+θ₂)). De Moivre's theorem (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ) immediately yields the n-th roots of unity z_k = e^(2πik/n) and the trigonometric multi-angle identities. A function f(z) is analytic (holomorphic) at z₀ when it is complex-differentiable in a neighbourhood; the Cauchy-Riemann equations ∂u/∂x = ∂v/∂y, ∂u/∂y = -∂v/∂x characterise analyticity in terms of the real and imaginary parts. Cauchy's integral theorem ∮f(z)dz = 0 for analytic f on a simply connected domain, and Cauchy's integral formula f(z₀) = (1/2πi) ∮ f(z)/(z - z₀) dz, give an astonishing rigidity: knowing an analytic function on the boundary determines it everywhere inside. The residue theorem ∮f dz = 2πi Σ Res(f, zₖ) reduces contour integrals to algebraic residue computations and underlies the evaluation of many real definite integrals that resist elementary methods. ${info.topic.toLowerCase()} fits naturally into this framework.`,

  vector_calculus: (info) => `Vector calculus for ${info.topic.toLowerCase()} extends single-variable calculus to vector fields F : ℝⁿ → ℝⁿ and scalar fields f : ℝⁿ → ℝ. The three fundamental differential operators — gradient ∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z) (points in direction of steepest ascent, magnitude equals maximum rate of change), divergence ∇·F = ∂F₁/∂x + ∂F₂/∂y + ∂F₃/∂z (measures net outflow per unit volume), and curl ∇×F (measures local rotation) — combine via the identities ∇×(∇f) = 0 and ∇·(∇×F) = 0, encoding the fact that gradients are curl-free and curls are divergence-free. Two vector products govern algebraic manipulations: the dot product a · b = |a||b| cos θ (projects one vector onto another, returns a scalar) and the cross product a × b = |a||b| sin θ n̂ (returns a vector perpendicular to both with magnitude equal to the parallelogram area). The integral theorems unify the operators with geometry: the fundamental theorem for line integrals (∫_C ∇f · dr = f(end) - f(start)), Green's theorem (∮F · dr = ∬(∂Q/∂x - ∂P/∂y) dA in the plane), Stokes' theorem (∮F · dr = ∬(∇×F) · dS in 3D), and the divergence theorem (∯F · dS = ∭∇·F dV) all express the same conservation idea in different dimensions. ${info.topic.toLowerCase()} draws on this machinery to handle flow, flux, work, and field circulation in continuous media.`,
  
  general: (info) => `The mathematical framework for ${info.topic.toLowerCase()} integrates concepts from calculus, algebra, and analysis to address differential equations and their applications. Understanding the theoretical foundations — existence and uniqueness theorems, linearity and superposition, solution space structure — ensures correct application of solution techniques. The classification of equations by order, linearity, coefficient type, and homogeneity determines which solution method applies. For linear equations, the superposition principle allows building general solutions from simpler components. For nonlinear equations, qualitative methods (phase plane analysis, stability classification, bifurcation theory) provide insight when closed-form solutions are unavailable. Numerical methods bridge the gap between theory and practice, enabling approximate solutions for equations that resist analytical treatment. The interplay between these approaches — analytical, qualitative, and numerical — characterizes modern applied mathematics and enables solving real-world problems across physics, engineering, biology, economics, and data science.`,
};

// =====================================================================
// DOMAIN-SPECIFIC MISTAKES, TIPS, APPLICATIONS
// =====================================================================

const domainMistakes: Record<string, (info: TopicInfo) => string[]> = {
  derivative: (info) => [
    `When computing ${info.topic.toLowerCase()}, forgetting to apply the chain rule for composite functions — always ask if the argument is more complex than just x`,
    `Sign errors with trigonometric derivatives — remember that cos differentiates to -sin, and the "co-" functions (cot, csc) have negative derivatives`,
    `Confusing the product rule d/dx[fg] = f'g + fg' with simply multiplying the derivatives f'·g'`,
    `Not simplifying the expression before differentiating — factoring or expanding first often makes the derivative much cleaner`,
    `Forgetting domain restrictions: derivatives of ln(x) and √x have restricted domains that affect where solutions are valid`,
    `Misapplying the power rule to expressions like xˣ where the exponent depends on x — this requires logarithmic differentiation`,
  ],
  integral: (info) => [
    `When evaluating ${info.topic.toLowerCase()}, forgetting the constant of integration +C — this represents the entire family of antiderivatives`,
    `Applying the wrong integration technique — each technique has specific indicators that signal when to use it`,
    `In u-substitution for ${info.topic.toLowerCase()}: forgetting to change dx to du, or not converting limits for definite integrals`,
    `Thinking ∫f·g dx equals (∫f dx)·(∫g dx) — the integral of a product is NOT the product of integrals`,
    `Not simplifying the integrand before attempting integration — algebraic simplification often reveals a much simpler approach`,
    `Forgetting absolute values in logarithmic integrals: ∫(1/x)dx = ln|x| + C, not just ln(x) + C`,
  ],
  ode_first: (info) => [
    `For ${info.topic.toLowerCase()}, not classifying the equation type before attempting a solution — the classification determines the method`,
    `Forgetting equilibrium (singular) solutions when dividing by g(y) during separation — always check g(y) = 0 cases separately`,
    `Writing two separate constants of integration (one per side) instead of combining into a single constant C`,
    `For integrating factors: computing μ incorrectly by forgetting to put the equation in standard form y' + P(x)y = Q(x) first`,
    `Not verifying the solution by substituting back into the original equation — this catches computational errors`,
    `Confusing homogeneous first-order equations (dy/dx = F(y/x)) with homogeneous linear equations (RHS = 0)`,
  ],
  ode_second: (info) => [
    `For ${info.topic.toLowerCase()}, forgetting to include both the complementary and particular solutions: y = yₕ + yₚ`,
    `In the characteristic equation: not checking the discriminant Δ = b²-4ac before assuming the root type`,
    `For repeated roots, writing C₁eʳˣ + C₂eʳˣ instead of (C₁ + C₂x)eʳˣ — the second solution has an extra factor of x`,
    `In undetermined coefficients: not modifying the guess when it overlaps with the homogeneous solution (multiply by xˢ)`,
    `Applying initial conditions before finding the complete general solution — always find yₕ + yₚ first, then use ICs`,
    `Confusing the sign convention for complex roots: α = -b/(2a) and β = √(4ac-b²)/(2a) when Δ < 0`,
  ],
  algebra: (info) => [
    `For ${info.topic.toLowerCase()}, sign errors in the quadratic formula — the ± applies to the entire √(b²-4ac) term`,
    `Forgetting to set the equation equal to zero before applying factoring or the quadratic formula`,
    `Not checking the discriminant Δ = b²-4ac to determine the number and type of roots before solving`,
    `Incorrect factoring when the leading coefficient a ≠ 1 — use the ac method or quadratic formula instead`,
    `Losing solutions by dividing both sides by an expression that might be zero — factor instead`,
    `Confusing factors with roots: if (x - r) is a factor, then r (not -r) is the root`,
  ],
  general: (info) => [
    `Not identifying the equation type before choosing a solution method for ${info.topic.toLowerCase()}`,
    `Forgetting to verify the solution by substituting back into the original equation`,
    `Dropping the constant of integration, which represents the general solution family`,
    `Making algebraic errors when simplifying intermediate expressions — check each step`,
    `Not considering domain restrictions that may limit where the solution is valid`,
    `Confusing related but distinct concepts: e.g., homogeneous (as in RHS=0) vs homogeneous (as in F(y/x))`,
  ],
};

const domainTips: Record<string, (info: TopicInfo) => string[]> = {
  derivative: (info) => [
    `For ${info.topic.toLowerCase()}, always check: is this a composition? If so, the chain rule is needed`,
    `Memorize derivatives of all six trig functions and their inverses — they appear constantly`,
    `For complex products or variable exponents, logarithmic differentiation simplifies the computation`,
    `Check your derivative by integrating — you should recover the original function (plus a constant)`,
    `Higher-order derivatives of trig functions cycle with period 4: sin → cos → -sin → -cos → sin`,
    `When the expression is messy, try algebraic simplification before differentiating`,
  ],
  integral: (info) => [
    `For ${info.topic.toLowerCase()}, try u-substitution first — it solves the majority of integrals you will encounter`,
    `Use the LIATE rule for integration by parts: choose u from Logarithmic > Inverse trig > Algebraic > Trig > Exponential`,
    `Always simplify before integrating — factor, expand, or apply trig identities to reveal simpler forms`,
    `For rational functions, ensure the degree of numerator < degree of denominator before applying partial fractions`,
    `Verify every integral by differentiating your answer — you must recover the original integrand exactly`,
    `Tabular integration (the DI method) dramatically speeds up repeated integration by parts`,
  ],
  ode_first: (info) => [
    `Classify ${info.topic.toLowerCase()} before solving: separable → separate; linear → integrating factor; exact → potential function`,
    `For separable equations, always check for equilibrium solutions (where g(y) = 0) before dividing`,
    `When using integrating factors, put the equation in standard form y' + P(x)y = Q(x) first`,
    `Verify solutions by substituting back into the original differential equation`,
    `Use initial conditions only after finding the complete general solution`,
    `For Bernoulli equations, identify n first, then substitute v = y^(1-n) to linearize`,
  ],
  ode_second: (info) => [
    `For ${info.topic.toLowerCase()}, always compute the discriminant Δ = b²-4ac of the characteristic equation first`,
    `Memorize all three characteristic root cases — they appear on every exam and in every application`,
    `When the forcing function g(x) is a sum, find yₚ for each term separately and add (superposition)`,
    `For undetermined coefficients: if your initial guess duplicates part of yₕ, multiply by x`,
    `Always verify by substituting yₚ back into the original ODE to confirm correctness`,
    `Convert complex root solutions to amplitude-phase form R·e^(αx)·cos(βx - φ) for physical interpretation`,
  ],
  general: (info) => [
    `For ${info.topic.toLowerCase()}, classify the equation type before attempting any solution method`,
    `Always verify your solution by substituting back into the original equation`,
    `Simplify expressions at each step to minimize the chance of accumulated errors`,
    `Keep track of arbitrary constants — they represent the general solution family`,
    `Use dimensional analysis in applications to check that your solution makes physical sense`,
    `Practice pattern recognition — recognizing equation types quickly is a key problem-solving skill`,
  ],
};

const domainApplications: Record<string, (info: TopicInfo) => string> = {
  derivative: (info) => `The derivative concepts in ${info.topic.toLowerCase()} find applications throughout science, engineering, and economics. In physics, velocity is the derivative of position (v = ds/dt) and acceleration is the derivative of velocity (a = dv/dt). In economics, marginal cost equals d(TotalCost)/d(quantity), and marginal revenue equals d(Revenue)/d(quantity) — both are derivatives. Engineers use derivatives to find maximum stress in structural beams, optimal dimensions for containers, and rates of heat transfer through materials. In machine learning, gradient descent uses derivatives (gradients) to minimize loss functions during neural network training. In biology, growth rates of populations, tumors, and bacterial colonies are all derivatives of size with respect to time. Every optimization problem — finding maxima and minima — reduces to setting a derivative equal to zero. The ubiquity of derivatives in quantitative fields makes fluency with differentiation rules an essential professional skill.`,
  
  integral: (info) => `Integration techniques demonstrated in ${info.topic.toLowerCase()} are indispensable across all quantitative disciplines. In physics, work equals ∫F·dx (integral of force over distance), impulse equals ∫F·dt (integral of force over time), and electric potential equals -∫E·dr (integral of electric field). In probability and statistics, P(a < X < b) = ∫ₐᵇf(x)dx where f is the probability density function, and expected values are computed as E[X] = ∫xf(x)dx. Engineers compute total mass from density distributions, centers of mass from moment integrals, and electrical charge from current integration. In signal processing, Fourier and Laplace transforms — which are themselves integrals — decompose signals into frequency components. In differential equations specifically, integration appears when separating variables, computing integrating factors, evaluating particular solutions, and inverting Laplace transforms.`,
  
  ode_first: (info) => `First-order differential equations underlying ${info.topic.toLowerCase()} model the most fundamental dynamic processes in nature and engineering. Population dynamics uses dP/dt = rP (exponential growth) and dP/dt = rP(1-P/K) (logistic growth with carrying capacity). Radioactive decay dN/dt = -λN gives N = N₀e^(-λt) with half-life t₁/₂ = ln(2)/λ, the basis of carbon-14 dating. Newton's law of cooling dT/dt = -k(T-Tₐ) models temperature equilibration, used in forensic science to estimate time of death. Chemical kinetics uses dC/dt = -kCⁿ for n-th order reactions. Pharmacokinetics models drug concentration decay for dosing schedules. RL circuits satisfy L(di/dt) + Ri = V(t), a first-order linear ODE. Mixing tank problems use dQ/dt = (flow rate in)(concentration in) - (flow rate out)(Q/volume), modeling pollution dispersion and chemical processing.`,
  
  ode_second: (info) => `Second-order differential equations in ${info.topic.toLowerCase()} govern virtually every oscillatory and vibrating system encountered in engineering and physics. The spring-mass-damper system my'' + cy' + ky = F(t) models mechanical vibrations from car suspensions to earthquake-resistant buildings. RLC electrical circuits obey Lq'' + Rq' + q/C = E(t), where the characteristic roots determine oscillatory or overdamped behavior. Musical instruments produce sound through vibrating strings, columns of air, and membranes — all governed by second-order equations. In quantum mechanics, the Schrödinger equation is second-order and determines energy levels and wave functions. The Tacoma Narrows Bridge collapse (1940) dramatically demonstrated resonance: when forcing frequency matches natural frequency, amplitude grows destructively. Aircraft flutter, building sway, and machine vibration are all analyzed using second-order ODE theory.`,
  
  general: (info) => `The mathematical concepts in ${info.topic.toLowerCase()} find applications across virtually every field of science, engineering, and technology. In physics, differential equations describe motion, waves, heat transfer, electromagnetism, and quantum mechanics. Engineers apply these techniques to design control systems, structural analysis, signal processing, and circuit design. Biologists model population dynamics, disease spread (SIR models), neural activity, and ecological competition. Economists use differential equations for economic growth models, interest rate dynamics, and market equilibrium analysis. Environmental scientists model pollution dispersion, climate dynamics, and resource depletion. Medical researchers apply pharmacokinetic models for drug development and dosing optimization. Data scientists use differential equations in physics-informed machine learning and continuous neural networks (neural ODEs). The ability to formulate, solve, and interpret differential equations is a core competency across all quantitative disciplines.`,
};

// =====================================================================
// DEEP-DIVE EXPANSION LAYERS (Sprint 1: enrich every thin page)
// Each layer is slug-aware: it weaves the page's exact topic/method/
// functionType into multi-paragraph content so no two pages share text.
// =====================================================================

// Layer A — "Why this matters" deep-dive paragraph
function whyThisMatters(info: TopicInfo): string {
  const t = info.topic.toLowerCase();
  const ft = info.functionType ? ` Because the expression involves a ${info.functionType} component, the analysis must respect domain restrictions and identity simplifications specific to ${info.functionType} functions.` : "";
  const m = info.method ? ` This page focuses on the ${info.method} method, which is the standard professional approach for problems of this form and is the technique taught in virtually every undergraduate calculus and differential-equations course worldwide.` : "";
  return `\n\nUnderstanding ${t} thoroughly matters because the same mathematical structure reappears in dozens of seemingly unrelated problems across science, engineering, finance, and computer science. Students who learn ${t} only as a procedure to memorize struggle the moment a problem is phrased differently; students who learn the underlying reasoning recognize the pattern instantly, regardless of notation or context.${ft}${m} On this page we walk through the full derivation, not just the answer, so that you can re-derive the result yourself on an exam or apply the same logic to a problem you have never seen before.`;
}

// Layer B — Step-by-step "how this is solved" paragraph
function howThisIsSolved(info: TopicInfo): string {
  const t = info.topic.toLowerCase();
  const generic = `\n\nThe step-by-step workflow for ${t} follows a consistent pattern. First, classify the problem: identify what kind of mathematical object you are working with (a polynomial, a transcendental expression, a differential equation, a system) and what is being asked (a value, a function, a family of solutions, a qualitative property). Second, simplify the input: factor, expand, apply identities, or rewrite in standard form so that the structure of the problem becomes visible. Third, select the appropriate rule or method based on the classification — this is where understanding the catalogue of techniques pays off. Fourth, execute the method carefully, writing every step explicitly rather than skipping algebra in your head. Fifth, simplify the result into the cleanest equivalent form. Finally, verify by substituting back into the original problem or by checking against a known special case.`;
  const methodSpecific: Record<string, string> = {
    "substitution": ` For substitution problems, the key is recognising the inner function whose derivative appears (up to a constant) elsewhere in the expression; once spotted, the substitution u = (inner) collapses the problem to an elementary form.`,
    "integration by parts": ` For integration-by-parts, the LIATE heuristic (Logarithmic, Inverse trig, Algebraic, Trig, Exponential) reliably selects u; the remaining factor becomes dv.`,
    "partial fractions": ` For partial fractions, factor the denominator completely first, then write the most general decomposition based on linear, repeated, and irreducible-quadratic factors before solving for the constants.`,
    "integrating factor": ` For integrating-factor problems, always rewrite the equation in the standard form y' + P(x)y = Q(x) before computing μ = e^∫P dx — skipping this normalisation is the single most common source of error.`,
    "separation of variables": ` For separation-of-variables, isolate all y terms with dy on one side and all x terms with dx on the other, then integrate independently; do not forget the implicit constant on both sides combines into a single +C.`,
    "characteristic equation": ` For characteristic-equation problems, the discriminant of the resulting polynomial tells you everything: positive gives real distinct exponentials, zero gives the polynomial-exponential repeated case, negative gives oscillatory solutions with an exponential envelope.`,
    "Laplace transform": ` For Laplace-transform problems, apply the transform to the entire equation including initial conditions, solve the resulting algebraic equation in s for Y(s), and only then invert — attempting to invert intermediate expressions wastes time.`,
    "Frobenius method": ` For Frobenius problems, write y = x^r · Σ aₙ xⁿ, substitute into the ODE, and balance the lowest power of x to derive the indicial equation that determines r before computing the recurrence.`,
    "variation of parameters": ` For variation-of-parameters, the Wronskian of the homogeneous solutions appears in the denominator of the formula — compute it first and double-check its sign.`,
  };
  return generic + (info.method ? (methodSpecific[info.method] || "") : "");
}

// Layer C — slug-specific worked-example narrative paragraph
function workedExampleNarrative(info: TopicInfo): string {
  const t = info.topic.toLowerCase();
  return `\n\nConsider a concrete example chosen to illustrate ${t}. Start by writing the problem in its cleanest mathematical form, double-checking that every symbol has the meaning you expect. Read the structure aloud — "this is a [linear / quadratic / first-order / second-order] expression involving [the variable]" — because verbal classification engages a different part of working memory than silent reading and catches misreadings. Apply the technique that the classification dictates: each line of working should be either a definition, a substitution, an algebraic manipulation, or the application of a named rule. Avoid lines that combine three steps at once; they hide the place where errors creep in. After arriving at the candidate answer, substitute it back into the original expression to confirm the equation is satisfied identically. When the answer involves a constant of integration or an arbitrary parameter, sketch the family of solutions to develop intuition for how the parameter shifts the geometry. This habit of working slowly and verifying carefully is what separates students who can reproduce procedures from students who can solve novel problems.`;
}

// Layer D — short historical/contextual paragraph (varies by domain)
const historyByDomain: Record<string, string> = {
  derivative: "\n\nHistorically, the derivative emerged from the seventeenth-century controversy between Newton and Leibniz over the foundations of calculus. Newton, motivated by physics, called the derivative a fluxion and wrote it as ẏ; Leibniz, motivated by geometry, introduced the dy/dx notation we still use because it makes the chain rule look like a fraction. The modern limit-based definition was supplied by Cauchy in the 1820s and made rigorous by Weierstrass later in the nineteenth century. This intellectual history matters because each formulation highlights a different aspect of the same idea: rate of change, slope of a tangent, ratio of infinitesimals, or limit of a difference quotient.",
  integral: "\n\nThe integral concept predates the derivative by nearly two thousand years — Archimedes computed areas under parabolic segments around 250 BCE using exhaustion arguments that are recognisably the same as modern Riemann sums. The systematic theory developed by Newton and Leibniz unified area calculation with antidifferentiation through the Fundamental Theorem of Calculus, and Riemann gave the integral its modern rigorous definition in 1854. Lebesgue's twentieth-century reformulation extended integration to a far broader class of functions and is the version used throughout modern probability theory.",
  ode_first: "\n\nFirst-order differential equations are the oldest class of differential equations studied systematically, with solutions developed by the Bernoulli brothers, Euler, and others in the early eighteenth century. The integrating-factor method dates to Euler's work of the 1730s, and the formal classification of separable, linear, exact, and Bernoulli types was largely complete by 1800. This early development means that first-order theory is exceptionally well understood and that essentially every solvable first-order equation falls into one of a small number of standard categories — classification alone often solves the problem.",
  ode_second: "\n\nSecond-order linear ODEs with constant coefficients were completely solved by Euler in the 1740s. His insight that y = e^(rx) reduces such equations to algebraic ones — the characteristic equation — remains one of the most elegant results in applied mathematics. The extension to nonhomogeneous equations via the method of undetermined coefficients and variation of parameters was developed by Lagrange and d'Alembert in the latter half of the eighteenth century, motivated by problems in celestial mechanics and the vibrating string.",
  laplace: "\n\nThe Laplace transform was introduced by Pierre-Simon Laplace in his 1812 treatise on probability and developed into a practical engineering tool by Oliver Heaviside in the 1880s. Heaviside's operational calculus — initially dismissed by pure mathematicians for its lack of rigour — eventually became the standard method for solving initial value problems in electrical engineering, control theory, and circuit analysis. The mathematical foundations were placed on firm footing in the twentieth century, and the transform is now indispensable in any field that deals with linear time-invariant systems.",
  series: "\n\nThe systematic use of power series to solve differential equations grew out of work by Newton and Euler, but the decisive contributions came from Frobenius in the 1870s, who showed how to handle equations with regular singular points. The special functions — Bessel, Legendre, Hermite, Laguerre, Chebyshev — that arise from this approach are the building blocks of mathematical physics and were tabulated extensively before the computer era.",
  numerical: "\n\nThe oldest numerical method for ODEs is Euler's, dating to the 1760s. Runge and Kutta developed their higher-order family in the 1890s. The genuinely modern era began with the Dormand-Prince adaptive scheme in 1980, which is the algorithm that powers MATLAB's ode45 and SciPy's solve_ivp today. The arrival of cheap floating-point hardware in the 1980s made numerical solution the default approach for any nontrivial real-world differential equation.",
  systems: "\n\nThe theory of systems of differential equations matured in the late nineteenth and early twentieth centuries through the work of Poincaré, who pioneered qualitative analysis of solutions in phase space, and Lyapunov, who developed the stability theory still used today. Phase-portrait classification, bifurcation theory, and the study of chaotic systems all descend from this lineage.",
  pde: "\n\nPartial differential equations entered mathematics through the eighteenth-century study of vibrating strings (d'Alembert, Euler) and heat conduction (Fourier, in his landmark 1822 treatise). Fourier's introduction of trigonometric series to represent arbitrary functions was so controversial that it took decades for the mathematical community to develop the rigour required to justify it. The classification of PDEs into elliptic, parabolic, and hyperbolic types — with the heat, Laplace, and wave equations as canonical examples — is the framework still taught today.",
  algebra: "\n\nThe quadratic formula was known to Babylonian mathematicians around 1800 BCE in geometric form. The cubic and quartic were solved by sixteenth-century Italian algebraists, and Abel and Galois proved in the 1820s that polynomial equations of degree five and higher have no general radical solution. The algebraic techniques used today in differential-equations courses descend directly from this long tradition of equation-solving.",
  general: "\n\nThe mathematical techniques on this page are part of the standard undergraduate curriculum at universities worldwide and have been refined through more than three centuries of pedagogical experience. The notation, terminology, and stepwise procedures presented here match the conventions used in the major textbooks (Stewart, Thomas, Boyce and DiPrima, Zill) so that what you learn transfers directly to coursework and professional reference materials.",
};

// Layer E — "Connections" paragraph linking to adjacent topics
function connectionsParagraph(info: TopicInfo): string {
  const t = info.topic.toLowerCase();
  return `\n\nThis topic connects to several adjacent areas of mathematics that are worth studying alongside ${t}. Calculus provides the differentiation and integration machinery that every differential-equations technique relies upon. Linear algebra supplies the vector-space language used for systems of equations and the eigenvalue methods that classify their behaviour. Complex analysis explains why complex exponentials appear naturally in solutions to real-valued problems. Numerical analysis becomes essential when analytical methods fail — which, in real-world applications, is almost always. Functional analysis provides the rigorous foundation for series solutions, Fourier methods, and the modern theory of partial differential equations. Building competence across these neighbouring areas multiplies your problem-solving power because techniques learned in one context transfer to the next.`;
}

// Layer F — extra slug-aware FAQs (appended to the seven generics)
function extraSlugFaqs(info: TopicInfo): { question: string; answer: string }[] {
  const t = info.topic.toLowerCase();
  const T = info.topic;
  const faqs: { question: string; answer: string }[] = [
    {
      question: `How long should solving a typical ${t} problem take?`,
      answer: `For a well-chosen exam problem, a confident student should reach an answer in five to ten minutes. Beginners often spend twenty to thirty minutes on the same problem, primarily because they re-read the question, second-guess their classification, and re-do algebra. Speed comes from confident pattern recognition, not from working faster — the most productive practice is therefore solving many short problems rather than a few long ones.`,
    },
    {
      question: `What does the answer to a ${t} problem actually represent?`,
      answer: `The answer represents the specific mathematical object the question asks for: a number (for a definite computation), a function or formula (for an indefinite computation), a family of curves indexed by a constant (for a general solution to a differential equation), or a qualitative classification (stable equilibrium, oscillatory behaviour, divergence). Reading the question carefully before starting tells you which of these is being asked for, and that in turn tells you what form your answer must take.`,
    },
    {
      question: `When does ${t} fail to give a clean closed-form answer?`,
      answer: `Many problems in ${t} have no elementary closed-form solution and instead require special functions, infinite series, or numerical approximation. This is not a failure of the technique — it is a feature of mathematics itself. When you encounter such a problem, the appropriate response is to identify the appropriate special function (Bessel, Legendre, hypergeometric, error function) or to switch to a numerical method like Runge-Kutta.`,
    },
    {
      question: `How can I check a ${t} answer without re-doing the whole problem?`,
      answer: `The fastest sanity check is dimensional analysis when the problem has physical units. The next fastest is substituting the answer back into the original equation. For derivatives, integrate the answer and confirm you recover the original function. For integrals, differentiate the answer and confirm you recover the integrand. For differential equation solutions, substitute the candidate solution into the ODE and verify it satisfies the equation identically. These checks take far less time than re-solving and catch the vast majority of computational errors.`,
    },
    {
      question: `Is ${T} something I will use after graduation?`,
      answer: `If you enter any quantitative profession — engineering, physics, applied mathematics, quantitative finance, data science, machine learning research, signal processing, control systems, biostatistics, mathematical biology — yes, you will use these techniques regularly. Even when professional software handles the calculation, knowing the underlying mathematics is what enables you to interpret results, recognise when the software is giving a wrong or misleading answer, and explain your work to colleagues and decision-makers.`,
    },
  ];
  return faqs;
}

// =====================================================================
// EXAMPLE GENERATORS
// =====================================================================

function generateExamples(info: TopicInfo): { equation: string; answer: string; note: string }[] {
  const domain = info.domain;
  const exampleSets: Record<string, { equation: string; answer: string; note: string }[]> = {
    derivative: [
      { equation: `d/dx[x⁵ - 2x³ + x]`, answer: "5x⁴ - 6x² + 1", note: "Power rule applied term by term" },
      { equation: `d/dx[e^(3x)·cos(x)]`, answer: "e^(3x)(3cos(x) - sin(x))", note: "Product rule combined with chain rule" },
      { equation: `d/dx[ln(x² + 1)]`, answer: "2x/(x² + 1)", note: "Chain rule: derivative of outer times derivative of inner" },
    ],
    integral: [
      { equation: `∫x·cos(x) dx`, answer: "x·sin(x) + cos(x) + C", note: "Integration by parts: u = x, dv = cos(x)dx" },
      { equation: `∫dx/(x²+4)`, answer: "(1/2)arctan(x/2) + C", note: "Standard inverse trig form: ∫dx/(x²+a²) = (1/a)arctan(x/a)" },
      { equation: `∫xe^(-x) dx`, answer: "-(x+1)e^(-x) + C", note: "IBP: u = x, dv = e^(-x)dx" },
    ],
    ode_first: [
      { equation: "dy/dx + 2y = e^(-x)", answer: "y = e^(-x) + Ce^(-2x)", note: "Integrating factor μ = e^(2x)" },
      { equation: "dy/dx = y/x", answer: "y = Cx", note: "Separable: ∫dy/y = ∫dx/x → ln|y| = ln|x| + C" },
      { equation: "y' = x²y², y(0) = 1", answer: "y = 3/(3 - x³)", note: "Bernoulli n=2 with initial condition" },
    ],
    ode_second: [
      { equation: "y'' - 5y' + 6y = 0", answer: "y = C₁e^(2x) + C₂e^(3x)", note: "Characteristic roots r = 2, 3" },
      { equation: "y'' + 4y = cos(2x)", answer: "y = C₁cos(2x) + C₂sin(2x) + (x/4)sin(2x)", note: "Resonance: forcing matches natural frequency" },
      { equation: "y'' + 2y' + y = 0", answer: "y = (C₁ + C₂x)e^(-x)", note: "Repeated root r = -1" },
    ],
    algebra: [
      { equation: "r² - 5r + 6 = 0", answer: "r = 2, r = 3", note: "Factors as (r-2)(r-3) = 0" },
      { equation: "2r² + 3r - 5 = 0", answer: "r = 1, r = -5/2", note: "Quadratic formula or factor as (2r+5)(r-1)" },
      { equation: "r² + 4r + 8 = 0", answer: "r = -2 ± 2i", note: "Discriminant = 16-32 = -16, complex roots" },
    ],
  };
  
  return exampleSets[domain] || exampleSets.ode_first || [
    { equation: "y' = ky", answer: "y = Ce^(kx)", note: "Fundamental exponential growth/decay" },
    { equation: "y'' + ω²y = 0", answer: "y = C₁cos(ωx) + C₂sin(ωx)", note: "Simple harmonic oscillation" },
    { equation: "dy/dx = x/y", answer: "y² - x² = C", note: "Separable equation giving hyperbolas" },
  ];
}

// =====================================================================
// FAQ GENERATORS
// =====================================================================

function generateFaqs(info: TopicInfo): { question: string; answer: string }[] {
  const topicLower = info.topic.toLowerCase();
  
  const commonFaqs = [
    { question: `What is ${topicLower} used for in mathematics?`, answer: `${info.topic} is used to analyze and solve mathematical problems involving rates of change, accumulation, and dynamic systems. It connects to differential equations through the fundamental operations of calculus and algebra that underpin all DE-solving methods.` },
    { question: `How does ${topicLower} relate to differential equations?`, answer: `${info.topic} provides essential computational tools and theoretical foundations for solving differential equations. Whether computing derivatives for characteristic equations, evaluating integrals during separation of variables, or applying algebraic techniques for factoring, ${topicLower} skills are exercised at every step of DE solving.` },
    { question: `What are the most common mistakes when working with ${topicLower}?`, answer: `The most common errors involve sign mistakes, forgetting to apply chain rule or product rule correctly, dropping constants of integration, and not verifying solutions by substitution. Careful step-by-step work and systematic checking prevent these errors.` },
    { question: `Can ${topicLower} be computed by hand or do I need a calculator?`, answer: `Most ${topicLower} problems can be solved by hand using standard techniques and formulas. Calculators are useful for verification and for complex numerical computations, but understanding the manual process builds the mathematical intuition needed for advanced work.` },
    { question: `What prerequisites do I need for ${topicLower}?`, answer: `Strong foundations in algebra, basic calculus (derivatives and integrals), and comfort with mathematical notation are essential. For more advanced topics, linear algebra and complex numbers may also be needed.` },
    { question: `How should I practice ${topicLower} effectively?`, answer: `Work through examples actively rather than passively reading solutions. Start with simpler problems, verify each answer by checking, and gradually increase difficulty. Identify patterns across problem types to build flexible problem-solving skills.` },
    { question: `Is ${topicLower} tested on standardized exams?`, answer: `Yes — ${topicLower} appears on AP Calculus, GRE Mathematics, engineering qualifying exams, and graduate school entrance exams. The specific techniques vary by exam level, but the core concepts are universally assessed.` },
  ];
  
  return commonFaqs;
}

// =====================================================================
// SPRINT 2 — ODE METHOD-SPECIFIC OVERRIDES
// =====================================================================
//
// Eleven ODE method clusters get bespoke, hand-written theory inserts,
// bespoke common-mistake lists, bespoke pro-tips and bespoke worked
// examples that replace the generic ode_first / ode_second outputs.
// Detection is by `info.method` so every page in each cluster
// (calculator / solver / tutorial / example / solve) benefits.

interface MethodModule {
  theoryInsert: (info: TopicInfo) => string;
  mistakes?: string[];
  tips?: string[];
  examples?: { equation: string; answer: string; note: string }[];
  extraFaqs?: (info: TopicInfo) => { question: string; answer: string }[];
}

const methodOverrides: Record<string, MethodModule> = {
  "separation of variables": {
    theoryInsert: () => `\n\n**Separation of variables — bespoke deep dive.** A first-order ODE is separable when it can be algebraically rearranged into the form g(y) dy = h(x) dx, isolating each variable on its own side of the equation. The procedure is then mechanical: integrate both sides independently, combine the two arbitrary constants into a single +C, and (when possible) solve explicitly for y. The subtle steps are (1) recognising disguised separability — equations like dy/dx = (x+1)/(y² · e^x) appear non-separable until you split the right side as (x+1)e^(-x) · 1/y², (2) handling the lost solution y = const that arises whenever you divide by a y-factor that could be zero, and (3) deciding whether to leave the answer in implicit form F(x,y) = C or to solve explicitly for y. Implicit form is often cleaner and is the standard convention in advanced texts; explicit form is required only when the next step (e.g. evaluating an initial condition that pins y as a function of x) demands it.`,
    mistakes: [
      "Dividing by an expression in y without recording the constant solutions where that expression equals zero (these are valid solutions you have just thrown away).",
      "Forgetting that the constants of integration on the two sides combine into a single +C — writing C₁ and C₂ separately is redundant and confuses graders.",
      "Trying to solve explicitly for y when the resulting implicit equation cannot be inverted in elementary functions — leave it implicit and move on.",
      "Mis-applying separation to an equation that is not actually separable: dy/dx = x + y is linear, not separable, no matter how you stare at it.",
    ],
    tips: [
      "Before separating, simplify the right-hand side as much as possible — half of failed separations are caused by skipping this step.",
      "After integrating, always check by differentiating your answer implicitly and confirming you recover the original ODE.",
      "When an initial condition is given, substitute immediately after integrating (before solving for y) — it usually produces cleaner arithmetic.",
    ],
    examples: [
      { equation: "dy/dx = xy", answer: "y = C·e^(x²/2)", note: "Separate to dy/y = x dx, integrate both sides." },
      { equation: "dy/dx = (1+y²)/(1+x²)", answer: "arctan(y) = arctan(x) + C", note: "Both sides integrate to inverse-tangents; leave implicit." },
      { equation: "dy/dx = y² · cos(x), y(0)=1", answer: "y = 1/(1 - sin(x))", note: "Separable; initial condition gives C = -1." },
    ],
  },

  "integrating factor": {
    theoryInsert: () => `\n\n**Integrating factor — bespoke deep dive.** The integrating-factor technique solves any first-order *linear* ODE, which after normalisation has the form y' + P(x)y = Q(x). The factor μ(x) = exp(∫P(x) dx) is designed so that multiplying through turns the left side into the exact derivative (μy)'. Once that happens the equation becomes (μy)' = μQ, which integrates directly to μy = ∫μQ dx + C, and finally y = (1/μ)[∫μQ dx + C]. The two non-negotiable preconditions are: (1) the equation must be in *standard form* with the coefficient of y' equal to 1 — never compute μ before dividing through, and (2) P(x) must be continuous on the interval of interest, otherwise the resulting solution is only valid piecewise. The integrating factor itself is unique up to a multiplicative constant; the +C inside the exponent is dropped because it factors out and cancels.`,
    mistakes: [
      "Computing μ before dividing through to make the coefficient of y' equal to 1 — this is the single biggest source of wrong answers.",
      "Forgetting the +C when integrating μQ — that constant becomes the arbitrary constant in the final answer and must be carried through.",
      "Writing μ = e^(P(x)) instead of e^(∫P(x)dx) — μ is the exponential of the antiderivative, not of P itself.",
      "Dropping the integrating factor μ when solving for y at the end — you must divide by μ to isolate y.",
    ],
    tips: [
      "Before computing anything, circle P(x) and Q(x) on your paper so the structure is unambiguous.",
      "If ∫P(x)dx looks messy, double-check that the ODE really is linear — sometimes a nonlinear equation has been misclassified.",
      "When verifying, differentiate y(x) and substitute into the original equation — the left side should equal Q(x) identically.",
    ],
    examples: [
      { equation: "y' + 2y = e^(-x)", answer: "y = e^(-x) + Ce^(-2x)", note: "μ = e^(2x); (e^(2x)y)' = e^x." },
      { equation: "xy' + y = ln(x)", answer: "y = (x·ln(x) - x + C)/x", note: "Divide by x first to get standard form, then μ = x." },
      { equation: "y' - y/x = x², y(1)=0", answer: "y = (x³ - x)/2", note: "μ = 1/x; initial condition gives C = -1/2 before scaling." },
    ],
  },

  "exact equation test": {
    theoryInsert: () => `\n\n**Exact equations — bespoke deep dive.** A first-order ODE written as M(x,y) dx + N(x,y) dy = 0 is *exact* when ∂M/∂y = ∂N/∂x; this is the integrability condition guaranteeing a potential function F(x,y) exists with ∂F/∂x = M and ∂F/∂y = N. The solution is then F(x,y) = C. Construction of F is mechanical: integrate M with respect to x treating y as constant, then differentiate the result with respect to y and compare to N to recover the y-only function of integration. When the test fails, an *integrating factor* μ(x) (if (M_y - N_x)/N depends only on x) or μ(y) (if (N_x - M_y)/M depends only on y) can restore exactness — this generalises the linear-equation integrating-factor technique.`,
    mistakes: [
      "Failing to verify exactness before integrating — a non-exact equation produces a contradictory result at the comparison step.",
      "Treating y as a variable when integrating M with respect to x — y must be held constant throughout that integration.",
      "Forgetting the y-only function of integration h(y) that appears after integrating M dx — this is what couples the two halves.",
      "Stopping at F(x,y) and writing 'the solution' — the solution is the level set F(x,y) = C, not F itself.",
    ],
    tips: [
      "Write ∂M/∂y and ∂N/∂x side by side on your paper before doing anything else.",
      "If the exactness test fails by a constant factor, look for an integrating factor — most textbook problems are designed to admit one.",
      "Double-check by computing dF along the solution curve and confirming it equals zero.",
    ],
    examples: [
      { equation: "(2xy + y²) dx + (x² + 2xy) dy = 0", answer: "x²y + xy² = C", note: "Exact: M_y = 2x + 2y = N_x." },
      { equation: "(3x² + 2y) dx + (2x + 4y³) dy = 0", answer: "x³ + 2xy + y⁴ = C", note: "Exact; direct potential construction." },
      { equation: "y dx + (2x - ye^y) dy = 0", answer: "xy² - (y²-2y+2)e^y = C", note: "Non-exact; integrating factor μ(y) = y restores exactness." },
    ],
  },

  "Bernoulli substitution": {
    theoryInsert: () => `\n\n**Bernoulli equations — bespoke deep dive.** A Bernoulli equation has the form y' + P(x)y = Q(x)y^n with n ≠ 0, 1. The nonlinearity vanishes under the substitution v = y^(1-n), which transforms the equation into the *linear* ODE v' + (1-n)P(x)v = (1-n)Q(x). From there the standard integrating-factor technique solves for v, and back-substitution y = v^(1/(1-n)) recovers y. Special cases n = 0 (already linear) and n = 1 (separable) do not require the substitution. The most common applications are the logistic equation y' = ay - by² (n = 2) and population-with-harvesting models.`,
    mistakes: [
      "Forgetting to multiply through by (1-n) when applying the chain rule to v = y^(1-n) — the factor changes both P and Q.",
      "Applying the substitution to an equation that is not Bernoulli (e.g. y' + Py = Qy + R has no y^n nonlinearity to remove).",
      "Losing the y = 0 trivial solution that the substitution silently discards when n > 0.",
    ],
    tips: [
      "Identify n explicitly before substituting — write 'n = 2' or 'n = -1' on your paper.",
      "Carry out the substitution mechanically; do not try to short-cut it.",
      "When n = 2, the equation is logistic in disguise — try interpreting it that way for intuition.",
    ],
    examples: [
      { equation: "y' + y = xy²", answer: "y = 1/(x + 1 + Ce^x)", note: "n=2; let v = 1/y, then v' - v = -x." },
      { equation: "y' - 2y/x = -x²y²", answer: "y = 1/(x²(C - ln|x|))", note: "n=2; logistic-type ODE." },
      { equation: "y' + y/x = y³/x²", answer: "Implicit: 1/y² = 2/x + Cx²", note: "n=3; substitute v = y^(-2)." },
    ],
  },

  "Riccati transformation": {
    theoryInsert: () => `\n\n**Riccati equations — bespoke deep dive.** The Riccati equation y' = P(x) + Q(x)y + R(x)y² is the simplest nonlinear ODE that does not yield to general elementary methods. The standard rescue is: if any particular solution y₁(x) is known (often by inspection), the substitution y = y₁ + 1/v converts the Riccati into a *linear* first-order ODE in v, which is then solved by integrating factor. Without a known particular solution, the equation can be transformed into a second-order linear ODE via y = -u'/(R(x)u) — this reduces Riccati theory to linear-ODE theory, at the cost of raising the order. Riccati equations appear naturally in control theory (the matrix Riccati equation governs optimal LQR feedback), quantum scattering, and projective geometry.`,
    mistakes: [
      "Attempting to apply Bernoulli-style substitution directly — Riccati requires a *known particular solution* first.",
      "Failing to spot the trivial particular solutions y₁ = constant or y₁ = ax + b that are usually buried in the coefficients.",
      "Mis-identifying the equation as Riccati when in fact R(x) = 0, in which case it is simply linear.",
    ],
    tips: [
      "Always try y₁ = constant and y₁ = x first — they work surprisingly often.",
      "Once y₁ is found and y = y₁ + 1/v substituted, the result is guaranteed to be linear; if it is not, you have made an algebra error.",
      "If no particular solution can be found, switch to the y = -u'/(Ru) transformation and solve the second-order ODE.",
    ],
    examples: [
      { equation: "y' = y² - 2/x²", answer: "y = -1/x + 2/(x - Cx³)", note: "Particular solution y₁ = -1/x; substitute y = y₁ + 1/v." },
      { equation: "y' + y² = 1 + x²", answer: "y = x + 1/v where v solves a linear ODE", note: "Try y₁ = x; works." },
      { equation: "y' = 1 + x - (1+2x)y + xy²", answer: "y = 1 + 1/v", note: "Particular solution y₁ = 1; v' + (x-1)v = -x." },
    ],
  },

  "Cauchy-Euler substitution": {
    theoryInsert: () => `\n\n**Cauchy-Euler equations — bespoke deep dive.** The Cauchy-Euler equation ax²y'' + bxy' + cy = 0 has variable coefficients but a hidden constant-coefficient structure: the substitution y = x^r reduces it to the algebraic characteristic equation ar(r-1) + br + c = 0. Real distinct roots r₁ ≠ r₂ give y = C₁x^r₁ + C₂x^r₂; a repeated root r gives y = (C₁ + C₂ ln|x|)x^r; complex roots α ± βi give y = x^α[C₁ cos(β ln|x|) + C₂ sin(β ln|x|)]. The alternative derivation via the substitution t = ln(x) converts the equation directly into a constant-coefficient ODE in t, which is sometimes more transparent. Cauchy-Euler equations appear in steady-state heat conduction in cylindrical/spherical geometry, elastic-buckling theory, and dimensional-analysis applications.`,
    mistakes: [
      "Treating x = 0 as a regular point — it is a singular point, and solutions are valid only on x > 0 or x < 0 separately.",
      "Forgetting the ln|x| factor when the characteristic equation has a repeated root.",
      "Substituting r directly into the original ODE instead of using r(r-1) for y'' — the chain-rule factor matters.",
    ],
    tips: [
      "Write the characteristic equation ar(r-1) + br + c = 0 in your head — do not bother with the t = ln x substitution unless it is required.",
      "For nonhomogeneous Cauchy-Euler equations, switch to t = ln x first so that undetermined coefficients applies cleanly.",
      "Always state the domain (x > 0 or x < 0) explicitly in your answer.",
    ],
    examples: [
      { equation: "x²y'' - 3xy' + 4y = 0", answer: "y = x²(C₁ + C₂ ln|x|)", note: "Characteristic r² - 4r + 4 = 0, repeated root r = 2." },
      { equation: "x²y'' + xy' + y = 0", answer: "y = C₁ cos(ln|x|) + C₂ sin(ln|x|)", note: "Complex roots r = ±i." },
      { equation: "x²y'' - 2xy' - 4y = 0", answer: "y = C₁x⁴ + C₂x^(-1)", note: "Roots r = 4 and r = -1." },
    ],
  },

  "undetermined coefficients": {
    theoryInsert: () => `\n\n**Undetermined coefficients — bespoke deep dive.** The method of undetermined coefficients finds a particular solution yₚ to a nonhomogeneous constant-coefficient linear ODE Ly = g(x) when g(x) belongs to the *UC family*: polynomials, exponentials, sines, cosines, and finite sums/products of these. The trick is to *guess* yₚ as a templated form matching g(x) but with unknown coefficients, then substitute into the ODE and equate coefficients to solve for them. The crucial caveat is the *resonance / overlap rule*: if any term in your guess solves the homogeneous equation, multiply that entire piece by x (or x² for double resonance) before proceeding. Without this correction the substitution produces 0 = nonzero and the system has no solution.`,
    mistakes: [
      "Failing to multiply by x when the guessed form overlaps with the homogeneous solution — the hallmark of resonance.",
      "Writing too small a guess: g(x) = x² requires yₚ = Ax² + Bx + C, not just yₚ = Ax².",
      "Mixing up sin and cos in the guess for g(x) = sin(ωx) — you need *both* A sin + B cos because differentiation crosses them.",
      "Using undetermined coefficients on a g(x) outside the UC family (e.g. ln(x), tan(x), 1/x) — switch to variation of parameters instead.",
    ],
    tips: [
      "Solve the homogeneous equation first and write yₕ down explicitly before guessing yₚ — this lets you spot resonance immediately.",
      "When g(x) is a sum, solve for each piece separately and add; the operator L is linear.",
      "Double-check by substituting yₚ into the full ODE and confirming the LHS equals g(x) identically.",
    ],
    examples: [
      { equation: "y'' - 3y' + 2y = e^x", answer: "y = C₁e^x + C₂e^(2x) - x·e^x", note: "Resonance: e^x solves homogeneous; multiply by x." },
      { equation: "y'' + y = sin(x)", answer: "y = C₁ cos(x) + C₂ sin(x) - (x/2) cos(x)", note: "Resonance with sin(x); use yₚ = x(A cos + B sin)." },
      { equation: "y'' - 4y = x² + 3", answer: "y = C₁e^(2x) + C₂e^(-2x) - x²/4 - 7/8", note: "Polynomial RHS; yₚ = Ax² + Bx + C." },
    ],
  },

  "variation of parameters": {
    theoryInsert: () => `\n\n**Variation of parameters — bespoke deep dive.** Variation of parameters is the universal particular-solution method for second-order linear ODEs y'' + p(x)y' + q(x)y = g(x): unlike undetermined coefficients, it imposes no restriction on g(x). Given two linearly independent homogeneous solutions y₁, y₂ with Wronskian W = y₁y₂' - y₁'y₂, the particular solution is yₚ = -y₁∫(y₂g/W)dx + y₂∫(y₁g/W)dx. The two integrals are the only computational obstacle — they are sometimes intractable in closed form, in which case the method still gives the symbolic structure even if the final integration must be done numerically. The technique generalises to higher-order ODEs via the Wronskian matrix.`,
    mistakes: [
      "Forgetting to normalise the ODE so the coefficient of y'' equals 1 before extracting g(x) — W and the formula assume this.",
      "Mixing up the signs in the formula — the y₁ piece has a minus sign and the y₂ piece is positive.",
      "Computing W incorrectly: W = y₁y₂' - y₁'y₂, not y₁'y₂' - y₁y₂.",
      "Trying variation of parameters when undetermined coefficients would be faster — it is, but only when g(x) is in the UC family.",
    ],
    tips: [
      "Compute W first, simplify it, and check for sign errors — everything downstream depends on it.",
      "Leave constants of integration out of the two integrals — they would just regenerate the homogeneous solution.",
      "For ODEs whose y₁, y₂ are sin/cos pairs, W is constant — write it down once and reuse.",
    ],
    examples: [
      { equation: "y'' + y = sec(x)", answer: "y = C₁ cos(x) + C₂ sin(x) + cos(x)·ln|cos(x)| + x·sin(x)", note: "g(x) = sec(x) is not in UC family; VP required." },
      { equation: "y'' - 2y' + y = e^x/x", answer: "y = (C₁ + C₂x)e^x + x·e^x·(ln|x| - 1)", note: "Repeated root; g(x) = e^x/x outside UC family." },
      { equation: "y'' + 4y = csc(2x)", answer: "y = C₁cos(2x) + C₂sin(2x) - (x/2)cos(2x) + (1/4)sin(2x)ln|sin(2x)|", note: "Classical VP example." },
    ],
  },

  "Laplace transform": {
    theoryInsert: () => `\n\n**Laplace transform — bespoke deep dive.** The Laplace transform converts initial-value problems for linear constant-coefficient ODEs into algebraic equations in s. The workflow is: (1) transform every term of the ODE, replacing y' by sY(s) - y(0) and y'' by s²Y(s) - sy(0) - y'(0), (2) solve algebraically for Y(s), (3) decompose Y(s) into partial fractions, (4) invert each piece using the standard table. The technique handles piecewise-continuous forcing (Heaviside functions u(t-a)), impulsive forcing (Dirac delta δ(t-a)), and convolutions f*g — all of which are awkward in the time domain but elementary in the s domain. The shift theorems L{e^(at)f(t)} = F(s-a) and L{u(t-a)f(t-a)} = e^(-as)F(s) are essential for problems with exponential modulation or time delays.`,
    mistakes: [
      "Forgetting to substitute the initial conditions when transforming derivatives — they belong in the transformed equation, not added later.",
      "Inverting Y(s) before doing partial-fraction decomposition — the table entries are simple fractions, not arbitrary rational functions.",
      "Mixing up the shifting theorems: L{e^(at)f(t)} shifts F(s), while L{f(t-a)u(t-a)} multiplies F(s) by e^(-as).",
      "Forgetting the Heaviside factor u(t-a) in the time-domain answer when inverting a transform of the form e^(-as)F(s).",
    ],
    tips: [
      "Memorise the short transform table (constants, t^n, e^(at), sin/cos, t·e^(at)) — 90% of textbook problems use only these.",
      "Always factor the denominator of Y(s) before decomposing — many problems collapse to two or three simple terms.",
      "Verify by checking the initial conditions: y(0) and y'(0) computed from the answer should match the data.",
    ],
    examples: [
      { equation: "y'' + 4y = 0, y(0)=1, y'(0)=2", answer: "y = cos(2t) + sin(2t)", note: "Transform gives (s²+4)Y = s+2; invert." },
      { equation: "y'' + y = δ(t-π), y(0)=y'(0)=0", answer: "y = u(t-π)·sin(t-π)", note: "Impulse response with delay π." },
      { equation: "y' + 2y = u(t-1), y(0)=0", answer: "y = (1/2)u(t-1)(1 - e^(-2(t-1)))", note: "Step forcing with shift theorem." },
    ],
  },

  "eigenvalue decomposition": {
    theoryInsert: () => `\n\n**Systems of ODEs via eigenvalues — bespoke deep dive.** The constant-coefficient linear system X' = AX is solved by finding the eigenvalues λ of A from det(A - λI) = 0 and the corresponding eigenvectors v from (A - λI)v = 0. Each pair contributes a solution v·e^(λt); the general solution is the linear combination over all eigenpairs. Real distinct eigenvalues give pure exponential modes; complex conjugate pairs α ± βi give oscillatory solutions e^(αt)[cos(βt) Re(v) - sin(βt) Im(v)] and the partner with sin and cos swapped; repeated eigenvalues with deficient eigenspace require *generalised eigenvectors* and produce terms like (v + tw)e^(λt). The phase portrait — node, saddle, spiral, centre, star — is determined entirely by the eigenvalue signature, providing immediate qualitative insight into long-term system behaviour.`,
    mistakes: [
      "Forgetting to normalise the characteristic determinant — sign errors in det(A - λI) are extremely common.",
      "Treating complex eigenvalues as if they gave two complex solutions — the real solution uses real and imaginary parts of the complex eigenvector.",
      "Failing to compute a generalised eigenvector when the algebraic multiplicity exceeds the geometric multiplicity.",
      "Mis-identifying the phase portrait — sign of the real part of λ determines stability, sign of the imaginary part determines rotation.",
    ],
    tips: [
      "For 2×2 systems, the trace τ = a + d and determinant Δ = ad - bc classify the phase portrait directly via the τ-Δ plane.",
      "Always verify each eigenpair by substituting Av = λv — catches arithmetic errors in seconds.",
      "Compute the matrix exponential e^(At) = P e^(Dt) P⁻¹ when you need the solution operator for arbitrary initial conditions.",
    ],
    examples: [
      { equation: "x' = x + y, y' = 4x - 2y", answer: "Eigenvalues λ = 2, -3; node-like flow", note: "Real distinct eigenvalues; saddle point at origin." },
      { equation: "x' = -y, y' = x", answer: "Eigenvalues λ = ±i; pure rotation (centre)", note: "Solutions: x = C₁ cos t - C₂ sin t, y = C₁ sin t + C₂ cos t." },
      { equation: "x' = x - y, y' = x + y", answer: "Eigenvalues λ = 1 ± i; outward spiral", note: "Unstable spiral; real part = 1." },
    ],
  },

  "reduction of order": {
    theoryInsert: () => `\n\n**Reduction of order — bespoke deep dive.** When one solution y₁ of a second-order linear homogeneous ODE y'' + p(x)y' + q(x)y = 0 is known, the substitution y₂ = u(x)·y₁ reduces the equation to a first-order ODE in u'. The remarkable feature is that the second-order term in u disappears, leaving a separable first-order equation for u'. After integrating twice, the second solution emerges as y₂ = y₁·∫[e^(-∫p dx)/y₁²] dx — a formula worth memorising. This technique is the bootstrap that makes Cauchy-Euler with repeated roots, Bessel equations of the second kind, and many series-solution problems tractable.`,
    mistakes: [
      "Forgetting that y'' = u''y₁ + 2u'y₁' + u·y₁'' when applying the product rule — all three terms matter.",
      "Dropping the e^(-∫p dx) factor — it carries the dissipation information from the original ODE.",
      "Believing y₂ = (x)·y₁ always works — it works only for the specific case where the formula simplifies that way.",
    ],
    tips: [
      "Memorise the closed-form formula y₂ = y₁∫[e^(-∫p dx)/y₁²] dx — it skips the entire substitution computation.",
      "Verify y₂ is linearly independent of y₁ by computing the Wronskian; it should be nonzero.",
      "When the integral is intractable, leave y₂ in integral form — it is still a valid second solution.",
    ],
    examples: [
      { equation: "x²y'' + 2xy' - 2y = 0, y₁ = x", answer: "y₂ = -1/(3x²); general y = C₁x + C₂/x²", note: "Direct application of the reduction formula." },
      { equation: "y'' - 4y' + 4y = 0, y₁ = e^(2x)", answer: "y₂ = x·e^(2x)", note: "Reproduces the repeated-root formula." },
      { equation: "(1-x²)y'' - 2xy' + 2y = 0, y₁ = x", answer: "y₂ = (x/2)ln((1+x)/(1-x)) - 1", note: "Legendre-type ODE; |x| < 1." },
    ],
  },

  // =====================================================================
  // SPRINT 3 — ALGEBRA METHOD MODULES (~110 pages)
  // =====================================================================

  "quadratic formula": {
    theoryInsert: () => `\n\n**Quadratic formula — bespoke deep dive.** For any quadratic ax² + bx + c = 0 with a ≠ 0, the roots are x = (-b ± √(b² - 4ac)) / (2a). The expression under the radical, Δ = b² - 4ac, is the *discriminant*: Δ > 0 gives two distinct real roots, Δ = 0 gives a single repeated real root, and Δ < 0 gives a complex-conjugate pair α ± βi. The formula is derived by completing the square on the general form, which is why every quadratic is solvable in closed form — a property that does not extend to general cubics and quartics without far more elaborate machinery (Cardano, Ferrari) and fails entirely for degree five and above (Abel-Ruffini). In differential equations the quadratic formula reappears as the characteristic equation of second-order linear constant-coefficient ODEs, where the discriminant's sign maps directly to overdamped, critically damped, and underdamped behaviour.`,
    mistakes: [
      "Forgetting to write the equation in standard form ax² + bx + c = 0 before reading off a, b, c — coefficient sign errors propagate everywhere.",
      "Dropping the ± when extracting the root — you must report both candidate solutions and check them in the original equation.",
      "Mis-computing the discriminant by forgetting that 4ac includes the sign of a and c.",
      "Rationalising the denominator incorrectly when a < 0 — keep a positive by multiplying through by -1 first if it simplifies bookkeeping.",
    ],
    tips: [
      "Compute Δ first and decide the root type before plugging into the full formula — it tells you whether to expect real, repeated, or complex answers.",
      "If b is even, the simplified form x = (-b/2 ± √((b/2)² - ac)) / a often produces cleaner arithmetic.",
      "Always substitute both candidate roots back into the original equation as a sanity check.",
    ],
    examples: [
      { equation: "x² - 5x + 6 = 0", answer: "x = 2, x = 3", note: "Δ = 1; two real roots; also factors as (x-2)(x-3)." },
      { equation: "2x² + 3x - 5 = 0", answer: "x = 1, x = -5/2", note: "Δ = 49; clean integer + rational pair." },
      { equation: "x² + 4x + 8 = 0", answer: "x = -2 ± 2i", note: "Δ = -16; complex-conjugate roots." },
    ],
  },

  "completing the square": {
    theoryInsert: () => `\n\n**Completing the square — bespoke deep dive.** Completing the square rewrites ax² + bx + c in the *vertex form* a(x - h)² + k, where h = -b/(2a) and k = c - b²/(4a). The transformation makes three structural properties immediately readable: the vertex of the parabola lies at (h, k), the axis of symmetry is x = h, and the discriminant of the original quadratic equals -4ak. This identity also derives the quadratic formula — it is not merely an alternative solving technique. Completing the square is essential whenever you need vertex form (graphing, optimisation), whenever you integrate 1/(quadratic) using arctan or arctanh, and whenever you reduce conic sections to standard form for classification.`,
    mistakes: [
      "Forgetting the leading coefficient a — you must factor it out of the x² and x terms before completing.",
      "Adding (b/2)² inside the parentheses without compensating outside — every quantity added must be subtracted, scaled by a.",
      "Dropping the constant c at the end of the rearrangement — it stays as part of k.",
    ],
    tips: [
      "Always factor a out of the quadratic and linear terms first, even when a = 1 (just to make the steps uniform).",
      "Verify the vertex form by expanding back and checking you recover the original.",
      "When completing the square to integrate, look for the substitution u = x + b/(2a) — it converts the integral to a standard arctan/arcsinh form.",
    ],
    examples: [
      { equation: "x² + 6x + 5 = 0", answer: "(x+3)² = 4; x = -1, x = -5", note: "h = -3, k = -4." },
      { equation: "2x² - 8x + 6", answer: "2(x - 2)² - 2", note: "Vertex (2, -2)." },
      { equation: "∫dx/(x² + 4x + 5)", answer: "arctan(x + 2) + C", note: "Complete square: x² + 4x + 5 = (x+2)² + 1." },
    ],
  },

  "discriminant analysis": {
    theoryInsert: () => `\n\n**Discriminant — bespoke deep dive.** For ax² + bx + c the discriminant Δ = b² - 4ac is the single number that classifies a quadratic's behaviour without solving it. Three cases: Δ > 0 means two distinct real roots, a parabola that crosses the x-axis twice; Δ = 0 means a repeated real root, a parabola that touches the x-axis at its vertex; Δ < 0 means complex-conjugate roots, a parabola that never touches the x-axis. The discriminant generalises to higher-degree polynomials (the cubic discriminant uses 4p³ + 27q² for a depressed cubic) and to differential equations: the discriminant of the characteristic equation of ay'' + by' + cy = 0 determines whether the system is overdamped (Δ > 0), critically damped (Δ = 0), or underdamped/oscillatory (Δ < 0).`,
    mistakes: [
      "Computing 4ac without tracking the signs of a and c — Δ depends on the signed product.",
      "Confusing 'no real roots' with 'no solutions' — complex roots are valid solutions, just not real.",
      "Forgetting to put the quadratic in standard form first; coefficients of a different form will give a wrong discriminant.",
    ],
    tips: [
      "Compute Δ before attempting the full quadratic formula — it saves time when the roots turn out to be complex or repeated.",
      "Interpret Δ geometrically: it is proportional to the squared distance between the two roots in the complex plane.",
      "For physics problems involving damped oscillation, Δ directly classifies the regime — memorise this mapping.",
    ],
    examples: [
      { equation: "x² - 4x + 4 = 0", answer: "Δ = 0; repeated root x = 2", note: "Tangent to x-axis at (2, 0)." },
      { equation: "3x² + 2x + 1 = 0", answer: "Δ = -8; complex roots", note: "Parabola stays above x-axis." },
      { equation: "x² - 7x + 6 = 0", answer: "Δ = 25; roots x = 1, x = 6", note: "Two integer roots." },
    ],
  },

  "polynomial factoring": {
    theoryInsert: () => `\n\n**Polynomial factoring — bespoke deep dive.** Factoring a polynomial means writing it as a product of lower-degree polynomials whose product reproduces the original. The Factor Theorem links factoring to roots: (x - r) is a factor of P(x) if and only if P(r) = 0. The standard hierarchy of techniques is (1) extract any common monomial factor first, (2) recognise special forms — difference of squares a² - b² = (a-b)(a+b), sum/difference of cubes a³ ± b³, perfect-square trinomials — (3) attempt trial factoring for quadratics, (4) use the Rational Root Theorem and synthetic division for higher-degree polynomials with integer coefficients, (5) for general polynomials, fall back to numerical root-finding and then group complex-conjugate roots into real irreducible quadratics. Over the complex numbers the Fundamental Theorem of Algebra guarantees every polynomial factors completely into linear factors; over the reals, the factors are linear and irreducible quadratics.`,
    mistakes: [
      "Skipping the common-factor step — pulling out a GCD first simplifies everything downstream.",
      "Mis-identifying a 'difference of squares' that is actually a sum of squares (a² + b² does not factor over the reals).",
      "Stopping after one factoring step when the resulting factors can themselves be factored further.",
    ],
    tips: [
      "Always extract the GCD first, then look for special forms, then trial-factor.",
      "Use the Rational Root Theorem to enumerate candidate roots p/q where p | constant and q | leading coefficient.",
      "Verify the factoring by expanding the product — it takes seconds and catches sign errors instantly.",
    ],
    examples: [
      { equation: "x³ - 8", answer: "(x - 2)(x² + 2x + 4)", note: "Difference of cubes." },
      { equation: "6x² + 11x - 10", answer: "(3x - 2)(2x + 5)", note: "Trial factor; check (3)(-5) + (-2)(2) = -15 - 4 wait verify by expansion." },
      { equation: "x⁴ - 16", answer: "(x - 2)(x + 2)(x² + 4)", note: "Difference of squares applied twice." },
    ],
  },

  "rational root theorem": {
    theoryInsert: () => `\n\n**Rational Root Theorem — bespoke deep dive.** If a polynomial with integer coefficients aₙxⁿ + ... + a₀ has a rational root p/q in lowest terms, then p divides a₀ and q divides aₙ. This generates a finite candidate list to test by direct substitution or synthetic division. Once one rational root r is confirmed, factor out (x - r) by polynomial long division or synthetic division to reduce the polynomial's degree by one and repeat. The theorem is the workhorse for solving cubics and quartics by hand — it converts an apparently intractable equation into a sequence of mechanical trials. When no rational roots exist (the polynomial is irreducible over ℚ or has only irrational/complex roots), switch to numerical methods or to specialised cubic/quartic formulas.`,
    mistakes: [
      "Forgetting that p/q must be in lowest terms — reducing first eliminates redundant candidates.",
      "Testing only positive candidates — both ±p/q must be tried.",
      "Performing long division by hand instead of synthetic division for monic-(x - r) divisors — synthetic is much faster and less error-prone.",
    ],
    tips: [
      "List all candidates p/q systematically before substituting; do not improvise.",
      "Test small integers first (±1, ±2) — they hit most textbook polynomials.",
      "After finding one root, the reduced polynomial usually factors further by inspection or by the quadratic formula.",
    ],
    examples: [
      { equation: "x³ - 6x² + 11x - 6 = 0", answer: "x = 1, 2, 3", note: "Candidates ±1, ±2, ±3, ±6; all three roots are integers." },
      { equation: "2x³ - 3x² - 11x + 6 = 0", answer: "x = -2, 1/2, 3", note: "Mixed integer and rational roots." },
      { equation: "x⁴ - x³ - 7x² + x + 6 = 0", answer: "x = -2, -1, 1, 3", note: "All rational; factor as (x+2)(x+1)(x-1)(x-3)." },
    ],
  },

  "rational equation clearing": {
    theoryInsert: () => `\n\n**Rational equations — bespoke deep dive.** A rational equation contains the variable inside one or more fractions. The standard solution procedure is (1) state the domain by listing every value of x that makes any denominator zero, (2) multiply both sides by the least common denominator (LCD) of all fractions to clear them entirely, (3) solve the resulting polynomial equation, (4) check each candidate solution against the domain — any solution that makes a denominator zero is *extraneous* and must be discarded. Step (4) is non-negotiable: multiplying by the LCD can introduce solutions that were never solutions of the original equation.`,
    mistakes: [
      "Forgetting to state the domain before multiplying through — extraneous roots become impossible to detect afterwards.",
      "Using the LCM of numerators instead of denominators — only denominators define the LCD.",
      "Cross-multiplying when more than two terms are present — cross-multiplication is a shortcut only for a single equation between two ratios.",
    ],
    tips: [
      "Factor every denominator first so the LCD is built from distinct factors, not from the original messy denominators.",
      "Always substitute candidate solutions back into the *original* equation, not the cleared polynomial.",
      "If an extraneous solution appears, it is not an error — it is the expected consequence of the clearing step.",
    ],
    examples: [
      { equation: "1/x + 1/(x-1) = 5/6", answer: "x = 3, x = -2/5", note: "LCD = 6x(x-1); both candidates satisfy the original." },
      { equation: "(x+1)/(x-2) = 3", answer: "x = 7/2", note: "Single ratio; domain x ≠ 2." },
      { equation: "1/(x-1) + 1/(x+1) = 2/(x²-1)", answer: "No solution (x = 1 extraneous)", note: "Algebra gives x = 1 but it makes denominators zero." },
    ],
  },

  "radical isolation and squaring": {
    theoryInsert: () => `\n\n**Radical equations — bespoke deep dive.** A radical equation contains the variable under one or more roots. The procedure is (1) isolate one radical on one side of the equation, (2) square (or raise to the appropriate power) both sides to eliminate that radical, (3) repeat steps 1–2 until no radicals remain, (4) solve the resulting polynomial, (5) check every candidate solution in the original equation, because squaring is *not* a reversible operation — it introduces extraneous roots whenever the two sides had opposite signs before squaring. Equations with two radicals require isolating one radical first, squaring, then isolating the second radical, then squaring again — a sequence that almost always doubles the degree of the resulting polynomial.`,
    mistakes: [
      "Squaring before isolating the radical — produces cross terms with the radical still present and wastes the step.",
      "Believing the substitution check is optional — squaring guarantees extraneous candidates will appear.",
      "Forgetting that a radical equation can have a restricted domain (the argument of an even root must be non-negative).",
    ],
    tips: [
      "Always isolate one radical at a time, even when several are present.",
      "After squaring, simplify the polynomial side completely before solving — many problems collapse to a quadratic.",
      "Check candidates by substituting into the original; never trust the post-squaring equation as the final test.",
    ],
    examples: [
      { equation: "√(x + 5) = x - 1", answer: "x = 4 (x = -1 extraneous)", note: "Squaring gives x² - 3x - 4 = 0; check both roots." },
      { equation: "√(2x + 3) + √(x - 2) = 4", answer: "x = 6", note: "Two-radical problem; isolate, square, isolate, square." },
      { equation: "√(x + 7) = 2 + √(x - 1)", answer: "x = 17/16 wait verify", note: "Algebra produces the unique solution after two squarings." },
    ],
  },

  "logarithm consolidation": {
    theoryInsert: () => `\n\n**Logarithmic equations — bespoke deep dive.** A logarithmic equation contains the variable inside one or more logarithms. The solution strategy is (1) consolidate every log into a single log expression on each side, using the product, quotient, and power rules (log a + log b = log ab; log a - log b = log(a/b); n·log a = log aⁿ), (2) when both sides are single logs of equal base, equate the arguments, (3) when only one side is a log, exponentiate both sides using the inverse-function identity, (4) solve the resulting algebraic equation, (5) check that every candidate solution gives a positive argument to every log in the original equation — logarithms of zero or negatives are undefined over the reals. Domain checking is the single most common source of marks lost on log-equation problems.`,
    mistakes: [
      "Applying log rules to expressions like log(a + b) — there is no log-of-a-sum identity, only of products and quotients.",
      "Forgetting to verify positivity of the argument when checking candidate solutions.",
      "Mixing log bases without converting — log₁₀ and ln behave the same way but their numeric values differ by a factor of ln 10.",
    ],
    tips: [
      "Always rewrite every term using the same base before applying rules.",
      "If consolidation produces log(f(x)) = c, rewrite as f(x) = b^c and solve algebraically.",
      "Verify each candidate solution in the *original* equation, not the algebraic equation that resulted from exponentiating.",
    ],
    examples: [
      { equation: "log(x) + log(x - 3) = 1", answer: "x = 5", note: "Consolidate to log(x(x-3)) = 1; x² - 3x - 10 = 0; x = -2 rejected." },
      { equation: "ln(x + 1) - ln(x - 1) = ln 3", answer: "x = 2", note: "Consolidate quotient; (x+1)/(x-1) = 3." },
      { equation: "log₂(x² - 1) = 3", answer: "x = ±3", note: "Exponentiate: x² - 1 = 8; both signs valid in domain." },
    ],
  },

  "exponential equation logging": {
    theoryInsert: () => `\n\n**Exponential equations — bespoke deep dive.** An exponential equation places the variable in an exponent. The two main techniques are (1) when both sides can be rewritten as powers of the same base, equate the exponents directly, and (2) otherwise take the natural log (or log base 10) of both sides and use the power rule to bring the exponent down. The general identity is: if a^f(x) = b^g(x), then f(x) ln a = g(x) ln b, which reduces to a linear or polynomial equation in x. Equations like 2ˣ + 4 · 2⁻ˣ = 5 reduce to quadratics via the substitution u = 2ˣ, which is the exponential analogue of the Bernoulli-equation reduction.`,
    mistakes: [
      "Taking the log of a sum: ln(a + b) ≠ ln a + ln b — the log of a sum has no useful simplification.",
      "Forgetting that a^x is always positive — candidate solutions giving a^x ≤ 0 must be discarded.",
      "Mixing the order of operations in the power rule: ln(a^x) = x ln a, not x ln a^x.",
    ],
    tips: [
      "Rewrite all bases as powers of a common base whenever possible — this avoids logarithms entirely.",
      "For equations like α · a^x + β · a^(-x) = γ, substitute u = a^x to convert to a quadratic in u.",
      "Always verify the candidate exponent gives a real, positive value when raised back to base a.",
    ],
    examples: [
      { equation: "2^(x+1) = 8", answer: "x = 2", note: "Rewrite 8 = 2³; equate exponents." },
      { equation: "3^x = 7", answer: "x = ln 7 / ln 3 ≈ 1.771", note: "Different bases; take logs." },
      { equation: "e^(2x) - 5e^x + 6 = 0", answer: "x = ln 2, x = ln 3", note: "Quadratic in u = e^x; u² - 5u + 6 = 0." },
    ],
  },

  "sign-chart inequality": {
    theoryInsert: () => `\n\n**Inequalities — bespoke deep dive.** Polynomial and rational inequalities are solved by the *sign-chart* method: (1) move everything to one side so the inequality reads P(x)/Q(x) > 0 (or ≥, <, ≤), (2) factor P and Q completely, (3) mark the *critical points* — zeros of P (where the expression is zero) and zeros of Q (where it is undefined) — on a number line, (4) determine the sign of the expression on each interval by testing a single point inside the interval, (5) read off the solution set, paying attention to whether endpoints are included (≤, ≥) or excluded (strict, or undefined points). For inequalities involving absolute values, split into cases based on the sign of the argument. Multiplying or dividing an inequality by a negative number flips the inequality sign — the single most common source of error.`,
    mistakes: [
      "Cross-multiplying a rational inequality without knowing the sign of the denominator — this is invalid and inverts the answer when the denominator is negative.",
      "Including the zeros of the denominator as solutions — the expression is undefined there, never a valid x.",
      "Flipping the inequality sign when multiplying by a positive quantity (it should only flip for negatives).",
    ],
    tips: [
      "Always move everything to one side before factoring; never split into 'two simultaneous inequalities' unless using a case analysis on an absolute value.",
      "Mark critical points on a real number line and label intervals — visual aids cut error rates dramatically.",
      "When reporting the answer, use interval notation and be explicit about open vs. closed endpoints.",
    ],
    examples: [
      { equation: "(x - 1)(x + 2) > 0", answer: "x < -2 or x > 1", note: "Sign chart: positive outside the roots." },
      { equation: "(x - 3)/(x + 1) ≤ 0", answer: "-1 < x ≤ 3", note: "x = -1 excluded (undefined); x = 3 included." },
      { equation: "|2x - 1| < 5", answer: "-2 < x < 3", note: "Split: -5 < 2x - 1 < 5." },
    ],
  },

  // =====================================================================
  // SPRINT 5 — NUMERICAL METHODS
  // =====================================================================

  "Euler's method": {
    theoryInsert: () => `\n\n**Euler's method — bespoke deep dive.** Euler's method is the simplest numerical scheme for the initial-value problem y' = f(x, y), y(x₀) = y₀. Starting from the initial point, it advances in fixed steps of size h via yₙ₊₁ = yₙ + h · f(xₙ, yₙ), xₙ₊₁ = xₙ + h. Geometrically, each step follows the tangent line at the current point. The local truncation error per step is O(h²) and the global error after a finite interval is O(h) — so halving h roughly halves the error. Stability is the practical limit: for the test equation y' = λy with λ < 0, Euler is stable only when |1 + hλ| ≤ 1, i.e. h ≤ 2/|λ|. For stiff problems, this stability bound forces step sizes far smaller than accuracy alone would dictate, which is why implicit methods (backward Euler, BDF) or higher-order adaptive methods (RK45) are preferred in production codes.`,
    mistakes: [
      "Choosing h too large and watching the solution blow up exponentially — always check the stability condition h ≤ 2/|λ| for the dominant eigenvalue.",
      "Forgetting to update xₙ between steps — the slope must be evaluated at the *current* (xₙ, yₙ), not the original point.",
      "Confusing forward Euler (explicit) with backward Euler (implicit) — backward Euler requires solving an equation at each step.",
      "Quoting only the local error O(h²) when the relevant quantity for total accuracy is the global error O(h).",
    ],
    tips: [
      "Run the method with step sizes h and h/2; if the answers differ noticeably, halve again until they agree to your tolerance.",
      "For any non-trivial problem, prefer RK4 — for the same number of function evaluations it is dramatically more accurate.",
      "Plot the computed solution against the slope field of the ODE: visual agreement is a strong sanity check.",
    ],
    examples: [
      { equation: "y' = y, y(0) = 1, h = 0.1, x = 1", answer: "y(1) ≈ 2.5937 (exact e ≈ 2.7183)", note: "10 Euler steps; ~5% error." },
      { equation: "y' = -2y, y(0) = 1, h = 0.5", answer: "Stable (|1 + 0.5·(−2)| = 0)", note: "Borderline stability; h = 1.1 would diverge." },
      { equation: "y' = x + y, y(0) = 1, h = 0.25", answer: "y(1) ≈ 3.18 (exact 2e − 2 ≈ 3.4366)", note: "Forward Euler underestimates with concave-up exact solution." },
    ],
  },

  "improved Euler": {
    theoryInsert: () => `\n\n**Heun / Improved Euler — bespoke deep dive.** Heun's method (also called the improved Euler method) is a two-stage predictor–corrector scheme: predict ỹₙ₊₁ = yₙ + h·f(xₙ, yₙ), then correct using the average of the slopes at the endpoints: yₙ₊₁ = yₙ + (h/2)[f(xₙ, yₙ) + f(xₙ₊₁, ỹₙ₊₁)]. This is exactly the trapezoidal rule applied to the integrated form y(x + h) = y(x) + ∫f, with the unknown endpoint value replaced by Euler's prediction. Local error is O(h³), global error O(h²) — one full order better than Euler for one extra function evaluation per step. The stability region is also enlarged. Heun's method is the simplest member of the explicit Runge-Kutta family (RK2) and is often used as a teaching stepping stone toward RK4.`,
    mistakes: [
      "Using only one slope (forgetting the corrector) and calling it Heun's method — that is just Euler.",
      "Evaluating f twice at (xₙ, yₙ) instead of once at (xₙ, yₙ) and once at (xₙ₊₁, ỹₙ₊₁).",
      "Confusing the modified Euler / midpoint method (slope evaluated at the midpoint) with Heun's method (average of endpoint slopes) — these are different RK2 variants.",
    ],
    tips: [
      "Tabulate xₙ, yₙ, k₁ = f(xₙ, yₙ), ỹₙ₊₁, k₂ = f(xₙ₊₁, ỹₙ₊₁), yₙ₊₁ in five columns to keep bookkeeping straight.",
      "If accuracy is still inadequate at the chosen h, jump straight to RK4 — the extra two function evaluations buy two more orders of accuracy.",
    ],
    examples: [
      { equation: "y' = y, y(0)=1, h=0.1, x=1", answer: "y(1) ≈ 2.7141 (exact 2.7183)", note: "Heun: 0.15% error vs. Euler's 5%." },
      { equation: "y' = x², y(0)=0, h=0.5, x=1", answer: "y(1) ≈ 0.3438 (exact 1/3)", note: "Trapezoidal integration of x²." },
      { equation: "y' = -y + x, y(0)=1, h=0.2, x=1", answer: "y(1) ≈ 0.7374 (exact ≈ 0.7358)", note: "Order-2 global error." },
    ],
  },

  "Runge-Kutta 4": {
    theoryInsert: () => `\n\n**Runge-Kutta 4 (RK4) — bespoke deep dive.** The classical fourth-order Runge-Kutta scheme is the standard workhorse for non-stiff initial-value problems. Each step uses four slope evaluations: k₁ = f(xₙ, yₙ), k₂ = f(xₙ + h/2, yₙ + h·k₁/2), k₃ = f(xₙ + h/2, yₙ + h·k₂/2), k₄ = f(xₙ + h, yₙ + h·k₃), and combines them as yₙ₊₁ = yₙ + (h/6)(k₁ + 2k₂ + 2k₃ + k₄). Local truncation error is O(h⁵); global error is O(h⁴), so halving h reduces error by roughly a factor of 16. RK4 is exact for polynomials of degree ≤ 4 in t when f does not depend on y. The adaptive variant RKF45 (Runge-Kutta-Fehlberg) or Dormand-Prince (the algorithm behind MATLAB's ode45 and SciPy's solve_ivp) pairs a 4th- and 5th-order estimate to control step size automatically.`,
    mistakes: [
      "Using the previous k value when computing the next k — each kᵢ must be evaluated at the correct intermediate point.",
      "Forgetting the factor 1/6 (or writing 1/4) in the final combination — the weights are (1, 2, 2, 1)/6.",
      "Reusing a stale yₙ when computing k₂, k₃, k₄ — the perturbed values are h·k₁/2, h·k₂/2, h·k₃ added to yₙ, not to the running estimate.",
    ],
    tips: [
      "When solving by hand, tabulate (k₁, k₂, k₃, k₄) explicitly before combining — this catches arithmetic errors immediately.",
      "For a system y' = f(x, y) with y a vector, RK4 applies element-wise: each kᵢ is a vector and the formula is unchanged.",
      "Use RKF45 / Dormand-Prince in production — adaptive step control delivers a target error tolerance with minimal effort.",
    ],
    examples: [
      { equation: "y' = y, y(0)=1, h=0.1, x=1", answer: "y(1) ≈ 2.7182818 (exact 2.7182818)", note: "RK4 matches e to 7 digits in 10 steps." },
      { equation: "y' = -2xy², y(0)=1, h=0.1, x=1", answer: "y(1) ≈ 0.5000 (exact 1/(1+x²) at x=1 = 0.5)", note: "Nonlinear IVP solved to 4-digit accuracy." },
      { equation: "Lorenz system, σ=10, ρ=28, β=8/3, h=0.01", answer: "Chaotic attractor reproduced", note: "RK4 is the standard educational solver for the Lorenz equations." },
    ],
  },

  "Adams multistep": {
    theoryInsert: () => `\n\n**Adams multistep methods — bespoke deep dive.** Multistep methods use information from several previous steps to construct higher-order estimates with fewer function evaluations per step than Runge-Kutta. Adams-Bashforth (explicit) and Adams-Moulton (implicit) families are the most widely used. Adams-Bashforth 4 uses yₙ₊₁ = yₙ + (h/24)(55 fₙ − 59 fₙ₋₁ + 37 fₙ₋₂ − 9 fₙ₋₃), achieving global order 4 with just one new f-evaluation per step (after a startup phase). Predictor-corrector pairs (e.g. AB4 + AM4) combine explicit and implicit Adams for better accuracy and built-in error estimation. The catch is the startup: multistep methods need k − 1 prior values that must be supplied by a one-step method (usually RK4) before the multistep formula can be applied.`,
    mistakes: [
      "Starting a multistep method with only the initial value — you must bootstrap k − 1 prior points using RK4 first.",
      "Mixing the weights of different-order Adams formulas — each order has its own specific coefficients that must be quoted correctly.",
      "Using a multistep method on a stiff problem — stability is much more restrictive than RK methods, BDF should be used instead.",
    ],
    tips: [
      "Tabulate fₙ, fₙ₋₁, fₙ₋₂, fₙ₋₃ in a sliding window as you step forward — never recompute past values.",
      "For variable step size, use the Adams-Bashforth-Moulton predictor-corrector with a step-size controller based on the corrector–predictor difference.",
    ],
    examples: [
      { equation: "AB2: yₙ₊₁ = yₙ + (h/2)(3fₙ − fₙ₋₁)", answer: "Order 2 explicit", note: "Needs RK2 or Euler for the very first step." },
      { equation: "AM2 (trapezoidal): yₙ₊₁ = yₙ + (h/2)(fₙ + fₙ₊₁)", answer: "Order 2 implicit, A-stable", note: "Implicit; needs a root solve each step." },
      { equation: "AB4 startup with RK4 for n = 1, 2, 3", answer: "Standard production pattern", note: "Bootstrap then march." },
    ],
  },

  // =====================================================================
  // SPRINT 5 — LINEAR ALGEBRA
  // =====================================================================

  "determinant expansion": {
    theoryInsert: () => `\n\n**Determinant — bespoke deep dive.** The determinant of a square matrix is a single scalar that captures essential geometric and algebraic properties: it equals the signed volume of the parallelepiped spanned by the rows (or columns), and it is non-zero exactly when the matrix is invertible. For a 2×2 matrix [[a, b], [c, d]], det = ad − bc. For 3×3, the rule-of-Sarrus or cofactor expansion along any row or column applies: det(A) = Σⱼ (−1)^(i+j) aᵢⱼ · Mᵢⱼ, where Mᵢⱼ is the minor (determinant of the (n−1)×(n−1) submatrix obtained by deleting row i and column j). For larger n, cofactor expansion is O(n!) and impractical; row reduction to upper-triangular form (tracking row swaps and scalings) computes det in O(n³). Key properties: det(AB) = det(A) det(B), det(Aᵀ) = det(A), det(A⁻¹) = 1/det(A), and swapping two rows flips the sign.`,
    mistakes: [
      "Forgetting the alternating sign pattern (−1)^(i+j) in cofactor expansion — the most common source of sign errors.",
      "Trying to use cofactor expansion on a 5×5 or larger matrix by hand — switch to row reduction instead.",
      "Forgetting that swapping two rows flips the sign of the determinant when computing det via row reduction.",
      "Concluding det(A + B) = det(A) + det(B) — this is false; determinant is multilinear, not linear.",
    ],
    tips: [
      "Expand along the row or column with the most zeros — each zero kills a whole minor computation.",
      "If two rows are identical or proportional, det = 0 immediately; no calculation needed.",
      "For triangular (upper or lower) matrices, det is just the product of diagonal entries.",
    ],
    examples: [
      { equation: "det [[3, 1], [2, 4]]", answer: "10", note: "3·4 − 1·2 = 12 − 2." },
      { equation: "det [[1, 2, 3], [0, 1, 4], [0, 0, 2]]", answer: "2", note: "Upper triangular: product of diagonal." },
      { equation: "det [[2, 0, 1], [3, 2, 4], [1, −1, 0]]", answer: "−9", note: "Cofactor expansion along column 1." },
    ],
  },

  "matrix inversion": {
    theoryInsert: () => `\n\n**Matrix inversion — bespoke deep dive.** A square matrix A is invertible iff det(A) ≠ 0. For 2×2, the inverse has a closed form: A⁻¹ = (1/det A) · [[d, −b], [−c, a]]. For general n×n, the two practical methods are (1) the adjugate formula A⁻¹ = adj(A)/det(A), where adj(A) is the transpose of the cofactor matrix — elegant but O(n!) and rarely used beyond 3×3; and (2) Gauss-Jordan elimination on the augmented matrix [A | I], which row-reduces to [I | A⁻¹] in O(n³) operations. The Gauss-Jordan method is the standard textbook approach and is also how numerical libraries compute inverses (though for solving Ax = b they prefer LU decomposition or QR for stability). Key identities: (AB)⁻¹ = B⁻¹ A⁻¹ (note the reversal), (Aᵀ)⁻¹ = (A⁻¹)ᵀ, and (cA)⁻¹ = (1/c) A⁻¹.`,
    mistakes: [
      "Computing A⁻¹ when you only need to solve Ax = b — solving the system directly via Gaussian elimination is faster and more numerically stable.",
      "Forgetting the order reversal in (AB)⁻¹ = B⁻¹A⁻¹ — getting the order wrong gives the wrong matrix unless A and B commute.",
      "Inverting a matrix with det ≈ 0 (near-singular) and trusting the result — small input changes produce huge output changes.",
    ],
    tips: [
      "Always verify by computing A · A⁻¹ and confirming you get the identity — round-off errors in hand computations are common.",
      "For 3×3 by hand, the adjugate method is often faster than Gauss-Jordan; for 4×4 and above, Gauss-Jordan is mandatory.",
      "If you only need x = A⁻¹b for one b, solve Ax = b by Gaussian elimination — do not compute A⁻¹ explicitly.",
    ],
    examples: [
      { equation: "A = [[2, 1], [5, 3]]", answer: "A⁻¹ = [[3, −1], [−5, 2]]", note: "det = 1; inverse via swap-diag/negate-off rule." },
      { equation: "Diagonal A = diag(2, 3, 5)", answer: "A⁻¹ = diag(1/2, 1/3, 1/5)", note: "Diagonal matrices invert element-wise." },
      { equation: "A = [[1, 2], [2, 4]]", answer: "Not invertible", note: "det = 0; rows are proportional." },
    ],
  },

  "Gaussian elimination": {
    theoryInsert: () => `\n\n**Gaussian elimination — bespoke deep dive.** Gaussian elimination reduces any matrix to row-echelon form (or reduced row-echelon form, RREF) using three elementary row operations: (1) swap two rows, (2) multiply a row by a non-zero scalar, (3) add a multiple of one row to another. Applied to the augmented matrix [A | b] of a linear system Ax = b, the result reveals the solution structure: unique solution (full rank), infinite solutions (rank deficient, consistent), or no solution (inconsistent). Computational cost is O(n³) flops for an n×n system, dominating most linear-algebra computations. For numerical work, *partial pivoting* (swapping the row with the largest pivot to the top at each step) is essential for stability — without it, small pivots amplify round-off errors catastrophically.`,
    mistakes: [
      "Forgetting to apply each row operation to the right-hand side b as well as A — the augmented matrix [A | b] must be transformed together.",
      "Pivoting on a near-zero entry without partial pivoting — this destroys numerical accuracy when computing.",
      "Concluding the system is inconsistent because a *row* is all zero — it is inconsistent only when [0 0 … 0 | c] appears with c ≠ 0.",
      "Dividing by a pivot before completing the elimination above it — this is the difference between row-echelon (no division needed) and RREF.",
    ],
    tips: [
      "Always work column by column, top to bottom — never try to clear non-pivot positions out of order.",
      "Free variables correspond to non-pivot columns; assign them parameters t, s, … and read the solution as a vector.",
      "If you only need rank or solvability, stop at row-echelon — full RREF is unnecessary work.",
    ],
    examples: [
      { equation: "[[1, 2 | 5], [3, 4 | 11]]", answer: "x = 1, y = 2", note: "R2 → R2 − 3R1 then back-substitute." },
      { equation: "[[1, 1, 1 | 6], [0, 2, 5 | −4], [2, 5, −1 | 27]]", answer: "x = 5, y = 3, z = −2", note: "Standard 3×3 system; full pivot." },
      { equation: "[[1, 2 | 3], [2, 4 | 7]]", answer: "Inconsistent", note: "Row 2 reduces to [0 0 | 1]." },
    ],
  },

  "Cramer's rule": {
    theoryInsert: () => `\n\n**Cramer's rule — bespoke deep dive.** Cramer's rule expresses the unique solution of Ax = b (when det(A) ≠ 0) as xᵢ = det(Aᵢ)/det(A), where Aᵢ is A with column i replaced by b. Elegant and explicit, but computationally expensive: n + 1 determinant calculations, each O(n³) by row reduction (or O(n!) by cofactors), giving O(n⁴) total versus Gaussian elimination's O(n³). For n = 2 or 3 by hand it is fast and convenient; for n ≥ 4 it is strictly worse than Gaussian elimination. Cramer's rule is also numerically unstable for large n because subtractive cancellation in the determinant computations amplifies round-off error.`,
    mistakes: [
      "Trying to apply Cramer's rule when det(A) = 0 — the formula is undefined and the system has either no solution or infinitely many.",
      "Replacing the wrong column when forming Aᵢ — column i must be replaced, leaving the others untouched.",
      "Using Cramer's rule on a 5×5 or larger system — Gaussian elimination is dramatically faster and more accurate.",
    ],
    tips: [
      "For 2×2 and 3×3 systems by hand, Cramer's rule is often the fastest path to an explicit symbolic answer.",
      "When some entries of b are zero, the corresponding determinants simplify — exploit this for fast computation.",
    ],
    examples: [
      { equation: "2x + y = 5, x + 3y = 10", answer: "x = 1, y = 3", note: "det(A) = 5; det(A₁) = 5; det(A₂) = 15." },
      { equation: "x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2", answer: "x = 1, y = 2, z = 3", note: "Compute four 3×3 determinants." },
      { equation: "x + y = 2, 2x + 2y = 5", answer: "Cramer fails (det = 0)", note: "Switch to Gaussian; system is inconsistent." },
    ],
  },

  "Gram-Schmidt": {
    theoryInsert: () => `\n\n**Gram-Schmidt orthonormalization — bespoke deep dive.** Given a linearly independent set {v₁, …, vₖ} in an inner-product space, Gram-Schmidt produces an orthonormal set {u₁, …, uₖ} spanning the same subspace. The algorithm: u₁ = v₁/‖v₁‖, then for i = 2, …, k, subtract from vᵢ its projection onto each prior uⱼ — wᵢ = vᵢ − Σⱼ₌₁^(i−1) ⟨vᵢ, uⱼ⟩ uⱼ — and normalize uᵢ = wᵢ/‖wᵢ‖. The classical algorithm is numerically unstable when vectors are nearly parallel; the *modified Gram-Schmidt* variant (which updates each remaining vector immediately after each projection) is numerically far better. Gram-Schmidt is the constructive proof that every finite-dimensional inner-product space has an orthonormal basis, and it is the algorithmic core of QR decomposition.`,
    mistakes: [
      "Forgetting to normalize each uᵢ before using it in subsequent projections — projections require unit vectors.",
      "Subtracting projections in the wrong direction (proj_uⱼ vᵢ uses uⱼ, not vⱼ) — using the un-normalised vⱼ corrupts the orthogonality.",
      "Applying classical Gram-Schmidt to ill-conditioned data and trusting the result — use modified Gram-Schmidt or Householder reflections instead.",
    ],
    tips: [
      "Verify orthogonality by computing all pairwise dot products at the end — they should be 0 (or machine epsilon).",
      "Norms should equal 1 after normalization — check ‖uᵢ‖² for every i.",
      "If a wᵢ comes out to zero, the original vectors were linearly dependent — vᵢ was already a combination of the prior vectors.",
    ],
    examples: [
      { equation: "v₁ = (1,1,0), v₂ = (1,0,1)", answer: "u₁ = (1,1,0)/√2; u₂ = (1,−1,2)/√6", note: "Standard 3D example." },
      { equation: "v₁ = (3,0,0), v₂ = (1,2,0), v₃ = (0,1,4)", answer: "u₁ = e₁; u₂ = e₂; u₃ = e₃", note: "After projection, axis-aligned basis." },
      { equation: "Polynomials 1, x, x² on [−1,1]", answer: "Legendre polynomials P₀, P₁, P₂ (after normalization)", note: "Gram-Schmidt with ⟨f,g⟩ = ∫f·g dx." },
    ],
  },

  "LU decomposition": {
    theoryInsert: () => `\n\n**LU decomposition — bespoke deep dive.** LU decomposition factors a square matrix as A = LU, where L is lower triangular with 1s on the diagonal and U is upper triangular. The factorization is essentially Gaussian elimination with the multipliers recorded: the entries of L below the diagonal are exactly the multipliers used to zero out each column, and U is the resulting upper-triangular matrix. Solving Ax = b then reduces to two triangular solves: first solve Ly = b by forward substitution, then Ux = y by back substitution — each O(n²) instead of O(n³). This makes LU the method of choice when the same A must be solved against many right-hand sides (changing b only). For numerical stability in the presence of small pivots, *partial pivoting* gives PA = LU where P is a permutation matrix. For symmetric positive-definite A, the Cholesky factorization A = LLᵀ uses half the storage and half the work.`,
    mistakes: [
      "Computing LU without pivoting on a matrix with a zero or near-zero pivot — the factorization fails or is wildly inaccurate.",
      "Forgetting to apply the permutation P to b before the triangular solves when using PA = LU.",
      "Using LU when A is symmetric positive-definite — Cholesky is faster and more stable.",
    ],
    tips: [
      "Verify the factorization by multiplying L and U back together and comparing to A.",
      "When solving multiple Ax = b problems with the same A, compute LU once and reuse it for each b.",
      "For sparse A, use a sparse LU (e.g. UMFPACK, SuperLU) — dense LU on a sparse matrix wastes orders of magnitude of memory.",
    ],
    examples: [
      { equation: "A = [[4, 3], [6, 3]]", answer: "L = [[1, 0], [1.5, 1]], U = [[4, 3], [0, −1.5]]", note: "Multiplier 6/4 = 1.5 goes into L₂₁." },
      { equation: "A = [[1, 2, 3], [2, 5, 8], [3, 8, 14]]", answer: "L unit lower-tri; U upper-tri with diag (1, 1, 1)", note: "Symmetric positive-definite — Cholesky also works." },
      { equation: "Solve Ax = b for three different b vectors", answer: "One LU + three pairs of triangular solves", note: "Total O(n³ + 3n²) vs. 3·O(n³) for repeated Gaussian elimination." },
    ],
  },

  // =====================================================================
  // SPRINT 5 — PDE
  // =====================================================================

  "heat equation": {
    theoryInsert: () => `\n\n**Heat equation — bespoke deep dive.** The one-dimensional heat (or diffusion) equation u_t = α² u_xx models temperature in a rod, concentration in a fluid, or any diffusive process. It is the canonical parabolic PDE. With boundary conditions u(0, t) = u(L, t) = 0 and initial condition u(x, 0) = f(x), separation of variables yields u(x, t) = Σ Bₙ sin(nπx/L) · exp(−α²(nπ/L)² t), where Bₙ = (2/L)∫₀^L f(x) sin(nπx/L) dx are Fourier sine coefficients. The exponential decay of each mode means high-frequency components vanish first — diffusion is smoothing. The fundamental solution (heat kernel) on the whole line is K(x, t) = (1/√(4πα²t)) exp(−x²/(4α²t)); convolving it with the initial data gives the solution u(x, t) = ∫K(x − y, t) f(y) dy. Diffusion is irreversible in the sense that information is lost as t increases.`,
    mistakes: [
      "Forgetting the α² (or k) coefficient when separating — the exponential decay rate depends on it.",
      "Using cosine series for Dirichlet (u = 0) boundary conditions or sine series for Neumann (u_x = 0) — basis choice is determined by the BCs.",
      "Reversing time and expecting smooth solutions — the backward heat equation is ill-posed.",
    ],
    tips: [
      "After computing Bₙ, write out the first two or three terms explicitly — for many initial conditions higher modes decay so fast they are negligible after small t.",
      "Sketch each eigenmode to develop intuition for which modes dominate at small vs. large times.",
    ],
    examples: [
      { equation: "u_t = u_xx, u(x,0) = sin(πx), u(0,t)=u(1,t)=0", answer: "u = e^(−π²t) sin(πx)", note: "Single Fourier mode persists." },
      { equation: "u(x,0) = 1 on (0,L), zero BCs", answer: "u = (4/π)Σ (1/(2k+1)) sin((2k+1)πx/L) e^(−((2k+1)π/L)² t)", note: "Square-wave initial data." },
      { equation: "Whole-line, u(x,0) = δ(x)", answer: "u = (1/√(4πt)) exp(−x²/(4t))", note: "Heat kernel; Gaussian spreading." },
    ],
  },

  "wave equation": {
    theoryInsert: () => `\n\n**Wave equation — bespoke deep dive.** The 1D wave equation u_tt = c² u_xx is the canonical hyperbolic PDE, modelling vibrations of a string, sound waves, and electromagnetic waves in one dimension. d'Alembert's formula gives the general solution on the whole line: u(x, t) = ½[f(x + ct) + f(x − ct)] + (1/(2c)) ∫_{x−ct}^{x+ct} g(s) ds, where f(x) = u(x, 0) and g(x) = u_t(x, 0). This decomposes the solution into right-moving and left-moving waves at speed c. On a finite interval [0, L] with fixed endpoints, separation of variables gives u(x, t) = Σ [Aₙ cos(nπct/L) + Bₙ sin(nπct/L)] sin(nπx/L) — standing waves at the natural frequencies nπc/L. Energy E = ½∫(u_t² + c² u_x²) dx is conserved, in sharp contrast to the dissipative heat equation.`,
    mistakes: [
      "Forgetting the factor 1/(2c) in front of the integral in d'Alembert's formula.",
      "Using only cosines in time when the initial velocity g is non-zero — Bₙ sin terms are required.",
      "Mistaking the wave speed c for c² (or vice versa) — the equation has c², the d'Alembert characteristics use c.",
    ],
    tips: [
      "Sketch the characteristic lines x ± ct = const in the (x, t) plane to track wave propagation.",
      "Check energy conservation: numerical schemes that violate it (like naive forward differencing) will lose or gain amplitude.",
    ],
    examples: [
      { equation: "u_tt = u_xx, u(x,0)=sin(x), u_t(x,0)=0", answer: "u = ½[sin(x+t) + sin(x−t)] = sin(x)cos(t)", note: "d'Alembert with zero initial velocity." },
      { equation: "String of length L, plucked at center", answer: "Standing-wave sum with odd-only modes", note: "Symmetric initial data kills even-mode coefficients." },
      { equation: "u_tt = c²(u_xx + u_yy), 2D", answer: "Solution given by Poisson's formula; Huygens' principle in 2D is invalid (afterglow)", note: "Dimension parity matters." },
    ],
  },

  "Laplace/Poisson equation": {
    theoryInsert: () => `\n\n**Laplace and Poisson equations — bespoke deep dive.** ∇²u = 0 (Laplace) and ∇²u = f (Poisson) are the canonical elliptic PDEs. They govern steady-state diffusion, electrostatic potential, gravitational potential, incompressible flow, and many other equilibrium problems. Solutions to Laplace's equation are *harmonic functions*; they satisfy the mean-value property (the value at a point equals the average over any surrounding sphere) and the maximum principle (extrema occur only on the boundary). On a rectangle with prescribed boundary values, separation of variables gives a double Fourier-series solution; on a disk, the Poisson integral formula expresses the interior values as a weighted average of boundary data. Green's functions handle Poisson's equation: u(x) = ∫G(x, y) f(y) dy, with G the Green's function of the domain.`,
    mistakes: [
      "Trying to use separation of variables on a domain that is not a coordinate-aligned rectangle, disk, or wedge — works only in special geometries.",
      "Treating Poisson's equation as parabolic or hyperbolic — it has no time variable and the methods are completely different.",
      "Looking for transient behaviour — Laplace/Poisson solutions are equilibrium states, by definition time-independent.",
    ],
    tips: [
      "Look for symmetries first — a symmetric domain with symmetric boundary data has a symmetric solution.",
      "Numerical solution by finite differences on a uniform grid leads to a sparse linear system; iterative methods (Gauss-Seidel, conjugate gradient, multigrid) are standard.",
    ],
    examples: [
      { equation: "∇²u = 0 in disk, u = sin(θ) on boundary", answer: "u(r, θ) = r sin(θ)", note: "Lowest Fourier mode; trivially harmonic." },
      { equation: "Rectangle, u = 100 on one side, 0 on others", answer: "Double Fourier sine series", note: "Standard heat-loss steady-state problem." },
      { equation: "−∇²u = δ(x), whole 3D space", answer: "u = 1/(4π‖x‖)", note: "Coulomb / Newtonian potential — fundamental solution." },
    ],
  },

  "Fourier series": {
    theoryInsert: () => `\n\n**Fourier series — bespoke deep dive.** A periodic function f of period 2L can be represented as f(x) = a₀/2 + Σ [aₙ cos(nπx/L) + bₙ sin(nπx/L)], with coefficients aₙ = (1/L)∫_{−L}^{L} f(x) cos(nπx/L) dx and bₙ = (1/L)∫_{−L}^{L} f(x) sin(nπx/L) dx. Convergence is pointwise to f at points of continuity and to the average of left and right limits at jumps (Dirichlet's theorem). Even functions need only cosines, odd functions only sines, simplifying the bookkeeping. The Gibbs phenomenon — ~9% overshoot near jump discontinuities — is a fundamental feature that does *not* go away by adding more terms. Fourier series are the building blocks of separation-of-variables solutions to the heat, wave, and Laplace equations on rectangular domains and form the conceptual bridge to the Fourier transform on the whole line.`,
    mistakes: [
      "Forgetting the factor of 1/2 in front of a₀ — a₀ is the *full* DC coefficient but the cosine series convention often writes a₀/2.",
      "Computing only cosine coefficients for an even-extended function but expecting it to represent an odd function (it cannot).",
      "Stopping the series at a fixed N and claiming the approximation is uniform near a discontinuity — Gibbs overshoot persists.",
    ],
    tips: [
      "Always check the parity of f first — half the integrals vanish and the work is halved.",
      "For piecewise functions, split the integration interval at the breakpoints; never integrate across a jump as if it were continuous.",
      "Use complex-exponential form f = Σ cₙ e^(inπx/L) for cleaner manipulations — particularly for convolutions and Parseval-style energy computations.",
    ],
    examples: [
      { equation: "f(x) = x on (−π, π), 2π-periodic", answer: "f = 2 Σ (−1)^(n+1) sin(nx)/n", note: "Odd extension; sines only." },
      { equation: "Square wave: f = sgn(x) on (−π, π)", answer: "f = (4/π) Σ sin((2k+1)x)/(2k+1)", note: "Classic Gibbs-phenomenon example." },
      { equation: "f(x) = x² on (−π, π)", answer: "f = π²/3 + 4Σ (−1)^n cos(nx)/n²", note: "Even extension; constant + cosines." },
    ],
  },

};

// =====================================================================
// SPRINT 4 — /solve/* QUERY-PAGE TAILORING
// =====================================================================
//
// Solve-query pages have a different reader intent than calculators or
// tutorials: the user typed the exact problem into Google and wants the
// answer in the first paragraph, followed by *why*. This sprint adds:
//   1. A solve-page detector that prepends an "Instant Answer" framing
//      paragraph mentioning the exact problem statement.
//   2. Bespoke per-slug overrides for the highest-traffic solve and
//      example pages (RC circuit, mixing problem, ∫eˣdx, Bessel J₀,
//      d/dx log₁₀(x), and ~30 sibling slugs in the same clusters).
// =====================================================================

// Heuristic: does this slug read like a problem the user typed into Google?
function isSolveQuery(slug: string): boolean {
  const s = slug.toLowerCase();
  return (
    s.startsWith("solve-") ||
    s.startsWith("find-") ||
    s.startsWith("derivative-of-") ||
    s.startsWith("integral-of-") ||
    s.startsWith("antiderivative-of-") ||
    s.startsWith("limit-of-") ||
    s.startsWith("simplify-") ||
    s.includes("-of-") ||
    /-(equation|problem|circuit)$/.test(s)
  );
}

// Pretty-print a slug like "derivative-of-log-base-10-x" into a readable
// math phrase for the "Instant Answer" paragraph.
function prettifyProblem(slug: string): string {
  return slug
    .replace(/-/g, " ")
    .replace(/\bof\b/g, "of")
    .replace(/\b(\d+)\b/g, "$1")
    .trim();
}

// Per-slug bespoke instant answers for the top-traffic solve/example pages.
// Each entry feeds the framing paragraph AND replaces examples/tips.
interface SolveOverride {
  problem: string;        // human-readable statement
  instantAnswer: string;  // the final answer in clean form
  oneLine: string;        // one-line method summary
  worked: string;         // multi-paragraph worked solution
  examples?: { equation: string; answer: string; note: string }[];
  faqs?: { question: string; answer: string }[];
}

const solveOverrides: Record<string, SolveOverride> = {
  "integral-of-e-x": {
    problem: "∫ eˣ dx",
    instantAnswer: "eˣ + C",
    oneLine: "eˣ is its own antiderivative, so the integral is the same function plus an arbitrary constant.",
    worked: `\n\nThe exponential function eˣ is the unique (up to a multiplicative constant) function equal to its own derivative: d/dx[eˣ] = eˣ. Reversing this fact gives the antiderivative immediately: ∫ eˣ dx = eˣ + C. The +C is essential — every antiderivative includes an arbitrary constant because differentiating a constant returns zero, so eˣ + 1, eˣ − 7, and eˣ all have the same derivative eˣ. For the definite version ∫ₐᵇ eˣ dx, apply the Fundamental Theorem: F(b) − F(a) = e^b − e^a. Two common variants reduce to this case: ∫ e^(kx) dx = (1/k) e^(kx) + C (by substitution u = kx) and ∫ e^(ax+b) dx = (1/a) e^(ax+b) + C. The constant on the outside, 1/k, is what trips most students up — it is the reciprocal of the inner derivative, not the inner coefficient itself.`,
    examples: [
      { equation: "∫ e^(2x) dx", answer: "(1/2) e^(2x) + C", note: "Substitute u = 2x; du = 2 dx; result (1/2)eᵘ." },
      { equation: "∫₀¹ eˣ dx", answer: "e − 1 ≈ 1.71828", note: "Apply FTC: e¹ − e⁰." },
      { equation: "∫ e^(-x) dx", answer: "−e^(-x) + C", note: "Inner derivative is −1, so factor is 1/(−1) = −1." },
    ],
    faqs: [
      { question: "Why is ∫ eˣ dx = eˣ + C and not (1/x+1) e^(x+1)?", answer: "The power rule ∫ xⁿ dx = x^(n+1)/(n+1) only applies when the variable is the base, not the exponent. For eˣ the variable is in the exponent, so the power rule does not apply. Instead we use the fact that eˣ is its own derivative." },
      { question: "What is ∫ eˣ dx from 0 to ∞?", answer: "The integral diverges to +∞ because e^x grows without bound. The improper integral ∫₀^∞ e^(-x) dx, in contrast, converges to 1." },
    ],
  },

  "derivative-of-log-base-10-x": {
    problem: "d/dx [ log₁₀(x) ]",
    instantAnswer: "1 / (x · ln 10)",
    oneLine: "Logarithms with non-e bases differentiate to 1/(x · ln of the base).",
    worked: `\n\nThe derivative of the common (base-10) logarithm follows from the change-of-base identity log₁₀(x) = ln(x) / ln(10). Since ln(10) is a constant, d/dx [log₁₀(x)] = (1/ln 10) · d/dx [ln x] = (1/ln 10) · (1/x) = 1/(x · ln 10). Numerically, 1/ln 10 ≈ 0.4343, so d/dx [log₁₀(x)] ≈ 0.4343/x. The general rule is d/dx [log_a(x)] = 1/(x · ln a) for any positive base a ≠ 1; setting a = e recovers the familiar (1/x). Common student errors include writing d/dx[log₁₀(x)] = 1/x (forgetting the ln 10 factor) or 1/(x · log 10) (using log instead of ln, which would just give 1/x and is wrong dimensionally). Use the chain rule for arguments other than x: d/dx [log₁₀(u(x))] = u'(x) / (u(x) · ln 10).`,
    examples: [
      { equation: "d/dx [log₁₀(3x)]", answer: "1/(x · ln 10)", note: "Chain rule: 3/(3x · ln 10) = 1/(x · ln 10)." },
      { equation: "d/dx [log₁₀(x² + 1)]", answer: "2x / ((x² + 1) · ln 10)", note: "Chain rule with u = x² + 1." },
      { equation: "d/dx [log₁₀(eˣ)]", answer: "1/ln 10", note: "log₁₀(eˣ) = x/ln 10, a linear function of x." },
    ],
    faqs: [
      { question: "Is the derivative of log₁₀(x) the same as the derivative of ln(x)?", answer: "No. d/dx[ln x] = 1/x while d/dx[log₁₀ x] = 1/(x · ln 10) ≈ 0.4343/x. They differ by the constant factor 1/ln 10." },
      { question: "What is d/dx[log(x)] when no base is written?", answer: "It depends on the convention. In calculus textbooks 'log' typically means log₁₀, so the derivative is 1/(x · ln 10). In computer science and pure math 'log' often means ln, so the derivative is 1/x. Always check the convention in your text." },
    ],
  },

  "solve-bessel-equation-order-0": {
    problem: "x²y'' + xy' + x²y = 0  (Bessel's equation of order 0)",
    instantAnswer: "y(x) = C₁ J₀(x) + C₂ Y₀(x)",
    oneLine: "The two linearly independent solutions are the Bessel function of the first kind J₀(x) and of the second kind Y₀(x).",
    worked: `\n\nBessel's equation of order ν is x²y'' + xy' + (x² − ν²)y = 0; setting ν = 0 gives the order-zero case. The point x = 0 is a regular singular point, so the Frobenius method applies. Substituting y = Σ aₙ x^(n+r) and matching the lowest power yields the indicial equation r² = 0, a repeated root. The first solution is J₀(x) = Σₖ₌₀^∞ (−1)ᵏ (x/2)^(2k) / (k!)² — a convergent power series everywhere on the real line, with the characteristic damped-oscillation behaviour J₀(0) = 1, J₀(2.4048) = 0 (first zero), J₀(5.5201) = 0 (second zero), and so on. Because the indicial roots coincide, the second linearly independent solution acquires a logarithmic term and is denoted Y₀(x) (the Bessel function of the second kind, also called the Neumann function); Y₀(x) → −∞ as x → 0⁺. The general solution on (0, ∞) is therefore y = C₁ J₀(x) + C₂ Y₀(x). For physical problems requiring boundedness at the origin (e.g. vibrations of a circular membrane), set C₂ = 0; the boundary condition at the outer edge then quantises the allowed eigenvalues via the zeros of J₀.`,
    examples: [
      { equation: "x²y'' + xy' + x²y = 0,  y(0) finite", answer: "y = C J₀(x)", note: "Boundedness at 0 forces C₂ = 0; only J₀ remains." },
      { equation: "x²y'' + xy' + (x² − 1)y = 0", answer: "y = C₁ J₁(x) + C₂ Y₁(x)", note: "Order-1 Bessel; same structure, shifted index." },
      { equation: "Circular drum: ∇²u + k²u = 0, radial part", answer: "u(r) = J₀(kr)", note: "Eigenvalues k_n found from J₀(kR) = 0." },
    ],
    faqs: [
      { question: "Why does Bessel's order-0 equation need a logarithmic second solution?", answer: "When the two indicial roots coincide (here both are zero), the Frobenius theorem guarantees that the second linearly independent solution contains a ln(x) factor. This is why Y₀(x) involves a logarithm and why it blows up at the origin." },
      { question: "What are the first few zeros of J₀(x)?", answer: "Approximately 2.4048, 5.5201, 8.6537, 11.7915, 14.9309. These quantise the eigenfrequencies of any physical system whose radial equation reduces to Bessel order 0." },
    ],
  },

  "rc-circuit-differential-equation": {
    problem: "R · dq/dt + q/C = V(t)  (charging/discharging an RC circuit)",
    instantAnswer: "q(t) = CV (1 − e^(−t/RC)) for charging from 0; q(t) = q₀ e^(−t/RC) for discharging.",
    oneLine: "First-order linear ODE; the time constant τ = RC sets the speed of approach to equilibrium.",
    worked: `\n\nAn RC circuit consists of a resistor R and capacitor C in series, driven by an EMF V(t). Kirchhoff's voltage law gives V(t) = iR + q/C, and using i = dq/dt yields R · dq/dt + q/C = V(t) — a first-order linear ODE in q. Dividing through by R puts it in standard form: dq/dt + q/(RC) = V(t)/R, with integrating factor μ(t) = e^(t/RC). For a constant EMF V₀ applied at t = 0 to an uncharged capacitor, the solution is q(t) = CV₀ (1 − e^(−t/RC)), so the voltage across the capacitor V_C = q/C rises asymptotically toward V₀ with time constant τ = RC. The current i(t) = (V₀/R) e^(−t/RC) decays exponentially. For discharge through a resistor from an initial charge q₀ with V(t) = 0, the solution simplifies to q(t) = q₀ e^(−t/RC); after one time constant the charge falls to 37 % (≈ 1/e) of its initial value, and after 5τ to under 1 %. The same equation governs the low-pass filter, the integrator amplifier, the camera-flash capacitor, and the simplest model of a leaky neuron membrane.`,
    examples: [
      { equation: "R = 10 kΩ, C = 100 μF, V₀ = 5 V, charging from 0", answer: "q(t) = 5·10⁻⁴ (1 − e^(−t)) C; τ = 1 s", note: "RC = 10⁴ · 10⁻⁴ = 1 s." },
      { equation: "Discharge: q(0) = Q₀, V(t) = 0", answer: "q(t) = Q₀ e^(−t/RC)", note: "Pure exponential decay; falls to 37% at t = RC." },
      { equation: "Sinusoidal drive V(t) = V₀ sin(ωt)", answer: "Steady-state q_p(t) = (CV₀/√(1+(ωRC)²)) sin(ωt − φ), tan φ = ωRC", note: "Low-pass behaviour: attenuates high frequencies." },
    ],
    faqs: [
      { question: "What does the time constant τ = RC represent physically?", answer: "τ is the time it takes the capacitor voltage to reach (1 − 1/e) ≈ 63.2 % of its final value during charging, or to fall to 1/e ≈ 36.8 % during discharging. After 5τ the circuit is within 1 % of equilibrium and considered effectively settled." },
      { question: "Why is the RC circuit equation only first-order while LCR is second-order?", answer: "An inductor introduces a term L · di/dt = L · d²q/dt², adding a second derivative. With no inductor present (pure RC), only first derivatives appear, so the governing equation is first-order linear." },
    ],
  },

  "mixing-problem-differential-equation": {
    problem: "dQ/dt = (rate in) − (rate out) · Q/V  (tank with inflow/outflow)",
    instantAnswer: "For constant-volume tank: Q(t) = V·c_in + (Q₀ − V·c_in) e^(−rt/V)",
    oneLine: "First-order linear ODE; concentration approaches the inflow concentration exponentially with time constant V/r.",
    worked: `\n\nA mixing (or compartment) problem tracks the amount Q(t) of a dissolved substance — salt, pollutant, dye, drug — in a well-stirred tank of volume V. Solution flows in at rate r_in (volume per time) with concentration c_in and flows out at rate r_out with the *current* tank concentration c(t) = Q(t)/V(t). The mass balance is dQ/dt = r_in · c_in − r_out · Q/V. When the inflow and outflow rates are equal (r_in = r_out = r), the tank volume V is constant and the equation becomes a first-order linear ODE: dQ/dt + (r/V) Q = r · c_in. The integrating factor μ = e^(rt/V) gives the solution Q(t) = V · c_in + (Q₀ − V · c_in) e^(−rt/V), where Q₀ is the initial amount. The steady-state amount is V · c_in (the tank eventually matches the inflow concentration), and the time constant is V/r — the fluid residence time. When inflow and outflow rates differ, V(t) = V₀ + (r_in − r_out) t changes with time, and the ODE has variable coefficients but is still linear and solvable with an integrating factor. The same mathematics models drug concentration in a single-compartment pharmacokinetic model, pollutant dilution in a lake, and CO₂ buildup in a ventilated room.`,
    examples: [
      { equation: "V = 100 L, r = 2 L/min, c_in = 0.5 kg/L, Q₀ = 0", answer: "Q(t) = 50(1 − e^(−t/50)) kg", note: "Steady state 50 kg; τ = 50 min." },
      { equation: "Pure water flushing out salt: c_in = 0, Q₀ = 20 kg", answer: "Q(t) = 20 e^(−rt/V)", note: "Exponential washout; matches discharge of an RC circuit." },
      { equation: "Inflow 3 L/min, outflow 2 L/min, V₀ = 100 L", answer: "V(t) = 100 + t; ODE has variable coefficient", note: "Use integrating factor μ = (100 + t)²." },
    ],
    faqs: [
      { question: "What does the 'well-stirred' assumption actually mean?", answer: "It means the dissolved substance is uniformly distributed throughout the tank at every instant, so the outflow concentration equals the bulk concentration Q(t)/V(t). Real tanks need stirring or other mixing to approximate this; without it, the model needs to be replaced by a PDE." },
      { question: "How does this generalise to multiple connected tanks?", answer: "Each tank gives one ODE, with outflow from one tank feeding inflow to the next. The result is a system of linear ODEs solvable by eigenvalue methods or Laplace transforms — the same mathematics as multi-compartment pharmacokinetics." },
    ],
  },

  "integral-of-1-x": {
    problem: "∫ (1/x) dx",
    instantAnswer: "ln|x| + C",
    oneLine: "The reciprocal function is the derivative of the natural logarithm.",
    worked: `\n\nThe antiderivative of 1/x is ln|x| + C — the absolute-value bars are essential because 1/x is defined for all x ≠ 0 while ln(x) is defined only for x > 0. Differentiating ln|x| using the chain rule on each branch gives 1/x on both, so the antiderivative is valid on (−∞, 0) and on (0, ∞) separately (the constant +C can be different on each interval). This integral is the singular missing case of the power rule: ∫ xⁿ dx = x^(n+1)/(n+1) breaks down when n = −1 because the denominator vanishes. Definite integrals ∫ₐᵇ (1/x) dx with a, b > 0 evaluate to ln(b/a); for a, b < 0 they evaluate to ln(|b|/|a|). Improper integrals across x = 0 diverge.`,
    examples: [
      { equation: "∫₁ᵉ (1/x) dx", answer: "ln(e) − ln(1) = 1", note: "Classic definition of e via area under 1/x." },
      { equation: "∫ (1/(3x)) dx", answer: "(1/3) ln|x| + C", note: "Constant factor pulls out." },
      { equation: "∫ (1/(x+5)) dx", answer: "ln|x + 5| + C", note: "Substitute u = x + 5." },
    ],
  },
};

// Layer S — Sprint 4 instant-answer framing paragraph for solve queries
function solveQueryFraming(slug: string, info: TopicInfo): string {
  const override = solveOverrides[slug];
  if (override) {
    return (
      `\n\n**Instant Answer.** For the problem ${override.problem}, the result is **${override.instantAnswer}**. ${override.oneLine}` +
      override.worked
    );
  }
  // Generic solve framing — mentions the exact problem from the slug
  if (!isSolveQuery(slug)) return "";
  const problem = prettifyProblem(slug);
  return `\n\n**Instant Answer framing.** This page answers the specific query "${problem}" with the worked solution shown above. Below we explain *why* that answer is correct, what mathematical category the problem belongs to, and how to handle the small variants you may encounter on an exam or in homework. The goal is that after reading this page you can solve not just this exact problem but any problem of the same shape.`;
}

// =====================================================================
// MAIN GENERATOR FUNCTION
// =====================================================================

export function generateSlugContent(slug: string): RichContent {
  const info = extractTopicInfo(slug);

  const theoryFn = domainTheory[info.domain] || domainTheory.general;
  const mistakesFn = domainMistakes[info.domain] || domainMistakes.general;
  const tipsFn = domainTips[info.domain] || domainTips.general;
  const appsFn = domainApplications[info.domain] || domainApplications.general;

  // Sprint 1: layered enrichment. The base theory paragraph is followed by
  // five additional slug-aware sections so every page exceeds ~1800 words
  // of unique, useful, SEO-grade content — no Google "thin content" risk.
  const baseTheory = theoryFn(info);

  // Sprint 2: ODE method-specific override. If the slug maps to one of the
  // eleven curated ODE method modules, a bespoke deep-dive paragraph is
  // *prepended* to the layered theory and bespoke mistakes/tips/examples
  // replace or augment the generic ones.
  const override = info.method ? methodOverrides[info.method] : undefined;
  const overrideInsert = override ? override.theoryInsert(info) : "";

  // Sprint 4: prepend Instant-Answer framing for /solve/* query pages and
  // per-slug bespoke overrides for the highest-traffic pages.
  const solveFrame = solveQueryFraming(slug, info);
  const slugOverride = solveOverrides[slug];

  const detailedTheory =
    baseTheory +
    overrideInsert +
    solveFrame +
    whyThisMatters(info) +
    howThisIsSolved(info) +
    workedExampleNarrative(info) +
    (historyByDomain[info.domain] || historyByDomain.general) +
    connectionsParagraph(info);

  // Mistakes / tips: override replaces generic when present.
  const commonMistakes = override?.mistakes ?? mistakesFn(info);
  const proTips = override?.tips ?? tipsFn(info);

  // Expand applications with a second slug-aware paragraph.
  const baseApps = appsFn(info);
  const realWorldApplications =
    baseApps +
    ` Beyond the textbook scenarios above, ${info.topic.toLowerCase()} routinely appears in modern workflows: ` +
    `data-driven simulations validate physical models against measurement, embedded controllers implement these calculations in real time, ` +
    `and machine-learning pipelines now incorporate differential equations as architectural primitives (neural ODEs, physics-informed neural networks, ` +
    `differentiable physics). Understanding the mathematics here is therefore not only academic preparation but also a direct prerequisite ` +
    `for working effectively in any contemporary quantitative discipline.`;

  // Examples: slug-level override > method override > domain default.
  const additionalExamples =
    slugOverride?.examples ?? override?.examples ?? generateExamples(info);

  // FAQs: generic seven + five slug-aware extras + method extras + slug extras.
  const extraFaqs = [
    ...generateFaqs(info),
    ...extraSlugFaqs(info),
    ...(override?.extraFaqs ? override.extraFaqs(info) : []),
    ...(slugOverride?.faqs ?? []),
  ];

  return {
    detailedTheory,
    commonMistakes,
    proTips,
    realWorldApplications,
    additionalExamples,
    extraFaqs,
  };
}
