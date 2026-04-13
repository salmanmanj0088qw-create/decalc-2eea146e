import { memo } from "react";
import { Eye } from "lucide-react";
import type { SolutionInterpretation } from "@/lib/eliteContentEngine";

interface SolutionInterpretationBlockProps {
  interpretation: SolutionInterpretation;
}

const SolutionInterpretationBlock = memo(({ interpretation }: SolutionInterpretationBlockProps) => {
  return (
    <div className="card-elevated p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <Eye className="h-5 w-5 text-primary flex-shrink-0" />
        <h2 className="text-lg font-display font-semibold text-foreground">Interpretation of the Solution</h2>
      </div>
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-1">📐 Geometric Meaning</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{interpretation.geometricMeaning}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-1">⚙️ Physical Meaning</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{interpretation.physicalMeaning}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-1">📈 Solution Behavior</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{interpretation.behaviorDescription}</p>
        </div>
      </div>
    </div>
  );
});

SolutionInterpretationBlock.displayName = "SolutionInterpretationBlock";
export default SolutionInterpretationBlock;
