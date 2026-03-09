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
    detailedTheory="The method of undetermined coefficients is a systematic technique for finding particular solutions to constant-coefficient linear ODEs with specific types of nonhomogeneous terms. The theoretical foundation is the annihilator method: certain differential operators annihilate certain functions. For example, (D−a) annihilates eᵃˣ, D² + b² annihilates sin(bx) and cos(bx), and Dⁿ⁺¹ annihilates polynomials of degree n. Applying the annihilator of g(x) to both sides of L[y] = g(x) gives a higher-order homogeneous equation whose solution contains yp. The guess rules are a practical shortcut derived from this theory. For g(x) = Pₙ(x)eᵃˣ (polynomial of degree n times exponential), the guess is yp = xˢ(Aₙxⁿ + ... + A₁x + A₀)eᵃˣ, where s is the multiplicity of a as a root of the characteristic equation. For g(x) = eᵃˣ[Pₙ(x)cos(bx) + Qₘ(x)sin(bx)], the guess includes both cosine and sine terms with polynomial coefficients of degree max(n,m). The modification rule handles the case when the guess is part of the complementary solution. If eᵃˣ is a simple root of the characteristic equation, multiply by x. If it's a double root, multiply by x². This ensures linear independence from yc. The superposition principle allows handling sums: if g(x) = g₁(x) + g₂(x), find yp₁ for g₁ and yp₂ for g₂ separately, then yp = yp₁ + yp₂. This method has clear limitations: it only works for constant-coefficient equations with g(x) composed of polynomials, exponentials, sines, and cosines. For other g(x) (like tan(x), sec(x), ln(x)), variation of parameters must be used instead."
    commonMistakes={[
      "Guessing only sin(bx) without cos(bx) — the method ALWAYS requires both A·cos(bx) + B·sin(bx), even if g(x) contains only one",
      "Not applying the modification rule — if your guess is part of yc, multiply by x before proceeding",
      "Applying the method to variable-coefficient ODEs — it only works with CONSTANT coefficients",
      "Forgetting the superposition principle — for g₁ + g₂, find each particular solution separately",
      "Setting up the wrong system of equations — carefully match coefficients of EACH independent function",
      "Using undetermined coefficients for g(x) = sec(x) or g(x) = 1/x — these require variation of parameters instead"
    ]}
    proTips={[
      "Always solve the homogeneous equation FIRST — you need yc to check for overlap with your guess",
      "For products like x²eˣsin(x), the guess is eˣ[(Ax²+Bx+C)cos(x) + (Dx²+Ex+F)sin(x)]",
      "The annihilator method provides a systematic alternative: if g(x) is annihilated by operator A, apply A to both sides to get a higher-order homogeneous equation",
      "When g(x) has multiple terms, handle each one independently and add the particular solutions",
      "Check your answer by substituting yp back into the original ODE — the algebra can be error-prone",
      "For efficiency, use the exponential response formula: if g(x) = eˢˣ, then yp = eˢˣ/p(s) when p(s) ≠ 0"
    ]}
    realWorldApplications="The method of undetermined coefficients is heavily used in engineering for forced vibration and circuit analysis. In mechanical engineering, a spring-mass-damper system subjected to harmonic forcing F₀cos(ωt) is modeled by my'' + cy' + ky = F₀cos(ωt). The particular solution gives the steady-state response amplitude and phase, determining resonance conditions when ω matches the natural frequency. In electrical engineering, RLC circuits driven by AC voltage sources require finding particular solutions to Lq'' + Rq' + q/C = V₀sin(ωt). The amplitude response as a function of ω gives the frequency response curve, fundamental to filter design. In structural engineering, buildings subjected to periodic wind loads or seismic base excitation are modeled by forced oscillation equations where undetermined coefficients give the steady-state response. In acoustics, sound propagation in resonant cavities with periodic driving forces uses this method. In control systems, the steady-state response to polynomial, exponential, or sinusoidal inputs is determined by the particular solution, connecting the method to frequency-domain analysis and Bode plots."
    additionalExamples={[
      { equation: "y'' − 4y = 8e^(2x)", answer: "yp = 2xe^(2x) (modification needed: e^(2x) is in yc)", note: "Since r=2 is a root of r²−4=0, multiply guess by x: yp = Axe^(2x)" },
      { equation: "y'' + y = x² + 1", answer: "yp = x² − 1", note: "Guess Ax² + Bx + C; no overlap with yc = C₁cos(x) + C₂sin(x)" },
      { equation: "y'' − y' = 3eˣ + 2x", answer: "yp = −3xeˣ − 2x − 2", note: "Handle eˣ and 2x separately; eˣ needs modification since r=1 is a root" },
    ]}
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
      { question: "Why must you include BOTH cos and sin in the guess?", answer: "Differentiation mixes sin and cos terms (sin' = cos, cos' = −sin). Even if g(x) has only sin(bx), the particular solution generally requires both." },
      { question: "What is the annihilator method?", answer: "A theoretical framework where differential operators that 'kill' g(x) are applied to both sides, converting the problem to a higher-order homogeneous equation. The guess rules are shortcuts derived from this method." },
    ]}
    relatedLinks={[
      { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Variation of Parameters", href: "/differential-equation-calculator/methods/variation-of-parameters" },
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
    ]}
  />
);

export default UndeterminedCoefficientsTutorialPage;
