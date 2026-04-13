import { memo } from "react";
import { AlertCircle } from "lucide-react";
import type { SpecialCase } from "@/lib/eliteContentEngine";

interface SpecialCasesBlockProps {
  cases: SpecialCase[];
}

const SpecialCasesBlock = memo(({ cases }: SpecialCasesBlockProps) => {
  if (cases.length === 0) return null;

  return (
    <div className="card-elevated p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0" />
        <h2 className="text-lg font-display font-semibold text-foreground">Special Cases &amp; Edge Conditions</h2>
      </div>
      <div className="space-y-3">
        {cases.map((c, i) => (
          <div key={i} className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/15">
            <p className="text-sm font-semibold text-foreground mb-1">
              <span className="text-amber-600 dark:text-amber-400">If:</span> {c.condition}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">{c.behavior}</p>
            {c.example && (
              <p className="text-xs text-muted-foreground mt-1.5 font-mono bg-accent/50 rounded px-2 py-1 inline-block">{c.example}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
});

SpecialCasesBlock.displayName = "SpecialCasesBlock";
export default SpecialCasesBlock;
