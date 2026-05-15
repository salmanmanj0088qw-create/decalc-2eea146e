import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { GraduationCap, ArrowRight } from "lucide-react";
import { getPagesByType, getCanonicalPath } from "@/data/pageConfigs";

const staticTutorials = [
  { label: "Introduction to Differential Equations", href: "/tutorials/introduction-to-differential-equations", desc: "Learn the fundamentals — what DEs are, classification, and notation." },
  { label: "Partial Derivatives Introduction", href: "/tutorials/partial-derivatives-introduction", desc: "Understand partial derivatives for multivariable functions." },
  { label: "How to Find the Discriminant", href: "/tutorials/how-to-find-discriminant", desc: "Master the discriminant formula b²−4ac and its meaning." },
  { label: "Implicit Differentiation & Partial Derivatives", href: "/tutorials/implicit-differentiation-partial-derivatives", desc: "Connect implicit differentiation with partial derivatives." },
  { label: "Slope Fields", href: "/tutorials/slope-fields", desc: "Visualize solutions to DEs using directional field plots." },
  { label: "Exactness of Differential Equations", href: "/tutorials/exactness-of-differential-equation", desc: "Test and solve exact differential equations." },
  { label: "Orthogonal Trajectories", href: "/tutorials/orthogonal-trajectories", desc: "Find curves perpendicular to a family of curves using DEs." },
  { label: "Logistic Growth Equation", href: "/tutorials/logistic-growth-equation", desc: "Model population dynamics with the logistic differential equation." },
  { label: "Population Growth DE", href: "/tutorials/population-growth-differential-equation", desc: "Apply DEs to exponential and logistic population growth models." },
  { label: "Laplace Transform Tutorial", href: "/tutorials/laplace-transform", desc: "Use Laplace transforms to solve linear ODEs with initial conditions." },
];

const staticMethods = [
  { label: "Separation of Variables", href: "/methods/separation-of-variables", desc: "The most fundamental method for solving separable DEs." },
  { label: "Undetermined Coefficients", href: "/methods/undetermined-coefficients", desc: "Find particular solutions by guessing the solution form." },
  { label: "Variation of Parameters", href: "/methods/variation-of-parameters", desc: "A general method for nonhomogeneous second-order ODEs." },
  { label: "Power Series Method", href: "/methods/power-series-method", desc: "Solve DEs by assuming power series solutions." },
];

const TutorialsHubPage = () => {
  const dynamicTutorials = getPagesByType("tutorial").map(p => ({
    label: p.h1,
    href: getCanonicalPath("tutorial", p.slug),
    desc: p.seoDescription.slice(0, 120),
  }));
  const dynamicMethods = getPagesByType("method").map(p => ({
    label: p.h1,
    href: getCanonicalPath("method", p.slug),
    desc: p.seoDescription.slice(0, 120),
  }));

  const seenT = new Set<string>();
  const allTutorials = [...staticTutorials, ...dynamicTutorials].filter(t => {
    if (seenT.has(t.href)) return false;
    seenT.add(t.href);
    return true;
  });

  const seenM = new Set<string>();
  const allMethods = [...staticMethods, ...dynamicMethods].filter(m => {
    if (seenM.has(m.href)) return false;
    seenM.add(m.href);
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Differential Equations Tutorials & Methods | Learn Step by Step</title>
        <meta name="description" content="Free tutorials on differential equations — separation of variables, Laplace transforms, slope fields, logistic growth, variation of parameters, and more." />
        <link rel="canonical" href="https://www.diffcalculator.com/tutorials" />
        <meta property="og:title" content="Differential Equations Tutorials & Methods | DiffCalc" />
        <meta property="og:description" content="Free tutorials on differential equations — separation of variables, Laplace transforms, slope fields, logistic growth, variation of parameters, and more." />
        <meta property="og:url" content="https://www.diffcalculator.com/tutorials" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Differential Equations Tutorials",
          url: "https://www.diffcalculator.com/tutorials",
          isPartOf: { "@type": "WebSite", name: "DiffCalc", url: "https://www.diffcalculator.com/" },
          publisher: { "@type": "Organization", name: "DiffCalc", url: "https://www.diffcalculator.com/" },
          description: "In-depth tutorials covering classical and modern methods for solving differential equations, written for students and practitioners.",
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Differential Equations Tutorials",
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: Math.min(allTutorials.length + allMethods.length, 25),
          itemListElement: [...allTutorials, ...allMethods].slice(0, 25).map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: t.label,
            url: `https://www.diffcalculator.com${t.href}`,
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
                <li className="text-foreground font-medium">Tutorials & Methods</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Tutorials & Methods</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mb-10">
              Learn differential equations from the ground up with in-depth tutorials and method guides.
            </p>

            {/* Educational Content */}
            <div className="mb-12 prose prose-lg max-w-none">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">How to Learn Differential Equations Effectively</h2>
              <p className="text-muted-foreground mb-4">
                Differential equations form the mathematical foundation of science and engineering, but they're notoriously challenging because they require mastery of algebra, trigonometry, and calculus <em>simultaneously</em>. Success requires a structured approach: <strong>(1)</strong> Build prerequisite fluency in derivatives and integrals before attempting DEs. <strong>(2)</strong> Learn methods sequentially, starting with separable equations before moving to exact, linear, and Bernoulli types. <strong>(3)</strong> Work many problems — pattern recognition comes from repeated exposure. <strong>(4)</strong> Connect solutions to physical meanings. Understanding that e^(-t) represents decay and sin(ωt) represents oscillation transforms abstract manipulation into intuitive reasoning.
              </p>
              <p className="text-muted-foreground mb-6">
                The key difference between learning calculus and learning differential equations: in calculus, you move forward (differentiate) or backward (integrate) through known rules. In DEs, you must first <em>recognize which method applies</em>, then execute that method. This classification step — "Is this separable? Exact? Linear?" — is where students struggle most. Our tutorials explicitly teach recognition patterns alongside solution techniques.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground mb-4 mt-8">Essential Methods Every Student Must Master</h2>
              
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Separation of Variables</h3>
              <p className="text-muted-foreground mb-4">
                The most fundamental and most frequently applicable method. If you can write dy/dx = f(x)·g(y) — the right side factors into "x stuff times y stuff" — then separate: dy/g(y) = f(x)dx. Integrate both sides and solve for y. This method works for exponential growth/decay (dy/dx = ky), cooling/heating (dT/dt = k(T - T_a)), and countless other models. The subtlety: recognizing when an equation IS separable. dy/dx = xy + x can be factored as x(y+1), which is separable. dy/dx = x + y cannot be factored, so it's not separable — it's linear.
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Integrating Factors for Linear Equations</h3>
              <p className="text-muted-foreground mb-4">
                Every first-order linear equation dy/dx + P(x)y = Q(x) can be solved using an integrating factor μ(x) = e^(∫P(x)dx). Multiply the entire equation by μ to get d/dx[μy] = μQ. Integrate and solve for y = (1/μ)∫μQ dx. This is algorithmic — it always works. The trick: computing ∫P dx and the final integral ∫μQ dx may be difficult, but the method itself never fails. Applications: RL circuits (L·di/dt + Ri = E), mixing problems (dQ/dt + (r/V)Q = rC_in), and any DE where y and y' both appear linearly.
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Exact Equations and Potential Functions</h3>
              <p className="text-muted-foreground mb-4">
                An equation M(x,y)dx + N(x,y)dy = 0 is exact when ∂M/∂y = ∂N/∂x. This condition means M and N are components of a gradient: there exists ψ(x,y) such that ∂ψ/∂x = M and ∂ψ/∂y = N. The solution is ψ(x,y) = C. To find ψ: integrate M with respect to x, treating y as constant. This gives ψ + "missing y terms." Differentiate with respect to y and compare to N to find the missing terms. Exactness appears in thermodynamics (exact differentials), conservative vector fields, and fluid mechanics.
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Characteristic Equations for Constant Coefficients</h3>
              <p className="text-muted-foreground mb-4">
                For ay'' + by' + cy = 0, assume y = e^(rx). Substitute to get ar² + br + c = 0. The nature of the roots determines solution behavior: Real distinct roots give exponential solutions. Repeated roots multiply one exponential by x. Complex roots α ± βi give e^(αx)[C₁cos(βx) + C₂sin(βx)] — oscillation modulated by exponential growth or decay. This method extends to any order: a third-order ODE gives a cubic characteristic equation, yielding three roots and three exponential (or trigonometric) solution components.
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Undetermined Coefficients</h3>
              <p className="text-muted-foreground mb-4">
                For nonhomogeneous equations ay'' + by' + cy = g(x) where g(x) is polynomial, exponential, sine, or cosine, guess a particular solution form based on g(x). If g(x) = 3x² + 2x, try y_p = Ax² + Bx + C. If g(x) = 5e^(2x), try y_p = Ae^(2x). Substitute your guess, match coefficients, solve for unknowns. Critical rule: if your guess matches any term in y_h (the complementary solution), multiply by x (or x² if needed) to avoid linear dependence. This resonance case is where mistakes happen most.
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Variation of Parameters</h3>
              <p className="text-muted-foreground mb-4">
                The most general method for nonhomogeneous second-order equations. Given y'' + p(x)y' + q(x)y = g(x) and complementary solutions y₁, y₂, assume y_p = u₁(x)y₁ + u₂(x)y₂. Formulas: u₁' = -y₂g/W and u₂' = y₁g/W where W = y₁y₂' - y₁'y₂ (Wronskian). Integrate to find u₁ and u₂. Unlike undetermined coefficients, this works for any continuous g(x) — even functions without simple antiderivatives. The trade-off: more computation (two integrals per problem).
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Laplace Transforms</h3>
              <p className="text-muted-foreground mb-4">
                Transform ODEs into algebraic equations. L[f(t)] = F(s) = ∫₀^∞ e^(-st)f(t)dt. Key properties automatically incorporate initial conditions: L[f'(t)] = sF(s) - f(0) and L[f''(t)] = s²F(s) - sf(0) - f'(0). Solve for F(s), then invert using tables or partial fractions. Laplace transforms excel at piecewise forcing (step functions via u(t-a)), impulse forcing (delta functions), and systems of equations. The method converts calculus problems into algebra problems at the cost of learning transform pairs and inversion techniques.
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Series Methods</h3>
              <p className="text-muted-foreground mb-4">
                When coefficients are not constant (Bessel's equation, Legendre's equation, Airy's equation), assume a power series y = Σ a_n·x^n or Frobenius series y = x^r Σ a_n·x^n. Substitute into the DE, shift summation indices to align powers of x, equate coefficients to get recurrence relations for the sequence of coefficients. This method always gives a solution as an infinite series, though it may converge only locally. Special functions (Bessel J_n, Legendre P_n, Hermite H_n) arise as series solutions to specific ODEs and have extensive tabulated properties.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground mb-4 mt-8">A Learning Roadmap for Differential Equations</h2>
              
              <div className="space-y-4 mb-6">
                <div className="card-elevated p-5">
                  <h4 className="font-display font-semibold text-foreground mb-2">Phase 1: First-Order ODEs (4-6 weeks)</h4>
                  <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
                    <li>Separable equations and direction fields</li>
                    <li>Linear equations and integrating factors</li>
                    <li>Exact equations and integrating factors for non-exact</li>
                    <li>Applications: growth/decay, cooling, mixing, circuits</li>
                  </ul>
                </div>

                <div className="card-elevated p-5">
                  <h4 className="font-display font-semibold text-foreground mb-2">Phase 2: Second-Order Linear ODEs (6-8 weeks)</h4>
                  <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
                    <li>Homogeneous equations with constant coefficients</li>
                    <li>Complex roots and oscillatory solutions</li>
                    <li>Undetermined coefficients method</li>
                    <li>Variation of parameters</li>
                    <li>Applications: spring-mass systems, RLC circuits, vibrations</li>
                  </ul>
                </div>

                <div className="card-elevated p-5">
                  <h4 className="font-display font-semibold text-foreground mb-2">Phase 3: Laplace Transforms (2-3 weeks)</h4>
                  <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
                    <li>Transform pairs and properties</li>
                    <li>Inverse transforms and partial fractions</li>
                    <li>Step functions and delta functions</li>
                    <li>Applications: piecewise forcing, impulse response</li>
                  </ul>
                </div>

                <div className="card-elevated p-5">
                  <h4 className="font-display font-semibold text-foreground mb-2">Phase 4: Systems and Numerical Methods (3-4 weeks)</h4>
                  <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
                    <li>Matrix exponentials and eigenvalue method</li>
                    <li>Phase plane analysis</li>
                    <li>Euler's method and Runge-Kutta</li>
                    <li>Applications: predator-prey, epidemics, coupled oscillators</li>
                  </ul>
                </div>

                <div className="card-elevated p-5">
                  <h4 className="font-display font-semibold text-foreground mb-2">Phase 5: Series and PDEs (4-5 weeks, optional)</h4>
                  <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
                    <li>Power series and Frobenius methods</li>
                    <li>Separation of variables for PDEs</li>
                    <li>Heat, wave, and Laplace equations</li>
                    <li>Fourier series</li>
                  </ul>
                </div>
              </div>

              <h2 className="text-2xl font-display font-bold text-foreground mb-4 mt-8">Common Conceptual Hurdles and How to Overcome Them</h2>
              
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Distinguishing Methods</h3>
              <p className="text-muted-foreground mb-4">
                Students often try the wrong method because they don't check equation structure first. Before solving, ask: <strong>Is it separable?</strong> (Can you factor the right side into f(x)g(y)?) <strong>Is it linear?</strong> (Is it in the form y' + P(x)y = Q(x)?) <strong>Is it exact?</strong> (Does ∂M/∂y = ∂N/∂x?) Develop a mental checklist and run through it before starting work. Most errors come from applying integrating factors to separable equations or trying separation on linear equations.
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Understanding C vs C₁, C₂</h3>
              <p className="text-muted-foreground mb-4">
                First-order DEs give solutions with one arbitrary constant C. Second-order DEs give two constants C₁, C₂. The number of constants equals the order because each integration introduces one constant. Initial conditions determine these constants: for first-order, one IC (y(0) = 3) suffices. For second-order, need two ICs (y(0) = 1, y'(0) = 2). For boundary value problems (y(0) = 0, y(π) = 0), you may get zero, one, or infinitely many solutions.
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Why Complex Roots Give Real Solutions</h3>
              <p className="text-muted-foreground mb-4">
                When the characteristic equation has roots α ± βi, the solution y = e^(αx)[C₁cos(βx) + C₂sin(βx)] is entirely real despite involving complex numbers. This happens because e^(iθ) = cos(θ) + i·sin(θ) (Euler's formula), so e^((α±iβ)x) = e^(αx)[cos(βx) ± i·sin(βx)]. Taking the real and imaginary parts gives two independent real solutions: e^(αx)cos(βx) and e^(αx)sin(βx). Complex roots signal oscillation; the real part α controls amplitude growth or decay.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground mb-4 mt-8">Study Strategies That Actually Work</h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                <li><strong>Work problems without looking at solutions first.</strong> Struggle builds neural connections. Give yourself 20 minutes before checking hints.</li>
                <li><strong>Redo problems you got wrong.</strong> Understanding a worked solution ≠ being able to reproduce it. Close the book and try again from memory.</li>
                <li><strong>Solve related problems in sets.</strong> Do five separable equations in one sitting. Pattern recognition emerges from repetition, not from reading about patterns.</li>
                <li><strong>Explain methods out loud.</strong> Teach the integrating factor method to a friend (or your desk lamp). If you can't explain it simply, you don't understand it yet.</li>
                <li><strong>Connect to physical meaning.</strong> Every ODE models something real. Ask: "What does this equation describe?" "What does the solution tell me about the physical system?"</li>
                <li><strong>Use calculators for verification, not computation.</strong> Solve by hand first, then check with a calculator. This builds both skill and confidence.</li>
              </ul>

              <h2 className="text-2xl font-display font-bold text-foreground mb-4 mt-8">Resources for Deeper Understanding</h2>
              <p className="text-muted-foreground mb-4">
                Our tutorials cover methods step-by-step, but deepening understanding requires multiple perspectives. Pair tutorials with worked examples — see the same method applied to different equations. Use calculators to explore: what happens when you change a parameter? How does doubling the initial condition affect the solution? Read applications to connect abstract math with real-world modeling. Cross-reference methods: when does undetermined coefficients fail and variation of parameters succeed?
              </p>
              <p className="text-muted-foreground">
                The path to mastery is iterative. You won't understand everything on first reading. Return to earlier topics as you progress — concepts clarify when you see how they fit into the larger structure. Expect confusion. Expect frustration. Expect breakthrough moments when disparate ideas suddenly connect. That's learning differential equations.
              </p>
            </div>

            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Tutorials</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
              {allTutorials.map((t) => (
                <Link key={t.href} to={t.href} className="card-elevated-hover p-5 flex flex-col group">
                  <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{t.label}</span>
                  <span className="text-sm text-muted-foreground flex-1">{t.desc}</span>
                  <span className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">
                    Read tutorial <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>

            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Solving Methods</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {allMethods.map((m) => (
                <Link key={m.href} to={m.href} className="card-elevated-hover p-5 flex flex-col group">
                  <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{m.label}</span>
                  <span className="text-sm text-muted-foreground flex-1">{m.desc}</span>
                  <span className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">
                    Learn method <ArrowRight className="h-3 w-3" />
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

export default TutorialsHubPage;
