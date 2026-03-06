import { useState } from "react";
import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const SystemsOfDESolverPage = () => {
  const [equation, setEquation] = useState("");

  return (
    <SolverPageTemplate
      seoTitle="Systems of Differential Equations Solver — Step by Step"
      seoDescription="Free systems of differential equations solver. Solve systems of ODEs using eigenvalues and eigenvectors with step-by-step solutions."
      canonicalPath="/differential-equation-calculator/solvers/systems-of-differential-equations/"
      h1="Systems of Differential Equations Solver"
      subtitle="Solve systems of linear ODEs using eigenvalues, eigenvectors, and matrix methods."
      exampleEquation="x' = 3x − y,  y' = x + y"
      exampleDescription="Solve the system x' = 3x − y, y' = x + y using the eigenvalue method."
      steps={[
        { number: 1, title: "Write in matrix form", content: "X' = AX where A = [[3, −1], [1, 1]].", result: "A = [[3, −1], [1, 1]]" },
        { number: 2, title: "Find eigenvalues", content: "det(A − λI) = (3−λ)(1−λ)+1 = λ² − 4λ + 4 = (λ−2)² = 0.", result: "λ = 2 (repeated)" },
        { number: 3, title: "Find eigenvector", content: "(A − 2I)v = 0 → [[1,−1],[1,−1]]v = 0 → v = [1, 1].", result: "v = [1, 1]" },
        { number: 4, title: "Find generalized eigenvector", content: "(A − 2I)w = v → w = [0, −1] works.", result: "w = [0, −1]" },
        { number: 5, title: "Write general solution", content: "X = C₁e^(2t)[1,1] + C₂e^(2t)(t[1,1] + [0,−1]).", result: "x = C₁e^(2t) + C₂te^(2t),  y = C₁e^(2t) + C₂(t−1)e^(2t)" },
      ]}
      finalAnswer="x = C₁e^(2t) + C₂te^(2t),  y = C₁e^(2t) + C₂(t−1)e^(2t)"
      explanationTitle="Solving Systems of Differential Equations"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">system of differential equations</strong> involves multiple unknown functions and their derivatives. Linear systems can be written in matrix form X' = AX, where A is the coefficient matrix.</p>
          <p>The solution method uses <strong className="text-foreground">eigenvalues and eigenvectors</strong> of matrix A. For distinct real eigenvalues, the solution is a sum of terms C·e^(λt)·v. Complex eigenvalues produce oscillating solutions, and repeated eigenvalues require generalized eigenvectors.</p>
        </div>
      }
      faqItems={[
        { question: "What is a system of differential equations?", answer: "A set of two or more ODEs involving multiple dependent variables and their derivatives. Example: x' = ax + by, y' = cx + dy." },
        { question: "How do you solve systems of ODEs?", answer: "Write in matrix form X' = AX, find eigenvalues and eigenvectors of A, then construct the general solution from the eigenspaces." },
        { question: "What are phase portraits?", answer: "Phase portraits visualize the trajectories of a system in state space (x,y plane). The eigenvalues determine the type: nodes, spirals, saddle points, or centers." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "General Solution Calculator", href: "/differential-equation-calculator/solvers/general-solution-calculator" },
        { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <div className="card-elevated p-6 sm:p-8">
          <label className="block text-sm text-muted-foreground mb-2">Enter a system of ODEs</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={equation} onChange={(e) => setEquation(e.target.value)} placeholder="e.g., x' = 3x − y, y' = x + y" className="flex-1 h-14 px-5 rounded-lg border border-input bg-background font-mono text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <Button variant="solve" size="xl"><Play className="h-5 w-5" /> Solve System</Button>
          </div>
        </div>
      }
    />
  );
};

export default SystemsOfDESolverPage;
