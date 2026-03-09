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
        <p>The expression <strong className="text-foreground">b²−4ac</strong> is the discriminant of the quadratic formula. It appears under the square root in x = (−b ± √(b²−4ac)) / 2a. The sign of this expression completely determines the behavior of the quadratic's solutions without requiring you to compute the full answer.</p>
        <p>Its sign determines root behavior:</p>
        <ul className="list-disc list-inside space-y-1">
          <li><strong className="text-foreground">b²−4ac &gt; 0</strong>: Two distinct real roots → exponential DE solutions (overdamped)</li>
          <li><strong className="text-foreground">b²−4ac = 0</strong>: One repeated root → exponential with polynomial factor (critically damped)</li>
          <li><strong className="text-foreground">b²−4ac &lt; 0</strong>: Complex conjugate roots → oscillatory DE solutions (underdamped)</li>
        </ul>
        <p>In physics, these three cases correspond to real physical phenomena. A negative discriminant corresponds to <strong className="text-foreground">underdamped systems</strong> that oscillate (like a lightly damped pendulum), zero corresponds to <strong className="text-foreground">critically damped systems</strong> that return to equilibrium as fast as possible without oscillating, and positive corresponds to <strong className="text-foreground">overdamped systems</strong> that return to equilibrium slowly without oscillating.</p>
        <p>The magnitude of the discriminant also carries information. A large positive Δ means widely separated roots (strongly overdamped), while a small positive Δ means closely spaced roots (nearly critically damped). A large negative Δ means high-frequency oscillation, while a small negative Δ means slow oscillation. This quantitative interpretation makes b²−4ac a powerful diagnostic tool.</p>
      </div>
    }
    detailedTheory="The discriminant b²−4ac is arguably the most important single number in elementary algebra and its applications to differential equations. Its mathematical significance stems from the fact that it equals (r₁ − r₂)² · a², where r₁ and r₂ are the roots. This identity reveals that the discriminant measures the 'separation' between roots: when the roots coincide, their difference is zero, so Δ = 0. When the roots are real and distinct, (r₁ − r₂)² > 0, so Δ > 0. When the roots are complex conjugates α ± βi, their difference is ±2βi, and (2βi)² = −4β² < 0, so Δ < 0. This elegant relationship between root separation and discriminant sign extends to higher-degree polynomials through the concept of the resultant. For a general polynomial p(x) of degree n with roots r₁, ..., rₙ, the discriminant is Δ = aₙ^(2n−2) · ∏ᵢ<ⱼ (rᵢ − rⱼ)², which is always a polynomial expression in the coefficients. The discriminant vanishes if and only if the polynomial has a repeated root, which geometrically means the curve y = p(x) is tangent to the x-axis. In differential Galois theory, the discriminant of the characteristic equation determines the Picard-Vessiot extension of the differential field, classifying the algebraic structure of the solution space. The three cases (split, ramified, inert) correspond precisely to the three discriminant signs and mirror the behavior of prime ideals in algebraic number theory — a deep structural parallel between algebra and analysis."
    commonMistakes={[
      "Using b² + 4ac instead of b² − 4ac: the subtraction is critical and changes the result completely.",
      "Squaring a negative b incorrectly: (−6)² = 36, not −36. The square of any real number is non-negative.",
      "Forgetting the factor of 4: computing b² − ac instead of b² − 4ac will give wrong results.",
      "Misinterpreting Δ < 0 as 'no solutions': there are always 2 solutions (over ℂ), they're just complex when Δ < 0.",
      "Not recognizing the DE connection: when solving y'' + by' + cy = 0, the discriminant of r² + br + c = 0 determines the entire solution type.",
      "Confusing the discriminant with the determinant: the discriminant is b²−4ac for quadratics, while the determinant is ad−bc for 2×2 matrices — different concepts entirely."
    ]}
    proTips={[
      "Use b²−4ac as a quick classifier before solving: it tells you the root type in one computation, saving time on exams.",
      "For the DE y'' + 2y' + 5y = 0, the discriminant 4 − 20 = −16 < 0 immediately tells you the solution involves sine and cosine (oscillation).",
      "When b is even (b = 2k), simplify: Δ = 4k² − 4ac = 4(k² − ac). Work with k² − ac for faster mental arithmetic.",
      "The complex roots α ± βi can be read directly: α = −b/(2a) and β = √|Δ|/(2a). No need to re-derive each time.",
      "In physics, relate the discriminant to the damping ratio: ζ = b/(2√(ac)). When ζ < 1 (Δ < 0), the system oscillates; ζ = 1 (Δ = 0) is critical; ζ > 1 (Δ > 0) is overdamped.",
      "For quick graphing: |Δ|/(4a) gives the distance from the vertex to the x-axis, and sgn(Δ) tells if the parabola crosses or misses it."
    ]}
    realWorldApplications="The discriminant b²−4ac is used daily by engineers, physicists, and scientists across numerous fields. In mechanical engineering, the damping characteristics of suspension systems (car suspensions, building shock absorbers, seismic isolators) are determined by the discriminant of the system's characteristic equation. Engineers specifically design for Δ = 0 (critical damping) in door closers and instrument needles to achieve the fastest return to equilibrium without oscillation. In electrical engineering, RLC circuit analysis relies on the discriminant to predict whether current oscillates (underdamped, Δ < 0), decays monotonically (overdamped, Δ > 0), or decays at the optimal rate (critically damped, Δ = 0). Radio receivers are designed near critical damping for optimal frequency response. In aerospace, the pitch, roll, and yaw dynamics of aircraft are modeled as second-order systems whose discriminants determine stability modes. A negative discriminant in the short-period mode indicates an oscillatory (phugoid) response. In chemical kinetics, competing parallel reactions with quadratic rate expressions use the discriminant to determine whether equilibrium is reached via monotonic or oscillatory concentration changes. In population dynamics, predator-prey models linearized around equilibrium points produce characteristic equations whose discriminants determine whether populations oscillate or stabilize monotonically."
    faqItems={[
      { question: "What is b²−4ac called?", answer: "It's called the discriminant. It determines the number and type of solutions to a quadratic equation ax² + bx + c = 0." },
      { question: "What happens when b²−4ac is negative?", answer: "When b²−4ac < 0, the square root of a negative number gives complex numbers. The roots are complex conjugates: x = (−b ± i√|Δ|) / 2a." },
      { question: "Why is b²−4ac important in differential equations?", answer: "The characteristic equation of a second-order ODE is quadratic. Its discriminant determines whether solutions are exponential, polynomial-exponential, or oscillatory." },
      { question: "How is b²−4ac related to the graph of a parabola?", answer: "It determines the number of x-intercepts: Δ > 0 means 2 intercepts, Δ = 0 means the parabola touches the axis (1 point), Δ < 0 means no x-intercepts." },
      { question: "Can b²−4ac be used for non-quadratic equations?", answer: "The b²−4ac formula is specific to quadratics. Higher-degree polynomials have more complex discriminant formulas, but the concept of discriminant generalizes." },
      { question: "What physical quantity does b²−4ac relate to?", answer: "In damped oscillators, Δ relates to the damping ratio ζ = b/(2√(ac)). Δ < 0 means underdamped oscillation, Δ = 0 is critical damping, Δ > 0 is overdamped." },
    ]}
    additionalExamples={[
      { equation: "x² − 6x + 9 = 0", answer: "Δ = 36 − 36 = 0 → Repeated root x = 3", note: "Perfect square trinomial (x − 3)² = 0. Critical damping in DEs." },
      { equation: "x² − 5x + 2 = 0", answer: "Δ = 25 − 8 = 17 → Two irrational roots", note: "Δ > 0 but not a perfect square: roots are (5 ± √17)/2." },
      { equation: "2x² + 3x + 4 = 0", answer: "Δ = 9 − 32 = −23 → Complex roots", note: "Δ < 0: roots are (−3 ± i√23)/4. Oscillatory in DE context." },
      { equation: "x² − 4x − 5 = 0", answer: "Δ = 16 + 20 = 36 → Two rational roots x = 5, −1", note: "Δ = 36 is a perfect square: factors as (x − 5)(x + 1)." },
    ]}
    relatedLinks={[
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      { label: "Find the Discriminant Example", href: "/differential-equation-calculator/examples/find-discriminant" },
      { label: "Quadratic Discriminant Example", href: "/differential-equation-calculator/examples/quadratic-discriminant" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
    ]}
  />
);

export default B24acDiscriminantPage;
