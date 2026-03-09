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
        <p>The <strong className="text-foreground">Laplace transform</strong> L&#123;f(t)&#125; = F(s) = ∫₀^∞ e^(−st)f(t)dt converts functions from the time domain to the frequency domain. This transforms differential equations into algebraic equations, which are much easier to solve.</p>
        <p>The power of the Laplace transform is that it automatically handles initial conditions and works naturally with discontinuous forcing functions (step functions, impulses) that arise in engineering problems.</p>
      </div>
    }
    detailedTheory="The Laplace transform is an integral transform defined by L{f(t)} = F(s) = ∫₀^∞ e^(−st)f(t)dt, where s is a complex variable. It converts differentiation into multiplication by s: L{f'(t)} = sF(s) − f(0), L{f''(t)} = s²F(s) − sf(0) − f'(0), and in general L{f⁽ⁿ⁾(t)} = sⁿF(s) − sⁿ⁻¹f(0) − ... − f⁽ⁿ⁻¹⁾(0). This property transforms linear constant-coefficient ODEs into algebraic equations in s, which are solved using partial fractions and then inverted using a table of transforms. Key properties include linearity (L{af + bg} = aF + bG), the first shifting theorem (L{eᵃᵗf(t)} = F(s−a)), the second shifting theorem (L{u(t−a)f(t−a)} = e^(−as)F(s)), and the convolution theorem (L{f*g} = F·G where f*g = ∫₀ᵗ f(τ)g(t−τ)dτ). The Heaviside step function u(t−a) enables modeling of switching phenomena: a force that turns on at time a has Laplace transform e^(−as)/s. The Dirac delta function δ(t−a) models impulse forces (hammer blows, voltage spikes) with L{δ(t−a)} = e^(−as). These are essential in control theory and signal processing. The inverse Laplace transform recovers f(t) from F(s). In practice, this is done by partial fraction decomposition followed by table lookup. The formal inverse is the Bromwich integral f(t) = (1/2πi)∫ᵧ₋ᵢ∞^ᵧ⁺ᵢ∞ eˢᵗF(s)ds, but this contour integral is rarely computed directly. Transfer functions H(s) = Y(s)/X(s) relate output to input in the s-domain and are the foundation of control system analysis. Poles of H(s) determine system stability: all poles in the left half-plane mean stability; any pole in the right half-plane means instability."
    commonMistakes={[
      "Forgetting to include initial conditions when transforming derivatives — L{y'} = sY − y(0), not just sY",
      "Incorrect partial fraction setup — ensure the degree of the numerator is less than the denominator before decomposing",
      "Confusing the first and second shifting theorems — the first shifts in s (multiplying by eᵃᵗ), the second shifts in t (delay)",
      "Not checking that the integral converges — L{f(t)} exists only for s > some value σ₀ (the abscissa of convergence)",
      "Applying Laplace transforms to variable-coefficient ODEs — the standard method works for constant coefficients only",
      "Forgetting the (−1)ⁿ factor in the derivative-in-s property: L{tⁿf(t)} = (−1)ⁿF⁽ⁿ⁾(s)"
    ]}
    proTips={[
      "Memorize the essential transform pairs: L{1} = 1/s, L{tⁿ} = n!/sⁿ⁺¹, L{eᵃᵗ} = 1/(s−a), L{sin(bt)} = b/(s²+b²), L{cos(bt)} = s/(s²+b²)",
      "For repeated roots in partial fractions, use the form A/(s−a) + B/(s−a)² + C/(s−a)³",
      "The convolution theorem L⁻¹{F·G} = f*g is powerful for integral equations and Green's functions",
      "Use the s-shifting theorem to handle terms like e^(−2t)sin(3t): shift F(s) to F(s+2)",
      "Check your inverse transform by verifying initial conditions: y(0) should match the given value",
      "Transfer functions are the ratio Y(s)/U(s) when all initial conditions are zero — essential for control design"
    ]}
    realWorldApplications="The Laplace transform is the standard tool in engineering for analyzing linear systems. In electrical engineering, circuit analysis in the s-domain replaces differential equations with algebraic impedance relationships: resistors have impedance R, capacitors 1/(sC), and inductors sL. This makes complex RLC circuit analysis routine. In control theory, the Laplace transform converts the plant model (differential equation) into a transfer function, enabling stability analysis via pole placement, root locus, Bode plots, and Nyquist criteria. In mechanical engineering, vibration analysis of spring-mass-damper systems uses Laplace transforms to determine natural frequencies, damping ratios, and forced response. In signal processing, the bilateral Laplace transform generalizes to the Z-transform for discrete-time systems, forming the mathematical foundation of digital filter design. In aerospace, autopilot systems and flight control laws are designed using Laplace-domain techniques. Even in biomedical engineering, pharmacokinetic models and medical imaging reconstruction algorithms use Laplace-domain methods."
    additionalExamples={[
      { equation: "y' + 2y = e^(−t), y(0) = 3", answer: "y(t) = e^(−t) + 2e^(−2t) + e^(−t) = 2e^(−t)(... partial fractions)", note: "L{e^(−t)} = 1/(s+1), solve (s+2)Y = 3 + 1/(s+1)" },
      { equation: "y'' + 4y = δ(t−π), y(0)=0, y'(0)=0", answer: "y = (1/2)u(t−π)sin(2(t−π))", note: "Impulse response using Dirac delta — L{δ(t−π)} = e^(−πs)" },
      { equation: "y'' − y = u(t−1), y(0)=0, y'(0)=0", answer: "y = u(t−1)[cosh(t−1) − 1]", note: "Step function input — second shifting theorem gives e^(−s)/(s(s²−1))" },
    ]}
    faqItems={[
      { question: "What is the Laplace transform?", answer: "An integral transform that converts f(t) to F(s) = ∫₀^∞ e^(−st)f(t)dt. It turns derivatives into algebraic operations: L{y'} = sY − y(0), L{y''} = s²Y − sy(0) − y'(0)." },
      { question: "Why use the Laplace transform?", answer: "It converts ODEs with initial conditions into algebraic equations. It handles discontinuous forcing (step functions, delta functions) naturally. It's the standard tool in control theory and circuit analysis." },
      { question: "What is the inverse Laplace transform?", answer: "The process of converting F(s) back to f(t). Common methods: partial fractions + table lookup, convolution theorem, or the Bromwich integral." },
      { question: "What is a transfer function?", answer: "H(s) = Y(s)/U(s) is the ratio of output to input in the s-domain with zero initial conditions. It completely characterizes a linear time-invariant system." },
      { question: "How do you handle step functions with Laplace transforms?", answer: "The Heaviside step function u(t−a) has transform e^(−as)/s. The second shifting theorem handles delayed signals: L{f(t−a)u(t−a)} = e^(−as)F(s)." },
      { question: "Can Laplace transforms solve PDEs?", answer: "Yes, for certain PDEs — especially those with one unbounded variable. Transform the PDE with respect to t (or x), solve the resulting ODE, then invert." },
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
