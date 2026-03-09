import { useState, useCallback } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw } from "lucide-react";

const QuadraticFormulaCalculatorPage = () => {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [result, setResult] = useState<{ steps: string[]; x1: string; x2: string; disc: number } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSolve = useCallback(() => {
    const aNum = parseFloat(a), bNum = parseFloat(b), cNum = parseFloat(c);
    if (isNaN(aNum) || aNum === 0 || isNaN(bNum) || isNaN(cNum)) return;
    setIsLoading(true);
    setTimeout(() => {
      const disc = bNum * bNum - 4 * aNum * cNum;
      const fmt = (v: number) => Number.isInteger(v) ? String(v) : v.toFixed(4);
      if (disc > 0) {
        const x1 = (-bNum + Math.sqrt(disc)) / (2 * aNum);
        const x2 = (-bNum - Math.sqrt(disc)) / (2 * aNum);
        setResult({ steps: [
          `Coefficients: a = ${aNum}, b = ${bNum}, c = ${cNum}`,
          `Discriminant: Δ = (${bNum})² − 4(${aNum})(${cNum}) = ${disc}`,
          `Δ > 0 → Two distinct real roots`,
          `x = (${-bNum} ± √${disc}) / ${2 * aNum}`,
        ], x1: fmt(x1), x2: fmt(x2), disc });
      } else if (disc === 0) {
        const x = -bNum / (2 * aNum);
        setResult({ steps: [
          `Coefficients: a = ${aNum}, b = ${bNum}, c = ${cNum}`,
          `Discriminant: Δ = 0 → One repeated root`,
          `x = ${-bNum} / ${2 * aNum} = ${fmt(x)}`,
        ], x1: fmt(x), x2: fmt(x) + " (repeated)", disc });
      } else {
        const real = -bNum / (2 * aNum);
        const imag = Math.sqrt(-disc) / (2 * aNum);
        setResult({ steps: [
          `Coefficients: a = ${aNum}, b = ${bNum}, c = ${cNum}`,
          `Discriminant: Δ = ${disc} < 0 → Complex roots`,
          `x = ${real.toFixed(2)} ± ${imag.toFixed(2)}i`,
        ], x1: `${real.toFixed(2)} + ${imag.toFixed(2)}i`, x2: `${real.toFixed(2)} − ${imag.toFixed(2)}i`, disc });
      }
      setIsLoading(false);
    }, 300);
  }, [a, b, c]);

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
        { number: 4, title: "Find both roots", content: "Compute x₁ and x₂.", result: "x₁ = 3, x₂ = 2" },
      ]}
      finalAnswer="x₁ = 3, x₂ = 2"
      explanationTitle="The Quadratic Formula Explained"
      explanationContent="The quadratic formula x = (−b ± √(b²−4ac)) / 2a solves any quadratic equation ax² + bx + c = 0. It's derived by completing the square on the general form. In differential equations, the quadratic formula solves the characteristic equation of second-order linear ODEs with constant coefficients. The roots determine the form of the general solution: two real roots give exponentials, repeated roots give polynomial-exponential, and complex roots give oscillatory solutions."
      detailedTheory="The quadratic formula is derived by completing the square on ax² + bx + c = 0. Dividing by a: x² + (b/a)x + c/a = 0. Adding and subtracting (b/2a)²: (x + b/2a)² = (b² − 4ac)/4a². Taking square roots: x + b/2a = ±√(b² − 4ac)/2a, giving x = (−b ± √(b² − 4ac))/2a. This formula works for all quadratic equations, including those with irrational or complex roots. The discriminant Δ = b² − 4ac classifies solutions: Δ > 0 gives two distinct real roots, Δ = 0 gives one repeated root, and Δ < 0 gives complex conjugate roots. In the context of differential equations, the characteristic equation ar² + br + c = 0 of a second-order linear ODE ay'' + by' + cy = 0 is always a quadratic, making this formula essential for finding the general solution."
      commonMistakes={[
        "Forgetting the ± sign — the formula gives TWO roots, not one",
        "Sign errors: b² − 4ac requires careful handling of negative coefficients",
        "Dividing only the first term by 2a instead of the entire numerator",
        "Not checking if a = 0 first (that makes it linear, not quadratic)",
        "Confusing the discriminant sign — negative means complex, not 'no solution'",
        "For characteristic equations: forgetting that complex roots give sin/cos solutions"
      ]}
      proTips={[
        "Always check the discriminant first to know what kind of roots to expect",
        "If b is even, use the simplified form: x = (−b/2 ± √(b²/4 − ac))/a",
        "For integer solutions, try factoring first — it's faster than the formula",
        "In DEs, the quadratic formula on the characteristic equation gives you the exponents directly",
        "Verify roots by substituting back: a(x₁)² + b(x₁) + c should equal 0",
        "Use Vieta's formulas as a check: x₁ + x₂ = −b/a and x₁ · x₂ = c/a"
      ]}
      realWorldApplications="The quadratic formula appears throughout science and engineering. In physics, projectile motion equations are quadratic — solving for time of flight or maximum height requires this formula. In economics, profit maximization and break-even analysis often reduce to quadratic equations. In engineering, the characteristic equation of second-order systems (spring-mass-damper, RLC circuits) is always quadratic. The roots determine whether a system oscillates, decays, or resonates. Bridge design, circuit filter design, and control system stability all depend on solving quadratics accurately."
      additionalExamples={[
        { equation: "2x² + 3x − 5 = 0", answer: "x₁ = 1, x₂ = −5/2", note: "Δ = 49 > 0: two distinct rational roots" },
        { equation: "x² − 6x + 9 = 0", answer: "x = 3 (repeated)", note: "Δ = 0: perfect square trinomial" },
        { equation: "x² + x + 1 = 0", answer: "x = −1/2 ± (√3/2)i", note: "Δ = −3 < 0: complex conjugate roots" },
      ]}
      faqItems={[
        { question: "What is the quadratic formula?", answer: "x = (−b ± √(b²−4ac)) / 2a. It gives both solutions to any quadratic equation ax² + bx + c = 0." },
        { question: "When should I use the quadratic formula?", answer: "When factoring is difficult or impossible. It always works for any quadratic, regardless of root type." },
        { question: "How does it relate to differential equations?", answer: "Second-order linear ODEs with constant coefficients have a characteristic equation that is quadratic. The formula finds roots that determine the general solution form." },
        { question: "What does ± mean?", answer: "Compute two values: one with + (x₁) and one with − (x₂). These are the two roots." },
        { question: "What if the discriminant is negative?", answer: "The roots are complex conjugates: x = (−b ± i√|Δ|) / 2a. In DEs, this means oscillatory solutions." },
        { question: "Can I use this for cubic or higher equations?", answer: "No. The quadratic formula only works for degree-2 polynomials. Cubic and quartic have their own (more complex) formulas." },
      ]}
      relatedLinks={[
        { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Quadratic Discriminant Example", href: "/differential-equation-calculator/examples/quadratic-discriminant" },
        { label: "Undetermined Coefficients", href: "/differential-equation-calculator/methods/undetermined-coefficients" },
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
          <Button variant="solve" size="lg" className="w-full" onClick={handleSolve} disabled={!a || !b || !c || isLoading}>
            {isLoading ? <RotateCcw className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            {isLoading ? "Solving..." : "Solve with Quadratic Formula"}
          </Button>

          {result && (
            <div className="mt-6 p-5 rounded-lg border-l-4 border-l-primary bg-primary/5 animate-fade-in">
              <h3 className="text-lg font-display font-semibold text-foreground mb-3">Your Solution</h3>
              <div className="space-y-2 mb-4">
                {result.steps.map((step, i) => (
                  <p key={i} className="text-sm text-muted-foreground">• {step}</p>
                ))}
              </div>
              <div className="p-3 rounded-lg bg-success/10 border border-success/20">
                <span className="text-xs font-medium text-success block mb-1">Roots</span>
                <span className="font-mono text-base font-semibold text-foreground">x₁ = {result.x1}, x₂ = {result.x2}</span>
              </div>
            </div>
          )}
        </div>
      }
    />
  );
};

export default QuadraticFormulaCalculatorPage;
