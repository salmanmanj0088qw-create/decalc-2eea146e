import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const HowToFindDiscriminantPage = () => (
  <TutorialPageTemplate
    seoTitle="How to Find the Discriminant of a Quadratic Equation"
    seoDescription="Step-by-step tutorial on how to find the discriminant of a quadratic equation. Learn the formula b²−4ac, examples, and how to interpret results."
    canonicalPath="/differential-equation-calculator/tutorials/how-to-find-discriminant/"
    h1="How to Find the Discriminant of a Quadratic Equation"
    subtitle="A complete tutorial on computing and interpreting the discriminant with multiple examples."
    exampleEquation="5x² − 3x + 1 = 0"
    exampleDescription="Find the discriminant and determine root type."
    steps={[
      { number: 1, title: "Write the equation in standard form", content: "Ensure it's ax² + bx + c = 0.", result: "Already in standard form: 5x² − 3x + 1 = 0" },
      { number: 2, title: "Identify a, b, c", content: "a is the x² coefficient, b is the x coefficient, c is the constant.", result: "a = 5, b = −3, c = 1" },
      { number: 3, title: "Compute Δ = b² − 4ac", content: "(−3)² − 4(5)(1) = 9 − 20.", result: "Δ = −11" },
      { number: 4, title: "Interpret", content: "Δ < 0 → No real roots (complex conjugate roots).", result: "Two complex roots: x = (3 ± i√11) / 10" },
    ]}
    finalAnswer="Δ = −11 → Two complex conjugate roots"
    explanationTitle="The Discriminant: A Complete Guide"
    explanationContent={
      <div className="space-y-3">
        <p>The <strong className="text-foreground">discriminant</strong> is a powerful tool that lets you predict the nature of a quadratic's solutions without solving the full equation. Here's a systematic approach:</p>
        <ol className="list-decimal list-inside space-y-2">
          <li>Ensure your equation is in <strong className="text-foreground">standard form</strong>: ax² + bx + c = 0</li>
          <li>Identify <strong className="text-foreground">a, b, and c</strong> (be careful with signs!)</li>
          <li>Compute <strong className="text-foreground">Δ = b² − 4ac</strong></li>
          <li>Interpret: Δ&gt;0 (two real), Δ=0 (one repeated), Δ&lt;0 (two complex)</li>
        </ol>
        <p>Common mistake: forgetting that b can be negative. Always use parentheses when squaring: (−3)² = 9, not −9.</p>
      </div>
    }
    tutorialContent={
      <div className="card-elevated p-6 sm:p-8">
        <h3 className="font-display font-semibold text-foreground mb-4 text-lg">Quick Reference Table</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 pr-4 text-muted-foreground font-medium">Discriminant (Δ)</th>
                <th className="text-left py-2 pr-4 text-muted-foreground font-medium">Roots</th>
                <th className="text-left py-2 text-muted-foreground font-medium">DE Solution Type</th>
              </tr>
            </thead>
            <tbody className="text-foreground">
              <tr className="border-b border-border/50">
                <td className="py-2 pr-4 font-mono">Δ &gt; 0</td>
                <td className="py-2 pr-4">Two distinct real</td>
                <td className="py-2">y = C₁e^(r₁x) + C₂e^(r₂x)</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-2 pr-4 font-mono">Δ = 0</td>
                <td className="py-2 pr-4">One repeated</td>
                <td className="py-2">y = (C₁ + C₂x)e^(rx)</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-mono">Δ &lt; 0</td>
                <td className="py-2 pr-4">Complex conjugate</td>
                <td className="py-2">y = e^(αx)[C₁cos(βx) + C₂sin(βx)]</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    }
    faqItems={[
      { question: "How do you find the discriminant step by step?", answer: "1) Write equation in ax² + bx + c = 0 form. 2) Identify a, b, c. 3) Compute b² − 4ac. 4) Interpret the sign of the result." },
      { question: "What are common mistakes when finding the discriminant?", answer: "Forgetting that b² means (−b)² = b² (not −b²), mixing up the coefficients, and forgetting the factor of 4 in 4ac." },
      { question: "Can the discriminant be used for higher-degree polynomials?", answer: "Higher-degree polynomials have discriminants, but the formulas are much more complex. For cubics and quartics, specialized discriminant formulas exist." },
    ]}
    relatedLinks={[
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      { label: "Find the Discriminant Example", href: "/differential-equation-calculator/examples/find-discriminant" },
      { label: "b²−4ac Explained", href: "/differential-equation-calculator/examples/b2-4ac-discriminant" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
    ]}
  />
);

export default HowToFindDiscriminantPage;
