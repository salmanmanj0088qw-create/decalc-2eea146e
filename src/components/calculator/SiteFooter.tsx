import { forwardRef } from "react";
import { Link } from "react-router-dom";
import logoImg from "/logo.webp";
import { useLang } from "@/lib/i18n";

const SiteFooter = forwardRef<HTMLElement>((props, ref) => {
  const { t } = useLang();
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
              {t("footerTagline")}
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-3 text-sm">{t("footerCalculators")}</h4>
            <nav className="space-y-2 text-sm" aria-label={t("footerCalculators")}>
              <Link to="/calculators/discriminant-calculator" className="block text-muted-foreground hover:text-foreground transition-colors">Discriminant Calculator</Link>
              <Link to="/calculators/partial-derivative-calculator" className="block text-muted-foreground hover:text-foreground transition-colors">Partial Derivative Calculator</Link>
              <Link to="/calculators/integrating-factor-calculator" className="block text-muted-foreground hover:text-foreground transition-colors">Integrating Factor Calculator</Link>
              <Link to="/calculators/u-substitution-calculator" className="block text-muted-foreground hover:text-foreground transition-colors">U-Substitution Calculator</Link>
            </nav>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-3 text-sm">{t("footerResources")}</h4>
            <nav className="space-y-2 text-sm" aria-label={t("footerResources")}>
              <Link to="/guides/differential-equation" className="block text-muted-foreground hover:text-foreground transition-colors">{t("footerMasterGuide")}</Link>
              <Link to="/tutorials" className="block text-muted-foreground hover:text-foreground transition-colors">{t("footerTutorials")}</Link>
              <Link to="/examples" className="block text-muted-foreground hover:text-foreground transition-colors">{t("footerExamples")}</Link>
              <Link to="/solvers" className="block text-muted-foreground hover:text-foreground transition-colors">{t("footerSolvers")}</Link>
              <Link to="/solve" className="block text-muted-foreground hover:text-foreground transition-colors">{t("footerQuickSolve")}</Link>
              <Link to="/glossary" className="block text-muted-foreground hover:text-foreground transition-colors">{t("footerGlossary")}</Link>
              <Link to="/answers" className="block text-muted-foreground hover:text-foreground transition-colors">Math Answers Library</Link>
              <Link to="/embed" className="block text-muted-foreground hover:text-foreground transition-colors">{t("footerEmbed")}</Link>
            </nav>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-3 text-sm">{t("footerCompany")}</h4>
            <nav className="space-y-2 text-sm" aria-label={t("footerCompany")}>
              <Link to="/about" className="block text-muted-foreground hover:text-foreground transition-colors">{t("footerAbout")}</Link>
              <Link to="/author" className="block text-muted-foreground hover:text-foreground transition-colors">{t("footerAuthor")}</Link>
              <Link to="/methodology" className="block text-muted-foreground hover:text-foreground transition-colors">Methodology</Link>
              <Link to="/contact" className="block text-muted-foreground hover:text-foreground transition-colors">{t("footerContact")}</Link>
              <Link to="/privacy-policy" className="block text-muted-foreground hover:text-foreground transition-colors">{t("footerPrivacy")}</Link>
              <Link to="/terms" className="block text-muted-foreground hover:text-foreground transition-colors">{t("footerTerms")}</Link>
              <Link to="/disclaimer" className="block text-muted-foreground hover:text-foreground transition-colors">{t("footerDisclaimer")}</Link>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
                className="block text-left text-muted-foreground hover:text-foreground transition-colors"
              >
                {t("footerCookieSettings")}
              </button>
            </nav>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} DiffCalc. {t("footerCopyright")}
        </div>
      </div>
    </footer>
  );
});

SiteFooter.displayName = "SiteFooter";

export default SiteFooter;
