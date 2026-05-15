import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Wrench, ArrowRight } from "lucide-react";
import { getPagesByType, getCanonicalPath } from "@/data/pageConfigs";

const staticSolvers = [
  { label: "Exact Equation Solver", href: "/solvers/exact-equation-solver", desc: "Solve exact differential equations M(x,y)dx + N(x,y)dy = 0." },
  { label: "Second Order ODE Solver", href: "/solvers/second-order-ode-solver", desc: "Solve second-order linear ODEs with constant coefficients." },
  { label: "Nonhomogeneous Equation Solver", href: "/solvers/nonhomogeneous-equation-solver", desc: "Find particular and general solutions for nonhomogeneous ODEs." },
  { label: "General Solution Calculator", href: "/solvers/general-solution-calculator", desc: "Compute general solutions for linear differential equations." },
  { label: "First Order ODE Solver", href: "/solvers/first-order-ode-solver", desc: "Solve first-order ordinary differential equations of all types." },
  { label: "Reduction of Order Solver", href: "/solvers/reduction-of-order", desc: "Find a second solution using reduction of order technique." },
  { label: "Systems of DE Solver", href: "/solvers/systems-of-differential-equations", desc: "Solve systems of differential equations simultaneously." },
  { label: "Partial Differential Equation Solver", href: "/solvers/partial-differential-equation-solver", desc: "Solve PDEs using separation of variables and other methods." },
  { label: "Initial Value Problem Solver", href: "/solvers/initial-value-problem-solver", desc: "Solve IVPs with given initial conditions for unique solutions." },
];

const SolversHubPage = () => {
  const dynamicSolvers = getPagesByType("solver").map(p => ({
    label: p.h1,
    href: getCanonicalPath("solver", p.slug),
    desc: p.seoDescription.slice(0, 120),
  }));

  const seen = new Set<string>();
  const all = [...staticSolvers, ...dynamicSolvers].filter(s => {
    if (seen.has(s.href)) return false;
    seen.add(s.href);
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Differential Equation Solvers | Step-by-Step ODE & PDE Solvers</title>
        <meta name="description" content="Free online solvers for exact equations, second-order ODEs, nonhomogeneous equations, systems of DEs, PDEs, and initial value problems." />
        <link rel="canonical" href="https://www.diffcalculator.com/solvers" />
        <meta property="og:title" content="Differential Equation Solvers | DiffCalc" />
        <meta property="og:description" content="Free online solvers for exact equations, second-order ODEs, nonhomogeneous equations, systems of DEs, PDEs, and initial value problems." />
        <meta property="og:url" content="https://www.diffcalculator.com/solvers" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Differential Equation Solvers",
          url: "https://www.diffcalculator.com/solvers",
          isPartOf: { "@type": "WebSite", name: "DiffCalc", url: "https://www.diffcalculator.com/" },
          publisher: { "@type": "Organization", name: "DiffCalc", url: "https://www.diffcalculator.com/" },
          description: "Step-by-step solvers for first-order, second-order, exact, nonhomogeneous, systems, and partial differential equations.",
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Differential Equation Solvers",
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: Math.min(all.length, 25),
          itemListElement: all.slice(0, 25).map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.label,
            url: `https://www.diffcalculator.com${s.href}`,
          })),
        })}</script>
      </Helmet>
      <SiteHeader />
      <main>
        <section className="py-12 sm:py-16">
          <div className="section-container">
            <nav className="text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5">
                <li><Link to="/" className="hover:text-primary transition-colors">DE Calculator</Link></li>
                <li>/</li>
                <li className="text-foreground font-medium">Solvers</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                <Wrench className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Equation Solvers</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mb-10">
              Powerful solvers for every type of differential equation — from first-order ODEs to systems and PDEs.
            </p>

            {/* Educational Content */}
            <div className="mb-12 prose prose-lg max-w-none">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">What Is a Differential Equation Solver?</h2>
              <p className="text-muted-foreground mb-4">
                A differential equation solver transforms an equation involving derivatives into an explicit function — the solution. Unlike calculators that evaluate expressions, solvers work backwards from rates of change to find the underlying quantity. Given dy/dx = 2x, a solver determines y = x² + C. For more complex equations, solvers apply systematic algorithms: separation of variables, integrating factors, characteristic equations, Laplace transforms, series methods, or numerical approximation. Each solver specializes in a particular equation type and method.
              </p>
              <p className="text-muted-foreground mb-6">
                The distinction between <strong>general solutions</strong> and <strong>particular solutions</strong> is fundamental. General solutions contain arbitrary constants (C₁, C₂, ...) representing families of curves. The number of constants equals the order of the ODE. Particular solutions satisfy initial or boundary conditions that determine the constants uniquely. Initial value problems (IVPs) specify values at one point; boundary value problems (BVPs) specify values at multiple points.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground mb-4 mt-8">Solver Categories by Equation Type</h2>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">First-Order ODE Solvers</h3>
              <p className="text-muted-foreground mb-4">
                First-order ordinary differential equations involve only dy/dx (no higher derivatives). Five main types exist, each with its own solver:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                <li><strong>Separable:</strong> Can be written dy/dx = f(x)·g(y). Separate to dy/g(y) = f(x)dx and integrate both sides. Example: dy/dx = xy separates to dy/y = x dx, giving ln|y| = x²/2 + C.</li>
                <li><strong>Linear:</strong> Form dy/dx + P(x)y = Q(x). Multiply by integrating factor μ = e^(∫P dx) to get d/dx[μy] = μQ. Integrate and solve for y. Always works for linear equations.</li>
                <li><strong>Exact:</strong> Form M(x,y)dx + N(x,y)dy = 0 where ∂M/∂y = ∂N/∂x. Solution is ψ(x,y) = C where ∂ψ/∂x = M and ∂ψ/∂y = N. Find ψ by integrating M with respect to x, then matching with N.</li>
                <li><strong>Bernoulli:</strong> Form dy/dx + P(x)y = Q(x)y^n. Use substitution v = y^(1-n) to convert to linear. For n=2, use v = 1/y. For n=3, use v = 1/y².</li>
                <li><strong>Homogeneous:</strong> Form dy/dx = f(y/x). Use substitution v = y/x to convert to separable. Leads to solutions involving ln|x| and implicit equations.</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Second-Order ODE Solvers</h3>
              <p className="text-muted-foreground mb-4">
                Second-order linear ODEs have form ay'' + by' + cy = g(x). Solution structure: y = y_h + y_p (complementary plus particular). The complementary solution y_h solves the homogeneous equation (g(x) = 0) using the characteristic equation ar² + br + c = 0. Three cases based on discriminant:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                <li><strong>Distinct real roots r₁, r₂:</strong> y_h = C₁e^(r₁x) + C₂e^(r₂x). Exponential solutions, no oscillation. Example: y'' - 5y' + 6y = 0 has r = 2, 3, giving y = C₁e^(2x) + C₂e^(3x).</li>
                <li><strong>Repeated root r:</strong> y_h = (C₁ + C₂x)e^(rx). One exponential is multiplied by x to get a second independent solution. Example: y'' - 4y' + 4y = 0 has r = 2 twice, giving y = (C₁ + C₂x)e^(2x).</li>
                <li><strong>Complex roots α ± βi:</strong> y_h = e^(αx)[C₁cos(βx) + C₂sin(βx)]. Oscillatory solutions. Example: y'' + 4y = 0 has r = ±2i, giving y = C₁cos(2x) + C₂sin(2x).</li>
              </ul>
              <p className="text-muted-foreground mb-4">
                For the particular solution y_p, two methods dominate. <strong>Undetermined coefficients</strong> works when g(x) is polynomial, exponential, sine, or cosine. Guess a form, substitute, solve for coefficients. If your guess matches a y_h term, multiply by x. <strong>Variation of parameters</strong> works for any continuous g(x) by assuming y_p = u₁y₁ + u₂y₂ and determining u₁, u₂ via formulas involving the Wronskian W = y₁y₂' - y₁'y₂.
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Systems of Differential Equations</h3>
              <p className="text-muted-foreground mb-4">
                Systems involve multiple unknown functions coupled together. In matrix form: X' = AX where X = [x₁, x₂, ..., xₙ]ᵀ and A is the coefficient matrix. The eigenvalue method solves by:
              </p>
              <ol className="list-decimal pl-6 space-y-2 text-muted-foreground mb-4">
                <li>Find eigenvalues λᵢ from det(A - λI) = 0</li>
                <li>Find eigenvectors vᵢ for each λᵢ from (A - λᵢI)vᵢ = 0</li>
                <li>Write solutions: Xᵢ = vᵢe^(λᵢt)</li>
                <li>General solution: X = Σ Cᵢvᵢe^(λᵢt)</li>
              </ol>
              <p className="text-muted-foreground mb-4">
                Real eigenvalues give exponential solutions. Complex eigenvalues α ± βi give oscillatory solutions e^(αt)[cos(βt)v_r + sin(βt)v_i]. Phase plane analysis classifies equilibria: stable node (all λ negative real), unstable node (all positive), saddle (mixed signs), spiral (complex), or center (pure imaginary).
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Partial Differential Equation Solvers</h3>
              <p className="text-muted-foreground mb-4">
                PDEs involve partial derivatives with respect to multiple variables. The primary method is <strong>separation of variables</strong>: assume u(x,t) = X(x)T(t), substitute, and separate into two ODEs. For the heat equation ∂u/∂t = k·∂²u/∂x², this yields X''/X = (1/k)T'/T = -λ (constant). Boundary conditions determine eigenvalues λₙ and eigenfunctions Xₙ. The general solution is a Fourier series: u = Σ Bₙ Xₙ(x) Tₙ(t).
              </p>
              <p className="text-muted-foreground mb-4">
                Common PDEs and their solvers:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                <li><strong>Heat equation</strong> (∂u/∂t = k·∂²u/∂x²): Models diffusion. Solutions decay exponentially in time, smoothing out initial conditions.</li>
                <li><strong>Wave equation</strong> (∂²u/∂t² = c²·∂²u/∂x²): Models vibrations. Solutions are superpositions of standing waves (modes) oscillating at natural frequencies.</li>
                <li><strong>Laplace equation</strong> (∇²u = 0): Describes steady-state. Harmonic functions satisfy the maximum principle — no interior extrema unless constant.</li>
                <li><strong>Poisson equation</strong> (∇²u = f): Laplace with source term. Used in electrostatics (charge density creates potential).</li>
              </ul>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Transform-Based Solvers</h3>
              <p className="text-muted-foreground mb-4">
                Transforms convert differential equations into algebraic equations. The <strong>Laplace transform</strong> L[f(t)] = F(s) = ∫₀^∞ e^(-st)f(t)dt is ideal for ODEs with initial conditions and discontinuous forcing (step functions, impulses). Key properties: L[f'] = sF(s) - f(0) and L[f''] = s²F(s) - sf(0) - f'(0). Solve for F(s) algebraically, then invert using tables or partial fractions.
              </p>
              <p className="text-muted-foreground mb-4">
                Example: For y'' + 3y' + 2y = e^(-t), y(0) = 1, y'(0) = 0, Laplace gives (s² + 3s + 2)Y(s) = s + 3 + 1/(s+1). Solve for Y(s), decompose via partial fractions, invert term-by-term.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground mb-4 mt-8">When to Use Each Solver</h2>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-display font-semibold text-foreground">If Your Equation...</th>
                      <th className="text-left py-3 px-4 font-display font-semibold text-foreground">Use This Solver</th>
                      <th className="text-left py-3 px-4 font-display font-semibold text-foreground">Method</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 text-muted-foreground">Is dy/dx = f(x)g(y)</td>
                      <td className="py-3 px-4 text-foreground">Separable Equation Solver</td>
                      <td className="py-3 px-4 text-muted-foreground text-xs">Separate and integrate</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 text-muted-foreground">Is dy/dx + P(x)y = Q(x)</td>
                      <td className="py-3 px-4 text-foreground">Linear First-Order Solver</td>
                      <td className="py-3 px-4 text-muted-foreground text-xs">Integrating factor</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 text-muted-foreground">Is M dx + N dy = 0, ∂M/∂y = ∂N/∂x</td>
                      <td className="py-3 px-4 text-foreground">Exact Equation Solver</td>
                      <td className="py-3 px-4 text-muted-foreground text-xs">Find potential function</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 text-muted-foreground">Has constant coefficients</td>
                      <td className="py-3 px-4 text-foreground">Second-Order ODE Solver</td>
                      <td className="py-3 px-4 text-muted-foreground text-xs">Characteristic equation</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 text-muted-foreground">Has initial conditions</td>
                      <td className="py-3 px-4 text-foreground">IVP Solver or Laplace</td>
                      <td className="py-3 px-4 text-muted-foreground text-xs">Apply ICs to general solution</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 text-muted-foreground">Is a system X' = AX</td>
                      <td className="py-3 px-4 text-foreground">System Solver</td>
                      <td className="py-3 px-4 text-muted-foreground text-xs">Eigenvalue method</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 text-muted-foreground">Is a PDE</td>
                      <td className="py-3 px-4 text-foreground">PDE Solver</td>
                      <td className="py-3 px-4 text-muted-foreground text-xs">Separation of variables</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 text-muted-foreground">Cannot be solved analytically</td>
                      <td className="py-3 px-4 text-foreground">Numerical Solver (Euler, RK4)</td>
                      <td className="py-3 px-4 text-muted-foreground text-xs">Approximate step-by-step</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-2xl font-display font-bold text-foreground mb-4 mt-8">Understanding Solver Limitations</h2>
              <p className="text-muted-foreground mb-4">
                Not all differential equations have closed-form solutions. Nonlinear equations like y'' + sin(y) = 0 (nonlinear pendulum) often cannot be expressed in terms of elementary functions. In these cases, <strong>numerical solvers</strong> approximate solutions using algorithms like Euler's method, Runge-Kutta (RK4), or adaptive schemes. Numerical solutions provide values at discrete points, not explicit formulas.
              </p>
              <p className="text-muted-foreground mb-4">
                <strong>Existence and uniqueness theorems</strong> tell us when solutions exist and when they're unique. For dy/dx = f(x,y), y(x₀) = y₀, the Picard-Lindelöf theorem guarantees a unique solution if f and ∂f/∂y are continuous near (x₀, y₀). When these conditions fail, multiple solutions may exist or no solution may exist globally.
              </p>
              <p className="text-muted-foreground mb-4">
                <strong>Stiff equations</strong> contain phenomena on vastly different time scales (fast transients, slow evolution). Standard explicit methods require impractically small time steps. Implicit methods (backward Euler, BDF) handle stiffness at the cost of solving nonlinear systems per step.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground mb-4 mt-8">From Solution to Insight</h2>
              <p className="text-muted-foreground mb-4">
                A solver gives you a formula, but understanding requires interpretation. Ask: What does the solution represent physically? How does it behave as t approaches infinity? Are there equilibria or steady states? How do parameters affect qualitative behavior? For complex roots α ± βi, the real part α determines stability (negative = decay, positive = growth) while the imaginary part β determines oscillation frequency.
              </p>
              <p className="text-muted-foreground">
                Use solvers to verify hand calculations, explore parameter spaces, and handle tedious algebra. But invest effort in understanding why methods work, not just how to execute them. The goal is mathematical fluency — knowing which tool applies to which problem and why the solution takes its particular form. Solvers accelerate computation; understanding enables application.
              </p>
            </div>

            <h2 className="text-2xl font-display font-bold text-foreground mb-6">Browse All Solvers</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {all.map((s) => (
                <Link key={s.href} to={s.href} className="card-elevated-hover p-5 flex flex-col group">
                  <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{s.label}</span>
                  <span className="text-sm text-muted-foreground flex-1">{s.desc}</span>
                  <span className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">
                    Open solver <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
};

export default SolversHubPage;
