import { GraduationCap } from "lucide-react";
import PageTemplate, { FAQItem, SolutionStep, RelatedLink } from "./PageTemplate";

interface TutorialPageTemplateProps {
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
  tutorialContent?: React.ReactNode;
  detailedTheory?: string;
  commonMistakes?: string[];
  proTips?: string[];
  realWorldApplications?: string;
  additionalExamples?: { equation: string; answer: string; note: string }[];
}

const TutorialPageTemplate = ({ tutorialContent, ...props }: TutorialPageTemplateProps) => {
  return (
    <PageTemplate
      {...props}
      badgeLabel="Tutorial"
      badgeIcon={<GraduationCap className="h-3.5 w-3.5" />}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: props.h1,
        description: props.seoDescription,
        articleSection: "Mathematics",
      }}
    >
      {tutorialContent}
    </PageTemplate>
  );
};

export default TutorialPageTemplate;
