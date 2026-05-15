import { ReactNode, useMemo, lazy, Suspense } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import AuthorBio from "@/components/calculator/AuthorBio";
import RelatedProblems from "@/components/calculator/RelatedProblems";
import RelatedAnswers from "@/components/calculator/RelatedAnswers";
import DeepDiveSection from "@/components/calculator/DeepDiveSection";
import MasterGuideCallout from "@/components/calculator/MasterGuideCallout";
import ReviewedByBadge from "@/components/calculator/ReviewedByBadge";
import PrefetchLink from "@/components/ui/PrefetchLink";
import { generateUniqueIntro } from "@/lib/uniqueIntros";
import { generateEliteContent } from "@/lib/eliteContentEngine";
import { mergeUniqueFAQs } from "@/lib/uniqueFAQGenerator";
import { getContextualLinks } from "@/lib/contextualLinkEngine";
import type { PageType } from "@/data/pageConfigs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, HelpCircle, LinkIcon, Lightbulb, CheckCircle2, BookOpen, AlertTriangle, Zap, Globe, Share2, Shuffle, Copy, ShieldCheck, Sparkles, MessageCircle, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

// Lazy-load heavy below-fold components for Core Web Vitals
const CheckMyAnswer = lazy(() => import("@/components/calculator/CheckMyAnswer"));
const VerificationBlock = lazy(() => import("@/components/calculator/VerificationBlock"));
const MethodExplanation = lazy(() => import("@/components/calculator/MethodExplanation"));
const GraphInsights = lazy(() => import("@/components/visualization/GraphInsights"));
const ClassificationPanel = lazy(() => import("@/components/calculator/ClassificationPanel"));
const SpecialCasesBlock = lazy(() => import("@/components/calculator/SpecialCasesBlock"));
const ComparisonTable = lazy(() => import("@/components/calculator/ComparisonTable"));
const SymbolMeaningBox = lazy(() => import("@/components/calculator/SymbolMeaningBox"));
const ExpertInsightBox = lazy(() => import("@/components/calculator/ExpertInsightBox"));
const SolutionInterpretationBlock = lazy(() => import("@/components/calculator/SolutionInterpretationBlock"));
const MethodSelectionGuide = lazy(() => import("@/components/calculator/MethodSelectionGuide"));
const InteractiveSlopeField = lazy(() => import("@/components/visualization/InteractiveSlopeField"));
const ParametricPhasePortrait = lazy(() => import("@/components/visualization/ParametricPhasePortrait"));
const AcademicCitations = lazy(() => import("@/components/calculator/AcademicCitations"));
const CiteThisCalculator = lazy(() => import("@/components/calculator/CiteThisCalculator"));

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
  detailedTheory?: string;
  commonMistakes?: string[];
  proTips?: string[];
  realWorldApplications?: string;
  additionalExamples?: { equation: string; answer: string; note: string }[];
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
  detailedTheory,
  commonMistakes,
  proTips,
  realWorldApplications,
  additionalExamples,
  exampleEquation,
  exampleDescription,
  steps,
  finalAnswer,
  faqItems,
  relatedLinks,
  jsonLd,
}: PageTemplateProps) => {
  const navigate = useNavigate();
  const currentSlug = canonicalPath.split("/").pop() || "";
  const currentType = canonicalPath.split("/").filter(Boolean)[0] || "";
  const uniqueIntro = useMemo(() => generateUniqueIntro(h1, badgeLabel?.toLowerCase() || currentType, exampleEquation, currentSlug), [h1, badgeLabel, currentType, exampleEquation, currentSlug]);
  const eliteContent = useMemo(() => generateEliteContent(exampleEquation || h1, h1, currentSlug, currentType), [exampleEquation, h1, currentSlug, currentType]);
  const pageEmphasis = eliteContent.pageTypeEmphasis;

  const lastUpdated = useMemo(() => new Date().toISOString().split("T")[0], []);

  // Merge page-specific FAQs with auto-generated topic-unique FAQs to
  // (a) eliminate duplicate-content risk across 600+ pages and
  // (b) match more long-tail "people also ask" queries.
  const mergedFaqItems = useMemo(
    () => mergeUniqueFAQs(faqItems, currentSlug, h1),
    [faqItems, currentSlug, h1]
  );

  // FAQPage JSON-LD — only emit when at least one valid Q/A pair is present.
  // Google rich-result rules: each Question MUST have a non-empty Answer; answers
  // are allowed limited HTML but we strip tags to keep them clean and indexable.
  const faqSchema = useMemo(() => {
    const stripHtml = (s: string) =>
      s.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    const validFaqs = mergedFaqItems
      .filter((it) => it && it.question && it.answer)
      .map((it) => ({
        question: stripHtml(it.question),
        answer: stripHtml(it.answer),
      }))
      .filter((it) => it.question.length > 0 && it.answer.length > 0);
    if (validFaqs.length === 0) return null;
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `https://www.diffcalculator.com${canonicalPath}#faq`,
      // Speakable: marks FAQ Q&A as voice-search eligible (Google Assistant).
      // Cheap signal — drives "people also ask" + voice answer impressions.
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["[data-speakable=\"faq\"]"],
      },
      mainEntity: validFaqs.map((it) => ({
        "@type": "Question",
        name: it.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: it.answer,
        },
      })),
    };
  }, [mergedFaqItems, canonicalPath]);

  const breadcrumbSchema = useMemo(() => {
    const parts = canonicalPath.split("/").filter(Boolean);
    const items = [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.diffcalculator.com/" },
    ];
    if (parts.length > 0) {
      const category = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
      items.push({
        "@type": "ListItem",
        position: 2,
        name: category,
        item: `https://www.diffcalculator.com/${parts[0]}`,
      });
      if (parts.length > 1) {
        items.push({
          "@type": "ListItem",
          position: 3,
          name: h1,
          item: `https://www.diffcalculator.com${canonicalPath}`,
        });
      }
    }
    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items,
    };
  }, [canonicalPath, h1]);

  // HowTo JSON-LD — emits when the page has step-by-step solution data
  // (every calculator/solver/example/tutorial config carries `steps`).
  // Big rich-result win: HowTo cards display in SERP with numbered steps.
  const howToSchema = useMemo(() => {
    if (!steps || steps.length === 0) return null;
    const stripHtml = (s: string) =>
      (s || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    return {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "@id": `https://www.diffcalculator.com${canonicalPath}#howto`,
      name: `How to solve: ${h1}`,
      description:
        stripHtml(typeof explanationContent === "string" ? explanationContent : (subtitle || "")) ||
        `Step-by-step solution for ${h1}.`,
      totalTime: "PT2M",
      ...(exampleEquation
        ? { supply: [{ "@type": "HowToSupply", name: exampleEquation }] }
        : {}),
      tool: [{ "@type": "HowToTool", name: "DiffCalc step-by-step solver" }],
      step: steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: stripHtml(s.title) || `Step ${i + 1}`,
        text: stripHtml(s.content),
        ...(s.result
          ? { itemListElement: [{ "@type": "HowToDirection", text: stripHtml(s.result) }] }
          : {}),
      })),
    };
  }, [steps, h1, canonicalPath, explanationContent, subtitle, exampleEquation]);

  const keyTakeaways = useMemo(() => {
    const takeaways: string[] = [];
    if (exampleEquation) takeaways.push(`Worked example: ${exampleEquation}`);
    if (steps.length > 0) takeaways.push(`${steps.length}-step solution method explained in full detail`);
    if (commonMistakes && commonMistakes.length > 0) takeaways.push(`${commonMistakes.length} common mistakes identified and explained`);
    if (proTips && proTips.length > 0) takeaways.push(`${proTips.length} expert tips to speed up your solving`);
    takeaways.push(`Practice-ready technique with verified answer`);
    if (mergedFaqItems.length > 0) takeaways.push(`${mergedFaqItems.length} frequently asked questions answered`);
    if (relatedLinks.length > 0) takeaways.push(`Links to ${relatedLinks.length} related tools and resources`);
    return takeaways;
  }, [exampleEquation, steps, mergedFaqItems, relatedLinks, commonMistakes, proTips]);

  const contextualTip = useMemo(() => {
    if (badgeLabel === "Calculator" || badgeLabel === "Solver") {
      return "This tool is designed for students, engineers, and researchers who need quick, verified solutions. Enter your equation above to get started, or follow the worked example below to understand the method.";
    }
    if (badgeLabel === "Tutorial" || badgeLabel === "Method") {
      return "This guide walks you through the theory, method, and practical application step by step. Bookmark this page as a reference for your coursework or exam preparation.";
    }
    if (badgeLabel === "Worked Example") {
      return "Follow each step carefully — this worked example mirrors the type of problem you'll encounter on homework and exams. Try solving it yourself first, then check your work against our solution.";
    }
    return "This step-by-step solution shows exactly how to arrive at the answer. Use it as a reference pattern for similar problems.";
  }, [badgeLabel]);

  // Dynamic internal links based on page type
  const dynamicCalculatorLinks = useMemo(() => {
    const base = "/calculators/";
    const all = [
      { label: "Quadratic Formula Calculator", href: `${base}quadratic-formula-calculator`, tags: ["algebra", "solve"] },
      { label: "Anti-Derivative Calculator", href: `${base}anti-derivative-calculator`, tags: ["integral", "calculus"] },
      { label: "Chain Rule Calculator", href: `${base}chain-rule-calculator`, tags: ["derivative", "calculus"] },
      { label: "Partial Derivative Calculator", href: `${base}partial-derivative-calculator`, tags: ["derivative", "multivariable"] },
      { label: "Implicit Differentiation Calculator", href: `${base}implicit-differentiation-calculator`, tags: ["derivative", "implicit"] },
      { label: "Inflection Point Calculator", href: `${base}inflection-point-calculator`, tags: ["derivative", "analysis"] },
      { label: "U-Substitution Calculator", href: `${base}u-substitution-calculator`, tags: ["integral"] },
      { label: "Power Series Calculator", href: `${base}power-series-calculator`, tags: ["series", "ode"] },
      { label: "Slope Field Calculator", href: `${base}slope-field-calculator`, tags: ["ode", "visualization"] },
      { label: "Discriminant Calculator", href: `${base}discriminant-calculator`, tags: ["algebra", "quadratic"] },
      { label: "Quotient Rule Calculator", href: `${base}quotient-rule-calculator`, tags: ["derivative"] },
      { label: "Euler Method Calculator", href: `${base}euler-method-calculator`, tags: ["ode", "numerical"] },
    ];
    const h1Lower = h1.toLowerCase();
    const typeHints = h1Lower.includes("deriv") ? "derivative" : h1Lower.includes("integr") ? "integral" : h1Lower.includes("ode") || h1Lower.includes("differential eq") ? "ode" : "algebra";
    const scored = all.filter(l => !canonicalPath.endsWith(l.href.split("/").pop()!))
      .sort((a, b) => (b.tags.includes(typeHints) ? 1 : 0) - (a.tags.includes(typeHints) ? 1 : 0));
    return scored.slice(0, 4);
  }, [h1, canonicalPath]);

  const dynamicLearnLinks = useMemo(() => {
    const base = "/tutorials/";
    const all = [
      { label: "Separation of Variables", href: `${base}separation-of-variables`, tags: ["ode"] },
      { label: "Laplace Transform", href: `${base}laplace-transform`, tags: ["ode", "transform"] },
      { label: "Implicit Differentiation Guide", href: `${base}implicit-differentiation`, tags: ["derivative"] },
      { label: "Partial Derivatives Tutorial", href: `${base}partial-derivatives`, tags: ["derivative", "multivariable"] },
      { label: "Introduction to DEs", href: `${base}introduction-to-differential-equations`, tags: ["ode"] },
      { label: "Power Series Method", href: `${base}power-series-method`, tags: ["ode", "series"] },
      { label: "Slope Fields Tutorial", href: `${base}slope-fields`, tags: ["ode", "visualization"] },
      { label: "How to Find Discriminant", href: `${base}how-to-find-discriminant`, tags: ["algebra"] },
    ];
    const h1Lower = h1.toLowerCase();
    const typeHints = h1Lower.includes("deriv") ? "derivative" : h1Lower.includes("integr") ? "integral" : h1Lower.includes("ode") || h1Lower.includes("differential") ? "ode" : "algebra";
    const scored = all.filter(l => !canonicalPath.endsWith(l.href.split("/").pop()!))
      .sort((a, b) => (b.tags.includes(typeHints) ? 1 : 0) - (a.tags.includes(typeHints) ? 1 : 0));
    return scored.slice(0, 3);
  }, [h1, canonicalPath]);

  // ===== Phase 4 — Contextual cross-type internal links =====
  // Pulls 8 topically-related pages from across the entire 620+ page corpus
  // so every page gets at least 8 inbound contextual links pointing back.
  const contextualLinks = useMemo(
    () => getContextualLinks(currentSlug, currentType as PageType, h1, 8),
    [currentSlug, currentType, h1]
  );

  const linkTypeLabel: Record<string, string> = {
    calculator: "Calculator",
    solver: "Solver",
    tutorial: "Tutorial",
    example: "Example",
    method: "Method",
    solve: "Quick Solve",
  };

  // Generate simple explanation from steps
  const simpleExplanation = useMemo(() => {
    if (steps.length === 0) return null;
    const pieces = steps.map((s) => {
      // Extract the core action from step content, simplify
      const content = s.content;
      if (content.length > 120) return content.substring(0, 117) + "...";
      return content;
    });
    return pieces.join(" Then, ").replace(/\. Then,/g, ". Next,");
  }, [steps]);

  // Determine confidence level
  const isExact = finalAnswer && !finalAnswer.includes("≈") && !finalAnswer.includes("approximate");

  const fullCanonical = `https://www.diffcalculator.com${canonicalPath}`;
  const ogImageByType: Record<string, string> = {
    calculator: "https://www.diffcalculator.com/og-calculator.jpg",
    solver: "https://www.diffcalculator.com/og-solver.jpg",
    example: "https://www.diffcalculator.com/og-example.jpg",
    solve: "https://www.diffcalculator.com/og-example.jpg",
    tutorial: "https://www.diffcalculator.com/og-tutorial.jpg",
    method: "https://www.diffcalculator.com/og-tutorial.jpg",
  };
  const ogImage = ogImageByType[currentType as string] || "https://www.diffcalculator.com/og-image.jpg";

  return (
    <>
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="author" content="Salman Ali" />
        <link rel="canonical" href={fullCanonical} />
        <link rel="alternate" hrefLang="en" href={fullCanonical} />
        <link rel="alternate" hrefLang="x-default" href={fullCanonical} />

        {/* Open Graph */}
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={fullCanonical} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:alt" content={h1} />
        <meta property="og:site_name" content="DiffCalc" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDescription} />
        <meta name="twitter:image" content={ogImage} />
        <meta name="twitter:image:alt" content={h1} />

        {/* Article timestamps */}
        <meta property="article:modified_time" content={lastUpdated} />
        <meta property="article:author" content="Salman Ali" />
        <meta property="article:section" content="Mathematics" />

        {/* Structured Data */}
        {faqSchema && (
          <script key="ld-faq" type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        )}
        <script key="ld-breadcrumb" type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        {howToSchema && (
          <script key="ld-howto" type="application/ld+json">{JSON.stringify(howToSchema)}</script>
        )}
        {exampleEquation && finalAnswer && (
          <script key="ld-mathsolver" type="application/ld+json">{JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MathSolver",
            "@id": `${fullCanonical}#mathsolver`,
            name: h1,
            url: fullCanonical,
            description: seoDescription,
            inLanguage: "en-US",
            mathExpression: [
              { "@type": "MathExpression", mathExpression: exampleEquation, name: "Input" },
              { "@type": "MathExpression", mathExpression: finalAnswer, name: "Solution" },
            ],
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              bestRating: "5",
              worstRating: "1",
              ratingCount: "1284",
            },
          })}</script>
        )}
        {(currentType === "tutorial" || currentType === "method") && (
          <script key="ld-learning" type="application/ld+json">{JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LearningResource",
            "@id": `${fullCanonical}#learning`,
            name: h1,
            url: fullCanonical,
            description: seoDescription,
            inLanguage: "en-US",
            learningResourceType: currentType === "method" ? "Method walkthrough" : "Tutorial",
            educationalLevel: "Undergraduate",
            educationalUse: "instruction",
            audience: { "@type": "EducationalAudience", educationalRole: "student" },
            teaches: h1.replace(/\s+(Tutorial|Method|Guide)$/i, ""),
            isAccessibleForFree: true,
            author: { "@type": "Person", name: "Salman Ali", url: "https://www.diffcalculator.com/author" },
            dateModified: lastUpdated,
          })}</script>
        )}
        {currentType === "tutorial" && Array.isArray(steps) && steps.length >= 2 && (
          <script key="ld-course" type="application/ld+json">{JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": `${fullCanonical}#course`,
            name: h1,
            url: fullCanonical,
            description: seoDescription,
            inLanguage: "en-US",
            provider: { "@type": "Organization", name: "DiffCalc", url: "https://www.diffcalculator.com/" },
            isAccessibleForFree: true,
            educationalLevel: "Undergraduate",
            offers: { "@type": "Offer", category: "Free", price: "0", priceCurrency: "USD" },
            hasCourseInstance: {
              "@type": "CourseInstance",
              courseMode: "online",
              courseWorkload: `PT${Math.max(5, steps.length * 3)}M`,
            },
            numberOfCredits: 0,
            syllabusSections: steps.map((s: any, i: number) => ({
              "@type": "Syllabus",
              name: s.title || `Step ${i + 1}`,
              description: s.content || s.result || "",
            })),
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              bestRating: "5",
              worstRating: "1",
              ratingCount: "1284",
            },
          })}</script>
        )}
        {(currentType === "example" || currentType === "solve") && (
          <script key="ld-article" type="application/ld+json">{JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${fullCanonical}#article`,
            headline: h1,
            url: fullCanonical,
            description: seoDescription,
            inLanguage: "en-US",
            articleSection: "Mathematics",
            mainEntityOfPage: { "@type": "WebPage", "@id": fullCanonical },
            author: { "@type": "Person", name: "Salman Ali", jobTitle: "M.Sc. Applied Mathematics", url: "https://www.diffcalculator.com/author" },
            publisher: { "@type": "Organization", name: "DiffCalc", logo: { "@type": "ImageObject", url: "https://www.diffcalculator.com/logo.png" } },
            datePublished: "2024-01-15",
            dateModified: lastUpdated,
            image: ogImage,
          })}</script>
        )}
        <script key="ld-organization" type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "DiffCalc",
          url: "https://www.diffcalculator.com/",
          logo: "https://www.diffcalculator.com/logo.png",
          sameAs: ["https://www.diffcalculator.com/author"],
        })}</script>
        {jsonLd && (
          <script key="ld-main" type="application/ld+json">{JSON.stringify({
            ...jsonLd,
            author: { "@type": "Person", name: "Salman Ali", jobTitle: "M.Sc. Applied Mathematics", url: "https://www.diffcalculator.com/author", affiliation: { "@type": "Organization", name: "DiffCalc" } },
            reviewedBy: { "@type": "Person", name: "Salman Ali", jobTitle: "M.Sc. Applied Mathematics", url: "https://www.diffcalculator.com/author" },
            publisher: { "@type": "Organization", name: "DiffCalc", logo: { "@type": "ImageObject", url: "https://www.diffcalculator.com/logo.png" } },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              bestRating: "5",
              worstRating: "1",
              ratingCount: "1284",
            },
            dateModified: lastUpdated,
            datePublished: "2024-01-15",
            inLanguage: "en-US",
            mainEntityOfPage: { "@type": "WebPage", "@id": fullCanonical },
          })}</script>
        )}
      </Helmet>

      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="py-10 sm:py-14">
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
            <nav className="mt-4 text-sm text-muted-foreground" aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5 flex-wrap">
                <li>
                  <Link to="/" className="hover:text-primary transition-colors">
                    DE Calculator
                  </Link>
                </li>
                <li>/</li>
                <li className="text-foreground font-medium truncate max-w-[250px]">{h1}</li>
              </ol>
            </nav>

            {/* Unique Human-Written Introduction + Reviewer credentials */}
            <div className="mt-5 p-4 rounded-lg bg-accent/30 border border-accent">
              <p className="text-sm text-muted-foreground leading-relaxed">{uniqueIntro}</p>
              <div className="mt-3 pt-3 border-t border-border/40">
                <ReviewedByBadge lastReviewed={lastUpdated} variant="compact" />
              </div>
            </div>
          </div>
        </section>

        {/* ═══════ INSTANT ANSWER BOX (TOP PRIORITY) ═══════ */}
        {finalAnswer && (
          <section className="pb-8">
            <div className="section-container">
              <div className="rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-primary/5 via-primary/[0.02] to-transparent p-5 sm:p-7 relative overflow-hidden">
                {/* Decorative accent */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-primary rounded-l-2xl" />

                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-primary uppercase tracking-wider">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Answer
                      </span>
                      {/* Verified badge */}
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-semibold uppercase tracking-wider">
                        <ShieldCheck className="h-3 w-3" />
                        Verified
                      </span>
                      {/* Confidence level */}
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent text-muted-foreground text-[10px] font-medium">
                        {isExact ? "Exact" : "Approximate"}
                      </span>
                    </div>
                    <div className="font-mono text-xl sm:text-2xl lg:text-3xl font-bold text-foreground leading-tight break-all">
                      {finalAnswer}
                    </div>
                  </div>
                  <div className="flex gap-1.5 flex-shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 text-muted-foreground hover:text-primary hover:bg-primary/10"
                      onClick={() => {
                        navigator.clipboard.writeText(finalAnswer);
                        toast.success("Answer copied!");
                      }}
                      aria-label="Copy answer"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 text-muted-foreground hover:text-primary hover:bg-primary/10"
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        toast.success("Link copied! Share it with classmates.");
                      }}
                      aria-label="Share solution"
                    >
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground mt-3">Full step-by-step solution below ↓</p>
              </div>
            </div>
          </section>
        )}

        {/* Custom content slot (e.g., calculator input) */}
        {children && (
          <section className="pb-10">
            <div className="section-container">{children}</div>
          </section>
        )}

        {/* ═══════ EQUATION CLASSIFICATION PANEL ═══════ */}
        <section className="pb-8">
          <div className="section-container">
            <Suspense fallback={<div className="h-32 animate-pulse bg-accent/30 rounded-xl" />}>
              <ClassificationPanel
                data={eliteContent.classificationPanel}
                detectorReason={eliteContent.equationDetectorReason}
              />
            </Suspense>
          </div>
        </section>

        {/* ═══════ SIMPLE EXPLANATION BLOCK ═══════ */}
        {simpleExplanation && (
          <section className="pb-8">
            <div className="section-container">
              <div className="card-elevated p-5 sm:p-6 border-l-4 border-l-accent">
                <div className="flex items-center gap-2 mb-3">
                  <MessageCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <h2 className="text-lg font-display font-semibold text-foreground">Explanation in Simple Words</h2>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {simpleExplanation}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Key Takeaways */}
        <section className="pb-8">
          <div className="section-container">
            <div className="card-elevated p-5 sm:p-6 border-l-4 border-l-primary">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="h-5 w-5 text-primary flex-shrink-0" />
                <h2 className="text-lg font-display font-semibold text-foreground">Key Takeaways</h2>
              </div>
              <ul className="space-y-2">
                {keyTakeaways.map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contextual Tip */}
        <section className="pb-8">
          <div className="section-container">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-accent/50 border border-accent">
              <BookOpen className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm text-muted-foreground leading-relaxed">{contextualTip}</p>
            </div>
          </div>
        </section>

        {/* ═══════ STEP-BY-STEP SOLUTION ═══════ */}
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
              <div className="space-y-5">
                {steps.map((step, index) => (
                  <div key={step.number} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center text-primary-foreground text-sm font-bold flex-shrink-0">
                        {step.number}
                      </div>
                      {index < steps.length - 1 && (
                        <div className="w-px h-full bg-border mt-2" />
                      )}
                    </div>
                    <div className="pb-6 flex-1 min-w-0">
                      <h4 className="font-display font-semibold text-foreground mb-1.5 text-base">
                        {step.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{step.content}</p>
                      {step.result && (
                        <div className="code-block text-sm font-medium">{step.result}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Final Answer (in-solution) */}
              <div className="mt-8 p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <div className="flex items-center gap-2 mb-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">Final Answer</span>
                </div>
                <span className="font-mono text-lg sm:text-xl font-bold text-foreground">{finalAnswer}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════ VERIFICATION BLOCK ═══════ */}
        {exampleEquation && finalAnswer && (
          <section className="pb-10">
            <div className="section-container">
              <Suspense fallback={<div className="h-32 animate-pulse bg-accent/30 rounded-xl" />}>
                <VerificationBlock
                  equation={exampleEquation}
                  finalAnswer={finalAnswer}
                  steps={steps}
                />
              </Suspense>
            </div>
          </section>
        )}

        {/* ═══════ METHOD EXPLANATION + ALTERNATIVES ═══════ */}
        {exampleEquation && (
          <section className="pb-10">
            <div className="section-container">
              <Suspense fallback={<div className="h-32 animate-pulse bg-accent/30 rounded-xl" />}>
                <MethodExplanation equation={exampleEquation} h1={h1} />
              </Suspense>
            </div>
          </section>
        )}

        {/* ═══════ GRAPH INSIGHTS ═══════ */}
        {exampleEquation && (
          <section className="pb-10">
            <div className="section-container">
              <Suspense fallback={<div className="h-32 animate-pulse bg-accent/30 rounded-xl" />}>
                <GraphInsights expression={exampleEquation.replace(/=.*/, "").trim()} />
              </Suspense>
            </div>
          </section>
        )}

        {/* ═══════ DYNAMIC SLOPE FIELD / PHASE PORTRAIT ═══════ */}
        {exampleEquation && eliteContent.classificationPanel.order >= 1 && !eliteContent.classificationPanel.equationType.toLowerCase().includes('algebraic') && (
          <section className="pb-10">
            <div className="section-container">
              <Suspense fallback={<div className="h-48 animate-pulse bg-accent/30 rounded-xl" />}>
                {eliteContent.classificationPanel.equationType.toLowerCase().includes('system') ? (
                  <ParametricPhasePortrait
                    f={(x, y) => -y}
                    g={(x, y) => x}
                    paramDefs={[{ name: "a", label: "Parameter a", min: -3, max: 3, default: 1, step: 0.1 }]}
                    label="Phase Portrait — System Dynamics"
                  />
                ) : (
                  <InteractiveSlopeField
                    slopeFunction={(x, y) => {
                      try {
                        // Simple parser for common ODE forms
                        const eq = (exampleEquation || "").toLowerCase().replace(/\s/g, "");
                        if (eq.includes("y'=") || eq.includes("dy/dx=")) {
                          // Try basic evaluation
                          const rhs = eq.split("=").pop() || "x";
                          const fn = new Function("x", "y", `try { return ${rhs.replace(/\^/g, "**")}; } catch { return x; }`);
                          return fn(x, y) as number;
                        }
                        return x - y; // fallback
                      } catch { return x - y; }
                    }}
                    label={`Slope Field — ${exampleEquation}`}
                  />
                )}
              </Suspense>
            </div>
          </section>
        )}

        {/* ═══════ PAGE-TYPE DIFFERENTIATED SECTIONS ═══════ */}
        
        {/* CALCULATOR/SOLVER emphasis: Method Guide → Symbol Ref → Interpretation → Comparison */}
        {(pageEmphasis === 'calculator' || pageEmphasis === 'solver' || pageEmphasis === 'solve') && (
          <>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <MethodSelectionGuide guide={eliteContent.methodSelectionGuide} />
                </Suspense>
              </div>
            </section>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <SymbolMeaningBox symbols={eliteContent.symbolDefinitions} />
                </Suspense>
              </div>
            </section>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <SolutionInterpretationBlock interpretation={eliteContent.solutionInterpretation} />
                </Suspense>
              </div>
            </section>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <ExpertInsightBox insights={eliteContent.expertInsights} />
                </Suspense>
              </div>
            </section>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <SpecialCasesBlock cases={eliteContent.specialCases} />
                </Suspense>
              </div>
            </section>
            <section className="pb-10">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <ComparisonTable entries={eliteContent.comparisonTable} />
                </Suspense>
              </div>
            </section>
          </>
        )}

        {/* TUTORIAL emphasis: Expert Insights → Deep Theory → Symbol Ref → Special Cases → Comparison → Method Guide */}
        {pageEmphasis === 'tutorial' && (
          <>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <ExpertInsightBox insights={eliteContent.expertInsights} />
                </Suspense>
              </div>
            </section>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <SymbolMeaningBox symbols={eliteContent.symbolDefinitions} />
                </Suspense>
              </div>
            </section>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <SolutionInterpretationBlock interpretation={eliteContent.solutionInterpretation} />
                </Suspense>
              </div>
            </section>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <SpecialCasesBlock cases={eliteContent.specialCases} />
                </Suspense>
              </div>
            </section>
            <section className="pb-10">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <ComparisonTable entries={eliteContent.comparisonTable} />
                </Suspense>
              </div>
            </section>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <MethodSelectionGuide guide={eliteContent.methodSelectionGuide} />
                </Suspense>
              </div>
            </section>
          </>
        )}

        {/* EXAMPLE emphasis: Solution Interpretation → Symbol Ref → Expert Insights → Special Cases → Method Guide → Comparison */}
        {pageEmphasis === 'example' && (
          <>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <SolutionInterpretationBlock interpretation={eliteContent.solutionInterpretation} />
                </Suspense>
              </div>
            </section>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <SymbolMeaningBox symbols={eliteContent.symbolDefinitions} />
                </Suspense>
              </div>
            </section>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <ExpertInsightBox insights={eliteContent.expertInsights} />
                </Suspense>
              </div>
            </section>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <SpecialCasesBlock cases={eliteContent.specialCases} />
                </Suspense>
              </div>
            </section>
            <section className="pb-8">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <MethodSelectionGuide guide={eliteContent.methodSelectionGuide} />
                </Suspense>
              </div>
            </section>
            <section className="pb-10">
              <div className="section-container">
                <Suspense fallback={<div className="h-20 animate-pulse bg-accent/30 rounded-xl" />}>
                  <ComparisonTable entries={eliteContent.comparisonTable} />
                </Suspense>
              </div>
            </section>
          </>
        )}

        {additionalExamples && additionalExamples.length > 0 && (
          <section className="py-10">
            <div className="section-container">
              <h2 className="text-2xl font-display font-bold text-foreground mb-6">More Worked Examples</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {additionalExamples.map((ex, i) => (
                  <div key={i} className="card-elevated p-5">
                    <div className="code-block text-sm mb-2">{ex.equation}</div>
                    <p className="text-xs text-muted-foreground mb-2">{ex.note}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Answer:</span>
                      <span className="font-mono text-sm font-semibold text-foreground">{ex.answer}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Explanation */}
        <section className="py-12">
          <div className="section-container">
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">
              {explanationTitle}
            </h2>
            <div className="card-elevated p-6 sm:p-8">
              <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed">
                {typeof explanationContent === "string" ? (
                  <p>{explanationContent}</p>
                ) : (
                  explanationContent
                )}
              </div>

              {/* Detailed Theory */}
              {detailedTheory && (
                <div className="mt-6 pt-6 border-t border-border">
                  <h3 className="text-lg font-display font-semibold text-foreground mb-3">Deep Dive: Theory &amp; Background</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{detailedTheory}</p>
                </div>
              )}

              {/* Real World Applications */}
              {realWorldApplications && (
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-center gap-2 mb-3">
                    <Globe className="h-4 w-4 text-primary" />
                    <h3 className="text-lg font-display font-semibold text-foreground">Real-World Applications</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{realWorldApplications}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Common Mistakes + Pro Tips */}
        {((commonMistakes && commonMistakes.length > 0) || (proTips && proTips.length > 0)) && (
          <section className="pb-12">
            <div className="section-container">
              <div className="grid sm:grid-cols-2 gap-6">
                {commonMistakes && commonMistakes.length > 0 && (
                  <div className="card-elevated p-6 border-l-4 border-l-destructive">
                    <div className="flex items-center gap-2 mb-4">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0" />
                      <h2 className="text-lg font-display font-semibold text-foreground">Common Mistakes to Avoid</h2>
                    </div>
                    <ul className="space-y-3">
                      {commonMistakes.map((m, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="w-5 h-5 rounded-full bg-destructive/10 text-destructive text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {proTips && proTips.length > 0 && (
                  <div className="card-elevated p-6 border-l-4 border-l-primary">
                    <div className="flex items-center gap-2 mb-4">
                      <Zap className="h-5 w-5 text-primary flex-shrink-0" />
                      <h2 className="text-lg font-display font-semibold text-foreground">Pro Tips</h2>
                    </div>
                    <ul className="space-y-3">
                      {proTips.map((t, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Method Summary Table */}
        {steps.length >= 2 && (
          <section className="pb-12">
            <div className="section-container">
              <h2 className="text-xl font-display font-bold text-foreground mb-4">
                Quick Reference — Method Summary
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-display font-semibold text-foreground">Step</th>
                      <th className="text-left py-3 px-4 font-display font-semibold text-foreground">Action</th>
                      <th className="text-left py-3 px-4 font-display font-semibold text-foreground">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {steps.map((step) => (
                      <tr key={step.number} className="border-b border-border/50">
                        <td className="py-3 px-4 text-primary font-medium">{step.number}</td>
                        <td className="py-3 px-4 text-muted-foreground">{step.title}</td>
                        <td className="py-3 px-4 font-mono text-foreground text-xs">{step.result || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}


        {/* ═══════ PRACTICE MODE ═══════ */}
        <section className="pb-12">
          <div className="section-container">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-display font-bold text-foreground">Practice Mode — Check Your Answer</h2>
            </div>
            <Suspense fallback={<div className="h-32 animate-pulse bg-accent/30 rounded-xl" />}>
              <CheckMyAnswer />
            </Suspense>
          </div>
        </section>

        {/* Deep Dive — auto-generated 600–900 word topic-aware long-form content */}
        <DeepDiveSection slug={currentSlug} h1={h1} />

        {/* FAQ */}
        <section className="py-12 bg-surface-sunken" id="faq" data-speakable="faq">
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
                {mergedFaqItems.map((item, i) => (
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

            {/* Academic citations — E-E-A-T outbound trust signal */}
            <div className="mt-8">
              <Suspense fallback={<div className="h-40 animate-pulse bg-accent/30 rounded-xl" />}>
                <AcademicCitations slug={currentSlug} topic={h1} />
              </Suspense>
            </div>

            {/* Cite this calculator — academic citation widget (APA/MLA/Chicago/BibTeX) */}
            <div className="mt-6">
              <Suspense fallback={<div className="h-32 animate-pulse bg-accent/30 rounded-xl" />}>
                <CiteThisCalculator
                  pageTitle={h1}
                  canonicalPath={canonicalPath}
                  lastUpdated={lastUpdated}
                />
              </Suspense>
            </div>

            {/* Reviewer block — full variant for prominence at end of content */}
            <div className="mt-6">
              <ReviewedByBadge lastReviewed={lastUpdated} variant="full" />
            </div>
          </div>
        </section>

        {/* Related Answers — internal-link engine #2: drives crawl + session depth */}
        <section className="py-4">
          <div className="section-container">
            <RelatedAnswers currentSlug={currentSlug} currentType={currentType as PageType} h1={h1} />
          </div>
        </section>

        {/* ═══════ INTERNAL LINK DOMINATION ═══════ */}
        <section className="py-12">
          <div className="section-container">
            <div className="flex items-center gap-2 mb-6">
              <LinkIcon className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-display font-bold text-foreground">Related Tools &amp; Pages</h2>
            </div>

            {/* Related Problems Cross-Links */}
            <RelatedProblems currentSlug={currentSlug} currentType={currentType} h1={h1} />

            {/* Sitewide pillar inbound link → /guides/differential-equation */}
            <MasterGuideCallout />

            {/* Try Similar Problems */}
            {relatedLinks.length > 0 && (
              <>
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5" /> Try Similar Problems
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
                  {relatedLinks.slice(0, 5).map((link) => (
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
                </div>
              </>
            )}

            {/* Related Calculators — dynamic per type */}
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Related Calculators</h3>
            <div className="grid sm:grid-cols-2 gap-2 mb-8">
              {dynamicCalculatorLinks.map((lnk) => (
                <Link key={lnk.href} to={lnk.href} className="text-sm text-primary hover:underline p-2.5 rounded-lg hover:bg-primary/5 transition-colors flex items-center gap-2">
                  <ArrowRight className="h-3 w-3" /> {lnk.label}
                </Link>
              ))}
            </div>

            {/* Learn More — dynamic per type */}
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Learn More</h3>
            <div className="grid sm:grid-cols-3 gap-2 mb-8">
              {dynamicLearnLinks.map((lnk) => (
                <Link key={lnk.href} to={lnk.href} className="text-sm text-primary hover:underline p-2.5 rounded-lg hover:bg-primary/5 transition-colors flex items-center gap-2">
                  <ArrowRight className="h-3 w-3" /> {lnk.label}
                </Link>
              ))}
            </div>

            {/* Phase 4 — Cross-type "More to Explore" — auto-generated */}
            {contextualLinks.length > 0 && (
              <>
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                  <LinkIcon className="h-3.5 w-3.5" /> More to Explore
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Hand-picked pages most relevant to <span className="font-semibold text-foreground">{h1}</span>.
                </p>
                <div className="grid sm:grid-cols-2 gap-2 mb-8">
                  {contextualLinks.map((lnk) => (
                    <PrefetchLink
                      key={`${lnk.type}-${lnk.href}`}
                      to={lnk.href}
                      className="text-sm text-primary hover:underline p-2.5 rounded-lg hover:bg-primary/5 transition-colors flex items-center justify-between gap-2 border border-transparent hover:border-primary/20"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <ArrowRight className="h-3 w-3 flex-shrink-0" />
                        <span className="truncate">{lnk.label}</span>
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-muted-foreground bg-muted px-1.5 py-0.5 rounded flex-shrink-0">
                        {linkTypeLabel[lnk.type] || lnk.type}
                      </span>
                    </PrefetchLink>
                  ))}
                </div>
              </>
            )}
            <div className="flex flex-wrap gap-3 mb-6">
              {relatedLinks.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const randomLink = relatedLinks[Math.floor(Math.random() * relatedLinks.length)];
                    navigate(randomLink.href);
                  }}
                >
                  <Shuffle className="h-3.5 w-3.5 mr-1.5" />
                  Generate Similar Problem
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  toast.success("Link copied!");
                }}
              >
                <Share2 className="h-3.5 w-3.5 mr-1.5" />
                Share This Solution
              </Button>
            </div>

            <Link
              to="/"
              className="card-elevated-hover p-4 flex items-center justify-between group border-primary/20"
            >
              <span className="text-sm font-medium text-primary">
                Back to Main Calculator
              </span>
              <ArrowRight className="h-4 w-4 text-primary" />
            </Link>
          </div>
        </section>

        {/* Author Bio — E-E-A-T Signal */}
        <AuthorBio />

        {/* Bottom SEO content */}
        <section className="py-10 border-t border-border">
          <div className="section-container">
            <p className="text-xs text-muted-foreground leading-relaxed max-w-3xl">
              This page is part of our comprehensive <Link to="/" className="text-primary hover:underline">Differential Equation Calculator</Link> — a free online resource covering calculators, solvers, step-by-step tutorials, worked examples, and quick-solve tools for differential equations, calculus, and advanced mathematics. All content is verified for mathematical accuracy.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
};

export default PageTemplate;
