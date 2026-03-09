import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const OrthogonalTrajectoriesPage = () => (
  <TutorialPageTemplate
    seoTitle="Orthogonal Trajectories — Find Perpendicular Curves"
    seoDescription="Learn how to find orthogonal trajectories of a family of curves. Step-by-step method using differential equations and negative reciprocal slopes."
    canonicalPath="/differential-equation-calculator/tutorials/orthogonal-trajectories/"
    h1="Orthogonal Trajectories"
    subtitle="Find curves that intersect a given family of curves at right angles using differential equations."
    exampleEquation="Family: y = Cx²"
    exampleDescription="Find the orthogonal trajectories of the family of parabolas y = Cx²."
    steps={[
      { number: 1, title: "Find the DE of the family", content: "y = Cx² → y' = 2Cx. Eliminate C: C = y/x², so y' = 2(y/x²)x = 2y/x.", result: "y' = 2y/x" },
      { number: 2, title: "Replace y' with −1/y'", content: "For orthogonal trajectories, slopes are negative reciprocals.", result: "y' = −x/(2y)" },
      { number: 3, title: "Solve the ODE", content: "Separate: 2y dy = −x dx. Integrate: y² = −x²/2 + K.", result: "x²/2 + y² = K" },
      { number: 4, title: "Identify the curves", content: "x² + 2y² = C (family of ellipses).", result: "Ellipses: x² + 2y² = C" },
    ]}
    finalAnswer="Orthogonal trajectories: x² + 2y² = C (ellipses)"
    explanationTitle="What Are Orthogonal Trajectories?"
    explanationContent={
      <div className="space-y-3">
        <p><strong className="text-foreground">Orthogonal trajectories</strong> are curves that intersect every member of a given family of curves at right angles (90°). If one family has slope dy/dx = f(x,y), the orthogonal family satisfies dy/dx = −1/f(x,y).</p>
        <p>Orthogonal trajectories have important applications in physics: electric field lines are orthogonal to equipotential curves, heat flow lines are orthogonal to isotherms, and streamlines are orthogonal to velocity potential lines.</p>
      </div>
    }
    detailedTheory="The theory of orthogonal trajectories connects differential equations to geometry and physics through the concept of perpendicularity. Given a one-parameter family of curves F(x,y,C) = 0, the first step is to find the differential equation satisfied by the family by eliminating C. Differentiating implicitly and solving for dy/dx gives the slope of any curve in the family at any point. Since orthogonal curves must have slopes that are negative reciprocals (product of slopes = −1 for perpendicular lines), replacing dy/dx with −dx/dy (or equivalently dy/dx with −1/(dy/dx)) in the family's ODE gives the ODE for the orthogonal trajectories. The mathematical justification comes from the fact that if two curves intersect at angle θ, then tan(θ) = (m₁ − m₂)/(1 + m₁m₂). For θ = 90°, the denominator must be zero: 1 + m₁m₂ = 0, giving m₂ = −1/m₁. For families given in polar form r = f(θ,C), the orthogonal trajectory condition becomes tan(ψ_orth) = −1/tan(ψ), where ψ is the angle between the radius vector and the tangent. Using the polar formula tan(ψ) = r/(dr/dθ), the orthogonal condition gives dr/dθ = −r²/(r·dr/dθ original). In complex analysis, conformal mappings preserve angles, so orthogonal families in one domain map to orthogonal families in another. The Cauchy-Riemann equations ensure that the level curves of the real and imaginary parts of an analytic function are orthogonal trajectories of each other — this is the mathematical foundation for complex potential theory in fluid dynamics and electrostatics. Self-orthogonal families are rare and interesting: the family of circles through the origin with centers on the x-axis is self-orthogonal (the orthogonal trajectories are circles of the same type but with centers on the y-axis)."
    commonMistakes={[
      "Forgetting to eliminate the parameter C before replacing dy/dx — the ODE must be free of C",
      "Replacing y' with −y' instead of −1/y' — orthogonality requires negative RECIPROCAL, not just negative",
      "Not checking the solution by verifying perpendicularity at intersection points",
      "Assuming the method works only for simple curves — it applies to any differentiable family",
      "Confusing orthogonal trajectories with normal lines — normals are perpendicular at a single point, trajectories are entire curves",
      "In polar coordinates, using the Cartesian replacement rule — polar requires a different substitution"
    ]}
    proTips={[
      "Always verify your answer: check that the original family and the orthogonal family have perpendicular slopes at intersection points",
      "If the original family is y = Cf(x), differentiate and eliminate C to get y' = f'(x)·y/f(x)",
      "Circles and ellipses are common orthogonal trajectory pairs — recognize these geometric patterns",
      "In complex analysis, the real and imaginary parts of any analytic function form orthogonal families — this generates many examples",
      "For polar coordinate families, replace dr/dθ with −r²/(dr/dθ) in the radial equation",
      "Orthogonal trajectory problems are excellent practice for combining DE techniques: elimination, separation, and integration"
    ]}
    realWorldApplications="Orthogonal trajectories are deeply embedded in physics and engineering. In electrostatics, electric field lines are always orthogonal to equipotential surfaces — this is why field lines are perpendicular to conductors (which are equipotential). Engineers use this principle to design capacitors, shielding, and electrode geometries. In heat transfer, heat flow lines are orthogonal to isotherms (curves of constant temperature). This orthogonality is the basis for the method of curvilinear squares used in conduction analysis and the design of heat sinks. In fluid mechanics, for irrotational (potential) flow, streamlines are orthogonal to equipotential lines. This creates the flow net, a graphical tool for analyzing groundwater flow, aerodynamics, and seepage through dams. In meteorology, wind vectors are approximately perpendicular to isobars (constant pressure lines) due to the Coriolis effect. In cartography, conformal map projections preserve the orthogonality of latitude and longitude lines, essential for navigation. In medical imaging, orthogonal gradient fields are used in MRI to encode spatial information."
    additionalExamples={[
      { equation: "Family: x² + y² = C² (circles)", answer: "y = Kx (lines through origin)", note: "Circles centered at origin ⊥ radial lines — the simplest orthogonal pair" },
      { equation: "Family: y = Ce^x", answer: "y² + 2x = K (parabolas opening left)", note: "y' = y for the family → orthogonal: y' = −1/y → y dy = −dx" },
      { equation: "Family: xy = C (hyperbolas)", answer: "x² − y² = K (hyperbolas rotated 45°)", note: "y' = −y/x for the family → orthogonal: y' = x/y → x² − y² = K" },
    ]}
    faqItems={[
      { question: "What are orthogonal trajectories?", answer: "Curves that intersect every curve of a given family at right angles. If the original family satisfies y' = f(x,y), the orthogonal trajectories satisfy y' = −1/f(x,y)." },
      { question: "How do you find orthogonal trajectories?", answer: "1) Find the DE for the family. 2) Replace y' with −1/y'. 3) Solve the new DE. The solutions are the orthogonal trajectories." },
      { question: "Where are orthogonal trajectories used?", answer: "In physics: electric field lines ⊥ equipotentials, heat flow ⊥ isotherms, fluid flow ⊥ stream functions. In math: conformal mappings and complex analysis." },
      { question: "Can a family be self-orthogonal?", answer: "Yes, rare families are their own orthogonal trajectories. The family of rectangular hyperbolas xy = C is NOT self-orthogonal, but certain circle families are." },
      { question: "How do you handle orthogonal trajectories in polar coordinates?", answer: "In polar form, replace tan(ψ) = r/(dr/dθ) with its negative reciprocal: tan(ψ_orth) = −(dr/dθ)/r, then solve the resulting ODE." },
      { question: "What is the connection to complex analysis?", answer: "For an analytic function f(z) = u(x,y) + iv(x,y), the level curves u = const and v = const are orthogonal trajectories of each other (by the Cauchy-Riemann equations)." },
    ]}
    relatedLinks={[
      { label: "Slope Fields Tutorial", href: "/differential-equation-calculator/tutorials/slope-fields" },
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
      { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
    ]}
  />
);

export default OrthogonalTrajectoriesPage;
