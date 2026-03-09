import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const PowerSeriesMethodPage = () => (
  <TutorialPageTemplate
    seoTitle="Power Series Method for Differential Equations — Tutorial"
    seoDescription="Learn the power series method for solving differential equations. Step-by-step tutorial showing how to find series solutions around ordinary and singular points."
    canonicalPath="/differential-equation-calculator/methods/power-series-method/"
    h1="Power Series Method for Differential Equations"
    subtitle="Solve ODEs by assuming a power series solution y = Σaₙxⁿ and finding recurrence relations."
    exampleEquation="y' = y,  y(0) = 1"
    exampleDescription="Solve y' = y using a power series approach."
    steps={[
      { number: 1, title: "Assume a power series solution", content: "Let y = Σaₙxⁿ = a₀ + a₁x + a₂x² + ...", result: "y = Σ(n=0 to ∞) aₙxⁿ" },
      { number: 2, title: "Compute y'", content: "y' = Σnaₙx^(n−1) = a₁ + 2a₂x + 3a₃x² + ...", result: "y' = Σ(n=1 to ∞) naₙx^(n−1)" },
      { number: 3, title: "Substitute into y' = y", content: "Match coefficients: (n+1)a_{n+1} = aₙ → a_{n+1} = aₙ/(n+1).", result: "Recurrence: a_{n+1} = aₙ/(n+1)" },
      { number: 4, title: "Find coefficients", content: "a₀ = 1, a₁ = 1, a₂ = 1/2, a₃ = 1/6, ... → aₙ = 1/n!.", result: "y = Σ xⁿ/n! = eˣ" },
    ]}
    finalAnswer="y = eˣ"
    explanationTitle="The Power Series Method"
    explanationContent={
      <div className="space-y-3">
        <p>The <strong className="text-foreground">power series method</strong> solves ODEs by assuming a solution of the form y = Σaₙ(x−x₀)ⁿ. Substituting into the ODE and matching coefficients of each power of x yields a recurrence relation for the aₙ.</p>
        <p>This method is especially powerful for equations with <strong className="text-foreground">variable coefficients</strong> where constant-coefficient techniques (characteristic equation) don't apply. Famous solutions obtained this way include Bessel functions, Legendre polynomials, and Hermite polynomials.</p>
      </div>
    }
    detailedTheory="The power series method is one of the most general techniques for solving linear ODEs with variable coefficients. The idea is to assume a solution y = Σₙ₌₀^∞ aₙ(x−x₀)ⁿ centered at a point x₀, substitute into the ODE, and determine the coefficients aₙ by matching powers of (x−x₀). For the equation y'' + P(x)y' + Q(x)y = 0, a point x₀ is called ordinary if P(x) and Q(x) are analytic (have convergent power series) at x₀. The Existence Theorem guarantees that if x₀ is ordinary, the power series solution converges at least in the interval |x−x₀| < R, where R is the distance from x₀ to the nearest singularity of P or Q in the complex plane. At a regular singular point (where (x−x₀)P(x) and (x−x₀)²Q(x) are analytic), the Frobenius method extends the power series approach by assuming y = Σaₙ(x−x₀)^(n+r), where the exponent r is determined by the indicial equation. The indicial equation is a quadratic obtained by substituting the leading term into the ODE. If the two roots r₁, r₂ differ by a non-integer, two linearly independent Frobenius solutions exist. If they differ by an integer or are equal, the second solution may involve a logarithmic term. This method produces many special functions of mathematical physics. Bessel's equation x²y'' + xy' + (x²−ν²)y = 0 yields Bessel functions Jν(x) used in cylindrical problems. Legendre's equation (1−x²)y'' − 2xy' + ℓ(ℓ+1)y = 0 yields Legendre polynomials used in spherical harmonics. Hermite's equation y'' − 2xy' + 2ny = 0 yields Hermite polynomials used in quantum mechanics (harmonic oscillator). The ratio test or Cauchy-Hadamard theorem determines the radius of convergence of the resulting series. In many physical applications, the series terminates to give polynomials when a parameter takes integer values — this is the mathematical origin of quantum numbers in physics."
    commonMistakes={[
      "Choosing an expansion point x₀ that is a singular point — the standard method only works at ordinary points",
      "Not re-indexing sums properly when matching powers of x — all sums must start at the same index",
      "Forgetting that the general solution needs TWO linearly independent series (for second-order ODEs)",
      "Ignoring the radius of convergence — the series may only converge in a limited interval",
      "Confusing ordinary power series with Frobenius series — Frobenius is needed at regular singular points",
      "Not recognizing that known functions (eˣ, sin(x), Bessel functions) are the result of power series solutions"
    ]}
    proTips={[
      "Always check if x₀ is ordinary, regular singular, or irregular singular before choosing your method",
      "Use the recurrence relation to compute several coefficients, then look for patterns — the pattern often reveals a known function",
      "The radius of convergence equals the distance from x₀ to the nearest singularity in the COMPLEX plane",
      "For the Frobenius method, solve the indicial equation first — the roots r₁, r₂ determine the structure of both solutions",
      "If r₁ − r₂ is a positive integer, the second Frobenius solution usually involves ln(x) — expect this and handle it systematically",
      "Use computer algebra systems (Mathematica, Maple) to verify coefficients for complex recurrence relations"
    ]}
    realWorldApplications="Power series solutions are fundamental in mathematical physics and engineering. Bessel functions, obtained from the power series method applied to Bessel's equation, model vibrations of circular membranes (drumheads), electromagnetic wave propagation in cylindrical waveguides, heat conduction in cylindrical coordinates, and diffraction patterns. Legendre polynomials, from Legendre's equation, are essential in electrostatics (multipole expansions), gravitational potential theory, and spectral methods for numerical PDEs. Hermite polynomials describe the quantum harmonic oscillator — the energy levels of atoms, molecules, and photons. Laguerre polynomials solve the radial part of the hydrogen atom Schrödinger equation, giving the atomic orbital shapes (1s, 2p, 3d, etc.). In engineering, perturbation methods use power series in a small parameter ε to approximate solutions to nonlinear problems. In optics, the paraxial approximation expands solutions to the wave equation as power series in the beam waist parameter. In fluid dynamics, Stokes flow around a sphere uses Legendre polynomial expansions. The power series method is also the foundation of spectral methods in computational mathematics."
    additionalExamples={[
      { equation: "y'' + xy = 0 (Airy equation)", answer: "y = a₀·Ai(x) + a₁·Bi(x)", note: "Recurrence: aₙ₊₂ = −aₙ/((n+1)(n+2)) — produces Airy functions used in optics and quantum tunneling" },
      { equation: "(1−x²)y'' − 2xy' + 6y = 0 (Legendre, ℓ=2)", answer: "y = P₂(x) = (3x²−1)/2", note: "Series terminates at n=2 giving a polynomial — the Legendre polynomial P₂" },
      { equation: "y'' − 2xy' + 4y = 0 (Hermite, n=2)", answer: "y = H₂(x) = 4x²−2", note: "Hermite polynomial — arises in quantum mechanics for the second excited state" },
    ]}
    faqItems={[
      { question: "What is the power series method?", answer: "A technique for solving ODEs by assuming y = Σaₙxⁿ, substituting into the ODE, and deriving a recurrence relation for the coefficients aₙ." },
      { question: "What is an ordinary point vs a singular point?", answer: "x₀ is ordinary if P(x) and Q(x) in y'' + P(x)y' + Q(x)y = 0 are analytic at x₀. Otherwise it's singular. At ordinary points, the power series method always works." },
      { question: "What is the Frobenius method?", answer: "An extension of the power series method for regular singular points. You assume y = Σaₙx^(n+r) where r is determined by the indicial equation." },
      { question: "What is the radius of convergence?", answer: "The distance from x₀ to the nearest singularity of P(x) or Q(x) in the complex plane. The power series solution converges at least within this radius." },
      { question: "What are special functions?", answer: "Functions like Bessel, Legendre, Hermite, and Laguerre that arise as power series solutions to important ODEs. They have extensive tabulated properties and applications." },
      { question: "When does a power series solution terminate?", answer: "When the recurrence relation produces aₙ = 0 for all n beyond some value. This happens for special parameter values and gives polynomial solutions." },
    ]}
    relatedLinks={[
      { label: "Power Series Calculator", href: "/differential-equation-calculator/calculators/power-series-calculator" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Reduction of Order", href: "/differential-equation-calculator/solvers/reduction-of-order" },
      { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
    ]}
  />
);

export default PowerSeriesMethodPage;
