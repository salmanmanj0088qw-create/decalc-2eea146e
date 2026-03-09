import ProgrammaticSolverTemplate from "@/components/templates/ProgrammaticSolverTemplate";

const QuadraticPolynomialPage = () => (
  <ProgrammaticSolverTemplate
    seoTitle="Quadratic Polynomial — Definition, Examples & Solutions"
    seoDescription="Learn what a quadratic polynomial is, how to solve it, and see worked examples. Understand the connection to differential equations."
    canonicalPath="/differential-equation-calculator/solve/quadratic-polynomial/"
    h1="Quadratic Polynomial"
    subtitle="Understand quadratic polynomials, their properties, and how to solve them step by step."
    exampleEquation="f(x) = x² − 7x + 12"
    exampleDescription="Factor and find the roots of the quadratic polynomial x² − 7x + 12."
    steps={[
      { number: 1, title: "Identify as quadratic", content: "Degree 2 polynomial in standard form ax² + bx + c.", result: "a = 1, b = −7, c = 12" },
      { number: 2, title: "Factor", content: "Find two numbers that multiply to 12 and add to −7: −3 and −4.", result: "(x − 3)(x − 4) = 0" },
      { number: 3, title: "Find roots", content: "Set each factor to zero and solve.", result: "x = 3 and x = 4" },
      { number: 4, title: "Verify", content: "Check: (3)² − 7(3) + 12 = 9 − 21 + 12 = 0 ✓ and (4)² − 7(4) + 12 = 16 − 28 + 12 = 0 ✓.", result: "Both roots verified" },
    ]}
    finalAnswer="x² − 7x + 12 = (x − 3)(x − 4), roots: x = 3, x = 4"
    explanationTitle="What Is a Quadratic Polynomial?"
    explanationContent={
      <div className="space-y-3">
        <p>A <strong className="text-foreground">quadratic polynomial</strong> is a second-degree polynomial of the form ax² + bx + c where a ≠ 0. It represents a parabola when graphed — opening upward if a &gt; 0 and downward if a &lt; 0. The vertex of the parabola is at x = −b/(2a), and the axis of symmetry is the vertical line x = −b/(2a).</p>
        <p>Quadratic polynomials can be solved (their roots found) using three main methods: <strong className="text-foreground">factoring</strong> (when the roots are rational), the <strong className="text-foreground">quadratic formula</strong> x = (−b ± √(b²−4ac))/(2a) (always works), or <strong className="text-foreground">completing the square</strong> (which also derives the quadratic formula). The discriminant Δ = b²−4ac determines the nature of the roots: positive for two distinct real roots, zero for one repeated root, and negative for two complex conjugate roots.</p>
        <p>Quadratic polynomials are central to <strong className="text-foreground">differential equations</strong> because the characteristic equation of any second-order linear ODE with constant coefficients is always a quadratic polynomial. For example, the ODE y'' + by' + cy = 0 has characteristic equation r² + br + c = 0, and the roots of this quadratic determine the entire solution structure.</p>
        <p>The three solution types correspond to physical behaviors: two distinct real roots produce overdamped motion, a repeated root gives critically damped motion, and complex roots yield oscillatory (underdamped) motion. This connection makes quadratic polynomials indispensable in physics, engineering, and applied mathematics.</p>
      </div>
    }
    detailedTheory="Quadratic polynomials have been studied for over 4,000 years, making them among the oldest mathematical objects with formal solutions. Babylonian mathematicians around 2000 BCE solved quadratic equations using geometric methods equivalent to completing the square. The general quadratic formula as we know it was developed by Indian mathematicians, notably Brahmagupta (628 CE), who provided explicit formulas for both positive and negative roots. The algebraic theory of quadratic polynomials is intimately connected to the structure of the real and complex number systems. Over the reals, a quadratic may have 0, 1, or 2 roots, but the Fundamental Theorem of Algebra guarantees that every quadratic has exactly 2 roots (counting multiplicity) over the complex numbers. This completeness of ℂ is what makes complex analysis so powerful. The factored form f(x) = a(x − r₁)(x − r₂) reveals the roots directly and connects to Vieta's formulas: r₁ + r₂ = −b/a (sum of roots) and r₁ · r₂ = c/a (product of roots). These relationships provide a way to check solutions and construct quadratics with desired roots. In linear algebra, quadratic polynomials appear as the characteristic polynomial of 2×2 matrices: det(A − λI) = λ² − tr(A)λ + det(A). The eigenvalues of the matrix are the roots of this polynomial, connecting quadratic theory to matrix diagonalization, stability analysis, and principal component analysis. In optimization, the quadratic function f(x) = ax² + bx + c has a unique extremum (minimum if a > 0, maximum if a < 0) at x = −b/(2a), with extreme value f(−b/(2a)) = c − b²/(4a). This simple optimization result extends to quadratic programming in higher dimensions and forms the basis of Newton's method for optimization."
    commonMistakes={[
      "Forgetting the condition a ≠ 0: if a = 0, the polynomial is linear (degree 1), not quadratic.",
      "Sign errors in Vieta's formulas: the sum of roots is −b/a (note the negative), not b/a.",
      "Factoring incorrectly: not checking that the factors multiply back to the original polynomial.",
      "Assuming all quadratics can be factored over integers: many require the quadratic formula or have irrational/complex roots.",
      "Confusing the vertex form a(x−h)² + k with the factored form a(x−r₁)(x−r₂) — they serve different purposes.",
      "Dropping the leading coefficient a when factoring: if a ≠ 1, you must account for it in the factorization."
    ]}
    proTips={[
      "Use Vieta's formulas for quick verification: if x² − 7x + 12 = 0 has roots 3 and 4, then 3 + 4 = 7 = −(−7)/1 ✓ and 3 × 4 = 12 = 12/1 ✓.",
      "For characteristic equations in DEs, the discriminant tells you the solution type immediately without solving: Δ > 0 → exponential, Δ = 0 → repeated, Δ < 0 → oscillatory.",
      "Complete the square to find the vertex: x² − 7x + 12 = (x − 7/2)² − 49/4 + 12 = (x − 3.5)² − 0.25. Vertex at (3.5, −0.25).",
      "The quadratic formula always works — use it as a fallback when factoring isn't obvious within 30 seconds.",
      "Recognize perfect square trinomials: x² ± 2bx + b² = (x ± b)². These correspond to repeated roots in DEs (critically damped).",
      "In graphing, the parabola's width is controlled by |a|: larger |a| means narrower parabola, smaller |a| means wider."
    ]}
    realWorldApplications="Quadratic polynomials model a vast range of real-world phenomena. In physics, projectile motion follows a parabolic trajectory described by h(t) = −½gt² + v₀t + h₀, where the roots give the times when the projectile is at ground level. Finding these roots answers the practical question 'when does the ball hit the ground?' In engineering, the characteristic equation of a second-order system (like a mass-spring-damper) is a quadratic whose roots determine stability: negative real parts mean stable, positive mean unstable, and purely imaginary roots mean sustained oscillation. Circuit analysis uses quadratic characteristic equations for RLC circuits, where the roots determine whether the circuit is overdamped, critically damped, or underdamped. In economics, profit functions P(x) = −ax² + bx − c (where x is quantity produced) are quadratic, and the vertex gives the profit-maximizing production level. The break-even points are the roots of P(x) = 0. In statistics, the method of least squares for fitting a parabola to data points minimizes a sum of squared residuals, producing a quadratic regression model. In computer graphics, quadratic Bézier curves use quadratic polynomials for smooth curve interpolation, essential in font rendering and animation paths. Even in biology, dose-response curves and allometric scaling relationships often involve quadratic models when the relationship between variables is nonlinear but not exponential."
    faqItems={[
      { question: "What is a quadratic polynomial?", answer: "A polynomial of degree 2, written as ax² + bx + c where a ≠ 0. It's also called a second-degree polynomial." },
      { question: "How do you solve a quadratic polynomial?", answer: "Factor it, use the quadratic formula x = (−b ± √(b²−4ac))/2a, or complete the square." },
      { question: "How are quadratic polynomials used in differential equations?", answer: "The characteristic equation of a second-order linear ODE is a quadratic. Its roots determine the form of the general solution: exponential, repeated, or oscillatory." },
      { question: "What are Vieta's formulas for quadratics?", answer: "For ax² + bx + c = 0 with roots r₁, r₂: sum r₁ + r₂ = −b/a and product r₁ · r₂ = c/a. Useful for checking solutions." },
      { question: "What is the vertex of a quadratic?", answer: "The vertex is the minimum or maximum point, located at x = −b/(2a) with y-value f(−b/(2a)). It's the turning point of the parabola." },
      { question: "Can a quadratic have no real roots?", answer: "Yes — when the discriminant b²−4ac < 0, the roots are complex conjugates a ± bi. The parabola doesn't cross the x-axis." },
    ]}
    additionalExamples={[
      { equation: "x² + 5x + 6 = 0", answer: "x = −2, x = −3", note: "Factors as (x + 2)(x + 3) = 0. Sum of roots = −5, product = 6." },
      { equation: "2x² − 8x + 6 = 0", answer: "x = 1, x = 3", note: "Divide by 2 first: x² − 4x + 3 = (x − 1)(x − 3) = 0." },
      { equation: "x² + 4 = 0", answer: "x = ±2i", note: "No real roots (Δ = −16). Complex roots from √(−4) = 2i." },
      { equation: "x² − 6x + 9 = 0", answer: "x = 3 (double root)", note: "Perfect square: (x − 3)² = 0. Discriminant Δ = 0." },
    ]}
    relatedLinks={[
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Second Degree Polynomial", href: "/differential-equation-calculator/solve/second-degree-polynomial" },
      { label: "How to Find the Discriminant", href: "/differential-equation-calculator/tutorials/how-to-find-discriminant" },
    ]}
  />
);

export default QuadraticPolynomialPage;
