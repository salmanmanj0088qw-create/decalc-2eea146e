import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, HelpCircle, Lightbulb } from "lucide-react";
import { solveEquation } from "@/lib/equationSolver";
import MathDisplay from "@/components/ui/math-display";

interface CheckMyAnswerProps {
  className?: string;
}

const PRACTICE_PROBLEMS = [
  { equation: "x² - 5x + 6 = 0", hint: "Factor or use quadratic formula" },
  { equation: "derivative of x³·sin(x)", hint: "Apply product rule: (fg)' = f'g + fg'" },
  { equation: "∫x² dx", hint: "Use power rule: ∫xⁿ dx = xⁿ⁺¹/(n+1)" },
  { equation: "y'' + 4y = 0", hint: "Find characteristic equation r² + 4 = 0" },
  { equation: "limit x→0 sin(x)/x", hint: "This is a standard limit = 1" },
  { equation: "derivative of ln(x²+1)", hint: "Apply chain rule" },
];

const CheckMyAnswer = ({ className = '' }: CheckMyAnswerProps) => {
  const [equation, setEquation] = useState("");
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ correct: boolean; correctAnswer: string; explanation: string } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [currentHint, setCurrentHint] = useState("");

  const normalizeAnswer = (s: string): string =>
    s.toLowerCase().replace(/\s+/g, '').replace(/[·*×]/g, '*').replace(/[−–]/g, '-')
     .replace(/²/g, '^2').replace(/³/g, '^3').replace(/\+c$/i, '');

  const checkAnswer = useCallback(() => {
    if (!equation.trim() || !userAnswer.trim()) return;
    const result = solveEquation(equation);
    const normalizedUser = normalizeAnswer(userAnswer);
    const normalizedCorrect = normalizeAnswer(result.finalAnswer);
    
    // Check if user answer matches (flexible matching)
    const isCorrect = normalizedCorrect.includes(normalizedUser) || 
                     normalizedUser.includes(normalizedCorrect) ||
                     normalizedUser === normalizedCorrect;

    setFeedback({
      correct: isCorrect,
      correctAnswer: result.finalAnswer,
      explanation: isCorrect 
        ? "Your answer is correct!" 
        : `The correct answer is: ${result.finalAnswer}`,
    });
  }, [equation, userAnswer]);

  const loadProblem = (prob: typeof PRACTICE_PROBLEMS[0]) => {
    setEquation(prob.equation);
    setCurrentHint(prob.hint);
    setUserAnswer("");
    setFeedback(null);
    setShowHint(false);
  };

  return (
    <div className={`card-elevated p-6 ${className}`}>
      <h3 className="text-lg font-display font-semibold text-foreground mb-4 flex items-center gap-2">
        <HelpCircle className="h-5 w-5 text-primary" />
        Check My Answer
      </h3>
      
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
            onKeyDown={e => e.key === 'Enter' && checkAnswer()}
          />
        </div>

        <div className="flex gap-2">
          <Button onClick={checkAnswer} disabled={!equation.trim() || !userAnswer.trim()} size="sm">
            <CheckCircle2 className="h-4 w-4 mr-1" /> Check
          </Button>
          {currentHint && (
            <Button variant="outline" size="sm" onClick={() => setShowHint(!showHint)}>
              <Lightbulb className="h-4 w-4 mr-1" /> Hint
            </Button>
          )}
        </div>

        {showHint && currentHint && (
          <div className="p-3 rounded-lg bg-accent/10 border border-accent/20 text-sm text-accent-foreground animate-fade-in">
            <Lightbulb className="h-4 w-4 inline mr-1" />
            {currentHint}
          </div>
        )}

        {feedback && (
          <div className={`p-3 rounded-lg border animate-fade-in ${
            feedback.correct 
              ? 'bg-success/10 border-success/20' 
              : 'bg-destructive/10 border-destructive/20'
          }`}>
            <div className="flex items-center gap-2 mb-1">
              {feedback.correct 
                ? <CheckCircle2 className="h-4 w-4 text-success" />
                : <XCircle className="h-4 w-4 text-destructive" />
              }
              <span className={`text-sm font-semibold ${feedback.correct ? 'text-success' : 'text-destructive'}`}>
                {feedback.correct ? 'Correct!' : 'Not quite right'}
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

      <div className="mt-4">
        <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Practice problems:</span>
        <div className="flex flex-wrap gap-1.5 mt-1">
          {PRACTICE_PROBLEMS.map((prob, i) => (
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
    </div>
  );
};

export default CheckMyAnswer;
