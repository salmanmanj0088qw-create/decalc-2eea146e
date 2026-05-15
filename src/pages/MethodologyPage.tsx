import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ReviewedByBadge from "@/components/calculator/ReviewedByBadge";
import {
  ShieldCheck,
  Cpu,
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  BookMarked,
  Layers,
  Eye,
} from "lucide-react";

const lastUpdated = new Date().toISOString().split("T")[0];

const MethodologyPage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "DiffCalc Solver Methodology — How Our Math Engine Works",
    description:
      "Detailed methodology for the DiffCalc calculus and differential equation engine: classification pipeline, symbolic CAS architecture, verification, and fallback logic.",
    author: {
      "@type": "Person",
      name: "Salman Ali",
      url: "https://www.diffcalculator.com/author",
    },
    publisher: {
      "@type": "Organization",
      name: "DiffCalc",
      url: "https://www.diffcalculator.com",
    },
    datePublished: "2025-01-01",
    dateModified: lastUpdated,
    mainEntityOfPage: "https://www.diffcalculator.com/methodology",
  };

  return (
    <>
      <Helmet>
        <title>Solver Methodology — How DiffCalc Verifies Every Answer</title>
        <meta
          name="description"
          content="A transparent breakdown of the DiffCalc symbolic engine: 64-equation classifier, client-side CAS architecture, multi-method verification, and Zero-Failure fallback logic."
        />
        <link rel="canonical" href="https://www.diffcalculator.com/methodology" />
        <meta property="og:title" content="DiffCalc Solver Methodology" />
        <meta
          property="og:description"
          content="How DiffCalc classifies, solves, and verifies every calculus and differential equation problem — fully transparent algorithm."
        />
        <meta property="og:url" content="https://www.diffcalculator.com/methodology" />
        <meta property="og:type" content="article" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <SiteHeader />
        <main className="section-container py-12 max-w-4xl mx-auto">
          <Breadcrumbs items={[{ label: "Methodology" }]} className="mb-6" />

          <header className="mb-8">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
              <ShieldCheck className="h-3.5 w-3.5" />
              Engine Transparency
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
              How the DiffCalc Solver Engine Works
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              We believe a calculator is only as trustworthy as the algorithm behind it. This page documents
              exactly how DiffCalc parses, classifies, solves, and verifies every problem you enter — with
              no hidden AI shortcuts and no black-box approximations.
            </p>
            <ReviewedByBadge lastReviewed={lastUpdated} variant="full" />
          </header>

          {/* Stage 1 */}
          <section className="card-elevated p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Eye className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-display font-bold">1. Input Parsing &amp; Normalization</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-3">
              When you type an equation, the input is first normalized by our LaTeX-aware parser
              (<code className="text-xs bg-muted px-1.5 py-0.5 rounded">latexParser.ts</code>). It handles:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 ml-2">
              <li>LaTeX shorthand pasted from textbooks (<code>\frac</code>, <code>\sqrt</code>, <code>\int</code>)</li>
              <li>Auto-multiplication (<code>2x</code> → <code>2*x</code>) and Greek letters (<code>α, β, π</code>)</li>
              <li>Common typos (missing parentheses, unbalanced brackets)</li>
              <li>Differential operators (<code>dy/dx</code>, <code>y'</code>, <code>∂/∂x</code>, <code>y''</code>)</li>
            </ul>
            <p className="text-sm text-muted-foreground mt-3">
              The normalized expression is then displayed back to you in the <em>"Interpreted as"</em> box —
              total transparency into how we read your input.
            </p>
          </section>

          {/* Stage 2 */}
          <section className="card-elevated p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <GitBranch className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-display font-bold">2. Equation Classification (64 Categories)</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Our classifier (<code className="text-xs bg-muted px-1.5 py-0.5 rounded">equationClassifier.ts</code>)
              examines the expression and tags it with order, degree, linearity, and equation type. It
              recognizes 18 ODE types, 12 PDE types, and dozens of algebra/calculus subcategories, including:
            </p>
            <div className="grid sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
              <ul className="list-disc list-inside space-y-1">
                <li>Separable, Linear (1st order)</li>
                <li>Bernoulli, Riccati, Exact</li>
                <li>Cauchy-Euler, Bessel, Legendre</li>
                <li>Lagrange, Clairaut</li>
              </ul>
              <ul className="list-disc list-inside space-y-1">
                <li>Heat, Wave, Laplace PDEs</li>
                <li>Systems of linear ODEs</li>
                <li>Power series &amp; Frobenius cases</li>
                <li>Polynomial, rational, transcendental</li>
              </ul>
            </div>
            <p className="text-sm text-muted-foreground mt-3">
              The classification is shown to you in the <strong>Classification Panel</strong> on every solution
              — so you know exactly which method we picked and why.
            </p>
          </section>

          {/* Stage 3 */}
          <section className="card-elevated p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Cpu className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-display font-bold">3. Client-Side Symbolic CAS</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-3">
              The actual math is done by a Computer Algebra System (CAS) that runs entirely in your browser
              — no server round-trip, no telemetry, no AI guessing. We layer two open-source CAS engines:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 ml-2">
              <li>
                <strong className="text-foreground">mathjs</strong> — handles parsing, simplification,
                differentiation, matrix algebra, and numerical evaluation.
              </li>
              <li>
                <strong className="text-foreground">Algebrite</strong> — handles symbolic integration,
                polynomial factoring, and exact-form rational arithmetic.
              </li>
            </ul>
            <p className="text-sm text-muted-foreground mt-3">
              On top of these we built specialized solver paths (Bernoulli substitution, integrating-factor
              construction, eigenvalue decomposition for systems, Frobenius series expansion, etc.) so each
              equation type follows the same derivation a textbook would.
            </p>
            <div className="mt-3 p-3 rounded-lg bg-primary/5 border border-primary/20 text-sm">
              <strong className="text-foreground">Why client-side?</strong>{" "}
              <span className="text-muted-foreground">
                Your equation never leaves your device. We can't see what you solve, and we couldn't sell or
                store it even if we wanted to.
              </span>
            </div>
          </section>

          {/* Stage 4 */}
          <section className="card-elevated p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-display font-bold">4. Multi-Method Verification</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Every symbolic answer is independently cross-checked before being shown to you:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 ml-2">
              <li>
                <strong className="text-foreground">Symbolic equality:</strong> we substitute the answer back
                into the original equation and simplify to confirm <code>LHS − RHS ≡ 0</code>.
              </li>
              <li>
                <strong className="text-foreground">Numerical sampling:</strong> we evaluate both sides at
                multiple test points and compare to floating-point tolerance.
              </li>
              <li>
                <strong className="text-foreground">Cross-validation:</strong> derivatives are validated
                against a central-difference numerical derivative.
              </li>
            </ul>
            <p className="text-sm text-muted-foreground mt-3">
              The result drives an honest tri-state badge: <strong className="text-foreground">PASS</strong>{" "}
              (verified exact), <strong className="text-foreground">UNVERIFIED</strong> (could not be checked),
              or <strong className="text-foreground">FAIL</strong>. We never display a green checkmark when a
              check was skipped.
            </p>
          </section>

          {/* Stage 5 */}
          <section className="card-elevated p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-display font-bold">5. Zero-Failure Fallback Chain</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-3">
              If a specialized solver path can't produce a closed-form answer, we fall back rather than
              return nothing:
            </p>
            <ol className="list-decimal list-inside text-sm text-muted-foreground space-y-1 ml-2">
              <li>Try the type-specialized symbolic path (e.g., Bernoulli substitution).</li>
              <li>Fall back to general CAS integration / differentiation.</li>
              <li>Fall back to series expansion (Taylor / Frobenius).</li>
              <li>Fall back to adaptive numerical solvers (RK45 Dormand-Prince, BDF2 implicit Euler).</li>
              <li>Surface the most reliable result with an explicit confidence label.</li>
            </ol>
          </section>

          {/* Stage 6 */}
          <section className="card-elevated p-6 mb-6 border-l-4 border-l-amber-500">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              <h2 className="text-xl font-display font-bold">6. Honest Limits</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Calculus is hard. Some inputs simply don't have closed-form solutions, and we won't pretend
              otherwise. When that happens, we tell you so and offer a numerical approximation with the
              method named explicitly. We will never:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 ml-2">
              <li>Use generative AI to fabricate plausible-looking math.</li>
              <li>Show a green "verified" badge when verification didn't actually run.</li>
              <li>Hide which solver path produced the answer.</li>
            </ul>
          </section>

          {/* Reporting */}
          <section className="card-elevated p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <BookMarked className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-display font-bold">7. Reporting Errors</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Every solution page carries a <strong>Report Incorrect Answer</strong> button. Reports go
              directly to our review queue and are triaged within 48 hours. Verified bugs are fixed and the
              corresponding test case is added to our regression suite so the same error can't recur.
              Contact the maintainer at{" "}
              <a
                href="mailto:diffcalculator@gmail.com"
                className="text-primary hover:underline"
              >
                diffcalculator@gmail.com
              </a>{" "}
              or visit the{" "}
              <Link to="/author" className="text-primary hover:underline">
                author page
              </Link>{" "}
              for credentials.
            </p>
          </section>

          <div className="text-center pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Want to see this engine in action? Try the{" "}
              <Link to="/" className="text-primary hover:underline font-medium">
                Differential Equation Calculator
              </Link>{" "}
              or browse{" "}
              <Link to="/calculators" className="text-primary hover:underline font-medium">
                500+ specialized solvers
              </Link>
              .
            </p>
          </div>
        </main>
        <SiteFooter />
      </div>
    </>
  );
};

export default MethodologyPage;
