import { ReactNode } from "react";
import { Calculator } from "lucide-react";
import PageTemplate, { FAQItem, SolutionStep, RelatedLink } from "./PageTemplate";

interface CalculatorPageTemplateProps {
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
  h1: string;
  subtitle: string;
  calculatorInput: ReactNode;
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

const CalculatorPageTemplate = ({
  calculatorInput,
  ...props
}: CalculatorPageTemplateProps) => {
  return (
    <PageTemplate
      {...props}
      badgeLabel="Calculator"
      badgeIcon={<Calculator className="h-3.5 w-3.5" />}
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
      {calculatorInput}
    </PageTemplate>
  );
};

export default CalculatorPageTemplate;
