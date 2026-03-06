import ExamplePageTemplate from "@/components/templates/ExamplePageTemplate";

const B24acDiscriminantPage = () => (
  <ExamplePageTemplate
    seoTitle="b²−4ac Discriminant — What It Means & How to Use It"
    seoDescription="Understand b²−4ac (the discriminant). Learn what it tells you about quadratic roots with worked examples. Essential for differential equations."
    canonicalPath="/differential-equation-calculator/examples/b2-4ac-discriminant/"
    h1="b² − 4ac: The Discriminant Explained"
    subtitle="Understand the meaning of b²−4ac and how it determines the nature of roots in quadratic and characteristic equations."
    exampleEquation="x² + 2x + 5 = 0"
    exampleDescription="Compute b²−4ac for x² + 2x + 5 = 0 and interpret the result."
    steps={[
      { number: 1, title: "Identify coefficients", content: "a = 1, b = 2, c = 5.", result: "a = 1, b = 2, c = 5" },
      { number: 2, title: "Compute b²−4ac", content: "(2)² − 4(1)(5) = 4 − 20.", result: "Δ = −16" },
      { number: 3, title: "Interpret", content: "Δ < 0 means no real roots — the roots are complex conjugates.", result: "Complex roots: x = −1 ± 2i" },
      { number: 4, title: "Connection to differential equations", content: "If this were a characteristic equation r² + 2r + 5 = 0, the solution would be oscillatory.", result: "y = e^(−x)[C₁cos(2x) + C₂sin(2x)]" },
    ]}
    finalAnswer="Δ = −16 → Complex roots: −1 ± 2i (oscillatory solutions in DEs)"
    explanationTitle="What Does b²−4ac Tell You?"
    explanationContent={
      <div className="space-y-3">
        <p>The expression <strong className="text-foreground">b²−4ac</strong> is the discriminant of the quadratic formula. It appears under the square root: x = (−b ± √(b²−4ac)) / 2a.</p>
        <p>Its sign determines root behavior:</p>
        <ul className="list-disc list-inside space-y-1">
          <li><strong className="text-foreground">b²−4ac &gt; 0</strong>: Two distinct real roots → exponential DE solutions</li>
          <li><strong className="text-foreground">b²−4ac = 0</strong>: One repeated root → exponential with polynomial factor</li>
          <li><strong className="text-foreground">b²−4ac &lt; 0</strong>: Complex conjugate roots → oscillatory DE solutions</li>
        </ul>
        <p>In physics, negative discriminants correspond to underdamped systems (oscillations), zero to critically damped, and positive to overdamped systems.</p>
      </div>
    }
    faqItems={[
      { question: "What is b²−4ac called?", answer: "It's called the discriminant. It determines the number and type of solutions to a quadratic equation." },
      { question: "What happens when b²−4ac is negative?", answer: "When b²−4ac < 0, the square root of a negative number gives complex numbers. The roots are complex conjugates: x = (−b ± i√|Δ|) / 2a." },
      { question: "Why is b²−4ac important in differential equations?", answer: "The characteristic equation of a second-order ODE is quadratic. Its discriminant determines whether solutions are exponential, polynomial-exponential, or oscillatory." },
    ]}
    relatedLinks={[
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      { label: "Find the Discriminant Example", href: "/differential-equation-calculator/examples/find-discriminant" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
    ]}
  />
);

export default B24acDiscriminantPage;
