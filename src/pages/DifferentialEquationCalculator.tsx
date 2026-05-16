import { useState, lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import StepByStepSolution from "@/components/calculator/StepByStepSolution";
import ExampleEquations from "@/components/calculator/ExampleEquations";
import FrobeniusExamples from "@/components/calculator/FrobeniusExamples";
import ExplanationSection from "@/components/calculator/ExplanationSection";
import FAQSection from "@/components/calculator/FAQSection";
import InternalLinks from "@/components/calculator/InternalLinks";
import { Sparkles, TrendingUp, Shield, BookOpen, GraduationCap, Wrench, Calculator } from "lucide-react";
import AuthorBio from "@/components/calculator/AuthorBio";
import TopicClusters from "@/components/calculator/TopicClusters";
import DailyProblemCard from "@/components/calculator/DailyProblemCard";
import AdsterraAd from "@/components/AdsterraAd";

// Lazy-load the heavy solver UI (pulls in mathjs + algebrite ~900KB).
// The page shell, hero, SEO content, and footer render immediately for fast LCP.
const DynamicEquationInput = lazy(() =>
  import("@/components/calculator/DynamicEquationInput")
);

/** Lightweight placeholder shown while the math engine streams in. */
const InputSkeleton = () => (
  <div className="card-elevated p-4 sm:p-6 animate-pulse">
    <div className="h-12 bg-muted rounded-lg mb-3" />
    <div className="flex gap-2">
      <div className="h-10 flex-1 bg-muted rounded-lg" />
      <div className="h-10 w-24 bg-muted rounded-lg" />
    </div>
  </div>
);

const DifferentialEquationCalculator = () => {
  const [solution, setSolution] = useState<{
    equation: string;
    steps: { number: number; title: string; content: string; result?: string }[];
    finalAnswer: string;
  } | null>(null);

  return (
    <>
      <Helmet>
        <title>Differential Equation Calculator — Solve Any ODE Free with Steps ✓</title>
        <meta name="description" content="Solve any differential equation instantly: dy/dx = x·y → y = C·e^(x²/2). Free ODE & PDE calculator with full step-by-step working — separable, linear, exact, Bernoulli, 2nd-order, systems. No sign-up." />
        <link rel="canonical" href="https://www.diffcalculator.com/" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta property="og:title" content="Differential Equation Calculator — Solve Any ODE Free with Steps" />
        <meta property="og:description" content="Solve any ODE or PDE instantly with full step-by-step working. Separable, linear, exact, Bernoulli, 2nd-order, systems. 100% free, verified, no sign-up." />
        <meta property="og:url" content="https://www.diffcalculator.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="DiffCalc" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Differential Equation Calculator",
          description: "Free online differential equation calculator with step-by-step solutions. Solve first-order, second-order, linear and nonlinear ODEs and PDEs instantly.",
          url: "https://www.diffcalculator.com/",
          applicationCategory: "EducationalApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What types of differential equations can this calculator solve?", acceptedAnswer: { "@type": "Answer", text: "Our calculator solves first-order ODEs (separable, linear, exact, Bernoulli), second-order ODEs (homogeneous, nonhomogeneous with constant coefficients), higher-order linear ODEs, and provides guidance for PDEs." } },
            { "@type": "Question", name: "Does the calculator show step-by-step solutions?", acceptedAnswer: { "@type": "Answer", text: "Yes! Every solution includes a detailed step-by-step breakdown with mathematical reasoning, intermediate results, and the final solution." } },
            { "@type": "Question", name: "Is this calculator free to use?", acceptedAnswer: { "@type": "Answer", text: "Yes, our differential equation calculator is completely free with unlimited equations and full step-by-step solutions. No account required." } },
          ],
        })}</script>
        {/* Phase 6 — E-E-A-T: explicit Person + Organization graph */}
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "DiffCalc",
          alternateName: "Differential Equation Calculator",
          url: "https://www.diffcalculator.com/",
          logo: "https://www.diffcalculator.com/logo.png",
          founder: {
            "@type": "Person",
            name: "Salman Ali",
            jobTitle: "M.Sc. Applied Mathematics",
            url: "https://www.diffcalculator.com/author",
          },
          sameAs: [
            "https://www.diffcalculator.com/about",
            "https://www.diffcalculator.com/author",
          ],
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Salman Ali",
          jobTitle: "M.Sc. Applied Mathematics",
          url: "https://www.diffcalculator.com/author",
          image: "https://www.diffcalculator.com/author.jpg",
          worksFor: {
            "@type": "Organization",
            name: "DiffCalc",
            url: "https://www.diffcalculator.com/",
          },
          knowsAbout: [
            "Differential Equations",
            "Calculus",
            "Linear Algebra",
            "Numerical Analysis",
            "Computer Algebra Systems",
          ],
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          url: "https://www.diffcalculator.com/",
          name: "DiffCalc — Differential Equation Calculator",
          publisher: { "@type": "Organization", name: "DiffCalc" },
          potentialAction: {
            "@type": "SearchAction",
            target: "https://www.diffcalculator.com/?eq={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        })}</script>
      </Helmet>

      <SiteHeader />

      <main>
        {/* Single top-of-page ad slot — minimal reserved space, never overlaps. */}
        <div className="section-container pt-2">
          <AdsterraAd slot="top" kind="top" />
        </div>

        <section className="pt-6 pb-10 sm:pt-8 sm:pb-12">
          <div className="section-container">
            <div className="text-center mb-8">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-4">
                <span className="gradient-text">Differential Equation</span>
                <br />
                Calculator
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Solve any differential equation instantly with detailed step-by-step solutions.
                Supports first-order, second-order, linear, nonlinear ODEs and PDEs.
              </p>
            </div>

            <Suspense fallback={<InputSkeleton />}>
              <DynamicEquationInput
                placeholder="e.g., y'' + 2y' + y = 0"
                buttonLabel="Solve"
                onSolved={(result) => {
                  setSolution({
                    equation: "",
                    steps: result.steps,
                    finalAnswer: result.finalAnswer,
                  });
                }}
              />
            </Suspense>

            {/* Two ad slots below the tool — medium rectangle then a leaderboard. */}
            <AdsterraAd slot="below-tool-1" kind="bottom" className="mt-4" />
            <AdsterraAd slot="below-tool-2" kind="middle" className="mt-3" />

            <DailyProblemCard />


            {solution && (
              <div className="mt-8">
                <StepByStepSolution
                  equation={solution.equation}
                  steps={solution.steps}
                  finalAnswer={solution.finalAnswer}
                />
              </div>
            )}

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg mx-auto">
              <div className="text-center">
                <div className="text-2xl font-display font-bold text-foreground">100%</div>
                <div className="text-xs text-muted-foreground">Free to use</div>
              </div>
              <div className="text-center border-x border-border">
                <div className="text-2xl font-display font-bold text-foreground flex items-center justify-center gap-1">
                  <TrendingUp className="h-5 w-5 text-success" />
                  Step
                </div>
                <div className="text-xs text-muted-foreground">By step solutions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-display font-bold text-foreground flex items-center justify-center gap-1">
                  <Shield className="h-5 w-5 text-primary" />
                  Exact
                </div>
                <div className="text-xs text-muted-foreground">Symbolic math</div>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction to Differential Equations — 3000+ word pillar content */}
        <section className="py-12 bg-surface-sunken">
          <div className="section-container">
            <h2 className="text-3xl font-display font-bold text-foreground mb-6">What Are Differential Equations?</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
              <p>
                Differential equations are mathematical equations that relate a function with its derivatives. They describe how quantities change and are the language of change, motion, and dynamics across all of science and engineering. While algebraic equations like x² + 3x + 2 = 0 give you fixed values, differential equations model processes that evolve over time or space — population growth, radioactive decay, heat flow, vibrating strings, electrical circuits, fluid dynamics, and quantum mechanics all follow differential equations.
              </p>
              <p>
                A differential equation contains an unknown function (often y or u) and one or more of its derivatives (y', y'', ∂u/∂x, etc.). The goal is to find the function itself. For example, the simple equation dy/dx = 2x tells us that the slope of our unknown function y(x) is 2x. By integrating, we find y = x² + C, a family of parabolas. This process — moving from rates of change back to the original quantity — is the essence of solving differential equations.
              </p>
              
              <h3 className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">Types of Differential Equations</h3>
              <p>
                <strong>Ordinary Differential Equations (ODEs)</strong> involve a function of one independent variable and its derivatives. Examples: dy/dx = ky (exponential growth), y'' + ω²y = 0 (simple harmonic motion), and y''' - 6y'' + 11y' - 6y = 0 (third-order linear). ODEs model time-dependent processes in physics, chemistry, biology, and economics.
              </p>
              <p>
                <strong>Partial Differential Equations (PDEs)</strong> involve functions of multiple independent variables and partial derivatives. The most famous PDEs are the heat equation (∂u/∂t = k·∂²u/∂x²), wave equation (∂²u/∂t² = c²·∂²u/∂x²), and Laplace's equation (∇²u = 0). PDEs govern phenomena distributed in space and time: heat conduction in solids, electromagnetic waves, fluid flow, quantum mechanics, and general relativity.
              </p>

              <h3 className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">Order and Degree Classification</h3>
              <p>
                The <strong>order</strong> of a differential equation is the highest derivative that appears. dy/dx = y is first-order. d²y/dx² + y = 0 is second-order. Generally, an nth-order ODE requires n initial conditions to determine a unique solution. First-order equations describe processes with one degree of freedom (population size, temperature). Second-order equations describe mechanical systems (position requires both initial position and initial velocity). Higher orders appear in beam deflection (fourth-order), complex circuits, and control systems.
              </p>
              <p>
                A differential equation is <strong>linear</strong> if the unknown function and its derivatives appear only to the first power and are not multiplied together. y'' + 3y' + 2y = sin(x) is linear. y'' + (y')² = x is nonlinear because of the (y')² term. Linearity is crucial because linear equations obey superposition: if y₁ and y₂ are solutions, so is C₁y₁ + C₂y₂. This principle fails completely for nonlinear equations, making them fundamentally harder.
              </p>

              <h3 className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">Solution Methods for First-Order ODEs</h3>
              <p>
                <strong>Separable equations</strong> can be written as dy/dx = f(x)·g(y). Separate variables: dy/g(y) = f(x)dx, then integrate both sides. Example: dy/dx = xy separates to dy/y = x dx, giving ln|y| = x²/2 + C, or y = Ae^(x²/2). Separation of variables is the first method you learn because it's powerful and intuitive.
              </p>
              <p>
                <strong>Linear first-order equations</strong> have the form y' + P(x)y = Q(x). The solution method uses an integrating factor μ(x) = e^(∫P(x)dx) which transforms the equation into d/dx[μy] = μQ. Integrate both sides to get μy = ∫μQ dx + C, then solve for y. This method is algorithmic and always works for linear equations.
              </p>
              <p>
                <strong>Exact equations</strong> have the form M(x,y)dx + N(x,y)dy = 0 where ∂M/∂y = ∂N/∂x. The solution is found by identifying a potential function ψ(x,y) such that ∂ψ/∂x = M and ∂ψ/∂y = N. Integrate M with respect to x, then differentiate with respect to y and match with N to find any missing y-dependent terms.
              </p>
              <p>
                <strong>Bernoulli equations</strong> have the form y' + P(x)y = Q(x)y^n. The substitution v = y^(1-n) converts them to linear equations. For n = 2, use v = 1/y. This transforms the nonlinear Bernoulli equation into a solvable linear form.
              </p>

              <h3 className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">Second-Order Linear ODEs with Constant Coefficients</h3>
              <p>
                The general second-order linear ODE is ay'' + by' + cy = g(x). The solution has two parts: y = y_h + y_p, where y_h is the general solution of the homogeneous equation (right side = 0) and y_p is any particular solution of the full equation.
              </p>
              <p>
                For the <strong>homogeneous equation</strong> ay'' + by' + cy = 0, assume y = e^(rx) and substitute to get the characteristic equation ar² + br + c = 0. Three cases arise based on the discriminant Δ = b² - 4ac:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>&#916; &gt; 0 (two distinct real roots r₁, r₂):</strong> y_h = C₁e^(r₁x) + C₂e^(r₂x). Example: y'' - 5y' + 6y = 0, r = 2, 3, giving y = C₁e^(2x) + C₂e^(3x).</li>
                <li><strong>&#916; = 0 (one repeated root r):</strong> y_h = (C₁ + C₂x)e^(rx). Example: y'' - 4y' + 4y = 0, r = 2 repeated, giving y = (C₁ + C₂x)e^(2x).</li>
                <li><strong>&#916; &lt; 0 (complex conjugate roots α ± βi):</strong> y_h = e^(αx)(C₁cos(βx) + C₂sin(βx)). Example: y'' + 4y = 0, r = ±2i, giving y = C₁cos(2x) + C₂sin(2x). This case produces oscillatory solutions.</li>
              </ul>
              <p>
                The complex root case deserves special attention because it connects exponentials and trigonometry via Euler's formula: e^(iθ) = cos(θ) + i·sin(θ). This is why solutions to y'' + ω²y = 0 are sinusoidal — the roots ±ωi lead to y = e^(0·x)(C₁cos(ωx) + C₂sin(ωx)), pure oscillation.
              </p>

              <h3 className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">Finding Particular Solutions</h3>
              <p>
                <strong>Undetermined coefficients</strong> works when g(x) is a polynomial, exponential, sine, cosine, or combination. Guess a form for y_p based on g(x), substitute into the equation, and solve for the unknown coefficients. If your guess matches a term in y_h, multiply by x (or x² if needed). Example: for y'' + y = sin(x), try y_p = Ax·cos(x) + Bx·sin(x) because sin(x) is already in y_h = C₁cos(x) + C₂sin(x).
              </p>
              <p>
                <strong>Variation of parameters</strong> is more powerful and works for any continuous g(x). It assumes y_p = u₁(x)y₁ + u₂(x)y₂ where y₁, y₂ are solutions of the homogeneous equation. The functions u₁ and u₂ satisfy u₁' = -y₂·g/W and u₂' = y₁·g/W where W = y₁y₂' - y₁'y₂ is the Wronskian. Integrate to find u₁ and u₂, then construct y_p.
              </p>

              <h3 className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">Laplace Transform Method</h3>
              <p>
                The Laplace transform converts differential equations into algebraic equations. Define L[f(t)] = F(s) = ∫₀^∞ e^(-st)f(t)dt. Key properties: L[f'] = sF(s) - f(0) and L[f''] = s²F(s) - sf(0) - f'(0). Initial conditions are built into the transform automatically.
              </p>
              <p>
                To solve y'' + 3y' + 2y = δ(t), y(0) = 0, y'(0) = 0: Take Laplace of both sides → (s² + 3s + 2)Y(s) = 1 → Y(s) = 1/[(s+1)(s+2)]. Use partial fractions: Y(s) = 1/(s+1) - 1/(s+2). Inverse transform: y(t) = e^(-t) - e^(-2t). The Laplace method is especially powerful for piecewise and impulsive forcing (step functions, delta functions, square waves).
              </p>

              <h3 className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">Series Solutions and Special Functions</h3>
              <p>
                When coefficients are not constant, assume a power series solution y = Σ aₙx^n. Substitute into the DE, shift indices to align powers of x, and equate coefficients to get a recurrence relation for the aₙ. This method generates solutions near ordinary points.
              </p>
              <p>
                At <strong>regular singular points</strong>, use the <strong>Frobenius method</strong>: assume y = x^r Σ aₙx^n. The indicial equation determines the exponent r. This technique produces special functions: Bessel functions Jₙ(x) (from x²y'' + xy' + (x² - n²)y = 0), Legendre polynomials Pₙ(x) (from (1-x²)y'' - 2xy' + n(n+1)y = 0), and Hermite polynomials (quantum harmonic oscillator).
              </p>

              <h3 className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">Systems of Differential Equations</h3>
              <p>
                Real-world phenomena often involve multiple interacting quantities. Predator-prey models couple prey population P and predator population Q: dP/dt = aP - bPQ, dQ/dt = -cQ + dPQ. RLC circuits couple current i and charge q. In matrix form: X' = AX where X is a vector of unknowns and A is a coefficient matrix.
              </p>
              <p>
                The eigenvalue method diagonalizes A. Find eigenvalues λ from det(A - λI) = 0 and eigenvectors v from (A - λI)v = 0. Each eigenvalue-eigenvector pair (λ, v) gives a solution ve^(λt). The general solution is a linear combination: X(t) = Σ cᵢvᵢe^(λᵢt). Real negative eigenvalues give exponential decay (stable node). Positive give growth (unstable node). Opposite signs give a saddle point (unstable). Complex eigenvalues give spirals (stable when Re(λ) is negative).
              </p>

              <h3 className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">Partial Differential Equations</h3>
              <p>
                PDEs extend differential equations to multiple dimensions. The <strong>heat equation</strong> ∂u/∂t = k·∂²u/∂x² models temperature distribution u(x,t) in a rod. Separation of variables assumes u(x,t) = X(x)T(t), leading to two ODEs: X''/X = -λ (spatial) and T'/T = -kλ (temporal). Boundary conditions u(0,t) = u(L,t) = 0 give eigenvalues λₙ = (nπ/L)² and spatial modes Xₙ = sin(nπx/L). The general solution is a Fourier series: u(x,t) = Σ Bₙsin(nπx/L)e^(-kn²π²t/L²). Each mode decays exponentially; higher modes (finer spatial variation) decay faster.
              </p>
              <p>
                The <strong>wave equation</strong> ∂²u/∂t² = c²·∂²u/∂x² models vibrating strings and sound waves. Separation yields standing waves: u(x,t) = sin(nπx/L)[Aₙcos(nπct/L) + Bₙsin(nπct/L)]. Each mode oscillates at frequency fₙ = nc/(2L), the musical harmonics. The fundamental (n=1) has the lowest pitch, overtones (n=2,3,...) create timbre.
              </p>
              <p>
                <strong>Laplace's equation</strong> ∇²u = 0 describes steady-state phenomena: heat equilibrium, electrostatic potential, fluid flow. Solutions (harmonic functions) satisfy the maximum principle: u cannot achieve its maximum inside the domain unless constant everywhere. This has profound physical meaning: heat flows from hot to cold until equilibrium, and no steady-state configuration can have a local hot spot.
              </p>

              <h3 className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">Applications Across Science and Engineering</h3>
              <p>
                <strong>Physics:</strong> Newton's F = ma is a second-order DE. Planetary motion (Kepler's laws), projectile trajectories, pendulum dynamics, and quantum mechanics (Schrödinger equation) all reduce to differential equations. The simple harmonic oscillator d²x/dt² + ω²x = 0 unifies springs, pendulums, LC circuits, and molecular vibrations.
              </p>
              <p>
                <strong>Engineering:</strong> Electrical circuits obey Kirchhoff's laws, leading to ODEs for current and voltage. RLC circuits give second-order equations identical in form to mechanical spring-mass-damper systems. Control systems (autopilots, thermostats) use differential equations for stability analysis. Structural engineering uses fourth-order PDEs for beam deflection.
              </p>
              <p>
                <strong>Biology:</strong> Population dynamics follow dP/dt = rP (exponential) or dP/dt = rP(1 - P/K) (logistic). The SIR epidemic model tracks Susceptible, Infected, Recovered populations with coupled DEs. Pharmacokinetics models drug concentration in blood using first-order ODEs. Neuron firing (Hodgkin-Huxley equations) involves four coupled nonlinear DEs.
              </p>
              <p>
                <strong>Chemistry:</strong> Reaction rates follow differential equations. For A → B, d[A]/dt = -k[A] (first-order decay). More complex reactions give systems of DEs. Enzyme kinetics (Michaelis-Menten) reduces to separable first-order equations under certain approximations.
              </p>
              <p>
                <strong>Economics:</strong> Economic growth models, option pricing (Black-Scholes PDE), supply-demand dynamics, and interest accumulation all use differential equations. The continuous compounding formula A(t) = A₀e^(rt) comes from solving dA/dt = rA.
              </p>

              <h3 className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">Numerical Methods When Analytical Solutions Fail</h3>
              <p>
                Most differential equations cannot be solved analytically — there is no formula. In these cases, numerical methods approximate solutions. <strong>Euler's method</strong> is simplest: given dy/dx = f(x,y), y(x₀) = y₀, approximate y(x₁) ≈ y₀ + h·f(x₀,y₀) where h = x₁ - x₀. Repeat to build a discrete approximation. Euler's method has error O(h), so halving the step size doubles accuracy.
              </p>
              <p>
                <strong>Runge-Kutta methods</strong> achieve higher accuracy by evaluating f at multiple points within each step. The fourth-order Runge-Kutta (RK4) has error O(h⁵) per step and is the standard workhorse. Modern adaptive methods (ode45 in MATLAB, scipy.integrate.solve_ivp in Python) automatically adjust step size for efficiency and accuracy.
              </p>

              <h3 className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">Qualitative Analysis and Phase Portraits</h3>
              <p>
                Sometimes understanding behavior qualitatively is more important than finding exact formulas. For autonomous equations dy/dx = f(y), the phase line shows equilibria (where f(y) = 0) and flow direction (sign of f). Equilibria are stable when f'(y*) is negative, and unstable when f'(y*) is positive.
              </p>
              <p>
                For systems X' = F(X), the <strong>phase plane</strong> plots trajectories in state space. Equilibrium points (where F(X) = 0) are classified by linearization: compute the Jacobian J at the equilibrium, find eigenvalues. Real negative → stable node. Real positive → unstable node. Opposite signs → saddle. Complex with negative real part → stable spiral. Complex with positive real part → unstable spiral. Pure imaginary → center (periodic orbits).
              </p>
              <p>
                This qualitative approach reveals global structure: basins of attraction, limit cycles, separatrices, and chaotic behavior. The Lorenz system, a simple three-dimensional nonlinear system, exhibits deterministic chaos — trajectories that are highly sensitive to initial conditions despite being governed by exact equations.
              </p>

              <h3 className="text-2xl font-display font-semibold text-foreground mt-8 mb-4">Why Differential Equations Matter</h3>
              <p>
                Differential equations are the mathematical language of nature. They describe how the world changes from one moment to the next. While algebraic equations answer "what is it?", differential equations answer "how does it evolve?" From the motion of galaxies to the behavior of subatomic particles, from the spread of diseases to the flow of information in neural networks, differential equations provide the framework for understanding and predicting dynamic systems. Mastering them opens the door to advanced physics, engineering, data science, quantitative finance, and cutting-edge research across all scientific disciplines.
              </p>
            </div>
          </div>
        </section>

        {/* Quick feature overview */}
        <section className="py-12">
          <div className="section-container">
            <h2 className="text-3xl font-display font-bold text-foreground mb-8 text-center">Comprehensive Mathematics Resources</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="card-elevated p-6">
                <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mb-4">
                  <Calculator className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">150+ Calculators</h3>
                <p className="text-sm text-muted-foreground">From discriminants to Laplace transforms, integrating factors to power series — every calculation you need.</p>
              </div>
              <div className="card-elevated p-6">
                <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mb-4">
                  <Wrench className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">100+ Solvers</h3>
                <p className="text-sm text-muted-foreground">Specialized solvers for exact equations, Bernoulli, Bessel, systems, PDEs, and every ODE type.</p>
              </div>
              <div className="card-elevated p-6">
                <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mb-4">
                  <GraduationCap className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">80+ Tutorials</h3>
                <p className="text-sm text-muted-foreground">Learn methods step by step: separation of variables, Laplace, series solutions, numerical methods, and more.</p>
              </div>
              <div className="card-elevated p-6">
                <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">150+ Examples</h3>
                <p className="text-sm text-muted-foreground">Worked examples mirror exam problems — follow along to master techniques and verify your work.</p>
              </div>
            </div>
          </div>
        </section>

        <ExampleEquations />
        <FrobeniusExamples />
        <TopicClusters />
        <ExplanationSection />
        <FAQSection />
        <InternalLinks />
        <AuthorBio />
      </main>

      <SiteFooter />
    </>
  );
};

export default DifferentialEquationCalculator;
