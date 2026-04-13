import { memo } from "react";
import { GitCompareArrows } from "lucide-react";
import type { ComparisonEntry } from "@/lib/eliteContentEngine";

interface ComparisonTableProps {
  entries: ComparisonEntry[];
  currentType?: string;
}

const ComparisonTable = memo(({ entries, currentType }: ComparisonTableProps) => {
  if (entries.length === 0) return null;

  return (
    <div className="card-elevated p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <GitCompareArrows className="h-5 w-5 text-primary flex-shrink-0" />
        <h2 className="text-lg font-display font-semibold text-foreground">Comparison With Related Equation Types</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2.5 px-3 font-display font-semibold text-foreground">Type</th>
              <th className="text-left py-2.5 px-3 font-display font-semibold text-foreground">Form</th>
              <th className="text-left py-2.5 px-3 font-display font-semibold text-foreground hidden sm:table-cell">Method</th>
              <th className="text-left py-2.5 px-3 font-display font-semibold text-foreground">Key Difference</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => {
              const isCurrent = currentType && e.name.toLowerCase().includes(currentType.toLowerCase());
              return (
                <tr key={e.name} className={`border-b border-border/50 ${isCurrent ? "bg-primary/5" : ""}`}>
                  <td className="py-2.5 px-3 font-medium text-foreground whitespace-nowrap">
                    {e.name}
                    {isCurrent && <span className="ml-1 text-[9px] text-primary font-bold uppercase"> ← current</span>}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-xs text-muted-foreground">{e.form}</td>
                  <td className="py-2.5 px-3 text-muted-foreground text-xs hidden sm:table-cell">{e.method}</td>
                  <td className="py-2.5 px-3 text-muted-foreground text-xs">{e.keyDifference}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
});

ComparisonTable.displayName = "ComparisonTable";
export default ComparisonTable;
