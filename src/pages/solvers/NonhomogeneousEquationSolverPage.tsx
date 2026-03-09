import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const NonhomogeneousEquationSolverPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="Nonhomogeneous Differential Equation Solver — Step by Step"
      seoDescription="Free nonhomogeneous differential equation solver. Find particular and general solutions using undetermined coefficients or variation of parameters."
      canonicalPath="/differential-equation-calculator/solvers/nonhomogeneous-equation-solver/"
      h1="Nonhomogeneous Differential Equation Solver"
      subtitle="Solve nonhomogeneous ODEs of the form y'' + by' + cy = g(x) with detailed step-by-step solutions."
      exampleEquation="y'' − 3y' + 2y = 4eˣ"
      exampleDescription="Find the general solution of y'' − 3y' + 2y = 4eˣ using undetermined coefficients."
      steps={[
        { number: 1, title: "Solve the homogeneous part", content: "r² − 3r + 2 = 0 → (r−1)(r−2) = 0.", result: "yc = C₁eˣ + C₂e²ˣ" },
        { number: 2, title: "Guess a particular solution", content: "Since g(x) = 4eˣ and eˣ is already in yc, multiply by x.", result: "yp = Axeˣ" },
        { number: 3, title: "Substitute yp into the ODE", content: "Find yp' and yp''. Substitute and simplify.", result: "−Aeˣ = 4eˣ → A = −4" },
        { number: 4, title: "Write the general solution", content: "y = yc + yp.", result: "y = C₁eˣ + C₂e²ˣ − 4xeˣ" },
      ]}
      finalAnswer="y(x) = C₁eˣ + C₂e²ˣ − 4xeˣ"
      explanationTitle="What Is a Nonhomogeneous Differential Equation?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">nonhomogeneous differential equation</strong> has the form y'' + p(x)y' + q(x)y = g(x), where g(x) ≠ 0. The nonzero right side g(x) is called the <strong className="text-foreground">forcing function</strong> or <strong className="text-foreground">nonhomogeneous term</strong>.</p>
          <p>The general solution is <strong className="text-foreground">y = yc + yp</strong>, where yc is the complementary (homogeneous) solution and yp is any particular solution. Two main methods find yp:</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong className="text-foreground">Undetermined coefficients</strong>: guess yp based on the form of g(x)</li>
            <li><strong className="text-foreground">Variation of parameters</strong>: works for any g(x) using Wronskian integrals</li>
          </ul>
        </div>
      }
      detailedTheory="The structure theorem for linear ODEs states that the general solution of a nonhomogeneous equation L[y] = g(x) is y = yc + yp, where yc = C₁y₁ + C₂y₂ is the general solution of L[y] = 0 and yp is any particular solution of L[y] = g(x). This decomposition follows from the linearity of L: if L[yp] = g and L[yc] = 0, then L[yc + yp] = g. The method of undetermined coefficients works when g(x) is a polynomial, exponential, sine/cosine, or a product of these. The key insight is that such functions, when differentiated, produce functions of the same type. The trial yp is chosen to match g(x)'s form, and coefficients are determined by substitution. Resonance occurs when the trial yp overlaps with yc — the remedy is multiplying by xˢ where s is the multiplicity of overlap. Variation of parameters is more general: yp = u₁y₁ + u₂y₂ where u₁' = −y₂g/W and u₂' = y₁g/W, with W = y₁y₂' − y₂y₁' being the Wronskian. This method handles any continuous g(x) but requires evaluating integrals that may not have elementary antiderivatives. The superposition principle allows breaking g(x) into simpler parts and solving for each separately."
      commonMistakes={[
        "Forgetting that the general solution is y = yc + yp — both parts are needed for the complete answer",
        "Not modifying the guess when yp overlaps with yc — multiply by x (or x² for double overlap) to handle resonance",
        "Applying undetermined coefficients to forcing functions it can't handle — it only works for polynomials, exponentials, sines/cosines, and their products",
        "Making errors in the Wronskian computation for variation of parameters — W = y₁y₂' − y₂y₁', not y₁'y₂ − y₂'y₁",
        "Applying initial conditions to yc alone instead of the complete y = yc + yp — always use the full solution",
        "Guessing the wrong form for yp — for g(x) = x·sin(x), the guess needs both polynomial·sin and polynomial·cos terms"
      ]}
      proTips={[
        "For g(x) = polynomial × e^(ax) × [cos(bx) or sin(bx)], the trial yp includes ALL similar terms at the same polynomial degree",
        "When g(x) is a sum g₁ + g₂, use superposition: find yp₁ for g₁ and yp₂ for g₂ separately, then yp = yp₁ + yp₂",
        "Check resonance by comparing the trial yp against every term in yc — any overlap requires multiplication by x",
        "Variation of parameters always works but involves harder integrals — prefer undetermined coefficients when applicable",
        "The Wronskian W can be computed via Abel's formula: W(x) = W(x₀)·e^(−∫p(x)dx) for y'' + py' + qy = g",
        "For repeated forcing (same g appears in multiple problems), tabulate particular solutions for common forms"
      ]}
      realWorldApplications="Nonhomogeneous ODEs model every system subject to external forcing. In mechanical engineering, forced vibrations my'' + cy' + ky = F₀cos(ωt) describe machines, vehicles, and buildings responding to periodic forces — resonance at ω = √(k/m) can cause catastrophic failure. In electrical engineering, driven RLC circuits Lq'' + Rq' + q/C = E(t) respond to AC voltage sources — circuit analysis is essentially solving nonhomogeneous ODEs. Structural engineers analyze beam deflection under distributed loads using fourth-order nonhomogeneous equations. In control theory, system response to arbitrary inputs is computed using variation of parameters and convolution integrals. Acoustic and electromagnetic wave equations with source terms are nonhomogeneous PDEs solved by Green's function methods that extend the ODE variation of parameters approach."
      additionalExamples={[
        { equation: "y'' + y = cos(x)", answer: "y = C₁cos(x) + C₂sin(x) + (x/2)sin(x)", note: "Resonance case — cos(x) is in yc, so multiply guess by x" },
        { equation: "y'' + 4y = x²", answer: "y = C₁cos(2x) + C₂sin(2x) + x²/4 − 1/8", note: "Polynomial forcing — guess yp = Ax² + Bx + C" },
        { equation: "y'' − y = e^(2x)", answer: "y = C₁eˣ + C₂e^(−x) + e^(2x)/3", note: "Exponential forcing — no resonance since r=2 is not a root" },
        { equation: "y'' + 2y' + y = e^(−x)", answer: "y = (C₁ + C₂x)e^(−x) + (x²/2)e^(−x)", note: "Double resonance — r=−1 is a repeated root, multiply by x²" }
      ]}
      faqItems={[
        { question: "What makes a differential equation nonhomogeneous?", answer: "A non-zero right-hand side g(x) ≠ 0. The equation ay'' + by' + cy = g(x) is nonhomogeneous when g(x) is not identically zero." },
        { question: "When do I multiply my guess by x?", answer: "When your initial guess for yp contains terms that are already part of the complementary solution yc. This is called resonance, and multiplying by x ensures linear independence." },
        { question: "What is variation of parameters?", answer: "A method that works for any forcing g(x). It uses yp = u₁y₁ + u₂y₂ where u₁' = −y₂g/W, u₂' = y₁g/W, and W is the Wronskian of y₁ and y₂." },
        { question: "What is the superposition principle?", answer: "For linear equations, if yp₁ solves L[y] = g₁ and yp₂ solves L[y] = g₂, then yp₁ + yp₂ solves L[y] = g₁ + g₂. This lets you handle complex forcing by breaking it into simpler parts." },
        { question: "What is resonance in differential equations?", answer: "Resonance occurs when the forcing frequency matches a natural frequency of the system. Mathematically, this means g(x) contains terms that are solutions of the homogeneous equation, requiring modification of the particular solution guess." },
      ]}
      relatedLinks={[
        { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., y'' - 3y' + 2y = 4e^x" buttonLabel="Solve" />
      }
    />
  );
};

export default NonhomogeneousEquationSolverPage;
