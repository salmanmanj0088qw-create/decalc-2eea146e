import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { getAllPages, getCanonicalPath } from "@/data/pageConfigs";
import { Search, ChevronRight, HelpCircle } from "lucide-react";
import { Input } from "@/components/ui/input";

interface AnswerEntry {
  question: string;
  answer: string;
  pageTitle: string;
  pageUrl: string;
  type: string;
}

const ORIGIN = "https://www.diffcalculator.com";

export default function AnswersHubPage() {
  const [query, setQuery] = useState("");

  const entries: AnswerEntry[] = useMemo(() => {
    const out: AnswerEntry[] = [];
    for (const page of getAllPages()) {
      const items = (page as any).faqItems as Array<{ question: string; answer: string }> | undefined;
      if (!items || !items.length) continue;
      const url = getCanonicalPath(page.type, page.slug);
      for (const it of items) {
        if (!it?.question || !it?.answer) continue;
        out.push({
          question: it.question,
          answer: it.answer,
          pageTitle: page.h1 || page.seoTitle || page.slug,
          pageUrl: url,
          type: page.type,
        });
      }
    }
    return out;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (e) =>
        e.question.toLowerCase().includes(q) ||
        e.answer.toLowerCase().includes(q) ||
        e.pageTitle.toLowerCase().includes(q),
    );
  }, [entries, query]);

  // Cap JSON-LD payload to avoid bloating HTML — top 100 entries
  const faqSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: entries.slice(0, 100).map((e) => ({
        "@type": "Question",
        name: e.question,
        acceptedAnswer: { "@type": "Answer", text: e.answer },
      })),
    }),
    [entries],
  );

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${ORIGIN}/` },
      { "@type": "ListItem", position: 2, name: "Answers", item: `${ORIGIN}/answers` },
    ],
  };

  const groupedByType = useMemo(() => {
    const groups: Record<string, AnswerEntry[]> = {};
    for (const e of filtered) {
      (groups[e.type] ||= []).push(e);
    }
    return groups;
  }, [filtered]);

  const typeLabel: Record<string, string> = {
    calculator: "Calculator FAQs",
    solver: "Solver FAQs",
    example: "Worked Example FAQs",
    solve: "Step-by-Step Solution FAQs",
    tutorial: "Tutorial FAQs",
    method: "Method FAQs",
    application: "Applications FAQs",
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Math Answers Library — {entries.length}+ Verified Q&amp;A | DiffCalc</title>
        <meta
          name="description"
          content={`Searchable library of ${entries.length}+ verified math answers covering derivatives, integrals, ODEs, PDEs, Laplace transforms and more. Every answer links to the full step-by-step solution.`}
        />
        <link rel="canonical" href={`${ORIGIN}/answers`} />
        <meta property="og:title" content="Math Answers Library — Verified Q&A" />
        <meta property="og:description" content={`${entries.length}+ verified math answers, instantly searchable.`} />
        <meta property="og:url" content={`${ORIGIN}/answers`} />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <SiteHeader />

      <main className="container mx-auto px-4 py-12 max-w-5xl">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="inline w-3 h-3 mx-1" />
          <span>Answers</span>
        </nav>

        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono mb-4">
            <HelpCircle className="w-3 h-3" />
            {entries.length}+ verified answers
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Math Answers Library</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            A searchable index of every question answered across DiffCalc — derivatives, integrals, ODEs, PDEs,
            Laplace transforms, linear algebra and more. Each answer links to the full step-by-step solution.
          </p>
        </header>

        <div className="relative mb-10">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search answers — e.g. 'chain rule', 'separable ODE', 'Laplace of e^t'"
            className="pl-10 h-12 text-base"
            aria-label="Search math answers"
          />
          <p className="mt-2 text-xs text-muted-foreground">
            {filtered.length.toLocaleString()} matching answer{filtered.length === 1 ? "" : "s"}
          </p>
        </div>

        {Object.keys(groupedByType).length === 0 && (
          <p className="text-muted-foreground">No answers match your search. Try a broader keyword.</p>
        )}

        {Object.entries(groupedByType).map(([type, items]) => (
          <section key={type} className="mb-12">
            <h2 className="text-2xl font-bold mb-4 border-b pb-2">
              {typeLabel[type] || type} <span className="text-sm text-muted-foreground font-normal">({items.length})</span>
            </h2>
            <div className="space-y-4">
              {items.slice(0, 200).map((e, i) => (
                <article key={`${type}-${i}`} className="border border-border rounded-lg p-5 hover:border-primary/40 transition-colors">
                  <h3 className="font-semibold text-base md:text-lg mb-2">{e.question}</h3>
                  <p className="text-muted-foreground text-sm md:text-base mb-3 leading-relaxed">{e.answer}</p>
                  <Link
                    to={e.pageUrl}
                    className="inline-flex items-center gap-1 text-xs font-mono text-primary hover:underline"
                  >
                    From: {e.pageTitle}
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                </article>
              ))}
              {items.length > 200 && (
                <p className="text-xs text-muted-foreground italic">
                  Showing first 200 of {items.length}. Refine your search to see more.
                </p>
              )}
            </div>
          </section>
        ))}
      </main>

      <SiteFooter />
    </div>
  );
}
