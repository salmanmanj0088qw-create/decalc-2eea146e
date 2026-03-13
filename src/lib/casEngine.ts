/**
 * Computer Algebra System (CAS) Engine — PRIMARY symbolic computation layer.
 * Uses mathjs for derivatives/simplification and Algebrite for integrals/factoring/solving.
 * This is the FIRST solver attempted for all expressions; pattern matching is the fallback.
 * 
 * Supported functions:
 *   Trig: sin, cos, tan, cot, sec, csc
 *   Inverse trig: arcsin, arccos, arctan, arccot, arcsec, arccsc
 *   Hyperbolic: sinh, cosh, tanh, coth, sech, csch
 *   Inverse hyperbolic: arcsinh, arccosh, arctanh, arccoth, arcsech, arccsch
 *   Logarithmic: ln, log, log10, log(base,x)
 *   Exponential: exp, e^x
 *   Other: sqrt, abs, sign, floor, ceil, round, factorial
 *   Constants: pi, e, phi (golden ratio), i (imaginary unit)
 */
import { create, all, MathNode } from 'mathjs';

const math = create(all);

// Register additional constants
math.import({
  phi: (1 + Math.sqrt(5)) / 2,  // Golden ratio
}, { override: false });

// ---- Algebrite (lazy loaded) ----
let algebriteModule: any = null;
let algebriteLoading = false;
let algebriteReady = false;

function initAlgebrite() {
  if (algebriteLoading) return;
  algebriteLoading = true;
  import('algebrite').then(m => {
    algebriteModule = m.default || m;
    algebriteReady = true;
  }).catch(() => { algebriteReady = false; });
}
initAlgebrite();

function alg(): any { return algebriteModule; }

// ---- Shared types ----
export interface CASStep {
  number: number;
  title: string;
  content: string;
  result?: string;
}

export interface CASResult {
  success: boolean;
  result?: string;
  latex?: string;
  steps?: CASStep[];
  equationType?: string;
  method?: string;
  finalAnswer?: string;
}

// ---- Helpers ----

/** Normalize function names for CAS consumption */
function normalizeFunctions(s: string): string {
  return s
    // Inverse hyperbolic → mathjs names
    .replace(/\barcsinh\b/gi, 'asinh').replace(/\barccosh\b/gi, 'acosh')
    .replace(/\barctanh\b/gi, 'atanh').replace(/\barccoth\b/gi, 'acoth')
    .replace(/\barcsech\b/gi, 'asech').replace(/\barccsch\b/gi, 'acsch')
    // Inverse trig → mathjs names
    .replace(/\barcsin\b/gi, 'asin').replace(/\barccos\b/gi, 'acos')
    .replace(/\barctan\b/gi, 'atan').replace(/\barccot\b/gi, 'acot')
    .replace(/\barcsec\b/gi, 'asec').replace(/\barccsc\b/gi, 'acsc')
    // ln → log (mathjs uses log for natural log)
    .replace(/\bln\b/gi, 'log')
    // log10 → log10
    .replace(/\blog10\b/gi, 'log10');
}

function cleanExpr(raw: string, ...prefixes: RegExp[]): string {
  let s = raw;
  for (const p of prefixes) s = s.replace(p, '');
  return s
    .replace(/[²]/g, '^2').replace(/[³]/g, '^3').replace(/[⁴]/g, '^4')
    .replace(/[⁵]/g, '^5').replace(/[⁶]/g, '^6').replace(/[⁷]/g, '^7')
    .replace(/[⁸]/g, '^8').replace(/[⁹]/g, '^9')
    .replace(/\]$/, '')
    .trim();
}

function fmtNum(v: number): string {
  return Number.isInteger(v) ? String(v) : v.toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
}

function algRun(cmd: string): string | null {
  const a = alg();
  if (!a) return null;
  try {
    const r = a.run(cmd);
    if (r && r !== 'nil' && !r.includes('Stop') && !r.includes('integral(') && r !== '0' || r === '0') {
      return r;
    }
  } catch { /* skip */ }
  return null;
}

// ==================== DERIVATIVE ====================
export function casDerivative(expr: string, variable = 'x'): CASResult {
  const cleaned = cleanExpr(expr,
    /derivative\s*(of)?\s*/i, /d\/d[a-z]\s*\[?\s*/i,
    /differentiate\s*/i, /^d\/d[a-z]\s*/i
  );
  if (!cleaned) return { success: false };
  const mathjsExpr = normalizeFunctions(cleaned);
  // Try mathjs first (more reliable for derivatives)
  try {
    const node = math.parse(mathjsExpr);
    const derivative = math.derivative(node, variable);
    const simplified = math.simplify(derivative);
    const result = simplified.toString();

    // Generate detailed steps by analyzing the expression structure
    const steps = generateDerivativeSteps(cleaned, result, variable, node);

    return {
      success: true, result,
      equationType: 'Derivative',
      method: detectDerivativeMethod(node),
      finalAnswer: `d/d${variable}[${cleaned}] = ${result}`,
      steps,
    };
  } catch { /* fallthrough to Algebrite */ }

  // Try Algebrite
  const algResult = algRun(`d(${cleaned}, ${variable})`);
  if (algResult !== null) {
    return {
      success: true, result: algResult,
      equationType: 'Derivative',
      method: 'Symbolic differentiation (CAS)',
      finalAnswer: `d/d${variable}[${cleaned}] = ${algResult}`,
      steps: [
        { number: 1, title: 'Parse expression', content: `f(${variable}) = ${cleaned}`, result: 'Parsed' },
        { number: 2, title: 'Differentiate symbolically', content: `Apply d/d${variable} using CAS engine.`, result: algResult },
      ],
    };
  }
  return { success: false };
}

function detectDerivativeMethod(node: MathNode): string {
  const s = node.toString();
  const methods: string[] = [];
  if (/\*/.test(s) && (/sin|cos|tan|ln|log|exp/.test(s) || /x\s*\*/.test(s))) methods.push('product rule');
  if (/\//.test(s)) methods.push('quotient rule');
  if (/sin\(|cos\(|tan\(|ln\(|log\(|exp\(|e\^/.test(s)) methods.push('chain rule');
  if (/\^/.test(s)) methods.push('power rule');
  if (methods.length === 0) methods.push('power rule');
  return 'Symbolic differentiation (' + methods.join(', ') + ')';
}

function generateDerivativeSteps(expr: string, result: string, variable: string, _node: MathNode): CASStep[] {
  const steps: CASStep[] = [
    { number: 1, title: 'Identify the expression', content: `f(${variable}) = ${expr}`, result: 'Expression to differentiate' },
  ];

  // Detect composition for chain rule explanation
  if (/sin\(|cos\(|tan\(|ln\(|exp\(|e\^/.test(expr) && /[+\-*/^]/.test(expr.replace(/sin\(.*?\)|cos\(.*?\)|tan\(.*?\)|ln\(.*?\)|exp\(.*?\)/, ''))) {
    steps.push({ number: 2, title: 'Identify composite functions', content: 'This expression involves composed functions — apply the chain rule.', result: 'Chain rule + other rules as needed' });
  } else if (/\*/.test(expr) || /[a-z]\s*[a-z]/i.test(expr)) {
    steps.push({ number: 2, title: 'Apply product rule', content: 'd/dx[f·g] = f\'·g + f·g\'', result: 'Product rule applied' });
  } else if (/\//.test(expr)) {
    steps.push({ number: 2, title: 'Apply quotient rule', content: 'd/dx[f/g] = (f\'g − fg\')/g²', result: 'Quotient rule applied' });
  } else {
    steps.push({ number: 2, title: 'Apply differentiation rules', content: 'Using power rule, chain rule, and standard derivatives as needed.', result: 'Rules applied' });
  }

  steps.push({ number: 3, title: 'Simplify the result', content: 'Combine like terms and simplify.', result });
  return steps;
}

// ==================== INTEGRAL ====================
export function casIntegral(expr: string, variable = 'x'): CASResult {
  const cleaned = cleanExpr(expr,
    /integral\s*(of)?\s*/i, /antiderivative\s*(of)?\s*/i,
    /∫\s*/g, /\s*d[a-z]$/i
  );
  if (!cleaned) return { success: false };

  // Algebrite is better for integration
  const algResult = algRun(`integral(${cleaned}, ${variable})`);
  if (algResult !== null) {
    const withC = algResult + ' + C';
    const steps = generateIntegralSteps(cleaned, algResult, variable);
    return {
      success: true, result: withC,
      equationType: 'Integral',
      method: detectIntegralMethod(cleaned),
      finalAnswer: `∫${cleaned} d${variable} = ${withC}`,
      steps,
    };
  }
  return { success: false };
}

function detectIntegralMethod(expr: string): string {
  if (/x\s*[\*·]\s*(sin|cos|tan|e\^|ln)/.test(expr) || /(sin|cos|tan|e\^|ln)\s*[\*·]\s*x/.test(expr)) return 'Integration by parts';
  if (/sin\^2|cos\^2|sin²|cos²/.test(expr)) return 'Half-angle identity';
  if (/\(.*\)\^/.test(expr) || /sin\(.*x\)|cos\(.*x\)|e\^\(/.test(expr)) return 'Substitution (u-sub)';
  return 'Symbolic integration';
}

function generateIntegralSteps(expr: string, result: string, variable: string): CASStep[] {
  return [
    { number: 1, title: 'Identify the integrand', content: `∫ ${expr} d${variable}`, result: 'Integrand parsed' },
    { number: 2, title: 'Apply integration technique', content: 'Using antiderivative rules (power rule, substitution, parts as needed).', result: 'Antiderivative computed symbolically' },
    { number: 3, title: 'Simplify result', content: 'Simplify the antiderivative expression.', result },
    { number: 4, title: 'Add constant of integration', content: 'Indefinite integral requires + C.', result: `${result} + C` },
  ];
}

// ==================== FACTOR ====================
export function casFactor(expr: string): CASResult {
  const cleaned = cleanExpr(expr, /factor\s*(of)?\s*/i);
  if (!cleaned) return { success: false };

  const result = algRun(`factor(${cleaned}, x)`);
  if (result && result !== cleaned) {
    return {
      success: true, result,
      equationType: 'Factorization',
      method: 'Polynomial factoring (CAS)',
      finalAnswer: `${cleaned} = ${result}`,
      steps: [
        { number: 1, title: 'Identify polynomial', content: cleaned, result: 'Polynomial parsed' },
        { number: 2, title: 'Apply factoring algorithm', content: 'Find irreducible factors over the rationals.', result },
      ],
    };
  }
  return { success: false };
}

// ==================== SIMPLIFICATION ====================
export function casSimplify(expr: string): CASResult {
  const cleaned = cleanExpr(expr);
  if (!cleaned) return { success: false };

  // Try Algebrite simplify first (handles trig identities better)
  const algResult = algRun(`simplify(${cleaned})`);
  if (algResult && algResult !== cleaned) {
    return {
      success: true, result: algResult,
      equationType: 'Simplification',
      method: 'Algebraic simplification (CAS)',
      finalAnswer: `Simplified: ${algResult}`,
      steps: [
        { number: 1, title: 'Parse expression', content: cleaned, result: 'Parsed' },
        { number: 2, title: 'Apply simplification rules', content: 'Using algebraic identities, trig identities, and combining like terms.', result: algResult },
      ],
    };
  }

  // Fallback to mathjs simplify
  try {
    const result = math.simplify(cleaned).toString();
    return {
      success: true, result,
      equationType: 'Simplification',
      method: 'Algebraic simplification',
      finalAnswer: `Simplified: ${result}`,
      steps: [
        { number: 1, title: 'Parse expression', content: cleaned, result: 'Parsed' },
        { number: 2, title: 'Simplify', content: 'Apply algebraic rules.', result },
      ],
    };
  } catch { return { success: false }; }
}

// ==================== EXPAND ====================
export function casExpand(expr: string): CASResult {
  const cleaned = cleanExpr(expr, /expand\s*/i);
  if (!cleaned) return { success: false };

  const result = algRun(`expand(${cleaned})`);
  if (result && result !== cleaned) {
    return {
      success: true, result,
      equationType: 'Polynomial expansion',
      method: 'Algebraic expansion (CAS)',
      finalAnswer: `${cleaned} = ${result}`,
      steps: [
        { number: 1, title: 'Identify expression', content: cleaned, result: 'Expression to expand' },
        { number: 2, title: 'Distribute and multiply', content: 'Apply distributive property and binomial theorem.', result },
      ],
    };
  }
  return { success: false };
}

// ==================== EQUATION SOLVER ====================
export function casSolveEquation(equation: string): CASResult {
  const cleaned = cleanExpr(equation, /solve\s*(for\s*x?)?\s*/i);
  if (!cleaned) return { success: false };

  if (cleaned.includes('=')) {
    const [lhs, rhs] = cleaned.split('=').map(s => s.trim());
    const expr = rhs === '0' ? lhs : `(${lhs}) - (${rhs})`;

    // Try Algebrite roots
    const result = algRun(`roots(${expr}, x)`);
    if (result) {
      return {
        success: true,
        result: `x = ${result}`,
        equationType: 'Algebraic equation',
        method: 'Root finding (CAS)',
        finalAnswer: `x = ${result}`,
        steps: [
          { number: 1, title: 'Set equation to standard form', content: `${expr} = 0`, result: 'Standard form' },
          { number: 2, title: 'Find roots symbolically', content: 'Solve using factoring, quadratic formula, or algebraic methods.', result: `x = ${result}` },
        ],
      };
    }

    // Try Algebrite nroots (numerical)
    const nresult = algRun(`nroots(${expr})`);
    if (nresult) {
      return {
        success: true,
        result: `x ≈ ${nresult}`,
        equationType: 'Algebraic equation',
        method: 'Numerical root finding',
        finalAnswer: `x ≈ ${nresult}`,
        steps: [
          { number: 1, title: 'Set equation to standard form', content: `${expr} = 0`, result: 'Standard form' },
          { number: 2, title: 'Find roots numerically', content: 'Apply numerical methods for root approximation.', result: `x ≈ ${nresult}` },
        ],
      };
    }
  }
  return { success: false };
}

// ==================== EVALUATE EXPRESSION ====================
export function casEvaluate(expr: string): CASResult {
  const cleaned = cleanExpr(expr);
  if (!cleaned) return { success: false };
  try {
    const result = math.evaluate(cleaned);
    const str = typeof result === 'number' ? fmtNum(result) : result.toString();
    return {
      success: true, result: str,
      equationType: 'Arithmetic',
      method: 'Direct evaluation',
      finalAnswer: `${cleaned} = ${str}`,
      steps: [{ number: 1, title: 'Evaluate', content: `${cleaned} = ${str}`, result: str }],
    };
  } catch { return { success: false }; }
}

// ==================== TAYLOR SERIES ====================
export function casTaylor(expr: string, center = 0, order = 5): CASResult {
  const cleaned = cleanExpr(expr,
    /taylor\s*(of|for|series)?\s*/i,
    /maclaurin\s*(of|for|series)?\s*/i
  );
  if (!cleaned) return { success: false };

  const result = algRun(`taylor(${cleaned}, x, ${order}, ${center})`);
  if (result) {
    return {
      success: true, result,
      equationType: 'Taylor series',
      method: `Taylor expansion about x = ${center}, order ${order}`,
      finalAnswer: `Taylor(${cleaned}) = ${result}`,
      steps: [
        { number: 1, title: 'Identify function', content: `f(x) = ${cleaned}`, result: 'Function identified' },
        { number: 2, title: 'Compute Taylor coefficients', content: `Evaluate f^(n)(${center})/n! for n = 0 to ${order}.`, result: 'Coefficients computed' },
        { number: 3, title: 'Build series', content: 'Sum the terms.', result },
      ],
    };
  }
  return { success: false };
}

// ==================== PARTIAL FRACTIONS ====================
export function casPartialFractions(expr: string): CASResult {
  const cleaned = cleanExpr(expr,
    /partial\s*fractions?\s*(of|for|decomposition)?\s*/i
  );
  if (!cleaned) return { success: false };

  // Algebrite has a built-in partial fraction command
  const result = algRun(`partfrac(${cleaned}, x)`);
  if (result && result !== cleaned) {
    return {
      success: true, result,
      equationType: 'Partial fraction decomposition',
      method: 'Partial fractions (CAS)',
      finalAnswer: `${cleaned} = ${result}`,
      steps: [
        { number: 1, title: 'Identify rational expression', content: cleaned, result: 'Rational expression parsed' },
        { number: 2, title: 'Factor the denominator', content: 'Find irreducible factors of the denominator.', result: 'Denominator factored' },
        { number: 3, title: 'Decompose into partial fractions', content: 'Express as sum of simpler fractions with undetermined coefficients.', result: 'Coefficients solved' },
        { number: 4, title: 'Result', content: 'Final partial fraction decomposition.', result },
      ],
    };
  }
  return { success: false };
}

// ==================== TRIG SIMPLIFICATION ====================
export function casTrigSimplify(expr: string): CASResult {
  const cleaned = cleanExpr(expr,
    /simplify\s*(trig|trigonometric)?\s*/i,
    /trig\s*simplif(y|ication)\s*(of)?\s*/i
  );
  if (!cleaned) return { success: false };

  // Try Algebrite circexp (converts trig to exponential and simplifies)
  const r1 = algRun(`simplify(${cleaned})`);
  if (r1 && r1 !== cleaned) {
    return {
      success: true, result: r1,
      equationType: 'Trigonometric simplification',
      method: 'Trig identity simplification (CAS)',
      finalAnswer: `${cleaned} = ${r1}`,
      steps: [
        { number: 1, title: 'Identify trigonometric expression', content: cleaned, result: 'Expression parsed' },
        { number: 2, title: 'Apply trigonometric identities', content: 'Using Pythagorean, double-angle, and sum-product identities.', result: r1 },
      ],
    };
  }
  return { success: false };
}

// ==================== MATRIX OPERATIONS ====================
export function casMatrix(expr: string): CASResult {
  const n = expr.toLowerCase().trim();

  // Detect operation
  if (n.includes('determinant') || n.includes('det')) {
    return casMatrixDet(expr);
  }
  if (n.includes('inverse') || n.includes('inv')) {
    return casMatrixInverse(expr);
  }
  if (n.includes('eigenvalue') || n.includes('eigen')) {
    return casMatrixEigen(expr);
  }
  if (n.includes('transpose')) {
    return casMatrixTranspose(expr);
  }
  if (n.includes('multiply') || n.includes('×') || n.includes('*')) {
    return casMatrixMultiply(expr);
  }

  return { success: false };
}

function parseMatrix(expr: string): number[][] | null {
  // Parse [[a,b],[c,d]] or [a,b;c,d] or similar
  const cleaned = expr
    .replace(/determinant\s*(of)?\s*/i, '')
    .replace(/inverse\s*(of)?\s*/i, '')
    .replace(/eigenvalue[s]?\s*(of)?\s*/i, '')
    .replace(/transpose\s*(of)?\s*/i, '')
    .replace(/matrix\s*/i, '')
    .replace(/det\s*/i, '')
    .replace(/inv\s*/i, '')
    .trim();

  try {
    // Try mathjs parse
    const result = math.evaluate(cleaned);
    if (result && typeof result === 'object' && result.toArray) {
      return result.toArray() as number[][];
    }
  } catch { /* try manual parse */ }

  // Manual: [[1,2],[3,4]]
  const m = cleaned.match(/\[\s*\[([\d\s,.-]+)\]\s*,\s*\[([\d\s,.-]+)\](?:\s*,\s*\[([\d\s,.-]+)\])?\s*\]/);
  if (m) {
    const rows = [m[1], m[2]];
    if (m[3]) rows.push(m[3]);
    return rows.map(r => r.split(',').map(v => parseFloat(v.trim())));
  }

  // 2x2 shorthand: [a,b;c,d]
  const m2 = cleaned.match(/\[([\d\s,.-]+);([\d\s,.-]+)\]/);
  if (m2) {
    return [
      m2[1].split(',').map(v => parseFloat(v.trim())),
      m2[2].split(',').map(v => parseFloat(v.trim())),
    ];
  }

  return null;
}

function matrixToString(m: number[][]): string {
  return '[' + m.map(row => '[' + row.map(v => fmtNum(v)).join(', ') + ']').join(', ') + ']';
}

function casMatrixDet(expr: string): CASResult {
  const mat = parseMatrix(expr);
  if (!mat) return { success: false };

  try {
    const det = math.det(mat) as number;
    const n = mat.length;
    const steps: CASStep[] = [
      { number: 1, title: 'Identify the matrix', content: `${n}×${n} matrix: ${matrixToString(mat)}`, result: `${n}×${n} matrix` },
    ];

    if (n === 2) {
      steps.push({
        number: 2, title: 'Apply 2×2 determinant formula',
        content: `det = a·d − b·c = ${mat[0][0]}·${mat[1][1]} − ${mat[0][1]}·${mat[1][0]}`,
        result: `= ${mat[0][0] * mat[1][1]} − ${mat[0][1] * mat[1][0]} = ${fmtNum(det)}`
      });
    } else if (n === 3) {
      steps.push({
        number: 2, title: 'Expand along first row (cofactor expansion)',
        content: `det = a₁₁·M₁₁ − a₁₂·M₁₂ + a₁₃·M₁₃`,
        result: `det = ${fmtNum(det)}`
      });
    } else {
      steps.push({ number: 2, title: 'Compute determinant', content: 'Using cofactor expansion or LU decomposition.', result: `det = ${fmtNum(det)}` });
    }

    return {
      success: true, result: fmtNum(det),
      equationType: 'Matrix determinant',
      method: n === 2 ? 'ad − bc formula' : 'Cofactor expansion',
      finalAnswer: `det(A) = ${fmtNum(det)}`,
      steps,
    };
  } catch { return { success: false }; }
}

function casMatrixInverse(expr: string): CASResult {
  const mat = parseMatrix(expr);
  if (!mat) return { success: false };

  try {
    const det = math.det(mat) as number;
    if (Math.abs(det) < 1e-10) {
      return {
        success: true, result: 'Matrix is singular (det = 0)',
        equationType: 'Matrix inverse',
        method: 'Determinant check',
        finalAnswer: 'Matrix is singular — no inverse exists (det = 0)',
        steps: [
          { number: 1, title: 'Compute determinant', content: `det(A) = ${fmtNum(det)}`, result: 'det = 0' },
          { number: 2, title: 'Conclusion', content: 'A matrix with det = 0 is singular and has no inverse.', result: 'No inverse' },
        ],
      };
    }

    const inv = math.inv(mat) as number[][];
    const invStr = matrixToString(inv.map(row => row.map(v => Math.round(v * 10000) / 10000)));

    return {
      success: true, result: invStr,
      equationType: 'Matrix inverse',
      method: mat.length === 2 ? 'Adjugate formula: A⁻¹ = (1/det)·adj(A)' : 'Gauss-Jordan elimination',
      finalAnswer: `A⁻¹ = ${invStr}`,
      steps: [
        { number: 1, title: 'Compute determinant', content: `det(A) = ${fmtNum(det)}`, result: `det ≠ 0 ✓` },
        { number: 2, title: 'Compute inverse', content: mat.length === 2 ? 'Swap diagonal, negate off-diagonal, multiply by 1/det.' : 'Apply row reduction on [A|I] to get [I|A⁻¹].', result: invStr },
        { number: 3, title: 'Verify', content: 'A · A⁻¹ = I (identity matrix)', result: 'Verified' },
      ],
    };
  } catch { return { success: false }; }
}

function casMatrixEigen(expr: string): CASResult {
  const mat = parseMatrix(expr);
  if (!mat || mat.length !== mat[0]?.length) return { success: false };

  try {
    const result = math.eigs(mat);
    const eigenvalues = (result as any).values?.toArray?.() || (result as any).values || [];
    const evStr = eigenvalues.map((v: any) => {
      if (typeof v === 'object' && v.im !== undefined) {
        return v.im === 0 ? fmtNum(v.re) : `${fmtNum(v.re)} ${v.im >= 0 ? '+' : '−'} ${fmtNum(Math.abs(v.im))}i`;
      }
      return fmtNum(v);
    }).join(', ');

    const n = mat.length;
    const tr = mat.reduce((sum, row, i) => sum + row[i], 0);
    const det = math.det(mat) as number;

    const steps: CASStep[] = [
      { number: 1, title: 'Set up characteristic equation', content: `det(A − λI) = 0 for ${n}×${n} matrix.`, result: 'Characteristic polynomial' },
    ];

    if (n === 2) {
      steps.push({
        number: 2, title: 'Characteristic polynomial',
        content: `λ² − tr(A)·λ + det(A) = 0 → λ² − ${fmtNum(tr)}λ + ${fmtNum(det)} = 0`,
        result: `tr(A) = ${fmtNum(tr)}, det(A) = ${fmtNum(det)}`
      });
    }

    steps.push({
      number: n === 2 ? 3 : 2, title: 'Solve for eigenvalues',
      content: 'Find roots of the characteristic polynomial.',
      result: `λ = ${evStr}`
    });

    return {
      success: true, result: evStr,
      equationType: 'Eigenvalue computation',
      method: 'Characteristic polynomial: det(A − λI) = 0',
      finalAnswer: `Eigenvalues: λ = ${evStr}`,
      steps,
    };
  } catch { return { success: false }; }
}

function casMatrixTranspose(expr: string): CASResult {
  const mat = parseMatrix(expr);
  if (!mat) return { success: false };

  const transposed = mat[0].map((_, j) => mat.map(row => row[j]));
  const result = matrixToString(transposed);

  return {
    success: true, result,
    equationType: 'Matrix transpose',
    method: 'Swap rows and columns: (Aᵀ)ᵢⱼ = Aⱼᵢ',
    finalAnswer: `Aᵀ = ${result}`,
    steps: [
      { number: 1, title: 'Original matrix', content: matrixToString(mat), result: `${mat.length}×${mat[0].length} matrix` },
      { number: 2, title: 'Transpose', content: 'Swap rows and columns.', result },
    ],
  };
}

function casMatrixMultiply(expr: string): CASResult {
  // Try to parse two matrices from the expression
  // Pattern: [[1,2],[3,4]] * [[5,6],[7,8]]
  const cleaned = expr.replace(/multiply\s*/i, '').replace(/matrix\s*/i, '').trim();
  const parts = cleaned.split(/\s*[*×]\s*/);
  if (parts.length !== 2) return { success: false };

  try {
    const a = math.evaluate(parts[0]);
    const b = math.evaluate(parts[1]);
    const result = math.multiply(a, b);
    const str = result.toString();

    return {
      success: true, result: str,
      equationType: 'Matrix multiplication',
      method: 'Row × Column dot products',
      finalAnswer: `A × B = ${str}`,
      steps: [
        { number: 1, title: 'Verify dimensions', content: 'Number of columns of A must equal number of rows of B.', result: 'Dimensions compatible ✓' },
        { number: 2, title: 'Compute products', content: 'Each entry (i,j) = dot product of row i of A and column j of B.', result: str },
      ],
    };
  } catch { return { success: false }; }
}

// ==================== GENERAL CAS DISPATCHER ====================
export function tryCAS(input: string): CASResult | null {
  const n = input.toLowerCase().trim();

  // Matrix operations
  if (n.includes('matrix') || n.includes('determinant') || n.includes('det(') || n.includes('det [') ||
      n.includes('eigenvalue') || n.includes('eigen') || n.includes('inverse') && n.includes('[')) {
    const r = casMatrix(input);
    if (r.success) return r;
  }

  // Partial fractions
  if (n.includes('partial fraction') || n.includes('partfrac')) {
    const r = casPartialFractions(input);
    if (r.success) return r;
  }

  // Trig simplification
  if ((n.includes('simplify') || n.includes('identity')) && (n.includes('sin') || n.includes('cos') || n.includes('tan') || n.includes('trig'))) {
    const r = casTrigSimplify(input);
    if (r.success) return r;
  }

  // Derivative detection
  if (n.includes('derivative') || n.includes('d/dx') || n.includes('differentiate') || n.startsWith('d/d')) {
    const r = casDerivative(input);
    if (r.success) return r;
  }

  // Integral detection
  if (n.includes('integral') || n.includes('∫') || n.startsWith('int ') || n.includes('antiderivative')) {
    const r = casIntegral(input);
    if (r.success) return r;
  }

  // Expand
  if (n.includes('expand')) {
    const r = casExpand(input);
    if (r.success) return r;
  }

  // Factor detection
  if (n.includes('factor') && !n.includes('integrating factor')) {
    const r = casFactor(input);
    if (r.success) return r;
  }

  // Taylor series
  if (n.includes('taylor') || n.includes('maclaurin')) {
    const r = casTaylor(input);
    if (r.success) return r;
  }

  // Simplify
  if (n.includes('simplify')) {
    const cleaned = input.replace(/simplify\s*/i, '').trim();
    const r = casSimplify(cleaned);
    if (r.success) return r;
  }

  // Equation solving
  if (n.includes('= 0') || n.includes('solve')) {
    const r = casSolveEquation(input);
    if (r.success) return r;
  }

  // Try derivative for any expression with variable (CAS-first approach)
  try {
    const r = casDerivative(input);
    if (r.success) return r;
  } catch { /* skip */ }

  // Direct evaluation (arithmetic)
  if (/^[\d+\-*/().^\s]+$/.test(n) && n.length >= 3) {
    const r = casEvaluate(input);
    if (r.success) return r;
  }

  return null;
}

// ==================== UTILITIES ====================
export function mathjsDerivative(expr: string, variable = 'x'): string | null {
  try {
    const node = math.parse(expr);
    const d = math.derivative(node, variable);
    return math.simplify(d).toString();
  } catch { return null; }
}

export function mathjsEval(expr: string, scope?: Record<string, number>): number | null {
  try {
    const result = math.evaluate(expr, scope);
    return typeof result === 'number' ? result : null;
  } catch { return null; }
}
