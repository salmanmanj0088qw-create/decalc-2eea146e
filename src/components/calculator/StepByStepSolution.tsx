import { CheckCircle2, ChevronRight } from "lucide-react";
import { useLang } from "@/lib/i18n";

interface Step {
  number: number;
  title: string;
  content: string;
  result?: string;
}

interface StepByStepSolutionProps {
  equation: string;
  steps: Step[];
  finalAnswer: string;
}

const StepByStepSolution = ({ equation, steps, finalAnswer }: StepByStepSolutionProps) => {
  const { t } = useLang();
  return (
    <div className="card-elevated p-6 sm:p-8 animate-fade-in">
      <div className="flex items-center gap-2 mb-6">
        <CheckCircle2 className="h-5 w-5 text-success" />
        <h2 className="text-xl font-display font-semibold text-foreground">
          {t("stepByStepSolution")}
        </h2>
      </div>

      <div className="code-block mb-6">
        <span className="text-xs text-muted-foreground block mb-1">Equation:</span>
        <span className="text-base font-semibold">{equation}</span>
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => (
          <div
            key={step.number}
            className="flex gap-4 animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-primary-foreground text-sm font-bold flex-shrink-0">
                {step.number}
              </div>
              {index < steps.length - 1 && (
                <div className="w-px h-full bg-border mt-2" />
              )}
            </div>
            <div className="pb-6 flex-1">
              <h3 className="font-display font-semibold text-foreground mb-1">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-2">{step.content}</p>
              {step.result && (
                <div className="code-block text-sm">
                  <ChevronRight className="inline h-3 w-3 mr-1 text-accent" />
                  {step.result}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 rounded-lg bg-success/10 border border-success/20">
        <span className="text-sm font-medium text-success block mb-1">Final Answer</span>
        <span className="font-mono text-lg font-semibold text-foreground">{finalAnswer}</span>
      </div>
    </div>
  );
};

export default StepByStepSolution;
