/**
 * GlossaryPage.tsx
 *
 * /glossary — Comprehensive A–Z math glossary covering 200+ terms.
 *
 * SEO: includes JSON-LD DefinedTermSet schema (every term as DefinedTerm),
 * BreadcrumbList, and a dense internal-link grid pointing back to relevant
 * calculator/tutorial/solver pages — turning the glossary into both a
 * traffic magnet (long-tail "what is X" queries) and an authority hub
 * that distributes link equity to the rest of the corpus.
 */

import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { glossaryTerms, groupByLetter } from "@/data/glossaryTerms";

const CANONICAL = "https://www.diffcalculator.com/glossary";

const GlossaryPage = () => {
  const grouped = useMemo(() => groupByLetter(), []);
  const letters = useMemo(
    () => Object.keys(grouped).filter((l) => grouped[l].length > 0),
    [grouped]
  );

  // JSON-LD: DefinedTermSet — every term becomes a DefinedTerm with its
  // own anchor URL inside the glossary.
  const definedTermSetSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      name: "DiffCalc Math Glossary",
      description:
        "Comprehensive A–Z glossary of 200+ math terms covering calculus, differential equations, linear algebra, series, transforms, and numerical methods.",
      url: CANONICAL,
      inDefinedTermSet: CANONICAL,
      hasDefinedTerm: glossaryTerms.map((t) => ({
        "@type": "DefinedTerm",
        name: t.term,
        description: t.definition,
        inDefinedTermSet: CANONICAL,
        url: `${CANONICAL}#${slugifyTerm(t.term)}`,
      })),
    }),
    []
  );

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.diffcalculator.com/" },
      { "@type": "ListItem", position: 2, name: "Glossary", item: CANONICAL },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Math Glossary A–Z — 200+ Definitions for Calculus, ODEs & More</title>
        <meta
          name="description"
          content="Free A–Z math glossary with 200+ clear definitions covering algebra, calculus, differential equations, linear algebra, series, transforms, and numerical methods."
        />
        <link rel="canonical" href={CANONICAL} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta property="og:title" content="Math Glossary A–Z — 200+ Definitions" />
        <meta
          property="og:description"
          content="Comprehensive math glossary covering algebra, calculus, ODEs, PDEs, linear algebra, series, and more — free, with links to step-by-step calculators."
        />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={CANONICAL} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(definedTermSetSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <SiteHeader />

        <main className="flex-1">
          {/* Hero */}
          <header className="border-b border-border bg-surface-elevated">
            <div className="section-container py-12 md:py-16">
              <nav className="text-xs text-muted-foreground mb-3" aria-label="Breadcrumb">
                <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
                <span className="mx-2">/</span>
                <span className="text-foreground">Glossary</span>
              </nav>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
                <BookOpen className="h-3.5 w-3.5" /> Reference Library
              </div>
              <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-3">
                Math Glossary A–Z
              </h1>
              <p className="text-base md:text-lg text-muted-foreground max-w-3xl">
                {glossaryTerms.length}+ clear, exam-ready definitions covering algebra, calculus,
                differential equations, linear algebra, series, transforms, and numerical methods.
                Each entry links to a calculator or tutorial where applicable so you can move from
                definition to working solution in one click.
              </p>
            </div>
          </header>

          {/* A–Z jump nav */}
          <nav
            className="sticky top-16 z-30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border"
            aria-label="Glossary letter navigation"
          >
            <div className="section-container py-3 flex flex-wrap gap-1.5">
              {letters.map((letter) => (
                <a
                  key={letter}
                  href={`#letter-${letter}`}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-md text-sm font-semibold text-foreground bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {letter}
                </a>
              ))}
            </div>
          </nav>

          {/* Definitions */}
          <section className="section-container py-10 md:py-14">
            <div className="grid lg:grid-cols-[1fr_280px] gap-10">
              <div className="space-y-12">
                {letters.map((letter) => (
                  <section key={letter} id={`letter-${letter}`} aria-labelledby={`heading-${letter}`}>
                    <h2
                      id={`heading-${letter}`}
                      className="text-3xl font-display font-bold text-primary mb-5 border-b border-border pb-2 scroll-mt-32"
                    >
                      {letter}
                    </h2>
                    <dl className="space-y-5">
                      {grouped[letter].map((t) => {
                        const id = slugifyTerm(t.term);
                        return (
                          <div key={id} id={id} className="scroll-mt-32">
                            <dt className="text-lg font-display font-semibold text-foreground flex flex-wrap items-center gap-2 mb-1">
                              {t.term}
                              <span className="text-[10px] uppercase tracking-wider text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                                {t.category}
                              </span>
                            </dt>
                            <dd className="text-sm text-muted-foreground leading-relaxed">
                              {t.definition}
                              {t.href && (
                                <>
                                  {" "}
                                  <Link
                                    to={t.href}
                                    className="inline-flex items-center gap-0.5 text-primary hover:underline font-medium"
                                  >
                                    Open tool <ArrowRight className="h-3 w-3" />
                                  </Link>
                                </>
                              )}
                            </dd>
                          </div>
                        );
                      })}
                    </dl>
                  </section>
                ))}
              </div>

              {/* Sidebar */}
              <aside className="hidden lg:block">
                <div className="sticky top-32 space-y-6">
                  <div className="rounded-xl border border-border bg-surface-elevated p-5">
                    <h3 className="font-display font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Search className="h-4 w-4 text-primary" /> Looking for a tool?
                    </h3>
                    <p className="text-xs text-muted-foreground mb-3">
                      Jump straight to the calculator, solver, or tutorial that matches your topic.
                    </p>
                    <ul className="space-y-1.5 text-sm">
                      <li><Link to="/calculators" className="text-primary hover:underline">All Calculators</Link></li>
                      <li><Link to="/solvers" className="text-primary hover:underline">All Solvers</Link></li>
                      <li><Link to="/tutorials" className="text-primary hover:underline">All Tutorials</Link></li>
                      <li><Link to="/examples" className="text-primary hover:underline">Worked Examples</Link></li>
                      <li><Link to="/solve" className="text-primary hover:underline">Quick Solve</Link></li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      Need a step-by-step solution?
                    </h3>
                    <p className="text-xs text-muted-foreground mb-3">
                      Use the main differential equation calculator — paste any equation and get a
                      verified, fully worked solution in seconds.
                    </p>
                    <Link
                      to="/"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                    >
                      Open Calculator <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
};

function slugifyTerm(t: string): string {
  return (
    "term-" +
    t
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
  );
}

export default GlossaryPage;
