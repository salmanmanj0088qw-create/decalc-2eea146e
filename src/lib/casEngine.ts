/**
 * Computer Algebra System (CAS) Engine
 * Wraps mathjs and algebrite for real symbolic computation.
 * Used as the primary solver; falls back to regex patterns if CAS fails.
 */
import { create, all, MathNode } from 'mathjs';

const math = create(all);

// Lazy-load Algebrite (it's heavy)
let Algebrite: any = null;
async function getAlgebrite() {
  if (!Algebrite) {
    try {
      Algebrite = await import('algebrite');
    } catch {
      Algebrite = null;
    }
  }
  return Algebrite;
}

// Synchronous Algebrite reference (loaded on first use)
let algebriteSyncLoaded = false;
let algebriteSync: any = null;
try {
  // @ts-ignore - algebrite doesn't have great types
  algebriteSync = require('algebrite');
  algebriteSyncLoaded = true;
} catch {
  try {
    // Dynamic import fallback for ESM
    import('algebrite').then(m => {
      algebriteSync = m.default || m;
      algebriteSyncLoaded = true;
    }).catch(() => {});
  } catch {}
}

function getAlg(): any {
  return algebriteSync;
}

interface CASResult {
  success: boolean;
  result?: string;
  latex?: string;
  steps?: { number: number; title: string; content: string; result?: string }[];
  equationType?: string;
  method?: string;
}

// ==================== DERIVATIVE ENGINE ====================
export function casDerivative(expr: string, variable = 'x'): CASResult {
  // Normalize input
  const cleaned = expr
    .replace(/derivative\s*(of)?\s*/i, '')
    .replace(/d\/dx\s*\[?\s*/i, '')
    .replace(/\]$/, '')
    .replace(/[²]/g, '^2').replace(/[³]/g, '^3').replace(/[⁴]/g, '^4')
    .replace(/[⁵]/g, '^5').replace(/[⁶]/g, '^6')
    .trim();

  try {
    // Try mathjs first
    const node = math.parse(cleaned);
    const derivative = math.derivative(node, variable);
    const simplified = math.simplify(derivative);
    const result = simplified.toString();
    const latex = simplified.toTex();
    
    return {
      success: true,
      result,
      latex,
      equationType: 'Derivative',
      method: 'Symbolic differentiation (power rule, chain rule, product rule)',
      steps: [
        { number: 1, title: 'Identify the expression', content: `f(${variable}) = ${cleaned}`, result: `Expression to differentiate` },
        { number: 2, title: 'Apply differentiation rules', content: `Using power rule, chain rule, product/quotient rules as needed.`, result: `f\'(${variable}) computed` },
        { number: 3, title: 'Simplify', content: `Simplify the result.`, result },
      ],
      finalAnswer: `d/d${variable}[${cleaned}] = ${result}`,
    } as any;
  } catch (e1) {
    // Try Algebrite
    const alg = getAlg();
    if (alg) {
      try {
        const result = alg.run(`d(${cleaned}, ${variable})`);
        if (result && result !== 'nil' && !result.includes('Stop')) {
          return {
            success: true,
            result,
            equationType: 'Derivative',
            method: 'Symbolic differentiation (CAS)',
            steps: [
              { number: 1, title: 'Parse expression', content: `f(${variable}) = ${cleaned}`, result: 'Parsed' },
              { number: 2, title: 'Differentiate symbolically', content: `Apply d/d${variable} using CAS engine.`, result },
            ],
          };
        }
      } catch {}
    }
  }
  return { success: false };
}

// ==================== INTEGRAL ENGINE ====================
export function casIntegral(expr: string, variable = 'x'): CASResult {
  const cleaned = expr
    .replace(/integral\s*(of)?\s*/i, '')
    .replace(/∫\s*/g, '')
    .replace(/\s*d[a-z]$/i, '')
    .replace(/\s*dx$/i, '')
    .replace(/[²]/g, '^2').replace(/[³]/g, '^3').replace(/[⁴]/g, '^4')
    .replace(/[⁵]/g, '^5')
    .trim();

  // Try Algebrite first (better at integration than mathjs)
  const alg = getAlg();
  if (alg) {
    try {
      const result = alg.run(`integral(${cleaned}, ${variable})`);
      if (result && result !== 'nil' && !result.includes('Stop') && !result.includes('integral(')) {
        return {
          success: true,
          result: result + ' + C',
          equationType: 'Integral',
          method: 'Symbolic integration',
          steps: [
            { number: 1, title: 'Identify the integrand', content: `∫ ${cleaned} d${variable}`, result: 'Integrand parsed' },
            { number: 2, title: 'Apply integration technique', content: 'Using antiderivative rules (power rule, substitution, parts as needed).', result: 'Antiderivative computed' },
            { number: 3, title: 'Add constant of integration', content: 'Indefinite integral requires + C.', result: `${result} + C` },
          ],
        };
      }
    } catch {}
  }

  // Fallback: try common patterns with mathjs
  try {
    // Simple power rule
    const powerMatch = cleaned.match(/^(-?\d*\.?\d*)\s*\*?\s*x\s*\^?\s*(\d+)$/);
    if (powerMatch) {
      const coeff = powerMatch[1] === '' || powerMatch[1] === undefined ? 1 : parseFloat(powerMatch[1]);
      const exp = parseInt(powerMatch[2]);
      const newExp = exp + 1;
      const newCoeff = coeff / newExp;
      const coeffStr = newCoeff === 1 ? '' : Number.isInteger(newCoeff) ? `${newCoeff}` : `${coeff}/${newExp}`;
      return {
        success: true,
        result: `${coeffStr}x^${newExp} + C`,
        equationType: 'Integral',
        method: 'Power rule',
        steps: [
          { number: 1, title: 'Apply power rule', content: `∫x^n dx = x^(n+1)/(n+1) + C`, result: `n = ${exp}` },
          { number: 2, title: 'Compute', content: `∫${cleaned} d${variable} = ${coeffStr}x^${newExp} + C`, result: `${coeffStr}x^${newExp} + C` },
        ],
      };
    }
  } catch {}
  
  return { success: false };
}

// ==================== EQUATION SOLVER ====================
export function casSolveEquation(equation: string): CASResult {
  const alg = getAlg();
  if (!alg) return { success: false };

  try {
    // Normalize
    const cleaned = equation
      .replace(/[²]/g, '^2').replace(/[³]/g, '^3').replace(/[⁴]/g, '^4')
      .replace(/[⁵]/g, '^5')
      .trim();

    // If it has '= 0', solve for x
    if (cleaned.includes('=')) {
      const [lhs, rhs] = cleaned.split('=').map(s => s.trim());
      const expr = rhs === '0' ? lhs : `(${lhs}) - (${rhs})`;
      const result = alg.run(`roots(${expr}, x)`);
      if (result && result !== 'nil' && !result.includes('Stop')) {
        return {
          success: true,
          result: `x = ${result}`,
          equationType: 'Algebraic equation',
          method: 'Root finding',
          steps: [
            { number: 1, title: 'Set equation to zero', content: `${expr} = 0`, result: 'Standard form' },
            { number: 2, title: 'Find roots', content: 'Solve using algebraic methods.', result: `x = ${result}` },
          ],
        };
      }
    }
  } catch {}

  return { success: false };
}

// ==================== SIMPLIFICATION ====================
export function casSimplify(expr: string): CASResult {
  try {
    const cleaned = expr
      .replace(/[²]/g, '^2').replace(/[³]/g, '^3').replace(/[⁴]/g, '^4')
      .trim();
    const result = math.simplify(cleaned).toString();
    return { success: true, result };
  } catch {
    const alg = getAlg();
    if (alg) {
      try {
        const result = alg.run(`simplify(${expr})`);
        if (result && result !== 'nil') return { success: true, result };
      } catch {}
    }
  }
  return { success: false };
}

// ==================== EVALUATE EXPRESSION ====================
export function casEvaluate(expr: string): CASResult {
  try {
    const cleaned = expr
      .replace(/[²]/g, '^2').replace(/[³]/g, '^3')
      .trim();
    const result = math.evaluate(cleaned);
    return {
      success: true,
      result: typeof result === 'number' ? String(result) : result.toString(),
    };
  } catch {
    return { success: false };
  }
}

// ==================== MATRIX OPERATIONS ====================
export function casMatrix(expr: string): CASResult {
  try {
    const result = math.evaluate(expr);
    return {
      success: true,
      result: math.format(result),
      equationType: 'Matrix operation',
      method: 'Linear algebra',
      steps: [
        { number: 1, title: 'Parse matrix expression', content: expr, result: 'Parsed' },
        { number: 2, title: 'Compute result', content: 'Apply matrix operation.', result: math.format(result) },
      ],
    };
  } catch {
    return { success: false };
  }
}

// ==================== TAYLOR SERIES ====================
export function casTaylor(expr: string, center = 0, order = 5): CASResult {
  const alg = getAlg();
  if (!alg) return { success: false };

  try {
    const cleaned = expr
      .replace(/taylor\s*(of|for)?\s*/i, '')
      .replace(/[²]/g, '^2').replace(/[³]/g, '^3')
      .trim();
    const result = alg.run(`taylor(${cleaned}, x, ${order}, ${center})`);
    if (result && result !== 'nil' && !result.includes('Stop')) {
      return {
        success: true,
        result,
        equationType: 'Taylor series',
        method: `Taylor expansion about x = ${center}, order ${order}`,
        steps: [
          { number: 1, title: 'Identify function', content: `f(x) = ${cleaned}`, result: 'Function identified' },
          { number: 2, title: 'Compute Taylor coefficients', content: `Evaluate f^(n)(${center})/n! for n = 0 to ${order}.`, result: 'Coefficients computed' },
          { number: 3, title: 'Build series', content: `Sum the terms.`, result },
        ],
      };
    }
  } catch {}
  return { success: false };
}

// ==================== FACTOR ====================
export function casFactor(expr: string): CASResult {
  const alg = getAlg();
  if (!alg) return { success: false };

  try {
    const cleaned = expr
      .replace(/factor\s*(of)?\s*/i, '')
      .replace(/[²]/g, '^2').replace(/[³]/g, '^3')
      .trim();
    const result = alg.run(`factor(${cleaned}, x)`);
    if (result && result !== 'nil' && !result.includes('Stop')) {
      return {
        success: true,
        result,
        equationType: 'Factorization',
        method: 'Polynomial factoring',
        steps: [
          { number: 1, title: 'Identify polynomial', content: cleaned, result: 'Polynomial parsed' },
          { number: 2, title: 'Factor', content: 'Apply factoring algorithm.', result },
        ],
      };
    }
  } catch {}
  return { success: false };
}

// ==================== GENERAL CAS DISPATCHER ====================
/**
 * Attempts to solve any math expression using CAS libraries.
 * Returns null if CAS cannot handle the input.
 */
export function tryCAS(input: string): CASResult | null {
  const n = input.toLowerCase().trim();

  // Derivative detection
  if (n.includes('derivative') || n.includes('d/dx') || n.includes('differentiate') || n.startsWith("d/d")) {
    const r = casDerivative(input);
    if (r.success) return r;
  }

  // Integral detection  
  if (n.includes('integral') || n.includes('∫') || n.startsWith('int ') || n.includes('antiderivative')) {
    const r = casIntegral(input);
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

  // Equation solving (last resort for algebraic equations)
  if (n.includes('= 0') || n.includes('solve')) {
    const cleaned = input.replace(/solve\s*(for\s*x?)?\s*/i, '').trim();
    const r = casSolveEquation(cleaned);
    if (r.success) return r;
  }

  // Direct evaluation (arithmetic)
  if (/^[\d+\-*/().^sqrt\s]+$/.test(n)) {
    const r = casEvaluate(input);
    if (r.success) return r;
  }

  return null;
}

// ==================== MATH.JS DERIVATIVE UTILITY ====================
/**
 * Compute symbolic derivative using mathjs, returning string.
 * Returns null on failure.
 */
export function mathjsDerivative(expr: string, variable = 'x'): string | null {
  try {
    const node = math.parse(expr);
    const d = math.derivative(node, variable);
    return math.simplify(d).toString();
  } catch {
    return null;
  }
}

/**
 * Evaluate a math expression numerically
 */
export function mathjsEval(expr: string, scope?: Record<string, number>): number | null {
  try {
    const result = math.evaluate(expr, scope);
    return typeof result === 'number' ? result : null;
  } catch {
    return null;
  }
}
