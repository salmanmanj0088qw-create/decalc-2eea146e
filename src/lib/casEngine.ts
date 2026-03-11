/**
 * Computer Algebra System (CAS) Engine
 * Wraps mathjs and algebrite for real symbolic computation.
 * Used as the primary solver; falls back to regex patterns if CAS fails.
 */
import { create, all } from 'mathjs';

const math = create(all);

// Algebrite loaded dynamically
let algebriteModule: any = null;
let algebriteLoading = false;
let algebriteReady = false;

// Eagerly start loading Algebrite
function initAlgebrite() {
  if (algebriteLoading) return;
  algebriteLoading = true;
  import('algebrite').then(m => {
    algebriteModule = m.default || m;
    algebriteReady = true;
  }).catch(() => {
    algebriteReady = false;
  });
}
initAlgebrite();

function getAlg(): any {
  return algebriteModule;
}

interface CASResult {
  success: boolean;
  result?: string;
  latex?: string;
  steps?: { number: number; title: string; content: string; result?: string }[];
  equationType?: string;
  method?: string;
  finalAnswer?: string;
}

// ==================== DERIVATIVE ENGINE ====================
export function casDerivative(expr: string, variable = 'x'): CASResult {
  const cleaned = expr
    .replace(/derivative\s*(of)?\s*/i, '')
    .replace(/d\/dx\s*\[?\s*/i, '')
    .replace(/differentiate\s*/i, '')
    .replace(/\]$/, '')
    .replace(/[²]/g, '^2').replace(/[³]/g, '^3').replace(/[⁴]/g, '^4')
    .replace(/[⁵]/g, '^5').replace(/[⁶]/g, '^6')
    .trim();

  if (!cleaned) return { success: false };

  try {
    const node = math.parse(cleaned);
    const derivative = math.derivative(node, variable);
    const simplified = math.simplify(derivative);
    const result = simplified.toString();
    
    return {
      success: true,
      result,
      equationType: 'Derivative',
      method: 'Symbolic differentiation (power rule, chain rule, product rule)',
      finalAnswer: `d/d${variable}[${cleaned}] = ${result}`,
      steps: [
        { number: 1, title: 'Identify the expression', content: `f(${variable}) = ${cleaned}`, result: `Expression to differentiate` },
        { number: 2, title: 'Apply differentiation rules', content: `Using power rule, chain rule, product/quotient rules as needed.`, result: `f'(${variable}) computed` },
        { number: 3, title: 'Simplify', content: `Simplify the result.`, result },
      ],
    };
  } catch {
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
            finalAnswer: `d/d${variable}[${cleaned}] = ${result}`,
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
    .replace(/antiderivative\s*(of)?\s*/i, '')
    .replace(/∫\s*/g, '')
    .replace(/\s*d[a-z]$/i, '')
    .replace(/\s*dx$/i, '')
    .replace(/[²]/g, '^2').replace(/[³]/g, '^3').replace(/[⁴]/g, '^4')
    .replace(/[⁵]/g, '^5')
    .trim();

  if (!cleaned) return { success: false };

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
          finalAnswer: `∫${cleaned} d${variable} = ${result} + C`,
          steps: [
            { number: 1, title: 'Identify the integrand', content: `∫ ${cleaned} d${variable}`, result: 'Integrand parsed' },
            { number: 2, title: 'Apply integration technique', content: 'Using antiderivative rules (power rule, substitution, parts as needed).', result: 'Antiderivative computed' },
            { number: 3, title: 'Add constant of integration', content: 'Indefinite integral requires + C.', result: `${result} + C` },
          ],
        };
      }
    } catch {}
  }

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
    if (result && result !== 'nil' && !result.includes('Stop') && result !== cleaned) {
      return {
        success: true,
        result,
        equationType: 'Factorization',
        method: 'Polynomial factoring (CAS)',
        finalAnswer: `${cleaned} = ${result}`,
        steps: [
          { number: 1, title: 'Identify polynomial', content: cleaned, result: 'Polynomial parsed' },
          { number: 2, title: 'Factor', content: 'Apply factoring algorithm.', result },
        ],
      };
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
    return {
      success: true,
      result,
      finalAnswer: `Simplified: ${result}`,
      equationType: 'Simplification',
      method: 'Algebraic simplification',
      steps: [
        { number: 1, title: 'Parse expression', content: cleaned, result: 'Parsed' },
        { number: 2, title: 'Simplify', content: 'Apply algebraic rules.', result },
      ],
    };
  } catch {
    return { success: false };
  }
}

// ==================== EVALUATE EXPRESSION ====================
export function casEvaluate(expr: string): CASResult {
  try {
    const cleaned = expr
      .replace(/[²]/g, '^2').replace(/[³]/g, '^3')
      .trim();
    const result = math.evaluate(cleaned);
    const str = typeof result === 'number' ? String(result) : result.toString();
    return {
      success: true,
      result: str,
      finalAnswer: `${cleaned} = ${str}`,
      equationType: 'Arithmetic',
      method: 'Direct evaluation',
      steps: [
        { number: 1, title: 'Evaluate', content: `${cleaned} = ${str}`, result: str },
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
      .replace(/taylor\s*(of|for|series)?\s*/i, '')
      .replace(/maclaurin\s*(of|for|series)?\s*/i, '')
      .replace(/[²]/g, '^2').replace(/[³]/g, '^3')
      .trim();
    const result = alg.run(`taylor(${cleaned}, x, ${order}, ${center})`);
    if (result && result !== 'nil' && !result.includes('Stop')) {
      return {
        success: true,
        result,
        equationType: 'Taylor series',
        method: `Taylor expansion about x = ${center}, order ${order}`,
        finalAnswer: `Taylor(${cleaned}) = ${result}`,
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

// ==================== EQUATION SOLVER ====================
export function casSolveEquation(equation: string): CASResult {
  const alg = getAlg();
  if (!alg) return { success: false };

  try {
    const cleaned = equation
      .replace(/solve\s*(for\s*x?)?\s*/i, '')
      .replace(/[²]/g, '^2').replace(/[³]/g, '^3').replace(/[⁴]/g, '^4')
      .trim();

    if (cleaned.includes('=')) {
      const [lhs, rhs] = cleaned.split('=').map(s => s.trim());
      const expr = rhs === '0' ? lhs : `(${lhs}) - (${rhs})`;
      const result = alg.run(`roots(${expr}, x)`);
      if (result && result !== 'nil' && !result.includes('Stop')) {
        return {
          success: true,
          result: `x = ${result}`,
          equationType: 'Algebraic equation',
          method: 'Root finding (CAS)',
          finalAnswer: `x = ${result}`,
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

// ==================== GENERAL CAS DISPATCHER ====================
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

  // Equation solving
  if (n.includes('= 0') || n.includes('solve')) {
    const r = casSolveEquation(input);
    if (r.success) return r;
  }

  // Try derivative for any unmatched expression with mathjs
  try {
    const r = casDerivative(input);
    if (r.success) return r;
  } catch {}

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
  } catch {
    return null;
  }
}

export function mathjsEval(expr: string, scope?: Record<string, number>): number | null {
  try {
    const result = math.evaluate(expr, scope);
    return typeof result === 'number' ? result : null;
  } catch {
    return null;
  }
}
