import { PageConfig } from "../pageTypes";

const mainCalcLink = { label: "Differential Equation Calculator", href: "/differential-equation-calculator" };

/**
 * Configs for calculators that eMathHelp offers but we were missing:
 * 1. Wronskian Calculator
 * 2. Heun's (Improved Euler) Method Calculator
 * 3. Modified Euler's Method Calculator
 * 4. Half-Life Calculator
 * 5. Inverse Laplace Transform Calculator (enriched)
 */
export const emathhelpGapPages: PageConfig[] = [
  // ═══════ WRONSKIAN CALCULATOR ═══════
  {
    slug: "wronskian-calculator",
    type: "calculator",
    keywords: ["wronskian calculator", "wronskian determinant", "linear independence test", "fundamental set of solutions"],
    seoTitle: "Wronskian Calculator — Test Linear Independence Step by Step",
    seoDescription: "Calculate the Wronskian determinant of 2 or more functions to test linear independence. Full step-by-step determinant computation with interpretation.",
    h1: "Wronskian Calculator",
    subtitle: "Compute W(y₁, y₂, ...) and determine if functions form a linearly independent set. Supports 2×2 and 3×3 Wronskians.",
    exampleEquation: "W(sin(x), cos(x))",
    exampleDescription: "Compute the Wronskian of sin(x) and cos(x) and test linear independence.",
    steps: [
      { number: 1, title: "Set up the Wronskian matrix", content: "Write the functions as the first row, their first derivatives as the second row. W = |y₁ y₂| / |y₁' y₂'|.", result: "W = |sin(x)  cos(x)| / |cos(x)  −sin(x)|" },
      { number: 2, title: "Compute the 2×2 determinant", content: "W = sin(x)·(−sin(x)) − cos(x)·cos(x) = −sin²(x) − cos²(x).", result: "W = −(sin²x + cos²x)" },
      { number: 3, title: "Apply Pythagorean identity", content: "sin²x + cos²x = 1 for all x. Therefore W = −1.", result: "W = −1" },
      { number: 4, title: "Interpret the result", content: "Since W = −1 ≠ 0 for all x, the functions sin(x) and cos(x) are linearly independent everywhere. They form a fundamental set of solutions for y'' + y = 0.", result: "Linearly independent ✓ — Fundamental set confirmed" },
    ],
    finalAnswer: "W(sin x, cos x) = −1 ≠ 0 → Linearly independent fundamental set",
    explanationTitle: "What Is the Wronskian?",
    explanationContent: "The Wronskian W(y₁, y₂, ..., yₙ) is the determinant of the matrix formed by the functions and their successive derivatives. For two functions: W = y₁y₂' − y₂y₁'. If W ≠ 0 at even one point, the functions are linearly independent. For solutions of a linear ODE, W is either always zero or never zero (Abel's theorem).",
    detailedTheory: "Abel's Theorem states that for solutions of y'' + p(x)y' + q(x)y = 0, the Wronskian satisfies W' = −p(x)W, giving W(x) = W(x₀)·exp(−∫p(t)dt). This means W is either identically zero (dependent solutions) or never zero (independent solutions). The Wronskian is essential for: (1) verifying a fundamental set, (2) computing particular solutions via variation of parameters (where u₁' = −y₂g/W and u₂' = y₁g/W), and (3) proving existence/uniqueness of solutions. For n functions, the Wronskian is an n×n determinant.",
    commonMistakes: [
      "Computing derivatives incorrectly — double-check each row of the matrix",
      "Concluding functions are dependent because W = 0 at one point — for ODE solutions, check Abel's theorem",
      "Confusing the Wronskian test: W ≠ 0 proves independence, but W = 0 does NOT always prove dependence (only for ODE solutions)",
      "Forgetting that for 3×3 Wronskians you need y, y', and y'' rows",
    ],
    proTips: [
      "For exponentials like eᵃˣ and eᵇˣ, W = (b−a)·e^((a+b)x) — always nonzero if a ≠ b",
      "Use Abel's theorem to find W without computing it directly: W(x) = Ce^(−∫p(x)dx)",
      "For variation of parameters, you'll need the Wronskian — compute it once and reuse it",
    ],
    realWorldApplications: "The Wronskian appears in vibration analysis (testing mode independence), quantum mechanics (orthogonality of wave functions), signal processing (testing linear independence of signals), and control theory (observability and controllability matrices).",
    additionalExamples: [
      { equation: "W(eˣ, xeˣ)", answer: "W = e²ˣ", note: "Fundamental set for (D−1)²y = 0 (repeated root r = 1)." },
      { equation: "W(e²ˣ, e⁻³ˣ)", answer: "W = −5e⁻ˣ", note: "Independent since W ≠ 0. These solve y'' + y' − 6y = 0." },
      { equation: "W(1, x, x²)", answer: "W = 2", note: "3×3 Wronskian — constant, always nonzero." },
    ],
    faqItems: [
      { question: "What does a zero Wronskian mean?", answer: "For solutions of a linear ODE, W = 0 means the solutions are linearly dependent (one is a constant multiple of another). For arbitrary functions (not ODE solutions), W = 0 does not necessarily imply dependence." },
      { question: "How do I compute a 3×3 Wronskian?", answer: "Set up a 3×3 matrix: row 1 = [y₁, y₂, y₃], row 2 = [y₁', y₂', y₃'], row 3 = [y₁'', y₂'', y₃'']. Compute the determinant using cofactor expansion." },
      { question: "What is Abel's theorem?", answer: "For solutions of y'' + p(x)y' + q(x)y = 0, the Wronskian satisfies W(x) = W(x₀)·exp(−∫p(t)dt). This gives W without computing it directly." },
      { question: "When do I need the Wronskian?", answer: "To verify fundamental sets, apply variation of parameters, or prove existence/uniqueness of ODE solutions." },
    ],
    relatedLinks: [
      { label: "Variation of Parameters", href: "/differential-equation-calculator/tutorials/variation-of-parameters" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Determinant Calculator", href: "/differential-equation-calculator/calculators/determinant-calculator" },
      mainCalcLink,
    ],
  },

  // ═══════ HEUN'S (IMPROVED EULER) METHOD CALCULATOR ═══════
  {
    slug: "heuns-method-calculator",
    type: "calculator",
    keywords: ["heuns method calculator", "improved euler method calculator", "heun's method", "predictor-corrector method"],
    seoTitle: "Heun's Method Calculator (Improved Euler) — Step by Step",
    seoDescription: "Solve ODEs numerically using Heun's method (improved Euler). See predictor and corrector steps with full k-value calculations at each iteration.",
    h1: "Heun's Method Calculator (Improved Euler)",
    subtitle: "A predictor-corrector method that averages slopes at the start and predicted end of each interval. More accurate than basic Euler.",
    exampleEquation: "y' = x + y, y(0) = 1, h = 0.1",
    exampleDescription: "Approximate y(0.1) using one step of Heun's method.",
    steps: [
      { number: 1, title: "Evaluate f at (x₀, y₀) — Predictor slope", content: "k₁ = f(0, 1) = 0 + 1 = 1. This is the Euler slope.", result: "k₁ = 1" },
      { number: 2, title: "Predict y at x₁ using Euler", content: "ỹ₁ = y₀ + h·k₁ = 1 + 0.1·1 = 1.1. This is the Euler prediction.", result: "ỹ₁ = 1.1 (predictor)" },
      { number: 3, title: "Evaluate f at (x₁, ỹ₁) — Corrector slope", content: "k₂ = f(0.1, 1.1) = 0.1 + 1.1 = 1.2.", result: "k₂ = 1.2" },
      { number: 4, title: "Average slopes and compute corrected y₁", content: "y₁ = y₀ + (h/2)(k₁ + k₂) = 1 + (0.1/2)(1 + 1.2) = 1 + 0.11 = 1.11.", result: "y(0.1) ≈ 1.11" },
    ],
    finalAnswer: "y(0.1) ≈ 1.11 (Heun's method, h = 0.1)",
    explanationTitle: "How Heun's Method Works",
    explanationContent: "Heun's method improves on Euler by using a predictor-corrector approach: (1) Predict y at the next point using Euler's method, (2) Evaluate the slope at the predicted point, (3) Average the two slopes, (4) Use the averaged slope for the final update. Formula: y_{n+1} = y_n + (h/2)[f(x_n, y_n) + f(x_n + h, ỹ_{n+1})]. This gives O(h²) local truncation error vs O(h) for basic Euler.",
    detailedTheory: "Heun's method is a second-order Runge-Kutta method (RK2). It matches the Taylor expansion through the h² term. The method can be derived by approximating ∫f(t,y)dt over [xₙ, xₙ₊₁] using the trapezoidal rule instead of the left-endpoint rule (which gives Euler). Stability region: Heun's method is stable for hλ in the region |1 + hλ + (hλ)²/2| < 1. For the test equation y' = λy with Re(λ) < 0, the stability region is larger than Euler's but smaller than RK4's.",
    commonMistakes: [
      "Forgetting to evaluate f at the PREDICTED point (x₁, ỹ₁), not (x₁, y₀)",
      "Using k₁ alone instead of averaging k₁ and k₂",
      "Not dividing h by 2 in the averaging step",
      "Confusing Heun's method with the modified Euler method — they use different midpoint evaluations",
    ],
    proTips: [
      "Heun's method is exactly equivalent to the trapezoidal rule for numerical integration applied to ODEs",
      "For systems of ODEs, apply the predictor-corrector to each component simultaneously",
      "Compare your result with basic Euler — Heun should be noticeably more accurate for the same step size",
    ],
    realWorldApplications: "Heun's method is used in circuit simulation (SPICE), population dynamics modeling, chemical reaction kinetics, and as a building block for adaptive methods. It offers a good accuracy-to-cost tradeoff when RK4 is overkill.",
    additionalExamples: [
      { equation: "y' = −2y, y(0) = 1, h = 0.25", answer: "y(0.25) ≈ 0.625", note: "Compare: Euler gives 0.5, exact is e⁻⁰·⁵ ≈ 0.6065." },
      { equation: "y' = y − x², y(0) = 0.5, h = 0.2", answer: "y(0.2) ≈ 0.608", note: "Heun captures the curvature better than Euler." },
    ],
    faqItems: [
      { question: "How is Heun's method different from Euler's?", answer: "Euler uses only one slope (at the start). Heun uses two slopes (start and predicted end) and averages them. This doubles the accuracy order from O(h) to O(h²)." },
      { question: "Is Heun's the same as improved Euler?", answer: "Yes! Heun's method, improved Euler, and the explicit trapezoidal method are all names for the same algorithm." },
      { question: "How does it compare to RK4?", answer: "RK4 uses 4 slope evaluations per step and achieves O(h⁴) accuracy. Heun uses 2 evaluations for O(h²). RK4 is more accurate but costs twice as much per step." },
      { question: "Can I use Heun's method for systems?", answer: "Yes. Apply the predictor-corrector to each component of the system simultaneously. Use vector notation: k₁ = F(tₙ, Yₙ), ỹ = Yₙ + h·k₁, k₂ = F(tₙ₊₁, ỹ)." },
    ],
    relatedLinks: [
      { label: "Euler Method Calculator", href: "/differential-equation-calculator/calculators/euler-method-calculator" },
      { label: "Runge-Kutta Calculator", href: "/differential-equation-calculator/calculators/runge-kutta-calculator" },
      { label: "Modified Euler Calculator", href: "/differential-equation-calculator/calculators/modified-euler-method-calculator" },
      mainCalcLink,
    ],
  },

  // ═══════ MODIFIED EULER'S METHOD CALCULATOR ═══════
  {
    slug: "modified-euler-method-calculator",
    type: "calculator",
    keywords: ["modified euler method calculator", "midpoint method calculator", "rk2 midpoint", "euler midpoint rule"],
    seoTitle: "Modified Euler's Method Calculator — Midpoint Method Step by Step",
    seoDescription: "Solve ODEs numerically using the modified Euler (midpoint) method. Full step-by-step calculations showing midpoint slope evaluation.",
    h1: "Modified Euler's Method Calculator (Midpoint Method)",
    subtitle: "Evaluate the slope at the midpoint of each interval for second-order accuracy. Also known as the explicit midpoint method or RK2.",
    exampleEquation: "y' = x + y, y(0) = 1, h = 0.1",
    exampleDescription: "Approximate y(0.1) using one step of the modified Euler method.",
    steps: [
      { number: 1, title: "Evaluate f at (x₀, y₀)", content: "k₁ = f(0, 1) = 0 + 1 = 1.", result: "k₁ = 1" },
      { number: 2, title: "Compute midpoint values", content: "x_mid = x₀ + h/2 = 0.05. y_mid = y₀ + (h/2)·k₁ = 1 + 0.05·1 = 1.05.", result: "Midpoint: (0.05, 1.05)" },
      { number: 3, title: "Evaluate f at midpoint", content: "k₂ = f(0.05, 1.05) = 0.05 + 1.05 = 1.1.", result: "k₂ = 1.1 (midpoint slope)" },
      { number: 4, title: "Full step with midpoint slope", content: "y₁ = y₀ + h·k₂ = 1 + 0.1·1.1 = 1.11.", result: "y(0.1) ≈ 1.11" },
    ],
    finalAnswer: "y(0.1) ≈ 1.11 (Modified Euler, h = 0.1)",
    explanationTitle: "How the Modified Euler (Midpoint) Method Works",
    explanationContent: "The modified Euler method takes a half-step using Euler to find the midpoint, evaluates the slope there, then uses that slope for the full step. Formula: k₁ = f(xₙ, yₙ), k₂ = f(xₙ + h/2, yₙ + (h/2)k₁), yₙ₊₁ = yₙ + h·k₂. This is the midpoint variant of RK2, distinct from Heun's (trapezoidal) variant.",
    detailedTheory: "The modified Euler method corresponds to approximating ∫f dt using the midpoint rule, which is known to have superior accuracy for smooth functions. The local truncation error is O(h³), giving global O(h²) accuracy — same order as Heun's but with slightly different error constants. For some problems, the midpoint variant can be more accurate; for others, Heun's is better. Both are second-order Runge-Kutta methods with different Butcher tableaux.",
    commonMistakes: [
      "Using h instead of h/2 when computing the midpoint",
      "Confusing modified Euler (midpoint) with Heun's (trapezoidal) — they are different RK2 variants",
      "Applying the midpoint slope k₂ with factor h/2 instead of h",
    ],
    proTips: [
      "Modified Euler = midpoint rule. Heun's = trapezoidal rule. Both are O(h²) but use different slope strategies.",
      "For smooth problems, the midpoint method often gives slightly better results than Heun's",
      "Use a table to organize (xₙ, yₙ, k₁, x_mid, y_mid, k₂, yₙ₊₁) for multi-step calculations",
    ],
    realWorldApplications: "The midpoint method is used in game physics engines (Verlet integration is related), molecular dynamics, orbital mechanics simulations, and as a component of symplectic integrators for Hamiltonian systems.",
    additionalExamples: [
      { equation: "y' = −y, y(0) = 1, h = 0.2", answer: "y(0.2) ≈ 0.82", note: "Exact: e⁻⁰·² ≈ 0.8187. Error ≈ 0.0013." },
      { equation: "y' = t², y(0) = 0, h = 0.5", answer: "y(0.5) ≈ 0.03125", note: "Exact: t³/3 = 0.04167. Midpoint captures curvature." },
    ],
    faqItems: [
      { question: "How is modified Euler different from Heun's method?", answer: "Modified Euler evaluates the slope at the MIDPOINT (x + h/2). Heun's evaluates at the ENDPOINT (x + h) and averages. Both are O(h²) but use different slope strategies." },
      { question: "Why is the midpoint method used in physics?", answer: "It preserves certain geometric properties (symplecticity) better than Euler or Heun, making it ideal for energy-conservative systems like orbits." },
      { question: "Can I extend this to higher order?", answer: "Yes — RK4 is the natural extension. It evaluates at 4 points instead of 2, achieving O(h⁴) accuracy." },
    ],
    relatedLinks: [
      { label: "Heun's Method Calculator", href: "/differential-equation-calculator/calculators/heuns-method-calculator" },
      { label: "Euler Method Calculator", href: "/differential-equation-calculator/calculators/euler-method-calculator" },
      { label: "Runge-Kutta Calculator", href: "/differential-equation-calculator/calculators/runge-kutta-calculator" },
      mainCalcLink,
    ],
  },

  // ═══════ HALF-LIFE CALCULATOR ═══════
  {
    slug: "half-life-calculator",
    type: "calculator",
    keywords: ["half life calculator", "half-life formula", "radioactive decay calculator", "exponential decay calculator", "decay constant"],
    seoTitle: "Half-Life Calculator — Decay Constant, Time, Remaining Quantity",
    seoDescription: "Calculate half-life, decay constant, time elapsed, or remaining quantity from exponential decay. Step-by-step solution with formula derivation.",
    h1: "Half-Life Calculator",
    subtitle: "Calculate any of: half-life (t½), decay constant (λ), time elapsed, initial quantity, or remaining quantity from exponential decay N(t) = N₀·e^(−λt).",
    exampleEquation: "N₀ = 100, t½ = 8 years, t = 20 years",
    exampleDescription: "A radioactive substance has half-life of 8 years. Starting with 100g, how much remains after 20 years?",
    steps: [
      { number: 1, title: "Find decay constant λ", content: "λ = ln(2)/t½ = ln(2)/8 = 0.693/8 ≈ 0.0866 per year.", result: "λ ≈ 0.0866 yr⁻¹" },
      { number: 2, title: "Write the decay formula", content: "N(t) = N₀·e^(−λt) = 100·e^(−0.0866·t).", result: "N(t) = 100·e^(−0.0866t)" },
      { number: 3, title: "Substitute t = 20", content: "N(20) = 100·e^(−0.0866·20) = 100·e^(−1.732).", result: "N(20) = 100·e^(−1.732)" },
      { number: 4, title: "Compute", content: "e^(−1.732) ≈ 0.1768. N(20) = 100·0.1768 ≈ 17.68g.", result: "N(20) ≈ 17.68 grams" },
      { number: 5, title: "Verify with half-life count", content: "20/8 = 2.5 half-lives. After 2 half-lives: 25g. After 0.5 more: 25·(1/√2) ≈ 17.68g ✓.", result: "Verification: ✓" },
    ],
    finalAnswer: "≈ 17.68 grams remain (from 100g, after 20 years, t½ = 8 years)",
    explanationTitle: "The Half-Life Formula",
    explanationContent: "Exponential decay follows dN/dt = −λN, with solution N(t) = N₀·e^(−λt). The half-life t½ is the time for N to reach N₀/2: N₀/2 = N₀·e^(−λ·t½) → t½ = ln(2)/λ ≈ 0.693/λ. You can solve for any variable: λ = ln(2)/t½, t = −ln(N/N₀)/λ, N = N₀·e^(−λt), N₀ = N·e^(λt).",
    detailedTheory: "The differential equation dN/dt = −λN is the simplest first-order linear ODE. Its solution N(t) = N₀e^(−λt) describes any process where the rate of change is proportional to the current amount. The half-life concept extends to other bases: for base-2 decay, N(t) = N₀·(1/2)^(t/t½). The mean lifetime τ = 1/λ = t½/ln(2) ≈ 1.443·t½ is the average time before decay. After n half-lives, the fraction remaining is (1/2)ⁿ.",
    commonMistakes: [
      "Confusing half-life with mean lifetime (τ = 1/λ ≠ t½ = ln2/λ)",
      "Using base-10 logarithm instead of natural logarithm in the formula",
      "Forgetting that λ has units of 1/time — must match the time units used",
      "Applying the formula to non-exponential decay (e.g., linear decay doesn't have a constant half-life)",
    ],
    proTips: [
      "Quick estimate: after n half-lives, fraction remaining = (1/2)ⁿ. After 10 half-lives, ≈ 0.1% remains.",
      "For carbon dating: C-14 half-life = 5,730 years. Use the ratio N/N₀ to find age.",
      "λ = ln(2)/t½ ≈ 0.693/t½ is the most important relationship to memorize.",
    ],
    realWorldApplications: "Half-life calculations are essential in: radiocarbon dating (archaeology), nuclear medicine (dosage timing), pharmacokinetics (drug elimination), environmental science (pollutant degradation), and nuclear engineering (reactor fuel management).",
    additionalExamples: [
      { equation: "C-14 dating: N/N₀ = 0.35", answer: "t ≈ 8,680 years", note: "t = −ln(0.35)·5730/ln(2) ≈ 8,680 years old." },
      { equation: "Drug: t½ = 4 hours, dose = 200mg", answer: "After 12h: 25mg", note: "12/4 = 3 half-lives. 200·(1/2)³ = 25mg." },
      { equation: "Find t½ if 75% decays in 10 min", answer: "t½ = 5 minutes", note: "25% remaining → (1/2)² → 2 half-lives in 10 min → t½ = 5." },
    ],
    faqItems: [
      { question: "How do I find the half-life from experimental data?", answer: "Measure N at two times: λ = ln(N₁/N₂)/(t₂−t₁), then t½ = ln(2)/λ. Or plot ln(N) vs t — the slope is −λ." },
      { question: "What is the relationship between half-life and mean lifetime?", answer: "Mean lifetime τ = 1/λ = t½/ln(2) ≈ 1.443·t½. The mean lifetime is always longer than the half-life." },
      { question: "Can half-life change?", answer: "For nuclear decay, the half-life is a fundamental constant that cannot be altered. For chemical processes, the 'half-life' depends on conditions (temperature, concentration) and can vary." },
      { question: "How many half-lives until a substance is 'gone'?", answer: "After 7 half-lives, <1% remains. After 10 half-lives, <0.1% remains. In practice, 10 half-lives is often considered complete decay." },
    ],
    relatedLinks: [
      { label: "Separation of Variables", href: "/differential-equation-calculator/tutorials/separation-of-variables" },
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      { label: "Population Growth DE", href: "/differential-equation-calculator/tutorials/population-growth-differential-equation" },
      mainCalcLink,
    ],
  },

  // ═══════ INVERSE LAPLACE TRANSFORM CALCULATOR (enriched) ═══════
  {
    slug: "inverse-laplace-transform-calculator",
    type: "calculator",
    keywords: ["inverse laplace transform calculator", "inverse laplace", "L inverse", "find f(t) from F(s)", "partial fraction laplace"],
    seoTitle: "Inverse Laplace Transform Calculator — Find f(t) from F(s) Step by Step",
    seoDescription: "Compute inverse Laplace transforms using partial fractions and the standard table. Step-by-step decomposition of F(s) into elementary forms.",
    h1: "Inverse Laplace Transform Calculator",
    subtitle: "Find f(t) = L⁻¹{F(s)} by decomposing F(s) into known Laplace pairs. Supports rational functions, repeated roots, and complex poles.",
    exampleEquation: "L⁻¹{(2s + 3)/(s² + 4s + 13)}",
    exampleDescription: "Find the inverse Laplace transform of (2s + 3)/(s² + 4s + 13).",
    steps: [
      { number: 1, title: "Complete the square in the denominator", content: "s² + 4s + 13 = (s + 2)² + 9 = (s + 2)² + 3².", result: "(s + 2)² + 9" },
      { number: 2, title: "Rewrite numerator in terms of (s + 2)", content: "2s + 3 = 2(s + 2) − 1. So F(s) = 2(s+2)/[(s+2)²+9] − 1/[(s+2)²+9].", result: "2(s+2)/[(s+2)²+9] − 1/[(s+2)²+9]" },
      { number: 3, title: "Apply inverse transform formulas", content: "L⁻¹{(s−a)/[(s−a)²+b²]} = e^(at)cos(bt). L⁻¹{b/[(s−a)²+b²]} = e^(at)sin(bt). Here a = −2, b = 3.", result: "First term: 2e⁻²ᵗcos(3t)" },
      { number: 4, title: "Handle the second term", content: "−1/[(s+2)²+9] = −(1/3)·3/[(s+2)²+9]. L⁻¹ = −(1/3)e⁻²ᵗsin(3t).", result: "Second term: −(1/3)e⁻²ᵗsin(3t)" },
      { number: 5, title: "Combine", content: "f(t) = 2e⁻²ᵗcos(3t) − (1/3)e⁻²ᵗsin(3t) = e⁻²ᵗ[2cos(3t) − (1/3)sin(3t)].", result: "f(t) = e⁻²ᵗ[2cos(3t) − sin(3t)/3]" },
    ],
    finalAnswer: "f(t) = e⁻²ᵗ[2cos(3t) − (1/3)sin(3t)]",
    explanationTitle: "How to Compute Inverse Laplace Transforms",
    explanationContent: "To find L⁻¹{F(s)}: (1) Factor the denominator. (2) Use partial fraction decomposition for rational functions. (3) Complete the square for irreducible quadratics. (4) Match each term to a known Laplace pair from the standard table. Key pairs: L⁻¹{1/s} = 1, L⁻¹{1/(s−a)} = eᵃᵗ, L⁻¹{n!/sⁿ⁺¹} = tⁿ, L⁻¹{b/(s²+b²)} = sin(bt), L⁻¹{s/(s²+b²)} = cos(bt).",
    detailedTheory: "The inverse Laplace transform is defined by the Bromwich integral: f(t) = (1/2πi)∫_{γ−i∞}^{γ+i∞} e^(st)F(s)ds, integrated along a vertical line in the complex plane to the right of all singularities. In practice, we never evaluate this integral directly. Instead, we decompose F(s) into standard forms using partial fractions and table lookup. For functions with branch cuts (like √s), the Bromwich integral must be evaluated using contour integration and the residue theorem.",
    commonMistakes: [
      "Forgetting the s-shift property: L⁻¹{F(s−a)} = eᵃᵗf(t), not f(t−a)",
      "Confusing the s-shift with the t-shift: L⁻¹{e⁻ᵃˢF(s)} = u(t−a)f(t−a)",
      "Incorrect partial fraction setup — each irreducible quadratic needs (As+B)/(s²+...)",
      "Not completing the square before matching to table entries",
    ],
    proTips: [
      "Always complete the square for quadratic denominators before looking up the table",
      "For repeated roots like 1/(s−a)³, use the formula: L⁻¹ = t²e^(at)/2!",
      "The convolution theorem L⁻¹{F·G} = f∗g is useful when partial fractions are messy",
    ],
    realWorldApplications: "Inverse Laplace transforms are used to solve circuit transients (RLC circuits), control system step responses, mechanical vibration problems, heat conduction equations, and signal processing (transfer function analysis).",
    additionalExamples: [
      { equation: "L⁻¹{1/(s²+4)}", answer: "(1/2)sin(2t)", note: "Direct table lookup: b/(s²+b²) → sin(bt), with b = 2." },
      { equation: "L⁻¹{(3s+5)/(s²+2s+5)}", answer: "e⁻ᵗ[3cos(2t) + sin(2t)]", note: "Complete square: (s+1)² + 4. Shift and decompose." },
      { equation: "L⁻¹{1/s²(s+1)}", answer: "t − 1 + e⁻ᵗ", note: "Partial fractions: −1/s + 1/s² + 1/(s+1)." },
    ],
    faqItems: [
      { question: "What if F(s) has repeated roots?", answer: "Use repeated partial fractions: A/(s−a) + B/(s−a)² + C/(s−a)³. Each term inverts as tⁿeᵃᵗ/n!." },
      { question: "How do I handle improper fractions?", answer: "If degree(numerator) ≥ degree(denominator), do polynomial long division first, then decompose the remainder." },
      { question: "What is the convolution theorem?", answer: "L⁻¹{F(s)·G(s)} = ∫₀ᵗ f(τ)g(t−τ)dτ. Useful when F·G doesn't decompose easily into partial fractions." },
      { question: "Can I invert transforms with e⁻ᵃˢ factors?", answer: "Yes! L⁻¹{e⁻ᵃˢF(s)} = u(t−a)·f(t−a), where u is the unit step function. This represents a time delay of a units." },
    ],
    relatedLinks: [
      { label: "Laplace Transform Tutorial", href: "/differential-equation-calculator/tutorials/laplace-transform" },
      { label: "Second Order ODE Solver", href: "/differential-equation-calculator/solvers/second-order-ode-solver" },
      { label: "Partial Fractions", href: "/differential-equation-calculator/calculators/partial-fraction-calculator" },
      mainCalcLink,
    ],
  },
];
