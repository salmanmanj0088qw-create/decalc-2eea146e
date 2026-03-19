import { lazy, Suspense } from "react";
import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const Surface3DPlot = lazy(() => import("@/components/visualization/Surface3DPlot"));

const PartialDerivativeCalculatorPage = () => {
  return (
    <CalculatorPageTemplate
      seoTitle="Partial Derivative Calculator — Step-by-Step Solutions"
      seoDescription="Free partial derivative calculator. Enter a multivariable function and get step-by-step partial derivatives with respect to x, y, or any variable."
      canonicalPath="/differential-equation-calculator/calculators/partial-derivative-calculator/"
      h1="Partial Derivative Calculator"
      subtitle="Compute partial derivatives of any multivariable function instantly with step-by-step solutions."
      exampleEquation="f(x,y) = x³y² + 2xy − sin(xy)"
      exampleDescription="Find ∂f/∂x and ∂f/∂y for the function f(x,y) = x³y² + 2xy − sin(xy)."
      steps={[
        { number: 1, title: "Find ∂f/∂x", content: "Differentiate with respect to x, treating y as a constant: d/dx[x³y²] = 3x²y², d/dx[2xy] = 2y, d/dx[sin(xy)] = y·cos(xy).", result: "∂f/∂x = 3x²y² + 2y − y·cos(xy)" },
        { number: 2, title: "Find ∂f/∂y", content: "Differentiate with respect to y, treating x as a constant: d/dy[x³y²] = 2x³y, d/dy[2xy] = 2x, d/dy[sin(xy)] = x·cos(xy).", result: "∂f/∂y = 2x³y + 2x − x·cos(xy)" },
        { number: 3, title: "Verify mixed partials (Clairaut's theorem)", content: "Confirm ∂²f/∂x∂y = ∂²f/∂y∂x for consistency.", result: "∂²f/∂x∂y = 6x²y + 2 − cos(xy) + xy·sin(xy)  ✓" },
      ]}
      finalAnswer="∂f/∂x = 3x²y² + 2y − y·cos(xy),  ∂f/∂y = 2x³y + 2x − x·cos(xy)"
      explanationTitle="What Are Partial Derivatives?"
      explanationContent={
        <div className="space-y-3">
          <p>A <strong className="text-foreground">partial derivative</strong> measures how a function of multiple variables changes when only one variable changes, with all others held constant. The notation ∂f/∂x means "the rate of change of f with respect to x, holding all other variables fixed."</p>
          <p>Partial derivatives are fundamental to <strong className="text-foreground">partial differential equations (PDEs)</strong> such as the heat equation uₜ = k·uₓₓ, wave equation uₜₜ = c²·uₓₓ, and Laplace's equation uₓₓ + uyy = 0. They also form the gradient vector ∇f = (∂f/∂x, ∂f/∂y), which points in the direction of steepest ascent.</p>
          <p>The concept was formalized by Adrien-Marie Legendre and later by Carl Gustav Jacob Jacobi in the 19th century. Jacobi's determinant — the Jacobian — uses partial derivatives to transform between coordinate systems and appears throughout physics, engineering, and data science.</p>
        </div>
      }
      detailedTheory="Partial derivatives extend single-variable differentiation to functions of multiple variables. For f(x,y), the partial derivative ∂f/∂x = lim(h→0)[f(x+h,y) − f(x,y)]/h is computed by treating y as a constant and differentiating with respect to x using all standard rules (power, product, quotient, chain). Higher-order partial derivatives include ∂²f/∂x² (differentiate twice with respect to x), ∂²f/∂y² (twice with respect to y), and mixed partials ∂²f/∂x∂y and ∂²f/∂y∂x. Clairaut's theorem guarantees these mixed partials are equal when f has continuous second partials. The gradient ∇f = (fₓ, fy) is perpendicular to level curves f(x,y) = c and points in the direction of maximum rate of increase. The Hessian matrix H = [[fₓₓ, fₓy],[fyₓ, fyy]] determines the nature of critical points: if det(H) > 0 and fₓₓ > 0, it's a local minimum; det(H) > 0 and fₓₓ < 0, a local maximum; det(H) < 0, a saddle point. In differential equations, partial derivatives define PDEs and appear in the method of characteristics, separation of variables, and Fourier analysis. The Laplacian ∇²f = fₓₓ + fyy appears in the heat equation, wave equation, and Schrödinger equation, making partial derivatives indispensable in mathematical physics."
      commonMistakes={[
        "Forgetting to treat the other variable as a constant — when finding ∂f/∂x, y is constant, and vice versa",
        "Incorrectly applying the chain rule in multivariable settings — ∂/∂x[sin(xy)] = y·cos(xy), not cos(xy)",
        "Confusing partial derivatives ∂ with ordinary derivatives d — use ∂ for multivariable functions",
        "Assuming ∂²f/∂x∂y always equals ∂²f/∂y∂x without checking continuity (Clairaut's condition)",
        "Not using the product rule when variables appear together — ∂/∂x[x²y³] requires knowing y³ is constant",
        "Forgetting that the gradient ∇f is a vector, not a scalar — it has components in each variable direction"
      ]}
      proTips={[
        "To find ∂f/∂x, mentally replace every y with a specific number (like 3), then differentiate normally with respect to x",
        "Mixed partial ∂²f/∂x∂y means first differentiate with respect to y, then with respect to x — read right to left",
        "The gradient ∇f at a point gives the direction of steepest ascent — useful for optimization and machine learning",
        "For implicit functions F(x,y,z) = 0, you can find ∂z/∂x = −Fₓ/Fz without solving for z explicitly",
        "Practice computing Jacobians for coordinate transformations — they appear constantly in physics and engineering",
        "Higher-order PDEs require higher-order partial derivatives — build speed with the basics first"
      ]}
      realWorldApplications="Partial derivatives are essential across science and engineering. In thermodynamics, they relate state variables: (∂P/∂T)_V gives how pressure changes with temperature at constant volume. In fluid dynamics, the Navier-Stokes equations use partial derivatives to describe velocity and pressure fields. Machine learning relies on partial derivatives for gradient descent optimization — computing ∂Loss/∂wᵢ for each weight parameter. In economics, marginal analysis uses partial derivatives to measure how profit changes with respect to individual input factors while holding others constant. Image processing uses partial derivatives for edge detection (Sobel and Laplacian filters). Weather forecasting models solve PDEs involving partial derivatives of temperature, pressure, and humidity across three-dimensional grids over time."
      additionalExamples={[
        { equation: "f(x,y) = x²y + e^(xy)", answer: "∂f/∂x = 2xy + ye^(xy)", note: "Chain rule needed for the exponential term" },
        { equation: "f(x,y) = ln(x² + y²)", answer: "∂f/∂x = 2x/(x² + y²)", note: "Chain rule with logarithm — relates to harmonic functions" },
        { equation: "f(x,y,z) = xyz + x²z", answer: "∂f/∂x = yz + 2xz, ∂f/∂y = xz, ∂f/∂z = xy + x²", note: "Three-variable function — each partial treats two variables as constants" },
        { equation: "f(r,θ) = r²cos(θ)", answer: "∂f/∂r = 2r·cos(θ), ∂f/∂θ = −r²sin(θ)", note: "Polar coordinate function — common in physics" }
      ]}
      faqItems={[
        { question: "How do you calculate a partial derivative?", answer: "Treat all variables except the one you're differentiating with respect to as constants, then apply standard differentiation rules." },
        { question: "What is the difference between ∂ and d in calculus?", answer: "The symbol ∂ denotes partial derivatives (multivariable functions), while d denotes ordinary derivatives (single-variable functions)." },
        { question: "What is the gradient?", answer: "The gradient ∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z) is a vector of all first-order partial derivatives. It points in the direction of maximum rate of increase." },
        { question: "What is Clairaut's theorem?", answer: "If f has continuous second partial derivatives, then ∂²f/∂x∂y = ∂²f/∂y∂x. The order of mixed partial differentiation doesn't matter." },
        { question: "How are partial derivatives used in machine learning?", answer: "Gradient descent computes ∂Loss/∂wᵢ for each parameter wᵢ, then updates weights in the negative gradient direction to minimize loss. This is the core of neural network training." },
      ]}
      relatedLinks={[
        { label: "Partial Derivatives Tutorial", href: "/differential-equation-calculator/tutorials/partial-derivatives-introduction" },
        { label: "PDE Solver", href: "/differential-equation-calculator/solvers/partial-differential-equation-solver" },
        { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <div className="space-y-6">
          <DynamicEquationInput placeholder="e.g., x³y² + 2xy − sin(xy)" buttonLabel="Differentiate" solverContext="partial-derivative" expectedAnswer="∂f/∂x = 3x²y² + 2y − y·cos(xy),  ∂f/∂y = 2x³y + 2x − x·cos(xy)" />
          <div>
            <h3 className="text-base font-display font-semibold text-foreground mb-2">Example Surface: f(x,y) = x³y² + 2xy − sin(xy)</h3>
            <p className="text-sm text-muted-foreground mb-3">This 3D plot shows the surface whose partial derivatives are computed above. Drag to rotate, scroll to zoom.</p>
            <Suspense fallback={<div className="h-[320px] rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground text-sm">Loading 3D visualization…</div>}>
              <Surface3DPlot
                expression="x**3*y**2 + 2*x*y - Math.sin(x*y)"
                label="f(x,y) = x³y² + 2xy − sin(xy)"
                range={[-2, 2]}
                colorScheme="plasma"
              />
            </Suspense>
          </div>
        </div>
      }
    />
  );
};

export default PartialDerivativeCalculatorPage;
