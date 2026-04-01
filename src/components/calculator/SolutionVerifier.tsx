import { useState, useCallback } from "react";
import { ShieldCheck, CheckCircle2, XCircle, ArrowRight, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { create, all } from "mathjs";
import MathDisplay from "@/components/ui/math-display";

const math = create(all);

interface VerificationStep {
  title: string;
  substitution: string;
  lhs: string;
  rhs: string;
  result: string;
  passed: boolean;
}

interface VerifierResult {
  verified: boolean;
  steps: VerificationStep[];
  summary: string;
}

function safeEval(expr: string, scope: Record<string, number>): number | null {
  try {
    const normalized = expr
      .replace(/\bln\b/gi, 'log')
      .replace(/\barcsin\b/gi, 'asin')
      .replace(/\barccos\b/gi, 'acos')
      .replace(/\barctan\b/gi, 'atan')
      .replace(/\be\^/g, 'exp(')
      .replace(/(\d)([a-z])/gi, '$1*$2');
    const result = math.evaluate(normalized, scope);
    return typeof result === 'number' && isFinite(result) ? result : null;
  } catch { return null; }
}

function numericalDerivative(expr: string, variable: string, point: Record<string, number>, order = 1): number | null {
  const h = 1e-6;
  if (order === 1) {
    const fPlus = safeEval(expr, { ...point, [variable]: point[variable] + h });
    const fMinus = safeEval(expr, { ...point, [variable]: point[variable] - h });
    if (fPlus === null || fMinus === null) return null;
    return (fPlus - fMinus) / (2 * h);
  }
  if (order === 2) {
    const fPlus = safeEval(expr, { ...point, [variable]: point[variable] + h });
    const fCenter = safeEval(expr, point);
    const fMinus = safeEval(expr, { ...point, [variable]: point[variable] - h });
    if (fPlus === null || fCenter === null || fMinus === null) return null;
    return (fPlus - 2 * fCenter + fMinus) / (h * h);
  }
  return null;
}

function verifyODESolution(equation: string, solution: string): VerifierResult {
  const steps: VerificationStep[] = [];
  const testPoints = [0.5, 1, 1.5, 2, -1];
  let allPassed = true;

  // Parse solution: y = f(x) form
  const solMatch = solution.match(/y\s*=\s*(.+)/);
  const yExpr = solMatch ? solMatch[1].trim() : solution.trim();

  // Determine ODE structure
  const hasSecondDeriv = /y''/.test(equation);
  const hasFirstDeriv = /y'/.test(equation);

  steps.push({
    title: "Identify the solution",
    substitution: `y = ${yExpr}`,
    lhs: "Given solution",
    rhs: yExpr,
    result: "Parsed successfully",
    passed: true,
  });

  // Compute derivatives of the solution
  let passCount = 0;
  let failCount = 0;

  for (const x of testPoints) {
    const scope: Record<string, number> = { x, C: 1, C1: 1, C2: 0, A: 1, B: 0 };
    
    const yVal = safeEval(yExpr, scope);
    if (yVal === null) continue;

    const yPrime = numericalDerivative(yExpr, 'x', scope, 1);
    const yDoublePrime = hasSecondDeriv ? numericalDerivative(yExpr, 'x', scope, 2) : null;

    // Substitute into ODE
    // Parse ODE: collect LHS and RHS
    const sides = equation.split('=');
    if (sides.length !== 2) continue;

    let lhsExpr = sides[0].trim();
    let rhsExpr = sides[1].trim();

    // Replace y'', y', y with computed values
    const replaceVars = (expr: string): string => {
      let s = expr;
      if (yDoublePrime !== null) s = s.replace(/y''/g, `(${yDoublePrime})`);
      if (yPrime !== null) s = s.replace(/y'/g, `(${yPrime})`);
      s = s.replace(/\by\b/g, `(${yVal})`);
      return s;
    };

    const lhsSubst = replaceVars(lhsExpr);
    const rhsSubst = replaceVars(rhsExpr);

    const lhsVal = safeEval(lhsSubst, scope);
    const rhsVal = safeEval(rhsSubst, scope);

    if (lhsVal === null || rhsVal === null) continue;

    const error = Math.abs(lhsVal - rhsVal);
    const passed = error < 1e-3;
    if (passed) passCount++; else { failCount++; allPassed = false; }

    steps.push({
      title: `Test at x = ${x}`,
      substitution: `y(${x}) = ${yVal.toFixed(6)}, y'(${x}) = ${yPrime?.toFixed(6) ?? 'N/A'}${yDoublePrime !== null ? `, y''(${x}) = ${yDoublePrime.toFixed(6)}` : ''}`,
      lhs: `LHS = ${lhsVal.toFixed(6)}`,
      rhs: `RHS = ${rhsVal.toFixed(6)}`,
      result: passed ? `✓ Error: ${error.toExponential(2)}` : `✗ Error: ${error.toExponential(2)}`,
      passed,
    });
  }

  return {
    verified: allPassed && passCount > 0,
    steps,
    summary: passCount > 0
      ? allPassed
        ? `✓ Solution verified at ${passCount} test points. The solution satisfies the differential equation.`
        : `⚠ Solution failed at ${failCount}/${passCount + failCount} test points.`
      : '⚠ Could not evaluate at any test points.',
  };
}

const SolutionVerifier = () => {
  const [equation, setEquation] = useState("");
  const [solution, setSolution] = useState("");
  const [result, setResult] = useState<VerifierResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleVerify = useCallback(() => {
    if (!equation.trim() || !solution.trim()) return;
    setIsLoading(true);
    setTimeout(() => {
      const r = verifyODESolution(equation.trim(), solution.trim());
      setResult(r);
      setIsLoading(false);
    }, 300);
  }, [equation, solution]);

  return (
    <div className="card-elevated p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <FlaskConical className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-display font-semibold text-foreground">Solution Verifier</h3>
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        Paste your differential equation and proposed solution. We'll substitute back and verify step-by-step.
      </p>

      <div className="space-y-3">
        <div>
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">Differential Equation</label>
          <input
            type="text"
            value={equation}
            onChange={e => setEquation(e.target.value)}
            placeholder="e.g., y'' + 4y = 0"
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground mb-1 block">Your Proposed Solution</label>
          <input
            type="text"
            value={solution}
            onChange={e => setSolution(e.target.value)}
            placeholder="e.g., y = C1*cos(2x) + C2*sin(2x)"
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <Button onClick={handleVerify} disabled={isLoading || !equation.trim() || !solution.trim()} className="w-full">
          {isLoading ? "Verifying..." : "Verify Solution"}
          {!isLoading && <ArrowRight className="h-4 w-4 ml-2" />}
        </Button>
      </div>

      {result && (
        <div className={`mt-5 p-4 rounded-lg border-l-4 ${result.verified ? 'border-l-emerald-500 bg-emerald-500/5' : 'border-l-amber-500 bg-amber-500/5'}`}>
          <div className="flex items-center gap-2 mb-3">
            {result.verified ? (
              <ShieldCheck className="h-5 w-5 text-emerald-500" />
            ) : (
              <XCircle className="h-5 w-5 text-amber-500" />
            )}
            <span className={`text-sm font-semibold ${result.verified ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
              {result.verified ? 'Solution Verified ✓' : 'Verification Incomplete'}
            </span>
          </div>

          <p className="text-xs text-muted-foreground mb-3">{result.summary}</p>

          <div className="space-y-2">
            {result.steps.map((step, i) => (
              <div key={i} className="flex items-start gap-2 p-2 rounded bg-muted/50">
                {step.passed ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                ) : (
                  <XCircle className="h-3.5 w-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                )}
                <div className="min-w-0 text-xs">
                  <p className="font-semibold text-foreground">{step.title}</p>
                  <p className="text-muted-foreground">{step.substitution}</p>
                  <p className="text-muted-foreground font-mono">{step.lhs} | {step.rhs}</p>
                  <p className={step.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>{step.result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SolutionVerifier;
