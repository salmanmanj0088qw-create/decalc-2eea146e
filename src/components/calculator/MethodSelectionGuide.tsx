import { memo } from "react";
import { Route } from "lucide-react";

interface MethodSelectionGuideProps {
  guide: string;
}

const MethodSelectionGuide = memo(({ guide }: MethodSelectionGuideProps) => {
  return (
    <div className="card-elevated p-5 sm:p-6 border-l-4 border-l-primary">
      <div className="flex items-center gap-2 mb-3">
        <Route className="h-5 w-5 text-primary flex-shrink-0" />
        <h2 className="text-lg font-display font-semibold text-foreground">Why This Method Was Chosen</h2>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">{guide}</p>
    </div>
  );
});

MethodSelectionGuide.displayName = "MethodSelectionGuide";
export default MethodSelectionGuide;
