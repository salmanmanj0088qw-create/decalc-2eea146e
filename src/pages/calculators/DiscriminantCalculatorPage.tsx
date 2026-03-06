import { useState } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const DiscriminantCalculatorPage = () => {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");

  return (
    <CalculatorPageTemplate
      seoTitle="Discriminant Calculator — Find b²-4ac Step by Step"
      seoDescription="Free discriminant calculator. Enter coefficients a, b, c to compute the discriminant b²-4ac and determine the nature of roots. Step-by-step solution included."
      canonicalPath="/differential-equation-calculator/calculators/discriminant-calculator/"
      h1="Discriminant Calculator"
      subtitle="Calculate the discriminant (b²−4ac) of any quadratic equation and determine the nature of its roots instantly."
      exampleEquation="2x² + 5x − 3 = 0"
      exampleDescription="Find the discriminant of the quadratic equation 2x² + 5x − 3 = 0 and determine the nature of its roots."
      steps={[
        { number: 1, title: "Identify coefficients", content: "From 2x² + 5x − 3 = 0, we identify a = 2, b = 5, c = −3.", result: "a = 2, b = 5, c = −3" },
        { number: 2, title: "Apply the discriminant formula", content: "The discriminant is Δ = b² − 4ac.", result: "Δ = (5)² − 4(2)(−3)" },
        { number: 3, title: "Calculate", content: "Evaluate the expression step by step.", result: "Δ = 25 − (−24) = 25 + 24 = 49" },
        { number: 4, title: "Interpret the result", content: "Since Δ = 49 > 0, the equation has two distinct real roots.", result: "Δ > 0 → Two distinct real roots" },
      ]}
      finalAnswer="Δ = 49 — Two distinct real roots: x = ½ and x = −3"
      explanationTitle="What Is the Discriminant?"
      explanationContent={
        <div className="space-y-3">
          <p>The <strong className="text-foreground">discriminant</strong> is the expression <strong className="text-foreground">b² − 4ac</strong> found under the square root in the quadratic formula. It determines the nature and number of roots of a quadratic equation ax² + bx + c = 0.</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong className="text-foreground">Δ &gt; 0</strong>: Two distinct real roots</li>
            <li><strong className="text-foreground">Δ = 0</strong>: One repeated real root (double root)</li>
            <li><strong className="text-foreground">Δ &lt; 0</strong>: Two complex conjugate roots (no real roots)</li>
          </ul>
          <p>The discriminant is a quick way to understand the behavior of a quadratic equation without fully solving it, making it essential in algebra, calculus, and differential equations.</p>
        </div>
      }
      faqItems={[
        { question: "What is the discriminant formula?", answer: "The discriminant formula is Δ = b² − 4ac, where a, b, and c are coefficients of the quadratic equation ax² + bx + c = 0." },
        { question: "What does a negative discriminant mean?", answer: "A negative discriminant (Δ < 0) means the quadratic equation has no real roots. Instead, it has two complex conjugate roots." },
        { question: "How is the discriminant used in differential equations?", answer: "In differential equations, the discriminant of the characteristic equation determines the form of the general solution: distinct real roots, repeated roots, or complex roots each give different solution structures." },
        { question: "Can the discriminant be zero?", answer: "Yes. When Δ = 0, the quadratic has exactly one repeated (double) real root, equal to −b/(2a)." },
      ]}
      relatedLinks={[
        { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
        { label: "Find the Discriminant (Example)", href: "/differential-equation-calculator/examples/find-discriminant" },
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Undetermined Coefficients Method", href: "/differential-equation-calculator/methods/undetermined-coefficients" },
        { label: "Quadratic Discriminant Examples", href: "/differential-equation-calculator/examples/quadratic-discriminant" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <p className="text-sm text-muted-foreground mb-4">
            Enter the coefficients of your quadratic equation <span className="font-mono">ax² + bx + c = 0</span>
          </p>
          <div className="grid grid-cols-3 gap-4 mb-4">
            {[
              { label: "a", value: a, set: setA },
              { label: "b", value: b, set: setB },
              { label: "c", value: c, set: setC },
            ].map(({ label, value, set }) => (
              <div key={label}>
                <label className="block text-sm font-medium text-muted-foreground mb-1">{label}</label>
                <input
                  type="number"
                  value={value}
                  onChange={(e) => set(e.target.value)}
                  placeholder="0"
                  className="w-full h-12 px-4 rounded-lg border border-input bg-background font-mono text-lg focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                />
              </div>
            ))}
          </div>
          <Button variant="solve" size="lg" className="w-full">
            <Play className="h-4 w-4" /> Calculate Discriminant
          </Button>
        </div>
      }
    />
  );
};

export default DiscriminantCalculatorPage;
