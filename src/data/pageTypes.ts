import { FAQItem, SolutionStep, RelatedLink } from "@/components/templates/PageTemplate";

export type PageType = "calculator" | "solver" | "example" | "tutorial" | "method" | "solve";

export interface PageConfig {
  slug: string;
  type: PageType;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  subtitle: string;
  exampleEquation: string;
  exampleDescription: string;
  steps: SolutionStep[];
  finalAnswer: string;
  explanationTitle: string;
  explanationContent: string;
  // Extended rich content fields
  detailedTheory?: string;
  commonMistakes?: string[];
  proTips?: string[];
  realWorldApplications?: string;
  additionalExamples?: { equation: string; answer: string; note: string }[];
  faqItems: FAQItem[];
  relatedLinks: RelatedLink[];
  keywords: string[];
}

export const getCanonicalPath = (type: PageType, slug: string) => {
  switch (type) {
    case "calculator": return `/calculators/${slug}`;
    case "solver": return `/solvers/${slug}`;
    case "example": return `/examples/${slug}`;
    case "tutorial": return `/tutorials/${slug}`;
    case "method": return `/methods/${slug}`;
    case "solve": return `/solve/${slug}`;
  }
};
