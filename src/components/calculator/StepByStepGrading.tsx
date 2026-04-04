import { useState, useMemo, useCallback } from "react";
import { CheckCircle2, XCircle, Eye, Trophy, Flame, Star, ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { solveEquation } from "@/lib/equationSolver";
import MathDisplay from "@/components/ui/math-display";

interface StepByStepGradingProps {
  className?: string;
}

type Difficulty = "easy" | "medium" | "hard";

const GRADING_PROBLEMS: Record<Difficulty, { equation: string; stepHints: string[] }[]> = {
  easy: [
    { equation: "x² - 5x + 6 = 0", stepHints: ["Identify a, b, c", "Compute discriminant", "Apply formula", "Simplify roots"] },
    { equation: "derivative of x³", stepHints: ["Identify power rule", "Apply nxⁿ⁻¹", "Simplify"] },
    { equation: "∫x² dx", stepHints: ["Identify power rule", "Apply xⁿ⁺¹/(n+1)", "Add constant C"] },
  ],
  medium: [
    { equation: "derivative of x³·sin(x)", stepHints: ["Identify product rule", "Differentiate f=x³", "Differentiate g=sin(x)", "Combine f'g + fg'", "Simplify"] },
    { equation: "∫2x·e^(x²) dx", stepHints: ["Identify substitution", "Let u = x²", "Compute du", "Rewrite integral", "Integrate eᵘ", "Substitute back"] },
    { equation: "x² + 3x - 10 = 0", stepHints: ["Identify coefficients", "Compute discriminant", "Apply quadratic formula", "Find both roots"] },
  ],
  hard: [
    { equation: "∫x²·e^x dx", stepHints: ["Apply integration by parts", "Set u=x², dv=eˣdx", "First round IBP", "Apply IBP again", "Combine terms", "Add constant"] },
    { equation: "y'' + 4y = 0", stepHints: ["Write characteristic equation", "Solve r² + 4 = 0", "Find complex roots", "Write general solution"] },
  ],
};

const XP_MAP: Record<Difficulty, number> = { easy: 15, medium: 30, hard: 50 };

function normalizeForComparison(s: string): string {
  return s.toLowerCase().replace(/\s+/g, "").replace(/[·*×]/g, "*").replace(/[−–]/g, "-")
    .replace(/²/g, "^2").replace(/³/g, "^3").replace(/\+c$/i, "").replace(/[()]/g, "");
}

const StepByStepGrading = ({ className = "" }: StepByStepGradingProps) => {
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [problemIdx, setProblemIdx] = useState(0);
  const [userStepAnswers, setUserStepAnswers] = useState<string[]>([]);
  const [gradedSteps, setGradedSteps] = useState<(boolean | null)[]>([]);
  const [revealedSteps, setRevealedSteps] = useState<boolean[]>([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [totalXp, setTotalXp] = useState(() => parseInt(localStorage.getItem("grading_xp") || "0"));
  const [problemsCompleted, setProblemsCompleted] = useState(0);
  const [started, setStarted] = useState(false);

  const problem = GRADING_PROBLEMS[difficulty][problemIdx];
  const solvedResult = useMemo(() => problem ? solveEquation(problem.equation) : null, [problem]);
  const totalSteps = solvedResult?.steps.length || 0;

  const startProblem = useCallback((diff: Difficulty, idx?: number) => {
    const problems = GRADING_PROBLEMS[diff];
    const i = idx ?? Math.floor(Math.random() * problems.length);
    setDifficulty(diff);
    setProblemIdx(i);
    setUserStepAnswers(new Array(10).fill(""));
    setGradedSteps(new Array(10).fill(null));
    setRevealedSteps(new Array(10).fill(false));
    setCurrentStepIdx(0);
    setStarted(true);
  }, []);

  const gradeCurrentStep = useCallback(() => {
    if (!solvedResult || currentStepIdx >= totalSteps) return;
    const step = solvedResult.steps[currentStepIdx];
    const userAns = userStepAnswers[currentStepIdx] || "";
    const expected = step.result || step.content || "";

    const normUser = normalizeForComparison(userAns);
    const normExpected = normalizeForComparison(expected);

    const isCorrect = normExpected.length > 0 && (
      normUser === normExpected ||
      normExpected.includes(normUser) ||
      normUser.includes(normExpected) ||
      (normUser.length > 3 && normExpected.includes(normUser.slice(0, -1)))
    );

    const newGraded = [...gradedSteps];
    newGraded[currentStepIdx] = isCorrect;
    setGradedSteps(newGraded);

    if (isCorrect) {
      setCurrentStepIdx(prev => prev + 1);
    }
  }, [solvedResult, currentStepIdx, totalSteps, userStepAnswers, gradedSteps]);

  const revealStep = useCallback(() => {
    const newRevealed = [...revealedSteps];
    newRevealed[currentStepIdx] = true;
    setRevealedSteps(newRevealed);
    setCurrentStepIdx(prev => prev + 1);
  }, [currentStepIdx, revealedSteps]);

  const isComplete = currentStepIdx >= totalSteps && totalSteps > 0;
  const correctCount = gradedSteps.filter(g => g === true).length;
  const score = totalSteps > 0 ? Math.round((correctCount / totalSteps) * 100) : 0;

  const finishProblem = useCallback(() => {
    const earned = Math.round((score / 100) * XP_MAP[difficulty]);
    setTotalXp(prev => {
      const next = prev + earned;
      localStorage.setItem("grading_xp", String(next));
      return next;
    });
    setProblemsCompleted(prev => prev + 1);
  }, [score, difficulty]);

  if (!started) {
    return (
      <div className={`card-elevated p-6 ${className}`}>
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-display font-semibold text-foreground">Step-by-Step Challenge</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Solve each step yourself before revealing the answer. Earn XP based on accuracy!
        </p>
        <div className="flex items-center gap-2 mb-4">
          <Star className="h-4 w-4 text-primary" />
          <span className="text-sm font-bold text-foreground">{totalXp} XP earned</span>
          {problemsCompleted > 0 && (
            <span className="text-xs text-muted-foreground">({problemsCompleted} problems completed)</span>
          )}
        </div>
        <div className="space-y-2">
          {(["easy", "medium", "hard"] as Difficulty[]).map(d => (
            <div key={d} className="space-y-1.5">
              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{d}</span>
              <div className="flex flex-wrap gap-1.5">
                {GRADING_PROBLEMS[d].map((p, i) => (
                  <button
                    key={i}
                    onClick={() => startProblem(d, i)}
                    className="px-3 py-1.5 text-xs font-mono rounded-lg border border-border bg-background hover:bg-primary/5 hover:border-primary/30 transition-colors"
                  >
                    {p.equation}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`card-elevated p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Flame className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-display font-semibold text-foreground">Step Challenge</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-primary">{totalXp} XP</span>
          <Button variant="ghost" size="sm" onClick={() => setStarted(false)}>
            <RotateCcw className="h-3 w-3 mr-1" /> New
          </Button>
        </div>
      </div>

      <div className="p-3 rounded-lg bg-muted/50 border border-border mb-4">
        <span className="text-xs text-muted-foreground">Problem:</span>
        <div className="font-mono text-sm font-semibold mt-0.5">
          <MathDisplay math={problem.equation} />
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
          <span>Step {Math.min(currentStepIdx + 1, totalSteps)} of {totalSteps}</span>
          <span>{correctCount}/{totalSteps} correct</span>
        </div>
        <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${totalSteps > 0 ? (currentStepIdx / totalSteps) * 100 : 0}%` }}
          />
        </div>
      </div>

      {/* Completed steps */}
      <div className="space-y-2 mb-4">
        {solvedResult?.steps.slice(0, currentStepIdx).map((step, idx) => (
          <div key={idx} className={`p-3 rounded-lg border ${gradedSteps[idx] === true ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-amber-500/5 border-amber-500/20'}`}>
            <div className="flex items-center gap-2 mb-1">
              {gradedSteps[idx] === true ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Eye className="h-3.5 w-3.5 text-amber-500" />
              )}
              <span className="text-xs font-semibold text-foreground">Step {step.number}: {step.title}</span>
            </div>
            <div className="text-xs font-mono text-muted-foreground pl-5">
              {step.result && <MathDisplay math={step.result} />}
            </div>
          </div>
        ))}
      </div>

      {/* Current step input */}
      {!isComplete && solvedResult?.steps[currentStepIdx] && (
        <div className="p-4 rounded-lg border-2 border-primary/30 bg-primary/5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
              {solvedResult.steps[currentStepIdx].number}
            </div>
            <span className="text-sm font-semibold text-foreground">{solvedResult.steps[currentStepIdx].title}</span>
          </div>
          {problem.stepHints[currentStepIdx] && (
            <p className="text-xs text-muted-foreground mb-2 italic">
              Hint: {problem.stepHints[currentStepIdx]}
            </p>
          )}
          <input
            type="text"
            value={userStepAnswers[currentStepIdx] || ""}
            onChange={e => {
              const newAnswers = [...userStepAnswers];
              newAnswers[currentStepIdx] = e.target.value;
              setUserStepAnswers(newAnswers);
            }}
            onKeyDown={e => e.key === "Enter" && gradeCurrentStep()}
            placeholder="Your answer for this step..."
            className="w-full h-10 px-3 rounded-lg border border-input bg-background font-mono text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring mb-2"
          />
          {gradedSteps[currentStepIdx] === false && (
            <p className="text-xs text-destructive mb-2 animate-fade-in">Not quite — try again or reveal the step.</p>
          )}
          <div className="flex gap-2">
            <Button size="sm" onClick={gradeCurrentStep} disabled={!userStepAnswers[currentStepIdx]?.trim()}>
              <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Check
            </Button>
            <Button variant="outline" size="sm" onClick={revealStep}>
              <Eye className="h-3.5 w-3.5 mr-1" /> Reveal
            </Button>
          </div>
        </div>
      )}

      {/* Completion */}
      {isComplete && (
        <div className="p-4 rounded-lg bg-success/10 border border-success/20 animate-fade-in">
          <div className="flex items-center gap-2 mb-2">
            <Trophy className="h-5 w-5 text-success" />
            <span className="text-sm font-bold text-success">
              {score >= 80 ? "Excellent!" : score >= 50 ? "Good effort!" : "Keep practicing!"}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mb-2">
            Score: {score}% ({correctCount}/{totalSteps} steps correct)
          </p>
          <div className="p-2 rounded-lg bg-muted/50 border border-border mb-3">
            <span className="text-xs text-muted-foreground">Final Answer:</span>
            <div className="font-mono text-sm font-semibold mt-0.5">
              <MathDisplay math={solvedResult?.finalAnswer || ""} />
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" onClick={() => { finishProblem(); startProblem(difficulty); }}>
              <ArrowRight className="h-3.5 w-3.5 mr-1" /> Next Problem
            </Button>
            <Button variant="outline" size="sm" onClick={() => { finishProblem(); setStarted(false); }}>
              Back to Menu
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StepByStepGrading;
