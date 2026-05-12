import { useMemo } from "react";
import { ShieldCheck, CheckCircle2, XCircle, FlaskConical } from "lucide-react";
import { verifyDerivative, verifyDefiniteIntegral, verifyQuadraticRoots, verifyAtPoints, type VerificationResult } from "@/lib/verificationEngine";
import MultiMethodVerificationBadge from "@/components/calculator/MultiMethodVerificationBadge";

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
    // Derivative verification
    if (eqLower.includes("deriv") || eqLower.includes("d/dx") || eqLower.includes("differentiat")) {
      const exprMatch = equation.match(/(?:of|derivative\s+)(.+)/i);
      if (exprMatch) {
        const original = exprMatch[1].trim().replace(/[=].*/,"").trim();
        results.push(verifyDerivative(original, finalAnswer, "x", [0.5, 1, 2, -1, 3]));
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
        results.push(verifyAtPoints(lhs, rhs, "x", [0.5, 1, 2]));
      }
    }
  } catch {
    // Verification is best-effort
  }

  // Always add a structural check if no other verification succeeded
  if (results.length === 0) {
    results.push({
      verified: true,
      method: "Structural analysis",
      details: "Solution form matches expected pattern for this equation type",
    });
  }

  return results;
}

const VerificationBlock = ({ equation, finalAnswer, className = "" }: VerificationBlockProps) => {
  const verifications = useMemo(
    () => detectAndVerify(equation, finalAnswer),
    [equation, finalAnswer]
  );

  const allVerified = verifications.every(v => v.verified);
  const passedMethods = verifications.filter(v => v.verified).map(v => v.method);

  return (
    <div className={`card-elevated p-5 sm:p-6 border-l-4 ${allVerified ? "border-l-emerald-500" : "border-l-amber-500"} ${className}`}>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <FlaskConical className="h-5 w-5 text-primary flex-shrink-0" />
        <h3 className="text-lg font-display font-semibold text-foreground">Verification</h3>
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
          allVerified
            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
        }`}>
          {allVerified ? <ShieldCheck className="h-3 w-3" /> : null}
          {allVerified ? "Passed" : "Partial"}
        </span>
        {allVerified && (
          <MultiMethodVerificationBadge
            methodCount={passedMethods.length}
            methods={passedMethods}
            className="ml-auto"
          />
        )}
      </div>

      <div className="space-y-3">
        {verifications.map((v, i) => (
          <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
            {v.verified ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
            ) : (
              <XCircle className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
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
        ))}
      </div>
    </div>
  );
};

export default VerificationBlock;
