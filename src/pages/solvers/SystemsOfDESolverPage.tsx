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
        { number: 3, title: "Find eigenvector", content: "(A − 2I)v = 0: [[1,−1],[1,−1]]v = 0 → v = [1, 1].", result: "v = [1, 1]" },
        { number: 4, title: "Find generalized eigenvector", content: "(A − 2I)w = v: [[1,−1],[1,−1]]w = [1,1] → w = [1, 0] works.", result: "w = [1, 0]" },
        { number: 5, title: "Write general solution", content: "X = C₁e^(2t)[1,1] + C₂e^(2t)(t[1,1] + [1,0]).", result: "x = (C₁+C₂t+C₂)e^(2t), y = (C₁+C₂t)e^(2t)" },
      ]}
      finalAnswer="x = (C₁ + C₂ + C₂t)e^(2t),  y = (C₁ + C₂t)e^(2t)"
      explanationTitle="Solving Systems of Differential Equations"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">system of differential equations</strong> involves multiple unknown functions and their derivatives, coupled together. The general linear system has the form X' = AX, where X is a vector and A is a constant matrix.</p>
          <p>The solution method uses <strong className="text-foreground">eigenvalues and eigenvectors</strong> of A. Each eigenvalue-eigenvector pair contributes a solution component e^(λt)·v to the general solution.</p>
          <p><strong className="text-foreground">Phase portraits</strong> visualize the trajectories in state space, revealing equilibrium types: nodes, saddles, spirals, and centers, each determined by the eigenvalue structure.</p>
        </div>
      }
      detailedTheory="Systems of linear ODEs X' = AX are solved by reducing to eigenvalue problems. The characteristic equation det(A − λI) = 0 yields eigenvalues λ₁, λ₂, .... For each eigenvalue, eigenvectors v satisfying (A − λI)v = 0 provide solution components X = ve^(λt). Distinct eigenvalues guarantee independent solutions. For complex eigenvalues α ± βi with eigenvector p + iq, the real solutions are e^(αt)[p·cos(βt) − q·sin(βt)] and e^(αt)[p·sin(βt) + q·cos(βt)]. For defective matrices (repeated eigenvalues with insufficient eigenvectors), generalized eigenvectors w satisfying (A − λI)w = v provide solutions (tv + w)e^(λt). The matrix exponential e^(At) gives the complete solution operator: X(t) = e^(At)X(0). For diagonalizable A = PDP⁻¹, e^(At) = Pe^(Dt)P⁻¹. Phase portrait classification: real negative eigenvalues → stable node; real positive → unstable node; opposite signs → saddle; complex with negative real part → stable spiral; positive real part → unstable spiral; pure imaginary → center. Nonlinear systems X' = F(X) are analyzed by linearization near equilibria: the Jacobian matrix J = DF(X*) determines local behavior via the Hartman-Grobman theorem."
      commonMistakes={[
        "Writing the matrix A incorrectly from the system equations — each row of A corresponds to one equation, columns correspond to variables",
        "Computing the characteristic polynomial incorrectly — det(A − λI) requires careful expansion, especially for 3×3 and larger matrices",
        "Forgetting generalized eigenvectors for defective (non-diagonalizable) matrices with repeated eigenvalues",
        "Not converting complex eigenvectors to real solutions — use Euler's formula to extract real and imaginary parts",
        "Mixing up eigenvalues and eigenvectors when assembling the general solution — each λ pairs with its own v",
        "In phase portraits, confusing the stability direction — λ < 0 is stable (trajectories approach equilibrium), λ > 0 is unstable"
      ]}
      proTips={[
        "For 2×2 systems, the eigenvalues satisfy λ² − tr(A)λ + det(A) = 0 — use trace and determinant shortcuts",
        "Phase portrait type depends only on eigenvalues: tr² − 4det > 0 → nodes/saddle; tr² − 4det < 0 → spirals/center",
        "For nonhomogeneous X' = AX + G(t), use variation of parameters: X = e^(At)∫e^(−At)G dt",
        "Convert higher-order ODEs to first-order systems: y'' + py' + qy = 0 becomes x₁' = x₂, x₂' = −qx₁ − px₂",
        "The matrix exponential e^(At) can be computed via eigendecomposition, Cayley-Hamilton, or Putzer's algorithm",
        "Stability of X* requires ALL eigenvalues of J(X*) to have negative real parts — even one positive eigenvalue means instability"
      ]}
      realWorldApplications="Systems of DEs model all coupled dynamical phenomena. In ecology, the Lotka-Volterra predator-prey model couples predator and prey populations. In electrical engineering, networks with multiple loops produce coupled circuit equations. In mechanical engineering, multi-degree-of-freedom vibration systems (vehicles, buildings, machines) are modeled as coupled second-order systems reduced to first-order form. In epidemiology, the SIR model couples susceptible, infected, and recovered populations. Chemical reaction networks with multiple species produce systems of coupled rate equations. In control theory, state-space representations X' = AX + BU, Y = CX model multi-input multi-output systems. In neuroscience, networks of neurons are modeled as coupled oscillator systems, and the FitzHugh-Nagumo model couples voltage and recovery variables."
      additionalExamples={[
        { equation: "x' = −x + 2y, y' = −2x − y", answer: "X = e^(−t)[C₁cos(2t)+C₂sin(2t)] (spiral)", note: "λ = −1±2i: stable spiral — damped oscillation" },
        { equation: "x' = x, y' = −y", answer: "x = C₁eᵗ, y = C₂e^(−t)", note: "Eigenvalues ±1: saddle point — unstable along x-axis" },
        { equation: "x' = y, y' = −x (harmonic oscillator)", answer: "x = C₁cos(t)+C₂sin(t), y = −C₁sin(t)+C₂cos(t)", note: "λ = ±i: center — perpetual circular orbits" },
      ]}
      faqItems={[
        { question: "What is a system of differential equations?", answer: "A set of two or more coupled ODEs involving multiple dependent variables and their derivatives. In matrix form: X' = AX where X is a vector." },
        { question: "How do you solve systems of ODEs?", answer: "Write in matrix form X' = AX, find eigenvalues from det(A−λI)=0, find eigenvectors from (A−λI)v=0, then combine: X = Σcᵢvᵢe^(λᵢt)." },
        { question: "What are phase portraits?", answer: "Phase portraits plot trajectories in state space (x,y-plane). They reveal equilibrium types (nodes, saddles, spirals, centers) and help visualize long-term system behavior." },
        { question: "What happens with complex eigenvalues?", answer: "Complex eigenvalues α±βi produce oscillatory solutions with exponential envelopes: spirals (α≠0) or centers (α=0). Use Euler's formula to extract real solutions." },
        { question: "How do you convert a higher-order ODE to a system?", answer: "Introduce new variables: let x₁ = y, x₂ = y', etc. Then y'' + py' + qy = 0 becomes x₁' = x₂, x₂' = −qx₁ − px₂ — a first-order system." },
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
