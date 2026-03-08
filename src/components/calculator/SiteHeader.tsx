import { Link } from "react-router-dom";
import { Calculator, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Calculators", href: "/differential-equation-calculator/calculators" },
  { label: "Solvers", href: "/differential-equation-calculator/solvers" },
  { label: "Examples", href: "/differential-equation-calculator/examples" },
  { label: "Tutorials", href: "/differential-equation-calculator/tutorials" },
  { label: "About", href: "/differential-equation-calculator/about" },
  { label: "Contact", href: "/differential-equation-calculator/contact" },
];

const SiteHeader = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-border bg-surface-elevated/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="section-container flex items-center justify-between h-16">
        <Link to="/differential-equation-calculator" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
            <Calculator className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-foreground text-lg">
            DiffCalc
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm" aria-label="Main navigation">
          {navLinks.map((l) => (
            <Link key={l.href} to={l.href} className="text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-border bg-surface-elevated" aria-label="Mobile navigation">
          <div className="section-container py-4 space-y-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default SiteHeader;
