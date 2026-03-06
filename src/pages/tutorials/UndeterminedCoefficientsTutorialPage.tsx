import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const UndeterminedCoefficientsTutorialPage = () => (
  <TutorialPageTemplate
    seoTitle="Method of Undetermined Coefficients — Tutorial & Examples"
    seoDescription="Learn the method of undetermined coefficients for solving nonhomogeneous differential equations. Step-by-step tutorial with guess table and worked examples."
    canonicalPath="/differential-equation-calculator/methods/undetermined-coefficients/"
    h1="Method of Undetermined Coefficients"
    subtitle="A complete guide to solving nonhomogeneous ODEs using the method of undetermined coefficients."
    exampleEquation="y'' + 3y' + 2y = 10sin(x)"
    exampleDescription="Solve y'' + 3y' + 2y = 10sin(x) using undetermined coefficients."
    steps={[
      { number: 1, title: "Solve the homogeneous equation", content: "r² + 3r + 2 = 0 → (r+1)(r+2) = 0.", result: "yc = C₁e^(−x) + C₂e^(−2x)" },
      { number: 2, title: "Guess the particular solution form", content: "Since g(x) = 10sin(x) and sin(x) is not in yc, guess yp = Acos(x) + Bsin(x).", result: "yp = Acos(x) + Bsin(x)" },
      { number: 3, title: "Find yp' and yp''", content: "yp' = −Asin(x) + Bcos(x),  yp'' = −Acos(x) − Bsin(x).", result: "Computed derivatives" },
      { number: 4, title: "Substitute into the ODE", content: "(−A+3B+2A)cos(x) + (−B−3A+2B)sin(x) = 10sin(x).", result: "(A+3B)cos(x) + (B−3A)sin(x) = 10sin(x)" },
      { number: 5, title: "Solve the system", content: "A + 3B = 0 and B − 3A = 10. From the first: A = −3B. Substitute: B + 9B = 10 → B = 1, A = −3.", result: "A = −3, B = 1" },
      { number: 6, title: "Write general solution", content: "y = yc + yp.", result: "y = C₁e^(−x) + C₂e^(−2x) − 3cos(x) + sin(x)" },
    ]}
    finalAnswer="y(x) = C₁e^(−x) + C₂e^(−2x) − 3cos(x) + sin(x)"
    explanationTitle="Understanding Undetermined Coefficients"
    explanationContent={
      <div className="space-y-3">
        <p>The <strong className="text-foreground">method of undetermined coefficients</strong> finds a particular solution yp of a nonhomogeneous ODE by guessing its form based on g(x), then solving for the unknown constants.</p>
        <p><strong className="text-foreground">Guess rules:</strong></p>
        <ul className="list-disc list-inside space-y-1">
          <li>g(x) = polynomial → yp = polynomial of same degree</li>
          <li>g(x) = eᵃˣ → yp = Aeᵃˣ</li>
          <li>g(x) = sin(bx) or cos(bx) → yp = Acos(bx) + Bsin(bx)</li>
          <li>g(x) = combination → yp = sum of individual guesses</li>
        </ul>
        <p><strong className="text-foreground">Modification rule:</strong> If your guess overlaps with yc, multiply by x (or x²) until it's linearly independent.</p>
      </div>
    }
    tutorialContent={
      <div className="card-elevated p-6 sm:p-8">
        <h3 className="font-display font-semibold text-foreground mb-4 text-lg">Particular Solution Guess Table</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 pr-4 text-muted-foreground font-medium">g(x)</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Guess for yp</th>
              </tr>
            </thead>
            <tbody className="text-foreground font-mono text-xs">
              <tr className="border-b border-border/50"><td className="py-2.5 pr-4">aₙxⁿ + ... + a₁x + a₀</td><td className="py-2.5">Aₙxⁿ + ... + A₁x + A₀</td></tr>
              <tr className="border-b border-border/50"><td className="py-2.5 pr-4">aeᵇˣ</td><td className="py-2.5">Aeᵇˣ</td></tr>
              <tr className="border-b border-border/50"><td className="py-2.5 pr-4">a·cos(bx) or a·sin(bx)</td><td className="py-2.5">A·cos(bx) + B·sin(bx)</td></tr>
              <tr className="border-b border-border/50"><td className="py-2.5 pr-4">aeᵇˣ·cos(cx)</td><td className="py-2.5">eᵇˣ[A·cos(cx) + B·sin(cx)]</td></tr>
              <tr><td className="py-2.5 pr-4">xⁿeᵇˣ</td><td className="py-2.5">(Aₙxⁿ + ... + A₀)eᵇˣ</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    }
    faqItems={[
      { question: "When can you use undetermined coefficients?", answer: "When the ODE has constant coefficients AND g(x) is a polynomial, exponential, sine, cosine, or combination thereof. It doesn't work for functions like tan(x) or 1/x." },
      { question: "What is the modification rule?", answer: "If your initial guess is already in the complementary solution yc, multiply it by x. If the modified guess is still in yc, multiply by x² — and so on until it's linearly independent." },
      { question: "What is variation of parameters?", answer: "An alternative method that works for ANY g(x), not just the special forms. It's more general but often involves harder integrals." },
      { question: "How do you handle products like x²eˣ?", answer: "Guess yp = (Ax² + Bx + C)eˣ — a polynomial of the same degree times the exponential." },
    ]}
    relatedLinks={[
      { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Partial Fraction Integration", href: "/differential-equation-calculator/methods/partial-fraction-integration" },
      { label: "Standard Integrals", href: "/differential-equation-calculator/methods/standard-integrals" },
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
    ]}
  />
);

export default UndeterminedCoefficientsTutorialPage;
