import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const VariationOfParametersPage = () => (
  <TutorialPageTemplate
    seoTitle="Variation of Parameters — Method & Examples"
    seoDescription="Learn the method of variation of parameters for solving nonhomogeneous differential equations. Step-by-step tutorial with worked examples."
    canonicalPath="/differential-equation-calculator/methods/variation-of-parameters/"
    h1="Variation of Parameters"
    subtitle="Solve nonhomogeneous ODEs using the variation of parameters method — more general than undetermined coefficients."
    exampleEquation="y'' + y = sec(x)"
    exampleDescription="Solve y'' + y = sec(x) using variation of parameters."
    steps={[
      { number: 1, title: "Solve the homogeneous equation", content: "y'' + y = 0 has characteristic equation r² + 1 = 0 → r = ±i.", result: "y_h = C₁cos(x) + C₂sin(x)" },
      { number: 2, title: "Set up the Wronskian", content: "y₁ = cos(x), y₂ = sin(x). W = cos(x)·cos(x) − (−sin(x))·sin(x) = 1.", result: "W = 1" },
      { number: 3, title: "Find u₁' and u₂'", content: "u₁' = −y₂·g(x)/W = −sin(x)·sec(x) = −tan(x). u₂' = y₁·g(x)/W = cos(x)·sec(x) = 1.", result: "u₁' = −tan(x),  u₂' = 1" },
      { number: 4, title: "Integrate", content: "u₁ = ∫−tan(x)dx = ln|cos(x)|. u₂ = ∫1 dx = x.", result: "u₁ = ln|cos(x)|,  u₂ = x" },
      { number: 5, title: "Write particular solution", content: "y_p = u₁y₁ + u₂y₂ = cos(x)·ln|cos(x)| + x·sin(x).", result: "y_p = cos(x)·ln|cos(x)| + x·sin(x)" },
    ]}
    finalAnswer="y = C₁cos(x) + C₂sin(x) + cos(x)·ln|cos(x)| + x·sin(x)"
    explanationTitle="The Method of Variation of Parameters"
    explanationContent={
      <div className="space-y-3">
        <p><strong className="text-foreground">Variation of parameters</strong> is a powerful method for finding particular solutions to nonhomogeneous linear ODEs. Unlike undetermined coefficients, it works for any nonhomogeneous term g(x) — including sec(x), tan(x), and other functions that undetermined coefficients cannot handle.</p>
        <p>The method assumes the particular solution has the same form as the complementary solution, but with constants replaced by unknown functions: y_p = u₁(x)y₁(x) + u₂(x)y₂(x). The Wronskian W determines u₁' and u₂'.</p>
      </div>
    }
    detailedTheory="Variation of parameters was developed by Joseph-Louis Lagrange in 1775 as a general method for solving nonhomogeneous linear ODEs. The key idea is revolutionary: instead of guessing the form of yp (as in undetermined coefficients), assume it has the SAME form as the complementary solution but with constants replaced by functions. For y'' + P(x)y' + Q(x)y = g(x) with complementary solution yc = C₁y₁ + C₂y₂, we seek yp = u₁(x)y₁(x) + u₂(x)y₂(x). Since we have two unknown functions but only one equation, we impose an additional constraint: u₁'y₁ + u₂'y₂ = 0. This simplifies the derivatives: yp' = u₁y₁' + u₂y₂' (the u'·y terms vanish by the constraint). Then yp'' = u₁y₁'' + u₂y₂'' + u₁'y₁' + u₂'y₂'. Substituting into the ODE and using the fact that y₁ and y₂ satisfy the homogeneous equation, we get u₁'y₁' + u₂'y₂' = g(x). Combined with the constraint u₁'y₁ + u₂'y₂ = 0, we have a 2×2 system solved by Cramer's rule: u₁' = −y₂g(x)/W and u₂' = y₁g(x)/W, where W = y₁y₂' − y₁'y₂ is the Wronskian. The method extends to nth-order equations: for L[y] = g(x) with fundamental set {y₁,...,yₙ}, the particular solution is yp = Σᵢ uᵢyᵢ where uᵢ' = Wᵢ/W (Wᵢ is the Wronskian with the i-th column replaced by (0,...,0,g(x))). The Wronskian W ≠ 0 is guaranteed by Abel's theorem whenever the solutions are linearly independent. The main limitation is that the integrals ∫u₁'dx and ∫u₂'dx may not have closed-form expressions, requiring numerical integration or special functions."
    commonMistakes={[
      "Forgetting the constraint u₁'y₁ + u₂'y₂ = 0 — this is essential for simplifying the computation",
      "Computing the Wronskian incorrectly — W = y₁y₂' − y₁'y₂ (cross-multiply, not same-subscript)",
      "Getting the signs wrong in the formulas — u₁' = −y₂g/W has a NEGATIVE sign, u₂' = y₁g/W is positive",
      "Not putting the ODE in standard form first — the leading coefficient must be 1 (divide through if needed)",
      "Attempting impossible integrals — if ∫u₁'dx doesn't have a closed form, express it as a definite integral",
      "Confusing the Wronskian with the determinant of a general matrix — it's specifically for fundamental solution sets"
    ]}
    proTips={[
      "Always put the ODE in standard form y'' + Py' + Qy = g BEFORE applying variation of parameters",
      "The Wronskian can be computed using Abel's formula: W(x) = W(x₀)·e^(−∫P(x)dx) without computing derivatives",
      "For constant-coefficient equations, try undetermined coefficients FIRST — it's simpler when it applies",
      "The Green's function G(x,t) = [y₁(t)y₂(x) − y₂(t)y₁(x)]/W(t) gives yp = ∫G(x,t)g(t)dt",
      "Check your answer by substituting yp'' + Pyp' + Qyp — it should equal g(x)",
      "For higher-order ODEs, use the matrix form and Cramer's rule systematically — the formulas generalize cleanly"
    ]}
    realWorldApplications="Variation of parameters is indispensable whenever the forcing function doesn't fit the undetermined coefficients pattern. In mechanical engineering, beams subjected to distributed loads have variable forcing functions that require variation of parameters to find deflection curves. In electrical engineering, circuits driven by non-standard waveforms (triangular waves, sawtooth waves, or arbitrary signals) need variation of parameters for transient analysis. In orbital mechanics, perturbation theory uses variation of parameters (the 'variation of orbital elements') to account for gravitational perturbations from other planets — Lagrange originally developed the method for this purpose. In acoustics, sound propagation through non-uniform media leads to ODEs with variable coefficients and complex forcing terms. In quantum mechanics, time-dependent perturbation theory uses variation of parameters to compute transition probabilities between quantum states. The Green's function approach, which is the integral form of variation of parameters, is the standard tool for solving boundary value problems in electrostatics, heat conduction, and wave propagation."
    additionalExamples={[
      { equation: "y'' + y = tan(x)", answer: "yp = −cos(x)·ln|sec(x) + tan(x)|", note: "u₁' = −sin(x)·tan(x), u₂' = cos(x)·tan(x) = sin(x) — both integrable" },
      { equation: "y'' − y = 1/cosh(x)", answer: "yp = x·sinh(x)/cosh(x) − ln(cosh(x))", note: "g(x) = sech(x) can't be handled by undetermined coefficients" },
      { equation: "x²y'' − 2xy' + 2y = x³ (Euler-Cauchy)", answer: "yp = x³/2", note: "First solve homogeneous with y₁ = x, y₂ = x². W = x². Then integrate." },
    ]}
    faqItems={[
      { question: "When do you use variation of parameters vs undetermined coefficients?", answer: "Undetermined coefficients works only when g(x) is a polynomial, exponential, sine/cosine, or a combination. Variation of parameters works for ANY g(x) but requires more computation." },
      { question: "What is the Wronskian?", answer: "The Wronskian W of two functions y₁, y₂ is W = y₁y₂' − y₁'y₂. If W ≠ 0, the functions are linearly independent and form a fundamental set of solutions." },
      { question: "Does variation of parameters work for higher-order ODEs?", answer: "Yes. For an nth-order ODE, you need n linearly independent homogeneous solutions and solve an n×n system of equations for u₁', u₂', ..., uₙ'." },
      { question: "What if the integral can't be evaluated in closed form?", answer: "Express the particular solution as a definite integral: yp(x) = ∫ₓ₀ˣ G(x,t)g(t)dt, where G is the Green's function. This is still a valid exact solution." },
      { question: "Does variation of parameters work for variable-coefficient ODEs?", answer: "Yes — this is one of its major advantages over undetermined coefficients. You just need a fundamental set of homogeneous solutions (which may require other methods to find)." },
      { question: "What is the Green's function?", answer: "G(x,t) = [y₁(t)y₂(x) − y₂(t)y₁(x)]/W(t) is the kernel that gives yp = ∫G(x,t)g(t)dt. It represents the response at x due to a unit impulse at t." },
    ]}
    relatedLinks={[
      { label: "Undetermined Coefficients", href: "/differential-equation-calculator/methods/undetermined-coefficients" },
      { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
    ]}
  />
);

export default VariationOfParametersPage;
