import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const SystemsOfDESolverPage = () => {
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
        { number: 3, title: "Find eigenvector", content: "(A − 2I)v = 0 → v = [1, 1].", result: "v = [1, 1]" },
        { number: 4, title: "Find generalized eigenvector", content: "(A − 2I)w = v → w = [0, −1].", result: "w = [0, −1]" },
        { number: 5, title: "Write general solution", content: "X = C₁e^(2t)[1,1] + C₂e^(2t)(t[1,1] + [0,−1]).", result: "x = C₁e^(2t) + C₂te^(2t),  y = C₁e^(2t) + C₂(t−1)e^(2t)" },
      ]}
      finalAnswer="x = C₁e^(2t) + C₂te^(2t),  y = C₁e^(2t) + C₂(t−1)e^(2t)"
      explanationTitle="Solving Systems of Differential Equations"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">system of differential equations</strong> involves multiple unknown functions and their derivatives.</p>
          <p>The solution method uses <strong className="text-foreground">eigenvalues and eigenvectors</strong> of matrix A.</p>
        </div>
      }
      faqItems={[
        { question: "What is a system of differential equations?", answer: "A set of two or more ODEs involving multiple dependent variables and their derivatives." },
        { question: "How do you solve systems of ODEs?", answer: "Write in matrix form X' = AX, find eigenvalues and eigenvectors of A." },
        { question: "What are phase portraits?", answer: "Phase portraits visualize the trajectories of a system in state space." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "General Solution Calculator", href: "/differential-equation-calculator/solvers/general-solution-calculator" },
        { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., system x' = 3x − y, y' = x + y" buttonLabel="Solve System" />
      }
    />
  );
};

export default SystemsOfDESolverPage;
