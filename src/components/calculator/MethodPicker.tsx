/**
 * MethodPicker — "Solve as ___" dropdown.
 * 
 * Lets the user explicitly choose which solution method the engine should
 * follow, instead of relying on auto-classification. Mirrors the picker
 * found on math24.pro and mathdf.com.
 * 
 * The selected method is forwarded to the solver via a [method:xxx] prefix
 * which the engine strips and uses to bias / label the chosen path. When set
 * to "auto" no prefix is added and behavior is identical to today.
 */

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Wand2, Check } from "lucide-react";
import { useLang } from "@/lib/i18n";

export type SolveMethod =
  | "auto"
  | "linear"
  | "separable"
  | "exact"
  | "bernoulli"
  | "riccati"
  | "homogeneous"
  | "substitution"
  | "cauchy-euler"
  | "undetermined-coefficients"
  | "variation-of-parameters"
  | "reduction-of-order"
  | "laplace"
  | "autonomous"
  | "bvp"
  | "series"
  | "frobenius"
  | "higher-order";

interface MethodOption {
  value: SolveMethod;
  label: string;
  hint: string;
  group: "auto" | "first-order" | "second-order" | "higher-order" | "transform" | "advanced";
}

export const METHOD_OPTIONS: MethodOption[] = [
  { value: "auto", label: "Auto-detect", hint: "Let the engine pick the best method", group: "auto" },

  { value: "linear", label: "Linear (integrating factor)", hint: "y' + P(x)y = Q(x)", group: "first-order" },
  { value: "separable", label: "Separable", hint: "dy/dx = f(x)g(y)", group: "first-order" },
  { value: "exact", label: "Exact equation", hint: "M dx + N dy = 0,  ∂M/∂y = ∂N/∂x", group: "first-order" },
  { value: "bernoulli", label: "Bernoulli", hint: "y' + P(x)y = Q(x)yⁿ", group: "first-order" },
  { value: "riccati", label: "Riccati", hint: "y' = P(x) + Q(x)y + R(x)y²", group: "first-order" },
  { value: "homogeneous", label: "Homogeneous (y/x)", hint: "dy/dx = F(y/x)", group: "first-order" },
  { value: "substitution", label: "Substitution", hint: "Use v = ax+by or similar", group: "first-order" },
  { value: "autonomous", label: "Autonomous", hint: "dy/dx = f(y), no x", group: "first-order" },

  { value: "cauchy-euler", label: "Cauchy–Euler", hint: "ax²y'' + bxy' + cy = 0", group: "second-order" },
  { value: "undetermined-coefficients", label: "Undetermined coefficients", hint: "Guess form for y_p", group: "second-order" },
  { value: "variation-of-parameters", label: "Variation of parameters", hint: "y_p = u₁y₁ + u₂y₂", group: "second-order" },
  { value: "reduction-of-order", label: "Reduction of order", hint: "Use known y₁ to find y₂", group: "second-order" },

  { value: "higher-order", label: "Higher-order (n ≥ 3)", hint: "Char. polynomial, complex/repeated roots", group: "higher-order" },

  { value: "laplace", label: "Laplace transform", hint: "Best for IVPs with discontinuous forcing", group: "transform" },

  { value: "bvp", label: "Boundary Value Problem", hint: "y(a)=A, y(b)=B — finite differences", group: "advanced" },
  { value: "series", label: "Power-series solution", hint: "Taylor expansion + recurrence relation", group: "advanced" },
  { value: "frobenius", label: "Frobenius series", hint: "Regular singular point: y = xʳ Σ aₙ xⁿ", group: "advanced" },
];

const GROUP_LABELS: Record<MethodOption["group"], string> = {
  auto: "Default",
  "first-order": "First-order ODE",
  "second-order": "Second-order ODE",
  "higher-order": "Higher-order ODE",
  transform: "Transform method",
  advanced: "Advanced (BVP / Series)",
};

export function methodToPrefix(method: SolveMethod): string {
  return method === "auto" ? "" : `[method:${method}] `;
}

export function methodLabel(method: SolveMethod): string {
  return METHOD_OPTIONS.find((m) => m.value === method)?.label ?? "Auto-detect";
}

interface MethodPickerProps {
  value: SolveMethod;
  onChange: (m: SolveMethod) => void;
  /** Optional compact mode (smaller chip — used in sticky toolbars). */
  compact?: boolean;
  /**
   * Names of methods recommended by the equation classifier for the current
   * input. Used to render a "Recommended" badge next to matching options so
   * the user knows which manual choice is most likely to succeed.
   */
  recommendedMethods?: string[];
}

/** Loose label-matching so classifier names ("Integrating Factor",
 *  "Cauchy-Euler Substitution") map to picker values. */
function isRecommended(opt: MethodOption, recs: string[]): boolean {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");
  const optKeys = [opt.value, opt.label].map(norm);
  return recs.some((r) => {
    const n = norm(r);
    return optKeys.some((k) => n.includes(k) || k.includes(n));
  });
}

const MethodPicker = ({ value, onChange, compact = false, recommendedMethods = [] }: MethodPickerProps) => {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const grouped = METHOD_OPTIONS.reduce<Record<string, MethodOption[]>>((acc, opt) => {
    (acc[opt.group] ||= []).push(opt);
    return acc;
  }, {});

  return (
    <div ref={ref} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Choose solution method"
        className={[
          "inline-flex items-center gap-1.5 rounded-lg border border-border bg-background hover:bg-muted transition-colors",
          compact ? "px-2 py-1 text-xs" : "px-2.5 py-1.5 text-xs sm:text-sm",
          value !== "auto" ? "border-primary/40 text-primary" : "text-muted-foreground",
        ].join(" ")}
      >
        <Wand2 className="h-3.5 w-3.5" />
        <span className="font-medium">{t("solveAs")}:&nbsp;</span>
        <span className="font-semibold text-foreground">{methodLabel(value)}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Solution methods"
          className="absolute right-0 mt-2 w-[280px] sm:w-[320px] max-h-[60vh] overflow-y-auto rounded-lg border border-border bg-popover shadow-lg z-50 py-1"
        >
          {(Object.keys(grouped) as MethodOption["group"][]).map((g) => (
            <div key={g} className="py-1">
              <div className="px-3 pt-1 pb-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {GROUP_LABELS[g]}
              </div>
              {grouped[g].map((opt) => {
                const active = opt.value === value;
                const recommended = isRecommended(opt, recommendedMethods);
                return (
                  <button
                    key={opt.value}
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 hover:bg-muted transition-colors flex items-start gap-2 ${
                      active ? "bg-primary/5" : ""
                    }`}
                  >
                    <Check
                      className={`h-3.5 w-3.5 mt-0.5 flex-shrink-0 ${active ? "text-primary" : "opacity-0"}`}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-sm font-medium text-foreground">{opt.label}</span>
                        {recommended && (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-primary/15 text-primary border border-primary/20">
                            Recommended
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground truncate">{opt.hint}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MethodPicker;
