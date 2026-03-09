import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const GeneralSolutionCalculatorPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="General Solution Calculator — Find the General Solution"
      seoDescription="Free general solution calculator for differential equations. Enter an ODE and find the complete general solution with arbitrary constants."
      canonicalPath="/differential-equation-calculator/solvers/general-solution-calculator/"
      h1="General Solution Calculator"
      subtitle="Find the general solution of any ordinary differential equation with all arbitrary constants."
      exampleEquation="y'' + y = 0"
      exampleDescription="Find the general solution of y'' + y = 0 (the simple harmonic oscillator equation)."
      steps={[
        { number: 1, title: "Write the characteristic equation", content: "Replace derivatives with powers of r.", result: "r² + 1 = 0" },
        { number: 2, title: "Solve for r", content: "r² = −1, so r = ±i (complex roots).", result: "r = ±i  (α = 0, β = 1)" },
        { number: 3, title: "Apply the complex root formula", content: "y = e^(αx)[C₁cos(βx) + C₂sin(βx)].", result: "y = C₁cos(x) + C₂sin(x)" },
      ]}
      finalAnswer="y(x) = C₁cos(x) + C₂sin(x)"
      explanationTitle="What Is a General Solution?"
      explanationContent={
        <div className="space-y-3">
          <p>The <strong className="text-foreground">general solution</strong> of a differential equation includes all possible solutions, expressed with arbitrary constants (C₁, C₂, etc.). The number of constants equals the order of the equation.</p>
          <p>A <strong className="text-foreground">particular solution</strong> is obtained by applying initial or boundary conditions to determine the constants. A <strong className="text-foreground">singular solution</strong> cannot be obtained from the general solution for any constant values.</p>
          <p>The general solution represents the entire <strong className="text-foreground">solution family</strong> — geometrically, it's an infinite family of curves that fill the plane. Each curve corresponds to one set of constant values, and together they form the complete picture of the ODE's behavior.</p>
        </div>
      }
      detailedTheory="The general solution concept rests on the structure of linear ODE solution spaces. For an nth-order linear homogeneous ODE, the solution set forms an n-dimensional vector space: any solution can be written as y = C₁y₁ + C₂y₂ + ... + Cₙyₙ, where {y₁,...,yₙ} is a fundamental set of solutions (linearly independent solutions spanning the space). The Wronskian W(y₁,...,yₙ) ≠ 0 verifies linear independence. For nonhomogeneous equations L[y] = g(x), the general solution is y = yc + yp, adding one particular solution to the general homogeneous solution. The existence and uniqueness theorem guarantees that each set of n initial conditions y(x₀), y'(x₀), ..., y^(n-1)(x₀) determines exactly one solution, so the n arbitrary constants in the general solution precisely parameterize the complete solution family. For nonlinear equations, the general solution may not contain all solutions — singular solutions (like y = 0 for y' = y^(2/3)) satisfy the ODE but don't appear for any constant value. The Clairaut equation y = xy' + f(y') has both a general solution (a family of lines) and a singular solution (the envelope curve)."
      commonMistakes={[
        "Confusing general and particular solutions — the general solution has arbitrary constants, the particular solution has specific values determined by initial conditions",
        "Not including enough constants — an nth-order ODE should have n arbitrary constants in its general solution",
        "Missing singular solutions for nonlinear equations — these satisfy the ODE but aren't in the general solution family",
        "Writing dependent solutions (like e^x and 2e^x) as if they were independent — the Wronskian test catches this",
        "Applying initial conditions before finding the complete general solution — always find y = yc + yp first",
        "Forgetting that nonhomogeneous solutions require both complementary and particular parts: y = yc + yp"
      ]}
      proTips={[
        "The number of arbitrary constants in the general solution must equal the order of the ODE — use this as a verification check",
        "For linear constant-coefficient ODEs, the characteristic equation determines everything — master it thoroughly",
        "Verify independence with the Wronskian: W ≠ 0 confirms your solutions form a fundamental set",
        "Convert complex root solutions to amplitude-phase form for physical interpretation: A·cos(βx − φ)",
        "For IVPs, substitute initial conditions into the general solution to get a system of equations for the constants",
        "Remember: for nonlinear ODEs, always check for singular solutions that the general solution might miss"
      ]}
      realWorldApplications="The general solution concept is fundamental across all sciences. In mechanical engineering, the general solution of the spring-mass equation represents all possible motions — initial conditions select the specific motion. In electrical engineering, circuit general solutions describe the full range of possible current and voltage responses. In quantum mechanics, the general solution of the Schrödinger equation spans all possible quantum states (superposition principle). In orbital mechanics, the general solution of the two-body problem gives all possible orbits (circles, ellipses, parabolas, hyperbolas) parameterized by energy and angular momentum. Population models use general solutions to predict demographics under varying initial conditions. The mathematical universality of the general solution concept enables transfer of solution techniques across disciplines."
      additionalExamples={[
        { equation: "y'' − 4y = 0", answer: "y = C₁e^(2x) + C₂e^(−2x)", note: "Distinct real roots r = ±2 from r² − 4 = 0" },
        { equation: "y'' + 2y' + y = 0", answer: "y = (C₁ + C₂x)e^(−x)", note: "Repeated root r = −1 from (r+1)² = 0" },
        { equation: "y''' − y' = 0", answer: "y = C₁ + C₂eˣ + C₃e^(−x)", note: "Third-order: r³ − r = r(r−1)(r+1) = 0" },
        { equation: "y' = y²", answer: "y = −1/(x + C) and y = 0 (singular)", note: "Nonlinear: general solution + singular solution y = 0" }
      ]}
      faqItems={[
        { question: "What is the difference between general and particular solutions?", answer: "The general solution contains arbitrary constants representing all possible solutions. A particular solution has specific constant values determined by initial or boundary conditions." },
        { question: "How many constants does the general solution have?", answer: "The number of arbitrary constants equals the order of the ODE. A first-order ODE has one constant, second-order has two, and so on." },
        { question: "What is a singular solution?", answer: "A solution that satisfies the ODE but cannot be obtained from the general solution for any value of the constants. These occur only for nonlinear equations." },
        { question: "How do you verify a general solution?", answer: "Substitute it back into the original ODE — it should satisfy the equation for all values of the arbitrary constants. Also verify the solutions are linearly independent via the Wronskian." },
        { question: "What is a fundamental set of solutions?", answer: "A set of n linearly independent solutions of an nth-order homogeneous linear ODE. Every solution can be written as a linear combination of the fundamental set." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" },
        { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
        { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., y'' + y = 0" buttonLabel="Find General Solution" />
      }
    />
  );
};

export default GeneralSolutionCalculatorPage;
