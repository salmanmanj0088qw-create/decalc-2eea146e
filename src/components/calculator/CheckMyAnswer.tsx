import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, HelpCircle, Lightbulb, Flame, Trophy, Star, ChevronRight } from "lucide-react";
import { solveEquation } from "@/lib/equationSolver";
import MathDisplay from "@/components/ui/math-display";

interface CheckMyAnswerProps {
  className?: string;
}

type Difficulty = "easy" | "medium" | "hard";

const PRACTICE_PROBLEMS: Record<Difficulty, { equation: string; hint: string; hint2?: string }[]> = {
  easy: [
    { equation: "x² - 5x + 6 = 0", hint: "Try factoring: find two numbers that multiply to 6 and add to -5", hint2: "Those numbers are -2 and -3" },
    { equation: "∫x² dx", hint: "Use power rule: ∫xⁿ dx = xⁿ⁺¹/(n+1)", hint2: "n = 2, so answer is x³/3 + C" },
    { equation: "derivative of x³", hint: "Power rule: d/dx(xⁿ) = nxⁿ⁻¹", hint2: "n = 3, so answer is 3x²" },
    { equation: "derivative of 5x", hint: "The derivative of ax is just a", hint2: "So d/dx(5x) = 5" },
    { equation: "limit x→0 sin(x)/x", hint: "This is a standard limit", hint2: "It equals 1 — L'Hôpital's rule confirms this" },
  ],
  medium: [
    { equation: "derivative of x³·sin(x)", hint: "Apply product rule: (fg)' = f'g + fg'", hint2: "f = x³, g = sin(x), so f' = 3x², g' = cos(x)" },
    { equation: "derivative of ln(x²+1)", hint: "Apply chain rule: d/dx[f(g(x))] = f'(g(x))·g'(x)", hint2: "Outer: ln(u) → 1/u, Inner: x²+1 → 2x" },
    { equation: "∫2x·e^(x²) dx", hint: "Try u-substitution with u = x²", hint2: "du = 2x dx, so integral becomes ∫eᵘ du = eᵘ + C" },
    { equation: "y'' + 4y = 0", hint: "Find characteristic equation r² + 4 = 0", hint2: "r = ±2i → y = C₁cos(2x) + C₂sin(2x)" },
  ],
  hard: [
    { equation: "derivative of arctan(x/√(1-x²))", hint: "Simplify first: what trig identity relates arctan and arcsin?", hint2: "arctan(x/√(1-x²)) = arcsin(x), so derivative is 1/√(1-x²)" },
    { equation: "∫1/(x²+2x+5) dx", hint: "Complete the square in the denominator", hint2: "x²+2x+5 = (x+1)² + 4, then use arctan formula" },
    { equation: "∫x²·e^x dx", hint: "Integration by parts, applied twice", hint2: "Let u = x², dv = eˣdx. After two rounds: x²eˣ - 2xeˣ + 2eˣ + C" },
  ],
};

const XP_PER_CORRECT: Record<Difficulty, number> = { easy: 5, medium: 10, hard: 20 };
const LEVELS = [0, 30, 80, 150, 250, 400, 600, 850, 1200, 1600];

function getLevel(xp: number): number {
  return LEVELS.findIndex((threshold, i) => i === LEVELS.length - 1 || xp < LEVELS[i + 1]);
}

const CheckMyAnswer = ({ className = "" }: CheckMyAnswerProps) => {
  const [equation, setEquation] = useState("");
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ correct: boolean; correctAnswer: string } | null>(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [currentHints, setCurrentHints] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");

  // Gamification state
  const [streak, setStreak] = useState(() => parseInt(localStorage.getItem("math_streak") || "0"));
  const [xp, setXp] = useState(() => parseInt(localStorage.getItem("math_xp") || "0"));
  const [bestStreak, setBestStreak] = useState(() => parseInt(localStorage.getItem("math_best_streak") || "0"));

  useEffect(() => {
    localStorage.setItem("math_streak", String(streak));
    localStorage.setItem("math_xp", String(xp));
    localStorage.setItem("math_best_streak", String(bestStreak));
  }, [streak, xp, bestStreak]);

  const normalizeAnswer = (s: string): string =>
    s.toLowerCase().replace(/\s+/g, "").replace(/[·*×]/g, "*").replace(/[−–]/g, "-")
     .replace(/²/g, "^2").replace(/³/g, "^3").replace(/\+c$/i, "");

  const checkAnswer = useCallback(() => {
    if (!equation.trim() || !userAnswer.trim()) return;
    const result = solveEquation(equation);
    const normalizedUser = normalizeAnswer(userAnswer);
    const normalizedCorrect = normalizeAnswer(result.finalAnswer);

    const isCorrect = normalizedCorrect.includes(normalizedUser) ||
                     normalizedUser.includes(normalizedCorrect) ||
                     normalizedUser === normalizedCorrect;

    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setXp(prev => prev + XP_PER_CORRECT[difficulty]);
      if (newStreak > bestStreak) setBestStreak(newStreak);
    } else {
      setStreak(0);
    }

    setFeedback({ correct: isCorrect, correctAnswer: result.finalAnswer });
  }, [equation, userAnswer, streak, bestStreak, difficulty]);

  const loadProblem = (prob: typeof PRACTICE_PROBLEMS["easy"][0]) => {
    setEquation(prob.equation);
    setCurrentHints([prob.hint, ...(prob.hint2 ? [prob.hint2] : [])]);
    setUserAnswer("");
    setFeedback(null);
    setHintLevel(0);
  };

  const loadRandom = () => {
    const problems = PRACTICE_PROBLEMS[difficulty];
    loadProblem(problems[Math.floor(Math.random() * problems.length)]);
  };

  const level = getLevel(xp);
  const nextLevelXp = LEVELS[Math.min(level + 1, LEVELS.length - 1)];
  const progress = level < LEVELS.length - 1 ? ((xp - LEVELS[level]) / (nextLevelXp - LEVELS[level])) * 100 : 100;

  return (
    <div className={`card-elevated p-6 ${className}`}>
      {/* Header with stats */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h3 className="text-lg font-display font-semibold text-foreground flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-primary" />
          Practice Mode
        </h3>
        <div className="flex items-center gap-3 text-xs">
          {streak > 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold animate-fade-in">
              <Flame className="h-3.5 w-3.5" /> {streak} streak
            </span>
          )}
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary/10 text-primary font-bold">
            <Star className="h-3.5 w-3.5" /> {xp} XP
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-accent text-muted-foreground font-semibold">
            <Trophy className="h-3 w-3" /> Lv {level + 1}
          </span>
        </div>
      </div>

      {/* XP progress bar */}
      <div className="mb-4">
        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
          <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-[10px] text-muted-foreground mt-1">{xp}/{nextLevelXp} XP to Level {level + 2}</p>
      </div>

      {/* Difficulty selector */}
      <div className="flex gap-1.5 mb-4">
        {(["easy", "medium", "hard"] as Difficulty[]).map(d => (
          <button
            key={d}
            onClick={() => setDifficulty(d)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors capitalize ${
              difficulty === d
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background text-muted-foreground border-border hover:border-primary/30"
            }`}
          >
            {d}
          </button>
        ))}
        <Button variant="ghost" size="sm" onClick={loadRandom} className="ml-auto text-xs">
          Random <ChevronRight className="h-3 w-3 ml-1" />
        </Button>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1 block">Equation / Problem</label>
          <input
            type="text"
            value={equation}
            onChange={e => { setEquation(e.target.value); setFeedback(null); }}
            placeholder="e.g., x² - 5x + 6 = 0"
            className="w-full h-11 px-4 rounded-lg border border-input bg-background font-mono text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1 block">Your Answer</label>
          <input
            type="text"
            value={userAnswer}
            onChange={e => { setUserAnswer(e.target.value); setFeedback(null); }}
            placeholder="e.g., x = 2, x = 3"
            className="w-full h-11 px-4 rounded-lg border border-input bg-background font-mono text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
            onKeyDown={e => e.key === "Enter" && checkAnswer()}
          />
        </div>

        <div className="flex gap-2">
          <Button onClick={checkAnswer} disabled={!equation.trim() || !userAnswer.trim()} size="sm">
            <CheckCircle2 className="h-4 w-4 mr-1" /> Check
          </Button>
          {currentHints.length > 0 && hintLevel < currentHints.length && (
            <Button variant="outline" size="sm" onClick={() => setHintLevel(prev => prev + 1)}>
              <Lightbulb className="h-4 w-4 mr-1" /> Hint {hintLevel + 1}
            </Button>
          )}
        </div>

        {/* Step-by-step hints */}
        {Array.from({ length: hintLevel }).map((_, i) => (
          currentHints[i] && (
            <div key={i} className="p-3 rounded-lg bg-accent/10 border border-accent/20 text-sm text-accent-foreground animate-fade-in">
              <Lightbulb className="h-4 w-4 inline mr-1" />
              <span className="font-semibold text-xs mr-1">Hint {i + 1}:</span>
              {currentHints[i]}
            </div>
          )
        ))}

        {feedback && (
          <div className={`p-3 rounded-lg border animate-fade-in ${
            feedback.correct ? "bg-emerald-500/10 border-emerald-500/20" : "bg-destructive/10 border-destructive/20"
          }`}>
            <div className="flex items-center gap-2 mb-1">
              {feedback.correct
                ? <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                : <XCircle className="h-4 w-4 text-destructive" />
              }
              <span className={`text-sm font-semibold ${feedback.correct ? "text-emerald-600 dark:text-emerald-400" : "text-destructive"}`}>
                {feedback.correct
                  ? streak > 1 ? `🔥 Correct! ${streak} in a row! +${XP_PER_CORRECT[difficulty]} XP` : `Correct! +${XP_PER_CORRECT[difficulty]} XP`
                  : "Not quite right"
                }
              </span>
            </div>
            {!feedback.correct && (
              <div className="mt-2">
                <span className="text-xs text-muted-foreground">Correct answer:</span>
                <div className="font-mono text-sm mt-1">
                  <MathDisplay math={feedback.correctAnswer} />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Practice problems */}
      <div className="mt-4">
        <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
          {difficulty} problems:
        </span>
        <div className="flex flex-wrap gap-1.5 mt-1">
          {PRACTICE_PROBLEMS[difficulty].map((prob, i) => (
            <button
              key={i}
              onClick={() => loadProblem(prob)}
              className="px-2.5 py-1 text-xs font-mono rounded-full border border-border bg-background hover:bg-accent/10 hover:border-accent/30 transition-colors"
            >
              {prob.equation}
            </button>
          ))}
        </div>
      </div>

      {/* Best streak */}
      {bestStreak > 0 && (
        <p className="text-[10px] text-muted-foreground mt-3">
          <Trophy className="h-3 w-3 inline mr-0.5" /> Best streak: {bestStreak}
        </p>
      )}
    </div>
  );
};

export default CheckMyAnswer;
