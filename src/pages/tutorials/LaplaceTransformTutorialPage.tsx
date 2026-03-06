import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const LaplaceTransformTutorialPage = () => (
  <TutorialPageTemplate
    seoTitle="Laplace Transform — Method, Table & Examples"
    seoDescription="Learn the Laplace transform method for solving differential equations. Includes transform table, properties, inverse Laplace transforms, and worked examples."
    canonicalPath="/differential-equation-calculator/tutorials/laplace-transform/"
    h1="Laplace Transform for Differential Equations"
    subtitle="Use the Laplace transform to convert differential equations into algebraic equations."
    exampleEquation="y'' + 3y' + 2y = 0,  y(0) = 1, y'(0) = 0"
    exampleDescription="Solve using the Laplace transform method."
    steps={[
      { number: 1, title: "Take the Laplace transform", content: "L{y''} + 3L{y'} + 2L{y} = 0. Using L{y''} = s²Y − sy(0) − y'(0) and L{y'} = sY − y(0).", result: "s²Y − s + 3(sY − 1) + 2Y = 0" },
      { number: 2, title: "Solve for Y(s)", content: "(s² + 3s + 2)Y = s + 3.", result: "Y(s) = (s + 3)/((s+1)(s+2))" },
      { number: 3, title: "Partial fraction decomposition", content: "(s+3)/((s+1)(s+2)) = A/(s+1) + B/(s+2). A = 2, B = −1.", result: "Y(s) = 2/(s+1) − 1/(s+2)" },
      { number: 4, title: "Inverse Laplace transform", content: "L⁻¹{1/(s+a)} = e^(−at).", result: "y(t) = 2e^(−t) − e^(−2t)" },
    ]}
    finalAnswer="y(t) = 2e^(−t) − e^(−2t)"
    explanationTitle="The Laplace Transform Method"
    explanationContent={
      <div className="space-y-3">
        <p>The <strong className="text-foreground">Laplace transform</strong> L{lbrace}f(t){rbrace} = F(s) = ∫₀^∞ e^(−st)f(t)dt converts functions from the time domain to the frequency domain. This transforms differential equations into algebraic equations, which are much easier to solve.</p>
        <p>The power of the Laplace transform is that it automatically handles initial conditions and works naturally with discontinuous forcing functions (step functions, impulses) that arise in engineering problems.</p>
      </div>
    }
    faqItems={[
      { question: "What is the Laplace transform?", answer: "An integral transform that converts f(t) to F(s) = ∫₀^∞ e^(−st)f(t)dt. It turns derivatives into algebraic operations: L{y'} = sY − y(0), L{y''} = s²Y − sy(0) − y'(0)." },
      { question: "Why use the Laplace transform?", answer: "It converts ODEs with initial conditions into algebraic equations. It handles discontinuous forcing (step functions, delta functions) naturally. It's the standard tool in control theory and circuit analysis." },
      { question: "What is the inverse Laplace transform?", answer: "The process of converting F(s) back to f(t). Common methods: partial fractions + table lookup, convolution theorem, or the Bromwich integral." },
    ]}
    relatedLinks={[
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Initial Value Problem Solver", href: "/differential-equation-calculator/solvers/initial-value-problem-solver" },
      { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" },
      { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
    ]}
  />
);

export default LaplaceTransformTutorialPage;
