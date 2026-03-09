import SolverPageTemplate from "@/components/templates/SolverPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const SecondOrderODESolverPage = () => {
  return (
    <SolverPageTemplate
      seoTitle="Second Order ODE Solver — Step-by-Step Solutions"
      seoDescription="Free second order ODE solver. Solve y'' + by' + cy = g(x) with the characteristic equation method, undetermined coefficients, and variation of parameters."
      canonicalPath="/differential-equation-calculator/solvers/second-order-ode-solver/"
      h1="Second Order ODE Solver"
      subtitle="Solve second-order ordinary differential equations with constant coefficients step by step."
      exampleEquation="y'' + 4y' + 4y = 0"
      exampleDescription="Solve the homogeneous second-order ODE with repeated roots."
      steps={[
        { number: 1, title: "Write the characteristic equation", content: "Replace y'' → r², y' → r, y → 1.", result: "r² + 4r + 4 = 0" },
        { number: 2, title: "Solve the characteristic equation", content: "Factor or use the quadratic formula.", result: "(r + 2)² = 0  →  r = −2 (repeated root)" },
        { number: 3, title: "Write the general solution for repeated roots", content: "For repeated root r, the solution is y = (C₁ + C₂x)eʳˣ.", result: "y = (C₁ + C₂x)e^(−2x)" },
      ]}
      finalAnswer="y(x) = (C₁ + C₂x)e^(−2x)"
      explanationTitle="How to Solve Second Order ODEs"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">second-order ODE</strong> has the form y'' + p(x)y' + q(x)y = g(x). For constant coefficients, the solution method depends on the characteristic equation r² + pr + q = 0.</p>
          <p><strong className="text-foreground">Three cases based on the discriminant Δ = p² − 4q:</strong></p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong className="text-foreground">Δ &gt; 0 (distinct real roots)</strong>: y = C₁e^(r₁x) + C₂e^(r₂x) — exponential growth or decay</li>
            <li><strong className="text-foreground">Δ = 0 (repeated root)</strong>: y = (C₁ + C₂x)e^(rx) — critically damped behavior</li>
            <li><strong className="text-foreground">Δ &lt; 0 (complex roots α ± βi)</strong>: y = e^(αx)[C₁cos(βx) + C₂sin(βx)] — oscillatory behavior</li>
          </ul>
          <p>For nonhomogeneous equations (g(x) ≠ 0), the general solution is y = yₕ + yₚ, where yₕ solves the homogeneous equation and yₚ is a particular solution found by undetermined coefficients or variation of parameters.</p>
        </div>
      }
      detailedTheory="Second-order linear ODEs with constant coefficients form the backbone of applied mathematics and physics. The characteristic equation method works because substituting y = eʳˣ into ay'' + by' + cy = 0 gives (ar² + br + c)eʳˣ = 0, and since eʳˣ ≠ 0, we need ar² + br + c = 0. For distinct real roots r₁ ≠ r₂, the solutions e^(r₁x) and e^(r₂x) are linearly independent (their Wronskian W = (r₂−r₁)e^((r₁+r₂)x) ≠ 0). For repeated root r, the second solution is xe^(rx), found by reduction of order: substituting y₂ = v(x)e^(rx) into the ODE and solving for v yields v = x. For complex roots α ± βi, Euler's formula gives e^((α±βi)x) = e^(αx)[cos(βx) ± i·sin(βx)], and taking real and imaginary parts produces the two independent real solutions. The particular solution for nonhomogeneous equations uses undetermined coefficients when g(x) is a polynomial, exponential, sine/cosine, or a product thereof. The method of variation of parameters handles arbitrary g(x): yₚ = −y₁∫(y₂g/W)dx + y₂∫(y₁g/W)dx, where W is the Wronskian. The resonance phenomenon occurs when the forcing frequency matches a natural frequency, producing particular solutions with growing amplitude — physically corresponding to destructive resonance in mechanical and electrical systems."
      commonMistakes={[
        "Writing the characteristic equation incorrectly — for ay'' + by' + cy = 0, the characteristic equation is ar² + br + c = 0, matching coefficients exactly",
        "Using the wrong solution form for repeated roots — it's (C₁ + C₂x)e^(rx), NOT C₁e^(rx) + C₂e^(rx) (which equals (C₁+C₂)e^(rx), just one solution)",
        "Forgetting the exponential envelope e^(αx) for complex roots — the solution is e^(αx)[C₁cos(βx) + C₂sin(βx)], not just C₁cos(βx) + C₂sin(βx)",
        "In undetermined coefficients, not multiplying by x when the guess duplicates a homogeneous solution (resonance)",
        "Applying initial conditions to yₕ alone instead of the complete solution y = yₕ + yₚ",
        "Confusing the coefficients: if the original equation has a ≠ 1, divide through first or adjust the characteristic equation accordingly"
      ]}
      proTips={[
        "Always compute the discriminant Δ = b² − 4ac first to determine the root type before solving",
        "For complex roots α ± βi, the frequency β determines oscillation speed and α determines exponential growth/decay rate",
        "When the forcing matches a homogeneous solution, multiply your guess by x (or x² for repeated roots) before applying undetermined coefficients",
        "Variation of parameters always works for any g(x), but involves more integration — use undetermined coefficients when possible for simpler computation",
        "Convert to amplitude-phase form: Acos(βx) + Bsin(βx) = R·cos(βx − φ) where R = √(A²+B²) and tan(φ) = B/A",
        "For initial value problems, apply y(0) = y₀ and y'(0) = y₀' to the general solution to find C₁ and C₂"
      ]}
      realWorldApplications="Second-order ODEs model the most important dynamical systems in science and engineering. In mechanical engineering, the spring-mass-damper system my'' + cy' + ky = F(t) describes everything from car suspensions to earthquake-resistant buildings — the discriminant determines whether the system is overdamped (no oscillation), critically damped (fastest return to equilibrium), or underdamped (oscillatory). In electrical engineering, the RLC circuit equation Lq'' + Rq' + q/C = E(t) is mathematically identical, governing filter design, radio tuning, and power system protection. In structural engineering, beam vibration analysis uses fourth-order equations that decompose into pairs of second-order equations. Aerospace engineers solve second-order equations for flight dynamics and control system design. Even in biology, second-order models describe predator-prey oscillations near equilibrium points and neural impulse propagation along axons."
      additionalExamples={[
        { equation: "y'' − 3y' + 2y = 0", answer: "y = C₁eˣ + C₂e^(2x)", note: "Δ = 9−8 = 1 > 0 → distinct real roots r = 1, 2" },
        { equation: "y'' + 9y = 0", answer: "y = C₁cos(3x) + C₂sin(3x)", note: "Δ = −36 < 0 → complex roots ±3i, pure oscillation" },
        { equation: "y'' + 4y = sin(x)", answer: "y = C₁cos(2x) + C₂sin(2x) + (1/3)sin(x)", note: "Nonhomogeneous — particular solution via undetermined coefficients" },
        { equation: "y'' − 6y' + 9y = 0", answer: "y = (C₁ + C₂x)e^(3x)", note: "Δ = 0 → repeated root r = 3, critically damped response" }
      ]}
      faqItems={[
        { question: "What is a second order differential equation?", answer: "A differential equation where the highest derivative is the second derivative (y''). The general linear form is ay'' + by' + cy = g(x)." },
        { question: "How do you solve a second order ODE with constant coefficients?", answer: "Write the characteristic equation ar² + br + c = 0, find its roots using the quadratic formula, then construct the general solution based on root type (distinct real, repeated, or complex)." },
        { question: "What is the characteristic equation?", answer: "The characteristic equation is obtained by replacing y'' with r², y' with r, and y with 1 in the homogeneous equation, giving a polynomial equation in r." },
        { question: "What happens when there are complex roots?", answer: "Complex roots α ± βi give oscillatory solutions: y = e^(αx)[C₁cos(βx) + C₂sin(βx)]. The real part α controls exponential growth/decay, β controls oscillation frequency." },
        { question: "What is resonance in second-order equations?", answer: "Resonance occurs when the forcing function's frequency matches a natural frequency of the homogeneous solution, causing the particular solution to grow without bound (in the undamped case)." },
      ]}
      relatedLinks={[
        { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" },
        { label: "Discriminant Calculator", href: "/differential-equation-calculator/calculators/discriminant-calculator" },
        { label: "Nonhomogeneous Equation Solver", href: "/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      solverInput={
        <DynamicEquationInput placeholder="e.g., y'' + 4y' + 4y = 0" buttonLabel="Solve" />
      }
    />
  );
};

export default SecondOrderODESolverPage;
