import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const SlopeFieldsTutorialPage = () => (
  <TutorialPageTemplate
    seoTitle="Slope Fields — How to Sketch & Interpret Direction Fields"
    seoDescription="Learn how to sketch and interpret slope fields (direction fields) for first-order ODEs. Step-by-step tutorial with examples for AP Calculus."
    canonicalPath="/differential-equation-calculator/tutorials/slope-fields/"
    h1="Slope Fields Tutorial"
    subtitle="Learn how to sketch, read, and interpret slope fields for first-order differential equations."
    exampleEquation="dy/dx = x − y"
    exampleDescription="Sketch and analyze the slope field for dy/dx = x − y."
    steps={[
      { number: 1, title: "Choose grid points", content: "Select a grid of (x,y) values, e.g., x,y ∈ {−2,−1,0,1,2}.", result: "25 grid points to evaluate" },
      { number: 2, title: "Compute slopes", content: "At each (x,y), compute dy/dx = x − y. At (0,0): 0. At (1,0): 1. At (0,1): −1. At (1,1): 0.", result: "Slopes computed at all grid points" },
      { number: 3, title: "Draw line segments", content: "At each point, draw a short line segment with the calculated slope.", result: "Slope field reveals solution curves approaching y = x − 1" },
      { number: 4, title: "Identify equilibrium", content: "dy/dx = 0 when x = y. The line y = x is where slopes are zero (isocline).", result: "Isocline: y = x (zero slope)" },
    ]}
    finalAnswer="Solutions approach y = x − 1 as x → ∞"
    explanationTitle="Understanding Slope Fields"
    explanationContent={
      <div className="space-y-3">
        <p>A <strong className="text-foreground">slope field</strong> is a visual tool for understanding first-order ODEs without solving them analytically. At each point (x,y), the slope dy/dx = f(x,y) is represented by a small line segment.</p>
        <p><strong className="text-foreground">Isoclines</strong> are curves where the slope is constant. For dy/dx = f(x,y), the isocline for slope m is the curve f(x,y) = m. Nullclines (m = 0) are especially important.</p>
        <p>Slope fields are a core topic in AP Calculus BC and are tested on both multiple choice and free response sections.</p>
      </div>
    }
    faqItems={[
      { question: "What is a slope field in calculus?", answer: "A slope field is a graphical representation of a differential equation dy/dx = f(x,y). Short line segments at grid points show the slope of solution curves, allowing you to visualize solutions without solving the equation." },
      { question: "How do you match a slope field to a differential equation?", answer: "Check specific points: if the slope field shows horizontal segments (slope = 0) along a curve, set f(x,y) = 0 and see which equation matches. Also check if slopes depend on x only, y only, or both." },
      { question: "What are isoclines?", answer: "Isoclines are curves where the slope is constant. For dy/dx = f(x,y), the m-isocline is the curve f(x,y) = m. All line segments along an isocline have the same slope." },
    ]}
    relatedLinks={[
      { label: "Slope Field Calculator", href: "/differential-equation-calculator/calculators/slope-field-calculator" },
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      { label: "Orthogonal Trajectories", href: "/differential-equation-calculator/tutorials/orthogonal-trajectories" },
      { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
    ]}
  />
);

export default SlopeFieldsTutorialPage;
