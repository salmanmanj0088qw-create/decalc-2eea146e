import ProgrammaticSolverTemplate from "@/components/templates/ProgrammaticSolverTemplate";

const SecondDegreePolynomialPage = () => (
  <ProgrammaticSolverTemplate
    seoTitle="Second Degree Polynomial — How to Solve & Examples"
    seoDescription="Learn about second degree polynomials (quadratics). See how to find roots, graph them, and their role in differential equations."
    canonicalPath="/differential-equation-calculator/solve/second-degree-polynomial/"
    h1="Second Degree Polynomial"
    subtitle="Everything you need to know about second degree polynomials and how to solve them."
    exampleEquation="2x² + 3x − 5 = 0"
    exampleDescription="Solve the second degree polynomial 2x² + 3x − 5 = 0."
    steps={[
      { number: 1, title: "Identify coefficients", content: "a = 2, b = 3, c = −5.", result: "a = 2, b = 3, c = −5" },
      { number: 2, title: "Compute discriminant", content: "Δ = 9 − 4(2)(−5) = 9 + 40 = 49.", result: "Δ = 49" },
      { number: 3, title: "Apply quadratic formula", content: "x = (−3 ± 7) / 4.", result: "x₁ = 1, x₂ = −5/2" },
    ]}
    finalAnswer="x = 1 and x = −5/2"
    explanationTitle="Understanding Second Degree Polynomials"
    explanationContent="A second degree polynomial (also called a quadratic) has the highest power of 2. The general form is ax² + bx + c. These polynomials always graph as parabolas and have at most 2 real roots. In differential equations, the characteristic equation of a second-order linear ODE is always a second degree polynomial."
    faqItems={[
      { question: "What is a second degree polynomial?", answer: "A polynomial where the highest exponent is 2, written as ax² + bx + c. Also called a quadratic polynomial." },
      { question: "How many roots does a second degree polynomial have?", answer: "It has exactly 2 roots (counting multiplicity), which can be real or complex depending on the discriminant." },
    ]}
    relatedLinks={[
      { label: "Quadratic Polynomial", href: "/differential-equation-calculator/solve/quadratic-polynomial" },
      { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
      { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
    ]}
  />
);

export default SecondDegreePolynomialPage;
