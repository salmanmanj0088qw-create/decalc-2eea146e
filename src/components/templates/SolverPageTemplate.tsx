import { ReactNode } from "react";
import { Wrench } from "lucide-react";
import PageTemplate, { FAQItem, SolutionStep, RelatedLink } from "./PageTemplate";

interface SolverPageTemplateProps {
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
  h1: string;
  subtitle: string;
  solverInput: ReactNode;
  exampleEquation: string;
  exampleDescription: string;
  steps: SolutionStep[];
  finalAnswer: string;
  explanationTitle: string;
  explanationContent: string | ReactNode;
  faqItems: FAQItem[];
  relatedLinks: RelatedLink[];
  // Rich content fields
  detailedTheory?: string;
  commonMistakes?: string[];
  proTips?: string[];
  realWorldApplications?: string;
  additionalExamples?: { equation: string; answer: string; note: string }[];
}

const SolverPageTemplate = ({
  solverInput,
  ...props
}: SolverPageTemplateProps) => {
  return (
    <PageTemplate
      {...props}
      badgeLabel="Solver"
      badgeIcon={<Wrench className="h-3.5 w-3.5" />}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: props.h1,
        description: props.seoDescription,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }}
    >
      {solverInput}
    </PageTemplate>
  );
};

export default SolverPageTemplate;
