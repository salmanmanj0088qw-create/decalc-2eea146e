import { useState } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const USubstitutionCalculatorPage = () => {
  const [integral, setIntegral] = useState("");

  return (
    <CalculatorPageTemplate
      seoTitle="U-Substitution Calculator — Integrate Step by Step"
      seoDescription="Free u-substitution calculator. Enter an integral and get a step-by-step solution using u-substitution (integration by substitution)."
      canonicalPath="/differential-equation-calculator/calculators/u-substitution-calculator/"
      h1="U-Substitution Calculator"
      subtitle="Solve integrals using u-substitution (integration by substitution) with detailed step-by-step solutions."
      exampleEquation="∫ 2x·cos(x²) dx"
      exampleDescription="Evaluate the integral ∫ 2x·cos(x²) dx using u-substitution."
      steps={[
        { number: 1, title: "Choose u", content: "Let u = x² (the inner function in the composition).", result: "u = x²" },
        { number: 2, title: "Find du", content: "Differentiate u: du/dx = 2x, so du = 2x dx.", result: "du = 2x dx" },
        { number: 3, title: "Substitute", content: "Replace x² with u and 2x dx with du.", result: "∫ cos(u) du" },
        { number: 4, title: "Integrate", content: "The integral of cos(u) is sin(u) + C.", result: "= sin(u) + C" },
        { number: 5, title: "Back-substitute", content: "Replace u with x².", result: "= sin(x²) + C" },
      ]}
      finalAnswer="∫ 2x·cos(x²) dx = sin(x²) + C"
      explanationTitle="What Is U-Substitution?"
      explanationContent={
        <div className="space-y-3">
          <p><strong className="text-foreground">U-substitution</strong> (also called integration by substitution) is the reverse of the chain rule. It simplifies integrals by substituting a new variable u for a composite expression.</p>
          <p>The method works when the integrand contains a function and its derivative (or a constant multiple). You identify u, compute du, rewrite the integral in terms of u, integrate, then substitute back.</p>
          <p>U-substitution is essential when solving <strong className="text-foreground">separable differential equations</strong>, where you separate variables and must integrate both sides.</p>
        </div>
      }
      faqItems={[
        { question: "How do you choose u in u-substitution?", answer: "Choose u as the 'inner function' — typically the expression inside a composite function. Its derivative (or a multiple) should appear in the integrand." },
        { question: "What if du doesn't match exactly?", answer: "If du differs by a constant factor, multiply and divide to adjust. If du differs by a variable, u-substitution alone won't work — try integration by parts instead." },
        { question: "When should I use u-substitution vs integration by parts?", answer: "Use u-sub when you see a function and its derivative together. Use integration by parts when you have a product of unrelated functions (like x·eˣ)." },
        { question: "Can u-substitution solve definite integrals?", answer: "Yes. Either change the bounds to u-values, or back-substitute and evaluate at the original bounds." },
      ]}
      relatedLinks={[
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Partial Fraction Integration", href: "/differential-equation-calculator/methods/partial-fraction-integration" },
        { label: "Standard Integrals Reference", href: "/differential-equation-calculator/methods/standard-integrals" },
        { label: "Integral of 1/x³", href: "/differential-equation-calculator/solve/integral-of-1-x-3" },
        { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter an integral to solve by u-substitution</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={integral} onChange={(e) => setIntegral(e.target.value)} placeholder="e.g., 2x*cos(x^2)" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Integrate</Button>
          </div>
        </div>
      }
    />
  );
};

export default USubstitutionCalculatorPage;
