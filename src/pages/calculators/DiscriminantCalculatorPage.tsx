import { useState, useCallback } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw } from "lucide-react";

const DiscriminantCalculatorPage = () => {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [result, setResult] = useState<{ disc: number; interpretation: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSolve = useCallback(() => {
    const aNum = parseFloat(a), bNum = parseFloat(b), cNum = parseFloat(c);
    if (isNaN(aNum) || isNaN(bNum) || isNaN(cNum)) return;
    setIsLoading(true);
    setTimeout(() => {
      const disc = bNum * bNum - 4 * aNum * cNum;
      const interpretation = disc > 0
        ? `Δ = ${disc} > 0 → Two distinct real roots`
        : disc === 0
        ? `Δ = 0 → One repeated real root (x = ${(-bNum / (2 * aNum)).toFixed(4)})`
        : `Δ = ${disc} < 0 → Two complex conjugate roots`;
      setResult({ disc, interpretation });
      setIsLoading(false);
    }, 300);
  }, [a, b, c]);

  return (
    <CalculatorPageTemplate
      seoTitle="Discriminant Calculator — Find b²-4ac Step by Step"
      seoDescription="Free discriminant calculator. Enter coefficients a, b, c to compute b²-4ac and determine root nature. Step-by-step solution."
      canonicalPath="/differential-equation-calculator/calculators/discriminant-calculator/"
      h1="Discriminant Calculator"
      subtitle="Calculate the discriminant (b²−4ac) of any quadratic equation and determine the nature of its roots instantly."
      exampleEquation="2x² + 5x − 3 = 0"
      exampleDescription="Find the discriminant of 2x² + 5x − 3 = 0."
      steps={[
        { number: 1, title: "Identify coefficients", content: "a = 2, b = 5, c = −3.", result: "a = 2, b = 5, c = −3" },
        { number: 2, title: "Apply formula", content: "Δ = b² − 4ac = 25 − 4(2)(−3).", result: "Δ = 25 + 24 = 49" },
        { number: 3, title: "Interpret", content: "Δ = 49 > 0 → two distinct real roots.", result: "Two distinct real roots" },
      ]}
      finalAnswer="Δ = 49 — Two distinct real roots"
      explanationTitle="What Is the Discriminant?"
      explanationContent="The discriminant Δ = b² − 4ac determines the nature of roots of ax² + bx + c = 0. It's the expression under the square root in the quadratic formula. Δ > 0: two distinct real roots. Δ = 0: one repeated root. Δ < 0: two complex conjugate roots. In differential equations, the discriminant of the characteristic equation determines whether solutions are exponential, polynomial-exponential, or oscillatory."
      detailedTheory="The discriminant b² − 4ac appears naturally when completing the square on ax² + bx + c = 0. After the algebraic manipulation, we arrive at (x + b/2a)² = (b² − 4ac)/4a². The sign of b² − 4ac determines whether the right side is positive (real square root exists), zero (perfect square), or negative (no real square root). Geometrically, the discriminant determines whether the parabola y = ax² + bx + c crosses the x-axis (Δ > 0), touches it tangentially (Δ = 0), or stays entirely above or below it (Δ < 0). The discriminant generalizes to higher-degree polynomials through resultant theory. For the cubic ax³ + bx² + cx + d, the discriminant is Δ = 18abcd − 4b³d + b²c² − 4ac³ − 27a²d². For differential equations, the characteristic polynomial's discriminant directly determines the solution structure."
      commonMistakes={[
        "Forgetting the negative sign in 4ac when c is negative — (−4)(a)(−c) = +4ac",
        "Confusing the discriminant with the quadratic formula — Δ is just the part under the √",
        "Using the discriminant to find roots directly — it only tells you the nature, not the values",
        "Not squaring b first — it's b², not 2b",
        "Forgetting that Δ < 0 still means solutions exist (they're complex, not 'no solution')",
        "In DEs: assuming complex roots mean no solution — they give oscillatory sin/cos solutions"
      ]}
      proTips={[
        "Compute the discriminant BEFORE solving — it tells you what form the answer takes",
        "For the characteristic equation of DEs: Δ determines underdamped vs overdamped vs critically damped",
        "Perfect square discriminants (1, 4, 9, 16...) mean the roots are rational",
        "If Δ is a perfect square and a,b,c are integers, the quadratic factors over the integers",
        "Use Δ to quickly classify without solving: saves time on multiple-choice exams",
        "For parametric problems, setting Δ = 0 finds the boundary between root types"
      ]}
      realWorldApplications="The discriminant is crucial in engineering for stability analysis. In control theory, the discriminant of the characteristic polynomial determines whether a system is underdamped (oscillates), critically damped (fastest non-oscillatory response), or overdamped (slow exponential decay). Circuit designers use it to choose component values for desired RLC circuit behavior. In computer graphics, the discriminant determines whether a ray intersects a sphere (ray-tracing). In statistics, the discriminant appears in quadratic classifiers for machine learning."
      additionalExamples={[
        { equation: "x² − 4x + 4 = 0", answer: "Δ = 0", note: "Perfect square: (x−2)² = 0, repeated root x = 2" },
        { equation: "3x² + 2x + 5 = 0", answer: "Δ = 4 − 60 = −56", note: "Negative discriminant: complex roots" },
        { equation: "x² − 7x + 10 = 0", answer: "Δ = 49 − 40 = 9", note: "Perfect square discriminant: rational roots x = 2, 5" },
      ]}
      faqItems={[
        { question: "What is the discriminant formula?", answer: "Δ = b² − 4ac, where a, b, c are coefficients of ax² + bx + c = 0." },
        { question: "What does a negative discriminant mean?", answer: "Δ < 0 means two complex conjugate roots. In DEs, this gives oscillatory solutions." },
        { question: "How is it used in differential equations?", answer: "The characteristic equation's discriminant determines the solution type: real exponentials, repeated roots, or oscillatory sin/cos." },
        { question: "Can the discriminant be zero?", answer: "Yes — Δ = 0 means one repeated root x = −b/(2a). In DEs, this is critical damping." },
        { question: "What is the geometric meaning?", answer: "Δ > 0: parabola crosses x-axis twice. Δ = 0: tangent to x-axis. Δ < 0: no x-axis crossing." },
        { question: "Does the discriminant work for cubics?", answer: "Yes, but the formula is more complex: Δ = 18abcd − 4b³d + b²c² − 4ac³ − 27a²d² for ax³ + bx² + cx + d." },
      ]}
      relatedLinks={[
        { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
        { label: "Find the Discriminant (Example)", href: "/differential-equation-calculator/examples/find-discriminant" },
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <p className="text-sm text-muted-foreground mb-4">
            Enter coefficients of <span className="font-mono">ax² + bx + c = 0</span>
          </p>
          <div className="grid grid-cols-3 gap-4 mb-4">
            {[
              { label: "a", value: a, set: setA },
              { label: "b", value: b, set: setB },
              { label: "c", value: c, set: setC },
            ].map(({ label, value, set }) => (
              <div key={label}>
                <label className="block text-sm font-medium text-muted-foreground mb-1">{label}</label>
                <input type="number" value={value} onChange={(e) => set(e.target.value)} placeholder="0" className="w-full h-12 px-4 rounded-lg border border-input bg-background font-mono text-lg focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
              </div>
            ))}
          </div>
          <Button variant="solve" size="lg" className="w-full" onClick={handleSolve} disabled={!a || !b || !c || isLoading}>
            {isLoading ? <RotateCcw className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            {isLoading ? "Computing..." : "Calculate Discriminant"}
          </Button>

          {result && (
            <div className="mt-6 p-5 rounded-lg border-l-4 border-l-primary bg-primary/5 animate-fade-in">
              <h3 className="text-lg font-display font-semibold text-foreground mb-3">Result</h3>
              <div className="p-3 rounded-lg bg-success/10 border border-success/20">
                <span className="text-xs font-medium text-success block mb-1">Discriminant</span>
                <span className="font-mono text-lg font-semibold text-foreground block">Δ = b² − 4ac = {result.disc}</span>
                <span className="text-sm text-muted-foreground mt-1 block">{result.interpretation}</span>
              </div>
            </div>
          )}
        </div>
      }
    />
  );
};

export default DiscriminantCalculatorPage;
