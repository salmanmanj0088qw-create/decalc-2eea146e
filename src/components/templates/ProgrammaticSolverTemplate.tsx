import { Search } from "lucide-react";
import PageTemplate, { FAQItem, SolutionStep, RelatedLink } from "./PageTemplate";

interface ProgrammaticSolverTemplateProps {
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
  h1: string;
  subtitle: string;
  exampleEquation: string;
  exampleDescription: string;
  steps: SolutionStep[];
  finalAnswer: string;
  explanationTitle: string;
  explanationContent: string | React.ReactNode;
  faqItems: FAQItem[];
  relatedLinks: RelatedLink[];
  // Rich content fields
  detailedTheory?: string;
  commonMistakes?: string[];
  proTips?: string[];
  realWorldApplications?: string;
  additionalExamples?: { equation: string; answer: string; note: string }[];
}

const ProgrammaticSolverTemplate = (props: ProgrammaticSolverTemplateProps) => {
  return (
    <PageTemplate
      {...props}
      badgeLabel="Quick Solve"
      badgeIcon={<Search className="h-3.5 w-3.5" />}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "MathSolver",
        name: props.h1,
        description: props.seoDescription,
        mathExpression: props.exampleEquation,
      }}
    />
  );
};

export default ProgrammaticSolverTemplate;
