/**
 * AcademicCitations.tsx
 *
 * E-E-A-T citations block. Surfaces authoritative academic references
 * (MIT OCW, Paul's Online Math Notes, Stewart Calculus, Boyce/DiPrima)
 * matched to the current page topic. Adds outbound trust signals that
 * Google's quality raters reward for YMYL-adjacent educational content.
 */

import { BookMarked, ExternalLink } from "lucide-react";

interface Citation {
  source: string;
  title: string;
  url: string;
  type: "textbook" | "course" | "notes" | "paper";
}

interface AcademicCitationsProps {
  /** Page slug — used to pick topic-relevant citations */
  slug: string;
  /** Page H1 — used as a fallback topic hint */
  topic?: string;
}

// Curated, evergreen academic sources organised by topic family
const CITATION_BANK: Record<string, Citation[]> = {
  ode: [
    { source: "MIT OpenCourseWare", title: "18.03 Differential Equations — Lecture Notes", url: "https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/", type: "course" },
    { source: "Paul's Online Math Notes", title: "Differential Equations Reference", url: "https://tutorial.math.lamar.edu/classes/de/de.aspx", type: "notes" },
    { source: "Boyce & DiPrima", title: "Elementary Differential Equations and Boundary Value Problems", url: "https://www.wiley.com/en-us/Elementary+Differential+Equations+and+Boundary+Value+Problems%2C+12th+Edition-p-9781119820505", type: "textbook" },
  ],
  derivative: [
    { source: "MIT OpenCourseWare", title: "18.01SC Single Variable Calculus — Differentiation", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/", type: "course" },
    { source: "Paul's Online Math Notes", title: "Derivatives — Complete Reference", url: "https://tutorial.math.lamar.edu/classes/calci/derivativesintro.aspx", type: "notes" },
    { source: "Stewart Calculus", title: "Calculus: Early Transcendentals (9th Ed., Ch. 3)", url: "https://www.cengage.com/c/calculus-early-transcendentals-9e-stewart/", type: "textbook" },
  ],
  integral: [
    { source: "MIT OpenCourseWare", title: "18.01SC Single Variable Calculus — Integration", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/", type: "course" },
    { source: "Paul's Online Math Notes", title: "Integrals — Techniques and Applications", url: "https://tutorial.math.lamar.edu/classes/calci/IntegralsIntro.aspx", type: "notes" },
    { source: "Stewart Calculus", title: "Calculus: Early Transcendentals (9th Ed., Ch. 5–7)", url: "https://www.cengage.com/c/calculus-early-transcendentals-9e-stewart/", type: "textbook" },
  ],
  laplace: [
    { source: "MIT OpenCourseWare", title: "18.03 — Laplace Transforms (Unit IV)", url: "https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/pages/unit-iii-fourier-series-and-laplace-transform/", type: "course" },
    { source: "Paul's Online Math Notes", title: "Laplace Transforms Reference", url: "https://tutorial.math.lamar.edu/classes/de/LaplaceIntro.aspx", type: "notes" },
    { source: "Boyce & DiPrima", title: "Elementary Differential Equations (Ch. 6)", url: "https://www.wiley.com/en-us/Elementary+Differential+Equations+and+Boundary+Value+Problems%2C+12th+Edition-p-9781119820505", type: "textbook" },
  ],
  series: [
    { source: "MIT OpenCourseWare", title: "18.03 — Power Series Methods", url: "https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/", type: "course" },
    { source: "Paul's Online Math Notes", title: "Series Solutions to Differential Equations", url: "https://tutorial.math.lamar.edu/classes/de/SeriesIntro.aspx", type: "notes" },
    { source: "Boyce & DiPrima", title: "Elementary Differential Equations (Ch. 5)", url: "https://www.wiley.com/en-us/Elementary+Differential+Equations+and+Boundary+Value+Problems%2C+12th+Edition-p-9781119820505", type: "textbook" },
  ],
  pde: [
    { source: "MIT OpenCourseWare", title: "18.152 Introduction to PDEs", url: "https://ocw.mit.edu/courses/18-152-introduction-to-partial-differential-equations-fall-2011/", type: "course" },
    { source: "Paul's Online Math Notes", title: "Partial Differential Equations", url: "https://tutorial.math.lamar.edu/classes/de/PDEIntro.aspx", type: "notes" },
    { source: "Strauss", title: "Partial Differential Equations: An Introduction (2nd Ed.)", url: "https://www.wiley.com/en-us/Partial+Differential+Equations%3A+An+Introduction%2C+2nd+Edition-p-9780470054567", type: "textbook" },
  ],
  systems: [
    { source: "MIT OpenCourseWare", title: "18.03 — Linear Systems and Phase Portraits (Unit V)", url: "https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/pages/unit-v-linear-systems-of-differential-equations/", type: "course" },
    { source: "Paul's Online Math Notes", title: "Systems of Differential Equations", url: "https://tutorial.math.lamar.edu/classes/de/SystemsDE.aspx", type: "notes" },
    { source: "Hirsch, Smale & Devaney", title: "Differential Equations, Dynamical Systems & an Introduction to Chaos", url: "https://www.elsevier.com/books/differential-equations-dynamical-systems-and-an-introduction-to-chaos/hirsch/978-0-12-382010-5", type: "textbook" },
  ],
  numerical: [
    { source: "MIT OpenCourseWare", title: "18.330 Introduction to Numerical Analysis", url: "https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/", type: "course" },
    { source: "Paul's Online Math Notes", title: "Euler & Numerical Methods for ODEs", url: "https://tutorial.math.lamar.edu/classes/de/EulersMethod.aspx", type: "notes" },
    { source: "Burden & Faires", title: "Numerical Analysis (10th Ed., Ch. 5)", url: "https://www.cengage.com/c/numerical-analysis-10e-burden/", type: "textbook" },
  ],
  algebra: [
    { source: "Khan Academy", title: "Algebra I — Quadratic Equations & Functions", url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:quadratic-functions-equations", type: "course" },
    { source: "Paul's Online Math Notes", title: "Algebra Reference", url: "https://tutorial.math.lamar.edu/classes/alg/alg.aspx", type: "notes" },
    { source: "Stewart, Redlin & Watson", title: "Precalculus: Mathematics for Calculus (7th Ed.)", url: "https://www.cengage.com/c/precalculus-mathematics-for-calculus-7e-stewart/", type: "textbook" },
  ],
  general: [
    { source: "MIT OpenCourseWare", title: "Mathematics — Free Course Library", url: "https://ocw.mit.edu/search/?d=Mathematics", type: "course" },
    { source: "Paul's Online Math Notes", title: "Lamar University — Math Tutorials", url: "https://tutorial.math.lamar.edu/", type: "notes" },
    { source: "Stewart Calculus", title: "Calculus: Early Transcendentals (9th Edition)", url: "https://www.cengage.com/c/calculus-early-transcendentals-9e-stewart/", type: "textbook" },
  ],
};

function pickCitations(slug: string, topic?: string): Citation[] {
  const haystack = `${slug} ${topic || ""}`.toLowerCase();
  const checks: [string, RegExp][] = [
    ["laplace", /laplace|inverse-laplace|transfer/],
    ["series", /power-series|frobenius|taylor|fourier|bessel|legendre|series-solution/],
    ["pde", /heat-equation|wave-equation|partial-diff|pde|laplace-equation/],
    ["systems", /system|phase-portrait|phase-plane|eigenvalue|coupled/],
    ["numerical", /euler-method|runge-kutta|numerical|improved-euler/],
    ["ode", /\bode\b|differential-equation|bernoulli|exact|separable|second-order|first-order|riccati|cauchy-euler|reduction-of-order/],
    ["integral", /integral|anti-derivative|antiderivative|integration|u-substitution/],
    ["derivative", /derivative|differentiation|chain-rule|product-rule|quotient-rule|partial-derivative|implicit/],
    ["algebra", /quadratic|polynomial|discriminant|factoring/],
  ];
  for (const [key, re] of checks) {
    if (re.test(haystack)) return CITATION_BANK[key];
  }
  return CITATION_BANK.general;
}

const TYPE_LABEL: Record<Citation["type"], string> = {
  textbook: "Textbook",
  course: "University Course",
  notes: "Reference Notes",
  paper: "Research Paper",
};

const AcademicCitations = ({ slug, topic }: AcademicCitationsProps) => {
  const citations = pickCitations(slug, topic);

  return (
    <section
      className="card-elevated p-6 sm:p-7 border-l-4 border-l-primary/60"
      aria-labelledby="academic-citations-heading"
    >
      <div className="flex items-center gap-2 mb-2">
        <BookMarked className="h-5 w-5 text-primary" aria-hidden="true" />
        <h2
          id="academic-citations-heading"
          className="text-lg font-display font-semibold text-foreground"
        >
          Academic References &amp; Further Reading
        </h2>
      </div>
      <p className="text-xs text-muted-foreground mb-4">
        The methods and theory on this page align with the following peer-reviewed and university-level sources.
      </p>
      <ul className="space-y-3">
        {citations.map((c) => (
          <li key={c.url} className="flex items-start gap-3">
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary flex-shrink-0 mt-0.5">
              {TYPE_LABEL[c.type]}
            </span>
            <div className="min-w-0 flex-1">
              <a
                href={c.url}
                target="_blank"
                rel="noopener nofollow"
                className="text-sm font-medium text-foreground hover:text-primary inline-flex items-center gap-1 group"
              >
                <span className="underline-offset-2 group-hover:underline">{c.title}</span>
                <ExternalLink className="h-3 w-3 opacity-60 group-hover:opacity-100" aria-hidden="true" />
              </a>
              <p className="text-xs text-muted-foreground">{c.source}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default AcademicCitations;
