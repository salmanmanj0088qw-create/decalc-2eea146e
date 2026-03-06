import ExamplePageTemplate from "@/components/templates/ExamplePageTemplate";

const FindDiscriminantExamplePage = () => (
  <ExamplePageTemplate
    seoTitle="Find the Discriminant — Worked Example with Steps"
    seoDescription="Learn how to find the discriminant of a quadratic equation. Step-by-step worked example showing how to compute and interpret b²−4ac."
    canonicalPath="/differential-equation-calculator/examples/find-discriminant/"
    h1="Find the Discriminant — Step-by-Step Example"
    subtitle="A complete worked example showing how to find and interpret the discriminant of a quadratic equation."
    exampleEquation="4x² + 4x + 1 = 0"
    exampleDescription="Find the discriminant and determine the nature of roots for 4x² + 4x + 1 = 0."
    steps={[
      { number: 1, title: "Identify coefficients", content: "Extract a, b, c from the standard form ax² + bx + c = 0.", result: "a = 4, b = 4, c = 1" },
      { number: 2, title: "Apply Δ = b² − 4ac", content: "Substitute the values into the discriminant formula.", result: "Δ = (4)² − 4(4)(1) = 16 − 16 = 0" },
      { number: 3, title: "Interpret the result", content: "Δ = 0 means the equation has exactly one repeated (double) real root.", result: "One repeated real root" },
      { number: 4, title: "Find the root", content: "x = −b/(2a) = −4/(2·4) = −4/8.", result: "x = −1/2 (double root)" },
    ]}
    finalAnswer="Δ = 0 → One repeated root: x = −1/2"
    explanationTitle="How to Find the Discriminant"
    explanationContent={
      <div className="space-y-3">
        <p>To <strong className="text-foreground">find the discriminant</strong>, identify the coefficients a, b, c from the quadratic equation ax² + bx + c = 0, then compute <strong className="text-foreground">Δ = b² − 4ac</strong>.</p>
        <p>The value of Δ tells you everything about the roots: positive means two distinct real roots, zero means one repeated root, and negative means complex roots. When Δ is a perfect square, the roots are rational.</p>
        <p>In differential equations, finding the discriminant of the characteristic equation is the first step in determining the general solution of a second-order linear ODE.</p>
      </div>
    }
    faqItems={[
      { question: "How do you find the discriminant?", answer: "Use the formula Δ = b² − 4ac. Identify a, b, c from your quadratic equation, substitute, and simplify." },
      { question: "What does discriminant = 0 mean?", answer: "When Δ = 0, the quadratic has exactly one real root (a repeated/double root). The parabola touches the x-axis at exactly one point." },
      { question: "Is the discriminant always b²−4ac?", answer: "For quadratic equations (degree 2), yes. Higher-degree polynomials have more complex discriminant formulas." },
    ]}
    relatedLinks={[
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      { label: "Quadratic Discriminant Example", href: "/differential-equation-calculator/examples/quadratic-discriminant" },
      { label: "b²−4ac Discriminant", href: "/differential-equation-calculator/examples/b2-4ac-discriminant" },
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
    ]}
  />
);

export default FindDiscriminantExamplePage;
