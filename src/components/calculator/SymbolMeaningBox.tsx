import { memo } from "react";
import { BookOpenCheck } from "lucide-react";
import type { SymbolDefinition } from "@/lib/eliteContentEngine";

interface SymbolMeaningBoxProps {
  symbols: SymbolDefinition[];
}

const SymbolMeaningBox = memo(({ symbols }: SymbolMeaningBoxProps) => {
  if (symbols.length === 0) return null;

  return (
    <div className="card-elevated p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <BookOpenCheck className="h-5 w-5 text-primary flex-shrink-0" />
        <h2 className="text-lg font-display font-semibold text-foreground">Symbol Reference</h2>
      </div>
      <div className="grid gap-2">
        {symbols.map((s) => (
          <div key={s.symbol} className="flex items-start gap-3 p-2.5 rounded-lg bg-accent/30">
            <span className="font-mono text-sm font-bold text-primary min-w-[40px] text-center flex-shrink-0 bg-primary/10 rounded px-1.5 py-0.5">
              {s.symbol}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">{s.meaning}</p>
              {s.context && <p className="text-xs text-muted-foreground mt-0.5">{s.context}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

SymbolMeaningBox.displayName = "SymbolMeaningBox";
export default SymbolMeaningBox;
