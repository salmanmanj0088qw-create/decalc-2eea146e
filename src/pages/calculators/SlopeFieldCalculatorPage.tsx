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
          <p>Slope fields help you visualize the family of solution curves without actually solving the equation.</p>
        </div>
      }
      faqItems={[
        { question: "What is a slope field?", answer: "A slope field is a graphical representation of a differential equation dy/dx = f(x,y)." },
        { question: "How do you draw a slope field?", answer: "Choose grid points (x,y), compute f(x,y) at each point, and draw a short line segment with that slope." },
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
