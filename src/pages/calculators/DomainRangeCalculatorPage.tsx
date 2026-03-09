import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const DomainRangeCalculatorPage = () => {
  return (
    <CalculatorPageTemplate
      seoTitle="Domain and Range Calculator — Find Domain Step by Step"
      seoDescription="Free domain and range calculator. Enter any function and find its domain and range with step-by-step analysis of restrictions."
      canonicalPath="/differential-equation-calculator/calculators/domain-range-calculator/"
      h1="Domain and Range Calculator"
      subtitle="Find the domain and range of any function with detailed step-by-step analysis."
      exampleEquation="f(x) = √(x − 3) / (x − 5)"
      exampleDescription="Find the domain and range of f(x) = √(x − 3) / (x − 5)."
      steps={[
        { number: 1, title: "Find restrictions from the square root", content: "The expression under the square root must be ≥ 0.", result: "x − 3 ≥ 0  →  x ≥ 3" },
        { number: 2, title: "Find restrictions from the denominator", content: "The denominator cannot be zero.", result: "x − 5 ≠ 0  →  x ≠ 5" },
        { number: 3, title: "Combine restrictions", content: "Intersect both conditions.", result: "Domain: [3, 5) ∪ (5, ∞)" },
        { number: 4, title: "Determine the range", content: "Analyze the function behavior on its domain.", result: "Range: (−∞, 0] ∪ (0, ∞) = ℝ \\ {0} ... (full analysis required)" },
      ]}
      finalAnswer="Domain: [3, 5) ∪ (5, ∞)"
      explanationTitle="How to Find Domain and Range"
      explanationContent={
        <div className="space-y-3">
          <p>The <strong className="text-foreground">domain</strong> of a function is the set of all valid input values (x-values). The <strong className="text-foreground">range</strong> is the set of all possible output values (y-values).</p>
          <p>Common restrictions that limit the domain: division by zero (denominator ≠ 0), square roots of negatives (radicand ≥ 0), logarithms of non-positives (argument &gt; 0).</p>
          <p>Understanding domain and range is critical for <strong className="text-foreground">differential equations</strong> — solutions are only valid on intervals where all functions involved are defined and continuous.</p>
        </div>
      }
      detailedTheory="Finding the domain of a function requires systematically identifying all values of x where the function is undefined. The three primary sources of restriction are: (1) Division by zero — any value making a denominator zero must be excluded. (2) Even roots of negative numbers — expressions under square roots, fourth roots, etc. must be non-negative in the real number system. (3) Logarithms of non-positive numbers — the argument of log must be strictly positive. For composite functions f(g(x)), the domain is the set of x values where g(x) is defined AND g(x) is in the domain of f. For example, √(ln(x)) requires x > 0 (for ln) AND ln(x) ≥ 0 (for √), giving x ≥ 1. Finding the range is typically harder than finding the domain. Algebraic methods include: solving y = f(x) for x in terms of y, then determining which y-values give real solutions. Graphical methods involve sketching the function and reading off the y-values covered. Calculus methods use derivatives to find extrema, then evaluate endpoints and limits. For rational functions P(x)/Q(x), horizontal asymptotes indicate range boundaries. For trigonometric functions, amplitude and vertical shifts determine the range directly. In differential equations, domain analysis is crucial because solutions exist only on intervals where coefficient functions are continuous. The Existence and Uniqueness Theorem for y' + P(x)y = Q(x) guarantees a unique solution on any interval where P and Q are continuous. Singular points where P or Q blow up create boundaries between different solution branches. For example, the Euler-Cauchy equation x²y'' + xy' + y = 0 has a singular point at x = 0, so solutions are valid either on (0,∞) or (−∞,0), but not across zero."
      commonMistakes={[
        "Forgetting to check ALL sources of restriction — a function can have multiple domain limitations simultaneously",
        "Using parentheses vs brackets incorrectly — use [ ] for included endpoints and ( ) for excluded ones",
        "Assuming the range equals the codomain — the range is only the values actually achieved by the function",
        "Not checking piecewise boundaries — each piece may have different domain/range contributions",
        "Forgetting that even roots require non-negative arguments, while odd roots accept all real numbers",
        "In DEs: ignoring singular points when stating the interval of validity for a solution"
      ]}
      proTips={[
        "For rational functions, factor the denominator completely to find all excluded x-values",
        "To find the range algebraically, set y = f(x), solve for x, and determine which y-values give real x",
        "Graph the function as a sanity check — even a rough sketch reveals domain and range visually",
        "For composite functions, work from the inside out: find the inner function's domain first",
        "Remember: the natural domain is the largest possible domain unless otherwise specified",
        "In DEs, always state the interval of validity — it's the largest interval containing the initial point where the solution exists"
      ]}
      realWorldApplications="Domain and range analysis is fundamental in engineering and science. In signal processing, the domain of a transfer function H(s) determines system stability — poles in the right half-plane indicate instability. In control theory, the range of a controller output determines whether the system can reach desired setpoints. In economics, production functions have natural domain restrictions (you can't use negative labor or capital), and their range determines achievable output levels. In physics, the domain of a potential energy function determines the region where a particle can exist (classically, kinetic energy must be non-negative). In computer science, understanding domain restrictions prevents division-by-zero errors, log-of-negative crashes, and NaN propagation. Database query optimization relies on range analysis to prune impossible conditions. For differential equations, the Picard-Lindelöf theorem guarantees solution existence only within the domain where f(x,y) and ∂f/∂y are continuous — making domain analysis a prerequisite for any rigorous DE solution."
      additionalExamples={[
        { equation: "f(x) = ln(x² − 4)", answer: "Domain: (−∞,−2) ∪ (2,∞), Range: (−∞,∞)", note: "Requires x² − 4 > 0, i.e., |x| > 2" },
        { equation: "f(x) = 1/(x² + 1)", answer: "Domain: (−∞,∞), Range: (0,1]", note: "Denominator is always positive; maximum at x = 0 gives f(0) = 1" },
        { equation: "f(x) = √(9 − x²)", answer: "Domain: [−3,3], Range: [0,3]", note: "Upper semicircle of radius 3 centered at origin" },
      ]}
      faqItems={[
        { question: "What is the domain of a function?", answer: "The domain is the set of all x-values for which the function is defined. You find it by identifying values that cause division by zero, negative square roots, or undefined operations." },
        { question: "How do you find the range?", answer: "Find the range by analyzing what y-values the function can produce. Methods include algebraic analysis, graphing, or solving y = f(x) for x and finding valid y-values." },
        { question: "Why is domain important for differential equations?", answer: "The solution to a differential equation is only valid on intervals contained in the domain of all coefficient functions. Singularities in the domain can create multiple solution branches." },
        { question: "What is interval notation?", answer: "Interval notation uses brackets and parentheses: [a,b] includes endpoints, (a,b) excludes them. Use ∪ for unions of disjoint intervals. ∞ always gets parentheses." },
        { question: "How do you find the domain of a composite function?", answer: "For f(g(x)), find where g(x) is defined AND where g(x) falls in the domain of f. Both conditions must hold simultaneously." },
        { question: "Can the domain be all real numbers?", answer: "Yes — polynomials, exponentials (eˣ), sine, and cosine all have domain (−∞,∞). No division, roots, or logarithms means no restrictions." },
      ]}
      relatedLinks={[
        { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
        { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
        { label: "General Solution Calculator", href: "/differential-equation-calculator/solvers/general-solution-calculator" },
        { label: "Implicit Differentiation Tutorial", href: "/differential-equation-calculator/tutorials/implicit-differentiation-partial-derivatives" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., domain of sqrt(x-3)/(x-5)" buttonLabel="Find Domain" />
      }
    />
  );
};

export default DomainRangeCalculatorPage;
