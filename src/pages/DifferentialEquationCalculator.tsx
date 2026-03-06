import { useState } from "react";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import EquationInput from "@/components/calculator/EquationInput";
import StepByStepSolution from "@/components/calculator/StepByStepSolution";
import ExampleEquations from "@/components/calculator/ExampleEquations";
import ExplanationSection from "@/components/calculator/ExplanationSection";
import FAQSection from "@/components/calculator/FAQSection";
import InternalLinks from "@/components/calculator/InternalLinks";
import { Sparkles, TrendingUp, Shield } from "lucide-react";

const DEMO_STEPS = [
  {
    number: 1,
    title: "Identify the equation type",
    content: "This is a second-order linear homogeneous ODE with constant coefficients.",
    result: "Form: ay'' + by' + cy = 0, where a=1, b=-3, c=2",
  },
  {
    number: 2,
    title: "Write the characteristic equation",
    content: "Replace y'' with r², y' with r, and y with 1 to form the characteristic equation.",
    result: "r² - 3r + 2 = 0",
  },
  {
    number: 3,
    title: "Solve the characteristic equation",
    content: "Factor the quadratic equation to find the roots.",
    result: "(r - 1)(r - 2) = 0  →  r₁ = 1, r₂ = 2",
  },
  {
    number: 4,
    title: "Write the general solution",
    content: "Since we have two distinct real roots, the general solution uses the form y = C₁eʳ¹ˣ + C₂eʳ²ˣ.",
    result: "y(x) = C₁eˣ + C₂e²ˣ",
  },
];

const DifferentialEquationCalculator = () => {
  const [solution, setSolution] = useState<{
    equation: string;
    steps: typeof DEMO_STEPS;
    finalAnswer: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSolve = (equation: string) => {
    setIsLoading(true);
    setSolution(null);

    // Simulate solving delay
    setTimeout(() => {
      setSolution({
        equation,
        steps: DEMO_STEPS,
        finalAnswer: "y(x) = C₁eˣ + C₂e²ˣ",
      });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <>
      <SiteHeader />

      <main>
        {/* Hero + Calculator */}
        <section className="py-12 sm:py-16">
          <div className="section-container">
            <div className="text-center mb-10">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-4">
                <span className="gradient-text">Differential Equation</span>
                <br />
                Calculator
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Solve any differential equation instantly with detailed step-by-step solutions. 
                Supports first-order, second-order, linear, nonlinear ODEs and PDEs.
              </p>
            </div>

            <EquationInput onSolve={handleSolve} isLoading={isLoading} />

            {isLoading && (
              <div className="mt-8 text-center animate-pulse-subtle">
                <div className="inline-flex items-center gap-2 text-muted-foreground">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-sm">Analyzing and solving your equation...</span>
                </div>
              </div>
            )}

            {solution && (
              <div className="mt-8">
                <StepByStepSolution
                  equation={solution.equation}
                  steps={solution.steps}
                  finalAnswer={solution.finalAnswer}
                />
              </div>
            )}

            {/* Trust signals */}
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg mx-auto">
              <div className="text-center">
                <div className="text-2xl font-display font-bold text-foreground">100%</div>
                <div className="text-xs text-muted-foreground">Free to use</div>
              </div>
              <div className="text-center border-x border-border">
                <div className="text-2xl font-display font-bold text-foreground flex items-center justify-center gap-1">
                  <TrendingUp className="h-5 w-5 text-success" />
                  Step
                </div>
                <div className="text-xs text-muted-foreground">By step solutions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-display font-bold text-foreground flex items-center justify-center gap-1">
                  <Shield className="h-5 w-5 text-primary" />
                  Exact
                </div>
                <div className="text-xs text-muted-foreground">Symbolic math</div>
              </div>
            </div>
          </div>
        </section>

        <ExampleEquations />
        <ExplanationSection />
        <FAQSection />
        <InternalLinks />
      </main>

      <SiteFooter />

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Differential Equation Calculator",
            description:
              "Free online differential equation calculator with step-by-step solutions. Solve first-order, second-order, linear and nonlinear ODEs and PDEs instantly.",
            url: "https://example.com/differential-equation-calculator/",
            applicationCategory: "EducationalApplication",
            operatingSystem: "Any",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What types of differential equations can this calculator solve?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Our differential equation calculator can solve first-order ODEs (separable, linear, exact, Bernoulli), second-order ODEs (homogeneous, nonhomogeneous with constant coefficients), higher-order linear ODEs, and provides guidance for partial differential equations (PDEs).",
                },
              },
              {
                "@type": "Question",
                name: "Does the calculator show step-by-step solutions?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes! Every solution includes a detailed step-by-step breakdown with mathematical reasoning, intermediate results, and the final solution.",
                },
              },
              {
                "@type": "Question",
                name: "Is this calculator free to use?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, our differential equation calculator is completely free with unlimited equations and full step-by-step solutions. No account required.",
                },
              },
            ],
          }),
        }}
      />
    </>
  );
};

export default DifferentialEquationCalculator;
