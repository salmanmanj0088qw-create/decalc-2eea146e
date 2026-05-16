import { useState, useCallback, useMemo, useEffect, useRef, lazy, Suspense } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw, Tag, Wrench, ChevronDown, ChevronUp, CheckCircle2, History, Trash2, AlertCircle, HelpCircle, Sparkles, Copy, Check, Eye, EyeOff, ShieldCheck, Link2, Download, FileText, Microscope, FileDown, FileCode } from "lucide-react";
import { solveEquation, SolverResult } from "@/lib/equationSolver";
import MathDisplay from "@/components/ui/math-display";
import { validateMathInput } from "@/lib/inputValidator";
import { getHistory, addToHistory, clearHistory, HistoryEntry } from "@/lib/mathHistory";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import PrivacyAssurance from "@/components/calculator/PrivacyAssurance";
import { classifyEquation, type ClassificationResult } from "@/lib/equationClassifier";
// Export helpers (LaTeX/Text/PDF) are lazy-imported on click — jspdf alone
// is ~600 KB and is not needed for the initial paint of the solver.
const exportAsLaTeX = (eq: string, result: SolverResult) =>
  import("@/lib/solutionExport").then((m) => m.exportAsLaTeX(eq, result));
const exportAsText = (eq: string, result: SolverResult) =>
  import("@/lib/solutionExport").then((m) => m.exportAsText(eq, result));
const exportAsPDF = (eq: string, result: SolverResult) =>
  import("@/lib/solutionExport").then((m) => m.exportAsPDF(eq, result));
import { parseODEToSlopeFunction, parseToPhasePortrait } from "@/lib/odeSlopeParser";
import { getCachedResult, setCachedResult } from "@/lib/solverCache";
import { parseLatexToMath, containsLatex } from "@/lib/latexParser";
import { parseCombinedInput, formatConditions } from "@/lib/combinedInputParser";
import MethodPicker, { type SolveMethod, methodToPrefix } from "@/components/calculator/MethodPicker";
import { buildSubstitutionPalette, HighlightedText, SubstitutionLegend } from "@/components/calculator/SubstitutionHighlighter";
import SimilarProblems from "@/components/calculator/SimilarProblems";
// InputIntelligence (camera/voice/NLP) is below-the-fold-of-attention and
// pulls in the Supabase client; defer it.
const InputIntelligence = lazy(() =>
  import("@/components/calculator/InputIntelligence").then((m) => ({ default: m.InputIntelligence }))
);
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useLang } from "@/lib/i18n";

const NumericalToggle = lazy(() => import("@/components/calculator/NumericalToggle"));
const MathLiveInput = lazy(() => import("@/components/calculator/MathLiveInput"));
const AlternativeMethodsDisplay = lazy(() => import("@/components/calculator/AlternativeMethodsDisplay"));
const StepByStepGrading = lazy(() => import("@/components/calculator/StepByStepGrading"));
const EnhancedGraphInsights = lazy(() => import("@/components/visualization/EnhancedGraphInsights"));

const Surface3DPlot = lazy(() => import("@/components/visualization/Surface3DPlot"));
const Plot2D = lazy(() => import("@/components/visualization/Plot2D"));
const PhasePortrait = lazy(() => import("@/components/visualization/PhasePortrait"));
const InteractiveSlopeField = lazy(() => import("@/components/visualization/InteractiveSlopeField"));
const SolutionVerifier = lazy(() => import("@/components/calculator/SolutionVerifier"));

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

/** Smart input suggestions based on partial input */
const SUGGESTION_RULES: { pattern: RegExp; suggestions: string[] }[] = [
  { pattern: /^deriv/i, suggestions: ["derivative of sin(x)", "derivative of x^3", "derivative of e^(2x)"] },
  { pattern: /^∫|^int/i, suggestions: ["∫x²dx", "∫sin(x)dx", "∫e^x dx", "∫1/x dx"] },
  { pattern: /^y['′]/i, suggestions: ["y' + 2y = 0", "y'' - 3y' + 2y = 0", "y' = xy"] },
  { pattern: /^dy/i, suggestions: ["dy/dx = x²", "dy/dx = xy", "dy/dx + 2y = sin(x)"] },
  { pattern: /^lim/i, suggestions: ["limit x→0 sin(x)/x", "limit x→∞ (1+1/x)^x", "limit x→0 (e^x-1)/x"] },
  { pattern: /^det/i, suggestions: ["determinant [[3,8],[4,6]]", "determinant [[1,2,3],[4,5,6],[7,8,9]]"] },
  { pattern: /^x\^?2|^x²/i, suggestions: ["x² - 5x + 6 = 0", "x² + 3x - 10 = 0", "2x² - 8 = 0"] },
  { pattern: /^sin/i, suggestions: ["sin(x)^2 + cos(x)^2", "derivative of sin(x)", "∫sin(x)dx"] },
  { pattern: /^L\{|^laplace/i, suggestions: ["L{e^(3t)}", "L{sin(2t)}", "L{t^2}"] },
  { pattern: /^∂|^partial/i, suggestions: ["∂/∂x (x²y + y³)", "∂/∂y (xy² + x)", "∂²f/∂x² (x²y)"] },
];

function getSuggestions(input: string): string[] {
  if (input.length < 2) return [];
  for (const rule of SUGGESTION_RULES) {
    if (rule.pattern.test(input)) {
      return rule.suggestions.filter(s => s.toLowerCase() !== input.toLowerCase());
    }
  }
  // Fuzzy match against examples
  const lower = input.toLowerCase();
  return EXAMPLE_EQUATIONS.filter(e => e.toLowerCase().includes(lower) && e.toLowerCase() !== lower).slice(0, 3);
}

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

function autocorrectInput(raw: string): { corrected: string; corrections: string[] } {
  let s = raw;
  const corrections: string[] = [];
  const before1 = s;
  s = s.replace(/(\d)([a-zA-Z(])/g, '$1*$2');
  if (s !== before1) corrections.push("Added multiplication sign");
  let opens = 0;
  for (const ch of s) { if (ch === '(') opens++; if (ch === ')') opens--; }
  if (opens > 0) { s += ')'.repeat(opens); corrections.push(`Added ${opens} closing parenthes${opens > 1 ? 'es' : 'is'}`); }
  const before3 = s;
  s = s.replace(/\bsim\(/g, 'sin(').replace(/\bcso\(/g, 'cos(').replace(/\btna\(/g, 'tan(');
  if (s !== before3) corrections.push("Fixed function name typo");
  return { corrected: s, corrections };
}

function looksLikeODE(input: string): boolean {
  const n = input.toLowerCase();
  return /y['′]/.test(n) || /dy\/dx/.test(n) || /d²y/.test(n) || /y''/.test(n) || /y'''/.test(n) || /d\^2y/.test(n);
}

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

function shouldShowPhasePortrait(result: SolverResult): boolean {
  const type = result.equationType?.toLowerCase() || '';
  // Auto-show whenever the result is a system, autonomous, or carries
  // explicit equilibria/trajectories computed by the nonlinear-system solver.
  if ((result as any).equilibria || (result as any).phaseTrajectories) return true;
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

const DynamicEquationInput = ({ placeholder = "e.g., y'' + 2y' + y = 0", buttonLabel, onSolved, solverContext = 'general', expectedAnswer }: DynamicEquationInputProps) => {
  const { t } = useLang();
  const resolvedButtonLabel = buttonLabel ?? t("solve");
  const [searchParams, setSearchParams] = useSearchParams();
  const [equation, setEquation] = useState(searchParams.get('eq') || "");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SolverResult | null>(null);
  const [showToolbar, setShowToolbar] = useState(false);
  const [showExamples, setShowExamples] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [partialVar, setPartialVar] = useState("x");
  const [history, setHistoryState] = useState<HistoryEntry[]>([]);
  const [copied, setCopied] = useState(false);
  const [stepRevealMode, setStepRevealMode] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState(0);
  const [simplifiedInput, setSimplifiedInput] = useState<string | null>(null);
  const [autocorrections, setAutocorrections] = useState<string[]>([]);
  const [visualMode, setVisualMode] = useState<boolean>(() => {
    try { return localStorage.getItem('mathInputMode') === 'visual'; } catch { return false; }
  });
  const toggleVisualMode = () => {
    setVisualMode((v) => {
      const next = !v;
      try { localStorage.setItem('mathInputMode', next ? 'visual' : 'plain'); } catch {}
      return next;
    });
  };
  const [linkCopied, setLinkCopied] = useState(false);
  const [showInitialConditions, setShowInitialConditions] = useState(false);
  const [x0, setX0] = useState("0");
  const [y0, setY0] = useState("0");
  const [graphConstant, setGraphConstant] = useState(1);
  // New: auto-solve toggle & focus mode
  const [autoSolve, setAutoSolve] = useState(false);
  const [focusMode, setFocusMode] = useState<'quick' | 'detailed'>('detailed');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showClassifier, setShowClassifier] = useState(false);
  const [showVerifier, setShowVerifier] = useState(false);
  const [classification, setClassification] = useState<ClassificationResult | null>(null);
  const [latexDetected, setLatexDetected] = useState(false);
  const [latexTransformations, setLatexTransformations] = useState<string[]>([]);
  // Sprint A: chosen "Solve as ___" method (auto = no override).
  const [chosenMethod, setChosenMethod] = useState<SolveMethod>("auto");
  // Sprint A: conditions extracted from "y' = xy, y(0)=1" inline syntax.
  const [extractedConditions, setExtractedConditions] = useState<string>("");

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isODE = useMemo(() => looksLikeODE(equation), [equation]);
  const suggestions = useMemo(() => getSuggestions(equation.trim()), [equation]);

  // Auto-solve from URL param on mount
  useEffect(() => {
    const eqParam = searchParams.get('eq');
    if (eqParam && !result) {
      setEquation(eqParam);
      const timer = setTimeout(() => {
        const solved = solveEquation(eqParam);
        setResult(solved);
        onSolved?.(solved);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, []); // only on mount

  const loadHistory = useCallback(() => {
    setHistoryState(getHistory());
  }, []);

  const executeSolve = useCallback((inputOverride?: string) => {
    const input = (inputOverride || equation).trim();
    if (!input) return;

    // Sprint A — A2: extract any inline initial conditions like
    //   "y'' + 25y = 0, y(0)=1, y'(0)=2"
    // and feed them through the solver while keeping the input field clean.
    const combined = parseCombinedInput(input);
    const equationOnly = combined.hasConditions ? combined.equation : input;
    if (combined.hasConditions) {
      setExtractedConditions(formatConditions(combined.conditions));
    } else {
      setExtractedConditions("");
    }

    const { corrected, corrections } = autocorrectInput(equationOnly);
    
    // LaTeX detection and parsing
    let processedInput = corrections.length > 0 ? corrected : input;
    if (containsLatex(processedInput)) {
      const parsed = parseLatexToMath(processedInput);
      processedInput = parsed.result;
      setLatexDetected(true);
      setLatexTransformations(parsed.transformations);
      setEquation(processedInput);
    } else {
      setLatexDetected(false);
      setLatexTransformations([]);
    }

    if (corrections.length > 0 && !inputOverride && !containsLatex(input)) {
      setEquation(corrected);
      setAutocorrections(corrections);
    } else if (!containsLatex(input)) {
      setAutocorrections([]);
    }
    const solveInput0 = processedInput;

    const validation = validateMathInput(solveInput0);
    if (!validation.valid) {
      setValidationError(validation.error + (validation.suggestion ? ` ${validation.suggestion}` : ''));
      return;
    }
    setValidationError(null);
    setSearchParams({ eq: solveInput0 }, { replace: true });
    setIsLoading(true);
    setRevealedSteps(0);
    setStepRevealMode(false);
    setShowSuggestions(false);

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

      if (isODE && showInitialConditions && x0 && y0) {
        solveInput += `, y(${x0}) = ${y0}`;
      }
      // Sprint A — A2: append any inline conditions extracted from the input.
      if (combined.hasConditions) {
        solveInput += `, ${formatConditions(combined.conditions)}`;
      }
      // Sprint A — A1: prepend method-picker hint so the engine labels the
      // solution with the user's chosen method.
      const finalSolveInput = methodToPrefix(chosenMethod) + solveInput;

      // Check cache first
      const cached = getCachedResult(finalSolveInput);
      let solved: SolverResult;
      if (cached) {
        solved = cached;
      } else {
        solved = solveEquation(finalSolveInput);
        setCachedResult(finalSolveInput, solved);
      }

      const simplified = solveInput !== solveInput0 ? solveInput : null;
      setSimplifiedInput(simplified);
      setResult(solved);
      onSolved?.(solved);
      
      // Run classifier
      try { setClassification(classifyEquation(solveInput)); } catch { setClassification(null); }
      
      setIsLoading(false);

      addToHistory({
        equation: solveInput0,
        finalAnswer: solved.finalAnswer,
        equationType: solved.equationType,
      });
    }, 200);
  }, [equation, onSolved, solverContext, partialVar, isODE, showInitialConditions, x0, y0, setSearchParams, chosenMethod]);

  // Debounced auto-solve
  const handleInputChange = useCallback((value: string) => {
    setEquation(value);
    setValidationError(null);
    setShowSuggestions(value.trim().length >= 2);

    if (autoSolve && value.trim().length >= 3) {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        executeSolve(value);
      }, 400);
    }
  }, [autoSolve, executeSolve]);

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") { setShowSuggestions(false); executeSolve(); }
    if (e.key === "Escape") setShowSuggestions(false);
  };

  const insertSymbol = (sym: string) => {
    if (sym === "⌫") {
      setEquation(prev => prev.slice(0, -1));
    } else {
      setEquation(prev => prev + sym);
    }
  };

  // Phase 2: when AI returns a parsed equation, use it directly.
  const handleAIEquation = useCallback((eq: string) => {
    setEquation(eq);
    setValidationError(null);
    setShowSuggestions(false);
    if (autoSolve) {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => executeSolve(eq), 300);
    }
  }, [autoSolve, executeSolve]);

  // Phase 2: smart paste — if pasted text looks like prose (3+ words, no =/operators),
  // route it through the NLP edge function instead of dumping raw English in the box.
  const handleSmartPaste = useCallback(async (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").trim();
    if (!pasted) return;
    const wordCount = pasted.split(/\s+/).filter(w => /^[a-zA-Z]{2,}$/.test(w)).length;
    const hasMathOps = /[=+\-*/^√∫∑]|y'|dy\/dx|d\/d/.test(pasted);
    if (wordCount >= 3 && !hasMathOps && pasted.length < 400) {
      e.preventDefault();
      toast.info("Detected plain English — converting…");
      try {
        const { data, error } = await supabase.functions.invoke("nlp-equation", { body: { text: pasted } });
        if (error) throw error;
        if (data?.equation) {
          handleAIEquation(data.equation);
          toast.success("Equation extracted from pasted text");
        } else {
          setEquation(pasted);
          toast.warning("No math detected in paste — kept as-is");
        }
      } catch (err: any) {
        setEquation(pasted);
        toast.error("Smart paste failed", { description: err?.message?.slice(0, 100) });
      }
    }
  }, [handleAIEquation]);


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

  const selectSuggestion = (s: string) => {
    setEquation(s);
    setShowSuggestions(false);
    inputRef.current?.focus();
    if (autoSolve) {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => executeSolve(s), 200);
    }
  };

  const plotInfo = result ? shouldShowPlot(result) : { show: false };
  const showPhase = result ? shouldShowPhasePortrait(result) : false;
  const visibleSteps = stepRevealMode ? revealedSteps : (result?.steps.length || 0);
  // Phase-1 Pedagogy Polish — color palette for substitutions across steps.
  const subPalette = useMemo(
    () => (result ? buildSubstitutionPalette(result.steps) : []),
    [result]
  );

  // Pre-fill input from a similar-problem chip, then auto-solve.
  const handleSimilarPick = useCallback((eq: string) => {
    setEquation(eq);
    setSearchParams({ eq }, { replace: true });
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => executeSolve(eq), 150);
    // Scroll input into view so the user sees the new problem queue up.
    setTimeout(() => inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
  }, [executeSolve, setSearchParams]);

  return (
    <div className="space-y-4">
      {/* ═══════ INPUT SECTION ═══════ */}
      <div className="card-elevated p-4 sm:p-6 relative z-30">
        {/* Sticky input row */}
        <div className="sticky top-16 z-30 backdrop-blur-sm bg-background/95 -mx-4 sm:-mx-6 px-4 sm:px-6 pt-3 pb-2 border-b border-border shadow-sm rounded-t-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
          <label htmlFor="dynamic-equation-input" className="block text-sm font-medium text-muted-foreground">
            Enter your equation
          </label>
          {/* Toolbar — wraps onto two rows on mobile so camera/voice/picker
              don't overflow. Row 1: Quick/Detailed + Auto. Row 2: Method picker
              + InputIntelligence. On ≥sm everything sits inline. */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:justify-end">
            {/* Focus mode toggle */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setFocusMode('quick')}
                className={`text-[10px] font-semibold px-2 py-1 rounded-l-md border transition-colors ${focusMode === 'quick' ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted text-muted-foreground border-border hover:bg-muted/80'}`}
              >
                Quick
              </button>
              <button
                onClick={() => setFocusMode('detailed')}
                className={`text-[10px] font-semibold px-2 py-1 rounded-r-md border border-l-0 transition-colors ${focusMode === 'detailed' ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted text-muted-foreground border-border hover:bg-muted/80'}`}
              >
                Detailed
              </button>
            </div>
            {/* Auto-solve toggle */}
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-medium text-muted-foreground">Auto</span>
              <Switch checked={autoSolve} onCheckedChange={setAutoSolve} className="scale-75" />
            </div>
            {/* Force a wrap on mobile so picker + camera/voice land on row 2 */}
            <div className="basis-full h-0 sm:hidden" aria-hidden="true" />
            {/* Sprint A — Method picker (only relevant for ODE-flavored solvers) */}
            {(isODE || solverContext === 'general') && (
              <MethodPicker
                value={chosenMethod}
                onChange={setChosenMethod}
                compact
                recommendedMethods={classification?.recommendedMethods?.map((m) => m.name) ?? []}
              />
            )}
            {/* Phase 2 — Input Intelligence (photo, voice, plain-English) */}
            <Suspense fallback={<div className="h-7 w-16 rounded-md bg-muted animate-pulse" aria-hidden="true" />}>
              <InputIntelligence onEquationDetected={handleAIEquation} currentInput={equation} />
            </Suspense>
            <button
              type="button"
              onClick={toggleVisualMode}
              title={visualMode ? "Switch to plain text input" : "Switch to visual WYSIWYG math editor"}
              className={`h-8 px-2 rounded-md border text-[11px] font-semibold transition-colors flex items-center gap-1 ${visualMode ? 'border-primary/40 bg-primary/10 text-primary' : 'border-border bg-background hover:bg-primary/5 hover:border-primary/30'}`}
            >
              <span className="font-serif italic">ƒx</span>
              <span className="hidden sm:inline">{visualMode ? "Visual" : "Plain"}</span>
            </button>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 relative">
          {visualMode ? (
            <Suspense fallback={<div className="flex-1 h-12 sm:h-14 rounded-lg bg-muted animate-pulse" />}>
              <MathLiveInput
                value={equation}
                onChange={(v) => handleInputChange(v)}
                onEnter={() => executeSolve()}
                placeholder={placeholder}
                hasError={!!validationError}
              />
            </Suspense>
          ) : (
            <input
              ref={inputRef}
              id="dynamic-equation-input"
              type="text"
              value={equation}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              onPaste={handleSmartPaste}
              onFocus={() => { if (equation.trim().length >= 2) setShowSuggestions(true); }}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              placeholder={placeholder}
              className={`flex-1 h-12 sm:h-14 px-4 sm:px-5 rounded-lg border ${validationError ? 'border-destructive' : 'border-input'} bg-background font-mono text-base sm:text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-all`}
              aria-label="Equation input"
              autoComplete="off"
            />
          )}
          {/* ═══════ SMART SUGGESTIONS DROPDOWN ═══════ */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 sm:right-[152px] mt-1 z-40 bg-background border border-border rounded-lg shadow-lg overflow-hidden">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onMouseDown={(e) => { e.preventDefault(); selectSuggestion(s); }}
                  className="w-full text-left px-4 py-2.5 text-sm font-mono hover:bg-primary/5 hover:text-primary transition-colors border-b border-border/50 last:border-b-0 flex items-center gap-2"
                >
                  <Sparkles className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                  {s}
                </button>
              ))}
            </div>
          )}
          {solverContext === 'partial-derivative' && (
            <select
              value={partialVar}
              onChange={(e) => setPartialVar(e.target.value)}
              className="h-12 sm:h-14 px-3 rounded-lg border border-input bg-background text-foreground font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ring"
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
            onClick={() => { executeSolve(); }}
            disabled={!equation.trim() || isLoading}
            className="min-w-[120px] sm:min-w-[140px] h-12 sm:h-14 text-base"
          >
            {isLoading ? <RotateCcw className="h-5 w-5 animate-spin" /> : <Play className="h-5 w-5" />}
            {isLoading ? "..." : resolvedButtonLabel}
          </Button>
        </div>
        </div>
        {/* End sticky input row */}


        {equation.trim().length > 0 && (
          <div className="mt-2 p-2 rounded-lg border border-border bg-muted/30 min-h-[36px] flex items-center gap-2">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider shrink-0">Preview</span>
            <div className="text-base sm:text-lg overflow-x-auto">
              <MathDisplay math={equation.trim()} />
            </div>
          </div>
        )}

        {latexDetected && latexTransformations.length > 0 && (
          <div className="mt-1.5 flex items-center gap-2 text-xs text-primary animate-fade-in">
            <FileCode className="h-3.5 w-3.5 flex-shrink-0" />
            <span>LaTeX detected: {latexTransformations.join(', ')}</span>
          </div>
        )}

        {extractedConditions && (
          <div className="mt-1.5 flex items-center gap-2 text-xs text-primary animate-fade-in">
            <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0" />
            <span>{t("detectedICs")}: <span className="font-mono font-semibold">{extractedConditions}</span></span>
          </div>
        )}

        {autocorrections.length > 0 && (
          <div className="mt-1.5 flex items-center gap-2 text-xs text-primary animate-fade-in">
            <Sparkles className="h-3.5 w-3.5 flex-shrink-0" />
            <span>Autocorrected: {autocorrections.join(', ')}</span>
          </div>
        )}

        {isODE && (
          <div className="mt-2 animate-fade-in">
            <button
              onClick={() => setShowInitialConditions(!showInitialConditions)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground px-2.5 py-1.5 rounded-md bg-muted/50 hover:bg-muted transition-colors"
            >
              {showInitialConditions ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              Initial Conditions
            </button>
            {showInitialConditions && (
              <div className="mt-2 flex flex-wrap items-center gap-3 p-3 rounded-lg border border-border bg-muted/20">
                <div className="flex items-center gap-1.5">
                  <label className="text-xs font-medium text-muted-foreground whitespace-nowrap">x₀ =</label>
                  <input type="text" value={x0} onChange={(e) => setX0(e.target.value)} className="w-16 h-8 px-2 text-sm font-mono rounded border border-input bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
                </div>
                <div className="flex items-center gap-1.5">
                  <label className="text-xs font-medium text-muted-foreground whitespace-nowrap">y(x₀) =</label>
                  <input type="text" value={y0} onChange={(e) => setY0(e.target.value)} className="w-16 h-8 px-2 text-sm font-mono rounded border border-input bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
                </div>
              </div>
            )}
          </div>
        )}

        {validationError && (
          <div className="mt-1.5 flex items-center gap-2 text-sm text-destructive animate-fade-in">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Math keyboard */}
        <div className="mt-2 grid grid-cols-6 gap-1">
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

        {/* Toolbar toggles */}
        <div className="flex flex-wrap gap-2 mt-2">
          <button onClick={() => { setShowToolbar(!showToolbar); setShowExamples(false); setShowHistory(false); setShowGuide(false); }} className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-muted/50 hover:bg-muted transition-colors">
            {showToolbar ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />} More Symbols
          </button>
          <button onClick={() => { setShowGuide(!showGuide); setShowToolbar(false); setShowExamples(false); setShowHistory(false); }} className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-muted/50 hover:bg-muted transition-colors">
            <HelpCircle className="h-3 w-3" /> Guide
          </button>
          <button onClick={() => { setShowExamples(!showExamples); setShowToolbar(false); setShowHistory(false); setShowGuide(false); }} className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-muted/50 hover:bg-muted transition-colors">
            {showExamples ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />} Examples
          </button>
          <button onClick={() => { setShowHistory(!showHistory); setShowToolbar(false); setShowExamples(false); setShowGuide(false); loadHistory(); }} className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-muted/50 hover:bg-muted transition-colors">
            <History className="h-3 w-3" /> History
          </button>
        </div>

        {/* Privacy assurance — client-side CAS, no server processing */}
        <PrivacyAssurance />

        {/* Guide panel */}
        {showGuide && (
          <div className="mt-2 animate-fade-in p-4 rounded-lg border border-border bg-muted/30">
            <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1.5">
              <HelpCircle className="h-4 w-4 text-primary" /> Input Guide
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {INPUT_GUIDE_TIPS.map(tip => (
                <button key={tip.input} onClick={() => { setEquation(tip.input); setShowGuide(false); }} className="text-left px-2.5 py-1.5 rounded-md border border-border bg-background hover:bg-primary/5 hover:border-primary/20 transition-colors">
                  <span className="font-mono text-xs text-foreground">{tip.input}</span>
                  <span className="block text-[10px] text-muted-foreground">{tip.desc}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {showToolbar && (
          <div className="mt-2 space-y-2 animate-fade-in">
            {SYMBOL_GROUPS.map(group => (
              <div key={group.label}>
                <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{group.label}</span>
                <div className="flex flex-wrap gap-1 mt-0.5">
                  {group.symbols.map(sym => (
                    <button key={sym} onClick={() => insertSymbol(sym)} className="px-2 py-1 text-xs font-mono rounded border border-border bg-background hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-colors">{sym}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {showExamples && (
          <div className="mt-2 animate-fade-in">
            <div className="flex flex-wrap gap-1.5 mt-1">
              {EXAMPLE_EQUATIONS.map(ex => (
                <button key={ex} onClick={() => { setEquation(ex); if (autoSolve) { if (debounceRef.current) clearTimeout(debounceRef.current); debounceRef.current = setTimeout(() => executeSolve(ex), 200); } }} className="px-2.5 py-1 text-xs font-mono rounded-full border border-border bg-background hover:bg-accent/10 hover:border-accent/30 transition-colors">{ex}</button>
              ))}
            </div>
          </div>
        )}

        {showHistory && (
          <div className="mt-2 animate-fade-in">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Recent</span>
              {history.length > 0 && (
                <button onClick={() => { clearHistory(); setHistoryState([]); }} className="inline-flex items-center gap-1 text-[10px] text-muted-foreground hover:text-destructive transition-colors">
                  <Trash2 className="h-3 w-3" /> Clear
                </button>
              )}
            </div>
            {history.length === 0 ? (
              <p className="text-xs text-muted-foreground">No history yet.</p>
            ) : (
              <div className="space-y-1 max-h-48 overflow-y-auto">
                {history.slice(0, 15).map((entry, i) => (
                  <button key={i} onClick={() => { setEquation(entry.equation); setShowHistory(false); }} className="w-full text-left px-3 py-2 rounded-lg border border-border bg-background hover:bg-muted/50 transition-colors">
                    <span className="font-mono text-xs text-foreground">{entry.equation}</span>
                    <span className="block text-[10px] text-muted-foreground truncate">→ {entry.finalAnswer}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ═══════ SKELETON LOADER ═══════ */}
      {isLoading && (
        <div className="card-elevated p-6 space-y-4 animate-fade-in">
          <div className="flex gap-2">
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>
          <Skeleton className="h-5 w-48" />
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex gap-3">
                <Skeleton className="w-7 h-7 rounded-full flex-shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-8 w-3/4" />
                </div>
              </div>
            ))}
          </div>
          <Skeleton className="h-12 w-full rounded-lg" />
        </div>
      )}

      {/* ═══════ RESULT DISPLAY ═══════ */}
      {result && !isLoading && (
        <div className="card-elevated p-5 sm:p-8 border-l-4 border-l-primary animate-fade-in">
          {simplifiedInput && (
            <div className="mb-4 p-3 rounded-lg bg-muted/50 border border-border">
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-1">
                <Sparkles className="h-3.5 w-3.5 text-primary" /> {t("interpretedAs")}
              </div>
              <span className="font-mono text-sm text-foreground"><MathDisplay math={simplifiedInput} /></span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 mb-4">
            {result.equationType && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                <Tag className="h-3 w-3" /> {result.equationType}
              </span>
            )}
            {result.method && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent-foreground border border-accent/20">
                <Wrench className="h-3 w-3" /> {result.method}
              </span>
            )}
            {result.verification && (
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                result.verification.confidence === 'exact' || result.verification.confidence === 'high'
                  ? 'bg-success/10 text-success border-success/20'
                  : result.verification.confidence === 'approximate'
                  ? 'bg-warning/10 text-warning-foreground border-warning/20'
                  : 'bg-muted/50 text-muted-foreground border-border'
              }`}>
                <ShieldCheck className="h-3 w-3" />
                {result.verification.confidence === 'exact' ? '✅ Exact' : result.verification.confidence === 'high' ? '✅ Verified' : result.verification.confidence === 'approximate' ? '⚠ Approx' : 'Computed'}
              </span>
            )}
          </div>

          {/* Phase 8 — Forced-method conflict notice. Shown when the user
              picked a specific method but the solver's actual method label
              doesn't match (lossy substring check, intentionally lenient). */}
          {chosenMethod !== 'auto' && result.method && (() => {
            const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, '');
            const want = norm(chosenMethod);
            const got = norm(result.method);
            const matched = got.includes(want) || want.includes(got);
            if (matched) return null;
            return (
              <div className="mb-4 p-3 rounded-lg border border-warning/30 bg-warning/5 text-xs flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-warning mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-warning-foreground">
                    Couldn&apos;t apply your chosen method.
                  </p>
                  <p className="text-muted-foreground mt-0.5">
                    The solver fell back to <span className="font-mono">{result.method}</span> because the
                    forced method didn&apos;t fit this equation&apos;s structure. Try
                    a different method or use Auto-detect.
                  </p>
                </div>
              </div>
            );
          })()}

          {/* ═══════ QUICK MODE: answer + graph only ═══════ */}
          {focusMode === 'quick' ? (
            <>
              <div className="p-4 rounded-lg bg-success/10 border border-success/20">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-success">{t("answer")}</span>
                  <div className="flex items-center gap-2">
                    <button onClick={shareSolution} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                      {linkCopied ? <Check className="h-3 w-3" /> : <Link2 className="h-3 w-3" />} {linkCopied ? t("copied") : t("share")}
                    </button>
                    <button onClick={copyAnswer} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? t("copied") : t("copy")}
                    </button>
                  </div>
                </div>
                <span className="font-mono text-lg font-semibold text-foreground"><MathDisplay math={result.finalAnswer} /></span>
              </div>
              {result.numericValue !== undefined && (
                <div className="mt-2 px-3 py-1.5 rounded-lg bg-muted/50 border border-border text-xs">
                  <span className="font-medium text-muted-foreground">≈ </span>
                  <span className="font-mono text-foreground">{result.numericValue}</span>
                </div>
              )}
              <button onClick={() => setFocusMode('detailed')} className="mt-3 text-xs text-primary hover:underline">{t("showFullSteps")}</button>
            </>
          ) : (
            <>
              {/* ═══════ DETAILED MODE: full steps ═══════ */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-display font-semibold text-foreground">{t("stepByStepSolution")}</h3>
                <div className="flex gap-1">
                  <button onClick={() => { setStepRevealMode(!stepRevealMode); if (!stepRevealMode) setRevealedSteps(0); }} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-muted/50 hover:bg-muted transition-colors">
                    {stepRevealMode ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                    {stepRevealMode ? t("showAll") : t("stepByStep")}
                  </button>
                </div>
              </div>

              {stepRevealMode && revealedSteps < result.steps.length && (
                <Button variant="outline" size="sm" onClick={() => setRevealedSteps(prev => prev + 1)} className="mb-3">
                  {t("revealNext")} ({revealedSteps}/{result.steps.length})
                </Button>
              )}

              <SubstitutionLegend palette={subPalette} />

              <div className="space-y-3">
                {result.steps.slice(0, visibleSteps).map((step, idx) => (
                  <div key={step.number} className="flex gap-3 animate-fade-in" style={{ animationDelay: `${idx * 60}ms` }}>
                    <div className="flex flex-col items-center">
                      <div className="w-7 h-7 rounded-full gradient-bg flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0">{step.number}</div>
                      {idx < visibleSteps - 1 && <div className="w-px flex-1 bg-border mt-1" />}
                    </div>
                    <div className="flex-1 pb-3">
                      <p className="font-display font-semibold text-foreground text-sm">
                        <HighlightedText text={step.title} palette={subPalette} />
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        <HighlightedText text={step.content} palette={subPalette} />
                      </p>
                      {step.rule && (
                        <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 text-[10px] font-semibold rounded-full bg-primary/10 text-primary border border-primary/15">
                          📐 {step.rule}
                        </span>
                      )}
                      {step.why && (
                        <p className="text-[10px] text-muted-foreground/80 italic mt-1 pl-2 border-l-2 border-primary/20">
                          💡 {step.why}
                        </p>
                      )}
                      {step.result && <div className="code-block text-xs mt-1.5"><MathDisplay math={step.result} /></div>}
                      {step.subSteps && step.subSteps.length > 0 && (
                        <details className="mt-2 group">
                          <summary className="cursor-pointer select-none text-[10px] font-semibold uppercase tracking-wider text-primary/70 hover:text-primary inline-flex items-center gap-1">
                            <ChevronDown className="h-3 w-3 transition-transform group-open:rotate-180" />
                            Show every algebraic step ({step.subSteps.length})
                          </summary>
                          <ol className="mt-1.5 ml-2 pl-3 border-l-2 border-primary/20 space-y-1">
                            {step.subSteps.map((sub, sIdx) => (
                              <li key={sIdx} className="text-[11px] text-muted-foreground leading-relaxed">
                                <span className="font-mono text-foreground">{sub.content}</span>
                                {sub.rule && (
                                  <span className="ml-1.5 text-[9px] font-semibold text-primary/70">
                                    [{sub.rule}]
                                  </span>
                                )}
                              </li>
                            ))}
                          </ol>
                        </details>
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
                        {linkCopied ? <Check className="h-3 w-3" /> : <Link2 className="h-3 w-3" />} {linkCopied ? 'Copied!' : 'Share'}
                      </button>
                      <button onClick={copyAnswer} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                        {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                  <span className="font-mono text-base font-semibold text-foreground"><MathDisplay math={result.finalAnswer} /></span>
                </div>
              )}

              {/* Phase-1 Pedagogy Polish — contextual "try similar" chips. */}
              {(!stepRevealMode || revealedSteps >= result.steps.length) && (
                <SimilarProblems
                  equationType={result.equationType}
                  onPick={handleSimilarPick}
                />
              )}

              {result.numericValue !== undefined && (
                <div className="mt-2 px-3 py-1.5 rounded-lg bg-muted/50 border border-border text-xs">
                  <span className="font-medium text-muted-foreground">Numeric value: </span>
                  <span className="font-mono text-foreground">{result.numericValue}</span>
                </div>
              )}

              {result.verification && (
                <div className={`mt-2 text-xs px-3 py-2 rounded-lg border ${result.verification.verified ? 'bg-success/5 text-success border-success/10' : 'bg-warning/5 text-warning-foreground border-warning/10'}`}>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 flex-shrink-0" />
                    <span className="font-medium">{t("verifiedByEngine")}</span>
                  </div>
                  <p className="mt-0.5 opacity-80">{result.verification.details}</p>
                  {result.verification.method && <p className="mt-0.5 opacity-60">Method: {result.verification.method}</p>}
                </div>
              )}

              {/* ═══════ Sprint B: Alternate forms (Wolfram|Alpha-style) ═══════ */}
              {result.alternateForms && result.alternateForms.length > 0 && (
                <div className="mt-3 p-3 rounded-lg border border-border bg-muted/30">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    {t("alternateForms")}
                  </div>
                  <ul className="space-y-1">
                    {result.alternateForms.map((af, i) => {
                      const idx = af.indexOf(":");
                      const label = idx >= 0 ? af.slice(0, idx) : "Form";
                      const value = idx >= 0 ? af.slice(idx + 1).trim() : af;
                      return (
                        <li key={i} className="flex flex-col sm:flex-row sm:items-baseline gap-1 text-xs">
                          <span className="font-medium text-primary shrink-0 sm:w-32">{label}:</span>
                          <span className="font-mono text-foreground break-all">{value}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* ═══════ EXACT vs NUMERICAL TOGGLE ═══════ */}
              <Suspense fallback={null}>
                <NumericalToggle equation={equation} symbolicAnswer={result.finalAnswer} equationType={result.equationType} />
              </Suspense>

              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={() => exportAsLaTeX(equation, result)} className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground px-2.5 py-1.5 rounded-md bg-muted/50 hover:bg-muted transition-colors">
                  <Download className="h-3 w-3" /> Export LaTeX
                </button>
                <button onClick={() => exportAsText(equation, result)} className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground px-2.5 py-1.5 rounded-md bg-muted/50 hover:bg-muted transition-colors">
                  <FileText className="h-3 w-3" /> Export Text
                </button>
                <button onClick={() => exportAsPDF(equation, result)} className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground px-2.5 py-1.5 rounded-md bg-muted/50 hover:bg-muted transition-colors">
                  <FileDown className="h-3 w-3" /> Export PDF
                </button>
                <button onClick={() => setShowClassifier(!showClassifier)} className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground px-2.5 py-1.5 rounded-md bg-muted/50 hover:bg-muted transition-colors">
                  <Microscope className="h-3 w-3" /> {showClassifier ? 'Hide' : 'Show'} Classification
                </button>
                <button onClick={() => setShowVerifier(!showVerifier)} className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground px-2.5 py-1.5 rounded-md bg-muted/50 hover:bg-muted transition-colors">
                  <ShieldCheck className="h-3 w-3" /> Verify Your Answer
                </button>
              </div>

              {/* ═══════ EQUATION CLASSIFIER ═══════ */}
              {showClassifier && classification && (
                <div className="mt-3 p-4 rounded-lg border border-border bg-muted/30 animate-fade-in">
                  <h4 className="text-sm font-display font-semibold text-foreground mb-3 flex items-center gap-1.5">
                    <Microscope className="h-4 w-4 text-primary" /> Equation Classification
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
                    {classification.properties.map((prop, i) => (
                      <span key={i} className="text-xs px-2 py-1 rounded-md bg-primary/5 text-primary border border-primary/10 text-center font-medium">{prop}</span>
                    ))}
                    <span className={`text-xs px-2 py-1 rounded-md text-center font-medium ${
                      classification.difficulty === 'basic' ? 'bg-green-500/10 text-green-600 border border-green-500/20' :
                      classification.difficulty === 'intermediate' ? 'bg-blue-500/10 text-blue-600 border border-blue-500/20' :
                      classification.difficulty === 'advanced' ? 'bg-orange-500/10 text-orange-600 border border-orange-500/20' :
                      'bg-red-500/10 text-red-600 border border-red-500/20'
                    }`}>
                      {classification.difficulty.charAt(0).toUpperCase() + classification.difficulty.slice(1)}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Recommended Methods</p>
                    {classification.recommendedMethods.map((m, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs">
                        <span className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 text-[10px] font-bold">{i + 1}</span>
                        <div>
                          <span className="font-semibold text-foreground">{m.name}</span>
                          <span className="text-muted-foreground"> — {m.description}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {expectedAnswer && answersMatch(result.finalAnswer, expectedAnswer) && (
            <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-success/10 text-success border border-success/20 animate-fade-in">
              <CheckCircle2 className="h-3.5 w-3.5" /> Matches worked example
            </div>
          )}

          {/* Graph (shown in both modes) */}
          {plotInfo.show && plotInfo.expression && (
            <div className="mt-4">
              {isODE && (
                <div className="flex items-center gap-3 mb-2 p-2 rounded-lg bg-muted/30 border border-border">
                  <label className="text-xs font-medium text-muted-foreground whitespace-nowrap">C =</label>
                  <input type="range" min="-5" max="5" step="0.1" value={graphConstant} onChange={(e) => setGraphConstant(parseFloat(e.target.value))} className="flex-1 h-2 accent-primary" />
                  <span className="text-xs font-mono text-foreground w-10 text-right">{graphConstant.toFixed(1)}</span>
                </div>
              )}
              <Suspense fallback={<Skeleton className="h-[280px] w-full rounded-xl" />}>
                <Plot2D expression={plotInfo.expression} label={`Graph: ${plotInfo.expression}`} type={plotInfo.type} />
              </Suspense>
            </div>
          )}

          {/* Interactive Slope Field for ODEs — dynamically parsed */}
          {isODE && plotInfo.show && plotInfo.type === 'slope-field' && (() => {
            const parsedSlope = parseODEToSlopeFunction(equation.trim());
            const slopeFn = parsedSlope || ((x: number, y: number) => x * y);
            return (
              <Suspense fallback={<Skeleton className="h-[400px] w-full mt-4 rounded-xl" />}>
                <InteractiveSlopeField
                  slopeFunction={slopeFn}
                  label={`Interactive Slope Field${parsedSlope ? '' : ' (default: dy/dx = xy)'} — Click to draw solution curves`}
                />
              </Suspense>
            );
          })()}

          {/* Dynamic Phase Portrait */}
          {showPhase && (() => {
            const parsed = parseToPhasePortrait(equation.trim());
            const fFn = parsed?.f || ((_x: number, y: number) => -y);
            const gFn = parsed?.g || ((x: number, _y: number) => x);
            const eqs = (result as any)?.equilibria as
              | { point: [number, number]; classification: { type: string } }[]
              | undefined;
            const markers = eqs?.map((e) => ({ point: e.point, type: e.classification.type }));
            const labelText = markers && markers.length > 0
              ? `Phase Portrait — ${markers.length} equilibrium ${markers.length === 1 ? 'point' : 'points'} classified`
              : `Phase Portrait${parsed ? '' : ' (default system)'}`;
            return (
              <Suspense fallback={<Skeleton className="h-[320px] w-full mt-4 rounded-xl" />}>
                <PhasePortrait f={fFn} g={gFn} equilibria={markers} label={labelText} />
              </Suspense>
            );
          })()}

          {solverContext === 'partial-derivative' && equation.trim() && (
            <div className="mt-4 animate-fade-in">
              <h4 className="text-sm font-display font-semibold text-foreground mb-2">3D Surface</h4>
              <Suspense fallback={<Skeleton className="h-[320px] w-full rounded-xl" />}>
                <Surface3DPlot expression={equation.trim()} label={`f(x,y) = ${equation.trim()}`} colorScheme="viridis" />
              </Suspense>
            </div>
          )}

          {/* Solution Verifier */}
          {showVerifier && (
            <div className="mt-4 animate-fade-in">
              <Suspense fallback={<Skeleton className="h-[200px] w-full rounded-xl" />}>
                <SolutionVerifier />
              </Suspense>
            </div>
          )}

          {/* Enhanced Graph Insights */}
          {plotInfo.show && plotInfo.expression && plotInfo.type === 'function' && (
            <div className="mt-4 animate-fade-in">
              <Suspense fallback={null}>
                <EnhancedGraphInsights expression={plotInfo.expression} />
              </Suspense>
            </div>
          )}

          {/* Alternative Methods */}
          {result && focusMode === 'detailed' && (
            <div className="mt-4 animate-fade-in">
              <Suspense fallback={null}>
                <AlternativeMethodsDisplay result={result} equation={equation} />
              </Suspense>
            </div>
          )}

          {/* Step-by-Step Grading Challenge */}
          <div className="mt-6 animate-fade-in">
            <Suspense fallback={null}>
              <StepByStepGrading />
            </Suspense>
          </div>
        </div>
      )}
    </div>
  );
};

export default DynamicEquationInput;
