import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const SlopeFieldCalculatorPage = () => {
  return (
    <CalculatorPageTemplate
      seoTitle="Slope Field Calculator — Graph Direction Fields Online"
      seoDescription="Free slope field calculator and generator. Visualize the direction field for any first-order ODE dy/dx = f(x,y) and understand solution behavior."
      canonicalPath="/differential-equation-calculator/calculators/slope-field-calculator/"
      h1="Slope Field Calculator"
      subtitle="Generate and visualize slope fields (direction fields) for first-order differential equations."
      exampleEquation="dy/dx = x + y"
      exampleDescription="Analyze the slope field for dy/dx = x + y to understand solution curves."
      steps={[
        { number: 1, title: "Evaluate at sample points", content: "Compute dy/dx = x + y at several grid points.", result: "At (0,0): slope = 0; At (1,0): slope = 1; At (0,1): slope = 1" },
        { number: 2, title: "Draw line segments", content: "At each grid point, draw a short line segment with the computed slope.", result: "Arrows show direction of solution curves" },
        { number: 3, title: "Identify solution behavior", content: "The slope field reveals solutions curve upward exponentially.", result: "Solutions follow y = Ce^x − x − 1" },
      ]}
      finalAnswer="y = Ce^x − x − 1"
      explanationTitle="What Is a Slope Field?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">slope field</strong> (also called a direction field) is a visual representation of a first-order differential equation dy/dx = f(x,y).</p>
          <p>Slope fields help you visualize the family of solution curves without actually solving the equation. Each line segment shows the direction a solution curve would travel through that point.</p>
        </div>
      }
      detailedTheory="A slope field provides a geometric picture of all possible solutions to a first-order ODE dy/dx = f(x,y) simultaneously. At each point (x,y) in the plane, the slope f(x,y) is computed and represented as a short line segment with that slope. The collection of these segments creates a visual map of the differential equation's behavior. Solution curves (integral curves) are paths that are tangent to the slope field at every point. The Existence and Uniqueness Theorem guarantees that through every point where f(x,y) and ∂f/∂y are continuous, there passes exactly one solution curve. This means solution curves in a slope field never cross (unless at singular points where uniqueness fails). Slope fields reveal qualitative behavior without explicit solutions: equilibrium solutions appear as horizontal segments (where f(x,y) = 0), indicating constant solutions. The stability of equilibria can be read visually — if nearby slopes point toward the equilibrium, it's stable; if they point away, it's unstable. Isoclines are curves along which the slope is constant: f(x,y) = c for some constant c. Drawing isoclines helps construct slope fields efficiently. For f(x,y) = x + y, the isoclines are lines x + y = c, making the field particularly structured. Autonomous equations dy/dx = g(y) have slope fields with horizontal translational symmetry — the slope depends only on y, not x. This means the slope is the same along any horizontal line, creating characteristic banded patterns. For equations where f depends on both x and y, the slope field typically shows more complex patterns. Nullclines (where dy/dx = 0 or dx/dy = 0) divide the plane into regions of increasing and decreasing solutions, providing a phase-plane analysis framework that extends to systems of ODEs."
      commonMistakes={[
        "Drawing segments too long — they should be short enough not to overlap neighboring points",
        "Confusing slope with direction — a slope of −1 points down-right, not straight down",
        "Thinking solution curves must follow grid lines — solutions are smooth curves tangent to the field",
        "Forgetting that solution curves cannot cross in a region where uniqueness holds",
        "Not computing enough points — sparse grids miss important features like equilibria and funneling behavior",
        "Ignoring the difference between autonomous and non-autonomous equations in interpreting the field"
      ]}
      proTips={[
        "Start by finding isoclines: curves where f(x,y) = constant. Along each isocline, all segments have the same slope",
        "Look for nullclines first (where slope = 0) — these are the most informative features of any slope field",
        "For autonomous equations dy/dx = g(y), the field is constant along horizontal lines — exploit this symmetry",
        "Draw solution curves by following the flow: start at a point and trace the path tangent to segments",
        "Use slope fields to check analytical solutions — the solution curve should be tangent to every segment it crosses",
        "In AP Calculus exams, matching slope fields to equations is a common question type — practice pattern recognition"
      ]}
      realWorldApplications="Slope fields are essential visualization tools in applied mathematics. In ecology, population models like the logistic equation dP/dt = rP(1−P/K) produce slope fields that clearly show the carrying capacity K as a stable equilibrium — all solutions funnel toward it regardless of initial conditions. In epidemiology, SIR model dynamics are visualized through phase plane slope fields that reveal epidemic thresholds and herd immunity levels. In physics, the slope field of a cooling object (Newton's cooling law dT/dt = −k(T−Tₑ)) shows all temperature curves converging toward ambient temperature. In electrical engineering, RC circuit transient analysis uses slope fields to visualize how voltages approach steady-state values. In economics, Solow growth model slope fields show convergence to steady-state capital per worker. Even in machine learning, gradient descent can be understood through the lens of slope fields — the loss landscape's gradient field determines optimization trajectories. Teaching slope fields develops geometric intuition that makes differential equations more accessible than purely algebraic approaches."
      additionalExamples={[
        { equation: "dy/dx = −y", answer: "y = Ce⁻ˣ (exponential decay)", note: "Slopes are negative above x-axis, positive below — all solutions approach y = 0" },
        { equation: "dy/dx = y(1 − y)", answer: "Logistic solutions with equilibria at y=0 (unstable) and y=1 (stable)", note: "Slope field shows funneling toward y = 1 from both directions" },
        { equation: "dy/dx = x/y", answer: "x² − y² = C (hyperbolas)", note: "Slopes are zero along y-axis, undefined along x-axis — creates a saddle-like pattern" },
      ]}
      faqItems={[
        { question: "What is a slope field?", answer: "A slope field is a graphical representation of a differential equation dy/dx = f(x,y). At each point, a short line segment shows the slope of the solution passing through that point." },
        { question: "How do you draw a slope field?", answer: "Choose grid points (x,y), compute f(x,y) at each point, and draw a short line segment with that slope. More points give a more detailed picture." },
        { question: "What are isoclines?", answer: "Isoclines are curves where f(x,y) = constant. Along an isocline, all line segments have the same slope. They help you draw slope fields efficiently." },
        { question: "Can solution curves cross in a slope field?", answer: "No — by the Uniqueness Theorem, solution curves cannot cross at points where f and ∂f/∂y are continuous. Apparent crossings indicate singular points." },
        { question: "How do slope fields relate to equilibrium solutions?", answer: "Equilibrium solutions correspond to horizontal segments in the slope field (where dy/dx = 0). Stable equilibria have nearby slopes pointing toward them." },
        { question: "What is an autonomous slope field?", answer: "When dy/dx = g(y) depends only on y, the slope field has horizontal symmetry — slopes are the same along any horizontal line. This simplifies analysis significantly." },
      ]}
      relatedLinks={[
        { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
        { label: "Slope Fields Tutorial", href: "/differential-equation-calculator/tutorials/slope-fields" },
        { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., slope field dy/dx = x + y" buttonLabel="Generate" />
      }
    />
  );
};

export default SlopeFieldCalculatorPage;
