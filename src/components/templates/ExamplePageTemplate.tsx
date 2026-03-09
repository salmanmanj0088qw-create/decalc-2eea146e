import { BookOpen } from "lucide-react";
import PageTemplate, { FAQItem, SolutionStep, RelatedLink } from "./PageTemplate";

interface ExamplePageTemplateProps {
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
  detailedTheory?: string;
  commonMistakes?: string[];
  proTips?: string[];
  realWorldApplications?: string;
  additionalExamples?: { equation: string; answer: string; note: string }[];
}

const ExamplePageTemplate = (props: ExamplePageTemplateProps) => {
  return (
    <PageTemplate
      {...props}
      badgeLabel="Worked Example"
      badgeIcon={<BookOpen className="h-3.5 w-3.5" />}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: props.h1,
        description: props.seoDescription,
        step: props.steps.map((s) => ({
          "@type": "HowToStep",
          name: s.title,
          text: s.content,
        })),
      }}
    />
  );
};

export default ExamplePageTemplate;
