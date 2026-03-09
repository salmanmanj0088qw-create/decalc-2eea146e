/**
 * richContentExpansion.ts
 * 
 * This module provides rich content (detailedTheory, commonMistakes, proTips,
 * realWorldApplications, additionalExamples, extended faqItems) for every
 * page category. It is imported by the config files to merge rich content
 * into the base PageConfig entries via the mergeRichContent helper.
 */

export interface RichContent {
  detailedTheory?: string;
  commonMistakes?: string[];
  proTips?: string[];
  realWorldApplications?: string;
  additionalExamples?: { equation: string; answer: string; note: string }[];
  extraFaqs?: { question: string; answer: string }[];
}

/** Map from slug -> rich content to merge */
export const richContentMap: Record<string, RichContent> = {

  // =====================================================================
  // SOLVER PAGES
  // =====================================================================

  "bernoulli-equation-solver": {
    detailedTheory: "The Bernoulli equation y' + P(x)y = Q(x)yⁿ appears to be nonlinear (due to the yⁿ term), but it can be linearized by the substitution v = y^(1-n). Dividing the equation by yⁿ and substituting turns it into a standard first-order linear ODE v' + (1-n)P(x)v = (1-n)Q(x), which is solved by integrating factors. This technique was discovered by Leibniz in 1696 after Bernoulli posed the problem. For n=0 it's already linear; for n=1 it's separable. The beauty is that one algebraic substitution reduces the entire class of Bernoulli equations to linear ODEs.",
    commonMistakes: [
      "Forgetting to multiply the entire equation by y^(-n) before substituting v = y^(1-n).",
      "Getting the substituted linear equation's coefficient wrong: it should be (1-n)P(x), not P(x).",
      "Not back-substituting v = y^(1-n) at the end.",
      "Missing the trivial solution y = 0 (which is lost when dividing by yⁿ).",
    ],
    proTips: [
      "Always write n explicitly first. Then v = y^(1-n) is unambiguous.",
      "For n=2 (most common): v = 1/y. For n=3: v = 1/y².",
      "After substitution, double-check the sign: the new linear equation has -(1-n)P(x)·v on the left.",
      "The trivial solution y=0 is always a solution of Bernoulli equations — verify it separately.",
    ],
    realWorldApplications: "Bernoulli equations model logistic population growth where dP/dt = rP - aP² is Bernoulli with n=2. The Bernoulli equation also describes fluid flow in pipes, heat transfer with radiation (where the Stefan-Boltzmann law introduces T⁴), and chemical reactions with autocatalysis. In epidemiology, some simplified infection models take Bernoulli form.",
    additionalExamples: [
      { equation: "y' + (2/x)y = x²y³", answer: "y⁻² = x²(C - x²/2)", note: "n=3, v=y^(-2). After substitution: v' - (4/x)v = -2x²." },
      { equation: "y' = y - y²", answer: "y = 1/(1 + Ce^(-x))", note: "n=2, P=-1, Q=-1. This is the logistic ODE." },
    ],
    extraFaqs: [
      { question: "What is the Bernoulli equation?", answer: "A Bernoulli equation has the form y' + P(x)y = Q(x)yⁿ where n ≠ 0, 1. The nonlinear yⁿ term distinguishes it from a standard linear equation." },
      { question: "What substitution solves Bernoulli equations?", answer: "Use v = y^(1-n). Then v' = (1-n)y^(-n)y', and after dividing by yⁿ and substituting, the equation becomes the linear ODE v' + (1-n)P(x)v = (1-n)Q(x)." },
      { question: "What if n = 1?", answer: "For n=1, the equation y' + P(x)y = Q(x)y is separable (rewrite as y' = [Q(x)-P(x)]y and separate). No substitution needed." },
      { question: "Does y = 0 always satisfy a Bernoulli equation?", answer: "Yes, y = 0 satisfies y' + P(x)·0 = Q(x)·0ⁿ trivially. However, dividing by yⁿ loses this solution. Always check it separately." },
      { question: "What is the connection to logistic growth?", answer: "The logistic equation dP/dt = rP(1 - P/K) = rP - (r/K)P² is a Bernoulli equation with n=2. Solving it gives P(t) = K/(1 + (K/P₀ - 1)e^(-rt)), the classic logistic curve." },
    ],
  },

  "second-order-ode-solver": {
    detailedTheory: "Second-order linear ODEs with constant coefficients ay'' + by' + cy = g(x) are solved in two parts. The complementary solution yₕ solves ay'' + by' + cy = 0 and is found via the characteristic equation ar² + br + c = 0. Three cases arise based on the discriminant D = b² - 4ac: D>0 (two distinct real roots, yₕ = C₁e^(r₁x) + C₂e^(r₂x)), D=0 (repeated root, yₕ = (C₁+C₂x)e^(rx)), D<0 (complex roots α±βi, yₕ = e^(αx)(C₁cosβx + C₂sinβx)). The particular solution yₚ for the nonhomogeneous part uses undetermined coefficients (for simple g(x)) or variation of parameters (for general g(x)). General solution: y = yₕ + yₚ.",
    commonMistakes: [
      "Forgetting to add both yₕ and yₚ — the general solution requires both components.",
      "For repeated roots, writing C₁e^(rx) + C₂e^(rx) instead of (C₁+C₂x)e^(rx).",
      "Choosing the wrong form for yₚ in undetermined coefficients — check for resonance (overlap with yₕ).",
      "Not applying initial conditions after forming the complete general solution (i.e., applying them to just yₕ).",
    ],
    proTips: [
      "Memorize the three cases of the characteristic equation — they appear on every exam.",
      "For undetermined coefficients, the trial yₚ must be multiplied by x^s where s is the smallest positive integer that removes overlap with yₕ.",
      "If you have initial conditions, form the complete general solution first (yₕ + yₚ), then solve for C₁, C₂.",
      "Verify any particular solution by substituting yₚ back into the original equation.",
    ],
    realWorldApplications: "Second-order ODEs govern virtually every vibrating system: spring-mass-damper (my''+cy'+ky = F(t)), RLC circuits (Lq''+Rq'+q/C = E(t)), and pendulums (θ''+(g/L)sin θ ≈ (g/L)θ for small angles). In acoustics, the wave equation reduces to second-order ODEs after separation of variables. In quantum mechanics, the Schrödinger equation in 1D is a second-order ODE. Bridge and building resonance failures are explained by second-order underdamped oscillator theory.",
    additionalExamples: [
      { equation: "y'' + 4y' + 4y = 0", answer: "y = (C₁ + C₂x)e^(-2x)", note: "Repeated root r=-2 (discriminant = 0)." },
      { equation: "y'' + 9y = 0", answer: "y = C₁cos(3x) + C₂sin(3x)", note: "Complex roots ±3i (α=0, β=3)." },
      { equation: "y'' - 3y' + 2y = e^(4x)", answer: "y = C₁eˣ + C₂e²ˣ + e^(4x)/6", note: "Roots r=1,2. yₚ = Ae^(4x), A=1/6." },
    ],
    extraFaqs: [
      { question: "What is the difference between homogeneous and nonhomogeneous ODEs?", answer: "A homogeneous second-order ODE has zero on the right side (ay''+by'+cy=0). Nonhomogeneous has a nonzero right side g(x). The general solution to the nonhomogeneous case is y = yₕ + yₚ." },
      { question: "How do you solve if the right side is a product like xeˣ?", answer: "Use undetermined coefficients: if g(x) = xeˣ, try yₚ = (Ax+B)eˣ. If eˣ is a root of the characteristic equation, multiply by x: yₚ = x(Ax+B)eˣ." },
      { question: "When should you use variation of parameters vs undetermined coefficients?", answer: "Undetermined coefficients: g(x) is polynomial, exponential, sin/cos, or products thereof. Variation of parameters: any g(x), including tan(x), ln(x), sec(x), or functions with no closed-form guess." },
      { question: "What are initial vs boundary conditions for second-order ODEs?", answer: "IVP: two conditions at the same point, y(x₀)=y₀ and y'(x₀)=y₁. BVP: one condition at each end of an interval, y(a)=α and y(b)=β. IVPs always have unique solutions; BVPs may have 0, 1, or infinitely many." },
      { question: "How does damping affect the solution?", answer: "For my''+cy'+ky=0: D=c²-4mk. D>0: overdamped (exponential decay, no oscillation). D=0: critically damped (fastest decay without oscillation). D<0: underdamped (oscillations that decay). D<0 is the most common in engineering." },
    ],
  },

  "initial-value-problem-solver": {
    detailedTheory: "An initial value problem (IVP) specifies a differential equation plus values of y (and possibly its derivatives) at a single initial point t₀. For first-order IVPs, one initial condition y(t₀) = y₀ is needed. For second-order, two: y(t₀) = y₀ and y'(t₀) = y₁. The Picard-Lindelöf theorem guarantees existence and uniqueness of solutions when f(t,y) and ∂f/∂y are continuous near (t₀, y₀). The solution procedure: (1) find the general solution (with arbitrary constants), (2) apply initial conditions to determine each constant. The result is a unique particular solution.",
    commonMistakes: [
      "Applying initial conditions before finding the complete general solution (including yₚ for nonhomogeneous equations).",
      "Making sign errors when substituting initial conditions into the derivative of y.",
      "For second-order IVPs, only using y(t₀) without also using y'(t₀) to get two equations for two unknowns.",
      "Confusing IVP (conditions at one point) with BVP (conditions at two points).",
    ],
    proTips: [
      "Always write out the general solution fully before substituting initial conditions.",
      "Differentiate your general solution to get y', then substitute both y(t₀) and y'(t₀) — this gives two equations in C₁, C₂.",
      "Use Laplace transforms when the forcing function is piecewise — initial conditions are incorporated automatically.",
      "Check your final answer by verifying it satisfies both the ODE and the initial conditions.",
    ],
    realWorldApplications: "IVPs model all time-evolution problems where the initial state is known. In classical mechanics, Newton's second law F=ma becomes an IVP: given initial position and velocity, predict future motion. Rocket trajectory calculations solve an IVP with initial conditions at launch. In chemistry, reaction kinetics problems start with known concentrations and solve ODEs forward in time. Weather prediction solves massive systems of IVPs (from the primitive equations of atmosphere) numerically.",
    additionalExamples: [
      { equation: "y' = 2y, y(0) = 3", answer: "y = 3e^(2x)", note: "General: y=Ce^(2x). Apply y(0)=3: C=3." },
      { equation: "y'' + y = 0, y(0) = 1, y'(0) = 0", answer: "y = cos(x)", note: "General: C₁cos(x)+C₂sin(x). y(0)=1→C₁=1, y'(0)=0→C₂=0." },
    ],
    extraFaqs: [
      { question: "What is an initial value problem?", answer: "An IVP is a differential equation together with conditions on y and its derivatives, all specified at a single point x₀ (the initial point). The conditions pin down the unique solution from the family of general solutions." },
      { question: "How many initial conditions are needed?", answer: "Equal to the order of the ODE. A first-order ODE needs one condition y(x₀)=y₀. A second-order ODE needs two: y(x₀)=y₀ and y'(x₀)=y₁." },
      { question: "What guarantees a unique solution exists?", answer: "The Picard-Lindelöf (Cauchy-Lipschitz) theorem: if f(x,y) and ∂f/∂y are continuous in a rectangle around (x₀, y₀), then the IVP y'=f(x,y), y(x₀)=y₀ has a unique solution on some interval around x₀." },
      { question: "What is the difference between an IVP and a BVP?", answer: "IVP: all conditions given at one point x₀ (initial). BVP: conditions split between two points (boundary). IVPs always have unique solutions (by Picard); BVPs may have 0, 1, or infinitely many." },
      { question: "Can numerical methods solve IVPs?", answer: "Yes. Euler's method, Runge-Kutta (RK4), and adaptive methods like Dormand-Prince all solve IVPs numerically when no closed form exists. RK4 is the standard for moderate accuracy needs." },
    ],
  },

  "general-solution-calculator": {
    detailedTheory: "The general solution of an n-th order linear ODE contains exactly n arbitrary constants C₁, C₂, ..., Cₙ. These constants represent the n-dimensional solution space (kernel) of the linear differential operator. For homogeneous equations, the general solution is the linear combination of n linearly independent particular solutions: y = C₁y₁ + ... + Cₙyₙ. For nonhomogeneous equations, the general solution is y = yₕ + yₚ where yₕ is the general homogeneous solution (n constants) and yₚ is any single particular solution (no free constants). The existence of a unique general solution is guaranteed by the linear structure of the equation space.",
    commonMistakes: [
      "Not checking that the n solutions used in yₕ are actually linearly independent (verify via Wronskian).",
      "Including too few or too many arbitrary constants.",
      "For nonhomogeneous equations, forgetting to add yₚ to the homogeneous solution.",
      "Confusing general solution (arbitrary constants) with particular solution (specific constants determined by initial conditions).",
    ],
    proTips: [
      "For an n-th order ODE, count your arbitrary constants — you must have exactly n.",
      "Verify linear independence of your solution set with the Wronskian before writing the general solution.",
      "The particular solution yₚ can be any specific solution — pick the simplest one.",
      "General solution minus any particular solution leaves only the homogeneous part.",
    ],
    realWorldApplications: "The general solution concept underpins all of engineering analysis. Structural engineers write general solutions for beam deflection (4th order ODEs) and use boundary conditions to find specific deflection curves. Signal processors analyze all possible outputs of a linear system by studying the general solution of the system's ODE. In quantum mechanics, the general solution of the time-independent Schrödinger equation represents all possible wave functions, and boundary conditions select the physically meaningful (normalizable) particular solutions.",
    additionalExamples: [
      { equation: "y''' - y' = 0", answer: "y = C₁ + C₂eˣ + C₃e^(-x)", note: "Third-order: three roots r=0,1,-1 from r(r²-1)=0." },
      { equation: "y'' + y' = eˣ", answer: "y = C₁ + C₂e^(-x) + eˣ/2", note: "yₕ: roots 0,-1. yₚ = Aeˣ, A=1/2." },
    ],
    extraFaqs: [
      { question: "What is the general solution of a differential equation?", answer: "The general solution is the family of all solutions, expressed with arbitrary constants. For an n-th order linear ODE, it contains exactly n arbitrary constants." },
      { question: "How do you find a particular solution from a general solution?", answer: "Apply initial or boundary conditions to the general solution. Each condition gives one equation in the arbitrary constants, and solving the system determines all constants." },
      { question: "Can a nonlinear ODE have a general solution?", answer: "Some nonlinear ODEs have general solutions (e.g., separable equations), but many do not — their solutions may not form a simple one-parameter family. Singular solutions may also exist outside the general solution family." },
      { question: "What is a singular solution?", answer: "A singular solution is a solution that cannot be obtained from the general solution by any choice of the arbitrary constant(s). For example, y=0 in the Bernoulli equation y'=y² is a singular solution not recoverable from the general family y = 1/(C-x)." },
    ],
  },

  // =====================================================================
  // TUTORIAL PAGES (extra FAQs and theory)
  // =====================================================================

  "separation-of-variables": {
    detailedTheory: "Separation of variables is the oldest and most widely applicable technique for partial differential equations (PDEs). For PDEs like the heat equation uₜ = kuₓₓ, we assume u(x,t) = X(x)·T(t) and substitute. Dividing by XT gives T'/(kT) = X''/X = -λ (a separation constant, necessarily constant because one side depends only on t and the other only on x). This yields two ODEs: X'' + λX = 0 and T' + λkT = 0, each solved separately. The full solution is built by superposition (Fourier series) of infinitely many separated solutions. The method works when the domain is rectangular and boundary conditions separate into conditions on X and T alone.",
    commonMistakes: [
      "Assuming u(x,t) = X(x)T(t) for equations where separation doesn't work (e.g., if there's a cross-derivative term uₓₜ).",
      "Choosing the wrong sign for the separation constant λ (positive vs negative λ gives very different solutions).",
      "Not applying all boundary conditions before building the Fourier series solution.",
      "Forgetting the superposition step — one separated solution doesn't satisfy the initial condition alone.",
    ],
    proTips: [
      "The sign of the separation constant must be chosen to match the boundary conditions: λ > 0 gives oscillatory X(x), suitable for zero-boundary-value problems.",
      "After finding X and T, build u = Σ cₙXₙ(x)Tₙ(t) and use the initial condition to find cₙ via Fourier series.",
      "If boundary conditions are non-zero, shift the solution: let w = u - uss where uss is the steady-state solution.",
      "Verify each separated solution satisfies the PDE and boundary conditions before summing.",
    ],
    realWorldApplications: "Separation of variables is used to solve the heat equation (temperature distribution in rods and plates), the wave equation (vibrating strings, sound waves in pipes, electromagnetic cavity modes), and the Laplace equation (electrostatic potential, gravitational potential, steady-state temperature). In quantum mechanics, solving the Schrödinger equation in spherical coordinates by separating into radial and angular parts gives the hydrogen atom energy levels and wave functions.",
    additionalExamples: [
      { equation: "uₜ = uₓₓ, u(0,t)=0, u(π,t)=0, u(x,0)=x", answer: "u = Σ (2(-1)^(n+1)/n)sin(nx)e^(-n²t)", note: "Fourier sine series with bₙ from u(x,0)=x." },
    ],
    extraFaqs: [
      { question: "When does separation of variables work?", answer: "It works when the PDE has a rectangular domain, the coefficients are separable (depend on only one variable), and the boundary conditions separate. It gives complete solutions for the standard equations (heat, wave, Laplace) with classical boundary conditions." },
      { question: "What is the separation constant?", answer: "The constant λ that appears when you equate two expressions, each depending on a different variable. It's determined by the boundary conditions of the spatial ODE (eigenvalue problem)." },
      { question: "What if the boundary conditions are non-zero?", answer: "Find the steady-state solution uss that satisfies the nonhomogeneous BCs, then let w = u - uss. The function w satisfies zero BCs and can be solved by standard separation of variables." },
      { question: "What is the Fourier series connection?", answer: "The separated spatial functions Xₙ(x) (eigenfunctions) form an orthogonal basis. The initial condition is expanded in this basis via Fourier-type coefficients, giving the cₙ that weight each mode in the full solution." },
    ],
  },

  "integration-by-parts-calculator": {
    detailedTheory: "Integration by parts is derived from the product rule: d/dx[uv] = u'v + uv'. Integrating both sides gives ∫uv' dx = uv - ∫u'v dx, or equivalently ∫u dv = uv - ∫v du. The key is choosing u and dv optimally. The LIATE hierarchy (Logarithm, Inverse trig, Algebraic, Trigonometric, Exponential) provides a ranking for choosing u — pick u from the earlier category. For integrals like ∫eˣsin(x)dx, two applications of IBP bring the original integral back, allowing you to solve algebraically. For ∫xⁿeˣ dx, you need n applications. The tabular method (tic-tac-toe method) organizes repeated applications efficiently.",
    commonMistakes: [
      "Choosing u and dv backwards (u should be the easier-to-differentiate function; dv should be the easier-to-integrate function).",
      "Forgetting the minus sign: ∫u dv = uv - ∫v du (not plus).",
      "Applying IBP to ∫eˣsin(x)dx and then changing the choice of u — you must be consistent across both applications.",
      "Not recognizing when IBP produces a loop (e.g., ∫eˣsin(x)dx) and solving for the integral algebraically.",
    ],
    proTips: [
      "Use the tabular method for ∫xⁿ·f(x)dx: differentiate the polynomial column until zero, integrate f(x) column the same number of times, alternating signs +,-,+,-,...",
      "For ∫eˣsin(x)dx: apply IBP twice consistently, then collect the original integral on the left side and divide.",
      "When one factor doesn't obviously fit (like ∫ln(x)dx), set u=ln(x), dv=dx. The integral trivially becomes ∫dx.",
      "In differential equations: IBP appears in Laplace transforms, variation of parameters integrals, and Fourier coefficient computations.",
    ],
    realWorldApplications: "Integration by parts appears whenever you compute areas, volumes, or cumulative effects of processes. In probability: computing expectations E[X] = ∫x·f(x)dx for continuous distributions often requires IBP. In signal processing: Fourier coefficients cₙ = (1/T)∫f(t)e^(-inωt)dt frequently require IBP when f contains polynomials. In physics: computing work done by variable forces and moments of inertia of solid objects uses IBP. In quantum mechanics: expectation values of momentum require IBP to shift the derivative from the wave function to the conjugate.",
    additionalExamples: [
      { equation: "∫x²eˣ dx", answer: "eˣ(x² - 2x + 2) + C", note: "Apply IBP twice: tabular method gives signs +,-,+ for x²,2x,2." },
      { equation: "∫ln(x) dx", answer: "x·ln(x) - x + C", note: "u=ln(x), dv=dx. du=dx/x, v=x." },
      { equation: "∫eˣcos(x) dx", answer: "(eˣcos(x) + eˣsin(x))/2 + C", note: "Apply twice, solve algebraically for the integral." },
    ],
    extraFaqs: [
      { question: "What is the LIATE rule?", answer: "LIATE is a mnemonic for choosing u in integration by parts: Logarithm, Inverse trig, Algebraic (polynomial), Trigonometric, Exponential. Choose u from the earliest category in the list. Dv is whatever remains." },
      { question: "When do you need to apply IBP more than once?", answer: "When ∫v du is not directly integrable. For ∫xⁿeˣ dx, you need n applications. For ∫eˣsin(x)dx, two applications create a loop that you solve algebraically." },
      { question: "What is the tabular (tic-tac-toe) method?", answer: "Create two columns: repeatedly differentiate u on the left, repeatedly integrate dv on the right, until the u column reaches zero or a recognizable pattern. Multiply diagonally with alternating +/- signs." },
      { question: "How is IBP related to the product rule?", answer: "IBP is the integral analog of the product rule for differentiation: d/dx[uv] = u'v + uv' rearranges to ∫uv' dx = uv - ∫u'v dx." },
      { question: "Can IBP be used for definite integrals?", answer: "Yes: ∫ₐᵇ u dv = [uv]ₐᵇ - ∫ₐᵇ v du. Evaluate the boundary term uv at both limits, then compute the remaining integral." },
    ],
  },

  "partial-fraction-calculator": {
    detailedTheory: "Partial fraction decomposition writes a rational function P(x)/Q(x) (where deg P < deg Q) as a sum of simpler fractions. For distinct linear factors (x-aᵢ), each contributes Aᵢ/(x-aᵢ). For a repeated linear factor (x-a)ⁿ, include n terms: A₁/(x-a) + A₂/(x-a)² + ... + Aₙ/(x-a)ⁿ. For irreducible quadratic factors (x²+bx+c), include (Ax+B)/(x²+bx+c). For repeated quadratics, include additional terms as for repeated linear factors. Coefficients are found by: (1) clearing denominators and equating coefficients, or (2) the cover-up method for simple poles, or (3) substituting specific values of x.",
    commonMistakes: [
      "Forgetting to perform polynomial long division when deg P >= deg Q before decomposing.",
      "Using the wrong form for repeated or quadratic factors.",
      "Arithmetic errors when solving the system of equations for coefficients — double-check by multiplying back.",
      "Forgetting that every power (x-a)¹, (x-a)², ..., (x-a)ⁿ needs a separate term for repeated factors.",
    ],
    proTips: [
      "Use the cover-up method for simple poles: to find A in A/(x-a), multiply both sides by (x-a) and set x=a.",
      "For quadratic factors, substitute two convenient values of x to get two equations for A and B.",
      "Always verify by combining your partial fractions and checking you get back the original expression.",
      "In Laplace inversion, recognize standard forms: 1/(s-a) → e^(at), s/(s²+b²) → cos(bt), b/(s²+b²) → sin(bt).",
    ],
    realWorldApplications: "Partial fractions are essential in Laplace transform inversion (control theory, circuit analysis), integration of rational functions (used in physics and engineering calculations), and discrete-time signal processing (z-transform inversion). In probability theory, generating functions of geometric sums are inverted using partial fractions. In number theory, partial fractions appear in the analysis of Dirichlet series and L-functions.",
    additionalExamples: [
      { equation: "1/(x(x+1)(x+2))", answer: "1/(2x) - 1/(x+1) + 1/(2(x+2))", note: "Three distinct linear factors. Cover-up: A=1/2, B=-1, C=1/2." },
      { equation: "1/(s(s²+1))", answer: "1/s - s/(s²+1)", note: "For Laplace: inverse is 1 - cos(t). Linear + quadratic." },
    ],
    extraFaqs: [
      { question: "What is partial fraction decomposition used for?", answer: "It breaks rational functions into sums of simpler terms that can each be integrated or inverse-Laplace-transformed using standard formulas. Essential for calculus integration and control systems." },
      { question: "When must you do polynomial long division first?", answer: "When the degree of the numerator is greater than or equal to the degree of the denominator (improper fraction). Divide first to get a polynomial plus a proper rational remainder, then decompose the remainder." },
      { question: "What is the cover-up method?", answer: "For A/(x-a): multiply both sides by (x-a) and set x=a. The other terms vanish, directly giving A. Only works for simple (non-repeated) linear factors." },
      { question: "How do repeated factors change the decomposition?", answer: "A factor (x-a)ⁿ requires n terms: A₁/(x-a) + A₂/(x-a)² + ... + Aₙ/(x-a)ⁿ. Each power needs its own numerator constant." },
      { question: "How does this connect to the inverse Laplace transform?", answer: "After solving an IVP in the s-domain, Y(s) is often a rational function. Decompose Y(s) into partial fractions, then invert each simple term using a Laplace table to get y(t)." },
    ],
  },

  "wronskian-calculator": {
    extraFaqs: [
      { question: "What if I need the Wronskian of three functions?", answer: "Set up the 3x3 matrix: row 1 is [y₁,y₂,y₃], row 2 is [y₁',y₂',y₃'], row 3 is [y₁'',y₂'',y₃'']. Compute the 3x3 determinant by cofactor expansion." },
    ],
  },

  // =====================================================================
  // SOLVE PAGES (quick solve — derivatives, integrals)
  // =====================================================================

  "derivative-of-ln-x": {
    extraFaqs: [
      { question: "What is d/dx[ln(x²)]?", answer: "By chain rule: d/dx[ln(x²)] = (1/x²)·2x = 2/x. Alternatively: ln(x²) = 2ln(x), so derivative = 2·(1/x) = 2/x." },
      { question: "What is ∫ln(x) dx?", answer: "x·ln(x) - x + C. Use integration by parts with u=ln(x), dv=dx." },
    ],
  },

  "integral-of-5-x": {
    detailedTheory: "The integral ∫(5/x)dx is a direct application of the logarithm integration rule ∫(1/x)dx = ln|x| + C. Since 5 is a constant, it factors out by linearity: ∫(5/x)dx = 5∫(1/x)dx = 5ln|x| + C. This rule is derived from the fact that d/dx[ln|x|] = 1/x for all x ≠ 0. The absolute value is essential: it extends the domain to x < 0, where ln(x) would be undefined but ln|x| is defined and differentiable.",
    commonMistakes: [
      "Trying to apply the power rule with n=-1: ∫x⁻¹ dx ≠ x⁰/0 — the power rule fails at n=-1.",
      "Writing 5·ln(x) without the absolute value — the correct antiderivative is 5·ln|x|.",
      "Forgetting the constant of integration +C.",
    ],
    proTips: [
      "Whenever you see a/(bx+c) in an integral, the result is (a/b)·ln|bx+c| + C.",
      "The integral of k/x is always k·ln|x| + C — factor the constant out first.",
    ],
    realWorldApplications: "Integrals of the form k/x appear when solving separable differential equations like dy/dx = y/x (solution: y = Cx). They arise in physics for work done by force F = k/x (inverse law), in entropy calculations in thermodynamics, and in information theory where -Σp·ln(p) is Shannon entropy.",
    additionalExamples: [
      { equation: "∫(3/x)dx", answer: "3ln|x| + C", note: "Factor constant 3 out. Apply log rule." },
      { equation: "∫(5/(2x+1))dx", answer: "(5/2)ln|2x+1| + C", note: "Recognize 1/(2x+1) form. Factor of 2 in denominator." },
    ],
    extraFaqs: [
      { question: "What is the antiderivative of 5/x?", answer: "5·ln|x| + C. Factor out the constant 5, then apply the fundamental rule ∫(1/x)dx = ln|x| + C." },
      { question: "Why is the absolute value needed?", answer: "Because ln(x) is only defined for x > 0, but 1/x is defined for all x ≠ 0. Using ln|x| extends the antiderivative to negative x values as well." },
      { question: "What is the connection to differential equations?", answer: "When solving separable DEs like dy/y = k dx, integrating the left side gives ln|y|. Similarly, dy/y = (5/x)dx integrates to ln|y| = 5ln|x| + C, giving y = Ax⁵." },
      { question: "Does ∫5/x dx differ from ∫1/(5x) dx?", answer: "Yes. ∫5/x dx = 5ln|x| + C. But ∫1/(5x) dx = (1/5)∫(1/x)dx = (1/5)ln|x| + C. They are different integrals." },
    ],
  },

  "derivative-of-arctan-x": {
    extraFaqs: [
      { question: "What is d/dx[arctan(2x+1)]?", answer: "By chain rule: 2/(1+(2x+1)²). Let u=2x+1, d/dx[arctan(u)] = u'/(1+u²)." },
      { question: "What is ∫1/(4+x²) dx?", answer: "(1/2)arctan(x/2) + C. Factor: 1/(4+x²) = (1/4)·1/(1+(x/2)²), then substitute u=x/2." },
      { question: "How does arctan relate to complex logarithms?", answer: "arctan(x) = Im(ln(1+ix))/1 = (1/(2i))·ln((1+ix)/(1-ix)). This shows the deep connection between inverse trig functions and complex analysis." },
    ],
  },

  "derivative-of-e-to-the-3x": {
    extraFaqs: [
      { question: "What is ∫e^(3x) dx?", answer: "(1/3)e^(3x) + C. When integrating e^(ax), divide by a (chain rule in reverse)." },
      { question: "What is d/dx[e^(f(x))]?", answer: "f'(x)·e^(f(x)) by the chain rule. The outer function is e^u, inner is f(x)." },
      { question: "Why do solutions of constant-coefficient ODEs involve e^(rx)?", answer: "Because substituting y=e^(rx) into any constant-coefficient ODE gives y^(k) = r^k·e^(rx), so e^(rx) factors out leaving a polynomial in r. This converts the ODE into an algebraic equation." },
    ],
  },

  // =====================================================================
  // CALCULATOR PAGES — additional configs
  // =====================================================================

  "characteristic-equation-calculator": {
    extraFaqs: [
      { question: "What is the general solution for complex roots r = α ± βi?", answer: "y = e^(αx)(C₁cos(βx) + C₂sin(βx)). The Euler formula e^(iβx) = cos(βx) + i·sin(βx) is used to convert complex exponentials to real sines and cosines." },
    ],
  },

  "laplace-transform-calculator": {
    extraFaqs: [
      { question: "What is the Laplace transform of the Dirac delta function?", answer: "L{δ(t-a)} = e^(-as). The delta function represents an instantaneous impulse at t=a. Its Laplace transform is the exponential e^(-as), which is the basis of the second shifting theorem." },
    ],
  },

  "separable-equation-calculator": {
    extraFaqs: [
      { question: "What are some famous separable equations?", answer: "Exponential growth dP/dt=rP, Newton's cooling dT/dt=-k(T-Tₐ), radioactive decay dN/dt=-λN, and the logistic equation dP/dt=rP(1-P/K) (after variable separation). All are separable." },
    ],
  },

};

/**
 * Merges rich content from the map into a page config by slug.
 * Safe to call on pages not in the map — returns the config unchanged.
 */
export function mergeRichContent<T extends { slug: string; faqItems: { question: string; answer: string }[] }>(config: T): T {
  const rich = richContentMap[config.slug];
  if (!rich) return config;
  return {
    ...config,
    ...(rich.detailedTheory !== undefined ? { detailedTheory: rich.detailedTheory } : {}),
    ...(rich.commonMistakes !== undefined ? { commonMistakes: rich.commonMistakes } : {}),
    ...(rich.proTips !== undefined ? { proTips: rich.proTips } : {}),
    ...(rich.realWorldApplications !== undefined ? { realWorldApplications: rich.realWorldApplications } : {}),
    ...(rich.additionalExamples !== undefined ? { additionalExamples: rich.additionalExamples } : {}),
    faqItems: [
      ...config.faqItems,
      ...(rich.extraFaqs || []),
    ],
  };
}
