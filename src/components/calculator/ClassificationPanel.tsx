import { memo } from "react";
import { Scan } from "lucide-react";
import type { ClassificationPanelData } from "@/lib/eliteContentEngine";

interface ClassificationPanelProps {
  data: ClassificationPanelData;
  detectorReason: string;
}

const ClassificationPanel = memo(({ data, detectorReason }: ClassificationPanelProps) => {
  return (
    <div className="card-elevated p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <Scan className="h-5 w-5 text-primary flex-shrink-0" />
        <h2 className="text-lg font-display font-semibold text-foreground">Equation Classification</h2>
      </div>

      {/* Detector Intelligence Box */}
      <div className="p-3 rounded-lg bg-primary/5 border border-primary/15 mb-4">
        <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">🔍 Equation Detector</p>
        <p className="text-sm text-muted-foreground leading-relaxed">{detectorReason}</p>
      </div>

      {/* Classification Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <tbody>
            {[
              ["Type", data.equationType],
              ["Order", String(data.order)],
              ["Degree", String(data.degree)],
              ["Linearity", data.linearity],
              ["Standard Form", data.standardForm],
              ["Method", data.solvingMethod],
              ["Difficulty", data.difficulty],
            ].map(([label, value]) => (
              <tr key={label} className="border-b border-border/50">
                <td className="py-2.5 px-3 font-medium text-foreground w-1/3">{label}</td>
                <td className="py-2.5 px-3 text-muted-foreground font-mono text-xs">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Properties Tags */}
      {data.properties.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {data.properties.map((p) => (
            <span key={p} className="px-2 py-0.5 rounded-full bg-accent text-muted-foreground text-[10px] font-medium">
              {p}
            </span>
          ))}
        </div>
      )}
    </div>
  );
});

ClassificationPanel.displayName = "ClassificationPanel";
export default ClassificationPanel;
