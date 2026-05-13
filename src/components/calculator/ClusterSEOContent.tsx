import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useMemo } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { AlertTriangle, Lightbulb, Globe, BookOpen, HelpCircle, LinkIcon, GraduationCap, CheckCircle2 } from "lucide-react";

export interface ClusterFAQ {
  question: string;
  answer: string;
}

export interface ClusterRelated {
  label: string;
  href: string;
  description?: string;
}

export interface ClusterWorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface ClusterSEOContentProps {
  /** Page H1 (used in JSON-LD and structured data only — not rendered, parent already has H1). */
  h1: string;
  /** Canonical path, e.g. "/calculators/statistics-calculator" */
  canonicalPath: string;
  /** SEO meta title */
  seoTitle: string;
  /** SEO meta description */
  seoDescription: string;
  /** Short keyword string for breadcrumb item 2 (e.g. "Statistics Calculator") */
  breadcrumbLabel: string;
  /** 2-3 paragraphs of theory and method explanation. */
  theoryParagraphs: string[];
  /** Worked examples (1-3) */
  workedExamples: ClusterWorkedExample[];
  /** Common mistakes list */
  commonMistakes: string[];
  /** Pro tips list */
  proTips: string[];
  /** 1-2 paragraphs about real-world applications */
  applicationsParagraphs: string[];
  /** FAQ items (5-8 recommended) */
  faqs: ClusterFAQ[];
  /** Internal links to related calculators and pages */
  relatedLinks: ClusterRelated[];
  /** Optional list of formula/identity rows for the "Key formulas" reference block */
  keyFormulas?: { name: string; formula: string; note?: string }[];
}

const SITE = "https://www.diffcalculator.com";

const ClusterSEOContent = ({
  h1,
  canonicalPath,
  seoTitle,
  seoDescription,
  breadcrumbLabel,
  theoryParagraphs,
  workedExamples,
  commonMistakes,
  proTips,
  applicationsParagraphs,
  faqs,
  relatedLinks,
  keyFormulas,
}: ClusterSEOContentProps) => {
  const fullCanonical = `${SITE}${canonicalPath}`;
  const lastUpdated = useMemo(() => new Date().toISOString().split("T")[0], []);

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: h1,
    description: seoDescription,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    url: fullCanonical,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: {
      "@type": "Person",
      name: "Salman Ali",
      jobTitle: "M.Sc. Applied Mathematics",
      url: `${SITE}/author`,
    },
    publisher: {
      "@type": "Organization",
      name: "DiffCalc",
      logo: { "@type": "ImageObject", url: `${SITE}/logo.png` },
    },
    dateModified: lastUpdated,
    inLanguage: "en-US",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Calculators", item: `${SITE}/calculators` },
      { "@type": "ListItem", position: 3, name: breadcrumbLabel, item: fullCanonical },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta name="author" content="Salman Ali" />
        <link rel="canonical" href={fullCanonical} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={fullCanonical} />
        <meta property="og:site_name" content="DiffCalc" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDescription} />
        <meta property="article:modified_time" content={lastUpdated} />
        <meta property="article:author" content="Salman Ali" />
        <meta property="article:section" content="Mathematics" />
        <script type="application/ld+json">{JSON.stringify(webAppSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="space-y-10 mt-10">
        {/* Theory */}
        <section className="card-elevated p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-display font-semibold">How it works — theory and method</h2>
          </div>
          <div className="prose prose-sm dark:prose-invert max-w-none space-y-4">
            {theoryParagraphs.map((p, i) => (
              <p key={i} className="text-base text-muted-foreground leading-relaxed">{p}</p>
            ))}
          </div>
        </section>

        {/* Key formulas */}
        {keyFormulas && keyFormulas.length > 0 && (
          <section className="card-elevated p-6 sm:p-8">
            <h2 className="text-2xl font-display font-semibold mb-4">Key formulas reference</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {keyFormulas.map((kf, i) => (
                <Card key={i} className="p-4 bg-muted/30">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{kf.name}</div>
                  <div className="font-mono text-sm text-foreground mt-1 break-words">{kf.formula}</div>
                  {kf.note && <div className="text-xs text-muted-foreground mt-2">{kf.note}</div>}
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Worked examples */}
        <section className="card-elevated p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-display font-semibold">Worked examples</h2>
          </div>
          <div className="space-y-6">
            {workedExamples.map((ex, i) => (
              <article key={i} className="border-l-4 border-l-primary pl-4">
                <h3 className="font-display font-semibold text-lg mb-1">{ex.title}</h3>
                <p className="text-sm text-muted-foreground mb-3"><strong>Problem:</strong> {ex.problem}</p>
                <ol className="space-y-1.5 list-decimal pl-5 text-sm text-muted-foreground">
                  {ex.steps.map((s, j) => <li key={j}>{s}</li>)}
                </ol>
                <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-success/10 border border-success/20">
                  <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                  <span className="text-sm font-mono text-foreground">{ex.answer}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Common mistakes */}
        <section className="card-elevated p-6 sm:p-8 border-l-4 border-l-destructive">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <h2 className="text-2xl font-display font-semibold">Common mistakes to avoid</h2>
          </div>
          <ul className="space-y-2 list-disc pl-5">
            {commonMistakes.map((m, i) => (
              <li key={i} className="text-sm text-muted-foreground leading-relaxed">{m}</li>
            ))}
          </ul>
        </section>

        {/* Pro tips */}
        <section className="card-elevated p-6 sm:p-8 border-l-4 border-l-primary">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-display font-semibold">Practical tips from experience</h2>
          </div>
          <ul className="space-y-2 list-disc pl-5">
            {proTips.map((t, i) => (
              <li key={i} className="text-sm text-muted-foreground leading-relaxed">{t}</li>
            ))}
          </ul>
        </section>

        {/* Real-world applications */}
        <section className="card-elevated p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-display font-semibold">Real-world applications</h2>
          </div>
          <div className="prose prose-sm dark:prose-invert max-w-none space-y-3">
            {applicationsParagraphs.map((p, i) => (
              <p key={i} className="text-base text-muted-foreground leading-relaxed">{p}</p>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="card-elevated p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-display font-semibold">Frequently asked questions</h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left text-base font-medium">{f.question}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed">{f.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Related links */}
        <section className="card-elevated p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <LinkIcon className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-display font-semibold">Related calculators and tools</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {relatedLinks.map((l, i) => (
              <Link
                key={i}
                to={l.href}
                className="block p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-colors"
              >
                <div className="font-medium text-foreground">{l.label}</div>
                {l.description && (
                  <div className="text-xs text-muted-foreground mt-1">{l.description}</div>
                )}
              </Link>
            ))}
          </div>
        </section>

        {/* Last updated */}
        <p className="text-xs text-muted-foreground text-center pt-4 border-t border-border/40">
          Last updated: {lastUpdated} · Reviewed by Salman Ali, M.Sc. Applied Mathematics
        </p>
      </div>
    </>
  );
};

export default ClusterSEOContent;
