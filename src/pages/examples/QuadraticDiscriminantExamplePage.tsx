import ExamplePageTemplate from "@/components/templates/ExamplePageTemplate";

const QuadraticDiscriminantExamplePage = () => {
  return (
    <ExamplePageTemplate
      seoTitle="Quadratic Discriminant Example — Find Discriminant Step by Step"
      seoDescription="Worked example: find the discriminant of a quadratic equation using the formula b²-4ac. Full step-by-step solution with explanation."
      canonicalPath="/differential-equation-calculator/examples/quadratic-discriminant/"
      h1="Quadratic Formula Discriminant — Worked Example"
      subtitle="Learn how to find and interpret the discriminant of a quadratic equation with this detailed worked example."
      exampleEquation="3x² − 6x + 2 = 0"
      exampleDescription="Find the discriminant of 3x² − 6x + 2 = 0 and determine how many real solutions it has."
      steps={[
        { number: 1, title: "Identify a, b, c", content: "Compare with ax² + bx + c = 0 to extract coefficients.", result: "a = 3, b = −6, c = 2" },
        { number: 2, title: "Substitute into Δ = b² − 4ac", content: "Plug the coefficients into the discriminant formula.", result: "Δ = (−6)² − 4(3)(2) = 36 − 24" },
        { number: 3, title: "Simplify", content: "Calculate the final value.", result: "Δ = 12" },
        { number: 4, title: "Interpret", content: "Since Δ = 12 > 0, the equation has two distinct real roots.", result: "Two distinct real roots" },
        { number: 5, title: "Find the roots (bonus)", content: "Using the quadratic formula: x = (6 ± √12) / 6 = (6 ± 2√3) / 6 = 1 ± (√3)/3.", result: "x₁ = 1 + √3/3 ≈ 1.577,  x₂ = 1 − √3/3 ≈ 0.423" },
      ]}
      finalAnswer="Δ = 12 → Two distinct real roots: x ≈ 1.577 and x ≈ 0.423"
      explanationTitle="Understanding the Quadratic Discriminant"
      explanationContent={
        <div className="space-y-3">
          <p>The discriminant <strong className="text-foreground">Δ = b² − 4ac</strong> is the key to understanding the nature of quadratic equation solutions without fully solving the equation.</p>
          <p>In the context of <strong className="text-foreground">differential equations</strong>, the discriminant appears when solving the characteristic equation of second-order linear ODEs with constant coefficients. The characteristic equation r² + br + c = 0 determines whether the solution involves real exponentials, repeated roots, or oscillatory (complex) behavior.</p>
          <p>This connection between algebra and differential equations makes the discriminant one of the most important concepts in applied mathematics.</p>
        </div>
      }
      faqItems={[
        { question: "What is the discriminant of a quadratic equation?", answer: "The discriminant is b² − 4ac, the expression under the square root in the quadratic formula. It tells you the nature and number of roots." },
        { question: "How does the discriminant relate to differential equations?", answer: "When solving second-order linear ODEs, you form a characteristic equation (a quadratic). Its discriminant determines whether solutions are real exponentials, repeated, or complex oscillatory." },
        { question: "What if b² − 4ac is a perfect square?", answer: "If the discriminant is a positive perfect square, the roots are rational numbers, making the quadratic factorable over the rationals." },
      ]}
      relatedLinks={[
        { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
        { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "b²−4ac Explained", href: "/differential-equation-calculator/examples/b2-4ac-discriminant" },
      ]}
    />
  );
};

export default QuadraticDiscriminantExamplePage;
