import { useState, useCallback, useMemo, useEffect, lazy, Suspense } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw, Tag, Wrench, ChevronDown, ChevronUp, CheckCircle2, History, Trash2, AlertCircle, Keyboard, Copy, Check, Eye, EyeOff, ShieldCheck, HelpCircle, Sparkles, Share2, Link2 } from "lucide-react";
import { solveEquation, SolverResult } from "@/lib/equationSolver";
import MathDisplay from "@/components/ui/math-display";
import { validateMathInput } from "@/lib/inputValidator";
import { getHistory, addToHistory, clearHistory, HistoryEntry } from "@/lib/mathHistory";

const Surface3DPlot = lazy(() => import("@/components/visualization/Surface3DPlot"));
const Plot2D = lazy(() => import("@/components/visualization/Plot2D"));
const PhasePortrait = lazy(() => import("@/components/visualization/PhasePortrait"));

interface DynamicEquationInputProps {
  placeholder?: string;
  buttonLabel?: string;
  onSolved?: (result: SolverResult) => void;
  solverContext?: 'partial-derivative' | 'derivative' | 'integral' | 'implicit-diff' | 'general';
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

const MOBILE_KEYS = [
  ["7", "8", "9", "+", "sin(", "d/dx"],
  ["4", "5", "6", "−", "cos(", "∫"],
  ["1", "2", "3", "×", "tan(", "ln("],
  ["0", ".", "^", "÷", "√(", "π"],
  ["x", "y", "(", ")", "=", "⌫"],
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
  const cParts = nc.split(',').map(s => s.replace(/^[^=]+=/, '').trim()).sort();
  const eParts = ne.split(',').map(s => s.replace(/^[^=]+=/, '').trim()).sort();
  if (cParts.length === eParts.length && cParts.every((p, i) => p === eParts[i])) return true;
  return ne.length > 10 && nc.includes(ne) || nc.length > 10 && ne.includes(nc);
};

/** Autocorrect common input mistakes */
function autocorrectInput(raw: string): { corrected: string; corrections: string[] } {
  let s = raw;
  const corrections: string[] = [];
  
  // Fix missing multiplication: 2x → 2*x, 3sin → 3*sin
  const before1 = s;
  s = s.replace(/(\d)([a-zA-Z(])/g, '$1*$2');
  if (s !== before1) corrections.push("Added multiplication sign");
  
  // Fix unmatched parentheses
  let opens = 0;
  for (const ch of s) { if (ch === '(') opens++; if (ch === ')') opens--; }
  if (opens > 0) { s += ')'.repeat(opens); corrections.push(`Added ${opens} closing parenthes${opens > 1 ? 'es' : 'is'}`); }
  
  // Fix common typos
  const before3 = s;
  s = s.replace(/\bsim\(/g, 'sin(').replace(/\bcso\(/g, 'cos(').replace(/\btna\(/g, 'tan(');
  if (s !== before3) corrections.push("Fixed function name typo");

  return { corrected: s, corrections };
}

/** Detect if input looks like an ODE */
function looksLikeODE(input: string): boolean {
  const n = input.toLowerCase();
  return /y['′]/.test(n) || /dy\/dx/.test(n) || /d²y/.test(n) || /y''/.test(n) || /y'''/.test(n) || /d\^2y/.test(n);
}

/** Detect if the result should show a 2D plot */
function shouldShowPlot(result: SolverResult): { show: boolean; expression?: string; type?: 'function' | 'slope-field' } {
  const type = result.equationType?.toLowerCase() || '';
  const answer = result.finalAnswer || '';
  if (type.includes('derivative') && answer) {
    const match = answer.match(/=\s*(.+)$/);
    if (match) return { show: true, expression: match[1].trim(), type: 'function' };
  }
  if (type.includes('integral') && answer) {
    const match = answer.match(/=\s*(.+?)(?:\s*\+\s*C)?$/);
    if (match) return { show: true, expression: match[1].trim(), type: 'function' };
  }
  if (type.includes('quadratic') && answer.includes('x =')) {
    const stepContent = result.steps?.[0]?.result || '';
    if (stepContent) return { show: true, expression: stepContent.replace(/\s*=\s*0.*/, ''), type: 'function' };
  }
  if (type.includes('gradient') || type.includes('optimization')) {
    const fMatch = result.steps?.[0]?.content?.match(/f\(x\)\s*=\s*(.+)/);
    if (fMatch) return { show: true, expression: fMatch[1].trim(), type: 'function' };
  }
  if ((type.includes('separable') || type.includes('first-order')) && answer.includes('y')) {
    return { show: true, expression: 'x*y', type: 'slope-field' };
  }
  return { show: false };
}

/** Detect if we should show a phase portrait */
function shouldShowPhasePortrait(result: SolverResult): boolean {
  const type = result.equationType?.toLowerCase() || '';
  return type.includes('system') || type.includes('phase') || type.includes('autonomous');
}

const INPUT_GUIDE_TIPS = [
  { input: "x² - 5x + 6 = 0", desc: "Quadratic equation" },
  { input: "derivative of x³·sin(x)", desc: "Find derivative" },
  { input: "∫x²dx", desc: "Integrate" },
  { input: "y'' + 4y = sin(x)", desc: "Differential equation" },
  { input: "dy/dx = xy", desc: "First-order ODE" },
  { input: "limit x→0 sin(x)/x", desc: "Evaluate limit" },
  { input: "∂/∂x (x²y + y³)", desc: "Partial derivative" },
  { input: "L{e^(3t)}", desc: "Laplace transform" },
];

const DynamicEquationInput = ({ placeholder = "e.g., y'' + 2y' + y = 0", buttonLabel = "Solve", onSolved, solverContext = 'general', expectedAnswer }: DynamicEquationInputProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [equation, setEquation] = useState(searchParams.get('eq') || "");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SolverResult | null>(null);
  const [showToolbar, setShowToolbar] = useState(false);
  const [showExamples, setShowExamples] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showMobileKeyboard, setShowMobileKeyboard] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [partialVar, setPartialVar] = useState("x");
  const [history, setHistoryState] = useState<HistoryEntry[]>([]);
  const [copied, setCopied] = useState(false);
  const [stepRevealMode, setStepRevealMode] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState(0);
  const [verification, setVerification] = useState<{ verified: boolean; details: string } | null>(null);
  const [simplifiedInput, setSimplifiedInput] = useState<string | null>(null);
  const [autocorrections, setAutocorrections] = useState<string[]>([]);
  const [linkCopied, setLinkCopied] = useState(false);
  // Initial conditions for ODEs
  const [showInitialConditions, setShowInitialConditions] = useState(false);
  const [x0, setX0] = useState("0");
  const [y0, setY0] = useState("0");
  // Graph constant slider
  const [graphConstant, setGraphConstant] = useState(1);

  // Auto-detect ODE input for initial conditions
  const isODE = useMemo(() => looksLikeODE(equation), [equation]);

  // Auto-solve if equation comes from URL param
  useEffect(() => {
    const eqParam = searchParams.get('eq');
    if (eqParam && !result) {
      setEquation(eqParam);
      // Auto-solve after a short delay
      const timer = setTimeout(() => {
        const solved = solveEquation(eqParam);
        setResult(solved);
        setVerification(solved.verification ? { verified: solved.verification.verified, details: solved.verification.details } : null);
        onSolved?.(solved);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, []); // only on mount

  const loadHistory = useCallback(() => {
    setHistoryState(getHistory());
  }, []);

  const handleSolve = useCallback(() => {
    const input = equation.trim();
    if (!input) return;

    // Autocorrect
    const { corrected, corrections } = autocorrectInput(input);
    if (corrections.length > 0) {
      setEquation(corrected);
      setAutocorrections(corrections);
    } else {
      setAutocorrections([]);
    }
    const solveInput0 = corrections.length > 0 ? corrected : input;

    const validation = validateMathInput(solveInput0);
    if (!validation.valid) {
      setValidationError(validation.error + (validation.suggestion ? ` ${validation.suggestion}` : ''));
      return;
    }
    setValidationError(null);

    // Update URL with equation for shareability
    setSearchParams({ eq: solveInput0 }, { replace: true });

    setIsLoading(true);
    setRevealedSteps(0);
    setStepRevealMode(false);
    setTimeout(() => {
      let solveInput = solveInput0;
      const n = solveInput0.toLowerCase();
      if (solverContext === 'partial-derivative') {
        const alreadyHasPartial = n.includes("∂") || n.includes("partial") || /d\/d[a-z]/.test(n);
        if (!alreadyHasPartial) solveInput = `∂/∂${partialVar} ${solveInput0}`;
      } else if (solverContext === 'derivative') {
        const alreadyHasDeriv = n.includes("derivative") || n.includes("d/dx") || n.includes("differentiate") || n.includes("'");
        if (!alreadyHasDeriv) solveInput = `derivative of ${solveInput0}`;
      } else if (solverContext === 'integral') {
        const alreadyHasIntegral = n.includes("integral") || n.includes("∫") || n.includes("antiderivative") || n.includes("integrate");
        if (!alreadyHasIntegral) solveInput = `∫ ${solveInput0} dx`;
      } else if (solverContext === 'implicit-diff') {
        const alreadyHasImplicit = n.includes("implicit") || n.includes("dy/dx");
        if (!alreadyHasImplicit) solveInput = `implicit ${solveInput0}`;
      }

      // Append initial conditions if provided
      if (isODE && showInitialConditions && x0 && y0) {
        solveInput += `, y(${x0}) = ${y0}`;
      }

      const solved = solveEquation(solveInput);
      const simplified = solveInput !== solveInput0 ? solveInput : null;
      setSimplifiedInput(simplified);
      setResult(solved);
      onSolved?.(solved);
      setIsLoading(false);

      setVerification(solved.verification ? { verified: solved.verification.verified, details: solved.verification.details } : null);

      addToHistory({
        equation: solveInput0,
        finalAnswer: solved.finalAnswer,
        equationType: solved.equationType,
      });
    }, 400);
  }, [equation, onSolved, solverContext, partialVar, isODE, showInitialConditions, x0, y0, setSearchParams]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSolve();
  };

  const insertSymbol = (sym: string) => {
    if (sym === "⌫") {
      setEquation(prev => prev.slice(0, -1));
    } else {
      setEquation(prev => prev + sym);
    }
  };

  const copyAnswer = () => {
    if (result?.finalAnswer) {
      navigator.clipboard.writeText(result.finalAnswer).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  const shareSolution = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('eq', equation.trim());
    navigator.clipboard.writeText(url.toString()).then(() => {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2500);
    });
  };

  const plotInfo = result ? shouldShowPlot(result) : { show: false };
  const showPhase = result ? shouldShowPhasePortrait(result) : false;
  const visibleSteps = stepRevealMode ? revealedSteps : (result?.steps.length || 0);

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
            onChange={(e) => { setEquation(e.target.value); setValidationError(null); }}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className={`flex-1 h-14 px-5 rounded-lg border ${validationError ? 'border-destructive' : 'border-input'} bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-all`}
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
            {isLoading ? <RotateCcw className="h-5 w-5 animate-spin" /> : <Play className="h-5 w-5" />}
            {isLoading ? "Solving..." : buttonLabel}
          </Button>
        </div>

        {/* Live LaTeX Preview */}
        {equation.trim().length > 0 && (
          <div className="mt-3 p-3 rounded-lg border border-border bg-muted/30 min-h-[44px] flex items-center gap-2">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider shrink-0">Preview</span>
            <div className="text-lg overflow-x-auto">
              <MathDisplay math={equation.trim()} />
            </div>
          </div>
        )}

        {/* Autocorrect notice */}
        {autocorrections.length > 0 && (
          <div className="mt-2 flex items-center gap-2 text-xs text-primary animate-fade-in">
            <Sparkles className="h-3.5 w-3.5 flex-shrink-0" />
            <span>Autocorrected: {autocorrections.join(', ')}</span>
          </div>
        )}

        {/* Initial Conditions for ODEs */}
        {isODE && (
          <div className="mt-3 animate-fade-in">
            <button
              onClick={() => setShowInitialConditions(!showInitialConditions)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground px-2.5 py-1.5 rounded-md bg-muted/50 hover:bg-muted transition-colors"
            >
              {showInitialConditions ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              Initial Conditions (Cauchy Problem)
            </button>
            {showInitialConditions && (
              <div className="mt-2 flex flex-wrap items-center gap-3 p-3 rounded-lg border border-border bg-muted/20">
                <div className="flex items-center gap-1.5">
                  <label className="text-xs font-medium text-muted-foreground whitespace-nowrap">x₀ =</label>
                  <input
                    type="text"
                    value={x0}
                    onChange={(e) => setX0(e.target.value)}
                    className="w-16 h-8 px-2 text-sm font-mono rounded border border-input bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  <label className="text-xs font-medium text-muted-foreground whitespace-nowrap">y(x₀) =</label>
                  <input
                    type="text"
                    value={y0}
                    onChange={(e) => setY0(e.target.value)}
                    className="w-16 h-8 px-2 text-sm font-mono rounded border border-input bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {validationError && (
          <div className="mt-2 flex items-center gap-2 text-sm text-destructive animate-fade-in">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Always-visible math keyboard */}
        <div className="mt-3 grid grid-cols-6 gap-1">
          {MOBILE_KEYS.flat().map((key, i) => (
            <button
              key={`${key}-${i}`}
              onClick={() => insertSymbol(key)}
              className="h-9 text-sm font-mono rounded-lg border border-border bg-background hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-colors active:scale-95"
            >
              {key}
            </button>
          ))}
        </div>

        {/* Toolbar toggle buttons */}
        <div className="flex flex-wrap gap-2 mt-3">
          <button
            onClick={() => { setShowToolbar(!showToolbar); setShowExamples(false); setShowHistory(false); setShowGuide(false); }}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-muted/50 hover:bg-muted transition-colors"
          >
            {showToolbar ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            More Symbols
          </button>
          <button
            onClick={() => { setShowGuide(!showGuide); setShowToolbar(false); setShowExamples(false); setShowHistory(false); }}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-muted/50 hover:bg-muted transition-colors"
          >
            <HelpCircle className="h-3 w-3" />
            How to Write Equations
          </button>
          <button
            onClick={() => { setShowExamples(!showExamples); setShowToolbar(false); setShowHistory(false); setShowGuide(false); }}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-muted/50 hover:bg-muted transition-colors"
          >
            {showExamples ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            Examples
          </button>
          <button
            onClick={() => { setShowHistory(!showHistory); setShowToolbar(false); setShowExamples(false); setShowGuide(false); loadHistory(); }}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-muted/50 hover:bg-muted transition-colors"
          >
            <History className="h-3 w-3" />
            History
          </button>
        </div>

        {/* How to write equations guide */}
        {showGuide && (
          <div className="mt-3 animate-fade-in p-4 rounded-lg border border-border bg-muted/30">
            <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1.5">
              <HelpCircle className="h-4 w-4 text-primary" />
              How to Write Equations for Accurate Results
            </h4>
            <div className="space-y-2 text-xs text-muted-foreground">
              <p>Use standard math notation. The solver auto-detects equation type and simplifies before solving.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2">
                {INPUT_GUIDE_TIPS.map(tip => (
                  <button
                    key={tip.input}
                    onClick={() => setEquation(tip.input)}
                    className="text-left px-2.5 py-1.5 rounded-md border border-border bg-background hover:bg-primary/5 hover:border-primary/20 transition-colors"
                  >
                    <span className="font-mono text-foreground">{tip.input}</span>
                    <span className="block text-[10px] text-muted-foreground">{tip.desc}</span>
                  </button>
                ))}
              </div>
              <div className="mt-3 space-y-1 text-[11px]">
                <p><strong className="text-foreground">Tips:</strong></p>
                <p>• Use <code className="px-1 py-0.5 rounded bg-muted text-foreground">^</code> for powers: <code className="px-1 py-0.5 rounded bg-muted text-foreground">x^2</code></p>
                <p>• Use <code className="px-1 py-0.5 rounded bg-muted text-foreground">*</code> for multiplication: <code className="px-1 py-0.5 rounded bg-muted text-foreground">2*x</code> or just <code className="px-1 py-0.5 rounded bg-muted text-foreground">2x</code></p>
                <p>• Use <code className="px-1 py-0.5 rounded bg-muted text-foreground">y'</code> or <code className="px-1 py-0.5 rounded bg-muted text-foreground">dy/dx</code> for derivatives in ODEs</p>
                <p>• LaTeX input like <code className="px-1 py-0.5 rounded bg-muted text-foreground">\frac&#123;1&#125;&#123;x&#125;</code> is auto-converted</p>
                <p>• Parentheses matter: <code className="px-1 py-0.5 rounded bg-muted text-foreground">sin(x)</code> not <code className="px-1 py-0.5 rounded bg-muted text-foreground">sinx</code></p>
              </div>
            </div>
          </div>
        )}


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

        {/* History panel */}
        {showHistory && (
          <div className="mt-3 animate-fade-in">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Recent equations</span>
              {history.length > 0 && (
                <button
                  onClick={() => { clearHistory(); setHistoryState([]); }}
                  className="inline-flex items-center gap-1 text-[10px] text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear
                </button>
              )}
            </div>
            {history.length === 0 ? (
              <p className="text-xs text-muted-foreground">No history yet. Solve an equation to see it here.</p>
            ) : (
              <div className="space-y-1 max-h-48 overflow-y-auto">
                {history.slice(0, 15).map((entry, i) => (
                  <button
                    key={i}
                    onClick={() => { setEquation(entry.equation); setShowHistory(false); }}
                    className="w-full text-left px-3 py-2 rounded-lg border border-border bg-background hover:bg-muted/50 transition-colors"
                  >
                    <span className="font-mono text-xs text-foreground">{entry.equation}</span>
                    <span className="block text-[10px] text-muted-foreground truncate">→ {entry.finalAnswer}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Live result display */}
      {result && (
        <div className="card-elevated p-6 sm:p-8 border-l-4 border-l-primary animate-fade-in">
          {/* Simplified input display */}
          {simplifiedInput && (
            <div className="mb-4 p-3 rounded-lg bg-muted/50 border border-border">
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-1">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Interpreted as
              </div>
              <span className="font-mono text-sm text-foreground">
                <MathDisplay math={simplifiedInput} />
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 mb-4">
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
            {/* Confidence badge */}
            {result.verification && (
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                result.verification.confidence === 'exact' 
                  ? 'bg-success/10 text-success border-success/20'
                  : result.verification.confidence === 'high'
                  ? 'bg-success/10 text-success border-success/20'
                  : result.verification.confidence === 'approximate'
                  ? 'bg-warning/10 text-warning-foreground border-warning/20'
                  : 'bg-muted/50 text-muted-foreground border-border'
              }`}>
                <ShieldCheck className="h-3 w-3" />
                {result.verification.confidence === 'exact' ? '✅ Verified Exact' 
                  : result.verification.confidence === 'high' ? '✅ Verified'
                  : result.verification.confidence === 'approximate' ? '⚠ Approximate'
                  : 'Computed'}
              </span>
            )}
            {result.secondaryMethod && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-muted/50 text-muted-foreground border border-border">
                Cross-checked: {result.secondaryMethod}
              </span>
            )}
          </div>

          {/* Step reveal controls */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-display font-semibold text-foreground">Step-by-Step Solution</h3>
            <div className="flex gap-1">
              <button
                onClick={() => { setStepRevealMode(!stepRevealMode); if (!stepRevealMode) setRevealedSteps(0); }}
                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-muted/50 hover:bg-muted transition-colors"
              >
                {stepRevealMode ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                {stepRevealMode ? 'Show All' : 'Step-by-Step'}
              </button>
            </div>
          </div>

          {stepRevealMode && revealedSteps < result.steps.length && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setRevealedSteps(prev => prev + 1)}
              className="mb-3"
            >
              Reveal Next Step ({revealedSteps}/{result.steps.length})
            </Button>
          )}

          <div className="space-y-3">
            {result.steps.slice(0, visibleSteps).map((step) => (
              <div key={step.number} className="flex gap-3 animate-fade-in">
                <div className="w-7 h-7 rounded-full gradient-bg flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0 mt-0.5">
                  {step.number}
                </div>
                <div className="flex-1">
                  <p className="font-display font-semibold text-foreground text-sm">{step.title}</p>
                  <p className="text-xs text-muted-foreground">{step.content}</p>
                  {step.rule && (
                    <span className="inline-block mt-0.5 px-1.5 py-0.5 text-[10px] font-medium rounded bg-primary/5 text-primary border border-primary/10">
                      Rule: {step.rule}
                    </span>
                  )}
                  {step.why && (
                    <p className="text-[10px] text-muted-foreground/70 italic mt-0.5">Why: {step.why}</p>
                  )}
                  {step.result && (
                    <div className="code-block text-xs mt-1">
                      <MathDisplay math={step.result} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {(!stepRevealMode || revealedSteps >= result.steps.length) && (
            <div className="mt-4 p-3 rounded-lg bg-success/10 border border-success/20">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-success block mb-1">Answer</span>
                <div className="flex items-center gap-2">
                  <button onClick={shareSolution} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                    {linkCopied ? <Check className="h-3 w-3" /> : <Link2 className="h-3 w-3" />}
                    {linkCopied ? 'Link copied!' : 'Share'}
                  </button>
                  <button onClick={copyAnswer} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                    {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
              <span className="font-mono text-base font-semibold text-foreground">
                <MathDisplay math={result.finalAnswer} />
              </span>
            </div>
          )}

          {/* Numeric value display */}
          {result.numericValue !== undefined && (
            <div className="mt-2 px-3 py-1.5 rounded-lg bg-muted/50 border border-border text-xs">
              <span className="font-medium text-muted-foreground">Numeric value: </span>
              <span className="font-mono text-foreground">{result.numericValue}</span>
            </div>
          )}

          {/* Verification details */}
          {result.verification && (
            <div className={`mt-2 text-xs px-3 py-2 rounded-lg border ${
              result.verification.verified ? 'bg-success/5 text-success border-success/10' : 'bg-warning/5 text-warning-foreground border-warning/10'
            }`}>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="font-medium">Verified by math engine</span>
              </div>
              <p className="mt-0.5 opacity-80">{result.verification.details}</p>
              {result.verification.method && (
                <p className="mt-0.5 opacity-60">Method: {result.verification.method}</p>
              )}
            </div>
          )}

          {expectedAnswer && answersMatch(result.finalAnswer, expectedAnswer) && (
            <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-success/10 text-success border border-success/20 animate-fade-in">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Matches worked example
            </div>
          )}

          {/* 2D Plot with constant slider for ODE solutions */}
          {plotInfo.show && plotInfo.expression && (
            <div className="mt-4">
              {/* Graph constant slider for ODE solutions */}
              {isODE && (
                <div className="flex items-center gap-3 mb-2 p-2 rounded-lg bg-muted/30 border border-border">
                  <label className="text-xs font-medium text-muted-foreground whitespace-nowrap">C =</label>
                  <input
                    type="range"
                    min="-5"
                    max="5"
                    step="0.1"
                    value={graphConstant}
                    onChange={(e) => setGraphConstant(parseFloat(e.target.value))}
                    className="flex-1 h-2 accent-primary"
                  />
                  <span className="text-xs font-mono text-foreground w-10 text-right">{graphConstant.toFixed(1)}</span>
                </div>
              )}
              <Suspense fallback={<div className="h-[280px] rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground text-sm">Loading graph…</div>}>
                <Plot2D
                  expression={plotInfo.expression}
                  label={`Graph: ${plotInfo.expression}`}
                  type={plotInfo.type}
                />
              </Suspense>
            </div>
          )}

          {/* Phase Portrait for systems */}
          {showPhase && (
            <Suspense fallback={<div className="h-[320px] mt-4 rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground text-sm">Loading phase portrait…</div>}>
              <PhasePortrait
                f={(x, y) => -y}
                g={(x, y) => x}
                label="Phase Portrait"
              />
            </Suspense>
          )}

          {/* 3D Plot for partial derivatives */}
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
