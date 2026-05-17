/**
 * Equation Classifier Engine
 * Detects order, degree, linearity, type, and recommends solving methods.
 * Designed to be the most comprehensive DE classifier on the web.
 */

export interface ClassificationResult {
  order: number;
  degree: number;
  isLinear: boolean;
  isHomogeneous: boolean;
  isAutonomous: boolean;
  hasConstantCoefficients: boolean;
  type: EquationType;
  subtype?: string;
  variables: { independent: string; dependent: string };
  recommendedMethods: { name: string; description: string; priority: number }[];
  properties: string[];
  normalForm?: string;
  difficulty: 'basic' | 'intermediate' | 'advanced' | 'expert';
}

export type EquationType =
  | 'separable'
  | 'linear-first-order'
  | 'exact'
  | 'bernoulli'
  | 'riccati'
  | 'homogeneous-coefficients'
  | 'reducible'
  | 'clairaut'
  | 'lagrange-equation'
  | 'second-order-constant-coeff'
  | 'second-order-variable-coeff'
  | 'cauchy-euler'
  | 'higher-order-constant-coeff'
  | 'higher-order-variable-coeff'
  | 'system-of-odes'
  | 'partial-de'
  | 'algebraic'
  | 'unknown';

interface ParsedODE {
  raw: string;
  normalized: string;
  order: number;
  degree: number;
  terms: ODETerm[];
}

interface ODETerm {
  coefficient: string;
  derivativeOrder: number; // 0 = y, 1 = y', 2 = y'', etc.
  power: number; // exponent on the derivative itself
  isNonlinear: boolean;
}

/**
 * Main classifier entry point
 */
export function classifyEquation(input: string): ClassificationResult {
  const normalized = normalizeForClassification(input);
  
  // Detect if it's a PDE
  if (isPDE(normalized)) {
    return classifyPDE(normalized);
  }
  
  // Detect if it's a system
  if (isSystem(normalized)) {
    return classifySystem(normalized);
  }

  // Detect if it's purely algebraic (no derivatives)
  if (!hasDerivatives(normalized)) {
    return classifyAlgebraic(normalized);
  }

  // Parse ODE structure
  const parsed = parseODE(normalized);
  
  // Determine properties
  const isLinear = checkLinearity(parsed);
  const isHomogeneous = checkHomogeneity(normalized, isLinear);
  const isAutonomous = checkAutonomy(normalized);
  const hasConstCoeff = checkConstantCoefficients(normalized, parsed.order);
  
  // Classify type
  const type = determineType(normalized, parsed, isLinear, isHomogeneous, hasConstCoeff);
  const subtype = determineSubtype(normalized, type, parsed);
  
  // Get recommended methods
  const methods = getRecommendedMethods(type, parsed.order, isLinear, isHomogeneous, hasConstCoeff);
  
  // Compute properties list
  const properties = buildProperties(parsed, isLinear, isHomogeneous, isAutonomous, hasConstCoeff);
  
  // Difficulty assessment
  const difficulty = assessDifficulty(type, parsed.order, isLinear);
  
  return {
    order: parsed.order,
    degree: parsed.degree,
    isLinear,
    isHomogeneous,
    isAutonomous,
    hasConstantCoefficients: hasConstCoeff,
    type,
    subtype,
    variables: { independent: 'x', dependent: 'y' },
    recommendedMethods: methods,
    properties,
    difficulty,
  };
}

function normalizeForClassification(input: string): string {
  let s = input.trim();
  s = s.replace(/d²y\/dx²/g, "y''");
  s = s.replace(/d³y\/dx³/g, "y'''");
  s = s.replace(/d\^?(\d)y\/dx\^?(\d)/g, (_m, n1) => "y" + "'".repeat(parseInt(n1)));
  s = s.replace(/dy\/dx/g, "y'");
  s = s.replace(/[²]/g, '^2').replace(/[³]/g, '^3');
  s = s.replace(/[−–]/g, '-');
  return s;
}

function isPDE(s: string): boolean {
  return /∂/.test(s) || /\\partial/.test(s) || /∂u\/∂/.test(s) || /u_[xyt]{2}/i.test(s);
}

function isSystem(s: string): boolean {
  return (s.includes('\n') && (s.match(/y'|x'|z'/g) || []).length >= 2) ||
    /dx\/dt.*dy\/dt/s.test(s) || /x'.*y'/s.test(s);
}

function hasDerivatives(s: string): boolean {
  if (/y['′]+/.test(s) || /dy\/dx/.test(s) || /d\^?\dy/.test(s) || /y'/.test(s)) return true;
  // Differential-form notation: M dx + N dy = 0
  if (/\bdx\b/.test(s) && /\bdy\b/.test(s)) return true;
  return false;
}

function parseODE(s: string): ParsedODE {
  // Determine order by counting highest prime
  let order = 0;
  const primeMatches = s.match(/y['′]+/g) || [];
  for (const m of primeMatches) {
    const primeCount = (m.match(/['′]/g) || []).length;
    order = Math.max(order, primeCount);
  }
  if (order === 0 && /y/.test(s)) order = 0; // algebraic in y
  
  // Determine degree - the power of the highest order derivative
  let degree = 1;
  const highOrderPattern = new RegExp(`y${"'".repeat(order)}\\s*\\^\\s*(\\d+)`);
  const degreeMatch = s.match(highOrderPattern);
  if (degreeMatch) degree = parseInt(degreeMatch[1]);
  // Also check (y')^n patterns
  const parenPattern = new RegExp(`\\(y${"'".repeat(order)}\\)\\s*\\^\\s*(\\d+)`);
  const parenMatch = s.match(parenPattern);
  if (parenMatch) degree = parseInt(parenMatch[1]);
  
  return {
    raw: s,
    normalized: s,
    order,
    degree,
    terms: [], // simplified - full term parsing not needed for classification
  };
}

function checkLinearity(parsed: ParsedODE): boolean {
  const s = parsed.normalized;
  // Non-linear indicators: y*y', y'^2, (y')^2, y^2, sin(y), cos(y'), y*y, y²
  if (/y\s*\*\s*y'/.test(s) || /y'\s*\*\s*y/.test(s)) return false;
  if (/y\s*\^\s*[2-9]/.test(s) || /y²/.test(s)) return false;
  if (/\(y'\)\s*\^\s*[2-9]/.test(s) || /y'\s*\^\s*[2-9]/.test(s)) return false;
  if (/y\s*\*\s*y/.test(s)) return false;
  if (/(sin|cos|tan|exp|ln)\s*\(\s*y\s*\)/.test(s)) return false;
  if (/(sin|cos|tan|exp|ln)\s*\(\s*y'\s*\)/.test(s)) return false;
  if (parsed.degree > 1) return false;
  return true;
}

function checkHomogeneity(s: string, isLinear: boolean): boolean {
  if (!isLinear) {
    // For non-linear: check if f(tx, ty) = t^n * f(x, y)
    // Simplified: check if RHS is 0
    const sides = s.split('=');
    if (sides.length === 2) {
      const rhs = sides[1].trim();
      return rhs === '0' || rhs === '';
    }
    return false;
  }
  // For linear: check if RHS (non-homogeneous term) is 0
  const sides = s.split('=');
  if (sides.length === 2) {
    const rhs = sides[1].trim();
    return rhs === '0' || rhs === '';
  }
  return false;
}

function checkAutonomy(s: string): boolean {
  // Autonomous: no explicit x dependence
  // Remove derivative terms, then check for x
  const stripped = s.replace(/y['′]+/g, '').replace(/\by\b/g, '');
  return !/\bx\b/.test(stripped);
}

function checkConstantCoefficients(s: string, order: number): boolean {
  if (order === 0) return false;
  // Check if coefficients of y, y', y'', etc. are constants (not functions of x)
  // Simplified: check if x appears as a coefficient (not in RHS)
  const sides = s.split('=');
  const lhs = sides[0] || s;
  // If x appears in LHS multiplied with y-terms, it's variable coefficients
  if (/x\s*\*?\s*y['′]/.test(lhs) || /x\^?\d*\s*y/.test(lhs)) return false;
  if (/x\s*y['′]/.test(lhs) || /x²\s*y/.test(lhs)) return false;
  return true;
}

function determineType(
  s: string, parsed: ParsedODE, isLinear: boolean, isHomogeneous: boolean, hasConstCoeff: boolean
): EquationType {
  const { order } = parsed;
  
  if (order === 0) return 'algebraic';
  
  if (order === 1) {
    // First-order classification
    if (isSeparable(s)) return 'separable';
    if (isExact(s)) return 'exact';
    if (isBernoulli(s, isLinear)) return 'bernoulli';
    if (isRiccati(s)) return 'riccati';
    if (isHomogeneousCoefficients(s)) return 'homogeneous-coefficients';
    if (isClairaut(s)) return 'clairaut';
    if (isLinear) return 'linear-first-order';
    return 'reducible';
  }
  
  if (order === 2) {
    if (isCauchyEuler(s)) return 'cauchy-euler';
    if (hasConstCoeff) return 'second-order-constant-coeff';
    return 'second-order-variable-coeff';
  }
  
  if (order >= 3) {
    if (hasConstCoeff) return 'higher-order-constant-coeff';
    return 'higher-order-variable-coeff';
  }
  
  return 'unknown';
}

function isSeparable(s: string): boolean {
  // dy/dx = f(x)·g(y) pattern
  const sides = s.split('=');
  if (sides.length !== 2) return false;
  const rhs = sides[1].trim();
  // Check if RHS can be factored as product of x-only and y-only terms
  if (/^[^y]*$/.test(rhs) && /y/.test(sides[0])) return true; // RHS has no y
  if (/^[^x]*$/.test(rhs) && /x/.test(sides[0])) return false;
  // Pattern: x_expr * y_expr
  if (/\b\w*x\w*\s*\*\s*\w*y\w*/.test(rhs)) return true;
  if (/^x\s*\*?\s*y$/.test(rhs.replace(/\s/g, ''))) return true;
  return false;
}

function isExact(s: string): boolean {
  // M(x,y)dx + N(x,y)dy = 0 where ∂M/∂y = ∂N/∂x
  return /dx\s*\+.*dy\s*=\s*0/.test(s) || /M\s*dx\s*\+\s*N\s*dy/.test(s);
}

function isBernoulli(s: string, isLinear: boolean): boolean {
  if (isLinear) return false;
  // y' + P(x)y = Q(x)y^n where n ≠ 0, 1
  return /y'\s*\+.*y\s*=.*y\s*\^\s*[2-9]/.test(s) || /y'\s*\+.*=.*y\^/.test(s);
}

function isRiccati(s: string): boolean {
  // y' = P(x) + Q(x)y + R(x)y²
  return /y'\s*=.*y\s*\^\s*2/.test(s) || /y'\s*=.*y²/.test(s);
}

function isHomogeneousCoefficients(s: string): boolean {
  // dy/dx = f(y/x) or M(x,y)dx + N(x,y)dy = 0 with M,N same degree
  return /y\/x/.test(s) && /y'\s*=/.test(s);
}

function isClairaut(s: string): boolean {
  return /y\s*=\s*x\s*\*?\s*y'\s*\+.*\(y'\)/.test(s) || /clairaut/i.test(s);
}

function isCauchyEuler(s: string): boolean {
  return /x\^?2\s*\*?\s*y''/.test(s) || /x²\s*y''/.test(s) || /cauchy/i.test(s) || /euler.*equation/i.test(s);
}

function determineSubtype(s: string, type: EquationType, parsed: ParsedODE): string | undefined {
  switch (type) {
    case 'second-order-constant-coeff':
      if (parsed.order === 2) {
        if (checkHomogeneity(s, true)) return 'homogeneous';
        return 'non-homogeneous';
      }
      break;
    case 'linear-first-order':
      if (/e\^/.test(s) || /exp/.test(s)) return 'exponential coefficients';
      if (/sin|cos/.test(s)) return 'trigonometric forcing';
      break;
    case 'separable':
      if (/e\^/.test(s)) return 'exponential growth/decay';
      if (/1\s*\//.test(s) || /x\^-/.test(s)) return 'power-law';
      break;
  }
  return undefined;
}

function getRecommendedMethods(
  type: EquationType, order: number, isLinear: boolean, isHomogeneous: boolean, hasConstCoeff: boolean
): { name: string; description: string; priority: number }[] {
  const methods: { name: string; description: string; priority: number }[] = [];
  
  switch (type) {
    case 'separable':
      methods.push({ name: 'Separation of Variables', description: 'Move all y-terms to one side, x-terms to the other, then integrate both sides.', priority: 1 });
      methods.push({ name: 'Numerical (RK45)', description: 'Adaptive Runge-Kutta for numerical solution with error control.', priority: 3 });
      break;
    case 'linear-first-order':
      methods.push({ name: 'Integrating Factor', description: 'Multiply by μ(x) = e^(∫P(x)dx) to make the left side an exact derivative.', priority: 1 });
      methods.push({ name: 'Variation of Parameters', description: 'Find complementary solution first, then vary the constant.', priority: 2 });
      break;
    case 'exact':
      methods.push({ name: 'Exact Equation Method', description: 'Find potential function F where ∂F/∂x = M and ∂F/∂y = N.', priority: 1 });
      methods.push({ name: 'Integrating Factor', description: 'If not exact, find μ to make it exact.', priority: 2 });
      break;
    case 'bernoulli':
      methods.push({ name: 'Bernoulli Substitution', description: 'Substitute v = y^(1-n) to reduce to a linear first-order ODE.', priority: 1 });
      break;
    case 'riccati':
      methods.push({ name: 'Riccati Method', description: 'Find one particular solution, then substitute y = y_p + 1/v to reduce to Bernoulli.', priority: 1 });
      methods.push({ name: 'Numerical (RK45)', description: 'Adaptive numerical solution when analytical methods fail.', priority: 2 });
      break;
    case 'homogeneous-coefficients':
      methods.push({ name: 'Homogeneous Substitution', description: 'Substitute v = y/x (or y = vx), reduce to separable.', priority: 1 });
      break;
    case 'clairaut':
      methods.push({ name: 'Clairaut Method', description: 'General solution: y = Cx + f(C). Singular solution from envelope.', priority: 1 });
      break;
    case 'second-order-constant-coeff':
      methods.push({ name: 'Characteristic Equation', description: 'Solve ar² + br + c = 0 to get complementary solution.', priority: 1 });
      if (!isHomogeneous) {
        methods.push({ name: 'Undetermined Coefficients', description: 'Guess particular solution form based on the forcing function.', priority: 2 });
        methods.push({ name: 'Variation of Parameters', description: 'Use Wronskian to find particular solution for any forcing function.', priority: 3 });
        methods.push({ name: 'Laplace Transform', description: 'Transform to algebraic equation, solve, then inverse transform.', priority: 4 });
      }
      break;
    case 'cauchy-euler':
      methods.push({ name: 'Cauchy-Euler Substitution', description: 'Substitute y = x^r and solve the resulting algebraic equation.', priority: 1 });
      methods.push({ name: 'Substitution t = ln(x)', description: 'Transform to constant-coefficient ODE.', priority: 2 });
      break;
    case 'second-order-variable-coeff':
      methods.push({ name: 'Power Series', description: 'Assume y = Σ aₙxⁿ and find recurrence relation for coefficients.', priority: 1 });
      methods.push({ name: 'Reduction of Order', description: 'If one solution is known, find second via reduction of order.', priority: 2 });
      methods.push({ name: 'Numerical (RK45)', description: 'Adaptive numerical solution with error estimation.', priority: 3 });
      break;
    case 'higher-order-constant-coeff':
      methods.push({ name: 'Characteristic Equation', description: 'Solve the nth-degree characteristic polynomial.', priority: 1 });
      if (!isHomogeneous) {
        methods.push({ name: 'Undetermined Coefficients', description: 'Guess particular solution form.', priority: 2 });
        methods.push({ name: 'Laplace Transform', description: 'Especially useful for initial value problems.', priority: 3 });
      }
      break;
    case 'higher-order-variable-coeff':
      methods.push({ name: 'Power Series', description: 'Series solution around ordinary or regular singular points.', priority: 1 });
      methods.push({ name: 'Numerical (RK45)', description: 'Convert to first-order system and solve numerically.', priority: 2 });
      break;
    default:
      methods.push({ name: 'Numerical (RK45)', description: 'Adaptive Runge-Kutta numerical method.', priority: 1 });
  }
  
  return methods.sort((a, b) => a.priority - b.priority);
}

function buildProperties(
  parsed: ParsedODE, isLinear: boolean, isHomogeneous: boolean,
  isAutonomous: boolean, hasConstCoeff: boolean
): string[] {
  const props: string[] = [];
  props.push(`Order: ${parsed.order}`);
  props.push(`Degree: ${parsed.degree}`);
  props.push(isLinear ? 'Linear' : 'Non-linear');
  if (parsed.order > 0) {
    props.push(isHomogeneous ? 'Homogeneous' : 'Non-homogeneous');
    if (isAutonomous) props.push('Autonomous');
    if (hasConstCoeff && isLinear) props.push('Constant coefficients');
    else if (!hasConstCoeff && parsed.order > 1) props.push('Variable coefficients');
  }
  if (parsed.degree > 1) props.push(`Degree ${parsed.degree} (non-standard)`);
  return props;
}

function assessDifficulty(type: EquationType, order: number, isLinear: boolean): ClassificationResult['difficulty'] {
  if (type === 'algebraic') return 'basic';
  if (order === 1 && (type === 'separable' || type === 'linear-first-order')) return 'basic';
  if (order === 1 && (type === 'exact' || type === 'homogeneous-coefficients')) return 'intermediate';
  if (order === 1 && (type === 'bernoulli' || type === 'riccati' || type === 'clairaut')) return 'advanced';
  if (order === 2 && isLinear) return 'intermediate';
  if (order === 2 && !isLinear) return 'advanced';
  if (order >= 3) return 'expert';
  return 'intermediate';
}

function classifyPDE(s: string): ClassificationResult {
  const order = /∂²|∂\^2/.test(s) ? 2 : 1;
  let pdeType: 'elliptic' | 'parabolic' | 'hyperbolic' | 'unknown' = 'unknown';
  if (/laplace|∇²|nabla/.test(s.toLowerCase())) pdeType = 'elliptic';
  else if (/heat|diffusion/.test(s.toLowerCase()) || /∂u\/∂t.*∂²u\/∂x²/.test(s)) pdeType = 'parabolic';
  else if (/wave/.test(s.toLowerCase()) || /∂²u\/∂t².*∂²u\/∂x²/.test(s)) pdeType = 'hyperbolic';
  
  return {
    order,
    degree: 1,
    isLinear: !/u\s*\*\s*u|u\^2|u²/.test(s),
    isHomogeneous: false,
    isAutonomous: false,
    hasConstantCoefficients: true,
    type: 'partial-de',
    subtype: pdeType,
    variables: { independent: 'x, t', dependent: 'u' },
    recommendedMethods: [
      { name: 'Separation of Variables', description: 'Assume u(x,t) = X(x)T(t) and separate.', priority: 1 },
      { name: 'Fourier Transform', description: 'Transform spatial variable to reduce PDE to ODE.', priority: 2 },
      { name: 'Finite Difference', description: 'Numerical method using grid discretization.', priority: 3 },
    ],
    properties: [`PDE (${pdeType})`, `Order: ${order}`, 'Continuous domain'],
    difficulty: 'expert',
  };
}

function classifySystem(s: string): ClassificationResult {
  return {
    order: 1,
    degree: 1,
    isLinear: !/[xyz]\s*\*\s*[xyz]/.test(s),
    isHomogeneous: false,
    isAutonomous: !/\bt\b/.test(s.replace(/dt/g, '')),
    hasConstantCoefficients: true,
    type: 'system-of-odes',
    variables: { independent: 't', dependent: 'x, y' },
    recommendedMethods: [
      { name: 'Matrix Exponential', description: 'x(t) = e^(At)x₀ for linear constant-coefficient systems.', priority: 1 },
      { name: 'Eigenvalue Method', description: 'Find eigenvalues/eigenvectors of coefficient matrix.', priority: 2 },
      { name: 'Phase Plane Analysis', description: 'Classify equilibrium points and sketch phase portrait.', priority: 3 },
      { name: 'Numerical (RK45)', description: 'Solve system numerically with adaptive stepping.', priority: 4 },
    ],
    properties: ['System of ODEs', 'First-order', 'Multi-variable'],
    difficulty: 'advanced',
  };
}

function classifyAlgebraic(s: string): ClassificationResult {
  let algType = 'polynomial';
  if (/sin|cos|tan/.test(s)) algType = 'trigonometric';
  else if (/ln|log|exp|e\^/.test(s)) algType = 'transcendental';
  const degree = detectAlgebraicDegree(s);
  
  return {
    order: 0,
    degree,
    isLinear: degree <= 1,
    isHomogeneous: false,
    isAutonomous: false,
    hasConstantCoefficients: true,
    type: 'algebraic',
    subtype: algType,
    variables: { independent: 'x', dependent: 'y' },
    recommendedMethods: [
      { name: degree <= 2 ? 'Quadratic Formula' : 'Factoring', description: degree <= 2 ? 'Direct formula application.' : 'Factor and find roots.', priority: 1 },
      { name: 'Newton-Raphson', description: 'Iterative numerical root-finding.', priority: 2 },
    ],
    properties: [`Algebraic (${algType})`, `Degree: ${degree}`],
    difficulty: degree <= 2 ? 'basic' : 'intermediate',
  };
}

function detectAlgebraicDegree(s: string): number {
  const powers = s.match(/x\s*\^\s*(\d+)/g) || [];
  let maxDeg = 0;
  for (const p of powers) {
    const d = parseInt(p.replace(/x\s*\^\s*/, ''));
    if (d > maxDeg) maxDeg = d;
  }
  if (maxDeg === 0 && /x²/.test(s)) maxDeg = 2;
  if (maxDeg === 0 && /x³/.test(s)) maxDeg = 3;
  if (maxDeg === 0 && /\bx\b/.test(s)) maxDeg = 1;
  return maxDeg;
}
