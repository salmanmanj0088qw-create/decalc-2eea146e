import { forwardRef } from "react";
import { Link } from "react-router-dom";
import logoImg from "/logo.webp";

const SiteFooter = forwardRef<HTMLElement>((props, ref) => {
  return (
    <footer ref={ref} className="border-t border-border bg-surface-elevated py-12">
      <div className="section-container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src={logoImg} alt="DiffCalc logo" className="w-7 h-7" width={28} height={28} loading="lazy" decoding="async" />
              <span className="font-display font-bold text-foreground">DiffCalc</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Free differential equation calculator with step-by-step solutions. Solve ODEs and PDEs instantly.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-3 text-sm">Calculators</h4>
            <nav className="space-y-2 text-sm" aria-label="Calculator links">
              <Link to="/calculators/discriminant-calculator" className="block text-muted-foreground hover:text-foreground transition-colors">Discriminant Calculator</Link>
              <Link to="/calculators/partial-derivative-calculator" className="block text-muted-foreground hover:text-foreground transition-colors">Partial Derivative Calculator</Link>
              <Link to="/calculators/integrating-factor-calculator" className="block text-muted-foreground hover:text-foreground transition-colors">Integrating Factor Calculator</Link>
              <Link to="/calculators/u-substitution-calculator" className="block text-muted-foreground hover:text-foreground transition-colors">U-Substitution Calculator</Link>
            </nav>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-3 text-sm">Resources</h4>
            <nav className="space-y-2 text-sm" aria-label="Resource links">
              <Link to="/guides/differential-equation" className="block text-muted-foreground hover:text-foreground transition-colors">Master Guide: Differential Equations</Link>
              <Link to="/tutorials" className="block text-muted-foreground hover:text-foreground transition-colors">Tutorials</Link>
              <Link to="/examples" className="block text-muted-foreground hover:text-foreground transition-colors">Solved Examples</Link>
              <Link to="/solvers" className="block text-muted-foreground hover:text-foreground transition-colors">Equation Solvers</Link>
              <Link to="/solve" className="block text-muted-foreground hover:text-foreground transition-colors">Quick Solve</Link>
              <Link to="/glossary" className="block text-muted-foreground hover:text-foreground transition-colors">Math Glossary A–Z</Link>
              <Link to="/embed" className="block text-muted-foreground hover:text-foreground transition-colors">Embed on Your Site</Link>
            </nav>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-3 text-sm">Company</h4>
            <nav className="space-y-2 text-sm" aria-label="Company links">
              <Link to="/about" className="block text-muted-foreground hover:text-foreground transition-colors">About Us</Link>
              <Link to="/author" className="block text-muted-foreground hover:text-foreground transition-colors">Author</Link>
              <Link to="/contact" className="block text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
              <Link to="/privacy-policy" className="block text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="block text-muted-foreground hover:text-foreground transition-colors">Terms & Conditions</Link>
              <Link to="/disclaimer" className="block text-muted-foreground hover:text-foreground transition-colors">Disclaimer</Link>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
                className="block text-left text-muted-foreground hover:text-foreground transition-colors"
              >
                Cookie Settings
              </button>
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
