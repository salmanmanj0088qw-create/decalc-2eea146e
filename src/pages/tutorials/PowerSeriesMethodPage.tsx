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
      { number: 4, title: "Find coefficients", content: "a₀ = 1, a₁ = 1, a₂ = 1/2, a₃ = 1/6, ... → aₙ = 1/n!.", result: "y = Σ xⁿ/n! = e^x" },
    ]}
    finalAnswer="y = e^x"
    explanationTitle="The Power Series Method"
    explanationContent={
      <div className="space-y-3">
        <p>The <strong className="text-foreground">power series method</strong> solves ODEs by assuming a solution of the form y = Σaₙ(x−x₀)ⁿ. Substituting into the ODE and matching coefficients of each power of x yields a recurrence relation for the aₙ.</p>
        <p>This method is especially powerful for equations with <strong className="text-foreground">variable coefficients</strong> where constant-coefficient techniques (characteristic equation) don't apply. Famous solutions obtained this way include Bessel functions, Legendre polynomials, and Hermite polynomials.</p>
      </div>
    }
    faqItems={[
      { question: "What is the power series method?", answer: "A technique for solving ODEs by assuming y = Σaₙxⁿ, substituting into the ODE, and deriving a recurrence relation for the coefficients aₙ." },
      { question: "What is an ordinary point vs a singular point?", answer: "x₀ is ordinary if P(x) and Q(x) in y'' + P(x)y' + Q(x)y = 0 are analytic at x₀. Otherwise it's singular. At ordinary points, the power series method always works." },
      { question: "What is the Frobenius method?", answer: "An extension of the power series method for regular singular points. You assume y = Σaₙx^(n+r) where r is determined by the indicial equation." },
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
