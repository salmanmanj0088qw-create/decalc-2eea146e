import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const ExactEquationSolverPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="Exact Equation Solver — Solve Exact ODEs Step by Step"
      seoDescription="Free exact differential equation solver. Enter an exact ODE and get a detailed step-by-step solution with the integrating process explained."
      canonicalPath="/differential-equation-calculator/solvers/exact-equation-solver/"
      h1="Exact Equation Solver"
      subtitle="Solve exact differential equations M dx + N dy = 0 by finding the potential function F(x,y) = C."
      exampleEquation="(2xy + 3)dx + (x² − 1)dy = 0"
      exampleDescription="Verify this equation is exact and find the general solution."
      steps={[
        { number: 1, title: "Identify M and N", content: "From the equation M(x,y)dx + N(x,y)dy = 0.", result: "M(x,y) = 2xy + 3,  N(x,y) = x² − 1" },
        { number: 2, title: "Check exactness condition", content: "Verify ∂M/∂y = ∂N/∂x.", result: "∂M/∂y = 2x,  ∂N/∂x = 2x  ✓ Exact!" },
        { number: 3, title: "Find F(x,y) by integrating M w.r.t. x", content: "F = ∫(2xy + 3)dx.", result: "F(x,y) = x²y + 3x + g(y)" },
        { number: 4, title: "Determine g(y)", content: "∂F/∂y = x² + g'(y) = x² − 1, so g'(y) = −1.", result: "g(y) = −y" },
        { number: 5, title: "Write the general solution", content: "F(x,y) = C.", result: "x²y + 3x − y = C" },
      ]}
      finalAnswer="x²y + 3x − y = C"
      explanationTitle="What Is an Exact Differential Equation?"
      explanationContent={
        <div className="space-y-3">
          <p>An <strong className="text-foreground">exact differential equation</strong> has the form M(x,y)dx + N(x,y)dy = 0 where there exists a function F(x,y) such that ∂F/∂x = M and ∂F/∂y = N. The solution is F(x,y) = C.</p>
          <p>The <strong className="text-foreground">exactness test</strong>: ∂M/∂y = ∂N/∂x. If this holds (and the domain is simply connected), the equation is exact. If not, seek an integrating factor.</p>
          <p>Exact equations connect to <strong className="text-foreground">conservative vector fields</strong> in physics — the condition ∂M/∂y = ∂N/∂x means the force field (M,N) is the gradient of a scalar potential F, and work along any closed path is zero.</p>
        </div>
      }
      detailedTheory="Exact differential equations arise from the total differential dF = Fₓdx + Fydy = 0, meaning F(x,y) = constant along solution curves. The equation M dx + N dy = 0 is exact when M = Fₓ and N = Fy, which by Clairaut's theorem requires ∂M/∂y = Fₓy = Fyx = ∂N/∂x. To find F: integrate M with respect to x (treating y as parameter): F = ∫M dx + g(y). Then differentiate F with respect to y and set equal to N to determine g'(y). Alternatively, integrate N with respect to y first: F = ∫N dy + h(x), then determine h'(x) from Fₓ = M. When the equation is NOT exact, an integrating factor μ can make μM dx + μN dy = 0 exact. If (∂M/∂y − ∂N/∂x)/N depends only on x, then μ(x) = e^(∫[(My−Nx)/N]dx). If (∂N/∂x − ∂M/∂y)/M depends only on y, then μ(y) = e^(∫[(Nx−My)/M]dy). The theory connects to differential forms: M dx + N dy is a 1-form, and exactness means it is closed (and hence exact on simply connected domains by Poincaré's lemma). This framework generalizes to higher dimensions and underlies modern differential geometry and gauge theories in physics."
      commonMistakes={[
        "Not checking the exactness condition ∂M/∂y = ∂N/∂x before attempting to find F — non-exact equations need integrating factors first",
        "Forgetting the unknown function g(y) when integrating M with respect to x — F = ∫M dx + g(y), not just ∫M dx",
        "Confusing which variable to integrate with respect to — ∫M dx means x is the variable, y is a constant parameter",
        "Making sign errors when computing partial derivatives, especially with negative terms in M or N",
        "Not verifying the solution by checking that ∂F/∂x = M and ∂F/∂y = N simultaneously",
        "Forgetting that non-exact equations may become exact with the right integrating factor μ(x) or μ(y)"
      ]}
      proTips={[
        "Always check exactness first — it's a quick partial derivative comparison that determines your entire approach",
        "You can integrate N with respect to y instead of M with respect to x — choose whichever integral is simpler",
        "For non-exact equations, try μ(x) = e^(∫(My−Nx)/N dx) or μ(y) = e^(∫(Nx−My)/M dy) as integrating factors",
        "Cross-check: after finding F, verify ∂F/∂x = M AND ∂F/∂y = N — both must hold simultaneously",
        "The potential function F is like energy in physics — solution curves are 'equipotential' lines F = constant",
        "Many exact equations arise from physical conservation laws — recognizing the physics can guide your solution"
      ]}
      realWorldApplications="Exact equations appear naturally wherever conservative forces and energy potentials exist. In mechanics, the total energy E = T + V is conserved, and dE = 0 is an exact equation. In thermodynamics, exact differentials distinguish state functions (internal energy, entropy) from path-dependent quantities (heat, work). Irrotational fluid flows have velocity potentials satisfying exact equations. Circuit analysis with lossless components (ideal capacitors and inductors) produces exact equations representing energy conservation. In economics, integrability conditions for utility functions are exactness conditions. The mathematical framework extends to differential forms on manifolds, fundamental to general relativity and Yang-Mills gauge theories in particle physics."
      additionalExamples={[
        { equation: "(y² + 1)dx + 2xy dy = 0", answer: "xy² + x = C", note: "∂M/∂y = 2y = ∂N/∂x ✓. F = ∫(y²+1)dx = xy² + x + g(y), g'(y) = 0" },
        { equation: "(3x²y + y²)dx + (x³ + 2xy)dy = 0", answer: "x³y + xy² = C", note: "My = 3x² + 2y = Nx ✓. F = x³y + xy²" },
        { equation: "cos(y)dx − x·sin(y)dy = 0", answer: "x·cos(y) = C", note: "This is the total differential d[x·cos(y)] = 0" },
      ]}
      faqItems={[
        { question: "How do you test if an equation is exact?", answer: "For M dx + N dy = 0, compute ∂M/∂y and ∂N/∂x. If they are equal throughout the domain, the equation is exact." },
        { question: "What if the equation is not exact?", answer: "Find an integrating factor μ(x) or μ(y) that makes it exact. Check if (My−Nx)/N depends only on x, or (Nx−My)/M depends only on y." },
        { question: "What is the potential function F(x,y)?", answer: "F is a function whose gradient (Fₓ, Fy) equals (M, N). Solution curves F(x,y) = C are level curves of F." },
        { question: "How are exact equations related to conservative fields?", answer: "The vector field (M, N) is conservative (curl-free) if and only if M dx + N dy = 0 is exact. The exactness condition is the 2D irrotationality condition." },
        { question: "Can exact equations be nonlinear?", answer: "Yes. Exactness does not require linearity. Many nonlinear equations like (y²+1)dx + 2xy dy = 0 are exact." },
      ]}
      relatedLinks={[
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., exact (2xy + 3)dx + (x² − 1)dy = 0" buttonLabel="Solve" />
      }
    />
  );
};

export default ExactEquationSolverPage;
