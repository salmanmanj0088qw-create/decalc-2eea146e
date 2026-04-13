import { memo } from "react";
import { Sparkles } from "lucide-react";
import type { ExpertInsight } from "@/lib/eliteContentEngine";

interface ExpertInsightBoxProps {
  insights: ExpertInsight[];
}

const ExpertInsightBox = memo(({ insights }: ExpertInsightBoxProps) => {
  if (insights.length === 0) return null;

  return (
    <div className="card-elevated p-5 sm:p-6 border-l-4 border-l-amber-500">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-5 w-5 text-amber-500 flex-shrink-0" />
        <h2 className="text-lg font-display font-semibold text-foreground">Expert Insights</h2>
      </div>
      <div className="space-y-4">
        {insights.map((insight, i) => (
          <div key={i}>
            <h3 className="text-sm font-semibold text-foreground mb-1">{insight.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{insight.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
});

ExpertInsightBox.displayName = "ExpertInsightBox";
export default ExpertInsightBox;
