import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const ReductionOfOrderSolverPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="Reduction of Order — Solve 2nd Order ODEs Step by Step"
      seoDescription="Free reduction of order solver. Given one solution to a second-order ODE, find the second linearly independent solution using the reduction of order method."
      canonicalPath="/differential-equation-calculator/solvers/reduction-of-order/"
      h1="Reduction of Order Solver"
      subtitle="Find a second solution to a second-order ODE when one solution is already known."
      exampleEquation="y'' − 2y'/x + 2y/x² = 0,  y₁ = x"
      exampleDescription="Given y₁ = x is a solution, find y₂ using reduction of order."
      steps={[
        { number: 1, title: "Assume y₂ = v(x)·y₁", content: "Let y₂ = v·x.", result: "y₂ = vx,  y₂' = v'x + v,  y₂'' = v''x + 2v'" },
        { number: 2, title: "Substitute into the ODE", content: "(v''x + 2v') − 2(v'x + v)/x + 2vx/x² = 0.", result: "v''x = 0 → v'' = 0" },
        { number: 3, title: "Integrate twice for v", content: "v' = A (constant), v = Ax + B. Choose A=1, B=0.", result: "v = x" },
        { number: 4, title: "Form y₂", content: "y₂ = v·y₁ = x·x = x².", result: "y₂ = x²" },
      ]}
      finalAnswer="y₂ = x²,  General solution: y = C₁x + C₂x²"
      explanationTitle="What Is Reduction of Order?"
      explanationContent={
        <div className="space-y-3">
          <p><strong className="text-foreground">Reduction of order</strong> is a technique for finding a second linearly independent solution y₂ to a second-order linear homogeneous ODE when one solution y₁ is already known. The method substitutes y₂ = v(x)·y₁(x) to obtain a first-order ODE for w = v'.</p>
          <p>The technique works because the substitution y₂ = vy₁ automatically satisfies part of the equation structure, and the remaining terms form a first-order equation in v' that can be solved by integration.</p>
          <p><strong className="text-foreground">Abel's formula</strong> provides a direct shortcut: y₂ = y₁∫[e^(−∫P(x)dx)/y₁²]dx, where the ODE is in standard form y'' + P(x)y' + Q(x)y = 0.</p>
        </div>
      }
      detailedTheory="Reduction of order exploits the linearity of second-order ODEs. Given y'' + P(x)y' + Q(x)y = 0 with known solution y₁, substituting y₂ = v(x)y₁ gives: (vy₁)'' + P(vy₁)' + Q(vy₁) = 0. Expanding: v''y₁ + 2v'y₁' + vy₁'' + P(v'y₁ + vy₁') + Qvy₁ = 0. Since y₁'' + Py₁' + Qy₁ = 0, the v-terms cancel, leaving: v''y₁ + v'(2y₁' + Py₁) = 0. Setting w = v', this is a first-order linear ODE: w' + [(2y₁'/y₁) + P]w = 0. The solution is w = Ce^(−∫P dx)/y₁², so v = C∫[e^(−∫P dx)/y₁²]dx, and y₂ = y₁v. Abel's identity relates the Wronskian to P(x): W(x) = W(x₀)e^(−∫P dx), which connects to the reduction of order formula. This technique is especially valuable for Cauchy-Euler equations (where one solution is a power of x found from the indicial equation) and for equations where inspection or series methods suggest one solution but the standard methods don't easily give the second."
      commonMistakes={[
        "Confusing y₂ = v·y₁ with y₂ = y₁ + v — the substitution is multiplicative, not additive",
        "Not computing y₂' and y₂'' correctly using the product rule — y₂' = v'y₁ + vy₁', y₂'' = v''y₁ + 2v'y₁' + vy₁''",
        "Forgetting to put the ODE in standard form y'' + Py' + Qy = 0 (with leading coefficient 1) before applying Abel's formula",
        "Not simplifying after substitution — the v·(equation for y₁) terms should cancel completely, leaving only v'' and v' terms",
        "Choosing v = constant (giving y₂ = C·y₁, which is linearly dependent) instead of a nontrivial v",
        "Not verifying that y₁ and y₂ are linearly independent by computing the Wronskian W = y₁y₂' − y₂y₁' ≠ 0"
      ]}
      proTips={[
        "Abel's direct formula y₂ = y₁∫[e^(−∫P dx)/y₁²]dx skips the substitution step entirely — use it for speed",
        "For Cauchy-Euler equations x²y'' + axy' + by = 0, one solution is x^r from the indicial equation — reduction of order finds the second",
        "When the integral in Abel's formula is difficult, try a different y₁ if multiple solutions are accessible",
        "The Wronskian W(y₁,y₂) should be nonzero to confirm independence — compute it as a check",
        "For repeated roots in constant-coefficient equations, reduction of order shows why the second solution has the form xe^(rx)",
        "Reduction of order can also find particular solutions of nonhomogeneous equations when extended to the variation of parameters framework"
      ]}
      realWorldApplications="Reduction of order is indispensable when analytical methods provide one solution but not two. In quantum mechanics, radial Schrödinger equations often yield one solution through physical arguments (boundary behavior), and reduction of order finds the second. In elasticity theory, beam equations with variable cross-sections may have one intuitive solution, requiring reduction of order for the second. In fluid mechanics, stability analysis of boundary layers leads to ODEs where one solution represents the base flow, and reduction of order gives the perturbation solution. Variable-coefficient equations arising from cylindrical and spherical geometries in heat transfer and electromagnetics frequently require reduction of order when one solution is known from symmetry or series expansion."
      additionalExamples={[
        { equation: "y'' − 2y' + y = 0, y₁ = eˣ", answer: "y₂ = xeˣ", note: "Repeated root r=1: v = x gives the familiar second solution xe^x" },
        { equation: "x²y'' − 2y = 0, y₁ = x²", answer: "y₂ = x⁻¹", note: "Cauchy-Euler: Abel's formula gives ∫dx/x⁴ = −1/(3x³), so y₂ = x²·(−1/(3x³)) = −1/(3x)" },
        { equation: "y'' + y = 0, y₁ = cos(x)", answer: "y₂ = sin(x)", note: "v = ∫sec²(x)dx = tan(x), so y₂ = cos(x)·tan(x) = sin(x)" },
      ]}
      faqItems={[
        { question: "What is reduction of order?", answer: "A method for finding a second independent solution of a second-order linear ODE when one solution y₁ is known. Substitute y₂ = v(x)·y₁ to reduce to a first-order equation in v'." },
        { question: "When do you use reduction of order?", answer: "When you know one solution and need the second — typically for variable-coefficient equations, Cauchy-Euler equations, or when one solution comes from series or physical arguments." },
        { question: "What is Abel's formula for reduction of order?", answer: "y₂ = y₁∫[e^(−∫P(x)dx)/y₁²]dx, where the ODE is in standard form y'' + P(x)y' + Q(x)y = 0. This gives y₂ directly without the full substitution process." },
        { question: "How does reduction of order relate to the Wronskian?", answer: "Abel's identity W(x) = W(x₀)e^(−∫P dx) connects the Wronskian to the coefficient P(x), and the reduction of order formula uses this same exponential factor." },
        { question: "Can reduction of order be applied to higher-order equations?", answer: "Yes. If you know one solution of an nth-order equation, you can reduce to an (n-1)th-order equation. The process can be repeated if additional solutions are known." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Variation of Parameters", href: "/differential-equation-calculator/methods/variation-of-parameters" },
        { label: "General Solution Calculator", href: "/differential-equation-calculator/solvers/general-solution-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., reduction of order y'' − 2y'/x + 2y/x² = 0, y₁ = x" buttonLabel="Find y₂" />
      }
    />
  );
};

export default ReductionOfOrderSolverPage;
