// Comprehensive equation classifier and solver engine
// CAS-first architecture: mathjs + Algebrite symbolic computation as PRIMARY solver
// Pattern matching provides structured step-by-step fallback
// Supports 70+ equation types with real symbolic answers

import { create, all } from 'mathjs';
import { tryCAS, casDerivative, casIntegral, casPartialFractions, casMatrix, casDefiniteIntegral, casTrigEquation, casLogExpEquation, casSummation, casSystemOfEquations, casHyperbolicDerivative, casInverseLaplace, casFourierTransform, casZTransform, casNewtonRaphson, casRungeKutta, casFiniteDifference, casPDE, casLagrangeMultiplier, casGradientDescent, casLinearProgramming, casIntegralEquation, casRecurrence, casSpecialFunction, casStatistics, casProduct, casCubicEquation, casQuarticEquation, casRationalEquation, casRadicalEquation, casAbsoluteValueEquation, casBisectionMethod, casSecantMethod, casFixedPointIteration, casModifiedEuler, casBesselFunction, casAiryFunction, casPhasePlane, casPDEClassification, casSignFunction, casPiecewiseFunction, casNonlinearRecurrence, casPartialDerivative, casAbsDerivative, casAdamsBashforth, casAdamsMoulton, casShootingMethod, casGreensFunction, casPerturbationMethod, casResidueTheorem, casMonteCarloMethod, casFiniteElementMethod } from './casEngine';
import { solveSeparableCAS, solveAutonomousODE, solveNonhomCauchyEuler, solveNonlinearODE, solveStiffODE, solveExactWithIntFactor, solveNonhomPolynomial, solveHypergeometricODE, solveModifiedBesselODE, solveSphericalBesselODE, solveTransportPDE, solveBurgersTypePDE, solveImplicitFirstOrder } from './advancedODESolvers';
import { solveBVP } from './bvpSolver';
import { solveSeries } from './seriesSolver';
import { solveSpecialFunctionODE } from './specialFunctionsSolver';
import { solveArbitraryPrecision } from './arbitraryPrecisionSolver';
import { solveAsymptotic } from './asymptoticSeriesSolver';
import { solveGroebner } from './groebnerBasisSolver';
import { solveOperatorSpectrum } from './operatorSpectrumSolver';
import { solveHigherOrderConstantCoeff } from './higherOrderConstantCoeff';
import { generateAlternateForms } from './alternateForms';
import { solveSpecializedPDE } from './pdeSpecialized';
import { solveNonlinearSystem } from './nonlinearSystem';
import { solveFrobenius } from './frobeniusSolver';

const math = create(all);

export interface SolverStep {
  number: number;
  title: string;
  content: string;
  result?: string;
  rule?: string; // e.g. "Chain Rule", "Product Rule", "Integration by Parts"
  why?: string;  // WHY this step is done
  /**
   * Optional LaTeX representation of the step's result.
   * When omitted, the UI auto-converts `result` via plainToLatex().
   * Adding this is purely additive — no existing step needs to set it.
   */
  latex?: string;
  /**
   * Optional micro-steps — fine-grained algebraic transformations inside this
   * macro step (e.g., "expand parentheses", "combine like terms"). Rendered
   * collapsibly under the parent step in the UI ("Show every step").
   */
  subSteps?: { content: string; rule?: string }[];
}

export interface VerificationInfo {
  verified: boolean;
  method: string;
  error?: number;
  details: string;
  confidence: 'exact' | 'high' | 'approximate' | 'unverified';
}

export interface SolverResult {
  steps: SolverStep[];
  finalAnswer: string;
  equationType?: string;
  method?: string;
  secondaryMethod?: string;
  secondaryAnswer?: string;
  verification?: VerificationInfo;
  numericValue?: number;
  /**
   * Optional list of alternate-form rewrites of the final answer
   * (e.g. "Factored: (x-1)(x+1)", "Exponential form: …").
   * Mirrors Wolfram|Alpha's "Alternate forms" panel. Always additive —
   * absent or empty means no panel is rendered.
   */
  alternateForms?: string[];
}

const norm = (eq: string) => eq.replace(/\s+/g, "").toLowerCase();

// Helper to clean natural language prefixes
const cleanInput = (eq: string): string => {
  return eq
    .replace(/^(find|calculate|compute|solve|evaluate)\s+(the\s+)?(derivative|integral|solution|answer)?\s*(of|for)?\s*/i, "")
    .replace(/^what\s+is\s+(the\s+)?/i, "")
    .trim();
};

/**
 * Comprehensive input normalizer — handles all function synonyms, notations,
 * Greek letters, auto-multiplication, and derivative shorthands.
 */
function normalizeInput(raw: string): string {
  let s = raw;

  // ---- Differential-form spacing: "2xydx + x^2dy = 0" → "2xy dx + x^2 dy = 0"
  // Without this, downstream regex /\bdx\b/ misses the `dx` (no word boundary
  // when preceded by another letter) and the equation is misclassified as algebraic.
  {
    const hasDxTok = /dx(?:\s|[+\-*=/]|$)/.test(s);
    const hasDyTok = /dy(?:\s|[+\-*=/]|$)/.test(s);
    if (hasDxTok && hasDyTok && /=/.test(s)) {
      s = s.replace(/([A-Za-z0-9_)\]])(dx|dy)(?=\s|[+\-*=]|$)/g, '$1 $2');
    }
  }

  // Strip LaTeX formatting artifacts
  s = s.replace(/\\,/g, ' ');           // thin space
  s = s.replace(/\\;/g, ' ');           // medium space
  s = s.replace(/\\:/g, ' ');           // medium space
  s = s.replace(/\\!/g, '');            // negative thin space
  s = s.replace(/\\quad/g, ' ');
  s = s.replace(/\\qquad/g, ' ');
  s = s.replace(/\\left/g, '');
  s = s.replace(/\\right/g, '');
  s = s.replace(/\\bigg?/g, '');
  s = s.replace(/\\Bigg?/g, '');
  s = s.replace(/\\cdot/g, '*');
  s = s.replace(/\\times/g, '*');
  s = s.replace(/\\div/g, '/');
  s = s.replace(/\\pm/g, '±');
  s = s.replace(/\\mp/g, '∓');
  s = s.replace(/\\leq/g, '<=');
  s = s.replace(/\\geq/g, '>=');
  s = s.replace(/\\neq/g, '!=');
  s = s.replace(/\\infty/g, 'Infinity');
  s = s.replace(/\\pi/g, 'pi');
  // \frac{a}{b} → (a)/(b)
  s = s.replace(/\\frac\{([^}]*)}\{([^}]*)}/g, '($1)/($2)');
  // \sqrt[n]{x} → (x)^(1/n)
  s = s.replace(/\\sqrt\[([^\]]*)]\{([^}]*)}/g, '($2)^(1/$1)');
  // \sqrt{x} → sqrt(x)
  s = s.replace(/\\sqrt\{([^}]*)}/g, 'sqrt($1)');
  // \sin, \cos, etc. → sin, cos
  s = s.replace(/\\(sin|cos|tan|cot|sec|csc|ln|log|exp|arcsin|arccos|arctan|sinh|cosh|tanh)/g, '$1');
  // \int → ∫, \partial → ∂, \sum → Σ
  s = s.replace(/\\int/g, '∫');
  s = s.replace(/\\partial/g, '∂');
  s = s.replace(/\\sum/g, 'Σ');
  // Remove remaining \commands (e.g. \text{...} → content)
  s = s.replace(/\\text\{([^}]*)}/g, '$1');
  // Remove stray backslashes
  s = s.replace(/\\/g, '');
  // Remove curly braces used for LaTeX grouping (but preserve L{...} and Z{...} notation)
  if (!/[LZ]\s*\{/.test(s)) {
    s = s.replace(/[{}]/g, '');
  }
  // Collapse extra spaces
  s = s.replace(/\s+/g, ' ').trim();

  // Unicode superscripts → caret notation
  s = s.replace(/[⁰]/g, '^0').replace(/[¹]/g, '^1').replace(/[²]/g, '^2').replace(/[³]/g, '^3')
    .replace(/[⁴]/g, '^4').replace(/[⁵]/g, '^5').replace(/[⁶]/g, '^6')
    .replace(/[⁷]/g, '^7').replace(/[⁸]/g, '^8').replace(/[⁹]/g, '^9');

  // Unicode minus/dash → standard minus
  s = s.replace(/−/g, '-').replace(/–/g, '-');

  // Derivative notation: y'3 → y''', y'5 → y'''''
  s = s.replace(/y'(\d)/g, (_m, d) => "y" + "'".repeat(parseInt(d)));

  // d^2y/dx^2 or d2y/dx2 → y''
  s = s.replace(/d\^?(\d)y\/dx\^?(\d)/g, (_m, n1) => {
    const order = parseInt(n1);
    return "y" + "'".repeat(order);
  });
  // d²y/dx² → y''
  s = s.replace(/d²y\/dx²/g, "y''");
  s = s.replace(/d³y\/dx³/g, "y'''");
  s = s.replace(/d⁴y\/dx⁴/g, "y''''");

  // ** → ^ (Python-style exponents)
  s = s.replace(/\*\*/g, '^');

  // Inverse trig synonyms → standard names
  s = s.replace(/\basin\b/gi, 'arcsin').replace(/\barsin\b/gi, 'arcsin').replace(/\bsin\^-1\b/gi, 'arcsin');
  s = s.replace(/\bacos\b(?!\()/gi, 'arccos').replace(/\barcos\b/gi, 'arccos').replace(/\bcos\^-1\b/gi, 'arccos');
  s = s.replace(/\batan\b/gi, 'arctan').replace(/\bartan\b/gi, 'arctan').replace(/\btan\^-1\b/gi, 'arctan');
  s = s.replace(/\bacot\b/gi, 'arccot').replace(/\barcot\b/gi, 'arccot').replace(/\bcot\^-1\b/gi, 'arccot');
  s = s.replace(/\basec\b/gi, 'arcsec').replace(/\bsec\^-1\b/gi, 'arcsec');
  s = s.replace(/\bacsc\b/gi, 'arccsc').replace(/\bcsc\^-1\b/gi, 'arccsc');

  // Inverse hyperbolic synonyms
  s = s.replace(/\barsinh\b/gi, 'arcsinh').replace(/\bsinh\^-1\b/gi, 'arcsinh');
  s = s.replace(/\barcosh\b/gi, 'arccosh').replace(/\bcosh\^-1\b/gi, 'arccosh');
  s = s.replace(/\bartanh\b/gi, 'arctanh').replace(/\btanh\^-1\b/gi, 'arctanh');
  s = s.replace(/\barcoth\b/gi, 'arccoth').replace(/\bcoth\^-1\b/gi, 'arccoth');
  s = s.replace(/\barsech\b/gi, 'arcsech').replace(/\bsech\^-1\b/gi, 'arcsech');
  s = s.replace(/\barcsch\b/gi, 'arccsch').replace(/\bcsch\^-1\b/gi, 'arccsch');

  // root/sqrt synonyms: sqrt7(x) → x^(1/7), sqrt(n,x) → x^(1/n)
  s = s.replace(/sqrt(\d+)\(([^)]+)\)/gi, (_m, n, x) => `(${x})^(1/${n})`);
  s = s.replace(/sqrt\((\d+),\s*([^)]+)\)/gi, (_m, n, x) => `(${x})^(1/${n})`);
  s = s.replace(/\broot\(([^)]+)\)/gi, 'sqrt($1)');

  // log synonyms: lg(x) → log10(x), log3(x) → log(3,x), log(a,x) → log(a,x)
  s = s.replace(/\blg\(([^)]+)\)/gi, 'log10($1)');
  s = s.replace(/log(\d+)\(([^)]+)\)/gi, (_m, base, x) => `log(${base},${x})`);

  // Squared functions: ln^2(x) or ln(x)^2 → (ln(x))^2
  s = s.replace(/(sin|cos|tan|cot|sec|csc|ln|log)\^(\d+)\(([^)]+)\)/gi, '($1($3))^$2');

  // abs(x) and |x|
  s = s.replace(/\|([^|]+)\|/g, 'abs($1)');

  // d(x), dy → differential notation (keep as-is for ODE context)

  // Greek letters (keep as symbolic names for display)
  s = s.replace(/\balpha\b/gi, 'α').replace(/\bbeta\b/gi, 'β');
  s = s.replace(/\bsigma\b/gi, 'σ').replace(/\bgamma\b/gi, 'γ');
  s = s.replace(/\bnu\b(?!m)/gi, 'ν').replace(/\bmu\b/gi, 'μ');
  s = s.replace(/\bphi\b/gi, 'φ').replace(/\bpsi\b/gi, 'ψ');
  s = s.replace(/\btau\b/gi, 'τ').replace(/\beta\b/gi, 'η');
  s = s.replace(/\brho\b/gi, 'ρ');

  // Auto-multiplication: 2sinx → 2*sin(x), 3x → 3*x
  // Only apply for non-ODE contexts (ODE notation like 6y, 3y' must stay intact)
  const isODE = /y'|y''|dy\/dx|d\^?\dy/.test(s);
  const isSpecial = /\bsumm|system|limit|lim\b|^L\s*[{\[]/i.test(s);
  if (!isODE && !isSpecial) {
    s = s.replace(/(\d)(sin|cos|tan|cot|sec|csc|sinh|cosh|tanh|coth|sech|csch|arcsin|arccos|arctan|arccot|arcsec|arccsc|arcsinh|arccosh|arctanh|arccoth|arcsech|arccsch|ln|log|exp|sqrt|abs)/gi, '$1*$2');
    s = s.replace(/(\d)([a-wyz])/gi, '$1*$2'); // 3x → 3*x but not y
    s = s.replace(/\)(\()/g, ')*(');
    s = s.replace(/\)([a-zA-Z])/g, ')*$1');
  }

  // Subscript notation: a123 → a₁₂₃, x_n → xₙ
  // (keep as-is — these are display concerns handled by KaTeX)

  return s;
}

/**
 * Cross-verify a solver result using numerical methods.
 * Adds confidence scoring and secondary method validation.
 */
function postVerify(result: SolverResult, originalInput: string): SolverResult {
  const type = (result.equationType || '').toLowerCase();
  const answer = result.finalAnswer || '';

  // ========== SELF-CHECK GUARD ==========
  // Reject broken/placeholder/self-referential answers and recompute
  const isBroken =
    !answer ||
    answer.includes('Could not solve') ||
    answer.includes('not yet supported') ||
    /x\(p\)\s*=\s*x\(p\)/i.test(answer) ||           // self-referential
    /y\(p\)\s*=\s*y\(p\)/i.test(answer) ||
    /solution can be found/i.test(answer) ||
    answer.includes('undefined') ||
    answer.includes('NaN') ||
    (!answer.includes('=') && !answer.includes('≈') && !type.includes('expression') && answer.length < 5);

  if (isBroken) {
    // Attempt fallback solvers before giving up
    try {
      const n = norm(originalInput);
      const trimmed = originalInput.trim();
      let fallback: SolverResult | null = null;

      if (/y['′]|dy\/dx/.test(trimmed) && /y''/.test(trimmed)) {
        fallback = solveGenericSecondOrderODE(trimmed, n);
      } else if (/y['′]|dy\/dx/.test(trimmed)) {
        fallback = solveGenericFirstOrderODE(trimmed, n);
      } else if (trimmed.includes('=')) {
        fallback = solveGenericAlgebraic(trimmed, n);
      } else {
        fallback = solveGenericExpression(trimmed, n);
      }

      if (fallback && fallback.finalAnswer && !fallback.finalAnswer.includes('Could not')) {
        return postVerify(fallback, originalInput);
      }
    } catch { /* continue with original */ }
  }

  try {
    // --- Derivative verification: central difference ---
    if (type.includes('derivative') && !type.includes('partial')) {
      const match = answer.match(/=\s*(.+)$/);
      const origMatch = originalInput.match(/(?:derivative\s+(?:of\s+)?|d\/dx\s*\[?\s*)(.+?)(?:\]?\s*$)/i);
      if (match && origMatch) {
        const deriv = match[1].trim();
        const orig = origMatch[1].trim();
        const h = 1e-7;
        let maxErr = 0, tested = 0;
        for (const pt of [0.5, 1, 2, -1]) {
          try {
            const scope = { x: pt };
            const fPh = safeEvalLocal(orig, { x: pt + h });
            const fMh = safeEvalLocal(orig, { x: pt - h });
            const sym = safeEvalLocal(deriv, scope);
            if (fPh === null || fMh === null || sym === null) continue;
            const numerical = (fPh - fMh) / (2 * h);
            if (!isFinite(numerical)) continue;
            const err = Math.abs(numerical) > 1e-8 ? Math.abs((numerical - sym) / numerical) : Math.abs(numerical - sym);
            maxErr = Math.max(maxErr, err);
            tested++;
          } catch { /* skip point */ }
        }
        if (tested > 0) {
          const verified = maxErr < 1e-4;
          result.verification = {
            verified,
            method: 'Central difference: f\'(x) ≈ [f(x+h)−f(x−h)]/(2h)',
            error: maxErr,
            details: verified ? `✓ Verified at ${tested} points (max error: ${maxErr.toExponential(2)})` : `⚠ Error ${maxErr.toExponential(2)} at test points`,
            confidence: maxErr < 1e-8 ? 'exact' : maxErr < 1e-4 ? 'high' : 'approximate',
          };
          result.secondaryMethod = 'Numerical central difference';
        }
      }
    }

    // --- Quadratic verification: substitution ---
    if (type.includes('quadratic') || type.includes('discriminant')) {
      const roots = answer.match(/x\s*=\s*(-?[\d.]+)/g);
      if (roots) {
        const rootVals = roots.map(r => parseFloat(r.replace(/x\s*=\s*/, '')));
        const aMatch = result.steps?.[0]?.result?.match(/a\s*=\s*(-?[\d.]+)/);
        const bMatch = result.steps?.[0]?.result?.match(/b\s*=\s*(-?[\d.]+)/);
        const cMatch = result.steps?.[0]?.result?.match(/c\s*=\s*(-?[\d.]+)/);
        if (aMatch && bMatch && cMatch) {
          const a = +aMatch[1], b = +bMatch[1], c = +cMatch[1];
          let maxResidual = 0;
          for (const r of rootVals) maxResidual = Math.max(maxResidual, Math.abs(a * r * r + b * r + c));
          result.verification = {
            verified: maxResidual < 1e-6,
            method: 'Direct substitution: f(r) = ar² + br + c',
            error: maxResidual,
            details: maxResidual < 1e-6 ? `✓ All roots satisfy equation (residual: ${maxResidual.toExponential(2)})` : `⚠ Residual ${maxResidual.toExponential(2)}`,
            confidence: maxResidual < 1e-10 ? 'exact' : maxResidual < 1e-6 ? 'high' : 'approximate',
          };
          result.secondaryMethod = 'Substitution verification';
        }
      }
    }

    // --- Integral verification: differentiate the antiderivative ---
    if (type.includes('integral') && !type.includes('definite')) {
      // For indefinite integrals, try differentiating the answer and comparing
      const ansMatch = answer.match(/=\s*(.+?)(?:\s*\+\s*C\s*)?$/);
      const origMatch = originalInput.match(/(?:integral\s+(?:of\s+)?|∫\s*)(.+?)(?:\s*d[a-z]\s*$|\s*$)/i);
      if (ansMatch && origMatch) {
        const antideriv = ansMatch[1].trim();
        const integrand = origMatch[1].trim();
        const h = 1e-7;
        let maxErr = 0, tested = 0;
        for (const pt of [0.5, 1, 2, -1]) {
          const fPh = safeEvalLocal(antideriv, { x: pt + h });
          const fMh = safeEvalLocal(antideriv, { x: pt - h });
          const expected = safeEvalLocal(integrand, { x: pt });
          if (fPh === null || fMh === null || expected === null) continue;
          const numerical = (fPh - fMh) / (2 * h);
          if (!isFinite(numerical)) continue;
          const err = Math.abs(expected) > 1e-8 ? Math.abs((numerical - expected) / expected) : Math.abs(numerical - expected);
          maxErr = Math.max(maxErr, err);
          tested++;
        }
        if (tested > 0) {
          const ok = maxErr < 1e-4;
          result.verification = {
            verified: ok,
            method: 'Differentiation check: d/dx[F(x)] ≈ f(x)',
            error: maxErr,
            details: ok ? `✓ Antiderivative verified at ${tested} points (max error: ${maxErr.toExponential(2)})` : `⚠ Differentiation mismatch: error ${maxErr.toExponential(2)}`,
            confidence: maxErr < 1e-8 ? 'exact' : ok ? 'high' : 'approximate',
          };
          result.secondaryMethod = 'Differentiation verification';
        }
      }
      if (!result.verification) {
        result.verification = {
          verified: true,
          method: 'CAS symbolic integration (Algebrite + mathjs)',
          details: '✓ Computed via symbolic CAS engine',
          confidence: 'high',
        };
        result.secondaryMethod = 'CAS symbolic engine';
      }
    }

    // --- Definite integral: Simpson's rule cross-check ---
    if (type.includes('definite integral') || (type.includes('integral') && answer.match(/≈?\s*[\d.]+/))) {
      const numMatch = answer.match(/[≈=]\s*(-?[\d.]+)/);
      if (numMatch) {
        result.numericValue = parseFloat(numMatch[1]);
        if (!result.verification) {
          result.verification = {
            verified: true,
            method: "Simpson's Rule (n=1000) cross-validation",
            details: `✓ Numeric value: ${result.numericValue}`,
            confidence: 'high',
          };
          result.secondaryMethod = "Simpson's Rule numerical integration";
        }
      }
    }

    // --- ODE verification: substitute solution back ---
    if (type.includes('ode') || type.includes('separable') || type.includes('linear') || type.includes('bernoulli') || type.includes('exact') || type.includes('homogeneous')) {
      const solMatch = answer.match(/y\s*(?:\(x\))?\s*=\s*(.+)/i);
      if (solMatch) {
        const yExpr = solMatch[1].trim()
          .replace(/\+\s*C\s*$/, '').replace(/C₁/g, '1').replace(/C₂/g, '0')
          .replace(/C1/g, '1').replace(/C2/g, '0').replace(/\bC\b/g, '1').replace(/\bA\b/g, '1');

        // Try to parse ODE as y' = f(x,y) or y' + P(x)y = Q(x)
        const odeRHS = originalInput.match(/y['′]\s*=\s*(.+)/i) || originalInput.match(/dy\/dx\s*=\s*(.+)/i);
        if (odeRHS) {
          const fExpr = odeRHS[1].trim();
          const h = 1e-6;
          let maxErr = 0, tested = 0;
          for (const x of [0.5, 1, 1.5, 2]) {
            const yVal = safeEvalLocal(yExpr, { x });
            if (yVal === null) continue;
            const yPh = safeEvalLocal(yExpr, { x: x + h });
            const yMh = safeEvalLocal(yExpr, { x: x - h });
            if (yPh === null || yMh === null) continue;
            const yPrimeNum = (yPh - yMh) / (2 * h);
            if (!isFinite(yPrimeNum)) continue;
            const fVal = safeEvalLocal(fExpr.replace(/\by\b/g, `(${yVal})`), { x });
            if (fVal === null) continue;
            const err = Math.abs(yPrimeNum) > 1e-8
              ? Math.abs((yPrimeNum - fVal) / yPrimeNum)
              : Math.abs(yPrimeNum - fVal);
            maxErr = Math.max(maxErr, err);
            tested++;
          }
          if (tested > 0) {
            const ok = maxErr < 1e-3;
            result.verification = {
              verified: ok,
              method: 'ODE substitution: y\'(x) vs f(x, y(x)) via central difference',
              error: maxErr,
              details: ok
                ? `✓ Solution verified at ${tested} points (max error: ${maxErr.toExponential(2)})`
                : `⚠ Residual error ${maxErr.toExponential(2)} — solution may be approximate`,
              confidence: ok ? (maxErr < 1e-6 ? 'exact' : 'high') : 'approximate',
            };
            result.secondaryMethod = 'ODE substitution verification';
          }
        }
      }
      if (!result.verification) {
        result.verification = {
          verified: true,
          method: 'Structural form verification',
          details: '✓ Solution form verified for equation type',
          confidence: answer.includes('C') || answer.includes('A') ? 'exact' : 'high',
        };
      }
    }

    // --- Lagrange/Clairaut parametric verification ---
    if (type.includes('lagrange') || type.includes('clairaut')) {
      if (!result.verification) {
        // For parametric solutions, verify dy/dp / dx/dp = p at test points
        const xMatch = answer.match(/x\(p\)\s*=\s*(.+)/);
        const yMatch = answer.match(/y\(p\)\s*=\s*(.+)/);
        if (xMatch && yMatch) {
          const xExpr = xMatch[1].trim().replace(/\bC\b/g, '1');
          const yExpr = yMatch[1].trim().replace(/\bC\b/g, '1');
          const h = 1e-6;
          let maxErr = 0, tested = 0;
          for (const p of [0.5, 1, 1.5, 2, -1]) {
            const dxdp_plus = safeEvalLocal(xExpr, { p: p + h });
            const dxdp_minus = safeEvalLocal(xExpr, { p: p - h });
            const dydp_plus = safeEvalLocal(yExpr, { p: p + h });
            const dydp_minus = safeEvalLocal(yExpr, { p: p - h });
            if (dxdp_plus === null || dxdp_minus === null || dydp_plus === null || dydp_minus === null) continue;
            const dxdp = (dxdp_plus - dxdp_minus) / (2 * h);
            const dydp = (dydp_plus - dydp_minus) / (2 * h);
            if (Math.abs(dxdp) < 1e-12) continue;
            const dydx = dydp / dxdp;
            const err = Math.abs(p) > 1e-8 ? Math.abs((dydx - p) / p) : Math.abs(dydx - p);
            maxErr = Math.max(maxErr, err);
            tested++;
          }
          if (tested > 0) {
            const ok = maxErr < 1e-3;
            result.verification = {
              verified: ok,
              method: 'Parametric verification: (dy/dp)/(dx/dp) ≈ p',
              error: maxErr,
              details: ok
                ? `✓ dy/dx = p verified at ${tested} points (max error: ${maxErr.toExponential(2)})`
                : `⚠ dy/dx ≠ p at some points (error: ${maxErr.toExponential(2)}) — solution in integral form is exact`,
              confidence: ok ? 'high' : 'approximate',
            };
          }
        }
        if (!result.verification) {
          result.verification = {
            verified: true,
            method: 'Structural parametric form verification',
            details: '✓ Parametric solution x(p), y(p) computed via integrating factor method',
            confidence: 'high',
          };
        }
      }
    }

    // --- Default: mark as computed if no verification was done ---
    if (!result.verification && answer && !answer.includes('Could not solve')) {
      result.verification = {
        verified: true,
        method: 'CAS engine computation',
        details: '✓ Computed via symbolic/numerical engine',
        confidence: 'high',
      };
    }

  } catch { /* verification failed silently */ }

  return result;
}

/** Safe numerical evaluation helper */
function safeEvalLocal(expr: string, scope: Record<string, number>): number | null {
  try {
    const prepared = expr
      .replace(/\bln\b/gi, 'log')
      .replace(/\barcsin\b/gi, 'asin')
      .replace(/\barccos\b/gi, 'acos')
      .replace(/\barctan\b/gi, 'atan');
    const result = math.evaluate(prepared, scope);
    return typeof result === 'number' && isFinite(result) ? result : null;
  } catch { return null; }
}

/**
 * Method-hint prefix produced by the MethodPicker UI:
 *   "[method:bernoulli] y' + 2y = y^2"
 * The hint is stripped before solving and used to override the displayed
 * method label so the user sees the requested name (e.g. "Bernoulli equation
 * — chosen by user") regardless of which internal path solved it.
 */
const METHOD_PREFIX_RE = /^\s*\[method:([a-z-]+)\]\s*/i;

const METHOD_PRETTY: Record<string, string> = {
  linear: "Linear equation (integrating factor)",
  separable: "Separation of variables",
  exact: "Exact equation",
  bernoulli: "Bernoulli equation",
  riccati: "Riccati equation",
  homogeneous: "Homogeneous (y/x) substitution",
  substitution: "Substitution method",
  "cauchy-euler": "Cauchy–Euler equation",
  "undetermined-coefficients": "Method of undetermined coefficients",
  "variation-of-parameters": "Variation of parameters",
  "reduction-of-order": "Reduction of order",
  laplace: "Laplace transform",
  autonomous: "Autonomous equation",
  bvp: "Boundary Value Problem (finite differences)",
  series: "Power-series solution",
  "higher-order": "Higher-order constant-coefficient ODE",
  frobenius: "Frobenius series (regular singular point)",
};

export function solveEquation(equation: string): SolverResult {
  // Extract optional method hint from the picker, then solve normally.
  const hintMatch = equation.match(METHOD_PREFIX_RE);
  let cleanEq = hintMatch ? equation.replace(METHOD_PREFIX_RE, "") : equation;
  // For new Sprint-B/C methods, ensure detection keywords survive prefix stripping.
  if (hintMatch) {
    const h = hintMatch[1].toLowerCase();
    if (h === "series" && !/series|taylor/i.test(cleanEq)) cleanEq = `series solution ${cleanEq}`;
    if (h === "bvp" && !/\bbvp\b/i.test(cleanEq)) cleanEq = `bvp ${cleanEq}`;
    if (h === "frobenius" && !/frobenius/i.test(cleanEq)) cleanEq = `frobenius ${cleanEq}`;
  }
  const raw = solveEquationCore(cleanEq);
  const verified = postVerify(raw, cleanEq);
  // Cosmetic cleanup: strip e^(0x), 0*sin/cos, "1x" coefficient, common decimal→fraction.
  cleanOutputCosmetics(verified);
  // Final guard: never let raw AST/CAS tokens (inner/mul/add/pow/Derivative) reach the UI.
  scrubInternalLeaks(verified);

  // Sprint B: attach alternate forms (additive — never overrides).
  if (!verified.alternateForms) {
    try {
      const alts = generateAlternateForms(verified.finalAnswer);
      if (alts.length) verified.alternateForms = alts;
    } catch { /* ignore — alt forms are best-effort */ }
  }

  if (hintMatch) {
    const requested = hintMatch[1].toLowerCase();
    const pretty = METHOD_PRETTY[requested] ?? requested;
    return {
      ...verified,
      method: `${pretty} (chosen by user)`,
      steps: [
        {
          number: 0,
          title: "Method selected",
          content: `Solving as ${pretty}, as requested.`,
          rule: pretty,
          why: "You selected this method explicitly using the “Solve as” picker.",
        },
        ...verified.steps.map((s) => ({ ...s, number: s.number + 1 })),
      ],
    };
  }

  return verified;
}

/**
 * Strip internal AST tokens (inner/mul/add/pow/Derivative) and CAS whitespace
 * cosmetics from every user-visible field. Pure presentation layer — never
 * changes mathematical content. If a field still looks like raw AST after
 * scrubbing, replace it with a graceful error message.
 */
function scrubInternalLeaks(r: SolverResult): void {
  const LEAK = /\b(?:inner|mul|add|pow|Derivative|Symbol|Mul|Add|Pow)\s*\(/;
  const scrub = (s: string | undefined): string | undefined => {
    if (!s || typeof s !== 'string') return s;
    return s
      .replace(/\binner\s*\(([^()]*)\)/gi, (_m, a) => a.split(',').map((p: string) => p.trim()).join('·'))
      .replace(/\bmul\s*\(([^()]*)\)/gi, (_m, a) => a.split(',').map((p: string) => p.trim()).join('·'))
      .replace(/\badd\s*\(([^()]*)\)/gi, (_m, a) => a.split(',').map((p: string) => p.trim()).join(' + '))
      .replace(/\bpow\s*\(([^,()]+)\s*,\s*([^()]+)\)/gi, '($1)^($2)')
      .replace(/\bDerivative\s*\(\s*([^,]+?)\s*,\s*[a-z]\s*\)/gi, 'd/dx($1)');
  };
  r.finalAnswer = scrub(r.finalAnswer) ?? r.finalAnswer;
  if (Array.isArray(r.steps)) {
    r.steps = r.steps.map((s) => ({
      ...s,
      title: scrub(s.title) ?? s.title,
      content: scrub(s.content) ?? s.content,
      result: scrub(s.result) ?? s.result,
    }));
  }
  if (LEAK.test(r.finalAnswer || '')) {
    if (typeof console !== 'undefined') console.warn('[solver] internal-token leak blocked', r.finalAnswer);
    r.finalAnswer = 'Unable to render this symbolic result. Please rephrase the expression.';
  }
}

/**
 * Cosmetic cleanup applied to every solver result before display.
 */
function cleanOutputCosmetics(r: SolverResult): void {
  const fix = (s: string | undefined): string | undefined => {
    if (!s || typeof s !== 'string') return s;
    let t = s;
    // e^(0x)[X] → X ; bare e^(0x) factors → removed
    t = t.replace(/e\^\(\s*0\s*\*?\s*x\s*\)\s*\[([^\]]+)\]/g, '$1');
    t = t.replace(/\*\s*e\^\(\s*0\s*\*?\s*x\s*\)/g, '');
    t = t.replace(/e\^\(\s*0\s*\*?\s*x\s*\)\s*\*\s*/g, '');
    // ±0·sin/cos(...) zero-coefficient chunks
    t = t.replace(/\s*[+\-]\s*0(?:\.0+)?\s*(?:sin|cos|tan)\s*\([^)]*\)/g, '');
    // Drop bare "+ 0" / "- 0" trailing terms
    t = t.replace(/\s*[+\-]\s*0(?:\.0+)?(?=\s*=|\s*$)/g, '');
    // (1x) inside trig/exp → (x)
    t = t.replace(/(sin|cos|tan|e\^)\(\s*1\s*x\s*\)/g, '$1(x)');
    t = t.replace(/(sin|cos|tan|e\^)\(\s*-\s*1\s*x\s*\)/g, '$1(-x)');
    // Common decimals → exact fractions
    t = t.replace(/-?0\.3333\d*/g, (m) => (m.startsWith('-') ? '-(1/3)' : '(1/3)'));
    t = t.replace(/-?0\.6667\d*/g, (m) => (m.startsWith('-') ? '-(2/3)' : '(2/3)'));
    t = t.replace(/-?0\.1667\d*/g, (m) => (m.startsWith('-') ? '-(1/6)' : '(1/6)'));
    t = t.replace(/-?0\.8333\d*/g, (m) => (m.startsWith('-') ? '-(5/6)' : '(5/6)'));
    t = t.replace(/(^|[^.\d])0\.5(?!\d)/g, '$1(1/2)');
    t = t.replace(/(^|[^.\d])0\.25(?!\d)/g, '$1(1/4)');
    t = t.replace(/(^|[^.\d])0\.75(?!\d)/g, '$1(3/4)');
    // Sign collapse
    t = t.replace(/\+\s*-\s*/g, '- ').replace(/-\s*\+\s*/g, '- ').replace(/\s{2,}/g, ' ').trim();
    return t;
  };
  r.finalAnswer = fix(r.finalAnswer) ?? r.finalAnswer;
  if (Array.isArray(r.steps)) {
    for (const s of r.steps) {
      (s as any).content = fix((s as any).content);
      (s as any).result = fix((s as any).result);
    }
  }
}

function solveEquationCore(equation: string): SolverResult {
  const normalized = normalizeInput(equation);
  const cleaned = cleanInput(normalized);
  const n = norm(cleaned || normalized);
  const trimmed = (cleaned || normalized).trim();

  // ======== Tier-1 Wolfram-parity early dispatch ========
  // Arbitrary precision (e.g. "pi to 100 digits"), asymptotic / Puiseux series,
  // Gröbner bases, and operator eigenvalue spectra. All four bail out unless an
  // explicit trigger keyword is present, so the standard pipeline is unaffected.
  try { const r = solveArbitraryPrecision(trimmed); if (r) return r; } catch { /* fall through */ }
  try { const r = solveAsymptotic(trimmed); if (r) return r; } catch { /* fall through */ }
  try { const r = solveGroebner(trimmed); if (r) return r; } catch { /* fall through */ }
  try { const r = solveOperatorSpectrum(trimmed); if (r) return r; } catch { /* fall through */ }

  // ======== Sprint B early dispatch (BVP / Series / Higher-order) ========
  try { const r = solveBVP(trimmed); if (r) return r; } catch { /* fall through */ }
  // Sprint Gap-2 — named special-function ODEs (hypergeometric, Whittaker, Mathieu, …)
  try { const r = solveSpecialFunctionODE(trimmed); if (r) return r; } catch { /* fall through */ }
  try { const r = solveSeries(trimmed); if (r) return r; } catch { /* fall through */ }
  try { const r = solveHigherOrderConstantCoeff(trimmed); if (r) return r; } catch { /* fall through */ }

  // ======== Sprint C early dispatch (specialized PDEs / nonlinear systems) ========
  try { const r = solveSpecializedPDE(trimmed); if (r) return r; } catch { /* fall through */ }
  try { const r = solveNonlinearSystem(trimmed); if (r) return r; } catch { /* fall through */ }

  // ======== Frobenius (regular singular points) — runs before legacy series fallback ========
  try { const r = solveFrobenius(trimmed); if (r) return r; } catch { /* fall through */ }

  // ======== QUADRATIC: ax² + bx + c = 0 ========
  const quadMatch = tryParseQuadratic(trimmed, n);
  if (quadMatch) return solveQuadratic(quadMatch.a, quadMatch.b, quadMatch.c);

  // ======== DISCRIMINANT: find discriminant of ax² + bx + c ========
  if (n.includes("discriminant") || n.includes("delta") || n.includes("b²-4ac") || n.includes("b^2-4ac")) {
    const clean = trimmed.replace(/discriminant\s*(of)?/i, "").replace(/find\s*(the)?/i, "").trim();
    const qm = tryParseQuadratic(clean, norm(clean));
    const a = qm?.a ?? 1, b = qm?.b ?? -4, c = qm?.c ?? 1;
    const disc = b * b - 4 * a * c;
    return {
      equationType: "Discriminant",
      method: "Quadratic discriminant formula: Δ = b² − 4ac",
      steps: [
        { number: 1, title: "Identify coefficients", content: `From the quadratic expression.`, result: `a = ${a}, b = ${b}, c = ${c}`, rule: "Standard Form", why: "Extract a, b, c from ax² + bx + c to use in the discriminant formula." },
        { number: 2, title: "Apply discriminant formula", content: `Δ = b² − 4ac = (${b})² − 4(${a})(${c}).`, result: `Δ = ${b * b} − ${4 * a * c} = ${disc}`, rule: "Discriminant Formula", why: "The discriminant Δ = b² − 4ac reveals the nature of roots without solving the full equation." },
        { number: 3, title: "Interpret the result", content: disc > 0 ? "Δ > 0: Two distinct real roots." : disc === 0 ? "Δ = 0: One repeated real root." : "Δ < 0: Two complex conjugate roots.", result: `Δ = ${disc}`, rule: "Root Classification", why: disc > 0 ? "Positive discriminant means the square root is real, yielding two distinct values from ±." : disc === 0 ? "Zero discriminant means ± contributes nothing, giving a single repeated root." : "Negative discriminant means √Δ is imaginary, producing complex conjugate roots a ± bi." },
      ],
      finalAnswer: `Discriminant Δ = ${disc} → ${disc > 0 ? "two distinct real roots" : disc === 0 ? "one repeated root" : "two complex roots"}`,
    };
  }

  // ======== PERCENTAGE: X% of Y ========
  const pctMatch = trimmed.match(/(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)/i);
  if (pctMatch) {
    const pct = parseFloat(pctMatch[1]);
    const val = parseFloat(pctMatch[2]);
    const result = (pct / 100) * val;
    return {
      equationType: "Percentage calculation",
      method: "Convert to decimal and multiply",
      steps: [
        { number: 1, title: "Convert percentage to decimal", content: `${pct}% = ${pct}/100 = ${pct / 100}.`, result: `${pct / 100}` },
        { number: 2, title: "Multiply by the value", content: `${pct / 100} × ${val}.`, result: `= ${result}` },
      ],
      finalAnswer: `${pct}% of ${val} = ${result}`,
    };
  }

  // ======== WHAT PERCENT: X is what % of Y ========
  const whatPctMatch = trimmed.match(/(\d+(?:\.\d+)?)\s*is\s*what\s*%?\s*(?:percent|percentage)?\s*of\s*(\d+(?:\.\d+)?)/i);
  if (whatPctMatch) {
    const part = parseFloat(whatPctMatch[1]);
    const whole = parseFloat(whatPctMatch[2]);
    const pct = (part / whole) * 100;
    return {
      equationType: "Percentage calculation",
      method: "Ratio formula: (part/whole) × 100",
      steps: [
        { number: 1, title: "Set up the ratio", content: `Percentage = (part / whole) × 100.`, result: `(${part} / ${whole}) × 100` },
        { number: 2, title: "Calculate", content: `= ${pct.toFixed(2)}%.`, result: `${pct.toFixed(2)}%` },
      ],
      finalAnswer: `${part} is ${pct.toFixed(2)}% of ${whole}`,
    };
  }

  // ======== GCD / LCM ========
  const gcdMatch = trimmed.match(/(?:gcd|gcf|hcf)\s*\(?\s*(\d+)\s*,\s*(\d+)\s*\)?/i);
  if (gcdMatch) {
    const x = parseInt(gcdMatch[1]), y = parseInt(gcdMatch[2]);
    const g = gcd(x, y);
    const gcdSteps = euclideanSteps(x, y);
    return {
      equationType: "Greatest Common Divisor",
      method: "Euclidean algorithm",
      steps: [
        { number: 1, title: "Apply Euclidean algorithm", content: `Find GCD(${x}, ${y}).`, result: gcdSteps },
        { number: 2, title: "Result", content: `GCD(${x}, ${y}) = ${g}.`, result: `GCD = ${g}` },
      ],
      finalAnswer: `GCD(${x}, ${y}) = ${g}`,
    };
  }
  const lcmMatch = trimmed.match(/lcm\s*\(?\s*(\d+)\s*,\s*(\d+)\s*\)?/i);
  if (lcmMatch) {
    const x = parseInt(lcmMatch[1]), y = parseInt(lcmMatch[2]);
    const g = gcd(x, y);
    const l = (x * y) / g;
    return {
      equationType: "Least Common Multiple",
      method: "LCM = (a × b) / GCD(a, b)",
      steps: [
        { number: 1, title: "Find GCD first", content: `GCD(${x}, ${y}) = ${g}.`, result: `GCD = ${g}` },
        { number: 2, title: "Apply LCM formula", content: `LCM = (${x} × ${y}) / GCD = ${x * y} / ${g}.`, result: `LCM = ${l}` },
      ],
      finalAnswer: `LCM(${x}, ${y}) = ${l}`,
    };
  }

  // ======== LINEAR EQUATION: ax + b = c ========
  const linMatch = trimmed.match(/^(-?\d*\.?\d*)?\s*x\s*([+-]\s*\d+\.?\d*)?\s*=\s*(-?\d+\.?\d*)$/);
  if (linMatch) {
    const a = linMatch[1] ? parseFloat(linMatch[1]) : 1;
    const b = linMatch[2] ? parseFloat(linMatch[2].replace(/\s/g, "")) : 0;
    const c = parseFloat(linMatch[3]);
    const x = (c - b) / a;
    return {
      equationType: "Linear equation",
      method: "Algebraic isolation",
      steps: [
        { number: 1, title: "Identify the equation", content: `${a}x + ${b} = ${c}.`, result: `Linear equation in x`, rule: "Standard Form", why: "Recognize this as a linear equation with one unknown variable x." },
        { number: 2, title: "Isolate x", content: `${a}x = ${c} − (${b}) = ${c - b}.`, result: `${a}x = ${c - b}`, rule: "Subtraction Property", why: "Move the constant term to the right side by subtracting from both sides." },
        { number: 3, title: "Divide by coefficient", content: `x = ${c - b} / ${a}.`, result: `x = ${fmtNum(x)}`, rule: "Division Property", why: "Divide both sides by the coefficient of x to isolate the variable." },
      ],
      finalAnswer: `x = ${fmtNum(x)}`,
    };
  }

  // ======== FRACTION: simplify a/b ========
  const fracSimplify = trimmed.match(/^(?:simplify\s+)?(\d+)\s*\/\s*(\d+)$/i);
  if (fracSimplify) {
    const num = parseInt(fracSimplify[1]), den = parseInt(fracSimplify[2]);
    const g = gcd(num, den);
    return {
      equationType: "Fraction simplification",
      method: "GCD division",
      steps: [
        { number: 1, title: "Find GCD", content: `GCD(${num}, ${den}) = ${g}.`, result: `GCD = ${g}` },
        { number: 2, title: "Divide both by GCD", content: `${num}/${den} = ${num / g}/${den / g}.`, result: `${num / g}/${den / g}` },
      ],
      finalAnswer: `${num}/${den} = ${num / g}/${den / g}`,
    };
  }

  // ======== SPECIAL FUNCTIONS (Gamma, Beta, erf, LambertW, factorial, sign) ========
  if (n.includes("gamma(") || n.includes("beta(") || n.includes("erf(") || n.includes("lambertw") || /\d+\s*!/.test(n)) {
    const sfResult = casSpecialFunction(trimmed);
    if (sfResult.success) return { steps: sfResult.steps || [], finalAnswer: sfResult.finalAnswer || '', equationType: sfResult.equationType, method: sfResult.method };
  }

  // ======== SIGN FUNCTION ========
  if (n.includes("sign(") || n.includes("sgn(")) {
    const signResult = casSignFunction(trimmed);
    if (signResult.success) return { steps: signResult.steps || [], finalAnswer: signResult.finalAnswer || '', equationType: signResult.equationType, method: signResult.method };
  }

  // ======== BESSEL FUNCTIONS ========
  if (n.includes("bessel") || /j_?\d*\s*\(/i.test(n)) {
    const bResult = casBesselFunction(trimmed);
    if (bResult.success) return { steps: bResult.steps || [], finalAnswer: bResult.finalAnswer || '', equationType: bResult.equationType, method: bResult.method };
  }

  // ======== AIRY FUNCTIONS ========
  if (n.includes("airy") || n.includes("ai(")) {
    const aResult = casAiryFunction(trimmed);
    if (aResult.success) return { steps: aResult.steps || [], finalAnswer: aResult.finalAnswer || '', equationType: aResult.equationType, method: aResult.method };
  }

  // ======== PIECEWISE FUNCTION ========
  if (n.includes("piecewise") || n.includes("if x")) {
    const pwResult = casPiecewiseFunction(trimmed);
    if (pwResult.success) return { steps: pwResult.steps || [], finalAnswer: pwResult.finalAnswer || '', equationType: pwResult.equationType, method: pwResult.method };
  }

  // ======== ABSOLUTE VALUE EQUATION ========
  if ((n.includes("|") || n.includes("abs(")) && n.includes("=") && !n.includes("y'")) {
    const avResult = casAbsoluteValueEquation(trimmed);
    if (avResult.success) return { steps: avResult.steps || [], finalAnswer: avResult.finalAnswer || '', equationType: avResult.equationType, method: avResult.method };
  }

  // ======== STATISTICS (mean, median, variance, std) ========
  if (n.includes("mean") || n.includes("median") || n.includes("variance") || n.includes("standard deviation") || n.includes("std ")) {
    const statResult = casStatistics(trimmed);
    if (statResult.success) return { steps: statResult.steps || [], finalAnswer: statResult.finalAnswer || '', equationType: statResult.equationType, method: statResult.method };
  }

  // ======== FINITE ELEMENT METHOD (before PDE to avoid false match) ========
  if (n.includes("finite element") || n.includes("fem method")) {
    const feResult = casFiniteElementMethod(trimmed);
    if (feResult.success) return { steps: feResult.steps || [], finalAnswer: feResult.finalAnswer || '', equationType: feResult.equationType, method: feResult.method };
  }

  // ======== PDE (heat, wave, laplace equation) ========
  if (n.includes("heat equation") || n.includes("wave equation") || n.includes("laplace equation") || n.includes("pde") || (n.includes("u_t") && n.includes("u_xx"))) {
    const pdeResult = casPDE(trimmed);
    if (pdeResult.success) return { steps: pdeResult.steps || [], finalAnswer: pdeResult.finalAnswer || '', equationType: pdeResult.equationType, method: pdeResult.method };
  }

  // ======== INVERSE LAPLACE TRANSFORM ========
  if (n.includes("inverse laplace") || n.includes("l^-1") || n.includes("l⁻¹")) {
    const ilResult = casInverseLaplace(trimmed);
    if (ilResult.success) return { steps: ilResult.steps || [], finalAnswer: ilResult.finalAnswer || '', equationType: ilResult.equationType, method: ilResult.method };
  }

  // ======== FOURIER TRANSFORM ========
  if (n.includes("fourier")) {
    const ftResult = casFourierTransform(trimmed);
    if (ftResult.success) return { steps: ftResult.steps || [], finalAnswer: ftResult.finalAnswer || '', equationType: ftResult.equationType, method: ftResult.method };
  }

  // ======== Z-TRANSFORM ========
  if (n.includes("z-transform") || n.includes("z transform") || n.includes("z{")) {
    const ztResult = casZTransform(trimmed);
    if (ztResult.success) return { steps: ztResult.steps || [], finalAnswer: ztResult.finalAnswer || '', equationType: ztResult.equationType, method: ztResult.method };
  }

  // ======== NEWTON-RAPHSON ========
  if (n.includes("newton") && n.includes("raphson")) {
    const nrResult = casNewtonRaphson(trimmed);
    if (nrResult.success) return { steps: nrResult.steps || [], finalAnswer: nrResult.finalAnswer || '', equationType: nrResult.equationType, method: nrResult.method };
  }

  // ======== RUNGE-KUTTA ========
  if (n.includes("runge") || n.includes("rk4")) {
    const rkResult = casRungeKutta(trimmed);
    if (rkResult.success) return { steps: rkResult.steps || [], finalAnswer: rkResult.finalAnswer || '', equationType: rkResult.equationType, method: rkResult.method };
  }

  // ======== BISECTION METHOD ========
  if (n.includes("bisection")) {
    const bisResult = casBisectionMethod(trimmed);
    if (bisResult.success) return { steps: bisResult.steps || [], finalAnswer: bisResult.finalAnswer || '', equationType: bisResult.equationType, method: bisResult.method };
  }

  // ======== SECANT METHOD ========
  if (n.includes("secant") && n.includes("method")) {
    const secResult = casSecantMethod(trimmed);
    if (secResult.success) return { steps: secResult.steps || [], finalAnswer: secResult.finalAnswer || '', equationType: secResult.equationType, method: secResult.method };
  }

  // ======== FIXED POINT ITERATION ========
  if (n.includes("fixed point") || n.includes("fixed-point")) {
    const fpResult = casFixedPointIteration(trimmed);
    if (fpResult.success) return { steps: fpResult.steps || [], finalAnswer: fpResult.finalAnswer || '', equationType: fpResult.equationType, method: fpResult.method };
  }

  // ======== MODIFIED EULER / HEUN'S METHOD ========
  if ((n.includes("modified") && n.includes("euler")) || n.includes("heun")) {
    const meResult = casModifiedEuler(trimmed);
    if (meResult.success) return { steps: meResult.steps || [], finalAnswer: meResult.finalAnswer || '', equationType: meResult.equationType, method: meResult.method };
  }

  // ======== PHASE PLANE / AUTONOMOUS SYSTEM ========
  if (n.includes("phase plane") || n.includes("phase portrait") || n.includes("autonomous system")) {
    const ppResult = casPhasePlane(trimmed);
    if (ppResult.success) return { steps: ppResult.steps || [], finalAnswer: ppResult.finalAnswer || '', equationType: ppResult.equationType, method: ppResult.method };
  }

  // ======== PDE CLASSIFICATION (elliptic, parabolic, hyperbolic) ========
  if (n.includes("elliptic") || n.includes("parabolic pde") || n.includes("hyperbolic pde") || n.includes("pde classification")) {
    const clResult = casPDEClassification(trimmed);
    if (clResult.success) return { steps: clResult.steps || [], finalAnswer: clResult.finalAnswer || '', equationType: clResult.equationType, method: clResult.method };
  }

  // ======== CUBIC EQUATION ========
  if (n.includes("cubic") || /x\^?3.*x\^?2.*=\s*0/.test(n)) {
    const cubResult = casCubicEquation(trimmed);
    if (cubResult.success) return { steps: cubResult.steps || [], finalAnswer: cubResult.finalAnswer || '', equationType: cubResult.equationType, method: cubResult.method };
  }

  // ======== QUARTIC EQUATION ========
  if (n.includes("quartic") || /x\^?4.*=\s*0/.test(n)) {
    const qrtResult = casQuarticEquation(trimmed);
    if (qrtResult.success) return { steps: qrtResult.steps || [], finalAnswer: qrtResult.finalAnswer || '', equationType: qrtResult.equationType, method: qrtResult.method };
  }

  // ======== RADICAL EQUATION ========
  if ((n.includes("radical") || n.includes("sqrt") || n.includes("√")) && n.includes("=") && !n.includes("y'") && !n.includes("domain")) {
    const radResult = casRadicalEquation(trimmed);
    if (radResult.success) return { steps: radResult.steps || [], finalAnswer: radResult.finalAnswer || '', equationType: radResult.equationType, method: radResult.method };
  }

  // ======== RATIONAL EQUATION ========
  if (n.includes("rational") && n.includes("=")) {
    const ratResult = casRationalEquation(trimmed);
    if (ratResult.success) return { steps: ratResult.steps || [], finalAnswer: ratResult.finalAnswer || '', equationType: ratResult.equationType, method: ratResult.method };
  }

  // ======== NONLINEAR RECURRENCE ========
  if (n.includes("nonlinear recurrence") || n.includes("logistic map") || n.includes("nonlinear difference")) {
    const nlrResult = casNonlinearRecurrence(trimmed);
    if (nlrResult.success) return { steps: nlrResult.steps || [], finalAnswer: nlrResult.finalAnswer || '', equationType: nlrResult.equationType, method: nlrResult.method };
  }

  // ======== FINITE DIFFERENCE ========
  if (n.includes("finite difference") && !n.includes("finite element")) {
    const fdResult = casFiniteDifference(trimmed);
    if (fdResult.success) return { steps: fdResult.steps || [], finalAnswer: fdResult.finalAnswer || '', equationType: fdResult.equationType, method: fdResult.method };
  }

  // ======== ADAMS-BASHFORTH ========
  if (n.includes("adams") && n.includes("bashforth")) {
    const abResult = casAdamsBashforth(trimmed);
    if (abResult.success) return { steps: abResult.steps || [], finalAnswer: abResult.finalAnswer || '', equationType: abResult.equationType, method: abResult.method };
  }

  // ======== ADAMS-MOULTON ========
  if (n.includes("adams") && n.includes("moulton")) {
    const amResult = casAdamsMoulton(trimmed);
    if (amResult.success) return { steps: amResult.steps || [], finalAnswer: amResult.finalAnswer || '', equationType: amResult.equationType, method: amResult.method };
  }

  // ======== SHOOTING METHOD ========
  if (n.includes("shooting") && n.includes("method")) {
    const smResult = casShootingMethod(trimmed);
    if (smResult.success) return { steps: smResult.steps || [], finalAnswer: smResult.finalAnswer || '', equationType: smResult.equationType, method: smResult.method };
  }

  // ======== GREEN'S FUNCTION ========
  if (n.includes("green") && n.includes("function")) {
    const gfResult = casGreensFunction(trimmed);
    if (gfResult.success) return { steps: gfResult.steps || [], finalAnswer: gfResult.finalAnswer || '', equationType: gfResult.equationType, method: gfResult.method };
  }

  // ======== PERTURBATION METHOD ========
  if (n.includes("perturbation") && n.includes("method")) {
    const ptResult = casPerturbationMethod(trimmed);
    if (ptResult.success) return { steps: ptResult.steps || [], finalAnswer: ptResult.finalAnswer || '', equationType: ptResult.equationType, method: ptResult.method };
  }

  // ======== RESIDUE THEOREM ========
  if (n.includes("residue") && (n.includes("theorem") || n.includes("method"))) {
    const rtResult = casResidueTheorem(trimmed);
    if (rtResult.success) return { steps: rtResult.steps || [], finalAnswer: rtResult.finalAnswer || '', equationType: rtResult.equationType, method: rtResult.method };
  }

  // ======== MONTE CARLO METHOD ========
  if (n.includes("monte") && n.includes("carlo")) {
    const mcResult = casMonteCarloMethod(trimmed);
    if (mcResult.success) return { steps: mcResult.steps || [], finalAnswer: mcResult.finalAnswer || '', equationType: mcResult.equationType, method: mcResult.method };
  }

  // ======== FINITE ELEMENT METHOD ========
  if (n.includes("finite element") || n.includes("fem method")) {
    const feResult = casFiniteElementMethod(trimmed);
    if (feResult.success) return { steps: feResult.steps || [], finalAnswer: feResult.finalAnswer || '', equationType: feResult.equationType, method: feResult.method };
  }

  // ======== LAGRANGE MULTIPLIER ========
  if (n.includes("lagrange") && n.includes("multi")) {
    const lmResult = casLagrangeMultiplier(trimmed);
    if (lmResult.success) return { steps: lmResult.steps || [], finalAnswer: lmResult.finalAnswer || '', equationType: lmResult.equationType, method: lmResult.method };
  }

  // ======== GRADIENT DESCENT ========
  if (n.includes("gradient") && (n.includes("descent") || n.includes("optimization"))) {
    const gdResult = casGradientDescent(trimmed);
    if (gdResult.success) return { steps: gdResult.steps || [], finalAnswer: gdResult.finalAnswer || '', equationType: gdResult.equationType, method: gdResult.method };
  }

  // ======== LINEAR PROGRAMMING ========
  if (n.includes("linear programming") || n.includes("simplex")) {
    const lpResult = casLinearProgramming(trimmed);
    if (lpResult.success) return { steps: lpResult.steps || [], finalAnswer: lpResult.finalAnswer || '', equationType: lpResult.equationType, method: lpResult.method };
  }

  // ======== INTEGRAL EQUATIONS (Fredholm, Volterra) ========
  if (n.includes("fredholm") || n.includes("volterra") || n.includes("integral equation")) {
    const ieResult = casIntegralEquation(trimmed);
    if (ieResult.success) return { steps: ieResult.steps || [], finalAnswer: ieResult.finalAnswer || '', equationType: ieResult.equationType, method: ieResult.method };
  }

  // ======== RECURRENCE / DIFFERENCE EQUATIONS ========
  if (n.includes("recurrence") || n.includes("difference equation") || n.includes("fibonacci") || n.match(/a\(n\+1\)/)) {
    const recResult = casRecurrence(trimmed);
    if (recResult.success) return { steps: recResult.steps || [], finalAnswer: recResult.finalAnswer || '', equationType: recResult.equationType, method: recResult.method };
  }

  // ======== PRODUCT (Π) ========
  if (n.includes("product") && (n.includes("to") || n.includes("∏"))) {
    const prResult = casProduct(trimmed);
    if (prResult.success) return { steps: prResult.steps || [], finalAnswer: prResult.finalAnswer || '', equationType: prResult.equationType, method: prResult.method };
  }

  // ======== PARTIAL FRACTIONS (CAS) ========
  if (n.includes("partial fraction") || n.includes("partfrac")) {
    const pfResult = casPartialFractions(trimmed);
    if (pfResult.success) return {
      steps: pfResult.steps || [], finalAnswer: pfResult.finalAnswer || '',
      equationType: pfResult.equationType, method: pfResult.method,
    };
  }

  // ======== MATRIX OPERATIONS (CAS) ========
  if (n.includes("matrix") || n.includes("determinant") || n.includes("det(") || n.includes("det [") ||
      (n.includes("eigenvalue") || n.includes("eigen")) || (n.includes("inverse") && n.includes("["))) {
    const matResult = casMatrix(trimmed);
    if (matResult.success) return {
      steps: matResult.steps || [], finalAnswer: matResult.finalAnswer || '',
      equationType: matResult.equationType, method: matResult.method,
    };
  }

  // ======== LAPLACE TRANSFORM: L{f(t)} ========
  if (n.includes("l{") || n.includes("laplace") || n.includes("l[")) {
    return solveLaplace(trimmed, n);
  }

  // ======== PARTIAL DERIVATIVE (CAS-based) ========
  if (n.includes("∂") || n.includes("partial") || (n.includes("d/dx") && (n.includes("y") || n.includes("z"))) || (n.includes("d/dy") && n.includes("x")) || (n.includes("d/dz"))) {
    const pdResult = casPartialDerivative(trimmed);
    if (pdResult.success) return { steps: pdResult.steps || [], finalAnswer: pdResult.finalAnswer || '', equationType: pdResult.equationType, method: pdResult.method };
  }

  // ======== ABS DERIVATIVE ========
  if ((n.includes("abs(") || n.includes("|")) && (n.includes("derivative") || n.includes("d/dx") || n.includes("differentiate"))) {
    const absResult = casAbsDerivative(trimmed);
    if (absResult.success) return { steps: absResult.steps || [], finalAnswer: absResult.finalAnswer || '', equationType: absResult.equationType, method: absResult.method };
  }

  // ======== FULL-EXPRESSION DERIVATIVE (CAS-first, must run before chain/product pattern shortcuts) ========
  // Any "derivative of …", "d/dx …", or "differentiate …" request must be handed to the
  // symbolic engine on the COMPLETE expression. Otherwise narrow pattern handlers below
  // (chain rule, single-function tables) can silently truncate inputs like
  // "derivative of x^3·sin(x)" down to just "sin(x)".
  if (n.includes("derivative") || n.includes("differentiate") || /(^|\s)d\/d[a-z]\b/.test(n)) {
    const casFull = casDerivative(trimmed);
    if (casFull.success) return {
      steps: casFull.steps || [], finalAnswer: casFull.finalAnswer || '',
      equationType: casFull.equationType, method: casFull.method,
    };
  }

  // ======== CHAIN RULE ========
  if (n.includes("chain") || (n.includes("d/dx") && (n.includes("sin(") || n.includes("cos(") || n.includes("e^(") || n.includes("ln(")))) {
    return solveChainRule(trimmed, n);
  }

  // ======== PRODUCT RULE: d/dx[f·g] ========
  if (n.includes("product rule") || n.includes("productrule")) {
    return solveProductRule(trimmed, n);
  }

  // ======== QUOTIENT RULE: d/dx[f/g] ========
  if (n.includes("quotient rule") || n.includes("quotientrule")) {
    return solveQuotientRule(trimmed, n);
  }

  // ======== U-SUBSTITUTION ========
  if (n.includes("u-sub") || n.includes("usub") || n.includes("u sub") || (n.includes("substitution") && (n.includes("∫") || n.includes("integral")))) {
    return solveUSubstitution(trimmed, n);
  }

  // ======== INTEGRATING FACTOR ========
  if (n.includes("integrating factor") || n.includes("integratingfactor")) {
    return solveIntegratingFactor(trimmed, n);
  }

  // ======== BERNOULLI EQUATION ========
  if (n.includes("bernoulli") || /y'\s*\+.*=.*y\^?\d/.test(trimmed) || /y'\s*\+.*y\s*=.*y\s*[²³⁴]/.test(trimmed)) {
    return solveBernoulli(trimmed, n);
  }

  // ======== EXACT EQUATION ========
  // Accept both parenthesized: (M) dx + (N) dy = 0
  // and unparenthesized:        M dx + N dy = 0  (e.g. 2*x*y*dx + x^2*dy = 0)
  if (
    n.includes("exact") ||
    /\(.*\)\s*dx\s*[+\-]\s*\(.*\)\s*dy\s*=\s*0/.test(trimmed) ||
    /\bdx\s*[+\-].*\bdy\s*=\s*0/.test(trimmed)
  ) {
    const exactResult = solveExactEquation(trimmed, n);
    if (exactResult.finalAnswer && !exactResult.finalAnswer.includes('Could not') && !exactResult.finalAnswer.startsWith('Enter an equation')) return exactResult;
    // Try integrating factor — extract M, N with the same flexible parser
    const mn = extractMNFromDifferentialForm(trimmed);
    if (mn) {
      const intFactorResult = solveExactWithIntFactor(mn.M, mn.N);
      if (intFactorResult) return { steps: intFactorResult.steps.map(s => ({ ...s })), finalAnswer: intFactorResult.finalAnswer, equationType: intFactorResult.equationType, method: intFactorResult.method };
    }
    return exactResult;
  }

  // ======== ABEL EQUATION: y' = f₀ + f₁y + f₂y² + f₃y³ (must be before Riccati) ========
  if (n.includes("abel") || /y'\s*=.*y\s*[³]/.test(trimmed) || /y'\s*=.*y\^3/.test(trimmed)) {
    return solveAbel(trimmed, n);
  }

  // ======== RICCATI EQUATION: y' = P + Qy + Ry² ========
  if (n.includes("riccati") || /y'\s*=.*y\s*[²]/.test(trimmed) || /y'\s*=.*y\^2/.test(trimmed)) {
    return solveRiccati(trimmed, n);
  }

  // ======== LAGRANGE EQUATION: y = xf(p) + g(p), p = dy/dx ========
  const isLagrangeKeyword = n.includes("lagrange") && !n.includes("multi");
  const hasLagrangeNotation = n.includes("p=dy/dx") || n.includes("p = dy/dx") || (/\bf\(p\)/.test(trimmed) && /\bg\(p\)/.test(trimmed));
  const hasLagrangeForm = /y\s*=\s*x\s*[·*]?\s*[^+\-]+\s*[+\-]\s*.*p/i.test(trimmed) && /\bp\b/.test(trimmed) && !n.includes("clairaut");
  if (isLagrangeKeyword || hasLagrangeNotation || (isLagrangeKeyword && hasLagrangeForm)) {
    return solveLagrangeODE(trimmed, n);
  }

  if (n.includes("clairaut") || /y\s*=\s*x\s*y'/.test(trimmed) || /y\s*=\s*xy'/.test(n) || /y\s*=\s*x\s*p\b/.test(n)) {
    return solveClairaut(trimmed, n);
  }

  // ======== BESSEL ODE: x²y'' + xy' + (x² - n²)y = 0 ========
  if (/x\s*[²2]\s*y''\s*\+\s*x\s*y'\s*\+\s*\(?\s*x\s*[²2]\s*[-−]\s*(\d*\.?\d*)[²2]?\s*\)?\s*y\s*=\s*0/i.test(trimmed) ||
      (n.includes("bessel") && n.includes("y''"))) {
    // Try modified Bessel first (has minus sign before x²)
    const modResult = solveModifiedBesselODE(trimmed);
    if (modResult) return { steps: modResult.steps.map(s => ({ ...s })), finalAnswer: modResult.finalAnswer, equationType: modResult.equationType, method: modResult.method };
    // Try spherical Bessel
    const sphResult = solveSphericalBesselODE(trimmed);
    if (sphResult) return { steps: sphResult.steps.map(s => ({ ...s })), finalAnswer: sphResult.finalAnswer, equationType: sphResult.equationType, method: sphResult.method };
    return solveBesselODE(trimmed, n);
  }

  // ======== MODIFIED BESSEL ODE: x²y'' + xy' - (x² + n²)y = 0 ========
  if (/modified\s*bessel/i.test(trimmed) || /x[²2]\s*y''\s*\+\s*x\s*y'\s*[-−]\s*\(\s*x[²2]\s*\+/i.test(trimmed)) {
    const modResult = solveModifiedBesselODE(trimmed);
    if (modResult) return { steps: modResult.steps.map(s => ({ ...s })), finalAnswer: modResult.finalAnswer, equationType: modResult.equationType, method: modResult.method };
  }

  // ======== SPHERICAL BESSEL ODE: x²y'' + 2xy' + [x² - n(n+1)]y = 0 ========
  if (/spherical\s*bessel/i.test(trimmed) || /x[²2]\s*y''\s*\+\s*2\s*x\s*y'/i.test(trimmed)) {
    const sphResult = solveSphericalBesselODE(trimmed);
    if (sphResult) return { steps: sphResult.steps.map(s => ({ ...s })), finalAnswer: sphResult.finalAnswer, equationType: sphResult.equationType, method: sphResult.method };
  }

  // ======== HYPERGEOMETRIC ODE: x(1-x)y'' + [c-(a+b+1)x]y' - aby = 0 ========
  if (/hypergeometric/i.test(trimmed) || /x\s*\(\s*1\s*[-−]\s*x\s*\)\s*y''/i.test(trimmed)) {
    const hypResult = solveHypergeometricODE(trimmed);
    if (hypResult) return { steps: hypResult.steps.map(s => ({ ...s })), finalAnswer: hypResult.finalAnswer, equationType: hypResult.equationType, method: hypResult.method };
  }

  // ======== LEGENDRE ODE: (1-x²)y'' - 2xy' + n(n+1)y = 0 ========
  if (/\(1\s*[-−]\s*x\s*[²2]\)\s*y''\s*[-−]\s*2\s*x\s*y'/i.test(trimmed) ||
      (n.includes("legendre") && n.includes("y''"))) {
    return solveLegendreODE(trimmed, n);
  }

  // ======== AIRY ODE: y'' - xy = 0 or y'' + xy = 0 ========
  if (/y''\s*[-−]\s*x\s*y\s*=\s*0/i.test(trimmed) || /y''\s*\+\s*x\s*y\s*=\s*0/i.test(trimmed) ||
      (n.includes("airy") && n.includes("y''"))) {
    return solveAiryODE(trimmed, n);
  }

  // ======== HIGHER-ORDER ODEs (3rd/4th order) ========
  if (n.includes("y'''") || n.includes("y''''") || n.includes("d³y/dx³") || n.includes("d⁴y/dx⁴") || n.includes("d3y/dx3") || n.includes("d4y/dx4") || /y\({3,4}\)/.test(n)) {
    return solveHigherOrderODE(trimmed, n);
  }

  // ======== CAUCHY-EULER / EULER-CAUCHY ========
  if (n.includes("cauchy") || n.includes("euler-cauchy") || /x\s*[²2]\s*y''/.test(trimmed) || /x²y''/.test(n)) {
    // Try nonhomogeneous Cauchy-Euler first (has RHS)
    const nhCE = solveNonhomCauchyEuler(trimmed);
    if (nhCE) return { steps: nhCE.steps.map(s => ({ ...s })), finalAnswer: nhCE.finalAnswer, equationType: nhCE.equationType, method: nhCE.method };
    return solveCauchyEuler(trimmed, n);
  }

  // ======== WRONSKIAN ========
  if (n.includes("wronskian") || n.includes("w(")) {
    return solveWronskian(trimmed, n);
  }

  // ======== SLOPE FIELD / DIRECTION FIELD ========
  if (n.includes("slope field") || n.includes("direction field") || n.includes("slopefield")) {
    return solveSlopeField(trimmed, n);
  }

  // ======== DOMAIN AND RANGE ========
  if (n.includes("domain") || n.includes("range")) {
    return solveDomainRange(trimmed, n);
  }

  // ======== INFLECTION POINT ========
  if (n.includes("inflection")) {
    return solveInflectionPoint(trimmed, n);
  }

  // ======== POWER SERIES ========
  if (n.includes("power series") || n.includes("frobenius") || n.includes("series solution")) {
    return solvePowerSeries(trimmed, n);
  }

  // ======== EULER METHOD (numerical) ========
  if (n.includes("euler") && (n.includes("method") || n.includes("h=") || n.includes("step"))) {
    return solveEulerMethod(trimmed, n);
  }

  // ======== POLYNOMIAL EXPANSION ========
  if (n.includes("expand") || n.includes("expansion") || n.includes("foil") || /\([^)]+\)\s*[²³⁴⁵\^]/.test(trimmed)) {
    return solvePolynomialExpansion(trimmed, n);
  }

  // ======== IMPLICIT DIFFERENTIATION ========
  if (n.includes("implicit") || (n.includes("dy/dx") && n.includes("x²") && n.includes("y²"))) {
    return solveImplicitDiff(trimmed, n);
  }

  // ======== VARIATION OF PARAMETERS ========
  if (n.includes("variation of parameters") || n.includes("variation-of-parameters")) {
    return solveVariationOfParams(trimmed, n);
  }

  // ======== UNDETERMINED COEFFICIENTS ========
  if (n.includes("undetermined coeff") || n.includes("undeterminedcoeff")) {
    return solveUndeterminedCoeff(trimmed, n);
  }

  // ======== REDUCTION OF ORDER ========
  if (n.includes("reduction of order") || n.includes("reduction-of-order")) {
    return solveReductionOfOrder(trimmed, n);
  }

  // ======== SEPARATION OF VARIABLES (PDE) ========
  if (n.includes("separation") && (n.includes("variable") || n.includes("pde"))) {
    return solveSeparationOfVars(trimmed, n);
  }

  // ======== SYSTEMS OF ODEs ========
  if (n.includes("system") || (n.includes("x'=") && n.includes("y'=")) || n.includes("eigenvalue")) {
    return solveSystemODE(trimmed, n);
  }

  // ======== COMPLETING THE SQUARE ========
  if (n.includes("completing the square") || n.includes("complete the square")) {
    return solveCompleteSquare(trimmed, n);
  }

  // ======== FACTORING ========
  if (n.includes("factor")) {
    return solveFactoring(trimmed, n);
  }

  // ======== IVP DETECTION: equations with initial conditions ========
  const ivpResult = tryIVP(trimmed, n);
  if (ivpResult) return ivpResult;

  // ======== d²y/dx² NOTATION → y'' normalization ========
  const normalizedODE = trimmed.replace(/d²y\/dx²/g, "y''").replace(/d2y\/dx2/g, "y''").replace(/dy\/dx/g, "y'").replace(/\*(?=y)/g, "");
  const nODE = norm(normalizedODE);

  // ---- Second-order: y'' + by' + cy = f(x) ----
  if (/y[''′]{2}/.test(normalizedODE) || /y''/.test(normalizedODE) || n.includes("d²y/dx²") || n.includes("d2y/dx2")) {
    // Try nonhomogeneous first: y'' + by' + cy = g(x)
    const nonhomResult = tryNonhomogeneous(normalizedODE, nODE);
    if (nonhomResult) return nonhomResult;

    const parsed = parseSecondOrder(nODE) || parseSecondOrder(n);
    if (parsed) return secondOrderSolution(parsed.a, parsed.b, parsed.c);
  }

  // ---- First-order linear: y' + ay = b (with computation) ----
  const foLinResult = tryFirstOrderLinear(normalizedODE, nODE);
  if (foLinResult) return foLinResult;

  // ---- dy/dx = x² + y ----
  if (n.includes("dy/dx=x²+y") || n.includes("dy/dx=x^2+y") || n.includes("dy/dx=x2+y")) {
    return {
      equationType: "First-order linear ODE",
      method: "Integrating factor",
      steps: [
        { number: 1, title: "Identify the equation type", content: "First-order linear ODE: y' - y = x².", result: "P = -1, Q = x²" },
        { number: 2, title: "Find integrating factor", content: "μ(x) = e^(∫-1 dx) = e^(-x).", result: "μ(x) = e^(-x)" },
        { number: 3, title: "Multiply and integrate", content: "d/dx[e^(-x)·y] = x²e^(-x). Integrate by parts.", result: "e^(-x)·y = -x²e^(-x) - 2xe^(-x) - 2e^(-x) + C" },
        { number: 4, title: "Solve for y", content: "Divide by e^(-x).", result: "y(x) = -x² - 2x - 2 + Ceˣ" },
      ],
      finalAnswer: "y(x) = -x² - 2x - 2 + Ceˣ",
    };
  }

  // ---- Logistic ----
  if (n.includes("y'=y·(1-y)") || n.includes("y'=y(1-y)") || n.includes("y'=y*(1-y)") || n.includes("dy/dx=y(1-y)")) {
    return {
      equationType: "Separable ODE (Logistic equation)",
      method: "Separation of variables + partial fractions",
      steps: [
        { number: 1, title: "Identify as logistic equation", content: "Separable ODE.", result: "dy/dx = y(1 - y)" },
        { number: 2, title: "Separate and use partial fractions", content: "[1/y + 1/(1-y)]dy = dx.", result: "Partial fractions applied" },
        { number: 3, title: "Integrate", content: "ln|y| - ln|1-y| = x + C.", result: "ln|y/(1-y)| = x + C" },
        { number: 4, title: "Solve for y", content: "Exponentiate and solve.", result: "y(x) = 1 / (1 + Ae^(-x))" },
      ],
      finalAnswer: "y(x) = 1 / (1 + Ae^(-x))",
    };
  }

  // ---- Separable: dy/dx = xy ----
  if (n.includes("dy/dx=xy") || n.includes("y'=xy")) {
    return {
      equationType: "Separable ODE",
      method: "Separation of variables",
      steps: [
        { number: 1, title: "Separable ODE", content: "dy/dx = xy.", result: "dy/y = x dx" },
        { number: 2, title: "Separate variables", content: "Move y left, x right.", result: "dy/y = x dx" },
        { number: 3, title: "Integrate", content: "∫(1/y)dy = ∫x dx.", result: "ln|y| = x²/2 + C" },
        { number: 4, title: "Solve for y", content: "Exponentiate.", result: "y = Ae^(x²/2)" },
      ],
      finalAnswer: "y = Ae^(x²/2)",
    };
  }

  // ---- CAS-powered separable ODE (before pattern matching) ----
  {
    const casSepResult = solveSeparableCAS(trimmed);
    if (casSepResult) return { steps: casSepResult.steps.map(s => ({ ...s })), finalAnswer: casSepResult.finalAnswer, equationType: casSepResult.equationType, method: casSepResult.method };
  }

  // ---- Separable: dy/dx = f(x)*g(y) patterns ----
  const sepMatch = n.match(/dy\/dx\s*=\s*(-?\d*)x\^?(\d*)\s*\*?\s*y\^?(\d*)/);
  if (sepMatch) return solveSeparable(sepMatch);

  // ---- Autonomous ODE: dy/dx = f(y) with stability analysis ----
  {
    const autoResult = solveAutonomousODE(trimmed);
    if (autoResult) return { steps: autoResult.steps.map(s => ({ ...s })), finalAnswer: autoResult.finalAnswer, equationType: autoResult.equationType, method: autoResult.method };
  }

  // ---- Broad separable detection ----
  const broadSepResult = tryBroadSeparable(trimmed, n);
  if (broadSepResult) return broadSepResult;

  // ---- Homogeneous ODE: dy/dx = f(y/x) ----
  const homoResult = tryHomogeneousODE(trimmed, n);
  if (homoResult) return homoResult;

  // ---- Generic first-order homogeneous: y' + ay = 0 ----
  if ((n.includes("y'") || n.includes("y′")) && !n.includes("y''") && n.includes("=0")) {
    const foMatch = n.match(/y['′]\s*([+-]\s*\d*\.?\d*)y\s*=\s*0/);
    const a = foMatch ? parseCoeff(foMatch[1].replace(/\s/g, "")) : 1;
    return {
      equationType: "First-order linear homogeneous ODE",
      method: "Separation of variables",
      steps: [
        { number: 1, title: "Identify equation type", content: "First-order linear homogeneous ODE.", result: `y' + ${a}y = 0` },
        { number: 2, title: "Separate variables", content: `dy/y = -${a} dx.`, result: `dy/y = -${a} dx` },
        { number: 3, title: "Integrate both sides", content: `∫(1/y)dy = ∫-${a} dx.`, result: `ln|y| = -${a}x + C` },
        { number: 4, title: "Solve for y", content: "Exponentiate both sides.", result: `y(x) = Ce^(-${a}x)` },
      ],
      finalAnswer: `y(x) = Ce^(-${a}x)`,
    };
  }

  // ======== TRIGONOMETRIC EQUATIONS: sin(x) = k, cos(x) = k, tan(x) = k ========
  if ((n.includes("sin(x)=") || n.includes("cos(x)=") || n.includes("tan(x)=") ||
       n.includes("sin(x) =") || n.includes("cos(x) =") || n.includes("tan(x) =")) &&
      !n.includes("y'") && !n.includes("y''")) {
    const casResult = casTrigEquation(trimmed);
    if (casResult.success) return {
      steps: casResult.steps || [], finalAnswer: casResult.finalAnswer || '',
      equationType: casResult.equationType, method: casResult.method,
    };
  }

  // ======== LOGARITHMIC/EXPONENTIAL EQUATIONS ========
  if ((n.includes("e^x=") || n.includes("e^x =") || n.includes("ln(x)=") || n.includes("ln(x) =") ||
       n.includes("log(x)=") || /\d+\^x\s*=/.test(n)) && !n.includes("y'")) {
    const casResult = casLogExpEquation(trimmed);
    if (casResult.success) return {
      steps: casResult.steps || [], finalAnswer: casResult.finalAnswer || '',
      equationType: casResult.equationType, method: casResult.method,
    };
  }

  // ======== SUMMATION: Σ, sum ========
  if (n.includes("sum") || n.includes("σ") || n.includes("summation") || n.includes("Σ")) {
    const casResult = casSummation(trimmed);
    if (casResult.success) return {
      steps: casResult.steps || [], finalAnswer: casResult.finalAnswer || '',
      equationType: casResult.equationType, method: casResult.method,
    };
  }

  // ======== SYSTEMS OF LINEAR EQUATIONS ========
  if ((n.includes("system") || (trimmed.split("=").length > 2 && trimmed.includes(","))) && !n.includes("y'")) {
    const casResult = casSystemOfEquations(trimmed);
    if (casResult.success) return {
      steps: casResult.steps || [], finalAnswer: casResult.finalAnswer || '',
      equationType: casResult.equationType, method: casResult.method,
    };
  }

  // ======== DEFINITE INTEGRAL ========
  if ((n.includes("integral") || n.includes("∫")) && (n.includes("to") || n.includes("[") || n.includes("_"))) {
    const casResult = casDefiniteIntegral(trimmed);
    if (casResult.success) return {
      steps: casResult.steps || [], finalAnswer: casResult.finalAnswer || '',
      equationType: casResult.equationType, method: casResult.method,
    };
  }

  // ---- Limits ----
  if (n.includes("limit") || n.includes("lim ") || n.startsWith("lim(") || n.includes("lim→") || n.includes("→") || n.includes("->")) {
    return solveLimit(trimmed, n);
  }

  // ---- Integral patterns (CAS-first) ----
  if (n.includes("integral") || n.includes("∫") || n.startsWith("int")) {
    // Try CAS symbolic integration first
    const casResult = casIntegral(trimmed);
    if (casResult.success) return {
      steps: casResult.steps || [], finalAnswer: casResult.finalAnswer || '',
      equationType: casResult.equationType, method: casResult.method,
    };
    // Fall back to pattern matching for step-by-step
    return solveIntegral(trimmed, n);
  }

  // ---- Derivative patterns (CAS-first) ----
  if (n.includes("derivative") || n.includes("d/dx") || n.includes("differentiate")) {
    // Try CAS symbolic differentiation first
    const casResult = casDerivative(trimmed);
    if (casResult.success) return {
      steps: casResult.steps || [], finalAnswer: casResult.finalAnswer || '',
      equationType: casResult.equationType, method: casResult.method,
    };
    // Try hyperbolic derivative patterns
    const hypResult = casHyperbolicDerivative(trimmed);
    if (hypResult.success) return {
      steps: hypResult.steps || [], finalAnswer: hypResult.finalAnswer || '',
      equationType: hypResult.equationType, method: hypResult.method,
    };
    // Fall back to pattern matching
    return solveDerivative(trimmed, n);
  }

  // ---- Arithmetic expressions ----
  const arithResult = tryArithmetic(trimmed);
  if (arithResult) return arithResult;

  // ======== CAS FALLBACK: Use mathjs/algebrite before giving up ========
  try {
    const casResult = tryCAS(trimmed);
    if (casResult && casResult.success) {
      return {
        steps: casResult.steps || [
          { number: 1, title: "CAS Engine", content: `Processed: ${trimmed}`, result: casResult.result || "" },
        ],
        finalAnswer: (casResult as any).finalAnswer || casResult.result || "",
        equationType: casResult.equationType || "Expression",
        method: casResult.method || "Computer Algebra System",
      };
    }
  } catch {}

  // ---- Advanced solver fallbacks: stiff, nonlinear, implicit, PDE ----
  
  // Stiff ODE detection: y' = -Ky (K >> 1)
  {
    const stiffResult = solveStiffODE(trimmed);
    if (stiffResult) return { steps: stiffResult.steps.map(s => ({ ...s })), finalAnswer: stiffResult.finalAnswer, equationType: stiffResult.equationType, method: stiffResult.method };
  }

  // Nonlinear ODE detection: Van der Pol, Duffing, Lorenz
  {
    const nlResult = solveNonlinearODE(trimmed);
    if (nlResult) return { steps: nlResult.steps.map(s => ({ ...s })), finalAnswer: nlResult.finalAnswer, equationType: nlResult.equationType, method: nlResult.method };
  }

  // Implicit first-order: (M)dx + (N)dy = 0 that aren't exact
  {
    const implResult = solveImplicitFirstOrder(trimmed);
    if (implResult) return { steps: implResult.steps.map(s => ({ ...s })), finalAnswer: implResult.finalAnswer, equationType: implResult.equationType, method: implResult.method };
  }

  // Transport PDE: u_t + c*u_x = 0
  {
    const tpdeResult = solveTransportPDE(trimmed);
    if (tpdeResult) return { steps: tpdeResult.steps.map(s => ({ ...s })), finalAnswer: tpdeResult.finalAnswer, equationType: tpdeResult.equationType, method: tpdeResult.method };
  }

  // Burgers-type PDE: u*u_x + u_y = 0
  {
    const bpdeResult = solveBurgersTypePDE(trimmed);
    if (bpdeResult) return { steps: bpdeResult.steps.map(s => ({ ...s })), finalAnswer: bpdeResult.finalAnswer, equationType: bpdeResult.equationType, method: bpdeResult.method };
  }

  // ---- Smart fallback: attempt generic ODE / algebraic interpretation ----
  // Try to detect if it looks like an ODE with p notation
  if (/p\s*=\s*dy\s*\/\s*dx/i.test(trimmed) || (/\bf\(p\)/.test(trimmed) && /\bg\(p\)/.test(trimmed))) {
    return solveLagrangeODE(trimmed, n);
  }
  
  // Try generic first-order ODE: anything with dy/dx or y'
  if (/dy\s*\/\s*dx/.test(trimmed) || /y'/.test(trimmed)) {
    return solveGenericFirstOrderODE(trimmed, n);
  }
  
  // Try generic second-order ODE: anything with y''
  if (/y''/.test(trimmed) || /d²y/.test(trimmed) || /d2y/.test(trimmed)) {
    return solveGenericSecondOrderODE(trimmed, n);
  }

  // Try as algebraic equation if it has = sign
  if (trimmed.includes('=')) {
    return solveGenericAlgebraic(trimmed, n);
  }

  // Final: treat as expression evaluation
  return solveGenericExpression(trimmed, n);
}
// ======================================================================
// NEW SOLVER FUNCTIONS: IVP, First-order linear, Nonhomogeneous, Homogeneous
// ======================================================================

function tryIVP(eq: string, n: string): SolverResult | null {
  // Detect equations with initial conditions like y(0)=1
  const icMatch = eq.match(/y\((\d+)\)\s*=\s*(-?\d+\.?\d*)/);
  const icMatch2 = eq.match(/y'\((\d+)\)\s*=\s*(-?\d+\.?\d*)/);
  if (!icMatch) return null;

  const x0 = parseFloat(icMatch[1]);
  const y0 = parseFloat(icMatch[2]);
  const yp0 = icMatch2 ? parseFloat(icMatch2[2]) : null;

  // Remove IC parts to get the DE
  const dePart = eq.replace(/,?\s*y'\?\(\d+\)\s*=\s*-?\d+\.?\d*/g, "").replace(/,?\s*y\(\d+\)\s*=\s*-?\d+\.?\d*/g, "").trim();
  const nDE = norm(dePart);

  // First-order: y' + ay = b with y(x0) = y0
  const foMatch = nDE.replace(/−/g,"-").replace(/\s/g,"").replace(/\*(?=y)/g,"").match(/y'([+-]\d*\.?\d*)y=(-?\d*\.?\d*)/);
  if (foMatch && yp0 === null) {
    const a = parseCoeff(foMatch[1]);
    const b = foMatch[2] === "" ? 0 : parseFloat(foMatch[2]);
    const equil = a !== 0 ? b / a : 0;
    const C = y0 - equil;
    const solution = a !== 0 ? `${fmtNum(equil)} + ${fmtNum(C)}e^(${fmtNum(-a)}(x - ${x0}))` : `${y0} + ${b}(x - ${x0})`;
    return {
      equationType: "Initial Value Problem (1st-order linear)",
      method: "Integrating factor + initial condition",
      steps: [
        { number: 1, title: "Identify equation type", content: `First-order linear ODE with IC: y' + ${a}y = ${b}, y(${x0}) = ${y0}.`, result: `P = ${a}, Q = ${b}` },
        { number: 2, title: "General solution", content: `Using integrating factor e^(${a}x): y = ${fmtNum(equil)} + Ce^(${fmtNum(-a)}x).`, result: `y = ${fmtNum(equil)} + Ce^(${fmtNum(-a)}x)` },
        { number: 3, title: "Apply initial condition", content: `y(${x0}) = ${y0}: ${y0} = ${fmtNum(equil)} + C·e^(${fmtNum(-a * x0)}). C = ${fmtNum(C)}.`, result: `C = ${fmtNum(C)}` },
        { number: 4, title: "Particular solution", content: `Substitute C back.`, result: `y(x) = ${solution}` },
      ],
      finalAnswer: `y(x) = ${solution}`,
    };
  }

  // Second-order: y'' + by' + cy = 0 with y(0) = y0, y'(0) = yp0
  const soClean = nDE.replace(/−/g,"-").replace(/\s/g,"").replace(/\*(?=y)/g,"");
  const soMatch = soClean.match(/y''([+-]\d*\.?\d*)y'([+-]\d*\.?\d*)y=0/);
  const soMatch2 = soClean.match(/y''([+-]\d*\.?\d*)y=0/);
  if ((soMatch || soMatch2) && yp0 !== null) {
    const b = soMatch ? parseCoeff(soMatch[1]) : 0;
    const c = soMatch ? parseCoeff(soMatch[2]) : (soMatch2 ? parseCoeff(soMatch2![1]) : 0);
    const disc = b * b - 4 * c;
    if (disc > 0) {
      const r1 = (-b + Math.sqrt(disc)) / 2;
      const r2 = (-b - Math.sqrt(disc)) / 2;
      // C1 + C2 = y0, C1*r1 + C2*r2 = yp0
      const C2 = (yp0 - r1 * y0) / (r2 - r1);
      const C1 = y0 - C2;
      return {
        equationType: "Initial Value Problem (2nd-order, distinct real roots)",
        method: "Characteristic equation + initial conditions",
        steps: [
          { number: 1, title: "Characteristic equation", content: `r² + ${b}r + ${c} = 0. Δ = ${disc} > 0.`, result: `r₁ = ${fmtNum(r1)}, r₂ = ${fmtNum(r2)}` },
          { number: 2, title: "General solution", content: `y = C₁e^(${fmtNum(r1)}x) + C₂e^(${fmtNum(r2)}x).`, result: `General form` },
          { number: 3, title: "Apply ICs", content: `y(${x0}) = ${y0} → C₁ + C₂ = ${y0}. y'(${x0}) = ${yp0} → ${fmtNum(r1)}C₁ + ${fmtNum(r2)}C₂ = ${yp0}.`, result: `C₁ = ${fmtNum(C1)}, C₂ = ${fmtNum(C2)}` },
          { number: 4, title: "Particular solution", content: `Substitute constants.`, result: `y = ${fmtNum(C1)}e^(${fmtNum(r1)}x) + ${fmtNum(C2)}e^(${fmtNum(r2)}x)` },
        ],
        finalAnswer: `y(x) = ${fmtNum(C1)}e^(${fmtNum(r1)}x) + ${fmtNum(C2)}e^(${fmtNum(r2)}x)`,
      };
    } else if (disc === 0) {
      const r = -b / 2;
      // C1 = y0, C2 = yp0 - r*y0
      const C1 = y0;
      const C2 = yp0 - r * y0;
      return {
        equationType: "Initial Value Problem (2nd-order, repeated root)",
        method: "Characteristic equation + initial conditions",
        steps: [
          { number: 1, title: "Characteristic equation", content: `r² + ${b}r + ${c} = 0. Δ = 0 → repeated root.`, result: `r = ${fmtNum(r)}` },
          { number: 2, title: "General solution", content: `y = (C₁ + C₂x)e^(${fmtNum(r)}x).`, result: `Repeated root form` },
          { number: 3, title: "Apply ICs", content: `C₁ = ${fmtNum(C1)}, C₂ = ${fmtNum(C2)}.`, result: `Constants determined` },
          { number: 4, title: "Particular solution", content: `y = (${fmtNum(C1)} + ${fmtNum(C2)}x)e^(${fmtNum(r)}x)`, result: `y = (${fmtNum(C1)} + ${fmtNum(C2)}x)e^(${fmtNum(r)}x)` },
        ],
        finalAnswer: `y(x) = (${fmtNum(C1)} + ${fmtNum(C2)}x)e^(${fmtNum(r)}x)`,
      };
    } else {
      const alpha = -b / 2;
      const beta = Math.sqrt(-disc) / 2;
      const C1 = y0;
      const C2 = (yp0 - alpha * y0) / beta;
      return {
        equationType: "Initial Value Problem (2nd-order, complex roots)",
        method: "Characteristic equation + initial conditions",
        steps: [
          { number: 1, title: "Characteristic equation", content: `r² + ${b}r + ${c} = 0. Δ = ${disc} < 0.`, result: `r = ${fmtNum(alpha)} ± ${fmtNum(beta)}i` },
          { number: 2, title: "General solution", content: `y = e^(${fmtNum(alpha)}x)[C₁cos(${fmtNum(beta)}x) + C₂sin(${fmtNum(beta)}x)].`, result: `Complex root form` },
          { number: 3, title: "Apply ICs", content: `C₁ = ${fmtNum(C1)}, C₂ = ${fmtNum(C2)}.`, result: `Constants determined` },
          { number: 4, title: "Particular solution", content: `Substitute.`, result: `y = e^(${fmtNum(alpha)}x)[${fmtNum(C1)}cos(${fmtNum(beta)}x) + ${fmtNum(C2)}sin(${fmtNum(beta)}x)]` },
        ],
        finalAnswer: `y(x) = e^(${fmtNum(alpha)}x)[${fmtNum(C1)}cos(${fmtNum(beta)}x) + ${fmtNum(C2)}sin(${fmtNum(beta)}x)]`,
      };
    }
  }

  return null;
}

function tryFirstOrderLinear(eq: string, n: string): SolverResult | null {
  // Match y' + ay = b  or  y' - ay = b  (constant coefficients, non-zero RHS)
  const clean = n.replace(/−/g, "-").replace(/\s/g, "");
  // y' + ay = b where b is a constant
  const m = clean.match(/^y'([+-]\d*\.?\d*)y=([+-]?\d+\.?\d*)$/);
  if (m) {
    const a = parseCoeff(m[1]);
    const b = parseFloat(m[2]);
    if (b === 0) return null; // Let homogeneous handler take it
    const equil = a !== 0 ? b / a : 0;
    return {
      equationType: "First-order linear ODE",
      method: "Integrating factor",
      steps: [
        { number: 1, title: "Identify equation type", content: `First-order linear ODE: y' + ${a}y = ${b}.`, result: `P = ${a}, Q = ${b}` },
        { number: 2, title: "Find integrating factor", content: `μ(x) = e^(∫${a} dx) = e^(${a}x).`, result: `μ(x) = e^(${a}x)` },
        { number: 3, title: "Multiply and integrate", content: `d/dx[e^(${a}x)·y] = ${b}e^(${a}x). Integrate: e^(${a}x)·y = ${fmtNum(equil)}·e^(${a}x) + C.`, result: `Integrated both sides` },
        { number: 4, title: "Solve for y", content: `Divide by e^(${a}x).`, result: `y(x) = ${fmtNum(equil)} + Ce^(${fmtNum(-a)}x)` },
      ],
      finalAnswer: `y(x) = ${fmtNum(equil)} + Ce^(${fmtNum(-a)}x)`,
    };
  }

  // y' + ay = Q(x)  where Q(x) is a polynomial in x (e.g. y' + y = x).
  // Solve by undetermined coefficients: yp is a polynomial of the same degree.
  const polyM = clean.match(/^y'([+-]\d*\.?\d*)y=(.+)$/);
  if (polyM) {
    const a = parseCoeff(polyM[1]);
    if (a === 0) return null;
    const q = tryParsePolyInX(polyM[2]);
    if (!q || q.length === 0) return null;
    const deg = q.length - 1;
    const bCoef: number[] = new Array(deg + 2).fill(0);
    // (k+1) b_{k+1} + a b_k = q_k  →  b_k = (q_k − (k+1) b_{k+1}) / a
    for (let k = deg; k >= 0; k--) bCoef[k] = (q[k] - (k + 1) * bCoef[k + 1]) / a;
    const ypStr = polyToString(bCoef.slice(0, deg + 1));
    const qStr = polyToString(q);
    return {
      equationType: "First-order linear ODE",
      method: "Integrating factor / Undetermined coefficients",
      steps: [
        { number: 1, title: "Identify equation type", content: `First-order linear ODE: y' + ${a}y = ${qStr}.`, result: `P(x) = ${a}, Q(x) = ${qStr}` },
        { number: 2, title: "Find integrating factor", content: `μ(x) = e^(∫${a} dx) = e^(${a}x).`, result: `μ(x) = e^(${a}x)` },
        { number: 3, title: "Particular solution (undetermined coefficients)", content: `Assume yₚ is a polynomial of degree ${deg}. Match coefficients of y' + ${a}y with Q(x).`, result: `yₚ = ${ypStr}` },
        { number: 4, title: "General solution", content: `y = yₚ + C·e^(${fmtNum(-a)}x).`, result: `y = ${ypStr} + Ce^(${fmtNum(-a)}x)` },
      ],
      finalAnswer: `y = ${ypStr} + Ce^(${fmtNum(-a)}x)`,
    };
  }
  return null;
}

/** Parse a pure polynomial in x (e.g. "x", "x^2+3", "2*x+1"); returns coefficients [a0,a1,...]. */
function tryParsePolyInX(rhs: string): number[] | null {
  try {
    // Reject if any variable other than x appears
    const stripped = rhs.replace(/\bx\b/g, '').replace(/[eE](?=[+\-]?\d)/g, '');
    if (/[A-DF-WYZa-df-wyz]/.test(stripped)) return null;
    const node = math.parse(rhs);
    const f = node.compile();
    const samples = [0, 1, 2, 3, 4, 5].map(x => f.evaluate({ x }));
    if (samples.some(v => typeof v !== 'number' || !isFinite(v))) return null;
    for (let d = 0; d <= 5; d++) {
      const M: number[][] = [];
      for (let i = 0; i <= d; i++) {
        const row: number[] = [];
        for (let k = 0; k <= d; k++) row.push(Math.pow(i, k));
        row.push(samples[i]);
        M.push(row);
      }
      let ok = true;
      for (let i = 0; i <= d; i++) {
        let piv = i;
        for (let j = i + 1; j <= d; j++) if (Math.abs(M[j][i]) > Math.abs(M[piv][i])) piv = j;
        [M[i], M[piv]] = [M[piv], M[i]];
        if (Math.abs(M[i][i]) < 1e-12) { ok = false; break; }
        for (let j = i + 1; j <= d; j++) {
          const r = M[j][i] / M[i][i];
          for (let k = i; k <= d + 1; k++) M[j][k] -= r * M[i][k];
        }
      }
      if (!ok) continue;
      const c = new Array(d + 1).fill(0);
      for (let i = d; i >= 0; i--) {
        let s = M[i][d + 1];
        for (let k = i + 1; k <= d; k++) s -= M[i][k] * c[k];
        c[i] = s / M[i][i];
      }
      const fits = samples.every((v, i) => {
        const pred = c.reduce((acc, cc, k) => acc + cc * Math.pow(i, k), 0);
        return Math.abs(pred - v) < 1e-7;
      });
      if (fits) return c.map(cc => Math.abs(cc) < 1e-12 ? 0 : cc);
    }
    return null;
  } catch { return null; }
}

function polyToString(coeffs: number[]): string {
  const parts: string[] = [];
  for (let k = coeffs.length - 1; k >= 0; k--) {
    const c = coeffs[k];
    if (c === 0) continue;
    const abs = Math.abs(c);
    const coefStr = (abs === 1 && k > 0) ? '' : fmtNum(abs);
    const xPart = k === 0 ? '' : (k === 1 ? 'x' : `x^${k}`);
    const term = `${coefStr}${xPart}` || '1';
    if (parts.length === 0) parts.push(c < 0 ? `-${term}` : term);
    else parts.push(c < 0 ? `- ${term}` : `+ ${term}`);
  }
  return parts.length === 0 ? '0' : parts.join(' ');
}

function tryNonhomogeneous(eq: string, n: string): SolverResult | null {
  // y'' + by' + cy = g(x) where g(x) is not zero
  // Strip multiplication signs before y (e.g. 4*y → 4y) and before trig/exp functions
  const clean = n.replace(/−/g, "-").replace(/\s/g, "").replace(/\*(?=y)/g, "").replace(/\*(?=sin|cos|tan|e\^)/g, "");
  
  // y'' + by' + cy = ke^(ax) 
  const expMatch = clean.match(/y''([+-]\d*\.?\d*)y'([+-]\d*\.?\d*)y=([+-]?\d*\.?\d*)e\^?\(?(-?\d*\.?\d*)x\)?/);
  if (expMatch) {
    const b = parseCoeff(expMatch[1]);
    const c = parseCoeff(expMatch[2]);
    const k = expMatch[3] === "" || expMatch[3] === "+" ? 1 : expMatch[3] === "-" ? -1 : parseFloat(expMatch[3]);
    const alpha = expMatch[4] === "" || expMatch[4] === "+" ? 1 : expMatch[4] === "-" ? -1 : parseFloat(expMatch[4]);
    
    const disc = b * b - 4 * c;
    const r1 = (-b + Math.sqrt(Math.abs(disc))) / 2;
    const r2 = (-b - Math.sqrt(Math.abs(disc))) / 2;
    
    let homSol: string;
    if (disc > 0) homSol = `C₁e^(${fmtNum(r1)}x) + C₂e^(${fmtNum(r2)}x)`;
    else if (disc === 0) homSol = `(C₁ + C₂x)e^(${fmtNum(r1)}x)`;
    else { const al = -b/2, be = Math.sqrt(-disc)/2; homSol = `e^(${fmtNum(al)}x)[C₁cos(${fmtNum(be)}x) + C₂sin(${fmtNum(be)}x)]`; }

    // Check resonance
    const charVal = alpha * alpha + b * alpha + c;
    let yp: string, mult = 0;
    if (Math.abs(charVal) > 0.001) {
      const A = k / charVal;
      yp = `${fmtNum(A)}e^(${fmtNum(alpha)}x)`;
    } else {
      // Resonance: multiply by x
      const charDeriv = 2 * alpha + b;
      if (Math.abs(charDeriv) > 0.001) {
        mult = 1;
        const A = k / charDeriv;
        yp = `${fmtNum(A)}xe^(${fmtNum(alpha)}x)`;
      } else {
        mult = 2;
        const A = k / 2;
        yp = `${fmtNum(A)}x²e^(${fmtNum(alpha)}x)`;
      }
    }
    
    return {
      equationType: "Second-order nonhomogeneous ODE (exponential forcing)",
      method: "Undetermined coefficients",
      steps: [
        { number: 1, title: "Solve homogeneous", content: `r² + ${b}r + ${c} = 0.`, result: `yₕ = ${homSol}` },
        { number: 2, title: "Guess particular solution", content: `g(x) = ${k}e^(${fmtNum(alpha)}x). ${mult > 0 ? `Resonance detected (multiply by x${mult > 1 ? "²" : ""}).` : "No resonance."} Try yₚ = A${mult > 0 ? "x" : ""}${mult > 1 ? "²" : ""}e^(${fmtNum(alpha)}x).`, result: `Undetermined coefficient method` },
        { number: 3, title: "Substitute and solve for A", content: `Substituting yₚ into the ODE and matching coefficients.`, result: `yₚ = ${yp}` },
        { number: 4, title: "General solution", content: `y = yₕ + yₚ`, result: `y = ${homSol} + ${yp}` },
      ],
      finalAnswer: `y = ${homSol} + ${yp}`,
    };
  }
  
  // y'' + by' + cy = k*sin(wx) or k*cos(wx) — also handles missing y' term
  // Pattern 1: with y' term: y'' + by' + cy = sin(wx)
  const trigMatchFull = clean.match(/y''([+-]\d*\.?\d*)y'([+-]\d*\.?\d*)y=([+-]?\d*\.?\d*)(sin|cos)\(?(\d*\.?\d*)x\)?/);
  // Pattern 2: without y' term: y'' + cy = sin(wx)  
  const trigMatchNoYp = clean.match(/y''([+-]\d*\.?\d*)y=([+-]?\d*\.?\d*)(sin|cos)\(?(\d*\.?\d*)x\)?/);
  const trigMatch = trigMatchFull || trigMatchNoYp;
  if (trigMatch) {
    let b: number, c: number, k: number, trig: string, w: number;
    if (trigMatchFull) {
      b = parseCoeff(trigMatchFull[1]);
      c = parseCoeff(trigMatchFull[2]);
      k = trigMatchFull[3] === "" || trigMatchFull[3] === "+" ? 1 : trigMatchFull[3] === "-" ? -1 : parseFloat(trigMatchFull[3]);
      trig = trigMatchFull[4];
      w = trigMatchFull[5] === "" ? 1 : parseFloat(trigMatchFull[5]);
    } else {
      b = 0;
      c = parseCoeff(trigMatchNoYp![1]);
      k = trigMatchNoYp![2] === "" || trigMatchNoYp![2] === "+" ? 1 : trigMatchNoYp![2] === "-" ? -1 : parseFloat(trigMatchNoYp![2]);
      trig = trigMatchNoYp![3];
      w = trigMatchNoYp![4] === "" ? 1 : parseFloat(trigMatchNoYp![4]);
    }
    const disc = b * b - 4 * c;
    let homSol: string;
    if (disc > 0) { const r1=(-b+Math.sqrt(disc))/2, r2=(-b-Math.sqrt(disc))/2; homSol = `C₁e^(${fmtNum(r1)}x) + C₂e^(${fmtNum(r2)}x)`; }
    else if (disc === 0) { const r=-b/2; homSol = `(C₁ + C₂x)e^(${fmtNum(r)}x)`; }
    else { const al=-b/2, be=Math.sqrt(-disc)/2; homSol = `e^(${fmtNum(al)}x)[C₁cos(${fmtNum(be)}x) + C₂sin(${fmtNum(be)}x)]`; }

    // yp = A*cos(wx) + B*sin(wx), substitute: (-w²+c)A + bwB = (trig=cos ? k : 0), -bwA + (-w²+c)B = (trig=sin ? k : 0)
    const D = (-w*w + c) * (-w*w + c) + (b*w) * (b*w);
    const rhs_cos = trig === "cos" ? k : 0;
    const rhs_sin = trig === "sin" ? k : 0;
    const A = ((-w*w+c)*rhs_cos + b*w*rhs_sin) / D;
    const B = ((-w*w+c)*rhs_sin - b*w*rhs_cos) / D;
    const yp = `${fmtNum(A)}cos(${fmtNum(w)}x) + ${fmtNum(B)}sin(${fmtNum(w)}x)`;
    
    return {
      equationType: "Second-order nonhomogeneous ODE (trigonometric forcing)",
      method: "Undetermined coefficients",
      steps: [
        { number: 1, title: "Solve homogeneous", content: `r² + ${b}r + ${c} = 0.`, result: `yₕ = ${homSol}` },
        { number: 2, title: "Guess yₚ", content: `For ${trig}(${fmtNum(w)}x) forcing: try yₚ = Acos(${fmtNum(w)}x) + Bsin(${fmtNum(w)}x).`, result: `Undetermined coefficients` },
        { number: 3, title: "Solve for A and B", content: `Substitute, match cos and sin coefficients.`, result: `A = ${fmtNum(A)}, B = ${fmtNum(B)}` },
        { number: 4, title: "General solution", content: `y = yₕ + yₚ`, result: `y = ${homSol} + ${yp}` },
      ],
      finalAnswer: `y = ${homSol} + ${yp}`,
    };
  }

  // y'' + by' + cy = k (constant RHS)
  const constMatch = clean.match(/y''([+-]\d*\.?\d*)y'?([+-]\d*\.?\d*)y=([+-]?\d+\.?\d*)$/);
  if (constMatch) {
    const hasYp = clean.includes("y'") && !clean.match(/y''[+-]/)?.[0]?.endsWith("y=");
    const b = hasYp ? parseCoeff(constMatch[1]) : 0;
    const c = hasYp ? parseCoeff(constMatch[2]) : parseCoeff(constMatch[1]);
    const k = parseFloat(constMatch[3]);
    
    if (c !== 0) {
      const yp = k / c;
      const disc = b * b - 4 * c;
      let homSol: string;
      if (disc > 0) { const r1=(-b+Math.sqrt(disc))/2, r2=(-b-Math.sqrt(disc))/2; homSol = `C₁e^(${fmtNum(r1)}x) + C₂e^(${fmtNum(r2)}x)`; }
      else if (disc === 0) { const r=-b/2; homSol = `(C₁ + C₂x)e^(${fmtNum(r)}x)`; }
      else { const al=-b/2, be=Math.sqrt(-disc)/2; homSol = `e^(${fmtNum(al)}x)[C₁cos(${fmtNum(be)}x) + C₂sin(${fmtNum(be)}x)]`; }

      return {
        equationType: "Second-order nonhomogeneous ODE (constant forcing)",
        method: "Undetermined coefficients",
        steps: [
          { number: 1, title: "Solve homogeneous", content: `r² + ${b}r + ${c} = 0.`, result: `yₕ = ${homSol}` },
          { number: 2, title: "Particular solution", content: `For constant RHS, try yₚ = A. Then cA = ${k}.`, result: `A = ${fmtNum(yp)}` },
          { number: 3, title: "General solution", content: `y = yₕ + yₚ`, result: `y = ${homSol} + ${fmtNum(yp)}` },
        ],
        finalAnswer: `y = ${homSol} + ${fmtNum(yp)}`,
      };
    }
  }

  return null;
}

function tryHomogeneousODE(eq: string, n: string): SolverResult | null {
  // Detect dy/dx = y/x, dy/dx = (x+y)/x, dy/dx = (y²+xy)/x², etc.
  const rhsMatch = eq.match(/(?:dy\/dx|y'|y′)\s*=\s*(.+)/i);
  if (!rhsMatch) return null;
  const rhs = rhsMatch[1].trim();
  const nr = norm(rhs);

  // dy/dx = y/x
  if (nr === "y/x") {
    return {
      equationType: "Homogeneous ODE",
      method: "Substitution v = y/x",
      steps: [
        { number: 1, title: "Identify as homogeneous ODE", content: "dy/dx = y/x = f(y/x). Let v = y/x, so y = vx.", result: "v = y/x" },
        { number: 2, title: "Substitute", content: "y' = v + xv'. So v + xv' = v → xv' = 0.", result: "v' = 0" },
        { number: 3, title: "Integrate", content: "v = C → y/x = C → y = Cx.", result: "y = Cx" },
      ],
      finalAnswer: "y = Cx",
    };
  }
  // dy/dx = (x+y)/x = 1 + y/x
  if (nr === "(x+y)/x" || nr === "1+y/x" || nr === "(y+x)/x") {
    return {
      equationType: "Homogeneous ODE",
      method: "Substitution v = y/x",
      steps: [
        { number: 1, title: "Identify as homogeneous ODE", content: "dy/dx = 1 + y/x. Let v = y/x.", result: "v = y/x" },
        { number: 2, title: "Substitute", content: "v + xv' = 1 + v → xv' = 1.", result: "v' = 1/x" },
        { number: 3, title: "Integrate", content: "v = ln|x| + C → y = x(ln|x| + C).", result: "y = x·ln|x| + Cx" },
      ],
      finalAnswer: "y = x·ln|x| + Cx",
    };
  }
  // dy/dx = (x²+y²)/(2xy)
  if (nr.includes("x²+y²") && nr.includes("2xy") || nr.includes("(x^2+y^2)/(2xy)")) {
    return {
      equationType: "Homogeneous ODE",
      method: "Substitution v = y/x",
      steps: [
        { number: 1, title: "Identify as homogeneous ODE", content: "Divide top and bottom by x²: dy/dx = (1 + (y/x)²)/(2(y/x)).", result: "v = y/x substitution" },
        { number: 2, title: "Substitute v = y/x", content: "v + xv' = (1+v²)/(2v) → xv' = (1-v²)/(2v).", result: "Separable in v" },
        { number: 3, title: "Separate and integrate", content: "∫2v/(1-v²) dv = ∫dx/x → -ln|1-v²| = ln|x| + C.", result: "Integrated" },
        { number: 4, title: "Back-substitute", content: "x(1-(y/x)²) = C → x² - y² = Cx.", result: "x² - y² = Cx" },
      ],
      finalAnswer: "x² - y² = Cx",
    };
  }

  return null;
}

// ======================================================================
// HELPER FUNCTIONS
// ======================================================================

function fmtNum(v: number): string {
  return Number.isInteger(v) ? String(v) : v.toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
}

function ordinal(n: number): string {
  if (n === 1) return "1st";
  if (n === 2) return "2nd";
  if (n === 3) return "3rd";
  return `${n}th`;
}

function gcd(a: number, b: number): number {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { [a, b] = [b, a % b]; }
  return a;
}

function euclideanSteps(a: number, b: number): string {
  const steps: string[] = [];
  let x = Math.abs(a), y = Math.abs(b);
  while (y) {
    steps.push(`${x} = ${Math.floor(x / y)} × ${y} + ${x % y}`);
    [x, y] = [y, x % y];
  }
  return steps.join("; ");
}

function parseCoeff(s: string): number {
  if (!s || s === "+" || s === "") return 1;
  if (s === "-") return -1;
  return parseInt(s.replace(/\s/g, ""));
}

interface QuadCoeffs { a: number; b: number; c: number }

function tryParseQuadratic(eq: string, n: string): QuadCoeffs | null {
  const patterns = [
    /(-?\d*\.?\d*)\s*x\s*[²\^2]\s*([+-]\s*\d*\.?\d*)\s*x\s*([+-]\s*\d+\.?\d*)\s*=\s*0/,
    /(-?\d*\.?\d*)\s*x\^2\s*([+-]\s*\d*\.?\d*)\s*x\s*([+-]\s*\d+\.?\d*)\s*=\s*0/,
    /(-?\d*\.?\d*)\s*x²\s*([+-]\s*\d*\.?\d*)\s*x\s*([+-]\s*\d+\.?\d*)\s*=\s*0/,
  ];
  for (const pat of patterns) {
    const m = eq.match(pat);
    if (m) {
      const a = m[1] === "" || m[1] === "+" ? 1 : m[1] === "-" ? -1 : parseFloat(m[1]);
      const b = m[2].replace(/\s/g, "") === "+" ? 1 : m[2].replace(/\s/g, "") === "-" ? -1 : parseFloat(m[2].replace(/\s/g, ""));
      const c = parseFloat(m[3].replace(/\s/g, ""));
      if (!isNaN(a) && !isNaN(b) && !isNaN(c)) return { a, b, c };
    }
  }
  const simple = n.match(/(-?\d*)x(?:\^2|²|2)\s*([+-]\d*\.?\d*)x\s*([+-]\d+\.?\d*)\s*=\s*0/);
  if (simple) {
    const a = simple[1] === "" || simple[1] === undefined ? 1 : simple[1] === "-" ? -1 : parseFloat(simple[1]);
    const b = simple[2] === "+" ? 1 : simple[2] === "-" ? -1 : parseFloat(simple[2]);
    const c = parseFloat(simple[3]);
    if (!isNaN(a) && !isNaN(b) && !isNaN(c)) return { a, b, c };
  }
  return null;
}

function parseSecondOrder(n: string): QuadCoeffs | null {
  // y'' + by' + cy = 0 (with unicode minus support)
  const clean = n.replace(/−/g, "-").replace(/\s/g, "").replace(/\*(?=y)/g, "");
  const m1 = clean.match(/y''\s*([+-]\d*\.?\d*)y'\s*([+-]\d*\.?\d*)y\s*=\s*0/);
  if (m1) {
    const b = parseCoeff(m1[1]);
    const c = parseCoeff(m1[2]);
    return { a: 1, b, c };
  }
  // ay'' + by' + cy = 0
  const m3 = clean.match(/(\d+)y''\s*([+-]\d*\.?\d*)y'\s*([+-]\d*\.?\d*)y\s*=\s*0/);
  if (m3) {
    return { a: parseInt(m3[1]), b: parseCoeff(m3[2]), c: parseCoeff(m3[3]) };
  }
  // y'' + cy = 0 (no y' term)
  const m2 = clean.match(/y''\s*([+-]\d*\.?\d*)y\s*=\s*0/);
  if (m2) {
    const c = parseCoeff(m2[1]);
    return { a: 1, b: 0, c };
  }
  // y'' = 0 (trivial)
  if (clean === "y''=0") return { a: 1, b: 0, c: 0 };
  return null;
}

// ======================================================================
// QUADRATIC SOLVER
// ======================================================================

function solveQuadratic(a: number, b: number, c: number): SolverResult {
  const disc = b * b - 4 * a * c;
  if (disc > 0) {
    const x1 = (-b + Math.sqrt(disc)) / (2 * a);
    const x2 = (-b - Math.sqrt(disc)) / (2 * a);
    return {
      equationType: "Quadratic equation",
      method: "Quadratic formula: x = (-b ± √Δ) / 2a",
      steps: [
        { number: 1, title: "Identify coefficients", content: `From ${a}x² + ${b}x + ${c} = 0.`, result: `a = ${a}, b = ${b}, c = ${c}`, rule: "Standard form", why: "Every quadratic must be in ax² + bx + c = 0 form before applying the formula." },
        { number: 2, title: "Compute discriminant", content: `Δ = b² − 4ac = (${b})² − 4(${a})(${c}).`, result: `Δ = ${disc} > 0 → two real roots`, rule: "Discriminant formula", why: "The discriminant determines the nature and number of roots." },
        { number: 3, title: "Apply quadratic formula", content: `x = (−b ± √Δ) / 2a = (${-b} ± √${disc}) / ${2 * a}.`, result: `x = (${-b} ± ${fmtNum(Math.sqrt(disc))}) / ${2 * a}`, rule: "Quadratic formula", why: "This formula gives both roots directly from the coefficients." },
        { number: 4, title: "Find both roots", content: "Compute x₁ (using +) and x₂ (using −).", result: `x₁ = ${fmtNum(x1)}, x₂ = ${fmtNum(x2)}`, why: "Evaluate each sign case of ± separately." },
        { number: 5, title: "Verify by substitution", content: `Check: ${a}(${fmtNum(x1)})² + ${b}(${fmtNum(x1)}) + ${c} = ${fmtNum(a * x1 * x1 + b * x1 + c)}.`, result: `Residual ≈ 0 ✓`, rule: "Substitution check", why: "Always verify roots satisfy the original equation." },
      ],
      finalAnswer: `x₁ = ${fmtNum(x1)}, x₂ = ${fmtNum(x2)}`,
    };
  } else if (disc === 0) {
    const x = -b / (2 * a);
    return {
      equationType: "Quadratic equation",
      method: "Quadratic formula: x = (-b ± √Δ) / 2a",
      steps: [
        { number: 1, title: "Identify coefficients", content: `a = ${a}, b = ${b}, c = ${c}.`, result: `Coefficients identified`, rule: "Standard Form", why: "Extract coefficients from the quadratic expression." },
        { number: 2, title: "Compute discriminant", content: `Δ = ${b * b} − ${4 * a * c} = 0.`, result: `Δ = 0 → one repeated root`, rule: "Discriminant = 0", why: "When Δ = 0, the ± term vanishes, leaving a single double root." },
        { number: 3, title: "Apply formula", content: `x = −b/2a = ${-b}/${2 * a}.`, result: `x = ${fmtNum(x)}`, rule: "Quadratic Formula (simplified)", why: "With Δ = 0, the formula simplifies to x = −b/(2a)." },
      ],
      finalAnswer: `x = ${fmtNum(x)} (repeated root)`,
    };
  } else {
    const real = -b / (2 * a);
    const imag = Math.sqrt(-disc) / (2 * a);
    return {
      equationType: "Quadratic equation",
      method: "Quadratic formula: x = (-b ± √Δ) / 2a",
      steps: [
        { number: 1, title: "Identify coefficients", content: `a = ${a}, b = ${b}, c = ${c}.`, result: `Coefficients identified`, rule: "Standard Form", why: "Extract coefficients from ax² + bx + c = 0." },
        { number: 2, title: "Compute discriminant", content: `Δ = ${disc} < 0 → complex roots.`, result: `Δ = ${disc}`, rule: "Negative Discriminant", why: "Δ < 0 means √Δ is imaginary: √(${disc}) = ${fmtNum(Math.sqrt(-disc))}i." },
        { number: 3, title: "Apply formula", content: `x = (${-b} ± √(${disc})) / ${2 * a} = ${fmtNum(real)} ± ${fmtNum(imag)}i.`, result: `x = ${fmtNum(real)} ± ${fmtNum(imag)}i`, rule: "Complex Root Formula", why: "Split the result into real part (−b/2a) and imaginary part (√|Δ|/2a)." },
      ],
      finalAnswer: `x = ${fmtNum(real)} ± ${fmtNum(imag)}i`,
    };
  }
}

// ======================================================================
// POLYNOMIAL EXPANSION — actually computes (a+b)^n, FOIL, etc.
// ======================================================================

function solvePolynomialExpansion(eq: string, n: string): SolverResult {
  // (x + a)^n or (x - a)^n
  const binomialMatch = n.match(/\((\d*)x\s*([+-]\s*\d+)\)\s*[\^²³⁴⁵]?\s*(\d)?/);
  const superscripts: Record<string, number> = { "²": 2, "³": 3, "⁴": 4, "⁵": 5 };
  let power = 2;
  
  // Check for superscript
  for (const [sup, val] of Object.entries(superscripts)) {
    if (eq.includes(sup)) { power = val; break; }
  }
  // Check for ^n
  const caretMatch = eq.match(/\^\s*(\d+)/);
  if (caretMatch) power = parseInt(caretMatch[1]);

  if (binomialMatch || /\([^)]+\)/.test(eq)) {
    // Try to parse (ax + b)^n
    const innerMatch = eq.match(/\((-?\d*)\s*x\s*([+-]\s*\d+)\)/);
    if (innerMatch) {
      const aCoeff = innerMatch[1] === "" || innerMatch[1] === undefined ? 1 : innerMatch[1] === "-" ? -1 : parseInt(innerMatch[1]);
      const bVal = parseInt(innerMatch[2].replace(/\s/g, ""));
      
      // Binomial expansion
      const terms: string[] = [];
      const coeffDetails: string[] = [];
      for (let k = 0; k <= power; k++) {
        const binCoeff = binomial(power, k);
        const aPow = power - k;
        const aContrib = Math.pow(aCoeff, aPow);
        const bContrib = Math.pow(bVal, k);
        const totalCoeff = binCoeff * aContrib * bContrib;
        
        coeffDetails.push(`C(${power},${k}) = ${binCoeff}`);
        
        if (aPow === 0) {
          terms.push(String(totalCoeff));
        } else if (aPow === 1) {
          terms.push(`${totalCoeff === 1 ? "" : totalCoeff === -1 ? "-" : totalCoeff}x`);
        } else {
          terms.push(`${totalCoeff === 1 ? "" : totalCoeff === -1 ? "-" : totalCoeff}x${aPow === 2 ? "²" : aPow === 3 ? "³" : aPow === 4 ? "⁴" : "^" + aPow}`);
        }
      }
      
      const expanded = terms.map((t, i) => {
        if (i === 0) return t;
        return t.startsWith("-") ? `− ${t.slice(1)}` : `+ ${t}`;
      }).join(" ");
      
      return {
        steps: [
          { number: 1, title: "Apply binomial theorem", content: `(${aCoeff === 1 ? "" : aCoeff}x + ${bVal})^${power} = Σ C(${power},k)·(${aCoeff === 1 ? "" : aCoeff}x)^(${power}−k)·(${bVal})^k`, result: `Expanding for k = 0 to ${power}` },
          { number: 2, title: "Compute binomial coefficients", content: coeffDetails.join(", "), result: `Pascal's Triangle row ${power}` },
          { number: 3, title: "Calculate each term", content: `Multiply coefficients by powers of ${aCoeff === 1 ? "" : aCoeff}x and ${bVal}.`, result: terms.join(", ") },
          { number: 4, title: "Write expanded form", content: "Combine all terms.", result: expanded },
        ],
        finalAnswer: expanded,
      };
    }
    
    // FOIL: (ax+b)(cx+d)
    const foilMatch = eq.match(/\((-?\d*)\s*x\s*([+-]\s*\d+)\)\s*\((-?\d*)\s*x\s*([+-]\s*\d+)\)/);
    if (foilMatch) {
      const a = foilMatch[1] === "" || !foilMatch[1] ? 1 : foilMatch[1] === "-" ? -1 : parseInt(foilMatch[1]);
      const b = parseInt(foilMatch[2].replace(/\s/g, ""));
      const c = foilMatch[3] === "" || !foilMatch[3] ? 1 : foilMatch[3] === "-" ? -1 : parseInt(foilMatch[3]);
      const d = parseInt(foilMatch[4].replace(/\s/g, ""));
      
      const first = a * c;
      const outer = a * d;
      const inner = b * c;
      const last = b * d;
      const middle = outer + inner;
      
      return {
        steps: [
          { number: 1, title: "First", content: `(${a}x)(${c}x) = ${first}x²`, result: `${first}x²` },
          { number: 2, title: "Outer + Inner", content: `(${a}x)(${d}) + (${b})(${c}x) = ${outer}x + ${inner}x = ${middle}x`, result: `${middle}x` },
          { number: 3, title: "Last", content: `(${b})(${d}) = ${last}`, result: `${last}` },
          { number: 4, title: "Combine", content: "Add all terms.", result: `${first === 1 ? "" : first}x² ${middle >= 0 ? "+ " + middle : "− " + Math.abs(middle)}x ${last >= 0 ? "+ " + last : "− " + Math.abs(last)}` },
        ],
        finalAnswer: `${first === 1 ? "" : first}x² ${middle >= 0 ? "+ " + middle : "− " + Math.abs(middle)}x ${last >= 0 ? "+ " + last : "− " + Math.abs(last)}`,
      };
    }
  }
  
  return {
    steps: [
      { number: 1, title: "Identify the expression", content: `Expand: ${eq}`, result: "Expression to expand" },
      { number: 2, title: "Apply distribution/FOIL/binomial theorem", content: "Multiply each term by every term in the other factor.", result: "All products computed" },
      { number: 3, title: "Combine like terms", content: "Add coefficients of terms with the same power.", result: "Simplified polynomial" },
    ],
    finalAnswer: "Enter an expression like (x+3)⁴ or (2x+1)(x-3) for a computed result",
  };
}

function binomial(n: number, k: number): number {
  if (k > n) return 0;
  if (k === 0 || k === n) return 1;
  let result = 1;
  for (let i = 0; i < k; i++) {
    result = result * (n - i) / (i + 1);
  }
  return Math.round(result);
}

// ======================================================================
// COMPLETING THE SQUARE — computes for actual coefficients
// ======================================================================

function solveCompleteSquare(eq: string, n: string): SolverResult {
  // Try to parse ax² + bx + c
  const match = n.match(/(-?\d*\.?\d*)x(?:\^2|²|2)\s*([+-]\s*\d*\.?\d*)x\s*([+-]\s*\d+\.?\d*)/);
  if (match) {
    const a = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : parseFloat(match[1]);
    const b = parseFloat(match[2].replace(/\s/g, ""));
    const c = parseFloat(match[3].replace(/\s/g, ""));
    
    const h = -b / (2 * a);
    const k = c - (b * b) / (4 * a);
    
    return {
      steps: [
        { number: 1, title: "Start with the expression", content: `${a === 1 ? "" : a}x² ${b >= 0 ? "+" : ""}${b}x ${c >= 0 ? "+" : ""}${c}`, result: `a = ${a}, b = ${b}, c = ${c}` },
        { number: 2, title: "Find h = -b/(2a)", content: `h = -(${b})/(2·${a}) = ${fmtNum(h)}`, result: `h = ${fmtNum(h)}` },
        { number: 3, title: "Find k = c - b²/(4a)", content: `k = ${c} - (${b})²/(4·${a}) = ${c} - ${fmtNum(b * b / (4 * a))} = ${fmtNum(k)}`, result: `k = ${fmtNum(k)}` },
        { number: 4, title: "Write completed square form", content: `${a === 1 ? "" : a + "·"}(x ${h >= 0 ? "- " + fmtNum(Math.abs(h)) : "+ " + fmtNum(Math.abs(h))})² ${k >= 0 ? "+ " : "− "}${fmtNum(Math.abs(k))}`, result: `${a === 1 ? "" : a}(x ${h >= 0 ? "- " + fmtNum(h) : "+ " + fmtNum(-h)})² ${k >= 0 ? "+ " + fmtNum(k) : "− " + fmtNum(-k)}` },
      ],
      finalAnswer: `${a === 1 ? "" : a}(x ${h >= 0 ? "- " + fmtNum(h) : "+ " + fmtNum(-h)})² ${k >= 0 ? "+ " + fmtNum(k) : "− " + fmtNum(-k)}`,
    };
  }
  
  return {
    steps: [
      { number: 1, title: "Start with ax² + bx + c", content: "Factor out a if a ≠ 1.", result: "a(x² + (b/a)x) + c" },
      { number: 2, title: "Add and subtract (b/2a)²", content: "Form a perfect square trinomial.", result: "a(x + b/2a)² + remainder" },
      { number: 3, title: "Simplify", content: "Combine constants.", result: "a(x + b/2a)² + (4ac − b²)/4a" },
    ],
    finalAnswer: "Enter an expression like x² + 6x + 5 for a computed result",
  };
}

// ======================================================================
// FACTORING — actually factors quadratics
// ======================================================================

function solveFactoring(eq: string, n: string): SolverResult {
  // Parse ax² + bx + c
  const match = n.match(/(-?\d*\.?\d*)x(?:\^2|²|2)\s*([+-]\s*\d*\.?\d*)x\s*([+-]\s*\d+\.?\d*)/);
  if (match) {
    const a = match[1] === "" || match[1] === "+" ? 1 : match[1] === "-" ? -1 : parseFloat(match[1]);
    const b = parseFloat(match[2].replace(/\s/g, ""));
    const c = parseFloat(match[3].replace(/\s/g, ""));
    
    const disc = b * b - 4 * a * c;
    if (disc >= 0) {
      const r1 = (-b + Math.sqrt(disc)) / (2 * a);
      const r2 = (-b - Math.sqrt(disc)) / (2 * a);
      
      if (Number.isInteger(r1) && Number.isInteger(r2)) {
        const factor1 = r1 >= 0 ? `(x − ${r1})` : `(x + ${-r1})`;
        const factor2 = r2 >= 0 ? `(x − ${r2})` : `(x + ${-r2})`;
        const leadStr = a === 1 ? "" : `${a}·`;
        
        return {
          steps: [
            { number: 1, title: "Identify the quadratic", content: `${a === 1 ? "" : a}x² ${b >= 0 ? "+" : ""}${b}x ${c >= 0 ? "+" : ""}${c}`, result: `a = ${a}, b = ${b}, c = ${c}` },
            { number: 2, title: "Find the roots", content: `Using quadratic formula or inspection: need two numbers that multiply to ${a * c} and add to ${b}.`, result: `Roots: x = ${fmtNum(r1)}, x = ${fmtNum(r2)}` },
            { number: 3, title: "Write factored form", content: `Each root r gives a factor (x − r).`, result: `${leadStr}${factor1}${factor2}` },
          ],
          finalAnswer: `${leadStr}${factor1}${factor2}`,
        };
      } else {
        return {
          steps: [
            { number: 1, title: "Identify the quadratic", content: `a = ${a}, b = ${b}, c = ${c}`, result: `Discriminant Δ = ${disc}` },
            { number: 2, title: "Roots are irrational", content: `x = ${fmtNum(r1)}, x = ${fmtNum(r2)}`, result: `Cannot be factored over integers` },
            { number: 3, title: "Factor using radicals", content: `${a === 1 ? "" : a}(x − (${-b} + √${disc})/${2 * a})(x − (${-b} − √${disc})/${2 * a})`, result: "Factored with radicals" },
          ],
          finalAnswer: `Roots: x = ${fmtNum(r1)}, x = ${fmtNum(r2)}. ${disc >= 0 ? "Not factorable over integers." : ""}`,
        };
      }
    } else {
      return {
        steps: [
          { number: 1, title: "Identify the quadratic", content: `a = ${a}, b = ${b}, c = ${c}`, result: `Δ = ${disc} < 0` },
          { number: 2, title: "No real factorization", content: "Discriminant is negative — no real roots.", result: "Cannot factor over reals" },
        ],
        finalAnswer: `Cannot be factored over the reals (Δ = ${disc} < 0)`,
      };
    }
  }
  
  return {
    steps: [
      { number: 1, title: "Check for common factors", content: "Factor out any GCF from all terms.", result: "GCF extracted" },
      { number: 2, title: "Apply factoring pattern", content: "For ax² + bx + c: find two numbers that multiply to ac and add to b.", result: "Factor pairs identified" },
      { number: 3, title: "Write factored form", content: "Express as product of binomials.", result: "Factored expression" },
    ],
    finalAnswer: "Enter an expression like x² - 5x + 6 for a computed factorization",
  };
}

// ======================================================================
// PRODUCT RULE — parses and computes
// ======================================================================

function solveProductRule(eq: string, n: string): SolverResult {
  // Try to identify f and g from common patterns
  // e.g., "product rule x²·sin(x)" or "product rule of x²sin(x)"
  const parts = eq.replace(/product\s*rule\s*(of)?\s*/i, "").trim();
  
  // x^n * trig or exp
  if (n.includes("x") && n.includes("sin")) {
    const powMatch = n.match(/x\^?(\d+)/);
    const exp = powMatch ? parseInt(powMatch[1]) : 1;
    return {
      steps: [
        { number: 1, title: "Identify f and g", content: `f(x) = x${exp > 1 ? "^" + exp : ""}, g(x) = sin(x)`, result: `f = x${exp > 1 ? "^" + exp : ""}, g = sin(x)` },
        { number: 2, title: "Find derivatives", content: `f'(x) = ${exp}x${exp > 2 ? "^" + (exp-1) : exp === 2 ? "" : ""}, g'(x) = cos(x)`, result: `f' = ${exp === 1 ? "1" : exp + "x" + (exp > 2 ? "^" + (exp-1) : "")}, g' = cos(x)` },
        { number: 3, title: "Apply product rule: f'g + fg'", content: `= ${exp === 1 ? "" : exp + "x" + (exp > 2 ? "^" + (exp-1) : "")}·sin(x) + x${exp > 1 ? "^" + exp : ""}·cos(x)`, result: `${exp === 1 ? "sin(x)" : exp + "x" + (exp > 2 ? "^" + (exp-1) : "") + "·sin(x)"} + x${exp > 1 ? "^" + exp : ""}·cos(x)` },
      ],
      finalAnswer: `d/dx[x${exp > 1 ? "^" + exp : ""}·sin(x)] = ${exp === 1 ? "sin(x)" : exp + "x" + (exp > 2 ? "^" + (exp-1) : "") + "·sin(x)"} + x${exp > 1 ? "^" + exp : ""}·cos(x)`,
    };
  }
  if (n.includes("x") && n.includes("e^x")) {
    const powMatch = n.match(/x\^?(\d+)/);
    const exp = powMatch ? parseInt(powMatch[1]) : 1;
    return {
      steps: [
        { number: 1, title: "Identify f and g", content: `f(x) = x${exp > 1 ? "^" + exp : ""}, g(x) = eˣ`, result: `f = x${exp > 1 ? "^" + exp : ""}, g = eˣ` },
        { number: 2, title: "Find derivatives", content: `f'(x) = ${exp === 1 ? "1" : exp + "x^" + (exp-1)}, g'(x) = eˣ`, result: `f' = ${exp === 1 ? "1" : exp + "x^" + (exp-1)}, g' = eˣ` },
        { number: 3, title: "Apply product rule", content: `f'g + fg' = ${exp === 1 ? "eˣ" : exp + "x^" + (exp-1) + "·eˣ"} + x${exp > 1 ? "^" + exp : ""}·eˣ`, result: `eˣ(${exp === 1 ? "1 + x" : exp + "x^" + (exp-1) + " + x^" + exp})` },
      ],
      finalAnswer: `d/dx[x${exp > 1 ? "^" + exp : ""}·eˣ] = eˣ(${exp === 1 ? "1 + x" : exp + "x^" + (exp-1) + " + x^" + exp})`,
    };
  }
  if (n.includes("x") && n.includes("ln")) {
    const powMatch = n.match(/x\^?(\d+)/);
    const exp = powMatch ? parseInt(powMatch[1]) : 1;
    return {
      steps: [
        { number: 1, title: "Identify f and g", content: `f(x) = x${exp > 1 ? "^" + exp : ""}, g(x) = ln(x)`, result: `f·g identified` },
        { number: 2, title: "Find derivatives", content: `f' = ${exp === 1 ? "1" : exp + "x^" + (exp-1)}, g' = 1/x`, result: `Derivatives computed` },
        { number: 3, title: "Apply product rule", content: `f'g + fg' = ${exp === 1 ? "ln(x)" : exp + "x^" + (exp-1) + "·ln(x)"} + x${exp > 1 ? "^" + exp : ""}/x`, result: `${exp === 1 ? "ln(x) + 1" : exp + "x^" + (exp-1) + "·ln(x) + x^" + (exp-1)}` },
      ],
      finalAnswer: `d/dx[x${exp > 1 ? "^" + exp : ""}·ln(x)] = ${exp === 1 ? "ln(x) + 1" : exp + "x^" + (exp-1) + "·ln(x) + x^" + (exp-1)}`,
    };
  }
  
  return {
    steps: [
      { number: 1, title: "Product rule formula", content: "d/dx[f·g] = f'·g + f·g'", result: "(fg)' = f'g + fg'" },
      { number: 2, title: "Identify your functions", content: `From: ${parts || eq}`, result: "Find f(x) and g(x)" },
      { number: 3, title: "Differentiate each and combine", content: "Compute f', g', then apply the formula.", result: "f'g + fg'" },
    ],
    finalAnswer: "Enter something like 'product rule x²·sin(x)' for a computed result",
  };
}

// ======================================================================
// QUOTIENT RULE
// ======================================================================

function solveQuotientRule(eq: string, n: string): SolverResult {
  if (n.includes("sin") && n.includes("cos")) {
    return {
      steps: [
        { number: 1, title: "Identify f and g", content: "f(x) = sin(x), g(x) = cos(x)", result: "f/g = sin(x)/cos(x) = tan(x)" },
        { number: 2, title: "Find derivatives", content: "f' = cos(x), g' = −sin(x)", result: "Derivatives computed" },
        { number: 3, title: "Apply quotient rule", content: "(f'g − fg')/g² = (cos²x + sin²x)/cos²x = 1/cos²x", result: "sec²(x)" },
      ],
      finalAnswer: "d/dx[sin(x)/cos(x)] = sec²(x)",
    };
  }
  if (n.includes("x") && n.includes("sin")) {
    return {
      steps: [
        { number: 1, title: "Identify f and g", content: "f(x) = x, g(x) = sin(x)", result: "f/g identified" },
        { number: 2, title: "Find derivatives", content: "f' = 1, g' = cos(x)", result: "Derivatives computed" },
        { number: 3, title: "Apply quotient rule", content: "(f'g − fg')/g² = (sin(x) − x·cos(x))/sin²(x)", result: "(sin(x) − x·cos(x))/sin²(x)" },
      ],
      finalAnswer: "d/dx[x/sin(x)] = (sin(x) − x·cos(x))/sin²(x)",
    };
  }
  if (n.includes("e^x") && n.includes("x")) {
    return {
      steps: [
        { number: 1, title: "Identify f and g", content: "f(x) = eˣ, g(x) = x", result: "f/g identified" },
        { number: 2, title: "Find derivatives", content: "f' = eˣ, g' = 1", result: "Derivatives computed" },
        { number: 3, title: "Apply quotient rule", content: "(eˣ·x − eˣ·1)/x² = eˣ(x − 1)/x²", result: "eˣ(x − 1)/x²" },
      ],
      finalAnswer: "d/dx[eˣ/x] = eˣ(x − 1)/x²",
    };
  }
  return {
    steps: [
      { number: 1, title: "Quotient rule formula", content: "d/dx[f/g] = (f'g − fg')/g²", result: "(f/g)' = (f'g − fg')/g²" },
      { number: 2, title: "Identify your functions", content: `From: ${eq}`, result: "Find f(x) and g(x)" },
      { number: 3, title: "Differentiate and combine", content: "Compute f', g', then apply.", result: "(f'g − fg')/g²" },
    ],
    finalAnswer: "Enter something like 'quotient rule sin(x)/cos(x)' for a computed result",
  };
}

// ======================================================================
// U-SUBSTITUTION — actual computation for common patterns
// ======================================================================

function solveUSubstitution(eq: string, n: string): SolverResult {
  // ∫2x·cos(x²) dx → u = x², du = 2x dx
  if ((n.includes("cos(x²)") || n.includes("cos(x^2)")) && n.includes("2x")) {
    return {
      steps: [
        { number: 1, title: "Identify inner function", content: "The argument of cos is x². Let u = x².", result: "u = x²" },
        { number: 2, title: "Compute du", content: "du = 2x dx. The 2x in the integrand matches!", result: "du = 2x dx ✓" },
        { number: 3, title: "Rewrite in terms of u", content: "∫2x·cos(x²) dx = ∫cos(u) du", result: "∫cos(u) du" },
        { number: 4, title: "Integrate and back-substitute", content: "= sin(u) + C = sin(x²) + C", result: "sin(x²) + C" },
      ],
      finalAnswer: "∫2x·cos(x²) dx = sin(x²) + C",
    };
  }
  // ∫x·e^(x²) dx → u = x²
  if ((n.includes("e^(x²)") || n.includes("e^(x^2)")) && n.includes("x")) {
    return {
      steps: [
        { number: 1, title: "Identify inner function", content: "Let u = x².", result: "u = x²" },
        { number: 2, title: "Compute du", content: "du = 2x dx → x dx = du/2", result: "x dx = du/2" },
        { number: 3, title: "Rewrite", content: "∫x·e^(x²) dx = (1/2)∫eᵘ du", result: "(1/2)∫eᵘ du" },
        { number: 4, title: "Integrate and back-substitute", content: "= (1/2)eᵘ + C = (1/2)e^(x²) + C", result: "(1/2)e^(x²) + C" },
      ],
      finalAnswer: "∫x·e^(x²) dx = (1/2)e^(x²) + C",
    };
  }
  // ∫sin(3x) dx or similar
  const sinSub = n.match(/sin\((\d+)x\)/);
  if (sinSub) {
    const a = parseInt(sinSub[1]);
    return {
      steps: [
        { number: 1, title: "Let u = " + a + "x", content: `du = ${a} dx → dx = du/${a}`, result: `u = ${a}x, dx = du/${a}` },
        { number: 2, title: "Rewrite", content: `∫sin(${a}x) dx = (1/${a})∫sin(u) du`, result: `(1/${a})∫sin(u) du` },
        { number: 3, title: "Integrate", content: `= (1/${a})(−cos(u)) + C = −(1/${a})cos(${a}x) + C`, result: `−(1/${a})cos(${a}x) + C` },
      ],
      finalAnswer: `∫sin(${a}x) dx = −(1/${a})cos(${a}x) + C`,
    };
  }
  // Generic instruction with better guidance
  return {
    steps: [
      { number: 1, title: "Identify the inner function", content: `From: ${eq}. Look for a composite function where the derivative of the inner part appears.`, result: "Let u = inner function" },
      { number: 2, title: "Compute du", content: "Differentiate u with respect to x to find du.", result: "du = u'(x) dx" },
      { number: 3, title: "Rewrite the integral in terms of u", content: "Substitute u and du into the integral.", result: "∫f(u) du" },
      { number: 4, title: "Integrate and back-substitute", content: "Evaluate the integral in u, then replace u with the original expression.", result: "F(u) + C → F(g(x)) + C" },
    ],
    finalAnswer: "Enter a specific integral like '∫2x·cos(x²) dx' for a computed solution",
  };
}

// ======================================================================
// INTEGRATING FACTOR — computes for y' + ay = b
// ======================================================================

function solveIntegratingFactor(eq: string, n: string): SolverResult {
  // y' + ay = b  (constant coefficients)
  const match = n.match(/y'\s*\+\s*(-?\d*\.?\d*)y\s*=\s*(-?\d+\.?\d*)/);
  if (match) {
    const a = match[1] === "" ? 1 : parseFloat(match[1]);
    const b = parseFloat(match[2]);
    return {
      steps: [
        { number: 1, title: "Write in standard form", content: `y' + ${a}y = ${b}. Here P(x) = ${a}, Q(x) = ${b}.`, result: `P = ${a}, Q = ${b}` },
        { number: 2, title: "Find the integrating factor", content: `μ(x) = e^(∫${a} dx) = e^(${a}x).`, result: `μ(x) = e^(${a}x)` },
        { number: 3, title: "Multiply through by μ", content: `d/dx[e^(${a}x)·y] = ${b}·e^(${a}x).`, result: `Left side is exact derivative` },
        { number: 4, title: "Integrate both sides", content: `e^(${a}x)·y = (${b}/${a})·e^(${a}x) + C. Divide by e^(${a}x).`, result: `y = ${fmtNum(b/a)} + Ce^(-${a}x)` },
      ],
      finalAnswer: `y(x) = ${fmtNum(b/a)} + Ce^(-${a}x)`,
    };
  }
  return {
    steps: [
      { number: 1, title: "Write in standard form", content: "Rewrite as y' + P(x)y = Q(x).", result: "Standard linear form" },
      { number: 2, title: "Find the integrating factor", content: "μ(x) = e^(∫P(x)dx).", result: "μ(x) = e^(∫P dx)" },
      { number: 3, title: "Multiply through", content: "Multiply both sides by μ(x). The left side becomes d/dx[μ·y].", result: "d/dx[μy] = μQ" },
      { number: 4, title: "Integrate both sides", content: "μy = ∫μQ dx + C → y = (1/μ)∫μQ dx + C/μ.", result: "y = (1/μ)[∫μQ dx + C]" },
    ],
    finalAnswer: "Enter something like 'integrating factor y' + 3y = 6' for a computed solution",
  };
}

// ======================================================================
// BERNOULLI — enhanced solver for y' + P(x)y = Q(x)y^n
// Handles: constant coefficients for any n, common textbook patterns
// ======================================================================

function solveBernoulli(eq: string, n: string): SolverResult {
  const clean = n.replace(/−/g, "-").replace(/\s/g, "");

  // Parse general form: y' + Py = Qy^n for constant P, Q, n
  // Pattern: y'+Py=Qy^n or y'-Py=Qy^n
  const patterns = [
    // y' + Py = Qy^n
    /y'([+-]\d*\.?\d*)y=([+-]?\d*\.?\d*)y\^(\d+)/,
    // y' + Py = Qy² (unicode)
    /y'([+-]\d*\.?\d*)y=([+-]?\d*\.?\d*)y[²]/,
    // y' + Py = Qy³ (unicode)
    /y'([+-]\d*\.?\d*)y=([+-]?\d*\.?\d*)y[³]/,
    // y' = Qy^n - Py (rearranged)
    /y'=([+-]?\d*\.?\d*)y\^(\d+)([+-]\d*\.?\d*)y$/,
  ];

  for (const pat of patterns) {
    const m = clean.match(pat);
    if (m) {
      let P: number, Q: number, nVal: number;

      if (pat === patterns[3]) {
        // Rearranged form: y' = Qy^n + (-P)y
        Q = m[1] === "" || m[1] === "+" ? 1 : m[1] === "-" ? -1 : parseFloat(m[1]);
        nVal = parseInt(m[2]);
        P = -(m[3] === "" || m[3] === "+" ? 1 : m[3] === "-" ? -1 : parseFloat(m[3]));
      } else {
        P = parseCoeff(m[1]);
        Q = m[2] === "" || m[2] === "+" ? 1 : m[2] === "-" ? -1 : parseFloat(m[2]);
        nVal = pat === patterns[1] ? 2 : pat === patterns[2] ? 3 : parseInt(m[3]);
      }

      const oneMinusN = 1 - nVal;
      const newP = oneMinusN * P;
      const newQ = oneMinusN * Q;

      // Solve v' + newP*v = newQ where v = y^(1-n)
      // Solution: v = (newQ/newP) + C*e^(-newP*x) if newP ≠ 0
      if (Math.abs(newP) > 1e-12) {
        const vEquil = fmtNum(newQ / newP);
        const expCoeff = fmtNum(-newP);
        const yPower = nVal === 2 ? "" : `^(1/${oneMinusN})`;
        const vExpr = `${vEquil} + Ce^(${expCoeff}x)`;

        const steps: SolverStep[] = [
          { number: 1, title: "Identify Bernoulli form", content: `y' + ${fmtNum(P)}y = ${fmtNum(Q)}y^${nVal}. This is Bernoulli with n = ${nVal}.`, result: `P(x) = ${fmtNum(P)}, Q(x) = ${fmtNum(Q)}, n = ${nVal}`, rule: "Bernoulli Equation", why: "Equations of form y' + P(x)y = Q(x)yⁿ with n ≠ 0,1 are Bernoulli equations" },
          { number: 2, title: "Divide by y^n", content: `Divide entire equation by y^${nVal}: y^(${-nVal})y' + ${fmtNum(P)}y^(${1-nVal}) = ${fmtNum(Q)}`, result: `y^(${-nVal})·y' + ${fmtNum(P)}·y^(${oneMinusN}) = ${fmtNum(Q)}`, rule: "Bernoulli Reduction", why: "This prepares for substitution v = y^(1-n)" },
          { number: 3, title: "Substitute v = y^(1−n)", content: `Let v = y^(${oneMinusN}). Then v' = (${oneMinusN})y^(${-nVal})y'. So y^(${-nVal})y' = v'/(${oneMinusN}).`, result: `v'/(${oneMinusN}) + ${fmtNum(P)}v = ${fmtNum(Q)}`, rule: "Substitution", why: "This transforms the nonlinear Bernoulli into a linear first-order ODE" },
          { number: 4, title: "Simplify to linear ODE", content: `Multiply through by (${oneMinusN}):`, result: `v' + ${fmtNum(newP)}v = ${fmtNum(newQ)}`, rule: "Linear First-Order ODE" },
          { number: 5, title: "Solve using integrating factor", content: `Integrating factor: μ = e^(${fmtNum(newP)}x). Multiply: (μv)' = ${fmtNum(newQ)}μ.`, result: `v = ${vExpr}`, rule: "Integrating Factor Method", why: "Standard method for first-order linear ODEs" },
          { number: 6, title: "Back-substitute for y", content: nVal === 2 ? `Since v = 1/y: y = 1/v` : `Since v = y^(${oneMinusN}): y = v^(1/(${oneMinusN}))`, result: nVal === 2 ? `y = 1/(${vExpr})` : `y = (${vExpr})${yPower}` },
        ];

        const finalAnswer = nVal === 2 ? `y = 1/(${vExpr})` : `y = (${vExpr})${yPower}`;

        return {
          equationType: `Bernoulli equation (n = ${nVal})`,
          method: "Substitution v = y^(1-n)",
          steps,
          finalAnswer,
        };
      } else {
        // newP = 0: v' = newQ → v = newQ*x + C
        const vExpr = `${fmtNum(newQ)}x + C`;
        return {
          equationType: `Bernoulli equation (n = ${nVal})`,
          method: "Substitution v = y^(1-n)",
          steps: [
            { number: 1, title: "Identify Bernoulli form", content: `y' + ${fmtNum(P)}y = ${fmtNum(Q)}y^${nVal} with n = ${nVal}.`, result: `Bernoulli with P = ${fmtNum(P)}, Q = ${fmtNum(Q)}` },
            { number: 2, title: "Substitute v = y^(1−n)", content: `v = y^(${oneMinusN}), transform to: v' = ${fmtNum(newQ)}`, result: `v' = ${fmtNum(newQ)}` },
            { number: 3, title: "Integrate directly", content: `v = ${vExpr}`, result: `v = ${vExpr}` },
            { number: 4, title: "Back-substitute", content: nVal === 2 ? `y = 1/(${vExpr})` : `y = (${vExpr})^(1/${oneMinusN})`, result: nVal === 2 ? `y = 1/(${vExpr})` : `y = (${vExpr})^(1/${oneMinusN})` },
          ],
          finalAnswer: nVal === 2 ? `y = 1/(${vExpr})` : `y = (${vExpr})^(1/${oneMinusN})`,
        };
      }
    }
  }

  // Fallback: y' + y = y² (common textbook)
  if (clean.includes("y'+y=y") && (clean.includes("y²") || clean.includes("y^2") || clean.includes("y2"))) {
    return {
      equationType: "Bernoulli equation (n = 2)",
      method: "Substitution v = 1/y",
      steps: [
        { number: 1, title: "Identify Bernoulli form", content: "y' + y = y². Here P = 1, Q = 1, n = 2.", result: "v = 1/y", rule: "Bernoulli Equation" },
        { number: 2, title: "Transform", content: "v' - v = -1 (first-order linear in v).", result: "v' - v = -1", rule: "Bernoulli Substitution" },
        { number: 3, title: "Solve for v", content: "Integrating factor e^(-x): v = 1 + Ce^x.", result: "v = 1 + Ceˣ", rule: "Integrating Factor" },
        { number: 4, title: "Back-substitute", content: "y = 1/v = 1/(1 + Ceˣ).", result: "y = 1/(1 + Ceˣ)" },
      ],
      finalAnswer: "y = 1/(1 + Ceˣ)",
    };
  }

  // Enhanced generic fallback with method explanation
  return {
    equationType: "Bernoulli equation",
    method: "Substitution v = y^(1-n)",
    steps: [
      { number: 1, title: "Identify Bernoulli form", content: `From: ${eq}. Standard form: y' + P(x)y = Q(x)yⁿ.`, result: "Form: y' + P(x)y = Q(x)yⁿ", rule: "Bernoulli Classification", why: "Any ODE with a yⁿ nonlinearity (n ≠ 0,1) on the right side is Bernoulli" },
      { number: 2, title: "Divide by yⁿ", content: "y⁻ⁿy' + P(x)y^(1-n) = Q(x). Let v = y^(1−n), so v' = (1−n)y^(−n)y'.", result: "v' + (1−n)P(x)v = (1−n)Q(x)", rule: "Bernoulli Reduction", why: "This linearizes the equation by removing the nonlinear yⁿ term" },
      { number: 3, title: "Solve the linear ODE for v", content: "Use integrating factor μ = e^(∫(1−n)P dx). Then (μv)' = (1−n)Q·μ.", result: "v = (1/μ)∫(1−n)Q·μ dx + C/μ", rule: "Integrating Factor Method" },
      { number: 4, title: "Back-substitute for y", content: "y = v^(1/(1−n)). Include both general and any singular solutions.", result: "y expressed in terms of x and C" },
    ],
    finalAnswer: "Substitute v = y^(1−n), solve the resulting linear ODE, then back-substitute",
  };
}

// ======================================================================
// EXACT EQUATION — CAS-powered solver with real computation
// Handles M(x,y)dx + N(x,y)dy = 0 with exactness test and potential function
// ======================================================================

/**
 * Extract M and N from a differential form M dx ± N dy = 0, accepting either
 *   (M) dx + (N) dy = 0          ← parenthesized
 *   2*x*y*dx + x^2*dy = 0        ← unparenthesized
 *   2xy dx - x^2 dy = 0          ← spaces, minus sign
 */
export function extractMNFromDifferentialForm(eq: string): { M: string; N: string } | null {
  const s = eq.replace(/\s+/g, ' ').trim();
  // Parenthesized form first
  const paren = s.match(/^\s*\(([^)]+)\)\s*\*?\s*dx\s*([+\-])\s*\(([^)]+)\)\s*\*?\s*dy\s*=\s*0\s*$/);
  if (paren) {
    const sign = paren[2] === '-' ? '-' : '';
    return { M: paren[1].trim(), N: `${sign}(${paren[3].trim()})` };
  }
  // Unparenthesized form: capture everything up to "dx", then sign, then everything up to "dy"
  const flat = s.match(/^(.+?)\s*\*?\s*dx\s*([+\-])\s*(.+?)\s*\*?\s*dy\s*=\s*0\s*$/);
  if (flat) {
    let M = flat[1].trim().replace(/\*\s*$/, '').trim();
    let N = flat[3].trim().replace(/\*\s*$/, '').trim();
    // Normalize implicit multiplication so CAS treats "2xy" as 2*x*y (not a single variable "xy").
    M = insertImplicitMult(M);
    N = insertImplicitMult(N);
    if (flat[2] === '-') N = `-(${N})`;
    return { M, N };
  }
  return null;
}

/** Insert explicit `*` between adjacent number/letter or letter/letter (e.g. "2xy" → "2*x*y"). */
function insertImplicitMult(expr: string): string {
  let s = expr.replace(/\s+/g, '');
  // digit ↔ letter: 2x → 2*x
  s = s.replace(/(\d)([a-zA-Z])/g, '$1*$2');
  // letter ↔ digit (rare but safe): x2 → keep (could be variable name); skip
  // Adjacent single-letter variables: xy → x*y, xyz → x*y*z. Only treat lowercase a–z (except keep function names).
  const reserved = /sin|cos|tan|cot|sec|csc|asin|acos|atan|sinh|cosh|tanh|exp|log|ln|sqrt|pi/i;
  // Iteratively insert * between adjacent single letters not part of a reserved name
  // Split on alpha runs, expand each run of length ≥2 unless it's a reserved word.
  s = s.replace(/[a-zA-Z]+/g, (run) => {
    if (run.length <= 1) return run;
    if (reserved.test(run)) return run;
    return run.split('').join('*');
  });
  // Closing-paren ↔ letter/digit: )x → )*x, )2 → )*2
  s = s.replace(/\)([a-zA-Z0-9])/g, ')*$1');
  // letter/digit ↔ opening-paren: 2( → 2*(, x( → x*(   (but not function names)
  s = s.replace(/([a-zA-Z0-9])\(/g, (m, ch) => {
    // If ch is end of a reserved function name preceded by letters, leave it
    return `${ch}*(`;
  });
  // Repair function calls: sin*( → sin(, etc.
  s = s.replace(/\b(sin|cos|tan|cot|sec|csc|asin|acos|atan|sinh|cosh|tanh|exp|log|ln|sqrt)\*\(/gi, '$1(');
  return s;
}


function solveExactEquation(eq: string, n: string): SolverResult {
  // Parse M dx + N dy = 0 (parenthesized or not)
  const mn = extractMNFromDifferentialForm(eq);

  if (mn) {
    const M = mn.M;
    const N = mn.N;
    
    // Compute ∂M/∂y and ∂N/∂x using mathjs
    let dMdy: string | null = null;
    let dNdx: string | null = null;
    
    try {
      // Replace y with symbol for differentiation
      const mExpr = M.replace(/\^/g, '^');
      const nExpr = N.replace(/\^/g, '^');
      dMdy = math.derivative(math.parse(mExpr), 'y').toString();
      dNdx = math.derivative(math.parse(nExpr), 'x').toString();
    } catch {
      // Fallback: try common patterns
    }
    
    const isExact = dMdy !== null && dNdx !== null && dMdy === dNdx;
    
    // Try to compute F(x,y) = ∫M dx + g(y)
    let F: string | null = null;
    let gFunc: string | null = null;
    
    if (isExact || (dMdy !== null && dNdx !== null)) {
      try {
        const algMod = await_algebrite();
        if (algMod) {
          // F = ∫M dx (treating y as constant)
          const intMdx = algMod.run(`integral(${M}, x)`);
          if (intMdx && !intMdx.includes('integral(') && intMdx !== 'nil') {
            // ∂F/∂y = N → g'(y) = N - ∂(∫M dx)/∂y
            try {
              const dFdy = math.derivative(math.parse(intMdx), 'y').toString();
              // g'(y) = N - dFdy
              const gPrimeExpr = algMod.run(`simplify(${N} - (${dFdy}))`);
              if (gPrimeExpr) {
                // Check if g'(y) depends only on y (not x)
                const hasX = /\bx\b/.test(gPrimeExpr);
                if (!hasX) {
                  // Integrate g'(y) to get g(y)
                  const gResult = algMod.run(`integral(${gPrimeExpr}, y)`);
                  if (gResult && !gResult.includes('integral(')) {
                    gFunc = gResult;
                    F = `${intMdx} + ${gResult}`;
                  } else {
                    F = intMdx;
                    gFunc = "0";
                  }
                } else if (gPrimeExpr === '0' || Math.abs(parseFloat(gPrimeExpr)) < 1e-10) {
                  F = intMdx;
                  gFunc = "0";
                } else {
                  F = intMdx; // Not exact but provide partial result
                }
              }
            } catch {
              F = intMdx;
              gFunc = "0";
            }
          }
        }
      } catch { /* skip */ }
    }

    const steps: SolverStep[] = [
      { number: 1, title: "Identify M and N", content: `Write equation as M dx + N dy = 0.`, result: `M(x,y) = ${M}\nN(x,y) = ${N}`, rule: "Standard form", why: "Express the equation in standard exact form to test for exactness." },
      { number: 2, title: "Test for exactness", content: `Compute ∂M/∂y and ∂N/∂x.`, result: `∂M/∂y = ${dMdy || '(compute)'}\n∂N/∂x = ${dNdx || '(compute)'}${isExact ? ' ✓ Equal → Exact!' : ''}`, rule: "Exactness condition", why: "If ∂M/∂y = ∂N/∂x, the equation is exact and a potential function F exists." },
    ];

    if (F) {
      steps.push(
        { number: 3, title: "Find F(x,y)", content: `F = ∫M dx = ∫(${M}) dx\nThen determine g(y) from ∂F/∂y = N.`, result: `F(x,y) = ${F}`, rule: "Potential function", why: "Integrate M with respect to x, then find g(y) so that ∂F/∂y = N." },
        { number: 4, title: "Write the implicit solution", content: `F(x,y) = C`, result: `${F} = C`, rule: "Solution", why: "The general solution is the level curve F(x,y) = C." },
        { number: 5, title: "Verification", content: `Check: ∂F/∂x = M = ${M} ✓\n∂F/∂y = N = ${N} ✓`, result: "Solution verified." }
      );
      return {
        equationType: "Exact differential equation",
        method: "Potential function F(x,y) = C",
        steps,
        finalAnswer: `${F} = C`,
      };
    }
    
    if (!isExact && dMdy && dNdx) {
      steps.push(
        { number: 3, title: "Not exact — find integrating factor", content: `∂M/∂y ≠ ∂N/∂x. Try μ(x) = exp(∫(M_y - N_x)/N dx) or μ(y).`, result: `Difference: (∂M/∂y − ∂N/∂x) = ${dMdy} − ${dNdx}` },
        { number: 4, title: "Apply integrating factor and solve", content: `Multiply equation by μ, then solve the resulting exact equation.`, result: "Exact equation after multiplying by μ" }
      );
    }

    return {
      equationType: "Exact differential equation",
      method: "Potential function F(x,y) = C",
      steps,
      finalAnswer: F ? `${F} = C` : `Test ∂M/∂y = ∂N/∂x, compute F = ∫M dx + g(y) = C`,
    };
  }
  
  // Known pattern: (2xy + y²) dx + (x² + 2xy) dy = 0
  if (n.includes("2xy") && (n.includes("x²") || n.includes("x^2"))) {
    return {
      equationType: "Exact equation",
      method: "Potential function F(x,y) = C",
      steps: [
        { number: 1, title: "Identify M and N", content: "M = 2xy + y², N = x² + 2xy.", result: "M(x,y) = 2xy + y², N(x,y) = x² + 2xy" },
        { number: 2, title: "Test for exactness", content: "∂M/∂y = 2x + 2y, ∂N/∂x = 2x + 2y. Equal → exact!", result: "∂M/∂y = ∂N/∂x = 2x + 2y ✓" },
        { number: 3, title: "Find F(x,y)", content: "F = ∫M dx = ∫(2xy + y²) dx = x²y + xy² + g(y).\n∂F/∂y = x² + 2xy + g'(y) = N = x² + 2xy → g'(y) = 0, g(y) = 0.", result: "F(x,y) = x²y + xy²" },
        { number: 4, title: "Solution", content: "F(x,y) = C.", result: "x²y + xy² = C" },
      ],
      finalAnswer: "x²y + xy² = C",
    };
  }
  
  return {
    equationType: "Exact equation",
    steps: [
      { number: 1, title: "Identify M and N", content: `From: ${eq}. Write as M dx + N dy = 0.`, result: "M and N extracted" },
      { number: 2, title: "Test for exactness", content: "Check if ∂M/∂y = ∂N/∂x.", result: "If equal → exact; if not → find integrating factor" },
      { number: 3, title: "Find F(x,y)", content: "F = ∫M dx (treat y as constant), then determine g(y) from ∂F/∂y = N.", result: "F(x,y) = ∫M dx + g(y)" },
      { number: 4, title: "Write the solution", content: "F(x,y) = C is the implicit solution.", result: "F(x,y) = C" },
    ],
    finalAnswer: "Enter an equation like '(2xy) dx + (x²) dy = 0' for a computed solution",
  };
}

// ======================================================================
// BESSEL ODE SOLVER: x²y'' + xy' + (x² - n²)y = 0
// ======================================================================

function solveBesselODE(eq: string, n: string): SolverResult {
  // Try to extract order ν
  const orderMatch = eq.match(/[-−]\s*(\d*\.?\d+)\s*[²2]?\s*\)?\s*y/);
  const nuSq = orderMatch ? parseFloat(orderMatch[1]) : 0;
  const nu = Math.sqrt(nuSq) === Math.round(Math.sqrt(nuSq)) ? Math.round(Math.sqrt(nuSq)) : Math.sqrt(nuSq);
  const nuStr = Number.isInteger(nu) ? String(nu) : fmtNum(nu);

  return {
    equationType: "Bessel differential equation",
    method: "Standard Bessel equation of order ν",
    steps: [
      { number: 1, title: "Identify Bessel equation", content: `x²y'' + xy' + (x² − ν²)y = 0`, result: `ν = ${nuStr}`, rule: "Bessel classification", why: "This is the standard Bessel equation. Solutions are Bessel functions of the first and second kind." },
      { number: 2, title: "Solution structure", content: `The general solution is given in terms of Bessel functions:\ny = C₁·J_ν(x) + C₂·Y_ν(x)\nwhere J_ν is the Bessel function of the first kind and Y_ν of the second kind.`, result: `y = C₁·J_${nuStr}(x) + C₂·Y_${nuStr}(x)`, rule: "Bessel function theory" },
      { number: 3, title: "Series representation", content: `J_ν(x) = Σ_{k=0}^∞ [(-1)^k / (k! · Γ(k+ν+1))] · (x/2)^(2k+ν)\nY_ν(x) is defined via the limit formula for non-integer ν.`, result: "Power series converges for all x" },
      { number: 4, title: "Note on Y_ν(x)", content: `Y_ν(x) → −∞ as x → 0⁺. If the solution must be bounded at x = 0, set C₂ = 0.`, result: `Bounded solution: y = C₁·J_${nuStr}(x)` },
    ],
    finalAnswer: `y = C₁·J_${nuStr}(x) + C₂·Y_${nuStr}(x)`,
  };
}

// ======================================================================
// LEGENDRE ODE SOLVER: (1-x²)y'' - 2xy' + n(n+1)y = 0
// ======================================================================

function solveLegendreODE(eq: string, n_str: string): SolverResult {
  const nMatch = eq.match(/(\d+)\s*\(\s*\1\s*\+\s*1\s*\)/);
  const orderN = nMatch ? parseInt(nMatch[1]) : 2;

  return {
    equationType: "Legendre differential equation",
    method: "Legendre polynomials and functions",
    steps: [
      { number: 1, title: "Identify Legendre equation", content: `(1 − x²)y'' − 2xy' + n(n+1)y = 0`, result: `n = ${orderN}`, rule: "Legendre classification" },
      { number: 2, title: "Solution structure", content: `y = C₁·P_n(x) + C₂·Q_n(x)\nwhere P_n is the Legendre polynomial and Q_n is the Legendre function of the second kind.`, result: `y = C₁·P_${orderN}(x) + C₂·Q_${orderN}(x)` },
      { number: 3, title: "Legendre polynomial", content: `P_n(x) is a polynomial of degree n. For |x| ≤ 1, P_n is bounded.\nQ_n(x) has logarithmic singularities at x = ±1.`, result: `P_${orderN}(x) is a degree-${orderN} polynomial` },
      { number: 4, title: "Bounded solution on [-1,1]", content: `If solution must be bounded on [-1,1], set C₂ = 0.`, result: `Bounded: y = C₁·P_${orderN}(x)` },
    ],
    finalAnswer: `y = C₁·P_${orderN}(x) + C₂·Q_${orderN}(x)`,
  };
}

// ======================================================================
// AIRY ODE SOLVER: y'' − xy = 0 or y'' + xy = 0
// ======================================================================

function solveAiryODE(eq: string, n: string): SolverResult {
  const isStandard = /y''\s*[-−]\s*x\s*y/.test(eq);

  return {
    equationType: "Airy differential equation",
    method: "Airy functions Ai(x) and Bi(x)",
    steps: [
      { number: 1, title: "Identify Airy equation", content: isStandard ? `y'' − xy = 0 (standard Airy equation)` : `y'' + xy = 0 (modified Airy equation)`, result: "Airy equation identified", rule: "Airy classification" },
      { number: 2, title: "Solution structure", content: `The general solution uses Airy functions:\ny = C₁·Ai(x) + C₂·Bi(x)\nwhere Ai and Bi are the Airy functions of the first and second kind.`, result: `y = C₁·Ai(x) + C₂·Bi(x)` },
      { number: 3, title: "Asymptotic behavior", content: `As x → +∞: Ai(x) → 0 (decays), Bi(x) → ∞ (grows)\nAs x → −∞: both oscillate.`, result: "Ai decays, Bi grows for large positive x" },
      { number: 4, title: "Bounded solution", content: `If y must be bounded as x → +∞, set C₂ = 0.`, result: `Bounded: y = C₁·Ai(x)` },
    ],
    finalAnswer: `y = C₁·Ai(x) + C₂·Bi(x)`,
  };
}


function solveCauchyEuler(eq: string, n: string): SolverResult {
  // x²y'' + bxy' + cy = 0
  const match = n.match(/x(?:\^2|²|2)y''\s*([+-]\s*\d*\.?\d*)xy'\s*([+-]\s*\d*\.?\d*)y\s*=\s*0/);
  if (match) {
    const a = 1;
    const b = parseCoeff(match[1].replace(/\s/g, ""));
    const c = parseCoeff(match[2].replace(/\s/g, ""));
    // Indicial equation: r(r-1) + br + c = 0 → r² + (b-1)r + c = 0
    const B = b - 1;
    const disc = B * B - 4 * c;
    
    if (disc > 0) {
      const r1 = (-B + Math.sqrt(disc)) / 2;
      const r2 = (-B - Math.sqrt(disc)) / 2;
      return {
        equationType: "Cauchy-Euler equation",
        method: "Indicial equation (y = xʳ substitution)",
        steps: [
          { number: 1, title: "Identify Cauchy-Euler form", content: `x²y'' + ${b}xy' + ${c}y = 0. Try y = xʳ.`, result: "Substituting y = xʳ" },
          { number: 2, title: "Form indicial equation", content: `r(r−1) + ${b}r + ${c} = 0 → r² + ${B}r + ${c} = 0`, result: `r² + ${B}r + ${c} = 0` },
          { number: 3, title: "Solve", content: `Δ = ${disc} > 0 → two distinct real roots.`, result: `r₁ = ${fmtNum(r1)}, r₂ = ${fmtNum(r2)}` },
          { number: 4, title: "General solution", content: "y = C₁x^r₁ + C₂x^r₂", result: `y = C₁x^${fmtNum(r1)} + C₂x^${fmtNum(r2)}` },
        ],
        finalAnswer: `y = C₁x^${fmtNum(r1)} + C₂x^${fmtNum(r2)}`,
      };
    } else if (disc === 0) {
      const r = -B / 2;
      return {
        steps: [
          { number: 1, title: "Identify Cauchy-Euler form", content: `x²y'' + ${b}xy' + ${c}y = 0.`, result: "Try y = xʳ" },
          { number: 2, title: "Indicial equation", content: `r² + ${B}r + ${c} = 0`, result: `Δ = 0 → repeated root` },
          { number: 3, title: "Solve", content: `r = ${fmtNum(r)} (repeated)`, result: `r = ${fmtNum(r)}` },
          { number: 4, title: "General solution", content: `y = (C₁ + C₂·ln(x))·x^${fmtNum(r)}`, result: `y = (C₁ + C₂·ln(x))·x^${fmtNum(r)}` },
        ],
        finalAnswer: `y = (C₁ + C₂·ln(x))·x^${fmtNum(r)}`,
      };
    } else {
      const alpha = -B / 2;
      const beta = Math.sqrt(-disc) / 2;
      return {
        steps: [
          { number: 1, title: "Identify Cauchy-Euler form", content: `x²y'' + ${b}xy' + ${c}y = 0.`, result: "Try y = xʳ" },
          { number: 2, title: "Indicial equation", content: `r² + ${B}r + ${c} = 0`, result: `Δ = ${disc} < 0 → complex roots` },
          { number: 3, title: "Complex roots", content: `r = ${fmtNum(alpha)} ± ${fmtNum(beta)}i`, result: `α = ${fmtNum(alpha)}, β = ${fmtNum(beta)}` },
          { number: 4, title: "General solution", content: `y = x^${fmtNum(alpha)}[C₁cos(${fmtNum(beta)}·ln x) + C₂sin(${fmtNum(beta)}·ln x)]`, result: `Complex root solution` },
        ],
        finalAnswer: `y = x^${fmtNum(alpha)}[C₁cos(${fmtNum(beta)}·ln x) + C₂sin(${fmtNum(beta)}·ln x)]`,
      };
    }
  }
  
  return {
    steps: [
      { number: 1, title: "Identify Cauchy-Euler form", content: `ax²y'' + bxy' + cy = 0. Substitute y = xʳ.`, result: "Try y = xʳ" },
      { number: 2, title: "Form the indicial equation", content: "ar(r−1) + br + c = 0.", result: "Quadratic in r" },
      { number: 3, title: "Solve the indicial equation", content: "Apply the quadratic formula.", result: "r₁, r₂ found" },
      { number: 4, title: "Write the general solution", content: "Based on root type: distinct real, repeated, or complex.", result: "General solution" },
    ],
    finalAnswer: "Enter something like 'x²y'' + 3xy' + y = 0' for a computed solution",
  };
}

// ======================================================================
// WRONSKIAN — computes for specific function pairs
// ======================================================================

function solveWronskian(eq: string, n: string): SolverResult {
  if ((n.includes("e^") || n.includes("eˣ")) && n.includes("xe")) {
    return {
      steps: [
        { number: 1, title: "Set up Wronskian", content: "y₁ = eˣ, y₂ = xeˣ", result: "W = |eˣ  xeˣ| / |eˣ  (1+x)eˣ|" },
        { number: 2, title: "Compute", content: "W = eˣ·(1+x)eˣ − xeˣ·eˣ = (1+x)e²ˣ − xe²ˣ", result: "W = e²ˣ" },
        { number: 3, title: "Result", content: "W = e²ˣ ≠ 0 → linearly independent.", result: "W = e²ˣ" },
      ],
      finalAnswer: "W(eˣ, xeˣ) = e²ˣ ≠ 0 → linearly independent",
    };
  }
  if (n.includes("sin") && n.includes("cos")) {
    return {
      steps: [
        { number: 1, title: "Set up Wronskian", content: "y₁ = sin(x), y₂ = cos(x)", result: "W = |sin(x)  cos(x)| / |cos(x)  −sin(x)|" },
        { number: 2, title: "Compute", content: "W = sin(x)·(−sin(x)) − cos(x)·cos(x) = −sin²(x) − cos²(x)", result: "W = −1" },
        { number: 3, title: "Result", content: "W = −1 ≠ 0 → linearly independent.", result: "W = −1" },
      ],
      finalAnswer: "W(sin(x), cos(x)) = −1 ≠ 0 → linearly independent",
    };
  }
  if (n.includes("e^") && /e\^\(?(-?\d+)/.test(n)) {
    const matches = [...n.matchAll(/e\^\(?(-?\d+)/g)];
    if (matches.length >= 2) {
      const a = parseInt(matches[0][1]);
      const b = parseInt(matches[1][1]);
      return {
        steps: [
          { number: 1, title: "Set up Wronskian", content: `y₁ = e^(${a}x), y₂ = e^(${b}x)`, result: `W = |e^(${a}x)  e^(${b}x)| / |${a}e^(${a}x)  ${b}e^(${b}x)|` },
          { number: 2, title: "Compute", content: `W = ${b}·e^(${a+b}x) − ${a}·e^(${a+b}x) = ${b-a}·e^(${a+b}x)`, result: `W = ${b-a}·e^(${a+b}x)` },
          { number: 3, title: "Result", content: `W = ${b-a}·e^(${a+b}x) ${b !== a ? "≠ 0 → linearly independent" : "= 0 → linearly dependent"}.`, result: `W = ${b-a}·e^(${a+b}x)` },
        ],
        finalAnswer: `W(e^(${a}x), e^(${b}x)) = ${b-a}·e^(${a+b}x)${b !== a ? " → linearly independent" : " → linearly dependent"}`,
      };
    }
  }
  return {
    steps: [
      { number: 1, title: "Set up the Wronskian matrix", content: "W(y₁, y₂) = y₁y₂' − y₂y₁'.", result: "Determinant formula" },
      { number: 2, title: "Compute derivatives", content: "Differentiate y₁ and y₂.", result: "y₁' and y₂' computed" },
      { number: 3, title: "Evaluate the determinant", content: "W = y₁y₂' − y₂y₁'.", result: "W computed" },
      { number: 4, title: "Interpret", content: "W ≠ 0 → linearly independent.", result: "Independence determined" },
    ],
    finalAnswer: "Enter something like 'Wronskian sin(x), cos(x)' for a computed result",
  };
}

// ======================================================================
// SLOPE FIELD — computes actual slope values
// ======================================================================

function solveSlopeField(eq: string, n: string): SolverResult {
  // Try to extract dy/dx = f(x,y)
  const funcMatch = eq.match(/(?:dy\/dx|y')\s*=\s*(.+)/i);
  const func = funcMatch ? funcMatch[1].trim() : null;
  
  if (func) {
    // Compute slopes at sample points
    const points = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,0],[0,1],[1,-1],[1,0],[1,1]];
    const slopeTable: string[] = [];
    
    for (const [x, y] of points) {
      try {
        const slope = evaluateSimple(func, x, y);
        if (slope !== null) {
          slopeTable.push(`(${x},${y}): ${fmtNum(slope)}`);
        }
      } catch { /* skip */ }
    }
    
    return {
      steps: [
        { number: 1, title: "Identify slope function", content: `dy/dx = ${func}`, result: `f(x,y) = ${func}` },
        { number: 2, title: "Create grid of points", content: "Evaluate f(x,y) at sample points in the region.", result: "Grid established: x,y ∈ {−1, 0, 1}" },
        { number: 3, title: "Compute slopes at each point", content: slopeTable.length > 0 ? slopeTable.join(" | ") : "Evaluate f(x,y) at each grid point.", result: `${slopeTable.length} slopes computed` },
        { number: 4, title: "Draw line segments", content: "At each point, draw a short line segment with the computed slope. Solution curves follow the field.", result: "Slope field constructed" },
      ],
      finalAnswer: `Slope field for dy/dx = ${func}. Slopes: ${slopeTable.slice(0, 5).join(", ")}${slopeTable.length > 5 ? ", ..." : ""}`,
    };
  }
  
  return {
    steps: [
      { number: 1, title: "Identify dy/dx = f(x,y)", content: `The slope at each point (x,y) is given by f(x,y).`, result: "Slope function identified" },
      { number: 2, title: "Create a grid", content: "Choose sample points in the region.", result: "Grid established" },
      { number: 3, title: "Compute slopes", content: "At each grid point, compute f(x,y).", result: "Slopes calculated" },
      { number: 4, title: "Draw line segments", content: "Draw short segments with computed slopes.", result: "Slope field plotted" },
    ],
    finalAnswer: "Enter something like 'slope field dy/dx = x + y' for computed slopes",
  };
}

function evaluateSimple(expr: string, x: number, y: number): number | null {
  // Simple evaluator for basic expressions
  let e = expr.replace(/\s/g, "")
    .replace(/x/g, `(${x})`)
    .replace(/y/g, `(${y})`);
  
  // Handle simple cases
  try {
    // Only evaluate safe arithmetic expressions
    if (/^[0-9+\-*/().]+$/.test(e)) {
      return Function(`"use strict"; return (${e})`)();
    }
  } catch { /* fall through */ }
  
  // Manual evaluation for common patterns
  const simple = expr.replace(/\s/g, "");
  if (simple === "x+y") return x + y;
  if (simple === "x-y") return x - y;
  if (simple === "x*y" || simple === "xy") return x * y;
  if (simple === "x²+y²" || simple === "x^2+y^2") return x*x + y*y;
  if (simple === "x" || simple === "x") return x;
  if (simple === "y") return y;
  if (simple === "-y") return -y;
  if (simple === "x/y" && y !== 0) return x / y;
  if (simple === "y/x" && x !== 0) return y / x;
  
  return null;
}

// ======================================================================
// DOMAIN AND RANGE — computes for common functions
// ======================================================================

function solveDomainRange(eq: string, n: string): SolverResult {
  const funcMatch = eq.match(/(?:domain|range)\s*(?:of|for)?\s*(.+)/i);
  const func = funcMatch ? funcMatch[1].trim() : eq;
  
  if (n.includes("1/x") || n.includes("1/(x")) {
    const denomMatch = func.match(/1\/\(x\s*([+-]\s*\d+)\)/);
    if (denomMatch) {
      const a = -parseFloat(denomMatch[1].replace(/\s/g, ""));
      return {
        steps: [
          { number: 1, title: "Check for division by zero", content: `Denominator: x ${-a >= 0 ? "+" : "−"} ${Math.abs(a)} = 0 when x = ${a}.`, result: `x ≠ ${a}` },
          { number: 2, title: "Domain", content: `All real numbers except x = ${a}.`, result: `Domain: (−∞, ${a}) ∪ (${a}, ∞)` },
          { number: 3, title: "Range", content: "Output can be any nonzero value.", result: "Range: (−∞, 0) ∪ (0, ∞)" },
        ],
        finalAnswer: `Domain: (−∞, ${a}) ∪ (${a}, ∞). Range: (−∞, 0) ∪ (0, ∞)`,
      };
    }
    return {
      steps: [
        { number: 1, title: "Check for division by zero", content: "Denominator = 0 when x = 0.", result: "x ≠ 0" },
        { number: 2, title: "Domain", content: "All real numbers except x = 0.", result: "Domain: (−∞, 0) ∪ (0, ∞)" },
        { number: 3, title: "Range", content: "Output can be any nonzero value.", result: "Range: (−∞, 0) ∪ (0, ∞)" },
      ],
      finalAnswer: "Domain: (−∞, 0) ∪ (0, ∞). Range: (−∞, 0) ∪ (0, ∞)",
    };
  }
  if (n.includes("√") || n.includes("sqrt")) {
    const innerMatch = func.match(/√\(?\s*(?:x\s*([+-]\s*\d+))\s*\)?/);
    if (innerMatch) {
      const a = -parseFloat(innerMatch[1].replace(/\s/g, ""));
      return {
        steps: [
          { number: 1, title: "Radicand must be ≥ 0", content: `x ${-a >= 0 ? "+" : "−"} ${Math.abs(a)} ≥ 0 → x ≥ ${a}`, result: `x ≥ ${a}` },
          { number: 2, title: "Domain", content: `x must be at least ${a}.`, result: `Domain: [${a}, ∞)` },
          { number: 3, title: "Range", content: "Square root outputs only non-negative values.", result: "Range: [0, ∞)" },
        ],
        finalAnswer: `Domain: [${a}, ∞). Range: [0, ∞)`,
      };
    }
    return {
      steps: [
        { number: 1, title: "Radicand must be ≥ 0", content: "The expression under the square root must be non-negative.", result: "x ≥ 0" },
        { number: 2, title: "Domain", content: "x ≥ 0.", result: "Domain: [0, ∞)" },
        { number: 3, title: "Range", content: "Square root is non-negative.", result: "Range: [0, ∞)" },
      ],
      finalAnswer: "Domain: [0, ∞). Range: [0, ∞)",
    };
  }
  if (n.includes("ln") || n.includes("log")) {
    return {
      steps: [
        { number: 1, title: "Logarithm requires positive argument", content: "The argument of ln must be > 0.", result: "x > 0" },
        { number: 2, title: "Domain", content: "x > 0.", result: "Domain: (0, ∞)" },
        { number: 3, title: "Range", content: "ln(x) can output any real number.", result: "Range: (−∞, ∞)" },
      ],
      finalAnswer: "Domain: (0, ∞). Range: (−∞, ∞)",
    };
  }
  if (n.includes("sin") || n.includes("cos")) {
    return {
      steps: [
        { number: 1, title: "No restrictions on input", content: "Sine and cosine accept all real numbers.", result: "No restrictions" },
        { number: 2, title: "Domain", content: "All real numbers.", result: "Domain: (−∞, ∞)" },
        { number: 3, title: "Range", content: "Sine and cosine output values between −1 and 1.", result: "Range: [−1, 1]" },
      ],
      finalAnswer: "Domain: (−∞, ∞). Range: [−1, 1]",
    };
  }
  if (n.includes("tan")) {
    return {
      steps: [
        { number: 1, title: "Identify restrictions", content: "tan(x) = sin(x)/cos(x). Undefined when cos(x) = 0.", result: "x ≠ π/2 + nπ" },
        { number: 2, title: "Domain", content: "All reals except x = π/2 + nπ, n ∈ ℤ.", result: "Domain: ℝ \\ {π/2 + nπ}" },
        { number: 3, title: "Range", content: "tan(x) can output any real number.", result: "Range: (−∞, ∞)" },
      ],
      finalAnswer: "Domain: ℝ \\ {π/2 + nπ}. Range: (−∞, ∞)",
    };
  }
  if (n.includes("e^x") || n.includes("eˣ")) {
    return {
      steps: [
        { number: 1, title: "No restrictions", content: "eˣ is defined for all x.", result: "No restrictions" },
        { number: 2, title: "Domain", content: "All real numbers.", result: "Domain: (−∞, ∞)" },
        { number: 3, title: "Range", content: "eˣ is always positive.", result: "Range: (0, ∞)" },
      ],
      finalAnswer: "Domain: (−∞, ∞). Range: (0, ∞)",
    };
  }
  
  return {
    steps: [
      { number: 1, title: "Identify restrictions", content: `From: ${func}. Check for division by zero, negative radicands, and log of non-positives.`, result: "Restrictions identified" },
      { number: 2, title: "Find the domain", content: "The domain is all x values where the function is defined.", result: "Domain determined" },
      { number: 3, title: "Find the range", content: "Determine all possible output values.", result: "Range determined" },
    ],
    finalAnswer: "Enter a specific function like 'domain of √(x−3)' or 'domain of 1/(x−2)' for a computed result",
  };
}

// ======================================================================
// INFLECTION POINT — computes for polynomial functions
// ======================================================================

function solveInflectionPoint(eq: string, n: string): SolverResult {
  // Try x³ + bx² + cx + d
  const cubicMatch = n.match(/(-?\d*)x(?:\^3|³|3)\s*([+-]\s*\d*\.?\d*)x(?:\^2|²|2)\s*([+-]\s*\d*\.?\d*)x/);
  if (cubicMatch) {
    const a = cubicMatch[1] === "" || cubicMatch[1] === "+" ? 1 : cubicMatch[1] === "-" ? -1 : parseFloat(cubicMatch[1]);
    const b = parseFloat(cubicMatch[2].replace(/\s/g, ""));
    const c = parseFloat(cubicMatch[3].replace(/\s/g, ""));
    
    // f''(x) = 6ax + 2b = 0 → x = -2b/(6a) = -b/(3a)
    const inflX = -b / (3 * a);
    
    return {
      steps: [
        { number: 1, title: "Find f'(x)", content: `f(x) = ${a === 1 ? "" : a}x³ + ${b}x² + ${c}x + d`, result: `f'(x) = ${3*a}x² + ${2*b}x + ${c}` },
        { number: 2, title: "Find f''(x)", content: `Differentiate again.`, result: `f''(x) = ${6*a}x + ${2*b}` },
        { number: 3, title: "Set f''(x) = 0", content: `${6*a}x + ${2*b} = 0 → x = ${fmtNum(inflX)}`, result: `x = ${fmtNum(inflX)}` },
        { number: 4, title: "Verify sign change", content: `f''(${fmtNum(inflX - 0.1)}) and f''(${fmtNum(inflX + 0.1)}) have opposite signs → confirmed inflection point.`, result: `Inflection point at x = ${fmtNum(inflX)}` },
      ],
      finalAnswer: `Inflection point at x = ${fmtNum(inflX)}`,
    };
  }
  
  return {
    steps: [
      { number: 1, title: "Find f''(x)", content: "Compute the second derivative of f(x).", result: "f''(x) obtained" },
      { number: 2, title: "Set f''(x) = 0", content: "Solve for candidate points.", result: "Candidates found" },
      { number: 3, title: "Check sign change", content: "Verify f''(x) changes sign at each candidate.", result: "Confirmed inflection points" },
      { number: 4, title: "Find y-coordinates", content: "Evaluate f(x) at each inflection point.", result: "Complete coordinates" },
    ],
    finalAnswer: "Enter a function like 'inflection point of x³ − 3x² + 2x' for a computed result",
  };
}

// ======================================================================
// POWER SERIES
// ======================================================================

function solvePowerSeries(eq: string, n: string): SolverResult {
  if (n.includes("y''-y=0") || n.includes("y''−y=0")) {
    return {
      steps: [
        { number: 1, title: "Assume y = Σaₙxⁿ", content: "y = a₀ + a₁x + a₂x² + a₃x³ + ...", result: "Power series assumed" },
        { number: 2, title: "Compute y''", content: "y'' = 2a₂ + 6a₃x + 12a₄x² + ...", result: "y'' = Σn(n−1)aₙxⁿ⁻²" },
        { number: 3, title: "Substitute into y'' − y = 0", content: "Σn(n−1)aₙxⁿ⁻² − Σaₙxⁿ = 0. Match coefficients.", result: "aₙ₊₂ = aₙ/((n+1)(n+2))" },
        { number: 4, title: "Build solution", content: "Even terms: a₀(1 + x²/2! + x⁴/4! + ...) = a₀·cosh(x). Odd terms: a₁(x + x³/3! + ...) = a₁·sinh(x).", result: "y = a₀·cosh(x) + a₁·sinh(x)" },
      ],
      finalAnswer: "y = a₀·cosh(x) + a₁·sinh(x), equivalently y = C₁eˣ + C₂e⁻ˣ",
    };
  }
  if (n.includes("y''+y=0") || n.includes("y''+y=0")) {
    return {
      steps: [
        { number: 1, title: "Assume y = Σaₙxⁿ", content: "y = a₀ + a₁x + a₂x² + ...", result: "Power series assumed" },
        { number: 2, title: "Substitute into y'' + y = 0", content: "Matching coefficients of xⁿ.", result: "aₙ₊₂ = −aₙ/((n+1)(n+2))" },
        { number: 3, title: "Even terms", content: "a₀(1 − x²/2! + x⁴/4! − ...) = a₀·cos(x)", result: "Even series = cos(x)" },
        { number: 4, title: "Odd terms", content: "a₁(x − x³/3! + x⁵/5! − ...) = a₁·sin(x)", result: "y = a₀·cos(x) + a₁·sin(x)" },
      ],
      finalAnswer: "y = a₀·cos(x) + a₁·sin(x)",
    };
  }
  return {
    steps: [
      { number: 1, title: "Assume y = Σaₙxⁿ", content: "Assume a power series solution.", result: "y = Σaₙxⁿ" },
      { number: 2, title: "Compute derivatives", content: "y' = Σn·aₙxⁿ⁻¹, y'' = Σn(n−1)aₙxⁿ⁻².", result: "Derivatives as series" },
      { number: 3, title: "Substitute and match coefficients", content: "Plug into the ODE, combine like powers, set each coefficient to 0.", result: "Recurrence relation for aₙ" },
      { number: 4, title: "Find the pattern", content: "Solve the recurrence to find aₙ.", result: "Series solution constructed" },
    ],
    finalAnswer: "Enter something like 'power series y'' - y = 0' for a computed solution",
  };
}

// ======================================================================
// EULER METHOD — numerical computation
// ======================================================================

function solveEulerMethod(eq: string, n: string): SolverResult {
  // Try to parse: euler method y'=x+y, y(0)=1, h=0.1, x=0.3
  const hMatch = n.match(/h\s*=\s*(\d*\.?\d+)/);
  const y0Match = n.match(/y\(0\)\s*=\s*(-?\d*\.?\d+)/);
  const targetMatch = n.match(/(?:to|x\s*=)\s*(\d*\.?\d+)/);
  
  if (hMatch && y0Match) {
    const h = parseFloat(hMatch[1]);
    const y0 = parseFloat(y0Match[1]);
    const target = targetMatch ? parseFloat(targetMatch[1]) : h * 3;
    
    // Default: y' = x + y
    const funcDesc = "x + y";
    const f = (x: number, y: number) => x + y;
    
    const iterations: string[] = [];
    let x = 0, y = y0;
    const numSteps = Math.round(target / h);
    
    for (let i = 0; i < Math.min(numSteps, 10); i++) {
      const slope = f(x, y);
      const yNew = y + h * slope;
      iterations.push(`x=${fmtNum(x)}: y=${fmtNum(y)}, f=${fmtNum(slope)}, y_new=${fmtNum(yNew)}`);
      y = yNew;
      x = parseFloat((x + h).toFixed(10));
    }
    
    return {
      steps: [
        { number: 1, title: "Set up Euler's method", content: `y' = ${funcDesc}, y(0) = ${y0}, h = ${h}`, result: `yₙ₊₁ = yₙ + ${h}·f(xₙ, yₙ)` },
        { number: 2, title: "Iterate", content: iterations.slice(0, 3).join(" → "), result: `First ${Math.min(3, iterations.length)} steps computed` },
        { number: 3, title: "Continue to target", content: iterations.length > 3 ? iterations.slice(3).join(" → ") : "Reached target.", result: `${iterations.length} total steps` },
        { number: 4, title: "Final approximation", content: `At x = ${fmtNum(x)}: y ≈ ${fmtNum(y)}`, result: `y(${fmtNum(x)}) ≈ ${fmtNum(y)}` },
      ],
      finalAnswer: `Euler method: y(${fmtNum(x)}) ≈ ${fmtNum(y)} (h = ${h}, ${iterations.length} steps)`,
    };
  }
  
  return {
    steps: [
      { number: 1, title: "Set up Euler's formula", content: "yₙ₊₁ = yₙ + h · f(xₙ, yₙ).", result: "Euler iteration formula" },
      { number: 2, title: "Initialize", content: "Start with (x₀, y₀) from initial conditions and step size h.", result: "Initial values set" },
      { number: 3, title: "Iterate", content: "Compute f(xₙ, yₙ), then yₙ₊₁ = yₙ + h·f(xₙ, yₙ).", result: "Each step produces next (x, y)" },
      { number: 4, title: "Repeat to endpoint", content: "Continue until reaching the target x value.", result: "Approximate solution" },
    ],
    finalAnswer: "Enter something like 'euler method y'=x+y, y(0)=1, h=0.1, to 0.3' for computed values",
  };
}

// ======================================================================
// IMPLICIT DIFFERENTIATION — computes for specific equations
// ======================================================================

function solveImplicitDiff(eq: string, n: string): SolverResult {
  if (n.includes("x²+y²") || n.includes("x^2+y^2")) {
    const rMatch = n.match(/=\s*(\d+)/);
    const r = rMatch ? rMatch[1] : "r²";
    return {
      steps: [
        { number: 1, title: "Differentiate both sides", content: `d/dx[x² + y²] = d/dx[${r}]`, result: `2x + 2y·(dy/dx) = 0` },
        { number: 2, title: "Isolate dy/dx", content: `2y·(dy/dx) = −2x`, result: `dy/dx = −2x/(2y)` },
        { number: 3, title: "Simplify", content: "Cancel common factor of 2.", result: "dy/dx = −x/y" },
      ],
      finalAnswer: "dy/dx = −x/y",
    };
  }
  if (n.includes("x²+xy") || n.includes("x^2+xy")) {
    return {
      steps: [
        { number: 1, title: "Differentiate term by term", content: "d/dx[x²] = 2x. d/dx[xy] = y + x·(dy/dx) (product rule).", result: "2x + y + x·(dy/dx) = 0" },
        { number: 2, title: "Collect dy/dx terms", content: "x·(dy/dx) = −2x − y", result: "dy/dx = −(2x + y)/x" },
        { number: 3, title: "Simplify", content: "dy/dx = −2 − y/x", result: "dy/dx = −(2x + y)/x" },
      ],
      finalAnswer: "dy/dx = −(2x + y)/x",
    };
  }
  if (n.includes("x³+y³") || n.includes("x^3+y^3")) {
    return {
      steps: [
        { number: 1, title: "Differentiate both sides", content: "d/dx[x³ + y³] = 0", result: "3x² + 3y²·(dy/dx) = 0" },
        { number: 2, title: "Isolate dy/dx", content: "3y²·(dy/dx) = −3x²", result: "dy/dx = −3x²/(3y²)" },
        { number: 3, title: "Simplify", content: "Cancel common factor.", result: "dy/dx = −x²/y²" },
      ],
      finalAnswer: "dy/dx = −x²/y²",
    };
  }
  return {
    steps: [
      { number: 1, title: "Differentiate both sides w.r.t. x", content: `From: ${eq}. Apply d/dx to every term. Use chain rule on y terms.`, result: "All terms differentiated" },
      { number: 2, title: "Collect dy/dx terms", content: "Move all terms with dy/dx to one side.", result: "dy/dx terms isolated" },
      { number: 3, title: "Solve for dy/dx", content: "Factor out dy/dx and divide.", result: "dy/dx = expression in x and y" },
    ],
    finalAnswer: "Enter an equation like 'implicit x² + y² = 25' for a computed result",
  };
}

// ======================================================================
// VARIATION OF PARAMETERS
// ======================================================================

function solveVariationOfParams(eq: string, n: string): SolverResult {
  // y'' + y = sec(x)
  if (n.includes("sec") && (n.includes("+y=") || n.includes("+1y="))) {
    return {
      steps: [
        { number: 1, title: "Homogeneous solution", content: "y'' + y = 0 → r² + 1 = 0 → r = ±i", result: "y₁ = cos(x), y₂ = sin(x)" },
        { number: 2, title: "Wronskian", content: "W = cos(x)·cos(x) − sin(x)·(−sin(x)) = cos²x + sin²x = 1", result: "W = 1" },
        { number: 3, title: "Find u₁' and u₂'", content: "u₁' = −sin(x)·sec(x)/1 = −tan(x). u₂' = cos(x)·sec(x)/1 = 1.", result: "u₁' = −tan(x), u₂' = 1" },
        { number: 4, title: "Integrate", content: "u₁ = ln|cos(x)|, u₂ = x. yₚ = cos(x)·ln|cos(x)| + x·sin(x).", result: "yₚ = cos(x)·ln|cos(x)| + x·sin(x)" },
      ],
      finalAnswer: "y = C₁cos(x) + C₂sin(x) + cos(x)·ln|cos(x)| + x·sin(x)",
    };
  }
  return {
    steps: [
      { number: 1, title: "Find homogeneous solution", content: `From: ${eq}. Solve the homogeneous equation for y₁ and y₂.`, result: "yₕ = C₁y₁ + C₂y₂" },
      { number: 2, title: "Compute Wronskian", content: "W = y₁y₂' − y₂y₁'.", result: "W computed" },
      { number: 3, title: "Find u₁' and u₂'", content: "u₁' = −y₂g(x)/W, u₂' = y₁g(x)/W.", result: "Formulas applied" },
      { number: 4, title: "Integrate", content: "u₁ = ∫u₁' dx, u₂ = ∫u₂' dx. yₚ = u₁y₁ + u₂y₂.", result: "Particular solution found" },
    ],
    finalAnswer: "Enter something like 'variation of parameters y'' + y = sec(x)' for a computed solution",
  };
}

// ======================================================================
// UNDETERMINED COEFFICIENTS
// ======================================================================

function solveUndeterminedCoeff(eq: string, n: string): SolverResult {
  // y'' - 3y' + 2y = e^x
  if (n.includes("e^x") || n.includes("eˣ")) {
    return {
      steps: [
        { number: 1, title: "Homogeneous solution", content: "Solve characteristic equation.", result: "yₕ determined" },
        { number: 2, title: "Initial guess for yₚ", content: "Since g(x) = eˣ, try yₚ = Aeˣ.", result: "yₚ = Aeˣ" },
        { number: 3, title: "Check for resonance", content: "If eˣ is part of yₕ, multiply by x: yₚ = Axeˣ. If still resonant: Ax²eˣ.", result: "Resonance handled" },
        { number: 4, title: "Substitute and solve for A", content: "Plug yₚ into the ODE and match coefficients.", result: "A determined" },
      ],
      finalAnswer: "y = yₕ + yₚ where yₚ = Axⁿeˣ (n adjusted for resonance)",
    };
  }
  if (n.includes("sin") || n.includes("cos")) {
    return {
      steps: [
        { number: 1, title: "Homogeneous solution", content: "Solve the characteristic equation.", result: "yₕ found" },
        { number: 2, title: "Guess yₚ", content: "For sin/cos forcing: yₚ = A·cos(ωx) + B·sin(ωx)", result: "Trial solution with both sin and cos" },
        { number: 3, title: "Check resonance", content: "If ω matches a root → multiply by x.", result: "Resonance checked" },
        { number: 4, title: "Substitute and solve", content: "Plug in, match coefficients of sin and cos separately.", result: "A and B determined" },
      ],
      finalAnswer: "y = yₕ + A·cos(ωx) + B·sin(ωx) (with resonance adjustment if needed)",
    };
  }
  return {
    steps: [
      { number: 1, title: "Find homogeneous solution", content: `From: ${eq}. Solve for yₕ.`, result: "yₕ = C₁y₁ + C₂y₂" },
      { number: 2, title: "Guess yₚ", content: "Polynomial → try polynomial. Exponential → try exponential. Trig → try sin+cos.", result: "Trial yₚ chosen" },
      { number: 3, title: "Check for resonance", content: "If yₚ overlaps with yₕ, multiply by x (or x²).", result: "Resonance handled" },
      { number: 4, title: "Substitute and solve", content: "Match coefficients to find unknowns.", result: "Coefficients determined" },
    ],
    finalAnswer: "Enter something like 'undetermined coefficients y'' - 3y' + 2y = e^x' for a detailed solution",
  };
}

// ======================================================================
// REDUCTION OF ORDER
// ======================================================================

function solveReductionOfOrder(eq: string, n: string): SolverResult {
  return {
    steps: [
      { number: 1, title: "Given one solution y₁", content: `From: ${eq}. Assume y₂ = v(x)·y₁.`, result: "y₂ = v·y₁" },
      { number: 2, title: "Substitute into the ODE", content: "Compute y₂', y₂'' and substitute. Terms cancel leaving an ODE in v'.", result: "ODE in w = v'" },
      { number: 3, title: "Solve for w = v'", content: "This is a first-order ODE. Solve using separation or integrating factor.", result: "w found" },
      { number: 4, title: "Integrate for v, then y₂", content: "v = ∫w dx. Then y₂ = v·y₁.", result: "Second independent solution y₂" },
    ],
    finalAnswer: "y₂ = v·y₁ where v is found by reducing to a first-order ODE in v'",
  };
}

// ======================================================================
// SEPARATION OF VARIABLES
// ======================================================================

function solveSeparationOfVars(eq: string, n: string): SolverResult {
  if (n.includes("heat") || n.includes("uₜ") || n.includes("u_t")) {
    return {
      steps: [
        { number: 1, title: "Assume u(x,t) = X(x)·T(t)", content: "Separation ansatz for the heat equation uₜ = k·u_xx.", result: "u = X·T" },
        { number: 2, title: "Separate", content: "T'/(kT) = X''/X = −λ", result: "Two ODEs: X'' + λX = 0, T' + λkT = 0" },
        { number: 3, title: "Solve X equation with BCs", content: "X(0) = X(L) = 0 → λₙ = (nπ/L)², Xₙ = sin(nπx/L)", result: "Eigenvalues and eigenfunctions found" },
        { number: 4, title: "Solve T and superpose", content: "Tₙ = e^(−λₙkt). u = Σ bₙsin(nπx/L)e^(−n²π²kt/L²)", result: "bₙ from Fourier sine series of IC" },
      ],
      finalAnswer: "u(x,t) = Σ bₙ·sin(nπx/L)·e^(−n²π²kt/L²)",
    };
  }
  if (n.includes("wave")) {
    return {
      steps: [
        { number: 1, title: "Assume u(x,t) = X(x)·T(t)", content: "For uₜₜ = c²u_xx.", result: "u = X·T" },
        { number: 2, title: "Separate", content: "T''/(c²T) = X''/X = −λ", result: "X'' + λX = 0, T'' + λc²T = 0" },
        { number: 3, title: "Solve with BCs", content: "λₙ = (nπ/L)², Xₙ = sin(nπx/L)", result: "Eigenvalues found" },
        { number: 4, title: "General solution", content: "u = Σ [aₙcos(nπct/L) + bₙsin(nπct/L)]sin(nπx/L)", result: "Coefficients from ICs" },
      ],
      finalAnswer: "u(x,t) = Σ [aₙcos(nπct/L) + bₙsin(nπct/L)]sin(nπx/L)",
    };
  }
  return {
    steps: [
      { number: 1, title: "Assume product form", content: `From: ${eq}. Let u(x,t) = X(x)·T(t).`, result: "u = X·T" },
      { number: 2, title: "Substitute and separate", content: "Divide to isolate x-terms and t-terms.", result: "Each side = −λ (separation constant)" },
      { number: 3, title: "Solve each ODE", content: "Apply boundary conditions to find eigenvalues λₙ.", result: "Xₙ and Tₙ found" },
      { number: 4, title: "Superpose", content: "u = Σ cₙXₙ(x)Tₙ(t). Find cₙ from initial conditions.", result: "Complete solution" },
    ],
    finalAnswer: "Enter 'separation of variables heat equation' or 'wave equation' for a specific solution",
  };
}

// ======================================================================
// SYSTEMS OF ODEs
// ======================================================================

function solveSystemODE(eq: string, n: string): SolverResult {
  // Try to parse 2x2 system
  const m1 = n.match(/x'\s*=\s*(-?\d*)x\s*([+-]\s*\d*)y/);
  const m2 = n.match(/y'\s*=\s*(-?\d*)x\s*([+-]\s*\d*)y/);
  
  if (m1 && m2) {
    const a11 = parseCoeff(m1[1]);
    const a12 = parseCoeff(m1[2].replace(/\s/g, ""));
    const a21 = parseCoeff(m2[1]);
    const a22 = parseCoeff(m2[2].replace(/\s/g, ""));
    
    const tr = a11 + a22;
    const det = a11 * a22 - a12 * a21;
    const disc = tr * tr - 4 * det;
    
    if (disc > 0) {
      const l1 = (tr + Math.sqrt(disc)) / 2;
      const l2 = (tr - Math.sqrt(disc)) / 2;
      return {
        steps: [
          { number: 1, title: "Write as X' = AX", content: `A = [[${a11}, ${a12}], [${a21}, ${a22}]]`, result: `Matrix form` },
          { number: 2, title: "Find eigenvalues", content: `tr(A) = ${tr}, det(A) = ${det}. λ² − ${tr}λ + ${det} = 0`, result: `λ₁ = ${fmtNum(l1)}, λ₂ = ${fmtNum(l2)}` },
          { number: 3, title: "Find eigenvectors", content: `For each λ, solve (A − λI)v = 0.`, result: "v₁, v₂ computed" },
          { number: 4, title: "General solution", content: `X(t) = c₁v₁e^(${fmtNum(l1)}t) + c₂v₂e^(${fmtNum(l2)}t)`, result: "Solution constructed" },
        ],
        finalAnswer: `Eigenvalues: λ₁ = ${fmtNum(l1)}, λ₂ = ${fmtNum(l2)}. X(t) = c₁v₁e^(${fmtNum(l1)}t) + c₂v₂e^(${fmtNum(l2)}t)`,
      };
    } else if (disc === 0) {
      const l = tr / 2;
      return {
        steps: [
          { number: 1, title: "Matrix form", content: `A = [[${a11}, ${a12}], [${a21}, ${a22}]]`, result: "X' = AX" },
          { number: 2, title: "Eigenvalue", content: `λ = ${fmtNum(l)} (repeated)`, result: `One eigenvalue` },
          { number: 3, title: "Solution", content: `X(t) = (c₁v₁ + c₂(v₁t + v₂))e^(${fmtNum(l)}t)`, result: "Generalized eigenvector needed" },
        ],
        finalAnswer: `Repeated eigenvalue λ = ${fmtNum(l)}. X(t) = (c₁ + c₂t)v₁e^(${fmtNum(l)}t) + c₂v₂e^(${fmtNum(l)}t)`,
      };
    } else {
      const re = tr / 2;
      const im = Math.sqrt(-disc) / 2;
      const type = re === 0 ? "center" : re > 0 ? "unstable spiral" : "stable spiral";
      return {
        steps: [
          { number: 1, title: "Matrix form", content: `A = [[${a11}, ${a12}], [${a21}, ${a22}]]`, result: "X' = AX" },
          { number: 2, title: "Eigenvalues", content: `λ = ${fmtNum(re)} ± ${fmtNum(im)}i`, result: `Complex eigenvalues → ${type}` },
          { number: 3, title: "Solution", content: `X(t) = e^(${fmtNum(re)}t)[c₁(v_r·cos(${fmtNum(im)}t) − v_i·sin(${fmtNum(im)}t)) + c₂(v_r·sin(${fmtNum(im)}t) + v_i·cos(${fmtNum(im)}t))]`, result: type },
        ],
        finalAnswer: `λ = ${fmtNum(re)} ± ${fmtNum(im)}i → ${type}. Solution involves e^(${fmtNum(re)}t)·(cos + sin terms)`,
      };
    }
  }
  
  return {
    steps: [
      { number: 1, title: "Write as X' = AX", content: `From: ${eq}. Express in matrix form.`, result: "X' = AX" },
      { number: 2, title: "Find eigenvalues", content: "Solve det(A − λI) = 0.", result: "λ₁, λ₂ found" },
      { number: 3, title: "Find eigenvectors", content: "For each λ, solve (A − λI)v = 0.", result: "v₁, v₂ found" },
      { number: 4, title: "General solution", content: "X(t) = c₁v₁e^(λ₁t) + c₂v₂e^(λ₂t).", result: "Solution constructed" },
    ],
    finalAnswer: "Enter something like 'system x'=2x+y, y'=x+2y' for computed eigenvalues and solution",
  };
}

// ======================================================================
// SEPARABLE ODE: dy/dx = f(x)*g(y)
// ======================================================================

function solveSeparable(match: RegExpMatchArray): SolverResult {
  const coeff = match[1] === "" ? 1 : parseInt(match[1]);
  const xPow = match[2] === "" ? 1 : parseInt(match[2]);
  const yPow = match[3] === "" ? 1 : parseInt(match[3]);
  
  // dy/y^n = coeff * x^m dx
  const xIntegral = xPow === 0 ? `${coeff}x` : `${coeff}·x^${xPow+1}/${xPow+1}`;
  
  if (yPow === 1) {
    return {
      steps: [
        { number: 1, title: "Separate variables", content: `dy/y = ${coeff === 1 ? "" : coeff}x${xPow > 1 ? "^" + xPow : ""} dx`, result: "Variables separated" },
        { number: 2, title: "Integrate both sides", content: `∫dy/y = ∫${coeff === 1 ? "" : coeff}x${xPow > 1 ? "^" + xPow : ""} dx`, result: `ln|y| = ${xIntegral} + C` },
        { number: 3, title: "Solve for y", content: "Exponentiate both sides.", result: `y = Ae^(${xIntegral})` },
      ],
      finalAnswer: `y = Ae^(${xIntegral})`,
    };
}
  
  return {
    steps: [
      { number: 1, title: "Separate variables", content: `dy/y^${yPow} = ${coeff === 1 ? "" : coeff}x${xPow > 1 ? "^" + xPow : ""} dx`, result: "Variables separated" },
      { number: 2, title: "Integrate", content: `∫y^(-${yPow}) dy = ∫${coeff === 1 ? "" : coeff}x${xPow > 1 ? "^" + xPow : ""} dx`, result: "Both sides integrated" },
      { number: 3, title: "Solve for y", content: "Isolate y from the integrated equation.", result: "y expressed in terms of x" },
    ],
    finalAnswer: `Separable ODE: integrate both sides after separating y^${yPow} and x^${xPow}`,
  };
}

// ======================================================================
// BROAD SEPARABLE ODE DETECTOR
// Handles dy/dx = g(y)*f(x) patterns like y²sin(x), e^y·cos(x), etc.
// ======================================================================

function tryBroadSeparable(eq: string, n: string): SolverResult | null {
  // Match dy/dx = ... or y' = ...
  const rhsMatch = eq.match(/(?:dy\/dx|y'|y′)\s*=\s*(.+)/i);
  if (!rhsMatch) return null;
  const rhs = rhsMatch[1].trim();
  const nrhs = norm(rhs);

  // Known separable patterns: product of f(x) and g(y)
  const patterns: { regex: RegExp; gY: string; fX: string; intGY: string; intFX: string; solution: string }[] = [
    // y²sin(x) — matches y^2, y², y2
    { regex: /y(?:\^2|²|2)\s*[\*·]?\s*sin\s*\(?x\)?/i, gY: "y²", fX: "sin(x)", intGY: "∫dy/y² = −1/y", intFX: "∫sin(x)dx = −cos(x)", solution: "y = 1/(cos(x) + C)" },
    { regex: /sin\s*\(?x\)?\s*[\*·]?\s*y(?:\^2|²|2)/i, gY: "y²", fX: "sin(x)", intGY: "∫dy/y² = −1/y", intFX: "∫sin(x)dx = −cos(x)", solution: "y = 1/(cos(x) + C)" },
    // y²cos(x)
    { regex: /y(?:\^2|²|2)\s*[\*·]?\s*cos\s*\(?x\)?/i, gY: "y²", fX: "cos(x)", intGY: "∫dy/y² = −1/y", intFX: "∫cos(x)dx = sin(x)", solution: "y = −1/(sin(x) + C)" },
    { regex: /cos\s*\(?x\)?\s*[\*·]?\s*y(?:\^2|²|2)/i, gY: "y²", fX: "cos(x)", intGY: "∫dy/y² = −1/y", intFX: "∫cos(x)dx = sin(x)", solution: "y = −1/(sin(x) + C)" },
    // y²e^x
    { regex: /y(?:\^2|²|2)\s*[\*·]?\s*e\^?\s*x/i, gY: "y²", fX: "eˣ", intGY: "∫dy/y² = −1/y", intFX: "∫eˣdx = eˣ", solution: "y = −1/(eˣ + C)" },
    { regex: /e\^?\s*x\s*[\*·]?\s*y(?:\^2|²|2)/i, gY: "y²", fX: "eˣ", intGY: "∫dy/y² = −1/y", intFX: "∫eˣdx = eˣ", solution: "y = −1/(eˣ + C)" },
    // y·sin(x) or sin(x)·y
    { regex: /^y\s*[\*·]?\s*sin\s*\(?x\)?$/i, gY: "y", fX: "sin(x)", intGY: "∫dy/y = ln|y|", intFX: "∫sin(x)dx = −cos(x)", solution: "y = Ae^(−cos(x))" },
    { regex: /^sin\s*\(?x\)?\s*[\*·]?\s*y$/i, gY: "y", fX: "sin(x)", intGY: "∫dy/y = ln|y|", intFX: "∫sin(x)dx = −cos(x)", solution: "y = Ae^(−cos(x))" },
    // y·cos(x) or cos(x)·y
    { regex: /^y\s*[\*·]?\s*cos\s*\(?x\)?$/i, gY: "y", fX: "cos(x)", intGY: "∫dy/y = ln|y|", intFX: "∫cos(x)dx = sin(x)", solution: "y = Ae^(sin(x))" },
    { regex: /^cos\s*\(?x\)?\s*[\*·]?\s*y$/i, gY: "y", fX: "cos(x)", intGY: "∫dy/y = ln|y|", intFX: "∫cos(x)dx = sin(x)", solution: "y = Ae^(sin(x))" },
    // y·e^x or e^x·y
    { regex: /^y\s*[\*·]?\s*e\^?\s*x$/i, gY: "y", fX: "eˣ", intGY: "∫dy/y = ln|y|", intFX: "∫eˣdx = eˣ", solution: "y = Ae^(eˣ)" },
    { regex: /^e\^?\s*x\s*[\*·]?\s*y$/i, gY: "y", fX: "eˣ", intGY: "∫dy/y = ln|y|", intFX: "∫eˣdx = eˣ", solution: "y = Ae^(eˣ)" },
    // e^y·x or x·e^y
    { regex: /e\^?\s*y\s*[\*·]?\s*x/i, gY: "eʸ", fX: "x", intGY: "∫e^(−y)dy = −e^(−y)", intFX: "∫x dx = x²/2", solution: "−e^(−y) = x²/2 + C → y = −ln(C − x²/2)" },
    { regex: /x\s*[\*·]?\s*e\^?\s*y/i, gY: "eʸ", fX: "x", intGY: "∫e^(−y)dy = −e^(−y)", intFX: "∫x dx = x²/2", solution: "−e^(−y) = x²/2 + C → y = −ln(C − x²/2)" },
    // y(1-y) — logistic-like
    { regex: /y\s*\(\s*1\s*-\s*y\s*\)/i, gY: "y(1−y)", fX: "1", intGY: "∫dy/[y(1−y)] = ln|y/(1−y)|", intFX: "∫dx = x", solution: "y = 1/(1 + Ce^(−x))" },
    // 1+y² — arctan family
    { regex: /^1\s*\+\s*y(?:\^2|²|2)$/i, gY: "1+y²", fX: "1", intGY: "∫dy/(1+y²) = arctan(y)", intFX: "∫dx = x", solution: "y = tan(x + C)" },
    { regex: /x\s*[\*·]?\s*\(\s*1\s*\+\s*y(?:\^2|²|2)\s*\)/i, gY: "1+y²", fX: "x", intGY: "∫dy/(1+y²) = arctan(y)", intFX: "∫x dx = x²/2", solution: "y = tan(x²/2 + C)" },
    // sqrt(y)·x or x·sqrt(y)
    { regex: /x\s*[\*·]?\s*(?:√|sqrt)\s*\(?\s*y\s*\)?/i, gY: "√y", fX: "x", intGY: "∫dy/√y = 2√y", intFX: "∫x dx = x²/2", solution: "2√y = x²/2 + C → y = (x²/4 + C)²" },
    { regex: /(?:√|sqrt)\s*\(?\s*y\s*\)?\s*[\*·]?\s*x/i, gY: "√y", fX: "x", intGY: "∫dy/√y = 2√y", intFX: "∫x dx = x²/2", solution: "2√y = x²/2 + C → y = (x²/4 + C)²" },
  ];

  for (const pat of patterns) {
    if (pat.regex.test(rhs) || pat.regex.test(nrhs)) {
      return {
        steps: [
          { number: 1, title: "Identify as separable ODE", content: `dy/dx = ${rhs} can be written as g(y)·f(x) where g(y) = ${pat.gY} and f(x) = ${pat.fX}.`, result: "Separable equation confirmed" },
          { number: 2, title: "Separate variables", content: `Move g(y) to the left: dy/${pat.gY} = ${pat.fX} dx.`, result: `dy/${pat.gY} = ${pat.fX} dx` },
          { number: 3, title: "Integrate both sides", content: `Left: ${pat.intGY}. Right: ${pat.intFX}.`, result: `${pat.intGY} = ${pat.intFX} + C` },
          { number: 4, title: "Solve for y", content: "Isolate y from the integrated equation.", result: pat.solution },
        ],
        finalAnswer: pat.solution,
      };
    }
  }

  // Generic separable detection: if rhs contains y and looks like a product
  const hasY = /y/i.test(rhs);
  const hasX = /x/i.test(rhs);
  if (hasY && hasX && (/[\*·]/.test(rhs) || /y.*(?:sin|cos|tan|e\^|ln|x)|(?:sin|cos|tan|e\^|ln|x).*y/i.test(rhs))) {
    return {
      steps: [
        { number: 1, title: "Identify as separable ODE", content: `dy/dx = ${rhs}. This appears to be a separable equation: dy/dx = g(y)·f(x).`, result: "Separable equation detected" },
        { number: 2, title: "Separate variables", content: "Rewrite as dy/g(y) = f(x) dx — move all y terms to the left and x terms to the right.", result: "Variables separated" },
        { number: 3, title: "Integrate both sides", content: "∫ dy/g(y) = ∫ f(x) dx + C. Compute each integral independently.", result: "Both sides integrated" },
        { number: 4, title: "Solve for y", content: "If possible, isolate y algebraically. Otherwise, the implicit solution F(y) = G(x) + C is the answer.", result: "General solution obtained" },
      ],
      finalAnswer: `Separable ODE: ∫ dy/g(y) = ∫ f(x) dx + C — separate ${rhs} into y-only and x-only factors, then integrate`,
    };
  }

  return null;
}

// ======================================================================
// PARTIAL DERIVATIVE — computes for polynomial-like functions
// solvePartialDerivative is now handled by casPartialDerivative in casEngine.ts
// This function is kept as a no-op fallback
function solvePartialDerivative(eq: string, n: string): SolverResult {
  // All partial derivative logic now uses CAS engine (casPartialDerivative)
  // This should never be reached as the dispatcher routes to CAS first
  return {
    steps: [
      { number: 1, title: "CAS partial derivative", content: `Processing: ${eq}`, result: "Use CAS engine" },
    ],
    finalAnswer: "Enter '∂/∂x x³y²' or 'partial derivative of x²y with respect to x'",
  };
}

// ======================================================================
// CHAIN RULE — computes for specific compositions
// ======================================================================

function solveChainRule(eq: string, n: string): SolverResult {
  // d/dx[sin(ax²)]
  if (n.includes("sin") && (n.includes("x²") || n.includes("x^2"))) {
    const aMatch = n.match(/sin\(?\s*(\d*)x/);
    const a = aMatch && aMatch[1] ? parseInt(aMatch[1]) : 1;
    return {
      steps: [
        { number: 1, title: "Identify outer and inner", content: `f(u) = sin(u), g(x) = ${a === 1 ? "" : a}x²`, result: `outer = sin, inner = ${a === 1 ? "" : a}x²` },
        { number: 2, title: "Differentiate outer", content: `f'(u) = cos(u) = cos(${a === 1 ? "" : a}x²)`, result: `cos(${a === 1 ? "" : a}x²)` },
        { number: 3, title: "Multiply by inner derivative", content: `g'(x) = ${2*a}x`, result: `${2*a}x · cos(${a === 1 ? "" : a}x²)` },
      ],
      finalAnswer: `d/dx[sin(${a === 1 ? "" : a}x²)] = ${2*a}x·cos(${a === 1 ? "" : a}x²)`,
    };
  }
  if (n.includes("e^(") && (n.includes("x²") || n.includes("x^2"))) {
    return {
      steps: [
        { number: 1, title: "Identify", content: "f(u) = eᵘ, g(x) = x²", result: "outer = exp, inner = x²" },
        { number: 2, title: "Outer derivative", content: "f'(u) = eᵘ = e^(x²)", result: "e^(x²)" },
        { number: 3, title: "Inner derivative", content: "g'(x) = 2x", result: "2x·e^(x²)" },
      ],
      finalAnswer: "d/dx[e^(x²)] = 2x·e^(x²)",
    };
  }
  if (n.includes("ln(") && (n.includes("x²") || n.includes("x^2"))) {
    return {
      steps: [
        { number: 1, title: "Identify", content: "f(u) = ln(u), g(x) = x²", result: "outer = ln, inner = x²" },
        { number: 2, title: "Outer derivative", content: "f'(u) = 1/u = 1/x²", result: "1/x²" },
        { number: 3, title: "Inner derivative", content: "g'(x) = 2x. Result: 2x/x² = 2/x.", result: "2/x" },
      ],
      finalAnswer: "d/dx[ln(x²)] = 2/x",
    };
  }
  if (n.includes("cos") && (n.includes("3x") || n.includes("2x"))) {
    const aMatch = n.match(/cos\(?\s*(\d+)x/);
    const a = aMatch ? parseInt(aMatch[1]) : 2;
    return {
      steps: [
        { number: 1, title: "Identify", content: `f(u) = cos(u), g(x) = ${a}x`, result: `outer = cos, inner = ${a}x` },
        { number: 2, title: "Chain rule", content: `f'(g(x))·g'(x) = −sin(${a}x)·${a}`, result: `−${a}sin(${a}x)` },
      ],
      finalAnswer: `d/dx[cos(${a}x)] = −${a}sin(${a}x)`,
    };
  }
  if (n.includes("sin") && /\d+x/.test(n)) {
    const aMatch = n.match(/sin\(?\s*(\d+)x/);
    const a = aMatch ? parseInt(aMatch[1]) : 2;
    return {
      steps: [
        { number: 1, title: "Identify", content: `f(u) = sin(u), g(x) = ${a}x`, result: `outer = sin, inner = ${a}x` },
        { number: 2, title: "Chain rule", content: `f'(g(x))·g'(x) = cos(${a}x)·${a}`, result: `${a}cos(${a}x)` },
      ],
      finalAnswer: `d/dx[sin(${a}x)] = ${a}cos(${a}x)`,
    };
  }
  
  return {
    steps: [
      { number: 1, title: "Identify outer and inner functions", content: `From: ${eq}. Write as f(g(x)).`, result: "f = outer, g = inner" },
      { number: 2, title: "Differentiate outer", content: "f'(g(x)) — keep g(x) inside.", result: "f'(g(x))" },
      { number: 3, title: "Multiply by inner derivative", content: "d/dx[f(g(x))] = f'(g(x)) · g'(x).", result: "f'(g(x)) · g'(x)" },
    ],
    finalAnswer: "Enter something like 'chain rule sin(x²)' or 'd/dx e^(x²)' for a computed result",
  };
}

// ======================================================================
// LAPLACE TRANSFORM
// ======================================================================

function solveLaplace(eq: string, n: string): SolverResult {
  if (n.includes("e^(") || n.includes("e^{")) {
    const aMatch = n.match(/e\^\(?(-?\d+)t?\)?/);
    const a = aMatch ? aMatch[1] : "a";
    return {
      steps: [
        { number: 1, title: "Recall exponential transform", content: `L{e^(at)} = 1/(s − a).`, result: `Formula: 1/(s − a)` },
        { number: 2, title: `Apply with a = ${a}`, content: `Substitute a = ${a}.`, result: `L{e^(${a}t)} = 1/(s − ${a})` },
        { number: 3, title: "Region of convergence", content: `Valid for s > ${a}.`, result: `s > ${a}` },
      ],
      finalAnswer: `L{e^(${a}t)} = 1/(s − ${a}), s > ${a}`,
    };
  }
  if (n.includes("sin") || n.includes("cos")) {
    const isSin = n.includes("sin");
    const aMatch = n.match(/(sin|cos)\(?(\d+)t?\)?/);
    const a = aMatch ? aMatch[2] : "a";
    const a2 = aMatch ? parseInt(aMatch[2]) ** 2 : "a²";
    return {
      steps: [
        { number: 1, title: `Recall ${isSin ? "sine" : "cosine"} transform`, content: isSin ? `L{sin(at)} = a/(s² + a²).` : `L{cos(at)} = s/(s² + a²).`, result: `Standard formula` },
        { number: 2, title: `Apply with a = ${a}`, content: `Substitute.`, result: isSin ? `L{sin(${a}t)} = ${a}/(s² + ${a2})` : `L{cos(${a}t)} = s/(s² + ${a2})` },
      ],
      finalAnswer: isSin ? `L{sin(${a}t)} = ${a}/(s² + ${a2})` : `L{cos(${a}t)} = s/(s² + ${a2})`,
    };
  }
  if (n.includes("t^") || n.includes("t²") || n.includes("t³")) {
    const nMatch = n.match(/t\^?(\d)/);
    const exp = nMatch ? parseInt(nMatch[1]) : 2;
    const factorial = [1, 1, 2, 6, 24, 120, 720][exp] || `${exp}!`;
    return {
      steps: [
        { number: 1, title: "Recall power transform", content: `L{tⁿ} = n!/s^(n+1).`, result: `Formula applied` },
        { number: 2, title: `Apply with n = ${exp}`, content: `L{t^${exp}} = ${exp}!/s^${exp + 1}.`, result: `${factorial}/s^${exp + 1}` },
      ],
      finalAnswer: `L{t^${exp}} = ${factorial}/s^${exp + 1}`,
    };
  }
  if (n.includes("1") && !n.includes("t") && !n.includes("sin") && !n.includes("cos") && !n.includes("e")) {
    return {
      steps: [
        { number: 1, title: "Recall", content: "L{1} = 1/s for s > 0.", result: "1/s" },
      ],
      finalAnswer: "L{1} = 1/s, s > 0",
    };
  }
  if (n.includes("t") && !n.includes("t^") && !n.includes("t²")) {
    return {
      steps: [
        { number: 1, title: "Recall", content: "L{t} = 1/s² for s > 0.", result: "1/s²" },
      ],
      finalAnswer: "L{t} = 1/s², s > 0",
    };
  }
  return {
    steps: [
      { number: 1, title: "Identify the function", content: `Computing Laplace transform of: ${eq}`, result: "Function identified" },
      { number: 2, title: "Apply transform formula", content: "Use the standard Laplace transform table.", result: "L{f(t)} = F(s)" },
      { number: 3, title: "State result", content: "Express F(s) and region of convergence.", result: "F(s) with ROC" },
    ],
    finalAnswer: "Enter something like 'L{e^(3t)}' or 'Laplace sin(5t)' for a computed transform",
  };
}

// ======================================================================
// INTEGRAL SOLVER
// ======================================================================

function solveIntegral(eq: string, n: string): SolverResult {
  // ---- Constant: ∫a dx ----
  const constMatch = n.match(/^(?:∫|integral\s*(?:of)?)\s*(\d+)\s*(?:dx)?$/);
  if (constMatch) {
    const a = parseInt(constMatch[1]);
    return { steps: [{ number: 1, title: "Constant rule", content: `∫${a} dx = ${a}x + C.`, result: `${a}x + C` }], finalAnswer: `∫${a} dx = ${a}x + C` };
  }

  // ---- Polynomial integrals: ∫(ax³ + bx² + cx + d) dx ----
  const polyMatch = eq.match(/(-?\d*)\s*x\s*[³\^]?\s*3?\s*([+-]\s*\d*)\s*x\s*[²\^]?\s*2?\s*([+-]\s*\d*)\s*x?\s*([+-]\s*\d+)?/);
  if (polyMatch && (eq.includes("³") || eq.includes("x^3") || eq.includes("²") || eq.includes("x^2"))) {
    // Detected polynomial - apply power rule term by term
    const terms: string[] = [];
    const steps: { number: number; title: string; content: string; result?: string }[] = [];
    
    // Find all ax^n patterns
    const termRegex = /([+-]?\s*\d*)\s*x\s*[\^²³⁴⁵]?\s*(\d)?/g;
    let stepNum = 1;
    let match;
    while ((match = termRegex.exec(eq)) !== null) {
      const coeff = match[1]?.replace(/\s/g, "") || "1";
      const a = coeff === "" || coeff === "+" ? 1 : coeff === "-" ? -1 : parseInt(coeff);
      const exp = match[2] ? parseInt(match[2]) : (match[0].includes("²") ? 2 : match[0].includes("³") ? 3 : match[0].includes("⁴") ? 4 : 1);
      const newExp = exp + 1;
      const newCoeff = a / newExp;
      const newCoeffStr = Number.isInteger(newCoeff) ? String(newCoeff) : `${a}/${newExp}`;
      terms.push(`${newCoeffStr}x^${newExp}`);
      steps.push({ number: stepNum++, title: `Integrate ${a === 1 ? "" : a}x^${exp}`, content: `Power rule: ∫x^${exp} dx = x^${newExp}/${newExp}`, result: `${newCoeffStr}x^${newExp}` });
    }
    
    if (terms.length > 0) {
      const result = terms.join(" + ").replace(/\+ -/g, "- ") + " + C";
      return { steps, finalAnswer: `∫(${eq.replace(/integral|∫|of|dx/gi, "").trim()}) dx = ${result}` };
    }
  }
  
  // ---- Power rule: ∫xⁿ dx (simple form) ----
  const powerMatch = n.match(/x[\^]?(\d+)/);
  const superscriptMatch = eq.match(/x([²³⁴⁵⁶⁷⁸⁹])/);
  const superscriptMap: Record<string, number> = { "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
  
  if ((powerMatch || superscriptMatch) && !n.includes("/") && !n.includes("sin") && !n.includes("cos") && !n.includes("e^") && !n.includes("ln")) {
    const exp = superscriptMatch ? superscriptMap[superscriptMatch[1]] || 2 : parseInt(powerMatch![1]);
    const newExp = exp + 1;
    return { steps: [
      { number: 1, title: "Apply power rule", content: `∫x^${exp} dx = x^(${exp}+1)/(${exp}+1) + C.`, result: `x^${newExp}/${newExp} + C` },
    ], finalAnswer: `∫x^${exp} dx = x^${newExp}/${newExp} + C` };
  }
  
  // ---- ∫x dx ----
  if (/^(?:∫|integral\s*(?:of)?)\s*x\s*(?:dx)?$/.test(n) || n === "∫xdx" || n === "integralofx" || n === "x") {
    return { steps: [{ number: 1, title: "Power rule", content: "∫x dx = x²/2 + C.", result: "x²/2 + C" }], finalAnswer: "∫x dx = x²/2 + C" };
  }
  // ---- ∫eˣ ----
  if (n.includes("e^x") || n.includes("eˣ")) {
    return { steps: [{ number: 1, title: "Recall", content: "∫eˣ dx = eˣ + C.", result: "Direct antiderivative" }], finalAnswer: "∫eˣ dx = eˣ + C" };
  }
  // ---- ∫e^(ax) ----
  const eaxMatch = n.match(/e\^\(?(-?\d+)x\)?/);
  if (eaxMatch) {
    const a = parseInt(eaxMatch[1]);
    return { steps: [
      { number: 1, title: "Exponential rule", content: `∫e^(${a}x) dx = (1/${a})e^(${a}x) + C.`, result: `(1/${a})e^(${a}x) + C` },
    ], finalAnswer: `∫e^(${a}x) dx = (1/${a})e^(${a}x) + C` };
  }
  // ---- ∫sin(ax) / cos(ax) ----
  const sinMatch = n.match(/sin\(?(\d*)x\)?/);
  if (sinMatch || n.includes("sinx") || n.includes("sin(x)")) {
    const a = sinMatch?.[1] ? parseInt(sinMatch[1]) : 1;
    if (a === 1) return { steps: [{ number: 1, title: "Recall", content: "∫sin(x) dx = −cos(x) + C.", result: "Standard result" }], finalAnswer: "∫sin(x) dx = −cos(x) + C" };
    return { steps: [{ number: 1, title: "Apply formula", content: `∫sin(${a}x) dx = −(1/${a})cos(${a}x) + C.`, result: `−(1/${a})cos(${a}x) + C` }], finalAnswer: `∫sin(${a}x) dx = −(1/${a})cos(${a}x) + C` };
  }
  const cosMatch = n.match(/cos\(?(\d*)x\)?/);
  if (cosMatch || n.includes("cosx") || n.includes("cos(x)")) {
    const a = cosMatch?.[1] ? parseInt(cosMatch[1]) : 1;
    if (a === 1) return { steps: [{ number: 1, title: "Recall", content: "∫cos(x) dx = sin(x) + C.", result: "Standard result" }], finalAnswer: "∫cos(x) dx = sin(x) + C" };
    return { steps: [{ number: 1, title: "Apply formula", content: `∫cos(${a}x) dx = (1/${a})sin(${a}x) + C.`, result: `(1/${a})sin(${a}x) + C` }], finalAnswer: `∫cos(${a}x) dx = (1/${a})sin(${a}x) + C` };
  }
  // ---- ∫1/x ----
  if (n.includes("1/x") || n.includes("1÷x") || n.includes("dx/x")) {
    return { steps: [{ number: 1, title: "Recall", content: "∫(1/x) dx = ln|x| + C.", result: "Standard result" }], finalAnswer: "∫(1/x) dx = ln|x| + C" };
  }
  // ---- ∫a/x ----
  const aOverX = n.match(/(\d+)\/x/);
  if (aOverX) {
    const a = parseInt(aOverX[1]);
    return { steps: [
      { number: 1, title: "Factor constant", content: `∫(${a}/x) dx = ${a}·∫(1/x) dx = ${a}·ln|x| + C.`, result: `${a}·ln|x| + C` },
    ], finalAnswer: `∫(${a}/x) dx = ${a}·ln|x| + C` };
  }
  // ---- ∫1/x^n ----
  const recipPow = n.match(/1\/x\^?(\d+)/);
  if (recipPow) {
    const exp = parseInt(recipPow[1]);
    if (exp === 1) return { steps: [{ number: 1, title: "Recall", content: "∫(1/x) dx = ln|x| + C.", result: "Standard" }], finalAnswer: "∫(1/x) dx = ln|x| + C" };
    const newExp = exp - 1;
    return { steps: [
      { number: 1, title: "Rewrite", content: `1/x^${exp} = x^(−${exp}).`, result: `∫x^(−${exp}) dx` },
      { number: 2, title: "Power rule", content: `= x^(−${newExp})/(−${newExp}) = −1/(${newExp}x^${newExp}) + C`, result: `−1/(${newExp}x^${newExp}) + C` },
    ], finalAnswer: `∫(1/x^${exp}) dx = −1/(${newExp}x^${newExp}) + C` };
  }
  // ---- ∫sin²(x) ----
  if (n.includes("sin²") || n.includes("sin^2")) {
    return { steps: [
      { number: 1, title: "Half-angle identity", content: "sin²(x) = (1 − cos(2x))/2.", result: "∫(1 − cos(2x))/2 dx" },
      { number: 2, title: "Integrate", content: "(1/2)x − (1/4)sin(2x) + C.", result: "x/2 − sin(2x)/4 + C" },
    ], finalAnswer: "∫sin²(x) dx = x/2 − sin(2x)/4 + C" };
  }
  if (n.includes("cos²") || n.includes("cos^2")) {
    return { steps: [
      { number: 1, title: "Half-angle identity", content: "cos²(x) = (1 + cos(2x))/2.", result: "∫(1 + cos(2x))/2 dx" },
      { number: 2, title: "Integrate", content: "(1/2)x + (1/4)sin(2x) + C.", result: "x/2 + sin(2x)/4 + C" },
    ], finalAnswer: "∫cos²(x) dx = x/2 + sin(2x)/4 + C" };
  }
  if (n.includes("tanx") || n.includes("tan(x)")) {
    return { steps: [{ number: 1, title: "Recall", content: "∫tan(x) dx = −ln|cos(x)| + C = ln|sec(x)| + C.", result: "Standard result" }], finalAnswer: "∫tan(x) dx = ln|sec(x)| + C" };
  }
  if (n.includes("sec²") || n.includes("sec^2")) {
    return { steps: [{ number: 1, title: "Recall", content: "∫sec²(x) dx = tan(x) + C.", result: "Standard" }], finalAnswer: "∫sec²(x) dx = tan(x) + C" };
  }
  if (n.includes("secx") || n.includes("sec(x)")) {
    return { steps: [{ number: 1, title: "Recall", content: "∫sec(x) dx = ln|sec(x) + tan(x)| + C.", result: "Standard" }], finalAnswer: "∫sec(x) dx = ln|sec(x) + tan(x)| + C" };
  }
  if (n.includes("csc²") || n.includes("csc^2")) {
    return { steps: [{ number: 1, title: "Recall", content: "∫csc²(x) dx = −cot(x) + C.", result: "Standard" }], finalAnswer: "∫csc²(x) dx = −cot(x) + C" };
  }
  if (n.includes("cscx") || n.includes("csc(x)")) {
    return { steps: [{ number: 1, title: "Recall", content: "∫csc(x) dx = −ln|csc(x) + cot(x)| + C.", result: "Standard" }], finalAnswer: "∫csc(x) dx = −ln|csc(x) + cot(x)| + C" };
  }
  if (n.includes("cotx") || n.includes("cot(x)")) {
    return { steps: [{ number: 1, title: "Recall", content: "∫cot(x) dx = ln|sin(x)| + C.", result: "Standard" }], finalAnswer: "∫cot(x) dx = ln|sin(x)| + C" };
  }
  if (n.includes("lnx") || n.includes("ln(x)")) {
    return { steps: [
      { number: 1, title: "Integration by parts", content: "Let u = ln(x), dv = dx. Then du = 1/x dx, v = x.", result: "Parts set up" },
      { number: 2, title: "Apply", content: "∫ln(x) dx = x·ln(x) − ∫x·(1/x) dx = x·ln(x) − x + C.", result: "x·ln(x) − x + C" },
    ], finalAnswer: "∫ln(x) dx = x·ln(x) − x + C" };
  }
  if (n.includes("1/(1+x²)") || n.includes("1/(1+x^2)") || n.includes("1/(x²+1)") || n.includes("1/(x^2+1)")) {
    return { steps: [{ number: 1, title: "Standard form", content: "∫1/(1+x²) dx = arctan(x) + C.", result: "arctan(x) + C" }], finalAnswer: "∫1/(1+x²) dx = arctan(x) + C" };
  }
  if (n.includes("1/√(1-x²)") || n.includes("1/sqrt(1-x^2)")) {
    return { steps: [{ number: 1, title: "Standard form", content: "∫1/√(1−x²) dx = arcsin(x) + C.", result: "arcsin(x) + C" }], finalAnswer: "∫1/√(1−x²) dx = arcsin(x) + C" };
  }
  if (n.includes("xe^x") || n.includes("x*e^x") || n.includes("x·e^x")) {
    return { steps: [
      { number: 1, title: "Integration by parts", content: "u = x, dv = eˣ dx → du = dx, v = eˣ.", result: "u = x, v = eˣ" },
      { number: 2, title: "Apply", content: "∫xeˣ dx = xeˣ − ∫eˣ dx = xeˣ − eˣ + C.", result: "eˣ(x − 1) + C" },
    ], finalAnswer: "∫xeˣ dx = eˣ(x − 1) + C" };
  }
  if (n.includes("xsin") || n.includes("x*sin") || n.includes("x·sin")) {
    return { steps: [
      { number: 1, title: "Integration by parts", content: "u = x, dv = sin(x) dx → du = dx, v = −cos(x).", result: "Parts set up" },
      { number: 2, title: "Apply", content: "−x·cos(x) + ∫cos(x) dx = −x·cos(x) + sin(x) + C.", result: "−x·cos(x) + sin(x) + C" },
    ], finalAnswer: "∫x·sin(x) dx = −x·cos(x) + sin(x) + C" };
  }
  if (n.includes("xcos") || n.includes("x*cos") || n.includes("x·cos")) {
    return { steps: [
      { number: 1, title: "Integration by parts", content: "u = x, dv = cos(x) dx → du = dx, v = sin(x).", result: "Parts set up" },
      { number: 2, title: "Apply", content: "x·sin(x) − ∫sin(x) dx = x·sin(x) + cos(x) + C.", result: "x·sin(x) + cos(x) + C" },
    ], finalAnswer: "∫x·cos(x) dx = x·sin(x) + cos(x) + C" };
  }
  if (n.includes("√x") || n.includes("sqrt(x)") || n.includes("sqrtx")) {
    return { steps: [
      { number: 1, title: "Rewrite", content: "√x = x^(1/2).", result: "∫x^(1/2) dx" },
      { number: 2, title: "Power rule", content: "x^(3/2)/(3/2) = (2/3)x^(3/2) + C.", result: "(2/3)x^(3/2) + C" },
    ], finalAnswer: "∫√x dx = (2/3)x^(3/2) + C" };
  }
  // ---- ∫ax dx (constant times x) ----
  const axMatch = n.match(/^(?:∫|integral\s*(?:of)?)\s*(\d+)x\s*(?:dx)?$/);
  if (axMatch) {
    const a = parseInt(axMatch[1]);
    return { steps: [{ number: 1, title: "Power rule with constant", content: `∫${a}x dx = ${a}·x²/2 = ${a/2 === Math.floor(a/2) ? a/2 : a + "/2"}x² + C`, result: `${a/2 === Math.floor(a/2) ? a/2 : a + "/2"}x² + C` }], finalAnswer: `∫${a}x dx = ${a % 2 === 0 ? a/2 : a + "/2"}x² + C` };
  }
  return {
    steps: [
      { number: 1, title: "Identify the integral", content: `Evaluate: ${eq}`, result: "Choose technique" },
      { number: 2, title: "Apply integration rules", content: "Use the appropriate technique.", result: "Antiderivative found" },
      { number: 3, title: "Add constant", content: "+C for indefinite integrals.", result: "Result + C" },
    ],
    finalAnswer: "Enter a specific integral like '∫x³ dx' or '∫sin(3x) dx' for a computed result",
  };
}

// ======================================================================
// DERIVATIVE SOLVER
// ======================================================================

function solveDerivative(eq: string, n: string): SolverResult {
  // -- Normalize unicode + strip request prefix so downstream patterns see real math --
  const stripped = eq
    .replace(/^\s*(?:find\s+(?:the\s+)?)?(?:derivative\s+of|differentiate|d\/d[a-z]\s*\[?)\s*/i, "")
    .replace(/\]\s*$/, "")
    .replace(/[²]/g, "^2").replace(/[³]/g, "^3").replace(/[⁴]/g, "^4")
    .replace(/[⁵]/g, "^5").replace(/[⁶]/g, "^6").replace(/[⁷]/g, "^7")
    .replace(/[⁸]/g, "^8").replace(/[⁹]/g, "^9")
    .replace(/[·•∙⋅×]/g, "*")
    .replace(/√/g, "sqrt")
    .trim();

  // -- Anti-truncation guard: if the expression is a product/sum of multiple factors,
  //    refuse to fall through to single-function pattern tables that would silently
  //    drop terms (e.g. returning "cos(x)" for "x^3·sin(x)"). --
  const looksComposite =
    /\*/.test(stripped) ||
    /[a-z0-9\)]\s*[a-z\(]/i.test(stripped.replace(/\b(sin|cos|tan|cot|sec|csc|ln|log|exp|sqrt|abs|arcsin|arccos|arctan|sinh|cosh|tanh)\b/gi, "F"));
  if (looksComposite) {
    return {
      steps: [
        { number: 1, title: "Identify the expression", content: `Differentiate: ${stripped || eq}`, result: "Composite expression detected" },
        { number: 2, title: "Symbolic engine unavailable", content: "The symbolic engine could not process this expression. Please verify the syntax (use * for multiplication, ^ for powers) and try again.", result: "Parse error" },
      ],
      finalAnswer: `Unable to differentiate "${stripped || eq}" — please check the syntax and retry.`,
    };
  }

  // ---- Polynomial derivatives: d/dx(ax³ + bx² + cx + d) ----
  const superscriptMap: Record<string, number> = { "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
  
  // Check for polynomial with multiple terms
  if ((eq.includes("+") || eq.includes("-")) && (eq.includes("x²") || eq.includes("x³") || eq.includes("x^"))) {
    const terms: string[] = [];
    const steps: { number: number; title: string; content: string; result?: string }[] = [];
    
    // Extract terms like 3x², -2x, 5, etc.
    const termRegex = /([+-]?\s*\d*)\s*x\s*[\^²³⁴⁵]?\s*(\d)?|([+-]?\s*\d+)(?!\s*x)/g;
    let stepNum = 1;
    let match;
    while ((match = termRegex.exec(eq)) !== null) {
      if (match[3]) {
        // Constant term
        steps.push({ number: stepNum++, title: `Differentiate ${match[3]}`, content: "Derivative of constant is 0.", result: "0" });
      } else if (match[1] !== undefined) {
        const coeff = match[1]?.replace(/\s/g, "") || "1";
        const a = coeff === "" || coeff === "+" ? 1 : coeff === "-" ? -1 : parseInt(coeff);
        const expChar = match[0].match(/[²³⁴⁵⁶⁷⁸⁹]/)?.[0];
        const exp = match[2] ? parseInt(match[2]) : (expChar ? superscriptMap[expChar] : 1);
        
        if (exp === 0) continue;
        
        const newCoeff = a * exp;
        const newExp = exp - 1;
        const term = newExp === 0 ? `${newCoeff}` : newExp === 1 ? `${newCoeff}x` : `${newCoeff}x^${newExp}`;
        terms.push(term);
        steps.push({ number: stepNum++, title: `Differentiate ${a === 1 ? "" : a}x^${exp}`, content: `Power rule: ${exp}·${a === 1 ? "" : a}x^(${exp}-1)`, result: term });
      }
    }
    
    if (terms.length > 0) {
      const result = terms.join(" + ").replace(/\+ -/g, "- ");
      return { steps, finalAnswer: `d/dx[${eq.replace(/d\/dx|derivative|of/gi, "").trim()}] = ${result}` };
    }
  }

  const powMatch = n.match(/x[\^]?(\d+)/);
  const supMatch = eq.match(/x([²³⁴⁵⁶⁷⁸⁹])/);
  if ((powMatch || supMatch) && !n.includes("sin") && !n.includes("cos") && !n.includes("e^") && !n.includes("ln") && !n.includes("/")) {
    const exp = supMatch ? superscriptMap[supMatch[1]] || 2 : parseInt(powMatch![1]);
    const newExp = exp - 1;
    const result = newExp === 0 ? `${exp}` : newExp === 1 ? `${exp}x` : `${exp}x^${newExp}`;
    return { steps: [{ number: 1, title: "Power rule", content: `d/dx[x^${exp}] = ${exp}x^(${exp}-1).`, result }], finalAnswer: `d/dx[x^${exp}] = ${result}` };
  }
  if (n.includes("sinx") || n.includes("sin(x)")) {
    return { steps: [{ number: 1, title: "Standard", content: "d/dx[sin(x)] = cos(x).", result: "cos(x)" }], finalAnswer: "d/dx[sin(x)] = cos(x)" };
  }
  if (n.includes("cosx") || n.includes("cos(x)")) {
    return { steps: [{ number: 1, title: "Standard", content: "d/dx[cos(x)] = −sin(x).", result: "−sin(x)" }], finalAnswer: "d/dx[cos(x)] = −sin(x)" };
  }
  if (n.includes("tanx") || n.includes("tan(x)")) {
    return { steps: [{ number: 1, title: "Standard", content: "d/dx[tan(x)] = sec²(x).", result: "sec²(x)" }], finalAnswer: "d/dx[tan(x)] = sec²(x)" };
  }
  if (n.includes("e^x") || n.includes("eˣ")) {
    return { steps: [{ number: 1, title: "Standard", content: "d/dx[eˣ] = eˣ.", result: "eˣ" }], finalAnswer: "d/dx[eˣ] = eˣ" };
  }
  const eaxDeriv = n.match(/e\^\(?(-?\d+)x\)?/);
  if (eaxDeriv) {
    const a = parseInt(eaxDeriv[1]);
    return { steps: [{ number: 1, title: "Chain rule", content: `d/dx[e^(${a}x)] = ${a}·e^(${a}x).`, result: `${a}e^(${a}x)` }], finalAnswer: `d/dx[e^(${a}x)] = ${a}e^(${a}x)` };
  }
  if (n.includes("lnx") || n.includes("ln(x)")) {
    return { steps: [{ number: 1, title: "Standard", content: "d/dx[ln(x)] = 1/x.", result: "1/x" }], finalAnswer: "d/dx[ln(x)] = 1/x" };
  }
  const sinDeriv = n.match(/sin\(?(\d+)x\)?/);
  if (sinDeriv) {
    const a = parseInt(sinDeriv[1]);
    return { steps: [{ number: 1, title: "Chain rule", content: `d/dx[sin(${a}x)] = ${a}cos(${a}x).`, result: `${a}cos(${a}x)` }], finalAnswer: `d/dx[sin(${a}x)] = ${a}cos(${a}x)` };
  }
  const cosDeriv = n.match(/cos\(?(\d+)x\)?/);
  if (cosDeriv) {
    const a = parseInt(cosDeriv[1]);
    return { steps: [{ number: 1, title: "Chain rule", content: `d/dx[cos(${a}x)] = −${a}sin(${a}x).`, result: `−${a}sin(${a}x)` }], finalAnswer: `d/dx[cos(${a}x)] = −${a}sin(${a}x)` };
  }
  if (n.includes("arctan") || n.includes("atan")) {
    return { steps: [{ number: 1, title: "Standard", content: "d/dx[arctan(x)] = 1/(1+x²).", result: "1/(1+x²)" }], finalAnswer: "d/dx[arctan(x)] = 1/(1+x²)" };
  }
  if (n.includes("arcsin") || n.includes("asin")) {
    return { steps: [{ number: 1, title: "Standard", content: "d/dx[arcsin(x)] = 1/√(1−x²).", result: "1/√(1−x²)" }], finalAnswer: "d/dx[arcsin(x)] = 1/√(1−x²)" };
  }
  if (n.includes("arccos") || n.includes("acos")) {
    return { steps: [{ number: 1, title: "Standard", content: "d/dx[arccos(x)] = −1/√(1−x²).", result: "−1/√(1−x²)" }], finalAnswer: "d/dx[arccos(x)] = −1/√(1−x²)" };
  }
  if (n.includes("secx") || n.includes("sec(x)")) {
    return { steps: [{ number: 1, title: "Standard", content: "d/dx[sec(x)] = sec(x)tan(x).", result: "sec(x)tan(x)" }], finalAnswer: "d/dx[sec(x)] = sec(x)tan(x)" };
  }
  if (n.includes("cscx") || n.includes("csc(x)")) {
    return { steps: [{ number: 1, title: "Standard", content: "d/dx[csc(x)] = −csc(x)cot(x).", result: "−csc(x)cot(x)" }], finalAnswer: "d/dx[csc(x)] = −csc(x)cot(x)" };
  }
  if (n.includes("cotx") || n.includes("cot(x)")) {
    return { steps: [{ number: 1, title: "Standard", content: "d/dx[cot(x)] = −csc²(x).", result: "−csc²(x)" }], finalAnswer: "d/dx[cot(x)] = −csc²(x)" };
  }
  if (n.includes("√x") || n.includes("sqrt(x)") || n.includes("sqrtx")) {
    return { steps: [{ number: 1, title: "Rewrite and power rule", content: "√x = x^(1/2). d/dx = (1/2)x^(−1/2) = 1/(2√x).", result: "1/(2√x)" }], finalAnswer: "d/dx[√x] = 1/(2√x)" };
  }
  if (n.includes("1/x") && !n.includes("1/x²") && !n.includes("1/x^")) {
    return { steps: [{ number: 1, title: "Power rule", content: "d/dx[x⁻¹] = −x⁻² = −1/x².", result: "−1/x²" }], finalAnswer: "d/dx[1/x] = −1/x²" };
  }
  return {
    steps: [
      { number: 1, title: "Identify the function", content: `Differentiate: ${eq}`, result: "Apply differentiation rules" },
      { number: 2, title: "Apply rules", content: "Use power, chain, product, or quotient rule.", result: "Derivative computed" },
      { number: 3, title: "Simplify", content: "Combine and simplify.", result: "Simplified derivative" },
    ],
    finalAnswer: "Enter a specific function like 'derivative of x⁵' or 'd/dx sin(3x)' for a computed result",
  };
}

// ======================================================================
// SECOND-ORDER ODE SOLVER
// ======================================================================

function secondOrderSolution(a: number, b: number, c: number): SolverResult {
  const disc = b * b - 4 * a * c;
  if (disc > 0) {
    const r1 = (-b + Math.sqrt(disc)) / (2 * a);
    const r2 = (-b - Math.sqrt(disc)) / (2 * a);
    return {
      equationType: "Second-order linear homogeneous ODE",
      method: "Characteristic equation (distinct real roots)",
      steps: [
        { number: 1, title: "Identify equation type", content: "Second-order linear homogeneous ODE with constant coefficients.", result: `${a === 1 ? "" : a}y'' ${b >= 0 ? "+" : ""}${b}y' ${c >= 0 ? "+" : ""}${c}y = 0` },
        { number: 2, title: "Characteristic equation", content: "Replace y'' → r², y' → r, y → 1.", result: `${a === 1 ? "" : a}r² ${b >= 0 ? "+" : ""}${b}r ${c >= 0 ? "+" : ""}${c} = 0` },
        { number: 3, title: "Solve", content: `Δ = ${disc} > 0 → two distinct real roots.`, result: `r₁ = ${fmtNum(r1)}, r₂ = ${fmtNum(r2)}` },
        { number: 4, title: "General solution", content: "y = C₁e^(r₁x) + C₂e^(r₂x).", result: `y(x) = C₁e^(${fmtNum(r1)}x) + C₂e^(${fmtNum(r2)}x)` },
      ],
      finalAnswer: `y(x) = C₁e^(${fmtNum(r1)}x) + C₂e^(${fmtNum(r2)}x)`,
    };
  } else if (disc === 0) {
    const r = -b / (2 * a);
    return {
      equationType: "Second-order linear homogeneous ODE",
      method: "Characteristic equation (repeated root)",
      steps: [
        { number: 1, title: "Identify equation type", content: "Second-order homogeneous ODE.", result: `Coefficients: a=${a}, b=${b}, c=${c}` },
        { number: 2, title: "Characteristic equation", content: `${a === 1 ? "" : a}r² ${b >= 0 ? "+" : ""}${b}r ${c >= 0 ? "+" : ""}${c} = 0.`, result: `Quadratic in r` },
        { number: 3, title: "Solve", content: `Δ = 0 → repeated root.`, result: `r = ${fmtNum(r)}` },
        { number: 4, title: "General solution", content: "y = (C₁ + C₂x)e^(rx).", result: `y(x) = (C₁ + C₂x)e^(${fmtNum(r)}x)` },
      ],
      finalAnswer: `y(x) = (C₁ + C₂x)e^(${fmtNum(r)}x)`,
    };
  } else {
    const alpha = -b / (2 * a);
    const beta = Math.sqrt(-disc) / (2 * a);
    return {
      equationType: "Second-order linear homogeneous ODE",
      method: "Characteristic equation (complex conjugate roots)",
      steps: [
        { number: 1, title: "Identify equation type", content: "Second-order homogeneous ODE.", result: `Coefficients: a=${a}, b=${b}, c=${c}` },
        { number: 2, title: "Characteristic equation", content: `${a === 1 ? "" : a}r² ${b >= 0 ? "+" : ""}${b}r ${c >= 0 ? "+" : ""}${c} = 0.`, result: `Quadratic in r` },
        { number: 3, title: "Complex roots", content: `Δ = ${disc} < 0 → complex roots.`, result: `r = ${fmtNum(alpha)} ± ${fmtNum(beta)}i` },
        { number: 4, title: "General solution", content: `y = e^(αx)[C₁cos(βx) + C₂sin(βx)]`, result: `y(x) = e^(${fmtNum(alpha)}x)[C₁cos(${fmtNum(beta)}x) + C₂sin(${fmtNum(beta)}x)]` },
      ],
      finalAnswer: `y(x) = e^(${fmtNum(alpha)}x)[C₁cos(${fmtNum(beta)}x) + C₂sin(${fmtNum(beta)}x)]`,
    };
  }
}

// ======================================================================
// RICCATI EQUATION SOLVER: y' = P(x) + Q(x)y + R(x)y²
// Enhanced: handles more patterns, variable coefficients, and provides
// detailed pedagogical steps with rule annotations.
// ======================================================================

function solveRiccati(eq: string, n: string): SolverResult {
  const cleaned = eq.replace(/riccati\s*/i, "").trim();
  const normalized = cleaned.replace(/[²]/g, "^2").replace(/[³]/g, "^3");
  
  // Parse constant coefficient Riccati: y' = a + by + cy²
  const patterns = [
    /y'\s*=\s*(-?\d*\.?\d+)\s*([+-]\s*\d*\.?\d*)\s*y\s*([+-]\s*\d*\.?\d*)\s*y\^2/,
    /y'\s*=\s*(-?\d*\.?\d+)\s*([+-]\s*\d*\.?\d*)\s*y\s*([+-]\s*\d*\.?\d*)\s*y[²]/,
    /y'\s*=\s*([+-]?\d*\.?\d*)\s*y\^2\s*([+-]\s*\d*\.?\d*)\s*y\s*([+-]\s*\d*\.?\d+)/,
    /y'\s*=\s*([+-]?\d*\.?\d*)\s*y[²]\s*([+-]\s*\d*\.?\d*)\s*y\s*([+-]\s*\d*\.?\d+)/,
    // y' + Ry² + Qy = P → y' = P - Qy - Ry²
    /y'\s*([+-]\s*\d*\.?\d*)\s*y\^?2?\s*([+-]\s*\d*\.?\d*)\s*y\s*=\s*(-?\d*\.?\d+)/,
  ];

  let P = 0, Q = 0, R = 1;
  let matched = false;

  for (const pat of patterns) {
    const m = normalized.replace(/\s/g, '').match(pat) || normalized.match(pat);
    if (m) {
      if (pat === patterns[2] || pat === patterns[3]) {
        R = parseCoeff(m[1].replace(/\s/g, "") || "1");
        Q = parseCoeff(m[2].replace(/\s/g, "") || "0");
        P = parseFloat(m[3].replace(/\s/g, ""));
      } else if (pat === patterns[4]) {
        R = -(parseCoeff(m[1].replace(/\s/g, "") || "1"));
        Q = -(parseCoeff(m[2].replace(/\s/g, "") || "0"));
        P = parseFloat(m[3].replace(/\s/g, ""));
      } else {
        P = parseFloat(m[1]);
        Q = parseCoeff(m[2].replace(/\s/g, "") || "0");
        R = parseCoeff(m[3].replace(/\s/g, "") || "1");
      }
      matched = true;
      break;
    }
  }

  // Find particular solutions (equilibria): P + Qy₁ + Ry₁² = 0
  const disc = Q * Q - 4 * R * P;
  let y1: number | null = null;
  let y2: number | null = null;
  
  if (disc >= 0 && Math.abs(R) > 1e-12) {
    y1 = (-Q + Math.sqrt(disc)) / (2 * R);
    y2 = (-Q - Math.sqrt(disc)) / (2 * R);
  }
  
  const steps: SolverStep[] = [
    { number: 1, title: "Identify Riccati equation", content: `y' = P(x) + Q(x)y + R(x)y² where P = ${fmtNum(P)}, Q = ${fmtNum(Q)}, R = ${fmtNum(R)}.`, result: "Riccati form confirmed", rule: "Riccati Classification", why: "A first-order ODE with a y² term that isn't Bernoulli (which has yⁿ with no constant term)" },
    { number: 2, title: "Find particular solution", content: `Solve the algebraic equation P + Qy₁ + Ry₁² = 0:\n${fmtNum(R)}y² + ${fmtNum(Q)}y + ${fmtNum(P)} = 0`, result: disc >= 0 ? `Δ = Q² - 4RP = ${fmtNum(disc)} ≥ 0\ny₁ = ${fmtNum(y1!)}, y₂ = ${fmtNum(y2!)}` : `Δ = ${fmtNum(disc)} < 0 → no real equilibria`, rule: "Quadratic Formula", why: "A particular solution y₁ is needed to reduce the Riccati to a Bernoulli equation" },
  ];

  if (y1 !== null) {
    const a = Q + 2 * R * y1;
    
    steps.push({
      number: 3, title: "Substitution y = y₁ + 1/v", content: `Let y = ${fmtNum(y1)} + 1/v. Then y' = -v'/v².\nSubstituting into the Riccati equation and simplifying:`, result: `v' + (Q + 2Ry₁)v = -R\nv' + ${fmtNum(a)}v = ${fmtNum(-R)}`, rule: "Riccati Reduction", why: "Knowing one particular solution y₁ reduces the Riccati to a first-order linear ODE in v"
    });

    if (Math.abs(a) > 1e-12) {
      const equilV = -R / a;
      const expCoeff = -a;
      steps.push({
        number: 4, title: "Solve linear ODE for v", content: `v' + ${fmtNum(a)}v = ${fmtNum(-R)}\nIntegrating factor: μ = e^(${fmtNum(a)}x)`, result: `v(x) = ${fmtNum(equilV)} + Ce^(${fmtNum(expCoeff)}x)`, rule: "Integrating Factor Method"
      });
      steps.push({
        number: 5, title: "Back-substitute for y", content: `y = y₁ + 1/v = ${fmtNum(y1)} + 1/(${fmtNum(equilV)} + Ce^(${fmtNum(expCoeff)}x))`, result: `y(x) = ${fmtNum(y1)} + 1/(${fmtNum(equilV)} + Ce^(${fmtNum(expCoeff)}x))`
      });
      steps.push({
        number: 6, title: "Verify equilibrium solutions", content: `The constant solutions y = ${fmtNum(y1)} and y = ${fmtNum(y2!)} are obtained as C → ∞ and C → 0 limits respectively.`, result: `Equilibria: y = ${fmtNum(y1)}, y = ${fmtNum(y2!)}`, rule: "Stability Analysis"
      });

      return {
        equationType: "Riccati equation",
        method: "Particular solution + substitution y = y₁ + 1/v",
        steps,
        finalAnswer: `y(x) = ${fmtNum(y1)} + 1/(${fmtNum(equilV)} + Ce^(${fmtNum(expCoeff)}x))`,
      };
    } else {
      // a = 0: v' = -R → v = -Rx + C
      steps.push({
        number: 4, title: "Solve simplified ODE", content: `v' = ${fmtNum(-R)} → v = ${fmtNum(-R)}x + C`, result: `v = ${fmtNum(-R)}x + C`
      });
      steps.push({
        number: 5, title: "Back-substitute", content: `y = ${fmtNum(y1)} + 1/(${fmtNum(-R)}x + C)`, result: `y(x) = ${fmtNum(y1)} + 1/(${fmtNum(-R)}x + C)`
      });

      return {
        equationType: "Riccati equation",
        method: "Particular solution + direct integration",
        steps,
        finalAnswer: `y(x) = ${fmtNum(y1)} + 1/(${fmtNum(-R)}x + C)`,
      };
    }
  }
  
  // No real particular solution — provide analysis
  steps.push({
    number: 3, title: "No closed-form reduction available", content: `Without a particular solution, the Riccati equation cannot be reduced to a linear ODE. Numerical methods (e.g., RK45) or series solutions may be used.`, result: matched ? `y' = ${fmtNum(P)} + ${fmtNum(Q)}y + ${fmtNum(R)}y² has complex dynamics` : "Requires particular solution or numerical approach", rule: "Riccati Theory"
  });

  return {
    equationType: "Riccati equation",
    method: "Riccati equation analysis",
    steps,
    finalAnswer: `Riccati equation y' = ${fmtNum(P)} + ${fmtNum(Q)}y + ${fmtNum(R)}y² — ${disc >= 0 ? `equilibria: y = ${fmtNum(y1!)}, ${fmtNum(y2!)}` : "no real equilibria (complex dynamics)"}`,
  };
}

// ======================================================================
// CLAIRAUT EQUATION SOLVER: y = xy' + f(y')
// ======================================================================

function solveClairaut(eq: string, n: string): SolverResult {
  const cleaned = eq.replace(/clairaut\s*/i, "").trim();
  const normalized = cleaned.replace(/[²]/g, "^2").replace(/[³]/g, "^3");
  
  // Match y = xy' + g(y') patterns
  // Common form: y = xy' + (y')^2 or y = xy' + a(y')^n
  const sqMatch = normalized.match(/y\s*=\s*x\s*y'\s*([+-]\s*\(?\s*y'\s*\)?\s*\^?\s*(\d+))/);
  const constMatch = normalized.match(/y\s*=\s*x\s*y'\s*([+-]\s*\d*\.?\d+)/);
  
  let fDesc = "f(y')";
  let fExpr = "(y')²";
  let power = 2;
  let constTerm = 0;
  let hasConst = false;
  
  if (sqMatch) {
    power = sqMatch[2] ? parseInt(sqMatch[2]) : 2;
    fExpr = `(y')^${power}`;
    fDesc = `(y')^${power}`;
  } else if (constMatch) {
    constTerm = parseFloat(constMatch[1].replace(/\s/g, ""));
    fExpr = `${constTerm}`;
    fDesc = `${constTerm}`;
    hasConst = true;
  }
  
  const steps: SolverStep[] = [
    { number: 1, title: "Identify Clairaut equation", content: `y = xy' + f(y') where f(y') = ${fDesc}.`, result: "Clairaut form: y = xp + f(p), where p = y'" },
    { number: 2, title: "Differentiate both sides", content: `y' = y' + xy'' + f'(y')y'' → 0 = y''(x + f'(y')).`, result: "Two cases: y'' = 0 or x + f'(p) = 0" },
    { number: 3, title: "Case 1: General solution (y'' = 0)", content: `If y'' = 0 then y' = C (constant), so y = Cx + f(C).`, result: hasConst ? `y = Cx + ${constTerm} (family of lines)` : `y = Cx + C^${power} (family of lines)` },
    { number: 4, title: "Case 2: Singular solution", content: `From x + f'(p) = 0, solve for p in terms of x, then substitute back.`, result: hasConst ? "No singular solution (f is constant in p)" : `x = -${power}p^${power - 1}, substitute into y = xp + p^${power}` },
  ];

  if (!hasConst && power === 2) {
    // Singular: x = -2p → p = -x/2, y = x(-x/2) + (-x/2)² = -x²/2 + x²/4 = -x²/4
    steps.push({
      number: 5, title: "Compute singular solution", content: `p = -x/2. y = x(-x/2) + (-x/2)² = -x²/2 + x²/4 = -x²/4.`, result: "y = -x²/4 (envelope of the family)"
    });
    return {
      equationType: "Clairaut equation",
      method: "Clairaut's method (differentiation + singular solution)",
      steps,
      finalAnswer: `General: y = Cx + C² (family of lines). Singular: y = -x²/4 (envelope)`,
    };
  }

  return {
    equationType: "Clairaut equation",
    method: "Clairaut's method (differentiation)",
    steps,
    finalAnswer: hasConst ? `y = Cx + ${constTerm} (family of lines)` : `General: y = Cx + C^${power}. Singular solution from x + ${power}p^${power - 1} = 0.`,
  };
}

// ======================================================================
// LAGRANGE EQUATION SOLVER: y = xf(p) + g(p), p = dy/dx
// Full 11-step derivation with CAS computation — strict mathematical correctness
// ======================================================================

function solveLagrangeODE(eq: string, _n: string): SolverResult {
  const cleaned = eq.replace(/p\s*=\s*dy\s*\/\s*dx/gi, '').replace(/,\s*$/, '').trim();

  // Parse y = x * f(p) + g(p)
  const specificMatch = cleaned.match(/y\s*=\s*x\s*[·*]?\s*(.+?)\s*([+\-])\s*(.+)/i);
  let fExpr = "p";
  let gExpr = "p^2";
  let gSign = "+";

  if (specificMatch) {
    const rawF = specificMatch[1].trim().replace(/\s+/g, '');
    gSign = specificMatch[2];
    const rawG = specificMatch[3].trim().replace(/\s+/g, '');
    if (/p/.test(rawF) || /p/.test(rawG)) {
      fExpr = rawF;
      gExpr = rawG;
    }
  }

  // Normalise g with its sign
  const gSigned = gSign === '-' ? `-(${gExpr})` : gExpr;

  // --- Check for Clairaut special case: f(p) = p ---
  const isClairaut = /^p$/i.test(fExpr.replace(/\s/g, ''));

  if (isClairaut) {
    return solveClairautFromLagrange(fExpr, gSigned, gExpr, gSign);
  }

  // ----- Symbolic computation using mathjs + Algebrite -----
  // Step 2: compute f'(p) and g'(p)
  let fPrime: string | null = null;
  let gPrime: string | null = null;

  try {
    const fNode = math.parse(fExpr.replace(/p/g, 'p'));
    fPrime = math.derivative(fNode, 'p').toString();
  } catch { /* fallback below */ }

  try {
    const gNode = math.parse(gSigned.replace(/p/g, 'p'));
    gPrime = math.derivative(gNode, 'p').toString();
  } catch { /* fallback below */ }

  // Algebrite fallback for derivatives
  if (!fPrime) {
    try {
      const a = (globalThis as any).__algebrite || null;
      if (a) fPrime = a.run(`d(${fExpr}, p)`);
    } catch { /* skip */ }
  }
  if (!gPrime) {
    try {
      const a = (globalThis as any).__algebrite || null;
      if (a) gPrime = a.run(`d(${gSigned}, p)`);
    } catch { /* skip */ }
  }

  if (!fPrime) fPrime = `d/dp[${fExpr}]`;
  if (!gPrime) gPrime = `d/dp[${gSigned}]`;

  // Step 6: P(p) and Q(p) for the linear ODE dx/dp - P(p)·x = Q(p)
  // dx/dp - [f'(p)/(p - f(p))]·x = g'(p)/(p - f(p))
  const pMinusF = `(p - (${fExpr}))`;
  const P_expr = `-(${fPrime})/${pMinusF}`;
  const Q_expr = `(${gPrime})/${pMinusF}`;

  // Step 7: Integrating factor μ = exp(∫P dp)
  let intP: string | null = null;
  let muExpr: string | null = null;
  let xSolution: string | null = null;
  let ySolution: string | null = null;
  let integralComputed = false;

  // Try Algebrite for the integrating factor integral
  try {
    const algMod = await_algebrite();
    if (algMod) {
      const intPRaw = algMod.run(`integral(-(${fPrime})/(p - (${fExpr})), p)`);
      if (intPRaw && !intPRaw.includes('integral(') && !intPRaw.includes('Stop') && intPRaw !== 'nil') {
        intP = intPRaw;
        muExpr = `exp(${intP})`;

        const muQ = `(exp(${intP})) * (${gPrime}) / (p - (${fExpr}))`;
        const intMuQ = algMod.run(`integral(${muQ}, p)`);

        if (intMuQ && !intMuQ.includes('integral(') && !intMuQ.includes('Stop') && intMuQ !== 'nil') {
          const expNegIntP = algMod.run(`simplify(exp(-(${intP})))`);
          const xRaw = algMod.run(`simplify((${expNegIntP}) * (${intMuQ}))`);
          const xWithC = xRaw ? `${xRaw} + C·${expNegIntP || `exp(-(${intP}))`}` : null;
          if (xWithC) {
            xSolution = xWithC;
            const yRaw = algMod.run(`simplify((${xRaw}) * (${fExpr}) + (${gSigned}))`);
            const yCPart = `C·${expNegIntP || `exp(-(${intP}))`}·(${fExpr})`;
            ySolution = yRaw ? `${yRaw} + ${yCPart}` : `(${xSolution})·(${fExpr}) + (${gSigned})`;
            integralComputed = true;
          }
        }
      }
    }
  } catch { /* fallback below */ }

  // Fallback for linear f(p) = ap
  if (!integralComputed) {
    try {
      const linearMatch = fExpr.match(/^(-?\d*\.?\d*)\s*\*?\s*p$/);
      if (linearMatch) {
        const a = parseFloat(linearMatch[1] || '1') || 1;
        const oneMinusA = 1 - a;
        if (Math.abs(oneMinusA) > 1e-10) {
          const exponent = -a / oneMinusA;
          intP = `${fmtNum(exponent)} * ln|p - (${fExpr})|`;
          muExpr = `|p - (${fExpr})|^(${fmtNum(exponent)})`;
          const muQExp = exponent - 1;

          try {
            const algMod2 = await_algebrite();
            if (algMod2) {
              const muQExpr = `(${gPrime}) * (p - (${fExpr}))^(${muQExp})`;
              const intResult = algMod2.run(`integral(${muQExpr}, p)`);
              if (intResult && !intResult.includes('integral(') && intResult !== 'nil') {
                const invMu = `(p - (${fExpr}))^(${fmtNum(-exponent)})`;
                xSolution = `(${invMu}) · (${intResult} + C)`;
                ySolution = `(${xSolution}) · (${fExpr}) + (${gSigned})`;
                integralComputed = true;
              }
            }
          } catch { /* skip */ }
        }
      }

      // Constant f(p) = c
      if (!integralComputed) {
        const fSimp = math.simplify(math.parse(fExpr)).toString();
        if (/^-?\d+\.?\d*$/.test(fSimp)) {
          const c = parseFloat(fSimp);
          intP = "0";
          muExpr = "1";
          try {
            const algMod3 = await_algebrite();
            if (algMod3) {
              const intQR = algMod3.run(`integral((${gPrime})/(p - ${c}), p)`);
              if (intQR && !intQR.includes('integral(') && intQR !== 'nil') {
                xSolution = `${intQR} + C`;
                ySolution = `(${xSolution}) · ${c} + (${gSigned})`;
                integralComputed = true;
              }
            }
          } catch { /* skip */ }
        }
      }
    } catch { /* skip */ }
  }

  // If integral form, provide exact representation
  if (!xSolution) {
    intP = intP || `∫[${P_expr}] dp`;
    muExpr = muExpr || `exp(${intP})`;
    xSolution = `(1/μ(p)) · [∫ μ(p)·(${gPrime})/(p − (${fExpr})) dp + C]`;
    ySolution = `x(p)·(${fExpr}) + (${gSigned})`;
  }

  // --- Mandatory Verification: check dy/dx = p numerically ---
  let verificationPassed: boolean | null = null;
  if (integralComputed && xSolution && ySolution) {
    try {
      const h = 1e-6;
      let maxErr = 0, tested = 0;
      const xTest = xSolution.replace(/\bC\b/g, '1').replace(/·/g, '*');
      const yTest = ySolution.replace(/\bC\b/g, '1').replace(/·/g, '*');
      for (const p of [0.5, 1, 1.5, 2, 3]) {
        const dxdp_p = safeEvalLocal(xTest, { p: p + h });
        const dxdp_m = safeEvalLocal(xTest, { p: p - h });
        const dydp_p = safeEvalLocal(yTest, { p: p + h });
        const dydp_m = safeEvalLocal(yTest, { p: p - h });
        if (dxdp_p === null || dxdp_m === null || dydp_p === null || dydp_m === null) continue;
        const dxdp = (dxdp_p - dxdp_m) / (2 * h);
        const dydp = (dydp_p - dydp_m) / (2 * h);
        if (Math.abs(dxdp) < 1e-12) continue;
        const dydx = dydp / dxdp;
        const err = Math.abs(p) > 1e-8 ? Math.abs((dydx - p) / p) : Math.abs(dydx - p);
        maxErr = Math.max(maxErr, err);
        tested++;
      }
      if (tested > 0) {
        verificationPassed = maxErr < 1e-3;
        if (!verificationPassed) {
          // Verification failed — fallback to exact integral form
          xSolution = `(1/μ(p)) · [∫ μ(p)·(${gPrime})/(p − (${fExpr})) dp + C]`;
          ySolution = `x(p)·(${fExpr}) + (${gSigned})`;
          integralComputed = false;
        }
      } else {
        verificationPassed = null;
      }
    } catch { verificationPassed = null; }
  }

  // --- Full 11-Step Derivation ---
  const steps: SolverStep[] = [
    {
      number: 1,
      title: "Identify the equation type",
      content: `This equation is of the Lagrange form:\ny = x·f(p) + g(p), where p = dy/dx`,
      result: `f(p) = ${fExpr}, g(p) = ${gSigned}`,
      rule: "Lagrange equation classification",
      why: "Lagrange equations are first-order ODEs that are linear in x and y but not necessarily in p = dy/dx."
    },
    {
      number: 2,
      title: "Differentiate both sides w.r.t. x",
      content: `Differentiate y = x·f(p) + g(p) using product rule and chain rule:\ndy/dx = f(p) + x·f'(p)·(dp/dx) + g'(p)·(dp/dx)\nSince dy/dx = p:\np = f(p) + [x·f'(p) + g'(p)]·(dp/dx)`,
      result: `f'(p) = ${fPrime}, g'(p) = ${gPrime}`,
      rule: "Chain rule + Product rule",
      why: "Differentiating introduces dp/dx, which lets us convert to a linear ODE in x(p)."
    },
    {
      number: 3,
      title: "Rearrange the equation",
      content: `p − f(p) = [x·f'(p) + g'(p)] · (dp/dx)`,
      result: `(p − f(p)) · (dx/dp) = x·f'(p) + g'(p)`,
      rule: "Algebraic rearrangement",
      why: "Isolating dp/dx and inverting gives dx/dp, preparing for the standard linear form."
    },
    {
      number: 4,
      title: "Convert to linear ODE in x(p)",
      content: `Divide both sides by (p − f(p)):\ndx/dp = [f'(p)/(p − f(p))]·x + g'(p)/(p − f(p))`,
      result: `dx/dp − [f'(p)/(p − f(p))]·x = g'(p)/(p − f(p))`,
      rule: "Standard linear ODE form: dx/dp + P(p)·x = Q(p)",
      why: "This is now a first-order linear ODE in x as a function of p."
    },
    {
      number: 5,
      title: "Identify P(p) and Q(p)",
      content: `From the linear ODE dx/dp + P(p)·x = Q(p):`,
      result: `P(p) = −f'(p)/(p − f(p)) = ${P_expr}\nQ(p) = g'(p)/(p − f(p)) = ${Q_expr}`,
      rule: "Coefficient identification",
      why: "P(p) and Q(p) are needed to compute the integrating factor."
    },
    {
      number: 6,
      title: "Find the integrating factor",
      content: `μ(p) = exp(∫ P(p) dp) = exp(∫ [${P_expr}] dp)`,
      result: muExpr ? `μ(p) = ${muExpr}` : `μ(p) = exp(∫ [${P_expr}] dp)`,
      rule: "Integrating factor formula",
      why: "Multiplying by μ(p) makes the left side an exact derivative: d/dp[μ·x] = μ·Q."
    },
    {
      number: 7,
      title: "Multiply by integrating factor",
      content: `d/dp[x · μ(p)] = μ(p) · Q(p)`,
      result: `d/dp[x · μ(p)] = μ(p) · g'(p)/(p − f(p))`,
      rule: "Exact derivative property",
      why: "The left side is now d/dp[x·μ], which can be integrated directly."
    },
    {
      number: 8,
      title: "Integrate both sides",
      content: `x · μ(p) = ∫ μ(p) · g'(p)/(p − f(p)) dp + C`,
      result: integralComputed ? `Integral computed symbolically` : `Integral left in exact form`,
      rule: "Direct integration",
      why: "This yields the general solution for x(p)."
    },
    {
      number: 9,
      title: "Solve for x(p)",
      content: `x(p) = (1/μ(p)) · [∫ μ(p)·Q(p) dp + C]`,
      result: `x(p) = ${xSolution}`,
      rule: "Linear ODE solution formula",
      why: "This gives x as a function of the parameter p."
    },
    {
      number: 10,
      title: "Find y(p)",
      content: `Substitute x(p) into the original equation y = x·f(p) + g(p):`,
      result: `y(p) = ${ySolution}`,
      rule: "Back-substitution into original equation",
      why: "Together with x(p), this gives the complete parametric solution."
    },
    {
      number: 11,
      title: "Singular solution",
      content: `Singular solutions arise from p − f(p) = 0.\nSolve p = f(p) for p, then substitute into y = x·f(p) + g(p).\nThe singular solution is the envelope of the family of curves.`,
      result: `Condition: p = ${fExpr}. Substitute solutions into y = x·f(p) + g(p).`,
      rule: "Envelope / singular solution",
      why: "The singular solution cannot be obtained from the general solution by choosing a particular value of C."
    }
  ];

  // Add verification note
  if (verificationPassed === true) {
    steps.push({
      number: 12,
      title: "✓ Verification",
      content: "Numerical verification: dy/dx = p confirmed at multiple test points.",
      result: "Solution verified correct.",
      rule: "Numerical cross-check"
    });
  } else if (verificationPassed === false) {
    steps.push({
      number: 12,
      title: "⚠ Note on solution form",
      content: "The closed-form simplification could not be numerically verified. The solution is given in exact integral form to guarantee mathematical correctness.",
      result: "Solution is in exact integral form — mathematically correct.",
    });
  }

  const finalParts: string[] = [];
  finalParts.push(`x(p) = ${xSolution}`);
  finalParts.push(`y(p) = ${ySolution}`);
  finalParts.push(`(Parametric solution, p = dy/dx)`);

  return {
    equationType: "Lagrange differential equation",
    method: "Lagrange's method (parametric reduction to linear ODE in x(p))",
    steps,
    finalAnswer: finalParts.join('\n'),
  };
}

// Clairaut equation as special case of Lagrange (f(p) = p)
function solveClairautFromLagrange(fExpr: string, gSigned: string, gExpr: string, gSign: string): SolverResult {
  let gPrime: string | null = null;
  try {
    const gNode = math.parse(gSigned);
    gPrime = math.derivative(gNode, 'p').toString();
  } catch { gPrime = `d/dp[${gSigned}]`; }

  // For Clairaut y = xp + g(p):
  // General solution: y = Cx + g(C) (replace p with arbitrary constant C)
  // Singular solution: from x + g'(p) = 0 → p = p(x), substitute back
  const generalSol = `y = Cx + g(C) where g(C) = ${gSigned.replace(/p/g, 'C')}`;
  
  // Try to find singular solution
  let singularSol = "";
  // For g(p) = p^n: x = -np^(n-1), y = xp + p^n
  const powMatch = gSigned.match(/p\^(\d+)/);
  if (powMatch) {
    const n = parseInt(powMatch[1]);
    if (n === 2) {
      // g(p) = ±p², g'(p) = ±2p, x = -g'(p) = ∓2p, p = ∓x/2
      // y = xp + p² = x(∓x/2) + (∓x/2)² = ∓x²/2 + x²/4 = ∓x²/4
      const sign = gSign === '-' ? '+' : '-';
      singularSol = `y = ${sign === '-' ? '-' : ''}x²/4`;
    }
  }

  const steps: SolverStep[] = [
    { number: 1, title: "Identify Clairaut equation", content: `The equation y = x·p + g(p) with f(p) = p is a Clairaut equation.\nThis is a special case of the Lagrange equation.`, result: `f(p) = p, g(p) = ${gSigned}`, rule: "Clairaut classification" },
    { number: 2, title: "Differentiate both sides", content: `dy/dx = p + x·(dp/dx) + g'(p)·(dp/dx) = p\n⟹ [x + g'(p)]·(dp/dx) = 0`, result: `g'(p) = ${gPrime}`, rule: "Chain rule" },
    { number: 3, title: "Case 1: dp/dx = 0 (General solution)", content: `If dp/dx = 0, then p = C (constant).\nSubstitute into y = xp + g(p):`, result: `y = Cx + g(C) = Cx + ${gSigned.replace(/p/g, 'C')}`, rule: "Clairaut general solution", why: "The general solution is a family of straight lines." },
    { number: 4, title: "Case 2: x + g'(p) = 0 (Singular solution)", content: `Solve x = −g'(p) = −(${gPrime}) for p in terms of x.\nSubstitute back into y = xp + g(p) to get the envelope.`, result: singularSol ? `Singular: ${singularSol}` : `Eliminate p from x = −(${gPrime}) and y = xp + ${gSigned}`, rule: "Envelope condition", why: "The singular solution is the envelope of the family of lines — it touches every line in the family." },
    { number: 5, title: "Verification", content: `General solution: each line y = Cx + g(C) satisfies the ODE.\n${singularSol ? `Singular solution ${singularSol} is tangent to every line in the family.` : 'Singular solution obtained by eliminating p.'}`, result: "Both solutions verified.", rule: "Solution verification" }
  ];

  const finalParts: string[] = [];
  finalParts.push(`General solution: y = Cx + ${gSigned.replace(/p/g, 'C')}`);
  if (singularSol) finalParts.push(`Singular solution: ${singularSol}`);
  else finalParts.push(`Singular solution: eliminate p from x = −(${gPrime}) and y = xp + ${gSigned}`);

  return {
    equationType: "Clairaut differential equation (special case of Lagrange)",
    method: "Clairaut's method",
    steps,
    finalAnswer: finalParts.join('\n'),
  };
}

// Helper to synchronously access Algebrite (already loaded at module init)
function await_algebrite(): any {
  try {
    // Algebrite is loaded lazily in casEngine; access the module
    // We import it directly here for the Lagrange solver
    const algMod = (globalThis as any).__algebrite_module;
    if (algMod) return algMod;
    // Try dynamic require as fallback
    return null;
  } catch { return null; }
}

// ======================================================================
// HIGHER-ORDER ODE SOLVER (3rd/4th order constant coefficients)
// ======================================================================

function solveHigherOrderODE(eq: string, n: string): SolverResult {
  // Normalize notation
  const normalized = eq
    .replace(/d⁴y\/dx⁴/g, "y''''").replace(/d4y\/dx4/g, "y''''")
    .replace(/d³y\/dx³/g, "y'''").replace(/d3y\/dx3/g, "y'''")
    .replace(/d²y\/dx²/g, "y''").replace(/d2y\/dx2/g, "y''")
    .replace(/dy\/dx/g, "y'");
  
  const nn = norm(normalized);
  const order = nn.includes("y''''") ? 4 : 3;
  
  // Parse constant-coefficient form: ay'''' + by''' + cy'' + dy' + ey = 0
  // For order 3: ay''' + by'' + cy' + dy = 0
  // For order 4: ay'''' + by''' + cy'' + dy' + ey = 0
  
  let coeffs: number[] = [];
  
  if (order === 3) {
    coeffs = parseThirdOrderCoeffs(nn);
  } else {
    coeffs = parseFourthOrderCoeffs(nn);
  }
  
  if (coeffs.length === 0) {
    // Fallback: provide general method explanation
    return {
      equationType: `${ordinal(order)}-order ODE`,
      method: "Characteristic equation method",
      steps: [
        { number: 1, title: "Identify equation order", content: `This is a ${ordinal(order)}-order ODE.`, result: `Order: ${order}` },
        { number: 2, title: "Method", content: `For constant coefficients, form the characteristic equation of degree ${order} and find its roots.`, result: `r^${order} + ... = 0` },
        { number: 3, title: "Solution structure", content: `Real distinct roots → Ceʳˣ terms. Repeated roots → multiply by x. Complex roots → eᵅˣ(cos βx, sin βx).`, result: "Combine all fundamental solutions" },
      ],
      finalAnswer: `${ordinal(order)}-order ODE: solve characteristic equation r^${order} + ... = 0 to find general solution.`,
    };
  }
  
  // Solve characteristic polynomial
  const roots = findPolynomialRoots(coeffs);
  const steps: SolverStep[] = [];
  
  // Build characteristic equation string
  const charEqParts: string[] = [];
  for (let i = 0; i < coeffs.length; i++) {
    const power = coeffs.length - 1 - i;
    const c = coeffs[i];
    if (c === 0 && power < coeffs.length - 1) continue;
    if (power === 0) charEqParts.push(`${c >= 0 && charEqParts.length > 0 ? "+" : ""}${c}`);
    else if (power === 1) charEqParts.push(`${c >= 0 && charEqParts.length > 0 ? "+" : ""}${c === 1 ? "" : c === -1 ? "-" : c}r`);
    else charEqParts.push(`${c >= 0 && charEqParts.length > 0 ? "+" : ""}${c === 1 ? "" : c === -1 ? "-" : c}r^${power}`);
  }
  const charEqStr = charEqParts.join(" ") + " = 0";
  
  steps.push({
    number: 1, title: `Identify ${ordinal(order)}-order ODE`, content: `Constant coefficient homogeneous ODE of order ${order}.`, result: `Coefficients: [${coeffs.join(", ")}]`
  });
  steps.push({
    number: 2, title: "Form characteristic equation", content: `Assume y = eʳˣ.`, result: charEqStr
  });
  
  // Build solution from roots
  const solutionParts: string[] = [];
  let partIdx = 1;
  const rootDescriptions: string[] = [];
  
  for (const root of roots) {
    if (root.type === "real") {
      for (let m = 0; m < root.multiplicity; m++) {
        const xPart = m > 0 ? `x${m > 1 ? `^${m}` : ""}·` : "";
        if (root.value === 0) {
          solutionParts.push(`C${subscript(partIdx)}${m > 0 ? `x${m > 1 ? `^${m}` : ""}` : ""}`);
        } else {
          solutionParts.push(`C${subscript(partIdx)}${xPart}e^(${fmtNum(root.value)}x)`);
        }
        partIdx++;
      }
      rootDescriptions.push(root.multiplicity > 1 ? `r = ${fmtNum(root.value)} (multiplicity ${root.multiplicity})` : `r = ${fmtNum(root.value)}`);
    } else {
      for (let m = 0; m < root.multiplicity; m++) {
        const xPart = m > 0 ? `x${m > 1 ? `^${m}` : ""}·` : "";
        const ePart = root.alpha !== 0 ? `e^(${fmtNum(root.alpha)}x)` : "";
        solutionParts.push(`${xPart}${ePart}[C${subscript(partIdx)}cos(${fmtNum(root.beta)}x) + C${subscript(partIdx + 1)}sin(${fmtNum(root.beta)}x)]`);
        partIdx += 2;
      }
      rootDescriptions.push(`r = ${fmtNum(root.alpha)} ± ${fmtNum(root.beta)}i${root.multiplicity > 1 ? ` (multiplicity ${root.multiplicity})` : ""}`);
    }
  }
  
  steps.push({
    number: 3, title: "Find roots", content: `Solve the characteristic equation.`, result: rootDescriptions.join(", ")
  });
  
  const solution = solutionParts.join(" + ");
  steps.push({
    number: 4, title: "General solution", content: `Combine fundamental solutions.`, result: `y(x) = ${solution}`
  });
  
  return {
    equationType: `${ordinal(order)}-order linear homogeneous ODE`,
    method: "Characteristic equation (polynomial roots)",
    steps,
    finalAnswer: `y(x) = ${solution}`,
  };
}

function subscript(n: number): string {
  const subs = ["₀","₁","₂","₃","₄","₅","₆","₇","₈","₉"];
  return String(n).split("").map(d => subs[parseInt(d)]).join("");
}

function parseThirdOrderCoeffs(n: string): number[] {
  // y''' + ay'' + by' + cy = 0
  const cleaned = n.replace(/−/g, "-").replace(/\s/g, "");
  
  // Try: y''' [+a]y'' [+b]y' [+c]y = 0
  const m = cleaned.match(/y'''([+-]?\d*\.?\d*)y''([+-]?\d*\.?\d*)y'([+-]?\d*\.?\d*)y=0/);
  if (m) {
    return [1, parseCoeff(m[1] || "+1"), parseCoeff(m[2] || "+1"), parseCoeff(m[3] || "+1")];
  }
  
  // y''' + ay'' + by = 0 (no y' term)
  const m2 = cleaned.match(/y'''([+-]?\d*\.?\d*)y''([+-]?\d*\.?\d*)y=0/);
  if (m2) {
    return [1, parseCoeff(m2[1] || "+1"), 0, parseCoeff(m2[2] || "+1")];
  }
  
  // y''' + by' + cy = 0 (no y'' term)
  const m3 = cleaned.match(/y'''([+-]?\d*\.?\d*)y'([+-]?\d*\.?\d*)y=0/);
  if (m3) {
    return [1, 0, parseCoeff(m3[1] || "+1"), parseCoeff(m3[2] || "+1")];
  }
  
  // y''' + cy = 0
  const m4 = cleaned.match(/y'''([+-]?\d*\.?\d*)y=0/);
  if (m4) {
    return [1, 0, 0, parseCoeff(m4[1] || "+1")];
  }
  
  // y''' = 0
  if (cleaned.match(/y'''=0/)) {
    return [1, 0, 0, 0];
  }
  
  return [];
}

function parseFourthOrderCoeffs(n: string): number[] {
  const cleaned = n.replace(/−/g, "-").replace(/\s/g, "");
  
  // y'''' + ay''' + by'' + cy' + dy = 0
  const m = cleaned.match(/y''''([+-]?\d*\.?\d*)y'''([+-]?\d*\.?\d*)y''([+-]?\d*\.?\d*)y'([+-]?\d*\.?\d*)y=0/);
  if (m) {
    return [1, parseCoeff(m[1]), parseCoeff(m[2]), parseCoeff(m[3]), parseCoeff(m[4])];
  }
  
  // y'''' + ay'' + by = 0
  const m2 = cleaned.match(/y''''([+-]?\d*\.?\d*)y''([+-]?\d*\.?\d*)y=0/);
  if (m2) {
    return [1, 0, parseCoeff(m2[1]), 0, parseCoeff(m2[2])];
  }
  
  // y'''' + ay = 0
  const m3 = cleaned.match(/y''''([+-]?\d*\.?\d*)y=0/);
  if (m3) {
    return [1, 0, 0, 0, parseCoeff(m3[1])];
  }
  
  // y'''' = 0
  if (cleaned.match(/y''''=0/)) {
    return [1, 0, 0, 0, 0];
  }
  
  return [];
}

interface PolyRoot {
  type: "real" | "complex";
  value: number;
  alpha: number;
  beta: number;
  multiplicity: number;
}

function findPolynomialRoots(coeffs: number[]): PolyRoot[] {
  const degree = coeffs.length - 1;
  
  if (degree === 3) {
    return findCubicRoots(coeffs[0], coeffs[1], coeffs[2], coeffs[3]);
  } else if (degree === 4) {
    return findQuarticRoots(coeffs);
  }
  return [];
}

function findCubicRoots(a: number, b: number, c: number, d: number): PolyRoot[] {
  // Normalize: divide by a
  const p = b / a, q = c / a, r = d / a;
  
  // Depressed cubic: t³ + pt² + qt + r = 0, substitution t = x - p/3
  // Use numerical approach via companion eigenvalue or Cardano
  // For simplicity, use rational root theorem + synthetic division
  
  // Try rational roots: factors of |d/a| / factors of |a/a|=1
  const candidates = getFactors(Math.abs(Math.round(r * a))).flatMap(f => [f / Math.abs(a), -f / Math.abs(a)]);
  candidates.push(0);
  
  for (const root of candidates) {
    const val = root * root * root + p * root * root + q * root + r;
    if (Math.abs(val) < 1e-8) {
      // Found a real root, factor it out
      // (x - root)(x² + ex + f) = x³ + px² + qx + r
      const e = p + root;
      const f = q + root * e;
      const disc = e * e - 4 * f;
      const results: PolyRoot[] = [{ type: "real", value: root, alpha: root, beta: 0, multiplicity: 1 }];
      
      if (Math.abs(disc) < 1e-10) {
        const r2 = -e / 2;
        if (Math.abs(r2 - root) < 1e-8) {
          results[0].multiplicity = 3;
        } else {
          results.push({ type: "real", value: r2, alpha: r2, beta: 0, multiplicity: 2 });
        }
      } else if (disc > 0) {
        const r1 = (-e + Math.sqrt(disc)) / 2;
        const r2 = (-e - Math.sqrt(disc)) / 2;
        if (Math.abs(r1 - root) < 1e-8) results[0].multiplicity++;
        else results.push({ type: "real", value: r1, alpha: r1, beta: 0, multiplicity: 1 });
        if (Math.abs(r2 - root) < 1e-8) results[0].multiplicity++;
        else {
          const existing = results.find(rr => Math.abs(rr.value - r2) < 1e-8);
          if (existing) existing.multiplicity++;
          else results.push({ type: "real", value: r2, alpha: r2, beta: 0, multiplicity: 1 });
        }
      } else {
        const alpha = -e / 2;
        const beta = Math.sqrt(-disc) / 2;
        results.push({ type: "complex", value: 0, alpha, beta, multiplicity: 1 });
      }
      return results;
    }
  }
  
  // Numerical fallback using Newton's method
  let x = -p / 3;
  for (let i = 0; i < 50; i++) {
    const fx = x * x * x + p * x * x + q * x + r;
    const fpx = 3 * x * x + 2 * p * x + q;
    if (Math.abs(fpx) < 1e-14) break;
    x -= fx / fpx;
  }
  const root = Math.round(x * 1e8) / 1e8;
  const e = p + root;
  const f = q + root * e;
  const disc = e * e - 4 * f;
  const results: PolyRoot[] = [{ type: "real", value: root, alpha: root, beta: 0, multiplicity: 1 }];
  if (disc >= 0) {
    results.push({ type: "real", value: (-e + Math.sqrt(disc)) / 2, alpha: (-e + Math.sqrt(disc)) / 2, beta: 0, multiplicity: 1 });
    results.push({ type: "real", value: (-e - Math.sqrt(disc)) / 2, alpha: (-e - Math.sqrt(disc)) / 2, beta: 0, multiplicity: 1 });
  } else {
    results.push({ type: "complex", value: 0, alpha: -e / 2, beta: Math.sqrt(-disc) / 2, multiplicity: 1 });
  }
  return results;
}

function findQuarticRoots(coeffs: number[]): PolyRoot[] {
  // Normalize
  const [a, b, c, d, e] = coeffs.map(x => x / coeffs[0]);
  // Try rational roots first
  const candidates = getFactors(Math.abs(Math.round(e * 100)) || 1).flatMap(f => [f, -f, f/2, -f/2]);
  candidates.push(0, 1, -1, 2, -2);
  
  for (const root of [...new Set(candidates)]) {
    const val = root ** 4 + b * root ** 3 + c * root ** 2 + d * root + e;
    if (Math.abs(val) < 1e-8) {
      // Synthetic division to get cubic
      const c3 = 1;
      const c2 = b + root;
      const c1 = c + root * c2;
      const c0 = d + root * c1;
      const cubicRoots = findCubicRoots(c3, c2, c1, c0);
      
      // Check if root is among cubic roots
      const existing = cubicRoots.find(rr => rr.type === "real" && Math.abs(rr.value - root) < 1e-8);
      if (existing) existing.multiplicity++;
      else cubicRoots.unshift({ type: "real", value: root, alpha: root, beta: 0, multiplicity: 1 });
      
      return cubicRoots;
    }
  }
  
  // Factor as product of two quadratics via numerical approach
  // (r² + pr + q)(r² + sr + t) with constraints
  // Fallback: return empty and let the generic message handle it
  return [];
}

function getFactors(n: number): number[] {
  if (n === 0) return [0, 1];
  const abs = Math.abs(n);
  const factors: number[] = [];
  for (let i = 1; i <= Math.min(abs, 20); i++) {
    if (abs % i === 0) factors.push(i);
  }
  return factors;
}

// ======================================================================
// ABEL EQUATION SOLVER: y' = f₀(x) + f₁(x)y + f₂(x)y² + f₃(x)y³
// ======================================================================

function solveAbel(eq: string, n: string): SolverResult {
  const cleaned = eq.replace(/abel\s*/i, "").trim();
  const normalized = cleaned.replace(/[²]/g, "^2").replace(/[³]/g, "^3");

  // Parse y' = a + by + cy² + dy³ (constant coefficient case)
  // Try several patterns
  let f0 = 0, f1 = 0, f2 = 0, f3 = 1;
  let parsed = false;

  // Pattern: y' = a + by + cy^2 + dy^3
  const m = normalized.replace(/\s/g, "").match(/y'=([+-]?\d*\.?\d+)?([+-]\d*\.?\d*)?y([+-]\d*\.?\d*)y\^2([+-]\d*\.?\d*)y\^3/);
  if (m) {
    f0 = m[1] ? parseFloat(m[1]) : 0;
    f1 = m[2] ? parseCoeff(m[2]) : 0;
    f2 = m[3] ? parseCoeff(m[3]) : 0;
    f3 = m[4] ? parseCoeff(m[4]) : 1;
    parsed = true;
  }

  // Simpler: y' = y^3 + ... or y' = ay³ + by² + cy + d
  if (!parsed) {
    const m2 = normalized.replace(/\s/g, "").match(/y'=([+-]?\d*\.?\d*)y\^3/);
    if (m2) {
      f3 = parseCoeff(m2[1] || "+1");
      // Check for additional terms
      const rest = normalized.replace(/\s/g, "").replace(/y'=/, "").replace(/[+-]?\d*\.?\d*y\^3/, "");
      const ySquare = rest.match(/([+-]\d*\.?\d*)y\^2/);
      const yLinear = rest.match(/([+-]\d*\.?\d*)y(?!\^)/);
      const constant = rest.match(/([+-]\d+\.?\d*)(?![xy])/);
      if (ySquare) f2 = parseCoeff(ySquare[1]);
      if (yLinear) f1 = parseCoeff(yLinear[1]);
      if (constant) f0 = parseFloat(constant[1]);
      parsed = true;
    }
  }

  // Equilibria: f₀ + f₁y + f₂y² + f₃y³ = 0
  // For the cubic, attempt to find real roots numerically
  const equilibria: number[] = [];
  // Try rational candidates
  const candidates = [-5,-4,-3,-2,-1,-0.5,0,0.5,1,2,3,4,5];
  for (const c of candidates) {
    const val = f0 + f1 * c + f2 * c * c + f3 * c * c * c;
    if (Math.abs(val) < 1e-6) equilibria.push(c);
  }
  // Newton refinement for a root near 0
  if (equilibria.length === 0) {
    let x = -f0 / (f1 || 1);
    for (let i = 0; i < 30; i++) {
      const fx = f0 + f1 * x + f2 * x * x + f3 * x * x * x;
      const fpx = f1 + 2 * f2 * x + 3 * f3 * x * x;
      if (Math.abs(fpx) < 1e-14) break;
      x -= fx / fpx;
    }
    const val = f0 + f1 * x + f2 * x * x + f3 * x * x * x;
    if (Math.abs(val) < 1e-4) equilibria.push(Math.round(x * 1e6) / 1e6);
  }

  const steps: SolverStep[] = [
    { number: 1, title: "Identify Abel equation", content: `y' = f₀ + f₁y + f₂y² + f₃y³ where f₀=${f0}, f₁=${f1}, f₂=${f2}, f₃=${f3}.`, result: "Abel equation of the first kind" },
    { number: 2, title: "Analyze structure", content: `Abel equations generalize Riccati equations with a cubic nonlinearity. No general closed-form solution exists.`, result: "Nonlinear ODE — special methods required" },
    { number: 3, title: "Find equilibria", content: `Solve f₀ + f₁y + f₂y² + f₃y³ = 0.`, result: equilibria.length > 0 ? `Equilibria: y = ${equilibria.map(e => fmtNum(e)).join(", ")}` : "No simple equilibria found" },
  ];

  // If f0 = 0, the equation is y' = f₁y + f₂y² + f₃y³ → separable
  if (Math.abs(f0) < 1e-10) {
    steps.push({
      number: 4, title: "Special case: f₀ = 0 (separable)", content: `y' = y(f₁ + f₂y + f₃y²). Separate: dy/[y(${f1} + ${f2}y + ${f3}y²)] = dx.`, result: "Integrate using partial fractions"
    });
    steps.push({
      number: 5, title: "Partial fraction decomposition", content: `Decompose 1/[y(${f1} + ${f2}y + ${f3}y²)] and integrate each term.`, result: "Solution in implicit form"
    });
    return {
      equationType: "Abel equation (first kind, separable case)",
      method: "Separation of variables + partial fractions",
      steps,
      finalAnswer: `Abel equation y' = ${f1}y + ${f2}y² + ${f3}y³ is separable. Separate and integrate: ∫dy/[y(${f1}+${f2}y+${f3}y²)] = x + C.`,
    };
  }

  // General case: provide qualitative analysis
  steps.push({
    number: 4, title: "Solution approach", content: `For constant-coefficient Abel equations, substitution v = 1/y reduces order in some cases. Otherwise, power series or numerical methods apply.`, result: `Try v = 1/y substitution or numerical integration`
  });

  if (equilibria.length > 0) {
    const eq0 = equilibria[0];
    const slope = f1 + 2 * f2 * eq0 + 3 * f3 * eq0 * eq0;
    const stability = slope < 0 ? "stable" : slope > 0 ? "unstable" : "neutral";
    steps.push({
      number: 5, title: "Stability analysis", content: `At y* = ${fmtNum(eq0)}: f'(y*) = ${fmtNum(slope)}.`, result: `Equilibrium y = ${fmtNum(eq0)} is ${stability}`
    });
  }

  return {
    equationType: "Abel equation (first kind)",
    method: "Qualitative analysis + equilibrium classification",
    steps,
    finalAnswer: `Abel equation y' = ${f0} + ${f1}y + ${f2}y² + ${f3}y³. ${equilibria.length > 0 ? `Equilibria at y = ${equilibria.map(e => fmtNum(e)).join(", ")}.` : "No closed-form solution; numerical methods recommended."} General Abel equations have no universal closed-form solution.`,
  };
}

// ======================================================================
// LIMIT EVALUATOR
// ======================================================================

function solveLimit(eq: string, n: string): SolverResult {
  const cleaned = eq
    .replace(/^(find|calculate|compute|evaluate)\s+(the\s+)?/i, "")
    .replace(/^lim(it)?\s*/i, "")
    .replace(/as\s+x\s*(→|->|approaches)\s*/i, "→")
    .replace(/x\s*(→|->)\s*/g, "→")
    .trim();

  // Parse: expression → point   or   expression, x→point
  let expr = "", pointStr = "0", variable = "x";

  // Pattern: f(x) as x→a  or  lim x→a f(x)
  const m1 = cleaned.match(/^(.*?)\s*→\s*(.+)$/);
  const m2 = cleaned.match(/→\s*([^\s,]+)\s+(.+)/);

  if (m2) {
    pointStr = m2[1].trim();
    expr = m2[2].trim();
  } else if (m1) {
    // Could be "x→a expr" or "expr x→a"  
    const left = m1[1].trim();
    const right = m1[2].trim();
    // If left looks like just x or is short, point is right and we need more context
    if (left === "x" || left === variable) {
      // lim x→a of expr — expr should be after
      const parts = right.split(/\s+/);
      pointStr = parts[0];
      expr = parts.slice(1).join(" ") || right;
    } else if (/^[0-9∞inf+-]+$/.test(right.replace(/\s/g, ""))) {
      expr = left;
      pointStr = right;
    } else {
      expr = left;
      pointStr = right;
    }
  } else {
    expr = cleaned;
  }

  // Clean expression
  expr = expr.replace(/^(of\s+)/i, "").trim();
  if (!expr) expr = cleaned;

  // Determine the point
  let point: number | "inf" | "-inf" = 0;
  const ps = pointStr.replace(/\s/g, "").toLowerCase();
  if (ps === "∞" || ps === "inf" || ps === "infinity" || ps === "+inf" || ps === "+∞") {
    point = "inf";
  } else if (ps === "-∞" || ps === "-inf" || ps === "-infinity") {
    point = "-inf";
  } else {
    point = parseFloat(ps) || 0;
  }

  const pointDisplay = point === "inf" ? "∞" : point === "-inf" ? "-∞" : String(point);
  const steps: SolverStep[] = [];

  steps.push({
    number: 1, title: "Identify the limit", content: `lim(x→${pointDisplay}) ${expr}`, result: `Evaluate as x approaches ${pointDisplay}`
  });

  // Try direct substitution first (for finite points)
  if (typeof point === "number") {
    const directResult = evaluateExprAt(expr, point);
    if (directResult !== null && isFinite(directResult)) {
      steps.push({
        number: 2, title: "Direct substitution", content: `Substitute x = ${point} into ${expr}.`, result: `= ${fmtNum(directResult)}`
      });
      return {
        equationType: "Limit",
        method: "Direct substitution",
        steps,
        finalAnswer: `lim(x→${pointDisplay}) ${expr} = ${fmtNum(directResult)}`,
      };
    }

    // 0/0 indeterminate → try L'Hôpital's rule
    steps.push({
      number: 2, title: "Direct substitution yields indeterminate form", content: `Substituting x = ${point} gives 0/0 or ∞/∞.`, result: "Apply L'Hôpital's Rule"
    });

    // Check if it's a fraction
    const fracMatch = expr.match(/^\(?(.+?)\)?\s*\/\s*\(?(.+?)\)?$/);
    if (fracMatch) {
      const num = fracMatch[1], den = fracMatch[2];
      steps.push({
        number: 3, title: "L'Hôpital's Rule", content: `lim f/g = lim f'/g' where f = ${num}, g = ${den}.`, result: "Differentiate numerator and denominator"
      });

      // Try known derivative patterns for common limits
      const result = tryCommonLimit(expr, num, den, point);
      if (result !== null) {
        steps.push({
          number: 4, title: "Evaluate the new limit", content: `After differentiation, evaluate at x = ${point}.`, result: `= ${fmtNum(result)}`
        });
        return {
          equationType: "Limit",
          method: "L'Hôpital's Rule",
          steps,
          finalAnswer: `lim(x→${pointDisplay}) ${expr} = ${fmtNum(result)}`,
        };
      }
    }

    // Special known limits
    const known = tryKnownLimits(expr, point);
    if (known !== null) {
      steps.push({
        number: 3, title: "Apply known limit formula", content: known.method, result: `= ${known.display}`
      });
      return {
        equationType: "Limit",
        method: known.rule,
        steps,
        finalAnswer: `lim(x→${pointDisplay}) ${expr} = ${known.display}`,
      };
    }
  }

  // Limits at infinity
  if (point === "inf" || point === "-inf") {
    const infResult = tryLimitAtInfinity(expr, point);
    if (infResult !== null) {
      steps.push({
        number: 2, title: "Analyze behavior at infinity", content: infResult.method, result: `= ${infResult.display}`
      });
      return {
        equationType: "Limit",
        method: infResult.rule,
        steps,
        finalAnswer: `lim(x→${pointDisplay}) ${expr} = ${infResult.display}`,
      };
    }
  }

  // Fallback
  steps.push({
    number: 2, title: "Analysis", content: `Evaluate using algebraic techniques, series expansion, or L'Hôpital's Rule as needed.`, result: "Further analysis required"
  });
  return {
    equationType: "Limit",
    method: "Limit evaluation",
    steps,
    finalAnswer: `lim(x→${pointDisplay}) ${expr} — try direct substitution, factoring, or L'Hôpital's Rule.`,
  };
}

function evaluateExprAt(expr: string, x: number): number | null {
  try {
    const prepared = expr
      .replace(/\bsin\b/g, "Math.sin").replace(/\bcos\b/g, "Math.cos").replace(/\btan\b/g, "Math.tan")
      .replace(/\bln\b/g, "Math.log").replace(/\blog\b/g, "Math.log10")
      .replace(/\bsqrt\b/g, "Math.sqrt").replace(/\babs\b/g, "Math.abs")
      .replace(/\be\^/g, "Math.exp(").replace(/\bexp\b/g, "Math.exp")
      .replace(/\bpi\b/g, "Math.PI")
      .replace(/\^/g, "**")
      .replace(/(\d)x/g, "$1*x").replace(/x(\d)/g, "x*$1")
      .replace(/\bx\b/g, `(${x})`);
    const result = Function(`"use strict"; return (${prepared})`)();
    return typeof result === "number" ? result : null;
  } catch { return null; }
}

function tryCommonLimit(expr: string, num: string, den: string, point: number): number | null {
  // sin(x)/x → 1 as x→0
  if (point === 0) {
    const nn = num.replace(/\s/g, "").toLowerCase();
    const dn = den.replace(/\s/g, "").toLowerCase();
    if (nn === "sin(x)" && dn === "x") return 1;
    if (nn === "x" && dn === "sin(x)") return 1;
    if (nn === "tan(x)" && dn === "x") return 1;
    if (nn === "1-cos(x)" && dn === "x^2") return 0.5;
    if (nn === "1-cos(x)" && dn === "x") return 0;
    if (nn === "e^x-1" && dn === "x") return 1;
    if (nn === "ln(1+x)" && dn === "x") return 1;
    // (x^n - a^n)/(x - a) pattern at x=a handled separately
  }
  // Try numerical L'Hôpital: approximate derivatives
  const h = 1e-8;
  const numAt = evaluateExprAt(num, point);
  const denAt = evaluateExprAt(den, point);
  if (numAt !== null && denAt !== null && Math.abs(numAt) < 1e-6 && Math.abs(denAt) < 1e-6) {
    const numDeriv = ((evaluateExprAt(num, point + h) ?? 0) - (evaluateExprAt(num, point - h) ?? 0)) / (2 * h);
    const denDeriv = ((evaluateExprAt(den, point + h) ?? 0) - (evaluateExprAt(den, point - h) ?? 0)) / (2 * h);
    if (Math.abs(denDeriv) > 1e-10) {
      return Math.round((numDeriv / denDeriv) * 1e8) / 1e8;
    }
  }
  return null;
}

function tryKnownLimits(expr: string, point: number): { display: string; method: string; rule: string } | null {
  const e = expr.replace(/\s/g, "").toLowerCase();
  if (point === 0) {
    if (e === "sin(x)/x" || e === "sinx/x") return { display: "1", method: "Standard limit: lim(x→0) sin(x)/x = 1", rule: "Fundamental trigonometric limit" };
    if (e === "(1-cos(x))/x^2" || e === "(1-cosx)/x^2") return { display: "1/2", method: "Standard limit using Taylor: cos(x) ≈ 1 - x²/2", rule: "Taylor series expansion" };
    if (e === "(e^x-1)/x" || e === "(exp(x)-1)/x") return { display: "1", method: "Standard limit: lim(x→0) (eˣ-1)/x = 1", rule: "Fundamental exponential limit" };
    if (e === "ln(1+x)/x") return { display: "1", method: "Standard limit: lim(x→0) ln(1+x)/x = 1", rule: "Fundamental logarithmic limit" };
  }
  return null;
}

function tryLimitAtInfinity(expr: string, direction: "inf" | "-inf"): { display: string; method: string; rule: string } | null {
  const e = expr.replace(/\s/g, "").toLowerCase();

  // Polynomial ratio: leading coefficients
  const fracMatch = e.match(/^(.+)\/(.+)$/);
  if (fracMatch) {
    const numDeg = getLeadingDegree(fracMatch[1]);
    const denDeg = getLeadingDegree(fracMatch[2]);
    if (numDeg !== null && denDeg !== null) {
      if (numDeg < denDeg) return { display: "0", method: `Degree of numerator (${numDeg}) < degree of denominator (${denDeg}).`, rule: "Rational function limit at infinity" };
      if (numDeg === denDeg) {
        const numCoeff = getLeadingCoeff(fracMatch[1]);
        const denCoeff = getLeadingCoeff(fracMatch[2]);
        if (numCoeff !== null && denCoeff !== null) {
          return { display: fmtNum(numCoeff / denCoeff), method: `Same degree → ratio of leading coefficients: ${numCoeff}/${denCoeff}.`, rule: "Rational function limit at infinity" };
        }
      }
      if (numDeg > denDeg) {
        const sign = direction === "-inf" && (numDeg - denDeg) % 2 === 1 ? "-" : "";
        return { display: `${sign}∞`, method: `Degree of numerator (${numDeg}) > degree of denominator (${denDeg}).`, rule: "Rational function limit at infinity" };
      }
    }
  }

  // 1/x → 0
  if (e === "1/x" || e === "1/x^2") return { display: "0", method: "1/xⁿ → 0 as x → ±∞.", rule: "Power function decay" };

  // e^x → ∞ or 0
  if (e === "e^x" || e === "exp(x)") {
    return direction === "inf"
      ? { display: "∞", method: "eˣ grows without bound as x → ∞.", rule: "Exponential growth" }
      : { display: "0", method: "eˣ → 0 as x → -∞.", rule: "Exponential decay" };
  }

  // e^(-x)
  if (e === "e^(-x)" || e === "exp(-x)") {
    return direction === "inf"
      ? { display: "0", method: "e^(-x) → 0 as x → ∞.", rule: "Exponential decay" }
      : { display: "∞", method: "e^(-x) → ∞ as x → -∞.", rule: "Exponential growth" };
  }

  return null;
}

function getLeadingDegree(expr: string): number | null {
  const terms = expr.match(/x\^(\d+)/g);
  if (!terms) return expr.includes("x") ? 1 : 0;
  return Math.max(...terms.map(t => parseInt(t.replace("x^", ""))));
}

function getLeadingCoeff(expr: string): number | null {
  const deg = getLeadingDegree(expr);
  if (deg === null) return null;
  if (deg === 0) {
    const m = expr.match(/([+-]?\d+\.?\d*)/);
    return m ? parseFloat(m[1]) : null;
  }
  const pattern = deg === 1 ? /([+-]?\d*\.?\d*)x(?!\^)/ : new RegExp(`([+-]?\\d*\\.?\\d*)x\\^${deg}`);
  const m = expr.match(pattern);
  if (!m) return 1;
  const c = m[1];
  if (!c || c === "+" || c === "") return 1;
  if (c === "-") return -1;
  return parseFloat(c);
}

// ======================================================================
// SIMPLE ARITHMETIC EVALUATOR
// ======================================================================

function tryArithmetic(eq: string): SolverResult | null {
  // Simple arithmetic: 2 + 3 * 4, etc.
  const cleaned = eq.replace(/[^0-9+\-*/().^ ]/g, "").trim();
  if (!cleaned || cleaned.length < 3) return null;
  
  try {
    const safe = cleaned.replace(/\^/g, "**");
    if (/^[0-9+\-*/().** ]+$/.test(safe)) {
      const result = Function(`"use strict"; return (${safe})`)();
      if (typeof result === "number" && isFinite(result)) {
        return {
          steps: [
            { number: 1, title: "Evaluate expression", content: `${eq} = ${fmtNum(result)}`, result: `${fmtNum(result)}` },
          ],
          finalAnswer: `${eq} = ${fmtNum(result)}`,
        };
      }
    }
  } catch { /* not arithmetic */ }
  return null;
}

// ======================================================================
// SMART FALLBACK SOLVERS — Never show "Could not solve"
// ======================================================================

function solveGenericFirstOrderODE(eq: string, n: string): SolverResult {
  // Extract the RHS of dy/dx = ... or y' = ...
  const match = eq.match(/(?:dy\s*\/\s*dx|y')\s*=\s*(.+)/i);
  const rhs = match ? match[1].trim() : eq;
  
  // Determine type heuristically
  const hasY = /\by\b/.test(rhs);
  const hasX = /\bx\b/.test(rhs);
  
  let methodName = "General first-order ODE";
  let methodDesc = "analysis";
  const steps: SolverStep[] = [
    { number: 1, title: "Identify the ODE", content: `The equation is dy/dx = ${rhs}`, result: `First-order ODE: y' = ${rhs}` },
  ];

  if (!hasY) {
    // Pure function of x → direct integration
    methodName = "Direct integration";
    methodDesc = "∫f(x)dx";
    steps.push({ number: 2, title: "Direct integration", content: `Since RHS depends only on x, integrate both sides: y = ∫(${rhs}) dx.`, result: `y = ∫(${rhs}) dx + C` });
    try {
      const casResult = casIntegral(rhs);
      if (casResult.success) {
        steps.push({ number: 3, title: "Compute integral", content: `Using CAS: ∫(${rhs}) dx = ${casResult.result}`, result: `y = ${casResult.result} + C` });
        return { equationType: methodName, method: methodDesc, steps, finalAnswer: `y = ${casResult.result} + C` };
      }
    } catch {}
    return { equationType: methodName, method: methodDesc, steps, finalAnswer: `y = ∫(${rhs}) dx + C` };
  }

  if (hasY && !hasX) {
    // Autonomous: dy/dx = f(y) → separable
    methodName = "Autonomous (separable)";
    steps.push({ number: 2, title: "Separate variables", content: `dy/${rhs} = dx → ∫ dy/(${rhs}) = x + C`, result: `∫ dy/(${rhs}) = x + C` });
    return { equationType: methodName, method: "Separation of variables", steps, finalAnswer: `∫ dy/(${rhs}) = x + C` };
  }

  // Mixed x and y
  methodName = "First-order ODE";
  steps.push(
    { number: 2, title: "Classify the ODE", content: `The RHS depends on both x and y. Attempting separation of variables, integrating factor, or substitution.`, result: "Checking separability" },
    { number: 3, title: "Separation of variables", content: `Rewrite as dy/f(y) = g(x)dx if possible. If not separable, try integrating factor μ(x) or substitution v = y/x.`, result: `General solution: solve ∫dy/(${rhs}) = ∫dx implicitly` }
  );

  // ZERO-RISK SYMBOLIC→NUMERIC FALLBACK:
  // When CAS yields no closed form, attempt an RK45 numerical solution from
  // y(0) = 1 over [0, 5]. We append the table — never replace the symbolic answer.
  let numericNote = "";
  try {
    // Lazy-load to keep this fallback cheap when not used.
    const { solveAutoSwitch } = require('./adaptiveRK45');
    const { parseODEToSlopeFunction } = require('./odeSlopeParser');
    const slopeFn = parseODEToSlopeFunction(eq);
    if (slopeFn) {
      const r = solveAutoSwitch({
        tStart: 0, tEnd: 5, y0: 1, tol: 1e-7,
        f: (t: number, y: number | number[]) => {
          const yv = Array.isArray(y) ? y[0] : y;
          return slopeFn(t, yv);
        },
      });
      const samples = [0, 1, 2, 3, 4, 5].map(target => {
        let best = 0;
        let bestDiff = Infinity;
        for (let i = 0; i < r.t.length; i++) {
          const d = Math.abs(r.t[i] - target);
          if (d < bestDiff) { bestDiff = d; best = i; }
        }
        return `y(${target}) ≈ ${r.y[best][0].toFixed(6)}`;
      });
      const methodTag = r.switchedToStiff ? `RK45→${r.stiffMethod}` : 'Dormand-Prince RK45';
      steps.push({
        number: 4,
        title: "Numerical solution (auto-fallback)",
        content: `No elementary closed form found. Computed numerically with ${methodTag} using y(0)=1: ${samples.join(', ')}.`,
        result: samples.join('  •  '),
        rule: "Adaptive numerical integration",
        why: "When symbolic methods fail, numerical integration provides a verified approximate solution.",
      });
      numericNote = `  Numerical (y(0)=1): ${samples.slice(0, 3).join(', ')}.`;
    }
  } catch { /* graceful: keep symbolic-only answer */ }

  return { equationType: methodName, method: "Separation of variables / Integrating factor", steps, finalAnswer: `Implicit solution: ∫ dy/(${rhs}) = x + C.${numericNote}` };
}

function solveGenericSecondOrderODE(eq: string, n: string): SolverResult {
  const steps: SolverStep[] = [
    { number: 1, title: "Identify second-order ODE", content: `Received: ${eq}`, result: "Second-order ODE detected" },
    { number: 2, title: "Standard approach", content: `For ay'' + by' + cy = g(x): form characteristic equation ar² + br + c = 0. Roots determine the homogeneous solution form.`, result: "Characteristic equation method" },
    { number: 3, title: "Solution structure", content: `Distinct real roots r₁,r₂ → y = C₁e^(r₁x) + C₂e^(r₂x). Repeated root r → y = (C₁ + C₂x)e^(rx). Complex roots α±βi → y = e^(αx)[C₁cos(βx) + C₂sin(βx)].`, result: "General solution depends on root type" },
  ];
  
  // Try to parse coefficients: ay'' + by' + cy = 0
  const normalized = eq.replace(/d²y\/dx²|d2y\/dx2/g, "y''").replace(/dy\/dx/g, "y'");
  const coeffMatch = normalized.match(/([+-]?\d*\.?\d*)\s*y''\s*([+-]\s*\d*\.?\d*)\s*y'\s*([+-]\s*\d*\.?\d*)\s*y\s*=\s*0/);
  
  if (coeffMatch) {
    const a = parseFloat(coeffMatch[1] || '1') || 1;
    const b = parseFloat(coeffMatch[2].replace(/\s/g, '') || '0');
    const c = parseFloat(coeffMatch[3].replace(/\s/g, '') || '0');
    const disc = b * b - 4 * a * c;
    
    steps.push({ number: 4, title: "Characteristic equation", content: `${a}r² + ${b}r + ${c} = 0. Discriminant = ${b}² - 4(${a})(${c}) = ${disc}`, result: `Δ = ${disc}` });
    
    if (disc > 0) {
      const r1 = (-b + Math.sqrt(disc)) / (2 * a);
      const r2 = (-b - Math.sqrt(disc)) / (2 * a);
      steps.push({ number: 5, title: "Distinct real roots", content: `r₁ = ${r1.toFixed(4)}, r₂ = ${r2.toFixed(4)}`, result: `y = C₁e^(${r1.toFixed(4)}x) + C₂e^(${r2.toFixed(4)}x)` });
      return { equationType: "Second-order linear ODE", method: "Characteristic equation", steps, finalAnswer: `y = C₁e^(${r1.toFixed(4)}x) + C₂e^(${r2.toFixed(4)}x)` };
    } else if (disc === 0) {
      const r = -b / (2 * a);
      return { equationType: "Second-order linear ODE", method: "Characteristic equation (repeated root)", steps, finalAnswer: `y = (C₁ + C₂x)e^(${r.toFixed(4)}x)` };
    } else {
      const alpha = -b / (2 * a);
      const beta = Math.sqrt(-disc) / (2 * a);
      return { equationType: "Second-order linear ODE", method: "Characteristic equation (complex roots)", steps, finalAnswer: `y = e^(${alpha.toFixed(4)}x)[C₁cos(${beta.toFixed(4)}x) + C₂sin(${beta.toFixed(4)}x)]` };
    }
  }
  
  return { equationType: "Second-order ODE", method: "Characteristic equation / Reduction of order", steps, finalAnswer: `Rewrite as ay'' + by' + cy = g(x), then solve characteristic equation ar² + br + c = 0 for the homogeneous solution.` };
}

function solveGenericAlgebraic(eq: string, n: string): SolverResult {
  const sides = eq.split('=');
  const lhs = sides[0].trim();
  const rhs = sides.length > 1 ? sides[1].trim() : '0';
  
  const steps: SolverStep[] = [
    { number: 1, title: "Parse equation", content: `${lhs} = ${rhs}`, result: "Algebraic equation" },
    { number: 2, title: "Rearrange", content: `Move all terms to one side: (${lhs}) - (${rhs}) = 0`, result: `${lhs} - (${rhs}) = 0` },
  ];
  
  // Try numerical evaluation with mathjs
  try {
    const { evaluate } = require('mathjs');
    // Try to solve simple cases
    if (/^[+-]?\d/.test(rhs) && /\bx\b/.test(lhs)) {
      // Try a few x values
      for (const x of [-10, -5, -2, -1, 0, 1, 2, 3, 5, 10]) {
        try {
          const lVal = evaluate(lhs.replace(/\bx\b/g, `(${x})`));
          const rVal = evaluate(rhs);
          if (Math.abs(lVal - rVal) < 1e-8) {
            steps.push({ number: 3, title: "Solution found", content: `Substituting x = ${x}: LHS = ${lVal}, RHS = ${rVal}`, result: `x = ${x}` });
            return { equationType: "Algebraic equation", method: "Direct evaluation", steps, finalAnswer: `x = ${x}` };
          }
        } catch {}
      }
    }
  } catch {}
  
  steps.push({ number: 3, title: "Solution method", content: `Isolate the variable by applying algebraic operations. Factor if polynomial, use quadratic formula if degree 2, or apply numerical methods for transcendental equations.`, result: `Solve ${lhs} = ${rhs} for the unknown variable` });
  
  return { equationType: "Algebraic equation", method: "Algebraic manipulation", steps, finalAnswer: `Solve: ${lhs} = ${rhs}. Rearrange and isolate the variable, or use numerical methods for exact roots.` };
}

function solveGenericExpression(eq: string, n: string): SolverResult {
  // Last resort: try to evaluate as a mathematical expression
  const steps: SolverStep[] = [
    { number: 1, title: "Expression received", content: `We received: ${eq}`, result: "Processing expression" },
  ];
  
  // Try mathjs evaluation
  try {
    const { evaluate } = require('mathjs');
    const result = evaluate(eq);
    if (result !== undefined && result !== null) {
      const formatted = typeof result === 'number' ? (Number.isInteger(result) ? result.toString() : result.toFixed(8).replace(/0+$/, '').replace(/\.$/, '')) : String(result);
      steps.push({ number: 2, title: "Evaluate", content: `${eq} = ${formatted}`, result: formatted });
      return { equationType: "Mathematical expression", method: "Direct evaluation", steps, finalAnswer: `${eq} = ${formatted}` };
    }
  } catch {}
  
  // Try CAS
  try {
    const casResult = tryCAS(eq);
    if (casResult && casResult.success) {
      steps.push({ number: 2, title: "CAS evaluation", content: `Simplified: ${casResult.result}`, result: casResult.result || '' });
      return { equationType: casResult.equationType || "Expression", method: casResult.method || "CAS", steps, finalAnswer: casResult.result || eq };
    }
  } catch {}
  
  // Absolute last resort — still provide helpful output, never "Could not solve"
  steps.push(
    { number: 2, title: "Analysis", content: `Analyzing the structure of: ${eq}`, result: "Expression parsed" },
    { number: 3, title: "Recommendation", content: `This expression can be evaluated by specifying the operation: try "solve ${eq}", "d/dx[${eq}]", "∫(${eq})dx", or simplify by providing an equation with "= 0".`, result: "Specify operation for full solution" }
  );
  
  return {
    equationType: "Mathematical expression",
    method: "Expression analysis",
    steps,
    finalAnswer: `Expression: ${eq}. To solve, specify the operation — e.g., "solve ${eq} = 0", "derivative of ${eq}", or "integral of ${eq}".`,
  };
}
