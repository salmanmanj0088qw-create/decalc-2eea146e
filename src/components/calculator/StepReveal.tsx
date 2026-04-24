import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Eye, EyeOff } from "lucide-react";
import MathDisplay from "@/components/ui/math-display";
import { plainToLatex } from "@/lib/plainToLatex";
import type { SolverStep } from "@/lib/equationSolver";

interface StepRevealProps {
  steps: SolverStep[];
  finalAnswer: string;
}

const StepReveal = ({ steps, finalAnswer }: StepRevealProps) => {
  const [revealedCount, setRevealedCount] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const visibleSteps = showAll ? steps.length : revealedCount;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setRevealedCount(prev => Math.min(prev + 1, steps.length))}
          disabled={revealedCount >= steps.length || showAll}
        >
          <ChevronRight className="h-3.5 w-3.5 mr-1" />
          Next Step ({revealedCount}/{steps.length})
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => { setShowAll(!showAll); if (!showAll) setRevealedCount(steps.length); }}
        >
          {showAll ? <EyeOff className="h-3.5 w-3.5 mr-1" /> : <Eye className="h-3.5 w-3.5 mr-1" />}
          {showAll ? 'Hide' : 'Show All'}
        </Button>
      </div>

      {steps.slice(0, visibleSteps).map((step) => (
        <div key={step.number} className="flex gap-3 animate-fade-in">
          <div className="w-7 h-7 rounded-full gradient-bg flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0 mt-0.5">
            {step.number}
          </div>
          <div className="flex-1">
            <p className="font-display font-semibold text-foreground text-sm">{step.title}</p>
            <p className="text-xs text-muted-foreground">{step.content}</p>
            {step.result && (
              <div className="code-block text-xs mt-1">
                <MathDisplay math={step.latex ?? plainToLatex(step.result)} />
              </div>
            )}
          </div>
        </div>
      ))}

      {visibleSteps >= steps.length && (
        <div className="mt-4 p-3 rounded-lg bg-success/10 border border-success/20 animate-fade-in">
          <span className="text-xs font-medium text-success block mb-1">Final Answer</span>
          <span className="font-mono text-base font-semibold text-foreground">
            <MathDisplay math={finalAnswer} />
          </span>
        </div>
      )}
    </div>
  );
};

export default StepReveal;
