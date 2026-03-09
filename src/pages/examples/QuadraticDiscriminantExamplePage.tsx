import ExamplePageTemplate from "@/components/templates/ExamplePageTemplate";

const QuadraticDiscriminantExamplePage = () => (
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
        <p>The discriminant <strong className="text-foreground">Δ = b² − 4ac</strong> is the key to understanding the nature of quadratic equation solutions without fully solving the equation. It provides a classification of roots based on a single computation.</p>
        <p>In the context of <strong className="text-foreground">differential equations</strong>, the discriminant appears when solving the characteristic equation of second-order linear ODEs with constant coefficients. The characteristic equation r² + br + c = 0 determines whether the solution involves real exponentials (Δ &gt; 0), repeated roots with polynomial factors (Δ = 0), or oscillatory complex behavior (Δ &lt; 0).</p>
        <p>For this example, Δ = 12 is positive but not a perfect square. This means the roots are real, distinct, and irrational (involving √3). In a differential equations context, this would correspond to an <strong className="text-foreground">overdamped system</strong> with two distinct exponential decay rates.</p>
        <p>This connection between algebra and differential equations makes the discriminant one of the most important concepts in applied mathematics. A single computation — b² − 4ac — reveals whether a physical system oscillates, decays monotonically, or sits at the boundary between these behaviors.</p>
      </div>
    }
    detailedTheory="The quadratic discriminant connects elementary algebra to the deepest parts of modern mathematics. At its core, Δ = b² − 4ac measures the squared distance between the roots of a quadratic: if the roots are r₁ and r₂, then Δ = a²(r₁ − r₂)². This identity shows that Δ = 0 precisely when the roots coincide. The discriminant also determines the factorization properties of the polynomial over various number fields. Over ℚ (the rationals), the polynomial factors into linear factors if and only if Δ is a perfect square of a rational number. Over ℝ (the reals), it factors if and only if Δ ≥ 0. Over ℂ (the complex numbers), it always factors — this is a consequence of the Fundamental Theorem of Algebra. In number theory, the discriminant of a quadratic form ax² + bxy + cy² is defined as Δ = b² − 4ac, identical to the polynomial discriminant. This quantity determines the equivalence class of the quadratic form under SL₂(ℤ) transformations and is central to Gauss's theory of binary quadratic forms, class field theory, and the classification of quadratic number fields. The discriminant also appears in algebraic geometry through the concept of the discriminant variety. For a family of quadratics parameterized by (a, b, c) ∈ ℝ³, the discriminant locus {b² − 4ac = 0} is a cone in parameter space that separates regions of different root behavior. This surface is a fundamental example of a bifurcation set in singularity theory and catastrophe theory. In the theory of modular forms, discriminant functions play a central role: the modular discriminant Δ(τ) = η(τ)²⁴ (where η is the Dedekind eta function) is the unique normalized cusp form of weight 12 for SL₂(ℤ), connecting the humble quadratic discriminant to the rich world of automorphic forms and the Langlands program."
    commonMistakes={[
      "Computing (−6)² as −36 instead of 36: remember, squaring a negative number always gives a positive result.",
      "Forgetting the factor of 4 in 4ac: computing b² − ac = 36 − 6 = 30 instead of b² − 4ac = 36 − 24 = 12.",
      "Misidentifying the coefficients when the equation isn't in standard form: always rearrange to ax² + bx + c = 0 first.",
      "Interpreting a positive non-square discriminant as rational roots: Δ = 12 > 0 means real roots, but since 12 isn't a perfect square, the roots are irrational.",
      "Applying the discriminant to non-quadratic equations: the b²−4ac formula is specific to degree-2 polynomials.",
      "Not simplifying √Δ: leaving √12 instead of simplifying to 2√3, which leads to cleaner final answers."
    ]}
    proTips={[
      "Simplify √Δ before substituting into the quadratic formula: √12 = 2√3 makes the arithmetic much cleaner.",
      "Check if Δ is a perfect square to decide the method: perfect square → factor; non-perfect square → quadratic formula.",
      "Use Δ as a quick multiple-choice eliminator on exams: compute Δ to determine the number and type of roots, then match with answer choices.",
      "For the characteristic equation in DEs, Δ directly determines the solution form — memorize the three cases to save time.",
      "When b is even, use the 'reduced' discriminant Δ' = (b/2)² − ac = b²/4 − ac for simpler arithmetic. The roots become x = (−b/2 ± √Δ')/a.",
      "Verify your answer using Vieta's: roots should sum to −b/a = 2 and multiply to c/a = 2/3. Check: 1.577 + 0.423 ≈ 2 ✓ and 1.577 × 0.423 ≈ 0.667 ✓."
    ]}
    realWorldApplications="The quadratic discriminant finds practical application across all fields that use second-order mathematical models. In civil engineering, the natural frequency and damping ratio of a building's response to earthquakes are determined by the discriminant of the structure's characteristic equation. Engineers design buildings to have specific discriminant values that prevent resonance with typical earthquake frequencies. In pharmacokinetics, two-compartment drug distribution models produce characteristic equations whose discriminants determine whether drug concentration oscillates between compartments or equilibrates monotonically — critical information for dosing schedules. In orbital mechanics, the trajectory classification (elliptical, parabolic, or hyperbolic) of a satellite or comet is determined by an expression analogous to the discriminant, with the vis-viva equation serving as the underlying quadratic. In signal processing, the poles of a second-order digital filter are found from a quadratic characteristic equation; the discriminant determines whether the filter produces ringing (Δ < 0) or smooth response (Δ > 0). In game theory, Nash equilibria in two-player games often require solving quadratic equations, and the discriminant determines whether pure-strategy or mixed-strategy equilibria exist. Even in computer graphics, anti-aliasing algorithms use the discriminant of quadratic intersection equations to determine pixel coverage fractions for smooth rendering of curved shapes."
    faqItems={[
      { question: "What is the discriminant of a quadratic equation?", answer: "The discriminant is b² − 4ac, the expression under the square root in the quadratic formula. It tells you the nature and number of roots." },
      { question: "How does the discriminant relate to differential equations?", answer: "When solving second-order linear ODEs, you form a characteristic equation (a quadratic). Its discriminant determines whether solutions are real exponentials, repeated, or complex oscillatory." },
      { question: "What if b² − 4ac is a perfect square?", answer: "If the discriminant is a positive perfect square, the roots are rational numbers, making the quadratic factorable over the rationals." },
      { question: "What does Δ = 12 mean for the roots?", answer: "Δ = 12 > 0 means two distinct real roots. Since 12 is not a perfect square, the roots involve √3 and are irrational." },
      { question: "How do you simplify roots when Δ isn't a perfect square?", answer: "Factor out the largest perfect square: √12 = √(4·3) = 2√3. Then substitute into the quadratic formula for the simplest form." },
      { question: "Can the discriminant be zero?", answer: "Yes — Δ = 0 means the quadratic has exactly one root (a double root). The parabola is tangent to the x-axis. Example: x² − 6x + 9 = 0 has Δ = 0." },
    ]}
    additionalExamples={[
      { equation: "x² + 4x + 4 = 0", answer: "Δ = 16 − 16 = 0 → Double root x = −2", note: "Perfect square trinomial: (x + 2)² = 0." },
      { equation: "2x² + 5x − 3 = 0", answer: "Δ = 25 + 24 = 49 → Rational roots x = 1/2, −3", note: "Δ = 49 is a perfect square, so the quadratic factors: (2x − 1)(x + 3)." },
      { equation: "x² + x + 1 = 0", answer: "Δ = 1 − 4 = −3 → Complex roots (−1 ± i√3)/2", note: "These are the primitive cube roots of unity." },
      { equation: "5x² − 2x − 1 = 0", answer: "Δ = 4 + 20 = 24 → Irrational roots (2 ± 2√6)/10", note: "Δ = 24 is not a perfect square: simplify √24 = 2√6." },
    ]}
    relatedLinks={[
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "b²−4ac Explained", href: "/differential-equation-calculator/examples/b2-4ac-discriminant" },
      { label: "Find the Discriminant", href: "/differential-equation-calculator/examples/find-discriminant" },
    ]}
  />
);

export default QuadraticDiscriminantExamplePage;
