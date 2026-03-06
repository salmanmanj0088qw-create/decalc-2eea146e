import { Link } from "react-router-dom";
import { Calculator } from "lucide-react";

const SiteHeader = () => {
  return (
    <header className="border-b border-border bg-surface-elevated/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="section-container flex items-center justify-between h-16">
        <Link to="/differential-equation-calculator" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
            <Calculator className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-foreground text-lg">
            DE Calculator
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm" aria-label="Main navigation">
          <Link to="/differential-equation-calculator/calculators" className="text-muted-foreground hover:text-foreground transition-colors">
            Calculators
          </Link>
          <Link to="/differential-equation-calculator/solvers" className="text-muted-foreground hover:text-foreground transition-colors">
            Solvers
          </Link>
          <Link to="/differential-equation-calculator/examples" className="text-muted-foreground hover:text-foreground transition-colors">
            Examples
          </Link>
          <Link to="/differential-equation-calculator/tutorials" className="text-muted-foreground hover:text-foreground transition-colors">
            Tutorials
          </Link>
          <Link to="/differential-equation-calculator/methods" className="text-muted-foreground hover:text-foreground transition-colors">
            Methods
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default SiteHeader;
