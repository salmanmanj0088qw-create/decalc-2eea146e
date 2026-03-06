import { useState } from "react";
import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const PartialDiffEqSolverPage = () => {
  const [equation, setEquation] = useState("");

  return (
    <SolverPageTemplate
      seoTitle="Partial Differential Equation Solver — Solve PDEs Step by Step"
      seoDescription="Free partial differential equation solver. Solve common PDEs including heat, wave, and Laplace equations using separation of variables."
      canonicalPath="/differential-equation-calculator/solvers/partial-differential-equation-solver/"
      h1="Partial Differential Equation Solver"
      subtitle="Solve common PDEs using separation of variables, Fourier series, and other analytical methods."
      exampleEquation="∂u/∂t = k·∂²u/∂x² (heat equation)"
      exampleDescription="Solve the heat equation on [0, L] with u(0,t) = u(L,t) = 0 and u(x,0) = sin(πx/L)."
      steps={[
        { number: 1, title: "Assume separable solution", content: "Let u(x,t) = X(x)·T(t). Substitute into the PDE.", result: "X·T' = k·X''·T" },
        { number: 2, title: "Separate variables", content: "T'/(kT) = X''/X = −λ (both must equal a constant).", result: "X'' + λX = 0,  T' + kλT = 0" },
        { number: 3, title: "Solve spatial equation", content: "With boundary conditions X(0) = X(L) = 0: λₙ = (nπ/L)², Xₙ = sin(nπx/L).", result: "Xₙ = sin(nπx/L)" },
        { number: 4, title: "Solve temporal equation", content: "T' = −k(nπ/L)²T → Tₙ = e^(−k(nπ/L)²t).", result: "Tₙ = e^(−k(nπ/L)²t)" },
        { number: 5, title: "Apply initial condition", content: "u(x,0) = sin(πx/L) matches n = 1 exactly.", result: "u(x,t) = e^(−k(π/L)²t)·sin(πx/L)" },
      ]}
      finalAnswer="u(x,t) = e^(−k(π/L)²t)·sin(πx/L)"
      explanationTitle="What Is a Partial Differential Equation?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">partial differential equation (PDE)</strong> involves partial derivatives of a function of multiple variables. Unlike ODEs which depend on one variable, PDEs describe phenomena in space and time: heat flow, wave propagation, fluid dynamics, and quantum mechanics.</p>
          <p><strong className="text-foreground">Separation of variables</strong> is the most common analytical method: assume the solution is a product of functions, each depending on only one variable. This transforms the PDE into a set of ODEs.</p>
        </div>
      }
      faqItems={[
        { question: "What is the difference between ODE and PDE?", answer: "An ODE has derivatives with respect to one variable. A PDE has partial derivatives with respect to multiple variables (e.g., x and t). PDEs are generally harder to solve." },
        { question: "What is separation of variables for PDEs?", answer: "Assume u(x,t) = X(x)·T(t), substitute into the PDE, and separate into ODEs for X and T. Each ODE can be solved independently." },
        { question: "What are the main types of PDEs?", answer: "The three classic PDEs are: the heat equation (∂u/∂t = k∂²u/∂x², parabolic), the wave equation (∂²u/∂t² = c²∂²u/∂x², hyperbolic), and Laplace's equation (∂²u/∂x² + ∂²u/∂y² = 0, elliptic)." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
        { label: "Power Series Calculator", href: "/differential-equation-calculator/calculators/power-series-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter a partial differential equation</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., ∂u/∂t = k·∂²u/∂x²" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Solve PDE</Button>
          </div>
        </div>
      }
    />
  );
};

export default PartialDiffEqSolverPage;
