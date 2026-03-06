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
    faqItems={[
      { question: "What are orthogonal trajectories?", answer: "Curves that intersect every curve of a given family at right angles. If the original family satisfies y' = f(x,y), the orthogonal trajectories satisfy y' = −1/f(x,y)." },
      { question: "How do you find orthogonal trajectories?", answer: "1) Find the DE for the family. 2) Replace y' with −1/y'. 3) Solve the new DE. The solutions are the orthogonal trajectories." },
      { question: "Where are orthogonal trajectories used?", answer: "In physics: electric field lines ⊥ equipotentials, heat flow ⊥ isotherms, fluid flow ⊥ stream functions. In math: conformal mappings and complex analysis." },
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
