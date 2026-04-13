/**
 * Elite Content Engine
 * Generates unique, equation-type-specific content blocks for every page.
 * Replaces generic boilerplate with deep, contextual educational content.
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
}

// =====================================================================
// CLASSIFICATION PANEL GENERATION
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
// SPECIAL CASES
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
  'riccati': [
    { condition: "No particular solution is known", behavior: "The Riccati equation generally cannot be solved in closed form without knowing at least one particular solution y_p(x). Numerical methods may be needed." },
    { condition: "R(x) = 0", behavior: "Reduces to a Bernoulli equation with n = 2 or a linear equation, depending on the remaining terms." },
  ],
  'algebraic': [
    { condition: "Discriminant equals zero", behavior: "The polynomial has repeated roots — the factored form includes squared or higher-power factors." },
    { condition: "Leading coefficient is zero", behavior: "The equation degenerates to a lower degree. A supposed quadratic becomes linear, changing the solution count." },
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
  'second-order': [
    { name: "Constant Coefficients", form: "ay'' + by' + cy = g(x)", method: "Characteristic equation", keyDifference: "Coefficients a, b, c are constants — yields exponential/trig solutions" },
    { name: "Cauchy-Euler", form: "x²y'' + axy' + by = g(x)", method: "Substitution y = xʳ", keyDifference: "Coefficients are specific powers of x — yields power-function solutions" },
    { name: "Variable Coefficients", form: "P(x)y'' + Q(x)y' + R(x)y = g(x)", method: "Power series / numerical", keyDifference: "General x-dependent coefficients — no closed-form guaranteed" },
  ],
  'transforms': [
    { name: "Laplace Transform", form: "L{f} = ∫₀^∞ e^(-st)f(t)dt", method: "Transform → Algebra → Invert", keyDifference: "Ideal for IVPs, handles discontinuities and impulses" },
    { name: "Fourier Transform", form: "F{f} = ∫ e^(-iωx)f(x)dx", method: "Transform → Algebra → Invert", keyDifference: "Best for PDEs on infinite domains, frequency analysis" },
    { name: "Power Series", form: "y = Σ aₙxⁿ", method: "Substitute + match coefficients", keyDifference: "Works for variable-coefficient ODEs near ordinary points" },
  ],
};

function getComparisonTable(type: EquationType): ComparisonEntry[] {
  if (['separable', 'linear-first-order', 'exact', 'bernoulli', 'riccati', 'homogeneous-coefficients', 'clairaut', 'reducible'].includes(type)) {
    return comparisonGroups['first-order'];
  }
  if (['second-order-constant-coeff', 'second-order-variable-coeff', 'cauchy-euler'].includes(type)) {
    return comparisonGroups['second-order'];
  }
  return comparisonGroups['transforms'];
}

// =====================================================================
// SYMBOL DEFINITIONS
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
  'second-order-constant-coeff': [
    { symbol: "a, b, c", meaning: "Constant coefficients", context: "In ay'' + by' + cy = g(x)" },
    { symbol: "r", meaning: "Roots of characteristic equation ar²+br+c=0", context: "Determine solution form" },
    { symbol: "Δ = b²−4ac", meaning: "Discriminant", context: "Classifies roots as real distinct, repeated, or complex" },
    { symbol: "yₕ", meaning: "Complementary (homogeneous) solution", context: "Solves ay'' + by' + cy = 0" },
    { symbol: "yₚ", meaning: "Particular solution", context: "Any one solution of the full nonhomogeneous equation" },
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
// EXPERT INSIGHTS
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
  'second-order-constant-coeff': [
    { title: "Resonance Detection", content: "If the forcing function g(x) contains e^(rx) or cos(βx) where r or ±βi is a root of the characteristic equation, standard undetermined coefficients fails. Multiply the guess by x (or x²) — this is the modification rule." },
    { title: "Energy Interpretation", content: "For my'' + cy' + ky = 0: m is mass, c is damping, k is stiffness. The discriminant c²−4mk determines whether the system oscillates (underdamped), returns monotonically (overdamped), or is at the boundary (critically damped)." },
  ],
  'cauchy-euler': [
    { title: "Substitution to Constant Coefficients", content: "The substitution t = ln(x) transforms any Cauchy-Euler equation into a constant-coefficient equation in the new variable t. This reveals the deep connection between power-function and exponential solutions." },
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
// SOLUTION INTERPRETATION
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
  'second-order-constant-coeff': {
    geometricMeaning: "The solution space is a 2D plane spanned by two independent solutions. Every particular solution corresponds to a point in this plane, determined by two initial conditions y(0) and y'(0).",
    physicalMeaning: "Describes oscillatory systems: masses on springs, pendulums, electrical circuits. The damping ratio ζ = c/(2√(mk)) controls whether the system oscillates (ζ < 1), returns monotonically (ζ > 1), or is at the fastest non-oscillatory return (ζ = 1).",
    behaviorDescription: "Underdamped: decaying oscillations. Overdamped: exponential decay without crossing equilibrium. Critically damped: fastest non-oscillatory decay. Undamped: eternal oscillation at natural frequency.",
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
// METHOD SELECTION GUIDE
// =====================================================================

const methodGuideMap: Record<string, string> = {
  'separable': "Separation of variables is chosen because the right-hand side factors as a product f(x)·g(y). This is always the first method to try — if the equation is separable, it's the simplest and most direct path to the solution. No integrating factor or substitution is needed.",
  'linear-first-order': "The integrating factor method is selected because the equation is linear in y and y'. The factor μ(x) = e^(∫P(x)dx) is computed once, and multiplying both sides transforms the left side into d/dx[μy], making the solution a single integration. This method is preferred over variation of parameters for first-order equations because it's computationally simpler.",
  'exact': "The exact equation method is chosen because ∂M/∂y = ∂N/∂x, confirming the equation is a total differential dF = 0. Finding the potential function F by integration is direct and yields the implicit solution F(x,y) = C without any additional transformations.",
  'bernoulli': "The Bernoulli substitution v = y^(1−n) is selected because it linearizes the nonlinear yⁿ term. After substitution, the equation becomes a standard linear first-order ODE in v, solvable by the integrating factor method. This is more systematic than ad hoc approaches.",
  'second-order-constant-coeff': "The characteristic equation method is chosen because constant coefficients allow us to assume exponential solutions y = e^(rx). Substituting into the ODE produces a polynomial in r whose roots directly give the solution form. For nonhomogeneous equations, undetermined coefficients or variation of parameters find the particular solution.",
  'cauchy-euler': "The power-function trial y = x^r is selected because x²y'', xy', and y all produce terms proportional to x^r after differentiation, yielding an algebraic equation in r. Alternatively, the substitution t = ln(x) converts to a constant-coefficient equation.",
};

function getMethodSelectionGuide(type: EquationType): string {
  return methodGuideMap[type] || "The solving method is selected based on the equation's structure: its order, linearity, coefficient type, and special forms. The classifier identifies the optimal approach to minimize computational complexity while ensuring the solution is exact when possible.";
}

// =====================================================================
// EQUATION DETECTOR REASON
// =====================================================================

const detectorReasonMap: Record<string, string> = {
  'separable': "This equation is classified as separable because the derivative y' can be expressed as a product f(x)·g(y) — a function of x alone multiplied by a function of y alone. This factored structure allows variables to be moved to opposite sides of the equation.",
  'linear-first-order': "This equation is classified as linear first-order because y and y' appear to the first power only (no products like y·y' or powers like y²), and the highest derivative is y'. The general form y' + P(x)y = Q(x) matches this pattern.",
  'exact': "This equation is classified as exact because it has the form M(x,y)dx + N(x,y)dy = 0 and satisfies the exactness condition ∂M/∂y = ∂N/∂x. This means there exists a potential function F(x,y) whose total differential equals the left-hand side.",
  'bernoulli': "This equation is classified as Bernoulli because it matches the form y' + P(x)y = Q(x)yⁿ where n ≠ 0 and n ≠ 1. The presence of the yⁿ term makes it nonlinear, but the specific structure allows linearization via substitution.",
  'second-order-constant-coeff': "This equation is classified as a second-order linear ODE with constant coefficients because: (1) the highest derivative is y'', (2) y, y', and y'' appear linearly, and (3) their coefficients are constants (not functions of x).",
  'cauchy-euler': "This equation is classified as Cauchy-Euler because each term has the form x^k · y^(k), where the power of x matches the order of the derivative. This special structure (x²y'' + axy' + by = 0) allows power-function trial solutions.",
};

function getDetectorReason(type: EquationType, h1: string): string {
  if (detectorReasonMap[type]) return detectorReasonMap[type];
  const name = typeDisplayNames[type] || type;
  return `This equation is classified as a ${name} based on its structural properties: the order and degree of derivatives present, the linearity of terms, and the form of coefficients. The classification determines the optimal solving strategy.`;
}

// =====================================================================
// MAIN GENERATOR
// =====================================================================

export function generateEliteContent(equation: string, h1: string, slug: string): EliteContent {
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
  else if (combined.includes("exact")) effectiveType = 'exact';
  else if (combined.includes("separab")) effectiveType = 'separable';
  else if (combined.includes("riccati")) effectiveType = 'riccati';
  else if (combined.includes("cauchy") || combined.includes("euler-eq")) effectiveType = 'cauchy-euler';
  else if (combined.includes("clairaut")) effectiveType = 'clairaut';
  else if (combined.includes("integrating-factor") || combined.includes("linear-first") || combined.includes("first-order-linear")) effectiveType = 'linear-first-order';
  else if (combined.includes("second-order") || combined.includes("characteristic")) effectiveType = 'second-order-constant-coeff';

  return {
    classificationPanel: buildClassificationPanel({ ...classification, type: effectiveType }),
    specialCases: getSpecialCases(effectiveType),
    comparisonTable: getComparisonTable(effectiveType),
    symbolDefinitions: getSymbolDefinitions(effectiveType),
    expertInsights: getExpertInsights(effectiveType),
    solutionInterpretation: getSolutionInterpretation(effectiveType),
    methodSelectionGuide: getMethodSelectionGuide(effectiveType),
    equationDetectorReason: getDetectorReason(effectiveType, h1),
  };
}
