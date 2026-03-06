import { useState } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const QuadraticFormulaCalculatorPage = () => {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");

  return (
    <CalculatorPageTemplate
      seoTitle="Quadratic Formula Calculator — Solve ax² + bx + c = 0"
      seoDescription="Free quadratic formula calculator. Enter coefficients a, b, c and get both roots with step-by-step solution using the quadratic formula."
      canonicalPath="/differential-equation-calculator/calculators/quadratic-formula-calculator/"
      h1="Quadratic Formula Calculator"
      subtitle="Solve any quadratic equation ax² + bx + c = 0 using the quadratic formula with step-by-step solutions."
      exampleEquation="x² − 5x + 6 = 0"
      exampleDescription="Solve x² − 5x + 6 = 0 using the quadratic formula x = (−b ± √(b²−4ac)) / 2a."
      steps={[
        { number: 1, title: "Identify coefficients", content: "From x² − 5x + 6 = 0.", result: "a = 1, b = −5, c = 6" },
        { number: 2, title: "Calculate the discriminant", content: "Δ = b² − 4ac = (−5)² − 4(1)(6).", result: "Δ = 25 − 24 = 1" },
        { number: 3, title: "Apply the quadratic formula", content: "x = (−b ± √Δ) / 2a = (5 ± √1) / 2.", result: "x = (5 ± 1) / 2" },
        { number: 4, title: "Find both roots", content: "Compute x₁ and x₂.", result: "x₁ = (5+1)/2 = 3,  x₂ = (5−1)/2 = 2" },
      ]}
      finalAnswer="x₁ = 3,  x₂ = 2"
      explanationTitle="The Quadratic Formula Explained"
      explanationContent={
        <div className="space-y-3">
          <p>The <strong className="text-foreground">quadratic formula</strong> x = (−b ± √(b²−4ac)) / 2a solves any quadratic equation ax² + bx + c = 0. It's derived by completing the square on the general form.</p>
          <p>In <strong className="text-foreground">differential equations</strong>, the quadratic formula is used to solve the characteristic equation of second-order linear ODEs with constant coefficients. The roots of the characteristic equation determine the form of the general solution.</p>
          <p>The discriminant Δ = b²−4ac determines root types: two real (Δ&gt;0), one repeated (Δ=0), or complex conjugate (Δ&lt;0) — each producing different solution behaviors.</p>
        </div>
      }
      faqItems={[
        { question: "What is the quadratic formula?", answer: "The quadratic formula is x = (−b ± √(b²−4ac)) / 2a. It gives both solutions to any quadratic equation ax² + bx + c = 0." },
        { question: "When should I use the quadratic formula?", answer: "Use it when factoring is difficult or impossible. It always works for any quadratic equation, regardless of whether the roots are rational, irrational, or complex." },
        { question: "How does the quadratic formula relate to differential equations?", answer: "Second-order linear ODEs with constant coefficients produce a characteristic equation (a quadratic). The quadratic formula finds its roots, which determine the general solution." },
        { question: "What does ± mean in the formula?", answer: "The ± symbol means you compute two values: one with + (giving x₁) and one with − (giving x₂). These are the two roots of the quadratic." },
      ]}
      relatedLinks={[
        { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Quadratic Discriminant Example", href: "/differential-equation-calculator/examples/quadratic-discriminant" },
        { label: "Undetermined Coefficients", href: "/differential-equation-calculator/methods/undetermined-coefficients" },
        { label: "b²−4ac Explained", href: "/differential-equation-calculator/examples/b2-4ac-discriminant" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <p className="text-sm text-muted-foreground mb-4">Enter coefficients for <span className="font-mono">ax² + bx + c = 0</span></p>
          <div className="grid grid-cols-3 gap-4 mb-4">
            {[{ label: "a", value: a, set: setA }, { label: "b", value: b, set: setB }, { label: "c", value: c, set: setC }].map(({ label, value, set }) => (
              <div key={label}>
                <label className="block text-sm font-medium text-muted-foreground mb-1">{label}</label>
                <input type="number" value={value} onChange={(e) => set(e.target.value)} placeholder="0" className="w-full h-12 px-4 rounded-lg border border-input bg-background font-mono text-lg focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
              </div>
            ))}
          </div>
          <Button variant="solve" size="lg" className="w-full"><Play className="h-4 w-4" /> Solve with Quadratic Formula</Button>
        </div>
      }
    />
  );
};

export default QuadraticFormulaCalculatorPage;
