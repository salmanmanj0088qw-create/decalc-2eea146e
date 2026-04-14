/**
 * Elite Content Engine v2
 * Generates unique, equation-type-specific content blocks for every page.
 * Full coverage: all 18 equation types with deep educational content.
 */

import { classifyEquation, ClassificationResult, EquationType } from "./equationClassifier";

// =====================================================================
// PUBLIC INTERFACES
// =====================================================================

export interface ClassificationPanelData {
  equationType: string;
  order: number;
  degree: number;
  linearity: string;
  standardForm: string;
  solvingMethod: string;
  difficulty: string;
  properties: string[];
}

export interface SpecialCase {
  condition: string;
  behavior: string;
  example?: string;
}

export interface ComparisonEntry {
  name: string;
  form: string;
  method: string;
  keyDifference: string;
}

export interface SymbolDefinition {
  symbol: string;
  meaning: string;
  context?: string;
}

export interface ExpertInsight {
  title: string;
  content: string;
}

export interface SolutionInterpretation {
  geometricMeaning: string;
  physicalMeaning: string;
  behaviorDescription: string;
}

export interface EliteContent {
  classificationPanel: ClassificationPanelData;
  specialCases: SpecialCase[];
  comparisonTable: ComparisonEntry[];
  symbolDefinitions: SymbolDefinition[];
  expertInsights: ExpertInsight[];
  solutionInterpretation: SolutionInterpretation;
  methodSelectionGuide: string;
  equationDetectorReason: string;
  pageTypeEmphasis: 'calculator' | 'solver' | 'example' | 'tutorial' | 'solve';
}

// =====================================================================
// CLASSIFICATION PANEL
// =====================================================================

const typeDisplayNames: Record<EquationType, string> = {
  'separable': 'Separable First-Order ODE',
  'linear-first-order': 'Linear First-Order ODE',
  'exact': 'Exact Differential Equation',
  'bernoulli': 'Bernoulli Equation',
  'riccati': 'Riccati Equation',
  'homogeneous-coefficients': 'Homogeneous Coefficients ODE',
  'reducible': 'Reducible First-Order ODE',
  'clairaut': 'Clairaut Equation',
  'lagrange-equation': 'Lagrange Equation',
  'second-order-constant-coeff': 'Second-Order Linear ODE (Constant Coefficients)',
  'second-order-variable-coeff': 'Second-Order Linear ODE (Variable Coefficients)',
  'cauchy-euler': 'Cauchy-Euler Equation',
  'higher-order-constant-coeff': 'Higher-Order Linear ODE (Constant Coefficients)',
  'higher-order-variable-coeff': 'Higher-Order Linear ODE (Variable Coefficients)',
  'system-of-odes': 'System of Differential Equations',
  'partial-de': 'Partial Differential Equation',
  'algebraic': 'Algebraic Equation',
  'unknown': 'General Equation',
};

const standardForms: Record<EquationType, string> = {
  'separable': "dy/dx = f(x)·g(y)",
  'linear-first-order': "dy/dx + P(x)y = Q(x)",
  'exact': "M(x,y)dx + N(x,y)dy = 0, where ∂M/∂y = ∂N/∂x",
  'bernoulli': "dy/dx + P(x)y = Q(x)yⁿ, where n ≠ 0, 1",
  'riccati': "dy/dx = P(x) + Q(x)y + R(x)y²",
  'homogeneous-coefficients': "dy/dx = f(y/x)",
  'reducible': "F(x, y, y') = 0",
  'clairaut': "y = xy' + f(y')",
  'lagrange-equation': "y = xφ(y') + ψ(y')",
  'second-order-constant-coeff': "ay'' + by' + cy = g(x)",
  'second-order-variable-coeff': "P(x)y'' + Q(x)y' + R(x)y = g(x)",
  'cauchy-euler': "x²y'' + axy' + by = g(x)",
  'higher-order-constant-coeff': "aₙy⁽ⁿ⁾ + ... + a₁y' + a₀y = g(x)",
  'higher-order-variable-coeff': "Pₙ(x)y⁽ⁿ⁾ + ... + P₁(x)y' + P₀(x)y = g(x)",
  'system-of-odes': "X' = AX + F(t)",
  'partial-de': "F(x, t, u, uₓ, uₜ, uₓₓ, ...) = 0",
  'algebraic': "f(x) = 0",
  'unknown': "F(x, y, y', ...) = 0",
};

function buildClassificationPanel(cl: ClassificationResult): ClassificationPanelData {
  return {
    equationType: typeDisplayNames[cl.type] || cl.type,
    order: cl.order,
    degree: cl.degree,
    linearity: cl.isLinear ? "Linear" : "Non-linear",
    standardForm: standardForms[cl.type] || "—",
    solvingMethod: cl.recommendedMethods[0]?.name || "Direct computation",
    difficulty: cl.difficulty.charAt(0).toUpperCase() + cl.difficulty.slice(1),
    properties: cl.properties,
  };
}

// =====================================================================
// SPECIAL CASES — ALL TYPES
// =====================================================================

const specialCasesMap: Record<string, SpecialCase[]> = {
  'separable': [
    { condition: "g(y) = 0 at some y₀", behavior: "y = y₀ is a constant (equilibrium) solution that divides the phase line. Division by g(y) = 0 is invalid — always check for lost equilibrium solutions.", example: "dy/dx = y(1−y): y=0 and y=1 are equilibria" },
    { condition: "g(y) never zero", behavior: "The separation ∫dy/g(y) = ∫f(x)dx is globally valid and produces a single family of solution curves." },
    { condition: "Integral yields implicit solution", behavior: "If ∫dy/g(y) cannot be inverted for y explicitly, the solution remains in implicit form F(y) = G(x) + C, which is still a valid general solution." },
    { condition: "Initial value at a singularity", behavior: "If the initial condition y(x₀) = y₀ coincides with g(y₀) = 0, the solution is simply y(x) = y₀ (constant)." },
  ],
  'linear-first-order': [
    { condition: "P(x) is constant (P(x) = k)", behavior: "The integrating factor simplifies to e^(kx), and the solution reduces to exponential decay/growth combined with the forcing term Q(x)." },
    { condition: "Q(x) = 0 (homogeneous)", behavior: "Solution is y = Ce^(−∫P dx), a pure exponential. No particular integral is needed." },
    { condition: "P(x) has discontinuities", behavior: "The integrating factor e^(∫P dx) may not exist across discontinuities. Solve piecewise and match boundary conditions at each jump." },
    { condition: "∫P(x)dx contains logarithms", behavior: "The integrating factor becomes a power of x (e.g., e^(2ln x) = x²), simplifying the equation significantly." },
  ],
  'exact': [
    { condition: "∂M/∂y ≠ ∂N/∂x", behavior: "The equation is NOT exact. Seek an integrating factor μ(x) or μ(y) to convert it to exact form before solving." },
    { condition: "Domain is not simply connected", behavior: "Even if ∂M/∂y = ∂N/∂x, the potential function F may be multi-valued if the domain has holes (like log around the origin)." },
    { condition: "M or N is zero", behavior: "If M = 0, the equation becomes N(x,y)dy = 0, so N = 0 gives y = constant curves. Similarly for N = 0." },
  ],
  'bernoulli': [
    { condition: "n = 0", behavior: "The equation reduces to a standard linear first-order ODE: y' + P(x)y = Q(x). Use the integrating factor method directly." },
    { condition: "n = 1", behavior: "The equation becomes y' + (P−Q)y = 0, a separable/linear ODE with exponential solutions." },
    { condition: "n = 2", behavior: "The substitution v = y^(−1) = 1/y converts to a linear ODE. This is the logistic equation family." },
    { condition: "y = 0 is a solution", behavior: "y = 0 is always a singular (trivial) solution of Bernoulli equations. It may or may not be captured by the general solution depending on n." },
  ],
  'riccati': [
    { condition: "No particular solution is known", behavior: "The Riccati equation generally cannot be solved in closed form without knowing at least one particular solution y_p(x). Numerical methods or series expansions may be needed." },
    { condition: "R(x) = 0", behavior: "Reduces to a Bernoulli equation with n = 2 or a linear equation, depending on the remaining terms." },
    { condition: "P(x) = 0", behavior: "The equation becomes y' = Q(x)y + R(x)y², a Bernoulli equation solvable by standard substitution v = 1/y." },
    { condition: "All coefficients constant", behavior: "The ODE y' = a + by + cy² has equilibria at roots of cy² + by + a = 0. Solutions are expressible via partial fractions and logarithms." },
  ],
  'homogeneous-coefficients': [
    { condition: "v = y/x substitution fails to separate", behavior: "Verify homogeneity: all terms must have the same total degree in x and y. If not truly homogeneous, try a different classification." },
    { condition: "x = 0 is in the domain", behavior: "The substitution v = y/x is singular at x = 0. The solution is only valid on intervals not containing the origin." },
    { condition: "Equation is also exact", behavior: "If the homogeneous equation happens to be exact, the exact method is typically faster than the homogeneous substitution." },
  ],
  'clairaut': [
    { condition: "General solution", behavior: "The general solution is always the family of straight lines y = Cx + f(C), obtained by replacing y' with constant C." },
    { condition: "Singular solution exists", behavior: "A singular (envelope) solution exists and is found by eliminating p from y = xp + f(p) and 0 = x + f'(p). This curve is tangent to every line in the general solution family." },
    { condition: "f''(p) = 0", behavior: "If f is linear in p, the equation degenerates — there is no singular solution and the family of lines reduces to parallel lines." },
  ],
  'lagrange-equation': [
    { condition: "φ(p) = p (reduces to Clairaut)", behavior: "When φ(p) = p, the Lagrange equation y = xp + ψ(p) becomes a Clairaut equation with its characteristic linear general solution and envelope singular solution." },
    { condition: "φ(p) ≠ p everywhere", behavior: "Differentiate both sides and use dx/dp to obtain a linear ODE in x(p). Solve this ODE, then back-substitute to get the parametric solution {x(p), y(p)}." },
    { condition: "φ'(p) = 0 at some p₀", behavior: "The transformation dx/dp has a singularity. Check for extraneous or singular solutions at these critical values of p." },
    { condition: "Particular integral of x(p) equation", behavior: "If the linear ODE in x(p) has a polynomial particular solution, the parametric solution may simplify to an explicit algebraic curve." },
  ],
  'second-order-constant-coeff': [
    { condition: "Discriminant b²−4ac > 0", behavior: "Two distinct real roots r₁, r₂ → solution y = c₁e^(r₁x) + c₂e^(r₂x). Exponential growth/decay behavior." },
    { condition: "Discriminant b²−4ac = 0", behavior: "Repeated root r → solution y = (c₁ + c₂x)e^(rx). The xe^(rx) term ensures two linearly independent solutions." },
    { condition: "Discriminant b²−4ac < 0", behavior: "Complex roots α ± βi → solution y = e^(αx)(c₁cos(βx) + c₂sin(βx)). Oscillatory behavior with exponential envelope." },
    { condition: "Forcing frequency matches natural frequency", behavior: "Resonance occurs: the particular solution includes a factor of x (or x²), causing unbounded amplitude growth in undamped systems." },
  ],
  'cauchy-euler': [
    { condition: "x = 0", behavior: "The equation has a regular singular point at x = 0. Solutions are typically valid only for x > 0 or x < 0, not across the origin." },
    { condition: "Repeated indicial roots", behavior: "The second solution involves a logarithmic term: y₂ = x^r · ln(x). This is analogous to the repeated-root case for constant-coefficient equations." },
    { condition: "Complex indicial roots α ± βi", behavior: "Solutions are x^α[c₁cos(β ln x) + c₂sin(β ln x)] — oscillations in logarithmic scale." },
  ],
  'second-order-variable-coeff': [
    { condition: "Coefficients are analytic at x₀", behavior: "x₀ is an ordinary point. A power series y = Σ aₙ(x−x₀)ⁿ converges in some interval around x₀." },
    { condition: "x₀ is a regular singular point", behavior: "Use the Frobenius method: y = Σ aₙ(x−x₀)^(n+r) where r is found from the indicial equation." },
    { condition: "x₀ is an irregular singular point", behavior: "Standard series methods fail. Asymptotic expansions or specialized techniques (WKB, steepest descent) may be required." },
  ],
  'higher-order-constant-coeff': [
    { condition: "All roots of characteristic polynomial are distinct", behavior: "General solution is y = c₁e^(r₁x) + c₂e^(r₂x) + ... + cₙe^(rₙx). Each root contributes one exponential term." },
    { condition: "Root r has multiplicity m", behavior: "Contributes m terms: (c₁ + c₂x + ... + cₘx^(m−1))e^(rx). The polynomial factor ensures linear independence." },
    { condition: "Complex roots α ± βi", behavior: "Each pair contributes e^(αx)[cₖcos(βx) + cₖ₊₁sin(βx)] to the general solution." },
  ],
  'higher-order-variable-coeff': [
    { condition: "Equation has constant coefficients in disguise", behavior: "After a suitable substitution (like t = ln x for Cauchy-Euler type), the equation may transform to constant coefficients." },
    { condition: "One solution y₁ is known", behavior: "Use reduction of order: set y = v(x)y₁(x) to reduce the order by one. Repeat if additional solutions are known." },
  ],
  'system-of-odes': [
    { condition: "Matrix A is diagonalizable", behavior: "Solution is X(t) = c₁v₁e^(λ₁t) + c₂v₂e^(λ₂t), where λᵢ are eigenvalues and vᵢ eigenvectors. Phase portrait shows straight-line trajectories." },
    { condition: "Repeated eigenvalues with deficient eigenvectors", behavior: "Generalized eigenvectors are needed. Solution includes te^(λt) terms, and the phase portrait shows 'improper node' or 'degenerate spiral' behavior." },
    { condition: "Complex eigenvalues α ± βi", behavior: "Solutions involve e^(αt)[cos(βt), sin(βt)] combinations. Phase portrait shows spirals (α ≠ 0) or centers (α = 0)." },
    { condition: "det(A) = 0", behavior: "At least one eigenvalue is zero, indicating a line of equilibrium points rather than an isolated equilibrium." },
  ],
  'partial-de': [
    { condition: "Equation is linear and homogeneous", behavior: "Superposition principle applies: any linear combination of solutions is also a solution. This enables Fourier series and separation of variables approaches." },
    { condition: "Boundary conditions are periodic", behavior: "Fourier series expansion is the natural tool. The solution is an infinite sum of sines/cosines with coefficients determined by the boundary data." },
    { condition: "Domain is unbounded", behavior: "Use Fourier or Laplace transforms instead of series. The continuous spectrum replaces the discrete sum." },
    { condition: "Equation is nonlinear", behavior: "Superposition fails. Specialized methods (method of characteristics, perturbation theory, numerical schemes) are required." },
  ],
  'algebraic': [
    { condition: "Discriminant equals zero", behavior: "The polynomial has repeated roots — the factored form includes squared or higher-power factors." },
    { condition: "Leading coefficient is zero", behavior: "The equation degenerates to a lower degree. A supposed quadratic becomes linear, changing the solution count." },
    { condition: "Complex roots appear", behavior: "For polynomials with real coefficients, complex roots always come in conjugate pairs a ± bi." },
  ],
};

function getSpecialCases(type: EquationType): SpecialCase[] {
  return specialCasesMap[type] || [
    { condition: "Coefficients vanish at a point", behavior: "Singular points may arise, requiring modified solution techniques or power series methods." },
    { condition: "Forcing function is discontinuous", behavior: "Solve piecewise and impose continuity and smoothness conditions at the discontinuity points." },
  ];
}

// =====================================================================
// COMPARISON TABLES
// =====================================================================

const comparisonGroups: Record<string, ComparisonEntry[]> = {
  'first-order': [
    { name: "Separable", form: "y' = f(x)g(y)", method: "Separation + Integration", keyDifference: "Variables can be fully separated to opposite sides" },
    { name: "Linear", form: "y' + P(x)y = Q(x)", method: "Integrating Factor μ = e^(∫P dx)", keyDifference: "y and y' appear linearly (no products or powers)" },
    { name: "Exact", form: "M dx + N dy = 0", method: "Find potential F(x,y) = C", keyDifference: "∂M/∂y = ∂N/∂x — a total differential in disguise" },
    { name: "Bernoulli", form: "y' + Py = Qyⁿ", method: "Substitution v = y^(1−n)", keyDifference: "Contains yⁿ term making it nonlinear" },
    { name: "Riccati", form: "y' = P + Qy + Ry²", method: "Known solution + substitution", keyDifference: "Quadratic in y — requires one known solution" },
    { name: "Homogeneous", form: "y' = f(y/x)", method: "Substitution v = y/x", keyDifference: "All terms have same total degree in x and y" },
  ],
  'singular-first-order': [
    { name: "Clairaut", form: "y = xy' + f(y')", method: "Replace y' = C → lines", keyDifference: "General solution is family of lines; singular solution is envelope curve" },
    { name: "Lagrange", form: "y = xφ(y') + ψ(y')", method: "Differentiate + solve for x(p)", keyDifference: "Generalizes Clairaut; parametric solution via linear ODE in x(p)" },
    { name: "Reducible", form: "F(x,y,y') = 0", method: "Introduce p = y', reduce order", keyDifference: "No standard classification — case-by-case reduction" },
  ],
  'second-order': [
    { name: "Constant Coefficients", form: "ay'' + by' + cy = g(x)", method: "Characteristic equation", keyDifference: "Coefficients a, b, c are constants — yields exponential/trig solutions" },
    { name: "Cauchy-Euler", form: "x²y'' + axy' + by = g(x)", method: "Substitution y = xʳ", keyDifference: "Coefficients are specific powers of x — yields power-function solutions" },
    { name: "Variable Coefficients", form: "P(x)y'' + Q(x)y' + R(x)y = g(x)", method: "Power series / numerical", keyDifference: "General x-dependent coefficients — no closed-form guaranteed" },
  ],
  'advanced': [
    { name: "Systems of ODEs", form: "X' = AX", method: "Eigenvalue decomposition", keyDifference: "Vector equation — matrix eigenvalues govern solution behavior" },
    { name: "PDEs (Heat)", form: "uₜ = k·uₓₓ", method: "Separation of variables", keyDifference: "Two independent variables — boundary + initial conditions needed" },
    { name: "PDEs (Wave)", form: "uₜₜ = c²·uₓₓ", method: "D'Alembert / Fourier", keyDifference: "Hyperbolic — information propagates at finite speed c" },
    { name: "PDEs (Laplace)", form: "uₓₓ + u_yy = 0", method: "Separation / conformal map", keyDifference: "Elliptic — steady-state, no time evolution" },
  ],
  'transforms': [
    { name: "Laplace Transform", form: "L{f} = ∫₀^∞ e^(-st)f(t)dt", method: "Transform → Algebra → Invert", keyDifference: "Ideal for IVPs, handles discontinuities and impulses" },
    { name: "Fourier Transform", form: "F{f} = ∫ e^(-iωx)f(x)dx", method: "Transform → Algebra → Invert", keyDifference: "Best for PDEs on infinite domains, frequency analysis" },
    { name: "Power Series", form: "y = Σ aₙxⁿ", method: "Substitute + match coefficients", keyDifference: "Works for variable-coefficient ODEs near ordinary points" },
  ],
};

function getComparisonTable(type: EquationType): ComparisonEntry[] {
  if (['separable', 'linear-first-order', 'exact', 'bernoulli', 'riccati', 'homogeneous-coefficients'].includes(type)) {
    return comparisonGroups['first-order'];
  }
  if (['clairaut', 'lagrange-equation', 'reducible'].includes(type)) {
    return comparisonGroups['singular-first-order'];
  }
  if (['second-order-constant-coeff', 'second-order-variable-coeff', 'cauchy-euler'].includes(type)) {
    return comparisonGroups['second-order'];
  }
  if (['system-of-odes', 'partial-de'].includes(type)) {
    return comparisonGroups['advanced'];
  }
  if (['higher-order-constant-coeff', 'higher-order-variable-coeff'].includes(type)) {
    return comparisonGroups['transforms'];
  }
  return comparisonGroups['first-order'];
}

// =====================================================================
// SYMBOL DEFINITIONS — ALL TYPES
// =====================================================================

const commonSymbols: Record<string, SymbolDefinition[]> = {
  'separable': [
    { symbol: "y'", meaning: "First derivative dy/dx", context: "Rate of change of y with respect to x" },
    { symbol: "f(x)", meaning: "Function of x only", context: "The x-dependent factor after separation" },
    { symbol: "g(y)", meaning: "Function of y only", context: "The y-dependent factor after separation" },
    { symbol: "C", meaning: "Arbitrary constant of integration", context: "Determined by initial conditions y(x₀) = y₀" },
  ],
  'linear-first-order': [
    { symbol: "P(x)", meaning: "Coefficient function of y", context: "Determines the integrating factor μ(x)" },
    { symbol: "Q(x)", meaning: "Forcing (non-homogeneous) term", context: "Drives the particular solution" },
    { symbol: "μ(x)", meaning: "Integrating factor = e^(∫P(x)dx)", context: "Transforms the left side into an exact derivative d/dx[μy]" },
    { symbol: "C", meaning: "Constant of integration", context: "Set by initial condition" },
  ],
  'exact': [
    { symbol: "M(x,y)", meaning: "Coefficient of dx", context: "Equals ∂F/∂x for potential function F" },
    { symbol: "N(x,y)", meaning: "Coefficient of dy", context: "Equals ∂F/∂y for potential function F" },
    { symbol: "F(x,y)", meaning: "Potential function", context: "Solution satisfies F(x,y) = C" },
    { symbol: "∂M/∂y", meaning: "Partial derivative of M w.r.t. y", context: "Must equal ∂N/∂x for exactness" },
  ],
  'bernoulli': [
    { symbol: "n", meaning: "Power of y in the nonlinear term", context: "n ≠ 0,1 distinguishes Bernoulli from linear" },
    { symbol: "v", meaning: "Substitution variable v = y^(1−n)", context: "Linearizes the equation" },
    { symbol: "P(x)", meaning: "Coefficient of y", context: "Appears in the linear part y' + P(x)y" },
    { symbol: "Q(x)", meaning: "Coefficient of yⁿ", context: "The nonlinear forcing coefficient" },
  ],
  'riccati': [
    { symbol: "y_p", meaning: "A known particular solution", context: "Required to reduce Riccati to a Bernoulli equation" },
    { symbol: "P(x)", meaning: "Free term (no y factor)", context: "Constant/non-homogeneous part of the equation" },
    { symbol: "Q(x)", meaning: "Coefficient of y", context: "Linear coefficient in y' = P + Qy + Ry²" },
    { symbol: "R(x)", meaning: "Coefficient of y²", context: "Nonlinear quadratic coefficient" },
    { symbol: "v", meaning: "Substitution v = y − y_p", context: "Reduces Riccati to Bernoulli with n = 2" },
  ],
  'homogeneous-coefficients': [
    { symbol: "v", meaning: "Substitution v = y/x", context: "Exploits the scaling symmetry of homogeneous equations" },
    { symbol: "f(v)", meaning: "Function of v = y/x", context: "The equation becomes v + xv' = f(v)" },
    { symbol: "deg", meaning: "Total degree of homogeneity", context: "M(tx,ty) = t^deg · M(x,y) for all t" },
  ],
  'clairaut': [
    { symbol: "p = y'", meaning: "First derivative, treated as parameter", context: "The equation is linear in x and y for fixed p" },
    { symbol: "f(p)", meaning: "Nonlinear function of the derivative", context: "Determines the shape of the singular solution" },
    { symbol: "C", meaning: "Slope parameter in general solution", context: "General solution: y = Cx + f(C), a family of lines" },
  ],
  'lagrange-equation': [
    { symbol: "p = y'", meaning: "First derivative as parameter", context: "Both x and y are expressed as functions of p" },
    { symbol: "φ(p)", meaning: "Function multiplying x", context: "In y = xφ(p) + ψ(p)" },
    { symbol: "ψ(p)", meaning: "Free function of p", context: "The non-x-dependent part of the equation" },
    { symbol: "x(p)", meaning: "Parametric x-solution", context: "Found by solving the derived linear ODE in x" },
  ],
  'second-order-constant-coeff': [
    { symbol: "a, b, c", meaning: "Constant coefficients", context: "In ay'' + by' + cy = g(x)" },
    { symbol: "r", meaning: "Roots of characteristic equation ar²+br+c=0", context: "Determine solution form" },
    { symbol: "Δ = b²−4ac", meaning: "Discriminant", context: "Classifies roots as real distinct, repeated, or complex" },
    { symbol: "yₕ", meaning: "Complementary (homogeneous) solution", context: "Solves ay'' + by' + cy = 0" },
    { symbol: "yₚ", meaning: "Particular solution", context: "Any one solution of the full nonhomogeneous equation" },
  ],
  'cauchy-euler': [
    { symbol: "x", meaning: "Independent variable (must be > 0 or < 0)", context: "The equation has a singularity at x = 0" },
    { symbol: "r", meaning: "Indicial exponent from trial y = xʳ", context: "Found from the indicial (auxiliary) equation" },
    { symbol: "t = ln x", meaning: "Substitution variable", context: "Transforms Cauchy-Euler to constant coefficients" },
  ],
  'system-of-odes': [
    { symbol: "X(t)", meaning: "State vector [x₁(t), x₂(t), ...]ᵀ", context: "Collects all unknown functions into a column vector" },
    { symbol: "A", meaning: "Coefficient matrix", context: "Constant matrix in X' = AX; eigenvalues determine behavior" },
    { symbol: "λ", meaning: "Eigenvalue of A", context: "Governs exponential growth rate e^(λt)" },
    { symbol: "v", meaning: "Eigenvector of A", context: "Determines direction of solution trajectory in phase space" },
    { symbol: "e^(At)", meaning: "Matrix exponential", context: "General solution: X(t) = e^(At)X(0)" },
  ],
  'partial-de': [
    { symbol: "u(x,t)", meaning: "Unknown function of two+ variables", context: "Represents temperature, displacement, potential, etc." },
    { symbol: "uₓ, uₜ", meaning: "Partial derivatives ∂u/∂x, ∂u/∂t", context: "First-order rates of change in each direction" },
    { symbol: "uₓₓ", meaning: "Second partial derivative ∂²u/∂x²", context: "Measures curvature/diffusion in x-direction" },
    { symbol: "BCs", meaning: "Boundary conditions", context: "Constraints on u at the edges of the spatial domain" },
    { symbol: "ICs", meaning: "Initial conditions", context: "Values of u (and possibly uₜ) at t = 0" },
  ],
};

function getSymbolDefinitions(type: EquationType): SymbolDefinition[] {
  return commonSymbols[type] || [
    { symbol: "y", meaning: "Unknown function (dependent variable)", context: "The function we seek to find" },
    { symbol: "x", meaning: "Independent variable", context: "The variable y depends on" },
    { symbol: "y'", meaning: "First derivative dy/dx" },
    { symbol: "C", meaning: "Arbitrary constant", context: "Determined by boundary/initial conditions" },
  ];
}

// =====================================================================
// EXPERT INSIGHTS — ALL TYPES
// =====================================================================

const expertInsightsMap: Record<string, ExpertInsight[]> = {
  'separable': [
    { title: "Lost Solutions", content: "When dividing by g(y), you might lose equilibrium solutions where g(y) = 0. Always check these separately — they're the most commonly missed solutions on exams." },
    { title: "Existence Intervals", content: "The solution to a separable equation is only valid on the largest interval containing x₀ where both antiderivatives exist. Logarithmic terms, for instance, restrict the domain." },
  ],
  'linear-first-order': [
    { title: "Integrating Factor Shortcut", content: "For y' + ky = Q(x) with constant k, the solution is always y = e^(−kx)[∫e^(kx)Q(x)dx + C]. Memorize this pattern — it covers half of all first-order IVPs." },
    { title: "Superposition for Forcing", content: "Because the equation is linear, if Q(x) = Q₁(x) + Q₂(x), you can solve for each forcing term separately and add the particular solutions." },
  ],
  'exact': [
    { title: "Total Differential Perspective", content: "An exact equation M dx + N dy = 0 is the total differential dF = 0 in disguise. This means F(x,y) = constant — the solution curves are contour lines of the potential surface z = F(x,y)." },
    { title: "Integrating Factor for Non-Exact", content: "If (∂M/∂y − ∂N/∂x)/N is a function of x alone, then μ(x) = exp(∫[(My−Nx)/N]dx) makes the equation exact. This elegant test saves enormous time." },
  ],
  'bernoulli': [
    { title: "Historical Significance", content: "Jacob Bernoulli posed this equation in 1695 as a challenge. Leibniz solved it that same year using the substitution that now bears the Bernoulli name — one of the first nonlinear ODEs solved analytically." },
    { title: "Connection to Logistic Equation", content: "The logistic equation y' = ry(1−y/K) is a Bernoulli equation with n = 2. The substitution v = 1/y converts it to a linear ODE, revealing the familiar S-shaped solution curve." },
  ],
  'riccati': [
    { title: "Connection to Linear Second-Order", content: "Every Riccati equation y' = P + Qy + Ry² can be transformed into a second-order linear ODE via y = −u'/(Ru). This deep connection links first-order nonlinear to second-order linear theory." },
    { title: "Continued Fraction Solutions", content: "Riccati equations arise naturally in control theory (the matrix Riccati equation) and in computing continued fraction expansions of special functions like Bessel ratios." },
    { title: "No General Closed Form", content: "Unlike Bernoulli equations, Riccati equations have no general closed-form solution. The requirement of knowing one particular solution y_p is fundamental, not a limitation of current methods." },
  ],
  'homogeneous-coefficients': [
    { title: "Geometric Symmetry", content: "Homogeneous ODEs are invariant under scaling (x,y) → (tx,ty). This symmetry means solution curves can be obtained by 'stretching' any one solution — the v = y/x substitution exploits exactly this self-similarity." },
    { title: "Connection to Polar Coordinates", content: "The substitution v = y/x = tan(θ) (in polar) reveals that homogeneous equations describe curves whose tangent direction depends only on the angle, not the distance from the origin." },
  ],
  'clairaut': [
    { title: "Envelope Theory", content: "The singular solution of a Clairaut equation is the envelope of the family of straight lines forming the general solution. Geometrically, every line in the family is tangent to this envelope curve." },
    { title: "Optics Connection", content: "Clairaut equations arise in geometrical optics: the family of tangent lines represents light rays, and the singular solution (envelope) is the caustic curve where light concentrates." },
  ],
  'lagrange-equation': [
    { title: "Parametric Elegance", content: "Unlike most ODE solutions expressed as y = f(x), Lagrange equation solutions are naturally parametric: {x = x(p), y = y(p)}. This parametric form can represent multi-valued curves that no single function y(x) could capture." },
    { title: "Reduction to Linear ODE", content: "The key insight is that differentiating y = xφ(p) + ψ(p) and using dy = p·dx yields a first-order LINEAR equation in x as a function of p. This linearization is the mathematical magic of the Lagrange method." },
  ],
  'second-order-constant-coeff': [
    { title: "Resonance Detection", content: "If the forcing function g(x) contains e^(rx) or cos(βx) where r or ±βi is a root of the characteristic equation, standard undetermined coefficients fails. Multiply the guess by x (or x²) — this is the modification rule." },
    { title: "Energy Interpretation", content: "For my'' + cy' + ky = 0: m is mass, c is damping, k is stiffness. The discriminant c²−4mk determines whether the system oscillates (underdamped), returns monotonically (overdamped), or is at the boundary (critically damped)." },
  ],
  'cauchy-euler': [
    { title: "Substitution to Constant Coefficients", content: "The substitution t = ln(x) transforms any Cauchy-Euler equation into a constant-coefficient equation in the new variable t. This reveals the deep connection between power-function and exponential solutions." },
    { title: "Frobenius Connection", content: "Cauchy-Euler equations are the simplest case of the Frobenius method. The indicial equation for a Cauchy-Euler ODE is exactly the same as the characteristic equation obtained from the y = x^r substitution." },
  ],
  'second-order-variable-coeff': [
    { title: "Sturm-Liouville Theory", content: "Many variable-coefficient ODEs can be written in self-adjoint (Sturm-Liouville) form. This guarantees orthogonal eigenfunctions, enabling eigenfunction expansions analogous to Fourier series." },
    { title: "WKB Approximation", content: "For rapidly oscillating solutions (large parameter), the WKB method provides remarkably accurate asymptotic approximations even when exact solutions are impossible." },
  ],
  'system-of-odes': [
    { title: "Phase Portrait Classification", content: "The eigenvalues of A completely determine the phase portrait topology: real distinct → node/saddle, complex → spiral/center, repeated → star/degenerate node. This classification is exhaustive for 2×2 linear systems." },
    { title: "Matrix Exponential", content: "The matrix exponential e^(At) = I + At + A²t²/2! + ... is the fundamental solution operator. For diagonalizable A, e^(At) = P·diag(e^(λᵢt))·P⁻¹, connecting eigendecomposition to the solution." },
  ],
  'partial-de': [
    { title: "Classification by Discriminant", content: "Second-order linear PDEs are classified by B²−4AC: positive → hyperbolic (waves), zero → parabolic (diffusion), negative → elliptic (steady-state). This mirrors the ODE discriminant but with profoundly different physical implications." },
    { title: "Maximum Principle", content: "For elliptic and parabolic PDEs, the maximum principle states that the solution attains its maximum on the boundary. This powerful result guarantees uniqueness and stability of solutions." },
  ],
  'higher-order-constant-coeff': [
    { title: "Factoring the Operator", content: "The differential operator aₙDⁿ + ... + a₁D + a₀ can be factored like a polynomial. Each factor (D − rₖ) corresponds to an exponential solution e^(rₖx), making the solution construction systematic." },
  ],
  'algebraic': [
    { title: "Discriminant as Classifier", content: "The discriminant doesn't just tell you the number of roots — it classifies the entire solution family of the associated ODE. Δ > 0 → overdamped, Δ = 0 → critically damped, Δ < 0 → oscillatory." },
  ],
};

function getExpertInsights(type: EquationType): ExpertInsight[] {
  return expertInsightsMap[type] || [
    { title: "Verification Always", content: "After solving, substitute your answer back into the original equation. This catches algebraic errors and confirms the solution is correct — a habit that separates reliable mathematicians from careless ones." },
  ];
}

// =====================================================================
// SOLUTION INTERPRETATION — ALL TYPES
// =====================================================================

const interpretationMap: Record<string, SolutionInterpretation> = {
  'separable': {
    geometricMeaning: "The solution curves form a family of non-intersecting trajectories in the xy-plane. Each curve corresponds to a different value of the constant C, determined by the initial condition.",
    physicalMeaning: "In physical systems, separable equations model processes where the rate of change depends independently on position and state — like radioactive decay (rate depends only on amount present) or free-fall (acceleration depends only on velocity).",
    behaviorDescription: "Solutions may approach equilibrium values asymptotically, blow up in finite time, or exhibit monotonic growth/decay depending on the signs of f(x) and g(y).",
  },
  'linear-first-order': {
    geometricMeaning: "Solution curves approach the steady-state (particular) solution as x → ∞ when P(x) > 0. The homogeneous part Ce^(−∫P dx) represents the transient behavior that decays over time.",
    physicalMeaning: "Models first-order relaxation processes: RC circuits approaching a steady voltage, mixing tanks reaching equilibrium concentration, or temperature approaching ambient via Newton's cooling law.",
    behaviorDescription: "The solution is a superposition of the natural response (homogeneous) and forced response (particular). For positive P(x), the natural response decays, leaving only the forced response at long times.",
  },
  'exact': {
    geometricMeaning: "The solution F(x,y) = C represents level curves (contours) of the potential surface z = F(x,y). The solution trajectories are orthogonal to the gradient field ∇F.",
    physicalMeaning: "Exact equations often arise from conservation laws in physics: energy conservation, mass conservation, or charge conservation. The potential function F represents the conserved quantity.",
    behaviorDescription: "Solutions are closed curves (periodic orbits) when the level sets are compact, or open curves extending to infinity otherwise. The topology of solution curves is determined by the critical points of F.",
  },
  'bernoulli': {
    geometricMeaning: "The solution curves exhibit nonlinear behavior — they may have finite-time blowup (for n > 1) or asymptotic approach to equilibrium. The v = y^(1−n) substitution 'straightens' these curves into the linear regime.",
    physicalMeaning: "Bernoulli equations model population dynamics with density-dependent growth (logistic), fluid flow with nonlinear drag, and chemical reactions with nonlinear rate laws.",
    behaviorDescription: "For n > 1, solutions can blow up in finite time. For 0 < n < 1, solutions are bounded but may exhibit cusp behavior. The singular solution y = 0 separates qualitatively different solution families.",
  },
  'riccati': {
    geometricMeaning: "The solution curves partition the plane into regions bounded by the particular solution y_p. The quadratic nonlinearity creates Möbius-like transformations of initial conditions to solution values.",
    physicalMeaning: "Riccati equations arise in optimal control (matrix Riccati), scattering theory (quantum mechanics), and computation of continued fractions. The feedback gain in LQR control satisfies a matrix Riccati equation.",
    behaviorDescription: "Solutions may exhibit finite-time singularities (blowup) when initial conditions are outside the basin of attraction of stable equilibria. The two equilibrium points (when they exist) are separated by a heteroclinic orbit.",
  },
  'homogeneous-coefficients': {
    geometricMeaning: "Solution curves are self-similar: if (x₀, y₀) lies on a solution, then so does (tx₀, ty₀) for all t > 0. The curves are fully determined by their behavior on any circle centered at the origin.",
    physicalMeaning: "Models systems whose behavior depends only on ratios (y/x), not absolute values. Common in dimensional analysis, similarity solutions of PDEs, and scaling phenomena in physics.",
    behaviorDescription: "Solutions spiral toward or away from the origin, or approach asymptotic lines y = mx, depending on the zeros and signs of f(v) − v where v = y/x.",
  },
  'clairaut': {
    geometricMeaning: "The general solution is a family of straight lines y = Cx + f(C) that form an envelope — the singular solution. Every line is tangent to the envelope curve, creating a beautiful geometric picture.",
    physicalMeaning: "Clairaut equations model ray optics (light rays as lines, caustic as envelope), wave fronts, and contact transformations in analytical mechanics.",
    behaviorDescription: "The general solution covers the plane with non-crossing straight lines. The singular envelope solution exists between the lines and represents the 'boundary' curve of the family.",
  },
  'lagrange-equation': {
    geometricMeaning: "Solutions are parametric curves {x(p), y(p)} that may be multi-valued when viewed as y vs x. The parameter p = y' represents the slope, so the solution traces out a curve while tracking its own tangent direction.",
    physicalMeaning: "Lagrange equations appear in variational problems, geometric optics with curved media, and the theory of characteristics for first-order PDEs.",
    behaviorDescription: "The parametric solution may fold over itself, creating multiple branches. Singular solutions correspond to cusps or corners in the solution curve where the parameter representation breaks down.",
  },
  'second-order-constant-coeff': {
    geometricMeaning: "The solution space is a 2D plane spanned by two independent solutions. Every particular solution corresponds to a point in this plane, determined by two initial conditions y(0) and y'(0).",
    physicalMeaning: "Describes oscillatory systems: masses on springs, pendulums, electrical circuits. The damping ratio ζ = c/(2√(mk)) controls whether the system oscillates (ζ < 1), returns monotonically (ζ > 1), or is at the fastest non-oscillatory return (ζ = 1).",
    behaviorDescription: "Underdamped: decaying oscillations. Overdamped: exponential decay without crossing equilibrium. Critically damped: fastest non-oscillatory decay. Undamped: eternal oscillation at natural frequency.",
  },
  'cauchy-euler': {
    geometricMeaning: "Solutions are power functions x^r (or x^r·ln(x) for repeated roots). On a log-log plot, these appear as straight lines — the Cauchy-Euler equation is the 'constant-coefficient' equation of logarithmic scale.",
    physicalMeaning: "Appears in problems with cylindrical or spherical symmetry: heat conduction in cones, fluid flow in pipes with power-law cross-sections, and elastic deformation of tapered beams.",
    behaviorDescription: "For x > 0, solutions grow or decay as power laws. Complex indicial roots produce oscillations in ln(x) scale. Near x = 0 (the singular point), solutions may blow up or vanish depending on the sign of Re(r).",
  },
  'system-of-odes': {
    geometricMeaning: "The solution trajectory X(t) traces a curve in n-dimensional phase space. For 2D systems, the phase portrait shows the qualitative behavior: nodes, saddles, spirals, or centers determined by eigenvalues of A.",
    physicalMeaning: "Systems of ODEs model coupled physical processes: predator-prey ecosystems, coupled electrical circuits, multi-degree-of-freedom mechanical systems, and chemical reaction networks.",
    behaviorDescription: "Stable equilibria (all Re(λᵢ) < 0) attract nearby trajectories. Unstable equilibria (any Re(λᵢ) > 0) repel. Saddle points have mixed stability. Centers (purely imaginary λ) produce closed periodic orbits.",
  },
  'partial-de': {
    geometricMeaning: "Solutions are surfaces u(x,t) in 3D space, or higher-dimensional manifolds. Level curves u = constant form characteristic families that carry information about the solution.",
    physicalMeaning: "PDEs govern all of continuum physics: heat conduction (parabolic), wave propagation (hyperbolic), steady-state potentials (elliptic), fluid dynamics (Navier-Stokes), and quantum mechanics (Schrödinger).",
    behaviorDescription: "Parabolic PDEs smooth initial data over time. Hyperbolic PDEs preserve and transport features. Elliptic PDEs produce smooth steady states. Nonlinear PDEs can develop shocks, solitons, or turbulence.",
  },
};

function getSolutionInterpretation(type: EquationType): SolutionInterpretation {
  return interpretationMap[type] || {
    geometricMeaning: "The general solution describes a family of curves in the xy-plane, parameterized by arbitrary constants. Each initial condition selects a unique member of this family.",
    physicalMeaning: "The mathematical solution models the evolution of a physical quantity governed by the underlying differential equation. Constants of integration encode the initial state of the system.",
    behaviorDescription: "Solution behavior depends on the equation's classification: stable vs. unstable, bounded vs. unbounded, oscillatory vs. monotonic. Analyzing critical points and asymptotic limits reveals the qualitative character.",
  };
}

// =====================================================================
// METHOD SELECTION GUIDE — ALL TYPES
// =====================================================================

const methodGuideMap: Record<string, string> = {
  'separable': "Separation of variables is chosen because the right-hand side factors as a product f(x)·g(y). This is always the first method to try — if the equation is separable, it's the simplest and most direct path to the solution. No integrating factor or substitution is needed.",
  'linear-first-order': "The integrating factor method is selected because the equation is linear in y and y'. The factor μ(x) = e^(∫P(x)dx) is computed once, and multiplying both sides transforms the left side into d/dx[μy], making the solution a single integration. This method is preferred over variation of parameters for first-order equations because it's computationally simpler.",
  'exact': "The exact equation method is chosen because ∂M/∂y = ∂N/∂x, confirming the equation is a total differential dF = 0. Finding the potential function F by integration is direct and yields the implicit solution F(x,y) = C without any additional transformations.",
  'bernoulli': "The Bernoulli substitution v = y^(1−n) is selected because it linearizes the nonlinear yⁿ term. After substitution, the equation becomes a standard linear first-order ODE in v, solvable by the integrating factor method. This is more systematic than ad hoc approaches.",
  'riccati': "The Riccati reduction method is selected: given a known particular solution y_p, the substitution y = y_p + 1/v transforms the equation into a first-order linear ODE in v. If no particular solution is known, the alternative transformation y = −u'/(Ru) converts to a second-order linear ODE, which may be easier to solve depending on the coefficients.",
  'homogeneous-coefficients': "The substitution v = y/x is chosen because the equation's homogeneity means dy/dx depends only on the ratio y/x. This substitution reduces the equation to a separable ODE in v and x, which can then be integrated directly.",
  'clairaut': "For Clairaut equations y = xy' + f(y'), the general solution is obtained immediately by replacing y' with an arbitrary constant C, giving the family of lines y = Cx + f(C). The singular solution — the envelope of these lines — is found by eliminating p from y = xp + f(p) and 0 = x + f'(p).",
  'lagrange-equation': "The Lagrange method proceeds by differentiating y = xφ(p) + ψ(p) with respect to x, using dy = p·dx, to obtain a first-order LINEAR equation for x as a function of p. This linear ODE is solved by standard methods, and the parametric pair {x(p), y(p)} gives the complete solution.",
  'second-order-constant-coeff': "The characteristic equation method is chosen because constant coefficients allow us to assume exponential solutions y = e^(rx). Substituting into the ODE produces a polynomial in r whose roots directly give the solution form. For nonhomogeneous equations, undetermined coefficients or variation of parameters find the particular solution.",
  'cauchy-euler': "The power-function trial y = x^r is selected because x²y'', xy', and y all produce terms proportional to x^r after differentiation, yielding an algebraic equation in r. Alternatively, the substitution t = ln(x) converts to a constant-coefficient equation.",
  'second-order-variable-coeff': "For variable-coefficient equations, the method depends on the point type: power series at ordinary points, Frobenius method at regular singular points, or numerical methods for general cases. If one solution is known, reduction of order provides the second.",
  'higher-order-constant-coeff': "The characteristic polynomial method extends naturally: factor the nth-degree polynomial, and each root (with multiplicity) contributes independent solutions. Complex roots contribute oscillatory terms, repeated roots contribute polynomial-exponential terms.",
  'higher-order-variable-coeff': "Higher-order variable-coefficient equations typically require power series, Wronskian-based reduction of order (given partial solutions), or numerical methods. Green's function techniques can handle nonhomogeneous cases systematically.",
  'system-of-odes': "Eigenvalue decomposition of the coefficient matrix A is selected because it diagonalizes the system, decoupling it into independent scalar ODEs. Each eigenvalue-eigenvector pair contributes one solution trajectory. For non-diagonalizable matrices, generalized eigenvectors extend this approach via Jordan normal form.",
  'partial-de': "The method is selected based on PDE classification: separation of variables for bounded domains with simple geometry, transform methods (Fourier/Laplace) for unbounded domains, method of characteristics for first-order and hyperbolic equations, and finite difference/element methods for complex geometries.",
};

function getMethodSelectionGuide(type: EquationType): string {
  return methodGuideMap[type] || "The solving method is selected based on the equation's structure: its order, linearity, coefficient type, and special forms. The classifier identifies the optimal approach to minimize computational complexity while ensuring the solution is exact when possible.";
}

// =====================================================================
// EQUATION DETECTOR REASON — ALL TYPES
// =====================================================================

const detectorReasonMap: Record<string, string> = {
  'separable': "This equation is classified as separable because the derivative y' can be expressed as a product f(x)·g(y) — a function of x alone multiplied by a function of y alone. This factored structure allows variables to be moved to opposite sides of the equation.",
  'linear-first-order': "This equation is classified as linear first-order because y and y' appear to the first power only (no products like y·y' or powers like y²), and the highest derivative is y'. The general form y' + P(x)y = Q(x) matches this pattern.",
  'exact': "This equation is classified as exact because it has the form M(x,y)dx + N(x,y)dy = 0 and satisfies the exactness condition ∂M/∂y = ∂N/∂x. This means there exists a potential function F(x,y) whose total differential equals the left-hand side.",
  'bernoulli': "This equation is classified as Bernoulli because it matches the form y' + P(x)y = Q(x)yⁿ where n ≠ 0 and n ≠ 1. The presence of the yⁿ term makes it nonlinear, but the specific structure allows linearization via substitution.",
  'riccati': "This equation is classified as Riccati because it contains a y² term alongside linear and constant terms: y' = P(x) + Q(x)y + R(x)y². The quadratic nonlinearity in y is the hallmark of the Riccati type, distinguishing it from both linear (no y²) and Bernoulli (no constant P(x) term) equations.",
  'homogeneous-coefficients': "This equation is classified as homogeneous because both M(x,y) and N(x,y) have the same total degree of homogeneity. Equivalently, dy/dx can be written as a function of y/x alone. This scaling symmetry enables the substitution v = y/x.",
  'clairaut': "This equation is classified as Clairaut because it has the specific form y = xy' + f(y') — linear in both x and y, with a nonlinear function of y' as the free term. This structure guarantees a general solution of straight lines plus a singular envelope solution.",
  'lagrange-equation': "This equation is classified as a Lagrange equation because it has the form y = xφ(y') + ψ(y'), where φ(y') ≠ y'. When φ(y') = y', it reduces to the Clairaut form. The key feature is that y appears linearly, and the dependence on y' is through two arbitrary functions.",
  'second-order-constant-coeff': "This equation is classified as a second-order linear ODE with constant coefficients because: (1) the highest derivative is y'', (2) y, y', and y'' appear linearly, and (3) their coefficients are constants (not functions of x).",
  'cauchy-euler': "This equation is classified as Cauchy-Euler because each term has the form x^k · y^(k), where the power of x matches the order of the derivative. This special structure (x²y'' + axy' + by = 0) allows power-function trial solutions.",
  'second-order-variable-coeff': "This equation is classified as a second-order linear ODE with variable coefficients because the highest derivative is y'', the equation is linear in y, y', y'', but at least one coefficient is a non-constant function of x.",
  'higher-order-constant-coeff': "This equation is classified as a higher-order linear ODE with constant coefficients because it involves derivatives of order 3 or higher, the equation is linear, and all coefficients are constants.",
  'higher-order-variable-coeff': "This equation is classified as a higher-order linear ODE with variable coefficients because it involves derivatives of order 3 or higher with at least one coefficient being a function of the independent variable.",
  'system-of-odes': "This is classified as a system of ODEs because it involves multiple unknown functions (x₁(t), x₂(t), ...) coupled through their derivatives. The system X' = AX has constant matrix coefficients, enabling eigenvalue-based solution methods.",
  'partial-de': "This is classified as a partial differential equation (PDE) because the unknown function u depends on two or more independent variables (e.g., x and t), and the equation involves partial derivatives with respect to these variables.",
};

function getDetectorReason(type: EquationType, h1: string): string {
  if (detectorReasonMap[type]) return detectorReasonMap[type];
  const name = typeDisplayNames[type] || type;
  return `This equation is classified as a ${name} based on its structural properties: the order and degree of derivatives present, the linearity of terms, and the form of coefficients. The classification determines the optimal solving strategy.`;
}

// =====================================================================
// PAGE TYPE EMPHASIS
// =====================================================================

function getPageTypeEmphasis(slug: string, canonicalType: string): EliteContent['pageTypeEmphasis'] {
  if (canonicalType.includes('calculator')) return 'calculator';
  if (canonicalType.includes('solver')) return 'solver';
  if (canonicalType.includes('example')) return 'example';
  if (canonicalType.includes('tutorial') || canonicalType.includes('method')) return 'tutorial';
  if (canonicalType.includes('solve')) return 'solve';
  return 'calculator';
}

// =====================================================================
// MAIN GENERATOR
// =====================================================================

export function generateEliteContent(equation: string, h1: string, slug: string, canonicalType?: string): EliteContent {
  let classification: ClassificationResult;
  try {
    classification = classifyEquation(equation);
  } catch {
    classification = {
      order: 0, degree: 1, isLinear: true, isHomogeneous: false,
      isAutonomous: false, hasConstantCoefficients: false,
      type: 'algebraic', variables: { independent: 'x', dependent: 'y' },
      recommendedMethods: [{ name: "Direct Computation", description: "Solve step by step", priority: 1 }],
      properties: ["Algebraic"], difficulty: 'basic',
    };
  }

  // Override type based on slug/h1 keywords for better matching
  let effectiveType = classification.type;
  const combined = (slug + " " + h1).toLowerCase();
  if (combined.includes("bernoulli")) effectiveType = 'bernoulli';
  else if (combined.includes("riccati")) effectiveType = 'riccati';
  else if (combined.includes("exact")) effectiveType = 'exact';
  else if (combined.includes("separab")) effectiveType = 'separable';
  else if (combined.includes("cauchy") || combined.includes("euler-eq")) effectiveType = 'cauchy-euler';
  else if (combined.includes("clairaut")) effectiveType = 'clairaut';
  else if (combined.includes("lagrange") && !combined.includes("multiplier")) effectiveType = 'lagrange-equation';
  else if (combined.includes("homogeneous") && !combined.includes("non")) effectiveType = 'homogeneous-coefficients';
  else if (combined.includes("system")) effectiveType = 'system-of-odes';
  else if (combined.includes("partial") || combined.includes("pde") || combined.includes("heat-eq") || combined.includes("wave-eq") || combined.includes("laplace-eq")) effectiveType = 'partial-de';
  else if (combined.includes("integrating-factor") || combined.includes("linear-first") || combined.includes("first-order-linear")) effectiveType = 'linear-first-order';
  else if (combined.includes("second-order") || combined.includes("characteristic")) effectiveType = 'second-order-constant-coeff';
  else if (combined.includes("higher-order")) effectiveType = 'higher-order-constant-coeff';
  else if (combined.includes("reduction-of-order")) effectiveType = 'second-order-variable-coeff';
  else if (combined.includes("power-series")) effectiveType = 'second-order-variable-coeff';

  return {
    classificationPanel: buildClassificationPanel({ ...classification, type: effectiveType }),
    specialCases: getSpecialCases(effectiveType),
    comparisonTable: getComparisonTable(effectiveType),
    symbolDefinitions: getSymbolDefinitions(effectiveType),
    expertInsights: getExpertInsights(effectiveType),
    solutionInterpretation: getSolutionInterpretation(effectiveType),
    methodSelectionGuide: getMethodSelectionGuide(effectiveType),
    equationDetectorReason: getDetectorReason(effectiveType, h1),
    pageTypeEmphasis: getPageTypeEmphasis(slug, canonicalType || ''),
  };
}
