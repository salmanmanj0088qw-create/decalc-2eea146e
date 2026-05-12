/**
 * ODE Slope Parser
 * Extracts f(x, y) from user-entered ODE expressions like:
 *   y' = xy, dy/dx = x^2 + y, y' + 2y = sin(x), etc.
 * Returns a callable (x, y) => number for slope fields and phase portraits.
 */
import { create, all } from 'mathjs';

const math = create(all);

/**
 * Parse an ODE string into a slope function f(x, y) where dy/dx = f(x, y).
 * Supports forms:
 *   y' = f(x,y)
 *   dy/dx = f(x,y)
 *   y' + P(x)y = Q(x)  →  f(x,y) = Q(x) - P(x)*y
 *   y' - g(x,y) = 0     →  f(x,y) = g(x,y)
 */
export function parseODEToSlopeFunction(input: string): ((x: number, y: number) => number) | null {
  try {
    let expr = input.trim();

    // Normalize notation
    expr = expr.replace(/−/g, '-').replace(/–/g, '-');
    expr = expr.replace(/[²]/g, '^2').replace(/[³]/g, '^3');
    expr = expr.replace(/·|×/g, '*');

    // Try: y' = RHS or dy/dx = RHS
    const explicitMatch = expr.match(/(?:y['′]|dy\/dx)\s*=\s*(.+)/i);
    if (explicitMatch) {
      const rhs = normalizeMathExpr(explicitMatch[1].trim());
      return buildFunction(rhs);
    }

    // Try: d²y/dx² forms — not a first-order ODE, skip
    if (/d[²2]y|y['']{2,}|d\^2y/i.test(expr)) return null;

    // Try: y' + P(x)y = Q(x) → rearrange to y' = Q(x) - P(x)y
    // General: anything with y' on LHS, rearrange
    const yPrimeIdx = expr.search(/y['′]|dy\/dx/i);
    if (yPrimeIdx >= 0) {
      // Split on '='
      const eqParts = expr.split('=');
      if (eqParts.length === 2) {
        const lhs = eqParts[0].trim();
        const rhs = eqParts[1].trim();
        // Remove y' from LHS, move rest to RHS
        const lhsWithoutYPrime = lhs
          .replace(/y['′]/g, '')
          .replace(/dy\/dx/g, '')
          .trim();
        
        if (lhsWithoutYPrime === '' || lhsWithoutYPrime === '0') {
          // y' = rhs
          return buildFunction(normalizeMathExpr(rhs));
        }
        
        // y' + stuff = rhs → y' = rhs - stuff
        const combined = `(${rhs}) - (${lhsWithoutYPrime})`;
        return buildFunction(normalizeMathExpr(combined));
      }
      
      // No equals sign: y' + P(x)y + ... = 0 implied
      const withoutYPrime = expr
        .replace(/y['′]/g, '')
        .replace(/dy\/dx/g, '')
        .trim();
      if (withoutYPrime) {
        // y' = -(rest)
        const negated = `-(${withoutYPrime})`;
        return buildFunction(normalizeMathExpr(negated));
      }
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Parse a second-order ODE or system into phase portrait functions.
 * Returns { f: (x,y) => dx/dt, g: (x,y) => dy/dt } for 2D phase plane.
 * For y'' = h(x, y, y'), converts to system: x1=y, x2=y', x1'=x2, x2'=h
 */
export function parseToPhasePortrait(input: string): { f: (x: number, y: number) => number; g: (x: number, y: number) => number } | null {
  try {
    let expr = input.trim();
    expr = expr.replace(/−/g, '-').replace(/–/g, '-');
    expr = expr.replace(/[²]/g, '^2').replace(/[³]/g, '^3');
    expr = expr.replace(/·|×/g, '*');

    // System form: dx/dt = ..., dy/dt = ...    OR    x' = ..., y' = ...
    const sysMatch =
      expr.match(/dx\/dt\s*=\s*(.+?)\s*[,;]\s*dy\/dt\s*=\s*(.+)/i) ||
      expr.match(/x\s*'\s*=\s*(.+?)\s*[,;]\s*y\s*'\s*=\s*(.+)/i);
    if (sysMatch) {
      const fExpr = normalizeMathExpr(sysMatch[1].trim());
      const gExpr = normalizeMathExpr(sysMatch[2].trim());
      const fFn = buildFunction(fExpr);
      const gFn = buildFunction(gExpr);
      if (fFn && gFn) return { f: fFn, g: gFn };
    }

    // Second-order: y'' = h(y, y') → phase plane with x=y, y=y'
    // x' = y (velocity), y' = h(x, y) where x→y, y→y'
    const secondOrder = expr.match(/(?:y['']{2}|d[²2]y\/dx[²2])\s*=\s*(.+)/i);
    if (secondOrder) {
      const rhsRaw = secondOrder[1].trim();
      // In the phase plane: x = y (position), y_dot = y' (velocity)
      // Replace y' with variable y (velocity in phase plane) and y with x (position)
      let phaseExpr = rhsRaw
        .replace(/y['′]/g, '__YDOT__')
        .replace(/\by\b/g, 'x')
        .replace(/__YDOT__/g, 'y');
      phaseExpr = normalizeMathExpr(phaseExpr);
      const gFn = buildFunction(phaseExpr);
      if (gFn) {
        return {
          f: (_x: number, y: number) => y, // x' = y (velocity)
          g: gFn, // y' = h(x, y)
        };
      }
    }

    // y'' + ay' + by = 0 form
    const linearMatch = expr.match(/(?:y['']{2}|d[²2]y\/dx[²2])\s*([+\-].+?)=\s*(.+)/i);
    if (linearMatch) {
      const lhsExtra = linearMatch[1].trim();
      const rhs = linearMatch[2].trim();
      // Rearrange: y'' = rhs - lhsExtra
      let combined = rhs === '0' ? `-(${lhsExtra})` : `(${rhs}) - (${lhsExtra})`;
      // Convert to phase plane variables
      combined = combined
        .replace(/y['′]/g, '__YDOT__')
        .replace(/\by\b/g, 'x')
        .replace(/__YDOT__/g, 'y');
      combined = normalizeMathExpr(combined);
      const gFn = buildFunction(combined);
      if (gFn) {
        return { f: (_x: number, y: number) => y, g: gFn };
      }
    }

    return null;
  } catch {
    return null;
  }
}

function normalizeMathExpr(expr: string): string {
  let s = expr;
  // Auto-multiply: 2x → 2*x, 3sin → 3*sin, xy → x*y
  s = s.replace(/(\d)([a-zA-Z(])/g, '$1*$2');
  s = s.replace(/([a-zA-Z)])(\d)/g, '$1*$2');
  s = s.replace(/\)(\()/g, ')*(');
  s = s.replace(/\)([a-zA-Z])/g, ')*$1');
  // But don't break function names
  s = s.replace(/s\*i\*n/g, 'sin').replace(/c\*o\*s/g, 'cos').replace(/t\*a\*n/g, 'tan');
  s = s.replace(/l\*n/g, 'ln').replace(/l\*o\*g/g, 'log').replace(/e\*x\*p/g, 'exp');
  s = s.replace(/s\*q\*r\*t/g, 'sqrt').replace(/a\*b\*s/g, 'abs');
  s = s.replace(/s\*i\*n\*h/g, 'sinh').replace(/c\*o\*s\*h/g, 'cosh').replace(/t\*a\*n\*h/g, 'tanh');
  s = s.replace(/a\*r\*c\*s\*i\*n/g, 'arcsin').replace(/a\*r\*c\*c\*o\*s/g, 'arccos').replace(/a\*r\*c\*t\*a\*n/g, 'arctan');
  // ln → log for mathjs
  s = s.replace(/\bln\b/g, 'log');
  return s;
}

function buildFunction(expr: string): ((x: number, y: number) => number) | null {
  try {
    const compiled = math.compile(expr);
    // Test evaluation
    const test = compiled.evaluate({ x: 1, y: 1 });
    if (typeof test !== 'number' || !isFinite(test)) {
      // Try without y (might be f(x) only)
      try {
        const test2 = compiled.evaluate({ x: 1 });
        if (typeof test2 === 'number' && isFinite(test2)) {
          return (x: number, _y: number) => {
            try { return compiled.evaluate({ x }) as number; } catch { return 0; }
          };
        }
      } catch { /* continue */ }
    }
    return (x: number, y: number) => {
      try {
        const result = compiled.evaluate({ x, y });
        return typeof result === 'number' && isFinite(result) ? result : 0;
      } catch { return 0; }
    };
  } catch {
    return null;
  }
}
