import { useState, useCallback, useMemo, lazy, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw, Tag, Wrench, ChevronDown, ChevronUp, CheckCircle2 } from "lucide-react";
import { solveEquation, SolverResult } from "@/lib/equationSolver";
import MathDisplay from "@/components/ui/math-display";

const Surface3DPlot = lazy(() => import("@/components/visualization/Surface3DPlot"));

interface DynamicEquationInputProps {
  placeholder?: string;
  buttonLabel?: string;
  onSolved?: (result: SolverResult) => void;
  /** When set, the component auto-prefixes user input so it routes to the correct CAS solver */
  solverContext?: 'partial-derivative' | 'derivative' | 'integral' | 'implicit-diff' | 'general';
  /** The expected final answer from the worked example, used for validation badge */
  expectedAnswer?: string;
}

const SYMBOL_GROUPS = [
  { label: "Operators", symbols: ["+", "−", "×", "÷", "^", "√", "!", "%", "=", "≠", "≤", "≥"] },
  { label: "Calculus", symbols: ["∫", "∂", "d/dx", "∑", "∏", "lim", "→", "∞"] },
  { label: "Trig", symbols: ["sin(", "cos(", "tan(", "cot(", "sec(", "csc(", "arcsin(", "arccos(", "arctan("] },
  { label: "Functions", symbols: ["ln(", "log(", "exp(", "sqrt(", "abs(", "sinh(", "cosh(", "tanh("] },
  { label: "Greek", symbols: ["π", "α", "β", "γ", "σ", "μ", "φ", "ψ", "τ", "λ", "ε", "δ"] },
  { label: "DE", symbols: ["y'", "y''", "y'''", "dy/dx", "d²y/dx²", "∂u/∂x"] },
  { label: "Constants", symbols: ["π", "e", "i", "φ", "∞"] },
  { label: "Matrix", symbols: ["[[", "]]", ",", ";", "det(", "inv(", "eigen(", "trace("] },
];

const EXAMPLE_EQUATIONS = [
  "x² - 5x + 6 = 0",
  "y'' + 4y = sin(x)",
  "derivative of x³·sin(x)",
  "∫x²dx",
  "limit x→0 sin(x)/x",
  "determinant [[3,8],[4,6]]",
  "dy/dx = xy",
  "L{e^(3t)}",
  "mean [1,2,3,4,5]",
  "Gamma(5)",
];

/** Normalize a math string for loose comparison */
const normalizeMathStr = (s: string): string =>
  s.toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[·*×]/g, '*')
    .replace(/[−–]/g, '-')
    .replace(/²/g, '^2').replace(/³/g, '^3')
    .replace(/\u00b2/g, '^2').replace(/\u00b3/g, '^3');

const answersMatch = (computed: string, expected: string): boolean => {
  const nc = normalizeMathStr(computed);
  const ne = normalizeMathStr(expected);
  if (nc === ne) return true;
  // Check if all comma-separated parts match (order-insensitive)
  const cParts = nc.split(',').map(s => s.replace(/^[^=]+=/, '').trim()).sort();
  const eParts = ne.split(',').map(s => s.replace(/^[^=]+=/, '').trim()).sort();
  if (cParts.length === eParts.length && cParts.every((p, i) => p === eParts[i])) return true;
  // Check substring containment for partial matches
  return ne.length > 10 && nc.includes(ne) || nc.length > 10 && ne.includes(nc);
};

const DynamicEquationInput = ({ placeholder = "e.g., y'' + 2y' + y = 0", buttonLabel = "Solve", onSolved, solverContext = 'general', expectedAnswer }: DynamicEquationInputProps) => {
  const [equation, setEquation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SolverResult | null>(null);
  const [showToolbar, setShowToolbar] = useState(false);
  const [showExamples, setShowExamples] = useState(false);
  const [partialVar, setPartialVar] = useState("x");

  const handleSolve = useCallback(() => {
    const input = equation.trim();
    if (!input) return;
    setIsLoading(true);
    setTimeout(() => {
      let solveInput = input;
      const n = input.toLowerCase();
      // Auto-prefix based on solver context so plain expressions route correctly
      if (solverContext === 'partial-derivative') {
        const alreadyHasPartial = n.includes("∂") || n.includes("partial") || /d\/d[a-z]/.test(n);
        if (!alreadyHasPartial) {
          solveInput = `∂/∂${partialVar} ${input}`;
        }
      } else if (solverContext === 'derivative') {
        const alreadyHasDeriv = n.includes("derivative") || n.includes("d/dx") || n.includes("differentiate") || n.includes("'");
        if (!alreadyHasDeriv) {
          solveInput = `derivative of ${input}`;
        }
      } else if (solverContext === 'integral') {
        const alreadyHasIntegral = n.includes("integral") || n.includes("∫") || n.includes("antiderivative") || n.includes("integrate");
        if (!alreadyHasIntegral) {
          solveInput = `∫ ${input} dx`;
        }
      } else if (solverContext === 'implicit-diff') {
        const alreadyHasImplicit = n.includes("implicit") || n.includes("dy/dx");
        if (!alreadyHasImplicit) {
          solveInput = `implicit ${input}`;
        }
      }
      const solved = solveEquation(solveInput);
      setResult(solved);
      onSolved?.(solved);
      setIsLoading(false);
    }, 400);
  }, [equation, onSolved, solverContext, partialVar]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSolve();
  };

  const insertSymbol = (sym: string) => {
    setEquation(prev => prev + sym);
  };

  return (
    <div className="space-y-4">
      <div className="card-elevated p-6 sm:p-8">
        <label htmlFor="dynamic-equation-input" className="block text-sm font-medium text-muted-foreground mb-2">
          Enter your equation
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="dynamic-equation-input"
            type="text"
            value={equation}
            onChange={(e) => setEquation(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-all"
            aria-label="Equation input"
          />
          {solverContext === 'partial-derivative' && (
            <select
              value={partialVar}
              onChange={(e) => setPartialVar(e.target.value)}
              className="h-14 px-3 rounded-lg border border-input bg-background text-foreground font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              aria-label="Variable to differentiate with respect to"
            >
              <option value="x">∂/∂x</option>
              <option value="y">∂/∂y</option>
              <option value="z">∂/∂z</option>
              <option value="t">∂/∂t</option>
            </select>
          )}
          <Button
            variant="solve"
            size="xl"
            onClick={handleSolve}
            disabled={!equation.trim() || isLoading}
            className="min-w-[140px]"
          >
            {isLoading ? (
              <RotateCcw className="h-5 w-5 animate-spin" />
            ) : (
              <Play className="h-5 w-5" />
            )}
            {isLoading ? "Solving..." : buttonLabel}
          </Button>
        </div>

        {/* Toolbar toggle buttons */}
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => { setShowToolbar(!showToolbar); setShowExamples(false); }}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-muted/50 hover:bg-muted transition-colors"
          >
            {showToolbar ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            Math Symbols
          </button>
          <button
            onClick={() => { setShowExamples(!showExamples); setShowToolbar(false); }}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-muted/50 hover:bg-muted transition-colors"
          >
            {showExamples ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            Examples
          </button>
        </div>

        {/* Math symbol toolbar */}
        {showToolbar && (
          <div className="mt-3 space-y-2 animate-fade-in">
            {SYMBOL_GROUPS.map(group => (
              <div key={group.label}>
                <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{group.label}</span>
                <div className="flex flex-wrap gap-1 mt-0.5">
                  {group.symbols.map(sym => (
                    <button
                      key={sym}
                      onClick={() => insertSymbol(sym)}
                      className="px-2 py-1 text-xs font-mono rounded border border-border bg-background hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-colors"
                    >
                      {sym}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Example equations */}
        {showExamples && (
          <div className="mt-3 animate-fade-in">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Try these:</span>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {EXAMPLE_EQUATIONS.map(ex => (
                <button
                  key={ex}
                  onClick={() => setEquation(ex)}
                  className="px-2.5 py-1 text-xs font-mono rounded-full border border-border bg-background hover:bg-accent/10 hover:border-accent/30 transition-colors"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Live result display */}
      {result && (
        <div className="card-elevated p-6 sm:p-8 border-l-4 border-l-primary animate-fade-in">
          {(result.equationType || result.method) && (
            <div className="flex flex-wrap gap-2 mb-4">
              {result.equationType && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                  <Tag className="h-3 w-3" />
                  {result.equationType}
                </span>
              )}
              {result.method && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent-foreground border border-accent/20">
                  <Wrench className="h-3 w-3" />
                  {result.method}
                </span>
              )}
            </div>
          )}

          <h3 className="text-lg font-display font-semibold text-foreground mb-4">Step-by-Step Solution</h3>
          <div className="space-y-3">
            {result.steps.map((step) => (
              <div key={step.number} className="flex gap-3">
                <div className="w-7 h-7 rounded-full gradient-bg flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0 mt-0.5">
                  {step.number}
                </div>
                <div className="flex-1">
                  <p className="font-display font-semibold text-foreground text-sm">{step.title}</p>
                  <p className="text-xs text-muted-foreground">{step.content}</p>
                  {step.result && (
                    <div className="code-block text-xs mt-1">
                      <MathDisplay math={step.result} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg bg-success/10 border border-success/20">
            <span className="text-xs font-medium text-success block mb-1">Answer</span>
            <span className="font-mono text-base font-semibold text-foreground">
              <MathDisplay math={result.finalAnswer} />
            </span>
          </div>
          {expectedAnswer && answersMatch(result.finalAnswer, expectedAnswer) && (
            <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-success/10 text-success border border-success/20 animate-fade-in">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Matches worked example
            </div>
          )}
          {solverContext === 'partial-derivative' && equation.trim() && (
            <div className="mt-4 animate-fade-in">
              <h4 className="text-sm font-display font-semibold text-foreground mb-2">3D Surface Visualization</h4>
              <Suspense fallback={<div className="h-[320px] rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground text-sm">Loading 3D plot…</div>}>
                <Surface3DPlot
                  expression={equation.trim()}
                  label={`f(x,y) = ${equation.trim()}`}
                  colorScheme="viridis"
                />
              </Suspense>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DynamicEquationInput;
