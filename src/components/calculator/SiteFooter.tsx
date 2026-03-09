import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { Calculator } from "lucide-react";

const SiteFooter = forwardRef<HTMLElement>((props, ref) => {
  return (
    <footer ref={ref} className="border-t border-border bg-surface-elevated py-12">
      <div className="section-container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-md gradient-bg flex items-center justify-center">
                <Calculator className="h-3.5 w-3.5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-foreground">DiffCalc</span>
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
            <h4 className="font-display font-semibold text-foreground mb-3 text-sm">Resources</h4>
            <nav className="space-y-2 text-sm" aria-label="Resource links">
              <Link to="/differential-equation-calculator/tutorials" className="block text-muted-foreground hover:text-foreground transition-colors">Tutorials</Link>
              <Link to="/differential-equation-calculator/examples" className="block text-muted-foreground hover:text-foreground transition-colors">Solved Examples</Link>
              <Link to="/differential-equation-calculator/solvers" className="block text-muted-foreground hover:text-foreground transition-colors">Equation Solvers</Link>
              <Link to="/differential-equation-calculator/solve" className="block text-muted-foreground hover:text-foreground transition-colors">Quick Solve</Link>
            </nav>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-3 text-sm">Company</h4>
            <nav className="space-y-2 text-sm" aria-label="Company links">
              <Link to="/differential-equation-calculator/about" className="block text-muted-foreground hover:text-foreground transition-colors">About Us</Link>
              <Link to="/differential-equation-calculator/contact" className="block text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
              <Link to="/differential-equation-calculator/privacy-policy" className="block text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link>
              <Link to="/differential-equation-calculator/terms" className="block text-muted-foreground hover:text-foreground transition-colors">Terms & Conditions</Link>
              <Link to="/differential-equation-calculator/disclaimer" className="block text-muted-foreground hover:text-foreground transition-colors">Disclaimer</Link>
            </nav>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} DiffCalc. Free online math tools with step-by-step solutions.
        </div>
      </div>
    </footer>
  );
});

SiteFooter.displayName = "SiteFooter";

export default SiteFooter;
