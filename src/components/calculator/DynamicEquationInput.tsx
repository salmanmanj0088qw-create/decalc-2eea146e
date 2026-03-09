import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw } from "lucide-react";
import { solveEquation } from "@/lib/equationSolver";

interface DynamicEquationInputProps {
  /** Pre-filled placeholder from the page config */
  placeholder?: string;
  /** Button label */
  buttonLabel?: string;
  /** Called when a solution is generated */
  onSolved?: (result: { steps: { number: number; title: string; content: string; result?: string }[]; finalAnswer: string }) => void;
}

const DynamicEquationInput = ({ placeholder = "e.g., y'' + 2y' + y = 0", buttonLabel = "Solve", onSolved }: DynamicEquationInputProps) => {
  const [equation, setEquation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ steps: { number: number; title: string; content: string; result?: string }[]; finalAnswer: string } | null>(null);

  const handleSolve = useCallback(() => {
    const input = equation.trim();
    if (!input) return;
    setIsLoading(true);
    // Small delay for UX feedback
    setTimeout(() => {
      const solved = solveEquation(input);
      setResult(solved);
      onSolved?.(solved);
      setIsLoading(false);
    }, 400);
  }, [equation, onSolved]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSolve();
  };

  return (
    <div className="space-y-6">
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
      </div>

      {/* Live result display */}
      {result && (
        <div className="card-elevated p-6 sm:p-8 border-l-4 border-l-primary animate-fade-in">
          <h3 className="text-lg font-display font-semibold text-foreground mb-4">Your Solution</h3>
          <div className="space-y-3">
            {result.steps.map((step) => (
              <div key={step.number} className="flex gap-3">
                <div className="w-7 h-7 rounded-full gradient-bg flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0 mt-0.5">
                  {step.number}
                </div>
                <div className="flex-1">
                  <p className="font-display font-semibold text-foreground text-sm">{step.title}</p>
                  <p className="text-xs text-muted-foreground">{step.content}</p>
                  {step.result && <div className="code-block text-xs mt-1">{step.result}</div>}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg bg-success/10 border border-success/20">
            <span className="text-xs font-medium text-success block mb-1">Answer</span>
            <span className="font-mono text-base font-semibold text-foreground">{result.finalAnswer}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DynamicEquationInput;
