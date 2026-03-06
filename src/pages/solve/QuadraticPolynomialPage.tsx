import ProgrammaticSolverTemplate from "@/components/templates/ProgrammaticSolverTemplate";

const QuadraticPolynomialPage = () => (
  <ProgrammaticSolverTemplate
    seoTitle="Quadratic Polynomial — Definition, Examples & Solutions"
    seoDescription="Learn what a quadratic polynomial is, how to solve it, and see worked examples. Understand the connection to differential equations."
    canonicalPath="/differential-equation-calculator/solve/quadratic-polynomial/"
    h1="Quadratic Polynomial"
    subtitle="Understand quadratic polynomials, their properties, and how to solve them step by step."
    exampleEquation="f(x) = x² − 7x + 12"
    exampleDescription="Factor and find the roots of the quadratic polynomial x² − 7x + 12."
    steps={[
      { number: 1, title: "Identify as quadratic", content: "Degree 2 polynomial in standard form ax² + bx + c.", result: "a = 1, b = −7, c = 12" },
      { number: 2, title: "Factor", content: "Find two numbers that multiply to 12 and add to −7.", result: "(x − 3)(x − 4) = 0" },
      { number: 3, title: "Find roots", content: "Set each factor to zero.", result: "x = 3 and x = 4" },
    ]}
    finalAnswer="x² − 7x + 12 = (x − 3)(x − 4), roots: x = 3, x = 4"
    explanationTitle="What Is a Quadratic Polynomial?"
    explanationContent="A quadratic polynomial is a second-degree polynomial of the form ax² + bx + c where a ≠ 0. It represents a parabola when graphed. Quadratic polynomials are central to differential equations because the characteristic equation of any second-order linear ODE with constant coefficients is a quadratic polynomial."
    faqItems={[
      { question: "What is a quadratic polynomial?", answer: "A polynomial of degree 2, written as ax² + bx + c where a ≠ 0. It's also called a second-degree polynomial." },
      { question: "How do you solve a quadratic polynomial?", answer: "Factor it, use the quadratic formula x = (−b ± √(b²−4ac))/2a, or complete the square." },
      { question: "How are quadratic polynomials used in differential equations?", answer: "The characteristic equation of a second-order linear ODE is a quadratic. Its roots determine the form of the general solution." },
    ]}
    relatedLinks={[
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
    ]}
  />
);

export default QuadraticPolynomialPage;
