import { useState } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const SlopeFieldCalculatorPage = () => {
  const [equation, setEquation] = useState("");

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
        { number: 3, title: "Identify solution behavior", content: "The slope field reveals solutions curve upward exponentially. The line y = −x − 1 is an equilibrium.", result: "Solutions follow y = Ce^x − x − 1" },
      ]}
      finalAnswer="y = Ce^x − x − 1"
      explanationTitle="What Is a Slope Field?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">slope field</strong> (also called a direction field) is a visual representation of a first-order differential equation dy/dx = f(x,y). At each point (x,y) in the plane, a small line segment is drawn with slope f(x,y).</p>
          <p>Slope fields help you visualize the family of solution curves without actually solving the equation. They're especially useful for equations that don't have closed-form solutions. On the AP Calculus exam, students must be able to sketch and interpret slope fields.</p>
        </div>
      }
      faqItems={[
        { question: "What is a slope field?", answer: "A slope field is a graphical representation of a differential equation dy/dx = f(x,y), where short line segments at grid points show the slope of solution curves at those points." },
        { question: "How do you draw a slope field?", answer: "Choose grid points (x,y), compute f(x,y) at each point, and draw a short line segment with that slope. Repeat for enough points to see the pattern." },
        { question: "What is the difference between a slope field and a phase portrait?", answer: "A slope field visualizes a single first-order ODE. A phase portrait shows trajectories for a system of ODEs in state space. Slope fields work for dy/dx = f(x,y); phase portraits work for systems like dx/dt, dy/dt." },
      ]}
      relatedLinks={[
        { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
        { label: "Slope Fields Tutorial", href: "/differential-equation-calculator/tutorials/slope-fields" },
        { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter dy/dx = f(x,y)</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., x + y" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Generate</Button>
          </div>
        </div>
      }
    />
  );
};

export default SlopeFieldCalculatorPage;
