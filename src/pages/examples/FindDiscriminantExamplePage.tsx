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
        <p>To <strong className="text-foreground">find the discriminant</strong>, identify the coefficients a, b, c from the quadratic equation ax² + bx + c = 0, then compute <strong className="text-foreground">Δ = b² − 4ac</strong>. This single number tells you everything about the nature of the roots without solving the equation completely.</p>
        <p>The value of Δ acts as a root classifier: <strong className="text-foreground">positive</strong> means two distinct real roots, <strong className="text-foreground">zero</strong> means one repeated root, and <strong className="text-foreground">negative</strong> means two complex conjugate roots. When Δ is a perfect square, the roots are rational numbers, meaning the quadratic can be factored over the rationals.</p>
        <p>In differential equations, finding the discriminant of the characteristic equation is the <strong className="text-foreground">first step</strong> in determining the general solution of a second-order linear ODE. The characteristic equation ar² + br + c = 0 has discriminant Δ = b² − 4ac, and the three cases (Δ &gt; 0, Δ = 0, Δ &lt; 0) correspond to three fundamentally different solution structures: distinct exponentials, repeated exponentials with polynomial factors, and oscillatory (sinusoidal) solutions.</p>
        <p>The discriminant also has a geometric interpretation: |Δ|/(4a²) gives the distance from the vertex of the parabola to the x-axis. When Δ = 0, the vertex sits exactly on the x-axis, which is why there's exactly one root (a tangent point).</p>
      </div>
    }
    detailedTheory="The discriminant Δ = b² − 4ac derives its name from the Latin 'discriminare' meaning 'to distinguish,' because it distinguishes between the three possible root configurations of a quadratic equation. Historically, the concept was formalized in the work of James Joseph Sylvester in the 19th century, though the underlying computation was known to Renaissance mathematicians like Girolamo Cardano. The discriminant appears naturally from the quadratic formula x = (−b ± √(b²−4ac))/(2a). The expression under the square root is b² − 4ac, and the nature of the square root operation determines the root type: the square root of a positive number is real, of zero is zero, and of a negative number is imaginary. This trichotomy is the essence of the discriminant's classifying power. In higher mathematics, the discriminant generalizes to polynomials of any degree. For a polynomial p(x) = aₙxⁿ + ... + a₁x + a₀, the discriminant is defined as Δ = (−1)^(n(n−1)/2) · (1/aₙ) · Res(p, p'), where Res denotes the resultant of p and its derivative p'. For quadratics, this formula reduces to b² − 4ac. For cubics, the discriminant is Δ = 18abcd − 4b³d + b²c² − 4ac³ − 27a²d² (for ax³ + bx² + cx + d). The discriminant is zero if and only if the polynomial has a repeated root, which geometrically means the curve is tangent to the x-axis. In algebraic geometry, the discriminant locus — the set of parameter values where the discriminant vanishes — defines a hypersurface in parameter space that separates regions of qualitatively different root behavior. In number theory, the discriminant of a quadratic number field ℚ(√d) determines the ring of integers and the ramification behavior of primes, connecting elementary algebra to deep arithmetic structures."
    commonMistakes={[
      "Confusing the formula: using b² + 4ac instead of b² − 4ac — the subtraction is critical.",
      "Sign errors with negative coefficients: when b is negative, b² is still positive. For b = −6, b² = 36, not −36.",
      "Forgetting to multiply by 4: computing b² − ac instead of b² − 4ac — the factor of 4 is essential.",
      "Misidentifying coefficients: reading a, b, c from the wrong form. The equation must be in standard form ax² + bx + c = 0.",
      "Interpreting Δ = 0 as 'no solution': Δ = 0 means one repeated root, not zero roots.",
      "Not recognizing perfect square discriminants: when Δ is a perfect square (like 49, 16, 0), the roots are rational, enabling factoring."
    ]}
    proTips={[
      "Calculate the discriminant first before choosing a solution method: if Δ is a perfect square, factoring is fastest; if not, use the quadratic formula.",
      "For the characteristic equation of y'' + by' + cy = 0, the discriminant b² − 4c immediately tells you the solution type: Δ > 0 → two exponentials, Δ = 0 → repeated root, Δ < 0 → oscillation.",
      "Use the discriminant to count the number of x-intercepts of a parabola: Δ > 0 → two intercepts, Δ = 0 → one (tangent), Δ < 0 → none.",
      "In physics, the discriminant of the characteristic equation determines damping: Δ > 0 is overdamped, Δ = 0 is critically damped, Δ < 0 is underdamped.",
      "Remember that Δ and 4a together determine the vertex y-coordinate: y_vertex = −Δ/(4a). When Δ = 0, the vertex is on the x-axis.",
      "For quick mental math: if b is even, say b = 2k, then Δ = 4k² − 4ac = 4(k² − ac). Factor out the 4 and work with k² − ac instead."
    ]}
    realWorldApplications="Finding the discriminant is a fundamental skill that appears in virtually every branch of applied mathematics and science. In structural engineering, the stability of a structure under load is determined by the characteristic polynomial of the stiffness matrix; a zero discriminant indicates the critical buckling load. In control systems engineering, the discriminant of the characteristic equation determines the transient response: engineers designing autopilot systems, industrial controllers, and robotic actuators compute the discriminant to determine whether the system will oscillate or settle monotonically. In quantum mechanics, the energy levels of a particle in a one-dimensional potential well are found by solving transcendental equations that reduce to quadratics in certain limits; the discriminant determines whether bound states exist. In optics, the discriminant of the lens equation determines whether light rays converge to a real image or diverge. In financial mathematics, the discriminant appears when solving for break-even points in quadratic cost-revenue models, and a negative discriminant indicates no break-even point (perpetual loss or profit). In ecology, population models like the logistic equation with harvesting produce quadratic equations whose discriminant determines whether a sustainable harvest rate exists. Even in computer science, the discriminant appears in ray-tracing algorithms for rendering 3D graphics: when tracing a ray against a sphere, the intersection equation is quadratic, and its discriminant determines whether the ray hits the sphere (Δ ≥ 0) or misses (Δ < 0)."
    faqItems={[
      { question: "How do you find the discriminant?", answer: "Use the formula Δ = b² − 4ac. Identify a, b, c from your quadratic equation ax² + bx + c = 0, substitute, and simplify." },
      { question: "What does discriminant = 0 mean?", answer: "When Δ = 0, the quadratic has exactly one real root (a repeated/double root). The parabola touches the x-axis at exactly one point." },
      { question: "Is the discriminant always b²−4ac?", answer: "For quadratic equations (degree 2), yes. Higher-degree polynomials have more complex discriminant formulas involving resultants." },
      { question: "What is the discriminant of x² + 1 = 0?", answer: "Δ = 0² − 4(1)(1) = −4. Since Δ < 0, the roots are complex: x = ±i." },
      { question: "Can the discriminant be a fraction?", answer: "Yes — if the coefficients are fractions or produce a fractional result. For example, (1/2)x² + x + 1 = 0 has Δ = 1 − 2 = −1." },
      { question: "How does the discriminant relate to the quadratic formula?", answer: "The discriminant is the expression under the square root in the quadratic formula: x = (−b ± √Δ)/(2a). It determines whether √Δ is real, zero, or imaginary." },
    ]}
    additionalExamples={[
      { equation: "x² − 5x + 6 = 0", answer: "Δ = 25 − 24 = 1 → Two distinct rational roots (x = 2, 3)", note: "Perfect square discriminant means the quadratic factors over ℚ." },
      { equation: "x² + 2x + 5 = 0", answer: "Δ = 4 − 20 = −16 → Complex roots (x = −1 ± 2i)", note: "Negative discriminant means no real x-intercepts." },
      { equation: "9x² − 12x + 4 = 0", answer: "Δ = 144 − 144 = 0 → Repeated root (x = 2/3)", note: "Zero discriminant: perfect square trinomial (3x − 2)² = 0." },
      { equation: "x² − 2x − 3 = 0", answer: "Δ = 4 + 12 = 16 → Two distinct rational roots (x = 3, −1)", note: "Δ = 16 is a perfect square, so roots are integers." },
    ]}
    relatedLinks={[
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      { label: "Quadratic Discriminant Example", href: "/differential-equation-calculator/examples/quadratic-discriminant" },
      { label: "b²−4ac Discriminant", href: "/differential-equation-calculator/examples/b2-4ac-discriminant" },
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
    ]}
  />
);

export default FindDiscriminantExamplePage;
