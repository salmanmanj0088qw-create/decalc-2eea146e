import { ShieldCheck } from "lucide-react";

interface MultiMethodVerificationBadgeProps {
  /** Number of independent methods that produced an agreeing result. */
  methodCount: number;
  /** Names of the methods that agreed (rendered in a tooltip-style chip list). */
  methods?: string[];
  className?: string;
}

/**
 * Compact authority badge: "Verified by N independent methods".
 *
 * Rendered when ≥2 independent verification paths (symbolic CAS, numeric
 * cross-check, alternate analytical method, etc.) produced the same answer.
 * For N ≤ 1 it returns null so callers can drop it in unconditionally.
 */
const MultiMethodVerificationBadge = ({
  methodCount,
  methods = [],
  className = "",
}: MultiMethodVerificationBadgeProps) => {
  if (methodCount < 2) return null;

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 ${className}`}
      role="status"
      aria-label={`Verified by ${methodCount} independent methods`}
    >
      <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
      <span>Verified by {methodCount} independent methods</span>
      {methods.length > 0 && (
        <span className="hidden sm:inline text-emerald-700/70 dark:text-emerald-300/70 font-normal">
          · {methods.slice(0, 3).join(", ")}
          {methods.length > 3 ? "…" : ""}
        </span>
      )}
    </div>
  );
};

export default MultiMethodVerificationBadge;
