import { useState } from "react";
import { ChevronDown, ChevronUp, Sigma } from "lucide-react";
import MathDisplay from "@/components/ui/math-display";

// Built-in Laplace transform reference table — displayed alongside the
// IVP-via-Laplace solver so students never have to leave the page to
// invert a term. Free, no paywall (cf. Symbolab).
const PAIRS: { f: string; F: string; note?: string }[] = [
  { f: "1", F: "\\frac{1}{s}", note: "Unit / constant" },
  { f: "t^{n}\\ (n=0,1,2,\\dots)", F: "\\frac{n!}{s^{n+1}}", note: "Power" },
  { f: "e^{at}", F: "\\frac{1}{s-a}", note: "Exponential" },
  { f: "t^{n} e^{at}", F: "\\frac{n!}{(s-a)^{n+1}}", note: "Power × exp" },
  { f: "\\sin(at)", F: "\\frac{a}{s^{2}+a^{2}}" },
  { f: "\\cos(at)", F: "\\frac{s}{s^{2}+a^{2}}" },
  { f: "\\sinh(at)", F: "\\frac{a}{s^{2}-a^{2}}" },
  { f: "\\cosh(at)", F: "\\frac{s}{s^{2}-a^{2}}" },
  { f: "e^{at}\\sin(bt)", F: "\\frac{b}{(s-a)^{2}+b^{2}}", note: "First-shift" },
  { f: "e^{at}\\cos(bt)", F: "\\frac{s-a}{(s-a)^{2}+b^{2}}", note: "First-shift" },
  { f: "t\\sin(at)", F: "\\frac{2as}{(s^{2}+a^{2})^{2}}" },
  { f: "t\\cos(at)", F: "\\frac{s^{2}-a^{2}}{(s^{2}+a^{2})^{2}}" },
  { f: "u(t-a)", F: "\\frac{e^{-as}}{s}", note: "Heaviside step" },
  { f: "\\delta(t-a)", F: "e^{-as}", note: "Dirac impulse" },
  { f: "f'(t)", F: "sF(s)-f(0)", note: "Derivative rule" },
  { f: "f''(t)", F: "s^{2}F(s)-sf(0)-f'(0)", note: "Second derivative" },
  { f: "\\int_{0}^{t}f(\\tau)\\,d\\tau", F: "\\frac{F(s)}{s}", note: "Integral rule" },
  { f: "t f(t)", F: "-F'(s)", note: "Multiplication by t" },
  { f: "e^{at}f(t)", F: "F(s-a)", note: "First shift theorem" },
  { f: "f(t-a)u(t-a)", F: "e^{-as}F(s)", note: "Second shift theorem" },
];

const LaplaceTransformTable = ({ defaultOpen = true }: { defaultOpen?: boolean }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="mt-6 rounded-xl border border-border bg-card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 sm:px-5 py-3 hover:bg-muted/40 transition-colors"
        aria-expanded={open}
      >
        <div className="flex items-center gap-2">
          <span className="h-7 w-7 rounded-md bg-primary/10 text-primary flex items-center justify-center">
            <Sigma className="h-4 w-4" />
          </span>
          <div className="text-left">
            <h3 className="font-display font-semibold text-foreground text-sm sm:text-base">
              Laplace Transform Reference Table
            </h3>
            <p className="text-xs text-muted-foreground">
              Common pairs <span className="font-mono">f(t) ↔ F(s)</span> — free, no paywall.
            </p>
          </div>
        </div>
        {open ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>
      {open && (
        <div className="border-t border-border overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="text-left px-4 py-2 font-semibold">f(t)</th>
                <th className="text-left px-4 py-2 font-semibold">L{`{f(t)}`} = F(s)</th>
                <th className="text-left px-4 py-2 font-semibold hidden sm:table-cell">Notes</th>
              </tr>
            </thead>
            <tbody>
              {PAIRS.map((p, i) => (
                <tr key={i} className="border-t border-border/60 hover:bg-muted/30">
                  <td className="px-4 py-2 align-middle">
                    <MathDisplay math={p.f} />
                  </td>
                  <td className="px-4 py-2 align-middle">
                    <MathDisplay math={p.F} />
                  </td>
                  <td className="px-4 py-2 align-middle text-xs text-muted-foreground hidden sm:table-cell">
                    {p.note ?? ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default LaplaceTransformTable;
