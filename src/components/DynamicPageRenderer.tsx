import { useParams } from "react-router-dom";
import { findPage, getCanonicalPath, PageType } from "@/data/pageConfigs";
import PageTemplate from "@/components/templates/PageTemplate";
import { Calculator, Wrench, BookOpen, GraduationCap, Search } from "lucide-react";
import NotFound from "@/pages/NotFound";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";
import { mergeRichContent } from "@/data/configs/richContentExpansion";

const badgeConfig: Record<PageType, { label: string; icon: React.ReactNode }> = {
  calculator: { label: "Calculator", icon: <Calculator className="h-3.5 w-3.5" /> },
  solver: { label: "Solver", icon: <Wrench className="h-3.5 w-3.5" /> },
  example: { label: "Worked Example", icon: <BookOpen className="h-3.5 w-3.5" /> },
  tutorial: { label: "Tutorial", icon: <GraduationCap className="h-3.5 w-3.5" /> },
  method: { label: "Method", icon: <GraduationCap className="h-3.5 w-3.5" /> },
  solve: { label: "Quick Solve", icon: <Search className="h-3.5 w-3.5" /> },
};

const jsonLdForType = (type: PageType, page: { h1: string; seoDescription: string; exampleEquation: string; steps: { title: string; content: string }[] }) => {
  switch (type) {
    case "calculator":
    case "solver":
      return {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: page.h1,
        description: page.seoDescription,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      };
    case "example":
      return {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: page.h1,
        description: page.seoDescription,
        step: page.steps.map(s => ({ "@type": "HowToStep", name: s.title, text: s.content })),
      };
    case "tutorial":
    case "method":
      return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: page.h1,
        description: page.seoDescription,
        articleSection: "Mathematics",
      };
    case "solve":
      return {
        "@context": "https://schema.org",
        "@type": "MathSolver",
        name: page.h1,
        description: page.seoDescription,
        mathExpression: page.exampleEquation,
      };
  }
};

interface DynamicPageRendererProps {
  type: PageType;
  slug?: string;
}

const buttonLabelForType: Partial<Record<PageType, string>> = {
  calculator: "Calculate",
  solver: "Solve",
  solve: "Solve",
};

const DynamicPageRenderer = ({ type, slug: slugProp }: DynamicPageRendererProps) => {
  const { slug: slugParam } = useParams<{ slug: string }>();
  const slug = slugProp || slugParam;
  
  if (!slug) return <NotFound />;
  
  const page = findPage(type, slug);
  
  if (!page) return <NotFound />;

  const badge = badgeConfig[type];
  const showTool = type === "calculator" || type === "solver" || type === "solve";

  // Merge rich content from expansion system
  const richContent = mergeRichContent(slug, type);
  
  // Use page-specific content if available, otherwise use category defaults
  const detailedTheory = page.detailedTheory || richContent.detailedTheory;
  const commonMistakes = page.commonMistakes || richContent.commonMistakes;
  const proTips = page.proTips || richContent.proTips;
  const realWorldApplications = page.realWorldApplications || richContent.realWorldApplications;
  const additionalExamples = page.additionalExamples || richContent.additionalExamples;
  
  // Merge FAQ items: page-specific + expansion extras
  const combinedFaqItems = [
    ...page.faqItems,
    ...(richContent.extraFaqs || [])
  ];

  return (
    <PageTemplate
      seoTitle={page.seoTitle}
      seoDescription={page.seoDescription}
      canonicalPath={getCanonicalPath(type, slug)}
      h1={page.h1}
      subtitle={page.subtitle}
      badgeLabel={badge.label}
      badgeIcon={badge.icon}
      exampleEquation={page.exampleEquation}
      exampleDescription={page.exampleDescription}
      steps={page.steps}
      finalAnswer={page.finalAnswer}
      explanationTitle={page.explanationTitle}
      explanationContent={page.explanationContent}
      detailedTheory={detailedTheory}
      commonMistakes={commonMistakes}
      proTips={proTips}
      realWorldApplications={realWorldApplications}
      additionalExamples={additionalExamples}
      faqItems={combinedFaqItems}
      relatedLinks={page.relatedLinks}
      jsonLd={jsonLdForType(type, page)}
    >
      {showTool && (
        <DynamicEquationInput
          placeholder={`e.g., ${page.exampleEquation}`}
          buttonLabel={buttonLabelForType[type] || "Solve"}
        />
      )}
    </PageTemplate>
  );
};

export default DynamicPageRenderer;
