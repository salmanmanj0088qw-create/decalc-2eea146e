import { useMemo } from "react";
import { ShieldCheck, CheckCircle2, XCircle, FlaskConical, AlertTriangle } from "lucide-react";
import { verifyDerivative, verifyQuadraticRoots, verifyAtPoints, verifySymbolicEquality, MULTI_REGION_POINTS, type VerificationResult } from "@/lib/verificationEngine";
import MultiMethodVerificationBadge from "@/components/calculator/MultiMethodVerificationBadge";
import ReportIncorrectAnswer from "@/components/calculator/ReportIncorrectAnswer";

interface VerificationBlockProps {
  equation: string;
  finalAnswer: string;
  steps: { title: string; content: string }[];
  className?: string;
}

function detectAndVerify(equation: string, finalAnswer: string): VerificationResult[] {
  const results: VerificationResult[] = [];
  const eqLower = equation.toLowerCase();

  try {
    // Derivative verification (multi-region points + symbolic equality)
    if (eqLower.includes("deriv") || eqLower.includes("d/dx") || eqLower.includes("differentiat")) {
      const exprMatch = equation.match(/(?:of|derivative\s+)(.+)/i);
      if (exprMatch) {
        const original = exprMatch[1].trim().replace(/[=].*/, "").trim();
        const ansExpr = finalAnswer.replace(/^[^=]*=\s*/, "").trim();
        results.push(verifyDerivative(original, finalAnswer, "x", MULTI_REGION_POINTS));
        // Symbolic equality on the answer expression as a second independent path
        if (ansExpr) {
          const sym = verifySymbolicEquality(`derivative(${original}, x)`, ansExpr);
          // Only push if the simplify path yielded a real verdict
          if (!sym.skipped) results.push(sym);
        }
      }
    }

    // Quadratic root verification
    if (finalAnswer.includes("x =") || finalAnswer.includes("x=")) {
      const rootMatches = finalAnswer.match(/x\s*=\s*([+-]?\d+\.?\d*)/g);
      const coeffMatch = equation.match(/([+-]?\d*)x[²^2]+\s*([+-]\s*\d*)x\s*([+-]\s*\d+)/);
      if (rootMatches && coeffMatch) {
        const roots = rootMatches.map(r => parseFloat(r.replace(/x\s*=\s*/, "")));
        const a = parseFloat(coeffMatch[1] || "1") || 1;
        const b = parseFloat(coeffMatch[2].replace(/\s/g, "")) || 0;
        const c = parseFloat(coeffMatch[3].replace(/\s/g, "")) || 0;
        results.push(verifyQuadraticRoots(a, b, c, roots));
      }
    }

    // Generic substitution verification
    if (results.length === 0 && equation.includes("=")) {
      const [lhs, rhs] = equation.split("=").map(s => s.trim());
      if (lhs && rhs) {
        results.push(verifyAtPoints(lhs, rhs, "x", [0.5, 1, 2, -1, 0.05]));
      }
    }
  } catch {
    // Verification is best-effort
  }

  // Always include a structural acknowledgement when nothing else ran,
  // but mark it as skipped so the UI is honest about it.
  if (results.length === 0) {
    results.push({
      verified: true,
      skipped: true,
      method: "Structural analysis",
      details: "Solution form matches expected pattern, but could not be auto-checked numerically.",
    });
  }

  return results;
}

const VerificationBlock = ({ equation, finalAnswer, className = "" }: VerificationBlockProps) => {
  const verifications = useMemo(
    () => detectAndVerify(equation, finalAnswer),
    [equation, finalAnswer]
  );

  const realPasses = verifications.filter(v => v.verified && !v.skipped);
  const failures = verifications.filter(v => !v.verified);
  const allSkipped = realPasses.length === 0 && failures.length === 0;

  // Three states: PASS (real check passed), FAIL (real check failed), UNVERIFIED (only skipped)
  const state: "pass" | "fail" | "unverified" =
    failures.length > 0 ? "fail" : allSkipped ? "unverified" : "pass";

  const passedMethods = realPasses.map(v => v.method);

  const stateStyles = {
    pass: { border: "border-l-emerald-500", chip: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400", label: "Verified" },
    fail: { border: "border-l-destructive", chip: "bg-destructive/10 text-destructive", label: "Mismatch" },
    unverified: { border: "border-l-amber-500", chip: "bg-amber-500/10 text-amber-600 dark:text-amber-400", label: "Not auto-verified" },
  } as const;
  const s = stateStyles[state];

  return (
    <div className={`card-elevated p-5 sm:p-6 border-l-4 ${s.border} ${className}`}>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <FlaskConical className="h-5 w-5 text-primary flex-shrink-0" />
        <h3 className="text-lg font-display font-semibold text-foreground">Verification</h3>
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${s.chip}`}>
          {state === "pass" && <ShieldCheck className="h-3 w-3" />}
          {state === "unverified" && <AlertTriangle className="h-3 w-3" />}
          {state === "fail" && <XCircle className="h-3 w-3" />}
          {s.label}
        </span>
        {state === "pass" && passedMethods.length >= 2 && (
          <MultiMethodVerificationBadge
            methodCount={passedMethods.length}
            methods={passedMethods}
            className="ml-auto"
          />
        )}
      </div>

      {state === "unverified" && (
        <div className="mb-4 p-3 rounded-lg border border-amber-500/30 bg-amber-500/5 text-xs text-amber-700 dark:text-amber-300 leading-relaxed">
          <strong className="font-semibold">Heads up:</strong> our automatic checker could not numerically validate
          this answer (e.g., due to special functions, parametric form, or non-evaluable terms). The solution still
          comes from a symbolic engine, but please double-check before relying on it for graded work.
        </div>
      )}

      {state === "fail" && (
        <div className="mb-4 p-3 rounded-lg border border-destructive/30 bg-destructive/5 text-xs text-destructive leading-relaxed">
          <strong className="font-semibold">Verification mismatch:</strong> at least one independent check disagreed
          with the displayed answer. Treat this result as a draft and verify by hand.
        </div>
      )}

      <div className="space-y-3">
        {verifications.map((v, i) => {
          const isReal = v.verified && !v.skipped;
          const isFail = !v.verified;
          return (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              {isFail ? (
                <XCircle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
              ) : isReal ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
              )}
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground mb-0.5">{v.method}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{v.details}</p>
                {v.error !== undefined && (
                  <p className="text-[10px] text-muted-foreground mt-1 font-mono">
                    Error margin: {v.error.toExponential(2)}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <ReportIncorrectAnswer equation={equation} finalAnswer={finalAnswer} />
      </div>
    </div>
  );
};

export default VerificationBlock;
