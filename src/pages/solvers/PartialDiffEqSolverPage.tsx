import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const PartialDiffEqSolverPage = () => {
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
        { number: 2, title: "Separate variables", content: "Divide by kXT: T'/(kT) = X''/X = −λ (both sides must equal a constant).", result: "X'' + λX = 0,  T' + kλT = 0" },
        { number: 3, title: "Solve spatial equation with BCs", content: "X(0) = X(L) = 0: eigenvalues λₙ = (nπ/L)², eigenfunctions Xₙ = sin(nπx/L).", result: "Xₙ = sin(nπx/L), λₙ = (nπ/L)²" },
        { number: 4, title: "Solve temporal equation", content: "T' + k(nπ/L)²T = 0 → Tₙ = e^(−k(nπ/L)²t).", result: "Tₙ = e^(−k(nπ/L)²t)" },
        { number: 5, title: "Apply initial condition", content: "u(x,0) = sin(πx/L) matches n = 1 directly.", result: "u(x,t) = e^(−k(π/L)²t)·sin(πx/L)" },
      ]}
      finalAnswer="u(x,t) = e^(−k(π/L)²t)·sin(πx/L)"
      explanationTitle="What Is a Partial Differential Equation?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">partial differential equation (PDE)</strong> involves partial derivatives of a function of two or more independent variables. Unlike ODEs (one independent variable), PDEs describe phenomena that vary in both space and time.</p>
          <p>The three canonical types of second-order linear PDEs are:</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong className="text-foreground">Heat equation</strong> (parabolic): uₜ = k·uₓₓ — models diffusion and heat conduction</li>
            <li><strong className="text-foreground">Wave equation</strong> (hyperbolic): uₜₜ = c²·uₓₓ — models vibrations and wave propagation</li>
            <li><strong className="text-foreground">Laplace equation</strong> (elliptic): uₓₓ + uyy = 0 — models steady-state equilibrium</li>
          </ul>
          <p><strong className="text-foreground">Separation of variables</strong> is the primary analytical method: assume u(x,t) = X(x)·T(t) and split the PDE into separate ODEs.</p>
        </div>
      }
      detailedTheory="Partial differential equations govern virtually all continuous physical phenomena. The classification into parabolic, hyperbolic, and elliptic types (based on the discriminant of the principal part) determines the nature of solutions and the appropriate boundary/initial conditions. The heat equation uₜ = kuₓₓ describes diffusion: solutions smooth out over time (infinite propagation speed). The wave equation uₜₜ = c²uₓₓ describes propagation: disturbances travel at finite speed c (d'Alembert's solution u = f(x−ct) + g(x+ct)). Laplace's equation ∇²u = 0 describes equilibrium: solutions (harmonic functions) satisfy the mean value property. Separation of variables assumes u = X(x)T(t) and splits the PDE into linked ODEs via a separation constant λ. Boundary conditions determine the eigenvalues λₙ and eigenfunctions Xₙ (forming a complete orthogonal set). Initial conditions determine the Fourier coefficients cₙ = ⟨u₀, Xₙ⟩/⟨Xₙ, Xₙ⟩ via orthogonality. Sturm-Liouville theory guarantees real eigenvalues, orthogonal eigenfunctions, and completeness. For non-rectangular domains, coordinate-adapted separation (polar, cylindrical, spherical) produces Bessel functions, Legendre polynomials, and spherical harmonics. Green's functions provide the impulse response: the solution for arbitrary forcing is u = ∫G(x,ξ,t)f(ξ)dξ."
      commonMistakes={[
        "Confusing PDEs with ODEs — PDEs have multiple independent variables and partial derivatives, requiring both boundary AND initial conditions",
        "Applying only initial conditions without boundary conditions — PDEs need conditions at spatial boundaries as well as initial time",
        "Using the wrong type of conditions — the heat equation needs one initial condition, the wave equation needs two (position and velocity)",
        "Not checking that eigenvalues are positive (for Dirichlet problems) — negative eigenvalues produce growing solutions that violate physical constraints",
        "Forgetting to compute Fourier coefficients from the initial condition — the coefficients are determined by orthogonality projections",
        "Attempting separation of variables on domains or equations where it doesn't apply — not all PDEs and geometries are separable"
      ]}
      proTips={[
        "Classify the PDE first (parabolic, hyperbolic, elliptic) — this determines what conditions are needed and what solution behavior to expect",
        "For the heat equation, solutions decay exponentially in time — higher modes decay faster, so only low modes matter at large times",
        "For the wave equation, d'Alembert's formula u = [f(x−ct) + f(x+ct)]/2 + (1/2c)∫g(s)ds handles infinite domains directly",
        "Use Fourier sine series for Dirichlet BCs (u=0 at boundaries) and Fourier cosine series for Neumann BCs (uₓ=0 at boundaries)",
        "The maximum principle for the heat and Laplace equations: the maximum temperature occurs at the boundary or initial time, never in the interior",
        "For Laplace's equation in polar coordinates, the separated solutions are rⁿcos(nθ) and rⁿsin(nθ) — harmonic polynomials"
      ]}
      realWorldApplications="PDEs are the language of continuum physics and engineering. The heat equation models thermal conduction in solids, semiconductor devices, and biological tissue. The wave equation describes vibrating strings, membranes, acoustic waves, electromagnetic waves, and seismic waves. Laplace's equation governs electrostatics, steady-state heat flow, incompressible fluid potential flow, and gravitational potential. The Navier-Stokes equations (nonlinear PDEs) describe all fluid motion — from aircraft aerodynamics to blood flow. Maxwell's equations (coupled PDEs) govern all electromagnetic phenomena. The Schrödinger equation in quantum mechanics is a PDE that determines atomic and molecular behavior. In finance, the Black-Scholes PDE prices options. In machine learning, diffusion models (based on the heat equation) generate state-of-the-art images and text."
      additionalExamples={[
        { equation: "uₜₜ = c²uₓₓ, u(0,t)=u(L,t)=0", answer: "u = Σ[Aₙcos(nπct/L) + Bₙsin(nπct/L)]sin(nπx/L)", note: "Wave equation — vibrating string with fixed endpoints" },
        { equation: "uₓₓ + uyy = 0 on disk r < a", answer: "u = Σ(Aₙrⁿcos(nθ) + Bₙrⁿsin(nθ))", note: "Laplace equation in polar — steady-state temperature on a disk" },
        { equation: "uₜ = uₓₓ, u(x,0) = x(1−x)", answer: "u = Σ cₙe^(−n²π²t)sin(nπx)", note: "Heat equation with quadratic initial temperature" },
      ]}
      faqItems={[
        { question: "What is the difference between ODE and PDE?", answer: "An ODE has one independent variable and ordinary derivatives. A PDE has multiple independent variables (e.g., x and t) and partial derivatives." },
        { question: "What is separation of variables for PDEs?", answer: "Assume u(x,t) = X(x)·T(t), substitute into the PDE, and divide to separate x-terms from t-terms. Each side must equal a constant λ, producing two ODEs." },
        { question: "What are the main types of PDEs?", answer: "Heat equation (parabolic, diffusion), wave equation (hyperbolic, propagation), and Laplace's equation (elliptic, equilibrium). Classification depends on the discriminant B²−4AC." },
        { question: "What are boundary conditions for PDEs?", answer: "Dirichlet (specify u at boundaries), Neumann (specify ∂u/∂n at boundaries), or Robin (mix of u and ∂u/∂n). These determine the eigenvalues in separation of variables." },
        { question: "Can all PDEs be solved analytically?", answer: "No. Most nonlinear PDEs and PDEs on irregular domains require numerical methods (finite differences, finite elements, spectral methods). Analytical solutions exist mainly for linear PDEs on simple geometries." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
        { label: "Power Series Calculator", href: "/differential-equation-calculator/calculators/power-series-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., separation of variables ∂u/∂t = k·∂²u/∂x²" buttonLabel="Solve PDE" />
      }
    />
  );
};

export default PartialDiffEqSolverPage;
