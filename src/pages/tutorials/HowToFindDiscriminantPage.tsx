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
    detailedTheory="The discriminant Δ = b² − 4ac is derived directly from the quadratic formula x = (−b ± √(b²−4ac))/(2a). The expression under the square root determines whether the roots are real or complex. When Δ > 0, √Δ is a positive real number, giving two distinct real roots x₁ and x₂. When Δ = 0, √Δ = 0, so both roots collapse to x = −b/(2a) — a repeated (double) root. When Δ < 0, √Δ = i√|Δ| is imaginary, producing complex conjugate roots x = (−b ± i√|Δ|)/(2a). The discriminant also provides information about factorability: if Δ is a perfect square AND a, b, c are integers, then the quadratic factors over the rationals. For example, x² − 5x + 6 has Δ = 1, a perfect square, so it factors as (x−2)(x−3). If Δ is positive but not a perfect square, the roots are irrational (like 1 ± √2). The discriminant concept extends to higher-degree polynomials through resultant theory. For a cubic ax³ + bx² + cx + d, the discriminant Δ = 18abcd − 4b³d + b²c² − 4ac³ − 27a²d² determines root multiplicity: Δ > 0 means three distinct real roots, Δ = 0 means a repeated root, and Δ < 0 means one real root and two complex conjugates. In the context of second-order linear ODEs ay'' + by' + cy = 0, the characteristic equation ar² + br + c = 0 has discriminant b² − 4ac that directly determines the solution structure. When Δ > 0, the general solution involves two distinct exponentials e^(r₁x) and e^(r₂x). When Δ = 0, we get the repeated-root form (C₁ + C₂x)e^(rx). When Δ < 0, the roots are α ± βi, giving the oscillatory solution e^(αx)[C₁cos(βx) + C₂sin(βx)]. This connection between algebra and differential equations makes the discriminant one of the most important unifying concepts in mathematics."
    commonMistakes={[
      "Squaring a negative b incorrectly: (−3)² = 9, NOT −9 — always use parentheses",
      "Confusing the discriminant with the quadratic formula — Δ is just the part under the square root",
      "Forgetting the factor of 4 in 4ac — a common arithmetic error",
      "Saying 'no solution' when Δ < 0 — there ARE solutions, they're just complex numbers",
      "Not putting the equation in standard form first — rearrange to ax² + bx + c = 0",
      "In DEs: not connecting the discriminant to the solution type (overdamped, critically damped, underdamped)"
    ]}
    proTips={[
      "Compute the discriminant BEFORE attempting to factor or use the quadratic formula — it tells you what to expect",
      "Perfect square discriminants (0, 1, 4, 9, 16, ...) mean the roots are rational (when a, b, c are integers)",
      "For parametric problems, set Δ = 0 to find the boundary between different root types",
      "In DE courses, memorize the discriminant-to-solution mapping: Δ>0 → exponentials, Δ=0 → xe^(rx), Δ<0 → trig",
      "For multiple-choice exams, the discriminant often eliminates answer choices faster than full computation",
      "The sign of the discriminant determines the shape of the graph: Δ>0 means the parabola crosses the x-axis twice"
    ]}
    realWorldApplications="The discriminant appears throughout engineering, physics, and applied mathematics. In control systems engineering, the discriminant of the characteristic polynomial determines system behavior: Δ > 0 gives overdamped response (slow exponential decay), Δ = 0 gives critically damped response (fastest non-oscillatory decay), and Δ < 0 gives underdamped response (decaying oscillations). Engineers tune parameters to achieve critical damping in shock absorbers, door closers, and servo motors. In circuit design, the discriminant of the RLC characteristic equation determines whether a circuit rings (underdamped), settles smoothly (critically damped), or decays slowly (overdamped). In structural engineering, the discriminant determines whether a structure's response to periodic loading involves resonance (complex roots near the imaginary axis). In computer graphics, ray-sphere intersection testing uses the discriminant: Δ > 0 means the ray hits the sphere at two points, Δ = 0 means tangential contact, and Δ < 0 means no intersection — this is computed billions of times per second in ray-tracing renderers. In projectile physics, the discriminant determines whether a projectile can reach a target at a given speed and angle."
    additionalExamples={[
      { equation: "x² − 6x + 9 = 0", answer: "Δ = 36 − 36 = 0", note: "Perfect square: (x−3)² = 0, repeated root x = 3. In DEs: critically damped response." },
      { equation: "2x² + x + 3 = 0", answer: "Δ = 1 − 24 = −23", note: "Negative: complex roots x = (−1 ± i√23)/4. In DEs: underdamped oscillation." },
      { equation: "x² − 10x + 21 = 0", answer: "Δ = 100 − 84 = 16", note: "Perfect square Δ: rational roots x = (10±4)/2 → x = 7 or x = 3. Factors as (x−7)(x−3)." },
    ]}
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
      { question: "What does the discriminant tell you about the graph?", answer: "Δ > 0: the parabola crosses the x-axis twice. Δ = 0: the parabola touches the x-axis at exactly one point. Δ < 0: the parabola doesn't cross the x-axis." },
      { question: "How does the discriminant connect to differential equations?", answer: "The characteristic equation of a 2nd-order linear ODE is quadratic. Its discriminant determines whether solutions are exponential (overdamped), polynomial-exponential (critically damped), or oscillatory (underdamped)." },
      { question: "What is a perfect square discriminant?", answer: "When Δ = 0, 1, 4, 9, 16, ... (a perfect square), the roots of the quadratic are rational numbers, and the quadratic can be factored over the rationals." },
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
