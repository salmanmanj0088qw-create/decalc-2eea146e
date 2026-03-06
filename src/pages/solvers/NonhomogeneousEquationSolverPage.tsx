import { useState } from "react";
import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const NonhomogeneousEquationSolverPage = () => {
  const [equation, setEquation] = useState("");

  return (
    <SolverPageTemplate
      seoTitle="Nonhomogeneous Differential Equation Solver — Step by Step"
      seoDescription="Free nonhomogeneous differential equation solver. Find particular and general solutions using undetermined coefficients or variation of parameters."
      canonicalPath="/differential-equation-calculator/solvers/nonhomogeneous-equation-solver/"
      h1="Nonhomogeneous Differential Equation Solver"
      subtitle="Solve nonhomogeneous ODEs of the form y'' + by' + cy = g(x) with detailed step-by-step solutions."
      exampleEquation="y'' − 3y' + 2y = 4eˣ"
      exampleDescription="Find the general solution of y'' − 3y' + 2y = 4eˣ using undetermined coefficients."
      steps={[
        { number: 1, title: "Solve the homogeneous part", content: "Characteristic equation: r² − 3r + 2 = 0 → (r−1)(r−2) = 0.", result: "yc = C₁eˣ + C₂e²ˣ" },
        { number: 2, title: "Guess a particular solution", content: "Since g(x) = 4eˣ and eˣ is already in yc, multiply by x.", result: "yp = Axeˣ" },
        { number: 3, title: "Substitute yp into the ODE", content: "Find yp' = A(eˣ + xeˣ), yp'' = A(2eˣ + xeˣ). Substitute and simplify.", result: "A(2eˣ + xeˣ) − 3A(eˣ + xeˣ) + 2Axeˣ = 4eˣ → −Aeˣ = 4eˣ" },
        { number: 4, title: "Solve for A", content: "−A = 4.", result: "A = −4" },
        { number: 5, title: "Write the general solution", content: "y = yc + yp.", result: "y = C₁eˣ + C₂e²ˣ − 4xeˣ" },
      ]}
      finalAnswer="y(x) = C₁eˣ + C₂e²ˣ − 4xeˣ"
      explanationTitle="What Is a Nonhomogeneous Differential Equation?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">nonhomogeneous differential equation</strong> has the form y'' + p(x)y' + q(x)y = g(x), where g(x) ≠ 0. The right-hand side g(x) is called the forcing function.</p>
          <p>The general solution has two parts: the <strong className="text-foreground">complementary solution yc</strong> (solving the homogeneous version) and a <strong className="text-foreground">particular solution yp</strong> (any single solution of the full equation).</p>
          <p>Two main methods to find yp: <strong className="text-foreground">undetermined coefficients</strong> (for polynomial, exponential, sine/cosine forcing) and <strong className="text-foreground">variation of parameters</strong> (works for any g(x)).</p>
        </div>
      }
      faqItems={[
        { question: "What makes a differential equation nonhomogeneous?", answer: "A nonhomogeneous ODE has a non-zero right-hand side: g(x) ≠ 0. The term g(x) represents an external forcing function." },
        { question: "What is a particular solution?", answer: "A particular solution yp is any single solution of the nonhomogeneous equation. Combined with the complementary solution yc, it gives the general solution y = yc + yp." },
        { question: "When do I multiply my guess by x?", answer: "If your initial guess for yp is already part of the complementary solution yc, multiply by x (or x² for double repetition) to get a linearly independent particular solution." },
        { question: "What is variation of parameters?", answer: "An alternative method that works for any forcing function g(x). It uses the Wronskian of the fundamental solutions to construct yp via integrals." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Undetermined Coefficients Method", href: "/differential-equation-calculator/methods/undetermined-coefficients" },
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
        { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
      ]}
      solverInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter a nonhomogeneous ODE</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., y'' - 3y' + 2y = 4e^x" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Solve</Button>
          </div>
        </div>
      }
    />
  );
};

export default NonhomogeneousEquationSolverPage;
