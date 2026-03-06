import { Link } from "react-router-dom";
import { Calculator } from "lucide-react";

const SiteFooter = () => {
  return (
    <footer className="border-t border-border bg-surface-elevated py-12">
      <div className="section-container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-md gradient-bg flex items-center justify-center">
                <Calculator className="h-3.5 w-3.5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-foreground">DE Calculator</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Free differential equation calculator with step-by-step solutions. Solve ODEs and PDEs instantly.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-3 text-sm">Calculators</h4>
            <nav className="space-y-2 text-sm" aria-label="Calculator links">
              <Link to="/differential-equation-calculator/calculators/discriminant-calculator" className="block text-muted-foreground hover:text-foreground transition-colors">Discriminant Calculator</Link>
              <Link to="/differential-equation-calculator/calculators/partial-derivative-calculator" className="block text-muted-foreground hover:text-foreground transition-colors">Partial Derivative Calculator</Link>
              <Link to="/differential-equation-calculator/calculators/integrating-factor-calculator" className="block text-muted-foreground hover:text-foreground transition-colors">Integrating Factor Calculator</Link>
              <Link to="/differential-equation-calculator/calculators/u-substitution-calculator" className="block text-muted-foreground hover:text-foreground transition-colors">U-Substitution Calculator</Link>
            </nav>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-3 text-sm">Methods</h4>
            <nav className="space-y-2 text-sm" aria-label="Method links">
              <Link to="/differential-equation-calculator/methods/undetermined-coefficients" className="block text-muted-foreground hover:text-foreground transition-colors">Undetermined Coefficients</Link>
              <Link to="/differential-equation-calculator/methods/separation-of-variables" className="block text-muted-foreground hover:text-foreground transition-colors">Separation of Variables</Link>
              <Link to="/differential-equation-calculator/methods/variation-of-parameters" className="block text-muted-foreground hover:text-foreground transition-colors">Variation of Parameters</Link>
              <Link to="/differential-equation-calculator/methods/power-series-method" className="block text-muted-foreground hover:text-foreground transition-colors">Power Series Method</Link>
            </nav>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-3 text-sm">Resources</h4>
            <nav className="space-y-2 text-sm" aria-label="Resource links">
              <Link to="/differential-equation-calculator/tutorials" className="block text-muted-foreground hover:text-foreground transition-colors">Tutorials</Link>
              <Link to="/differential-equation-calculator/examples" className="block text-muted-foreground hover:text-foreground transition-colors">Solved Examples</Link>
              <Link to="/differential-equation-calculator/solvers" className="block text-muted-foreground hover:text-foreground transition-colors">Equation Solvers</Link>
              <Link to="/differential-equation-calculator/solve" className="block text-muted-foreground hover:text-foreground transition-colors">Quick Solve</Link>
            </nav>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Differential Equation Calculator. Free online math tools with step-by-step solutions.
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
