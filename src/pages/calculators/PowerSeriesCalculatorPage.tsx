import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const PowerSeriesCalculatorPage = () => {
  return (
    <CalculatorPageTemplate
      seoTitle="Power Series Calculator — Expand Functions into Series"
      seoDescription="Free power series calculator. Find the Taylor or Maclaurin series expansion of any function with radius of convergence and step-by-step solution."
      canonicalPath="/differential-equation-calculator/calculators/power-series-calculator/"
      h1="Power Series Calculator"
      subtitle="Expand functions into power series (Taylor/Maclaurin series) and find the radius of convergence."
      exampleEquation="e^x = Σ xⁿ/n!"
      exampleDescription="Find the Maclaurin series for e^x."
      steps={[
        { number: 1, title: "Compute derivatives at x = 0", content: "f(x) = e^x. All derivatives of e^x are e^x, so f⁽ⁿ⁾(0) = 1 for all n.", result: "f(0) = 1, f'(0) = 1, f''(0) = 1, ..." },
        { number: 2, title: "Apply the Maclaurin formula", content: "f(x) = Σ f⁽ⁿ⁾(0)·xⁿ/n! = Σ xⁿ/n!.", result: "e^x = 1 + x + x²/2! + x³/3! + ..." },
        { number: 3, title: "Find radius of convergence", content: "Apply the ratio test: lim|a_{n+1}/a_n| = lim|x/(n+1)| = 0 for all x.", result: "R = ∞ (converges for all x)" },
      ]}
      finalAnswer="e^x = Σ (n=0 to ∞) xⁿ/n!,  R = ∞"
      explanationTitle="What Is a Power Series?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">power series</strong> is an infinite series of the form Σaₙ(x − c)ⁿ, where c is the center and aₙ are the coefficients. When c = 0, it's called a <strong className="text-foreground">Maclaurin series</strong>; for general c, it's a <strong className="text-foreground">Taylor series</strong>.</p>
          <p>Power series are one of the most powerful methods for solving differential equations, especially when coefficient functions aren't constant. The Frobenius method extends power series to handle regular singular points.</p>
          <p>The theory of power series was developed by Brook Taylor (1715), Colin Maclaurin (1742), and later made rigorous by Karl Weierstrass and others in the 19th century. Power series provide the bridge between finite polynomial approximation and exact function representation.</p>
        </div>
      }
      detailedTheory="Power series extend polynomial approximation to infinite degree, enabling exact representation of analytic functions. The Taylor series f(x) = Σ f⁽ⁿ⁾(c)·(x−c)ⁿ/n! encodes all local information about f at the center c. The radius of convergence R, determined by the ratio test (R = lim|aₙ/aₙ₊₁|) or root test (R = 1/lim|aₙ|^(1/n)), defines the largest open interval centered at c where the series converges. At the endpoints x = c ± R, convergence must be checked separately. For differential equations, the power series method assumes y = Σaₙxⁿ, substitutes into the ODE, and matches coefficients of each power of x to derive a recurrence relation for the aₙ. At ordinary points (where coefficient functions are analytic), this produces two linearly independent solutions. At regular singular points, the Frobenius method assumes y = x^r·Σaₙxⁿ, where the indicial equation determines r. This generates the classical special functions: Bessel functions Jₙ(x) for cylindrical problems, Legendre polynomials Pₙ(x) for spherical harmonics, Hermite polynomials for quantum mechanics, and Airy functions Ai(x), Bi(x) for turning point analysis. The Weierstrass M-test and uniform convergence theory justify term-by-term differentiation and integration of power series within the radius of convergence."
      commonMistakes={[
        "Confusing Taylor series (centered at c) with Maclaurin series (centered at 0) — Maclaurin is just the special case c = 0",
        "Computing too few derivatives — you need the pattern of f⁽ⁿ⁾(c) to write the general term",
        "Forgetting the n! in the denominator — the coefficient is f⁽ⁿ⁾(c)/n!, not just f⁽ⁿ⁾(c)",
        "Assuming a power series always converges everywhere — the radius of convergence R may be finite",
        "Not checking endpoint convergence separately — the ratio/root test is inconclusive at |x−c| = R",
        "In the Frobenius method, forgetting to solve the indicial equation for r before finding the recurrence"
      ]}
      proTips={[
        "Memorize the five key Maclaurin series: e^x, sin(x), cos(x), 1/(1−x), and ln(1+x) — most others derive from these",
        "Use known series to build new ones: e^(−x²) = Σ(−1)ⁿx^(2n)/n! by substituting −x² into the e^x series",
        "Term-by-term differentiation and integration are valid within the radius of convergence",
        "The ratio test gives R directly: R = lim|aₙ/aₙ₊₁| where aₙ is the coefficient of xⁿ",
        "For ODE power series solutions, write out at least 4-5 terms to identify the pattern before writing the general term",
        "Compare your series with known functions — many recurrences produce recognizable functions like Bessel or Legendre"
      ]}
      realWorldApplications="Power series are used throughout physics and engineering for both analytical solutions and numerical computation. In quantum mechanics, perturbation theory expands solutions as power series in a small parameter to approximate energy levels and wavefunctions. Electrical engineers use Taylor series to linearize nonlinear circuit equations near operating points. In orbital mechanics, series solutions to Kepler's equation provide accurate ephemeris predictions. Signal processing uses Fourier series (a closely related concept) for frequency analysis. Computer graphics engines use Taylor polynomial approximations of sin, cos, and exp for real-time rendering calculations. In finance, the Black-Scholes option pricing formula involves series expansions of the normal distribution function. Computational physics libraries use Chebyshev series (optimal polynomial approximations) for fast, accurate function evaluation."
      additionalExamples={[
        { equation: "sin(x) = Σ (−1)ⁿx^(2n+1)/(2n+1)!", answer: "x − x³/6 + x⁵/120 − ..., R = ∞", note: "Only odd powers appear because sin is an odd function" },
        { equation: "1/(1−x) = Σ xⁿ", answer: "1 + x + x² + x³ + ..., R = 1", note: "Geometric series — the prototype for all power series" },
        { equation: "ln(1+x) = Σ (−1)^(n+1)xⁿ/n", answer: "x − x²/2 + x³/3 − ..., R = 1", note: "Obtained by integrating 1/(1+x) = Σ(−x)ⁿ term by term" },
        { equation: "cos(x) = Σ (−1)ⁿx^(2n)/(2n)!", answer: "1 − x²/2 + x⁴/24 − ..., R = ∞", note: "Only even powers because cos is an even function" }
      ]}
      faqItems={[
        { question: "What is a power series?", answer: "A power series is an infinite sum Σaₙ(x−c)ⁿ that represents a function as a polynomial of infinite degree, valid within a radius of convergence R around the center c." },
        { question: "How do you solve a differential equation using power series?", answer: "Assume y = Σaₙxⁿ, substitute into the ODE, match coefficients of each power of x to get a recurrence relation, and solve for the aₙ." },
        { question: "What is the radius of convergence?", answer: "The radius R such that the series converges for |x−c| < R and diverges for |x−c| > R. Use the ratio test: R = lim|aₙ/aₙ₊₁|." },
        { question: "What is the difference between Taylor and Maclaurin series?", answer: "A Maclaurin series is centered at c = 0. A Taylor series is centered at any point c. Maclaurin is a special case of Taylor." },
        { question: "What is the Frobenius method?", answer: "An extension of power series for regular singular points. Assume y = x^r·Σaₙxⁿ, find r from the indicial equation, then determine the coefficients aₙ via recurrence." },
      ]}
      relatedLinks={[
        { label: "Power Series Method Tutorial", href: "/differential-equation-calculator/methods/power-series-method" },
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Polynomial Expansion Calculator", href: "/differential-equation-calculator/calculators/polynomial-expansion-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., power series e^x or series solution y'' + xy = 0" buttonLabel="Expand" />
      }
    />
  );
};

export default PowerSeriesCalculatorPage;
