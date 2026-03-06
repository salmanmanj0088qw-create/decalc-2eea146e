import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw } from "lucide-react";

const EXAMPLE_EQUATIONS = [
  "y' + 2y = 0",
  "y'' - 3y' + 2y = 0",
  "dy/dx = x² + y",
  "y'' + 4y = sin(x)",
  "y' = y·(1 - y)",
];

interface EquationInputProps {
  onSolve: (equation: string) => void;
  isLoading: boolean;
}

const EquationInput = ({ onSolve, isLoading }: EquationInputProps) => {
  const [equation, setEquation] = useState("");

  const handleSolve = () => {
    if (equation.trim()) {
      onSolve(equation.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSolve();
  };

  return (
    <div className="card-elevated p-6 sm:p-8">
      <label htmlFor="equation-input" className="block text-sm font-medium text-muted-foreground mb-2">
        Enter your differential equation
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          id="equation-input"
          type="text"
          value={equation}
          onChange={(e) => setEquation(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g., y'' + 2y' + y = 0"
          className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-all"
          aria-label="Differential equation input"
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
          {isLoading ? "Solving..." : "Solve"}
        </Button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="text-xs text-muted-foreground mr-1 self-center">Try:</span>
        {EXAMPLE_EQUATIONS.map((eq) => (
          <button
            key={eq}
            onClick={() => {
              setEquation(eq);
              onSolve(eq);
            }}
            className="code-block text-xs py-1.5 px-3 cursor-pointer hover:border-primary/50 transition-colors"
          >
            {eq}
          </button>
        ))}
      </div>
    </div>
  );
};

export default EquationInput;
