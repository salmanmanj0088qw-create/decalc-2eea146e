import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, HelpCircle, LinkIcon } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SolutionStep {
  number: number;
  title: string;
  content: string;
  result?: string;
}

export interface RelatedLink {
  label: string;
  href: string;
}

export interface PageTemplateProps {
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
  h1: string;
  subtitle: string;
  badgeLabel?: string;
  badgeIcon?: ReactNode;
  children?: ReactNode;
  explanationTitle: string;
  explanationContent: string | ReactNode;
  exampleEquation?: string;
  exampleDescription?: string;
  steps: SolutionStep[];
  finalAnswer: string;
  faqItems: FAQItem[];
  relatedLinks: RelatedLink[];
  jsonLd?: Record<string, unknown>;
}

const PageTemplate = ({
  seoTitle,
  seoDescription,
  canonicalPath,
  h1,
  subtitle,
  badgeLabel,
  badgeIcon,
  children,
  explanationTitle,
  explanationContent,
  exampleEquation,
  exampleDescription,
  steps,
  finalAnswer,
  faqItems,
  relatedLinks,
  jsonLd,
}: PageTemplateProps) => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <link rel="canonical" href={`https://example.com${canonicalPath}`} />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        {jsonLd && (
          <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        )}
      </Helmet>

      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="py-12 sm:py-16">
          <div className="section-container">
            {badgeLabel && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                {badgeIcon}
                {badgeLabel}
              </div>
            )}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-3">
              {h1}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">{subtitle}</p>

            {/* Breadcrumb */}
            <nav className="mt-6 text-sm text-muted-foreground" aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5 flex-wrap">
                <li>
                  <Link to="/differential-equation-calculator" className="hover:text-primary transition-colors">
                    DE Calculator
                  </Link>
                </li>
                <li>/</li>
                <li className="text-foreground font-medium truncate max-w-[250px]">{h1}</li>
              </ol>
            </nav>
          </div>
        </section>

        {/* Custom content slot (e.g., calculator input) */}
        {children && (
          <section className="pb-12">
            <div className="section-container">{children}</div>
          </section>
        )}

        {/* Example equation + Step-by-step */}
        <section className="py-12 bg-surface-sunken">
          <div className="section-container">
            {exampleEquation && (
              <div className="mb-8">
                <h2 className="text-2xl font-display font-bold text-foreground mb-2">
                  Worked Example
                </h2>
                {exampleDescription && (
                  <p className="text-muted-foreground mb-4">{exampleDescription}</p>
                )}
                <div className="code-block text-base font-semibold">{exampleEquation}</div>
              </div>
            )}

            <div className="card-elevated p-6 sm:p-8">
              <h3 className="text-xl font-display font-semibold text-foreground mb-6">
                Step-by-Step Solution
              </h3>
              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div key={step.number} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-primary-foreground text-sm font-bold flex-shrink-0">
                        {step.number}
                      </div>
                      {index < steps.length - 1 && (
                        <div className="w-px h-full bg-border mt-2" />
                      )}
                    </div>
                    <div className="pb-6 flex-1">
                      <h4 className="font-display font-semibold text-foreground mb-1">
                        {step.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">{step.content}</p>
                      {step.result && (
                        <div className="code-block text-sm">{step.result}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-lg bg-success/10 border border-success/20">
                <span className="text-sm font-medium text-success block mb-1">Final Answer</span>
                <span className="font-mono text-lg font-semibold text-foreground">{finalAnswer}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Explanation */}
        <section className="py-12">
          <div className="section-container">
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">
              {explanationTitle}
            </h2>
            <div className="card-elevated p-6 sm:p-8 prose prose-sm max-w-none text-muted-foreground">
              {typeof explanationContent === "string" ? (
                <p>{explanationContent}</p>
              ) : (
                explanationContent
              )}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 bg-surface-sunken" id="faq">
          <div className="section-container">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary uppercase tracking-wide">FAQ</span>
            </div>
            <h2 className="text-2xl font-display font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h2>
            <div className="card-elevated">
              <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="border-border px-6">
                    <AccordionTrigger className="text-left font-display font-medium text-foreground hover:text-primary py-5">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Related links */}
        <section className="py-12">
          <div className="section-container">
            <div className="flex items-center gap-2 mb-6">
              <LinkIcon className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-display font-bold text-foreground">Related Tools & Pages</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="card-elevated-hover p-4 flex items-center justify-between group"
                >
                  <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {link.label}
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
              ))}
              <Link
                to="/differential-equation-calculator"
                className="card-elevated-hover p-4 flex items-center justify-between group border-primary/20"
              >
                <span className="text-sm font-medium text-primary">
                  ← Back to Main Calculator
                </span>
                <ArrowRight className="h-4 w-4 text-primary" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
};

export default PageTemplate;
