import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const ExactnessTutorialPage = () => (
  <TutorialPageTemplate
    seoTitle="Exactness of Differential Equations — Test & Solve"
    seoDescription="Learn how to test for exactness in differential equations and solve exact ODEs. Step-by-step tutorial with the exactness condition ∂M/∂y = ∂N/∂x."
    canonicalPath="/differential-equation-calculator/tutorials/exactness-of-differential-equation/"
    h1="Exactness of Differential Equations"
    subtitle="Learn to test if M dx + N dy = 0 is exact and solve it when ∂M/∂y = ∂N/∂x."
    exampleEquation="(2xy + 3)dx + (x² + 4y)dy = 0"
    exampleDescription="Test for exactness and solve (2xy + 3)dx + (x² + 4y)dy = 0."
    steps={[
      { number: 1, title: "Identify M and N", content: "M = 2xy + 3, N = x² + 4y.", result: "M = 2xy + 3,  N = x² + 4y" },
      { number: 2, title: "Test for exactness", content: "∂M/∂y = 2x. ∂N/∂x = 2x. Since ∂M/∂y = ∂N/∂x, the equation is exact.", result: "∂M/∂y = ∂N/∂x = 2x  ✓ Exact" },
      { number: 3, title: "Find F(x,y)", content: "F = ∫M dx = ∫(2xy + 3)dx = x²y + 3x + g(y).", result: "F = x²y + 3x + g(y)" },
      { number: 4, title: "Determine g(y)", content: "∂F/∂y = x² + g'(y) = N = x² + 4y → g'(y) = 4y → g(y) = 2y².", result: "g(y) = 2y²" },
    ]}
    finalAnswer="x²y + 3x + 2y² = C"
    explanationTitle="Understanding Exact Differential Equations"
    explanationContent={
      <div className="space-y-3">
        <p>An equation M(x,y)dx + N(x,y)dy = 0 is <strong className="text-foreground">exact</strong> if there exists a function F(x,y) such that ∂F/∂x = M and ∂F/∂y = N. The solution is then F(x,y) = C.</p>
        <p>The <strong className="text-foreground">exactness test</strong> is: ∂M/∂y = ∂N/∂x (assuming continuous second partial derivatives). If not exact, an integrating factor may make it exact.</p>
      </div>
    }
    detailedTheory="The theory of exact differential equations connects first-order ODEs to multivariable calculus through the concept of exact differentials. If dF = M dx + N dy is the total differential of some function F(x,y), then M dx + N dy = 0 implies F(x,y) = constant, which defines the solution curves implicitly. The exactness condition ∂M/∂y = ∂N/∂x follows from Clairaut's theorem: if F has continuous second partial derivatives, then ∂²F/∂y∂x = ∂²F/∂x∂y. Since M = ∂F/∂x and N = ∂F/∂y, we get ∂M/∂y = ∂²F/∂y∂x = ∂²F/∂x∂y = ∂N/∂x. Conversely, by Poincaré's lemma, if ∂M/∂y = ∂N/∂x on a simply connected domain, then there exists F such that dF = M dx + N dy. Finding F involves two approaches. Method 1: Integrate M with respect to x to get F = ∫M dx + g(y), then determine g(y) by requiring ∂F/∂y = N. Method 2: Integrate N with respect to y to get F = ∫N dy + h(x), then determine h(x) by requiring ∂F/∂x = M. Both methods yield the same F. When the equation is not exact, integrating factors can sometimes make it exact. If (∂M/∂y − ∂N/∂x)/N depends only on x, then μ(x) = e^(∫[(∂M/∂y − ∂N/∂x)/N]dx) is an integrating factor. If (∂N/∂x − ∂M/∂y)/M depends only on y, then μ(y) = e^(∫[(∂N/∂x − ∂M/∂y)/M]dy) works. More complex integrating factors μ(x,y) exist but are harder to find. The connection to vector calculus is deep: M dx + N dy = 0 being exact means the vector field F = (M,N) is conservative (curl-free in 2D). The solution curves F(x,y) = C are level curves (equipotentials) of the potential function F. This connects to Green's theorem, line integrals, and the fundamental theorem for conservative fields."
    commonMistakes={[
      "Computing ∂M/∂x instead of ∂M/∂y — the test compares cross-partials, not same-variable partials",
      "Forgetting the unknown function g(y) or h(x) when integrating — the 'constant' of integration depends on the other variable",
      "Not verifying that ∂F/∂y = N after finding F — this step determines g(y) and catches errors",
      "Assuming non-exact equations can't be solved — integrating factors often convert them to exact form",
      "Confusing exact equations with separable equations — exact equations are generally NOT separable",
      "Using the wrong integrating factor formula — μ(x) vs μ(y) depend on which simplification works"
    ]}
    proTips={[
      "Always compute ∂M/∂y and ∂N/∂x first — if they're equal, proceed with the exact method; if not, look for an integrating factor",
      "Choose to integrate M w.r.t. x or N w.r.t. y based on which is simpler — both approaches give the same answer",
      "For the integrating factor, check (∂M/∂y − ∂N/∂x)/N first — if it depends only on x, you have μ(x)",
      "Verify your solution by computing dF and checking that it equals M dx + N dy",
      "Exact equations often appear in disguise — rearranging terms can reveal the exact structure",
      "The potential function F is unique up to a constant — different integration paths give the same F"
    ]}
    realWorldApplications="Exact differential equations appear throughout physics and engineering in the context of conservative systems. In thermodynamics, the first law dU = δQ − δW involves exact differentials (dU is exact since U is a state function, while δQ and δW are not). Identifying which differentials are exact determines which quantities are state functions — a fundamental concept in physical chemistry. In mechanics, conservative force fields F = −∇V have the property that the work integral is path-independent, which corresponds to the exactness of F·dr. In fluid mechanics, irrotational (potential) flow satisfies exactness conditions, allowing velocity fields to be derived from potential functions. In electrical engineering, Kirchhoff's voltage law around a closed loop states that the total voltage drop is zero — this is equivalent to the line integral of an exact differential being zero around a closed path. In economics, exact differentials arise in utility theory: a utility function exists if and only if the marginal rates of substitution satisfy an integrability (exactness) condition."
    additionalExamples={[
      { equation: "(3x² + y)dx + (x + 2y)dy = 0", answer: "x³ + xy + y² = C", note: "∂M/∂y = 1 = ∂N/∂x ✓ Exact. F = ∫(3x²+y)dx = x³ + xy + g(y), g'(y) = 2y" },
      { equation: "(eˣsin(y))dx + (eˣcos(y))dy = 0", answer: "eˣsin(y) = C", note: "Recognize dF = d(eˣsin(y)) — the total differential of eˣsin(y)" },
      { equation: "(2xy − 3)dx + (x² + 4y)dy = 0", answer: "x²y − 3x + 2y² = C", note: "∂M/∂y = 2x = ∂N/∂x ✓ Standard exact equation with polynomial potential" },
    ]}
    faqItems={[
      { question: "How do you test if a differential equation is exact?", answer: "For M dx + N dy = 0, compute ∂M/∂y and ∂N/∂x. If they're equal, the equation is exact." },
      { question: "What if the equation is not exact?", answer: "Look for an integrating factor μ(x), μ(y), or μ(x,y) that makes μM dx + μN dy = 0 exact. Common cases: μ depends on x alone or y alone." },
      { question: "What is the relationship between exact equations and conservative fields?", answer: "An exact equation corresponds to a conservative vector field F = (M, N) with potential function F. The solution curves are level curves of this potential." },
      { question: "Can exact equations have integrating factors?", answer: "If an equation is already exact, no integrating factor is needed. Integrating factors are used to MAKE non-exact equations exact." },
      { question: "How do you find the potential function F?", answer: "Integrate M with respect to x (treating y as constant) to get F = ∫M dx + g(y). Then differentiate F with respect to y and set it equal to N to find g(y)." },
      { question: "What does the solution F(x,y) = C represent geometrically?", answer: "It represents a family of level curves (contour lines) of the potential function F. Each value of C gives a different solution curve." },
    ]}
    relatedLinks={[
      { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
      { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
      { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
      { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
    ]}
  />
);

export default ExactnessTutorialPage;
