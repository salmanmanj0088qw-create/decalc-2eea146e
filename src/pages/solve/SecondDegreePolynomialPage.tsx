import ProgrammaticSolverTemplate from "@/components/templates/ProgrammaticSolverTemplate";

const SecondDegreePolynomialPage = () => (
  <ProgrammaticSolverTemplate
    seoTitle="Second Degree Polynomial — How to Solve & Examples"
    seoDescription="Learn about second degree polynomials (quadratics). See how to find roots, graph them, and their role in differential equations."
    canonicalPath="/differential-equation-calculator/solve/second-degree-polynomial/"
    h1="Second Degree Polynomial"
    subtitle="Everything you need to know about second degree polynomials and how to solve them."
    exampleEquation="2x² + 3x − 5 = 0"
    exampleDescription="Solve the second degree polynomial 2x² + 3x − 5 = 0."
    steps={[
      { number: 1, title: "Identify coefficients", content: "a = 2, b = 3, c = −5.", result: "a = 2, b = 3, c = −5" },
      { number: 2, title: "Compute discriminant", content: "Δ = b² − 4ac = 9 − 4(2)(−5) = 9 + 40 = 49.", result: "Δ = 49" },
      { number: 3, title: "Apply quadratic formula", content: "x = (−b ± √Δ) / (2a) = (−3 ± 7) / 4.", result: "x₁ = (−3 + 7)/4 = 1, x₂ = (−3 − 7)/4 = −5/2" },
      { number: 4, title: "Verify both roots", content: "Check x = 1: 2(1) + 3(1) − 5 = 0 ✓. Check x = −5/2: 2(25/4) + 3(−5/2) − 5 = 25/2 − 15/2 − 5 = 0 ✓.", result: "Both roots verified" },
    ]}
    finalAnswer="x = 1 and x = −5/2"
    explanationTitle="Understanding Second Degree Polynomials"
    explanationContent={
      <div className="space-y-3">
        <p>A <strong className="text-foreground">second degree polynomial</strong> (also called a quadratic) has the highest power of 2. The general form is <strong className="text-foreground">ax² + bx + c</strong> where a ≠ 0. These polynomials always graph as parabolas — smooth, symmetric U-shaped (or inverted U-shaped) curves with a single vertex.</p>
        <p>The term "second degree" refers to the highest exponent of the variable. This is equivalent to saying the polynomial has degree 2. A second degree polynomial in one variable always has exactly 2 roots when counted with multiplicity over the complex numbers, as guaranteed by the <strong className="text-foreground">Fundamental Theorem of Algebra</strong>.</p>
        <p>In differential equations, the characteristic equation of a <strong className="text-foreground">second-order linear ODE</strong> with constant coefficients is always a second degree polynomial. For the ODE ay'' + by' + cy = 0, the characteristic equation ar² + br + c = 0 is a second degree polynomial in r. The roots of this polynomial completely determine the form of the general solution.</p>
        <p>The three possible root configurations — two distinct real roots, one repeated root, or two complex conjugate roots — correspond to three fundamentally different solution types: overdamped exponential decay, critically damped decay, and underdamped oscillation. This classification is essential in physics and engineering for analyzing mechanical vibrations, electrical circuits, and control systems.</p>
      </div>
    }
    detailedTheory="The theory of second degree polynomials extends far beyond simple root-finding. The discriminant Δ = b²−4ac serves as a complete classifier: it determines not only the number and type of roots but also the geometric properties of the associated parabola. When Δ > 0, the parabola crosses the x-axis at two distinct points; when Δ = 0, it touches the x-axis at exactly one point (the vertex); when Δ < 0, it doesn't intersect the x-axis at all. The vertex form a(x−h)² + k, obtained by completing the square, reveals the parabola's vertex at (h, k) and shows that every parabola is a translation and scaling of the basic parabola y = x². This transformation perspective connects quadratic theory to the broader framework of conic sections. A parabola is one of the four conic sections (along with circle, ellipse, and hyperbola), defined as the locus of points equidistant from a focus and a directrix. In the theory of equations, Vieta's formulas provide elegant relationships between roots and coefficients: for ax² + bx + c = 0 with roots r₁ and r₂, we have r₁ + r₂ = −b/a and r₁ · r₂ = c/a. These formulas, named after François Viète (1540–1603), allow reconstruction of the polynomial from its roots and provide quick verification checks. The resolvent cubic of a quartic equation reduces to a second degree polynomial in special cases, showing how quadratic theory serves as a building block for higher-degree polynomial solving. In Galois theory, the solvability of a quadratic by radicals (the quadratic formula) is guaranteed because the Galois group of any quadratic extension is ℤ₂, which is always solvable. This group-theoretic perspective explains why quadratics (and cubics and quartics) have radical solutions while general quintics do not — the celebrated Abel-Ruffini theorem."
    commonMistakes={[
      "Confusing 'second degree' with 'two terms': a second degree polynomial can have 1, 2, or 3 terms (e.g., x², x² + 3, or x² + 5x + 6).",
      "Forgetting that a must be nonzero: if the x² coefficient is zero, the polynomial is first degree (linear), not second degree.",
      "Sign errors in the quadratic formula: the formula is (−b ± √(b²−4ac))/(2a) — note the minus sign before b and the 2a denominator applies to the entire expression.",
      "Dividing only the first term by 2a: a common error is computing −b/(2a) ± √(b²−4ac) instead of (−b ± √(b²−4ac))/(2a).",
      "Not simplifying the discriminant before taking the square root: computing √(b²−4ac) with unsimplified values under the radical leads to errors.",
      "Assuming the discriminant must be a perfect square: the discriminant can be any real number — irrational discriminants produce irrational roots, which are perfectly valid."
    ]}
    proTips={[
      "When the leading coefficient a ≠ 1, divide the entire equation by a first to simplify: x² + (b/a)x + (c/a) = 0 is often easier to work with.",
      "Check your roots using Vieta's formulas: roots should sum to −b/a and multiply to c/a. For 2x² + 3x − 5: sum = 1 + (−5/2) = −3/2 = −3/2 ✓, product = 1·(−5/2) = −5/2 ✓.",
      "If Δ is a perfect square, the roots are rational and the polynomial factors over ℚ — try factoring before using the formula.",
      "For characteristic equations in DEs, memorize the three solution forms: distinct real roots → C₁eʳ¹ˣ + C₂eʳ²ˣ, repeated root → (C₁ + C₂x)eʳˣ, complex α ± βi → eᵅˣ(C₁cos βx + C₂sin βx).",
      "The sum of roots −b/a gives the axis of symmetry x = −b/(2a) (dividing by 2 since the axis passes through the midpoint of the roots).",
      "In applications, always interpret roots in context: negative time values, imaginary lengths, or unreasonably large quantities may indicate extraneous solutions."
    ]}
    realWorldApplications="Second degree polynomials model an extraordinary range of physical phenomena. The most classic example is projectile motion: the height h(t) = −½gt² + v₀t + h₀ is a second degree polynomial in time, and its roots give the launch and landing times. Engineers designing bridges, arches, and satellite dishes use parabolic curves because parabolas have the unique reflective property that parallel rays hitting the surface are all focused to a single point (the focus). This property makes parabolic reflectors optimal for telescopes, radar dishes, and solar concentrators. In structural engineering, parabolic arches distribute weight efficiently, which is why many bridges (like suspension bridges) have parabolic cable profiles. In economics, quadratic cost functions C(x) = ax² + bx + c model increasing marginal costs, and the profit-maximizing output occurs at the vertex of the profit parabola. In control systems, the characteristic polynomial of a second-order system is a second degree polynomial whose roots (poles) determine stability: both roots in the left half-plane mean stable, on the imaginary axis means marginally stable, and in the right half-plane means unstable. In statistics, the chi-squared distribution (used in hypothesis testing) and the normal distribution's exponent both involve quadratic expressions. Even in sports analytics, the optimal launch angle for maximizing projectile range (45° in vacuum) is derived by finding the maximum of a quadratic expression in sin(2θ)."
    faqItems={[
      { question: "What is a second degree polynomial?", answer: "A polynomial where the highest exponent is 2, written as ax² + bx + c. Also called a quadratic polynomial." },
      { question: "How many roots does a second degree polynomial have?", answer: "It has exactly 2 roots (counting multiplicity), which can be real or complex depending on the discriminant Δ = b²−4ac." },
      { question: "What is the difference between a second degree polynomial and a quadratic?", answer: "They are the same thing. 'Second degree polynomial' describes the degree, while 'quadratic' comes from the Latin 'quadratus' (square), referring to the x² term." },
      { question: "How do you graph a second degree polynomial?", answer: "Find the vertex at (−b/(2a), f(−b/(2a))), determine if it opens up (a > 0) or down (a < 0), find the roots (x-intercepts), and plot the y-intercept c." },
      { question: "What role do second degree polynomials play in differential equations?", answer: "The characteristic equation of any second-order linear ODE with constant coefficients is a second degree polynomial. Its roots determine whether solutions are exponential, repeated, or oscillatory." },
      { question: "Can a second degree polynomial have only one term?", answer: "Yes — for example, f(x) = 3x² is a valid second degree polynomial with b = 0 and c = 0. Its only root is x = 0 (double root)." },
    ]}
    additionalExamples={[
      { equation: "x² − 9 = 0", answer: "x = 3, x = −3", note: "Difference of squares: (x − 3)(x + 3) = 0. No linear term (b = 0)." },
      { equation: "3x² + 12x + 12 = 0", answer: "x = −2 (double root)", note: "Divide by 3: x² + 4x + 4 = (x + 2)² = 0. Discriminant Δ = 0." },
      { equation: "x² + x + 1 = 0", answer: "x = (−1 ± i√3)/2", note: "Δ = 1 − 4 = −3 < 0. Complex conjugate roots (cube roots of unity)." },
      { equation: "5x² − 20 = 0", answer: "x = ±2", note: "Isolate: x² = 4, so x = ±√4 = ±2. Direct square root method." },
    ]}
    relatedLinks={[
      { label: "Quadratic Polynomial", href: "/differential-equation-calculator/solve/quadratic-polynomial" },
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "How to Find the Discriminant", href: "/differential-equation-calculator/tutorials/how-to-find-discriminant" },
    ]}
  />
);

export default SecondDegreePolynomialPage;
