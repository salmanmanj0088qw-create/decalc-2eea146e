import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Calculator, ArrowRight, Zap, BookOpen, TrendingUp } from "lucide-react";
import { getPagesByType, getCanonicalPath } from "@/data/pageConfigs";

const staticCalculators = [
  { label: "Discriminant Calculator", href: "/calculators/discriminant-calculator", desc: "Calculate the discriminant of quadratic equations using b²−4ac." },
  { label: "Partial Derivative Calculator", href: "/calculators/partial-derivative-calculator", desc: "Compute partial derivatives of multivariable functions step by step." },
  { label: "Integrating Factor Calculator", href: "/calculators/integrating-factor-calculator", desc: "Find integrating factors for first-order linear ODEs." },
  { label: "U-Substitution Calculator", href: "/calculators/u-substitution-calculator", desc: "Solve integrals using u-substitution with detailed steps." },
  { label: "Quadratic Formula Calculator", href: "/calculators/quadratic-formula-calculator", desc: "Solve quadratic equations using the quadratic formula." },
  { label: "Domain & Range Calculator", href: "/calculators/domain-range-calculator", desc: "Find domain and range of mathematical functions." },
  { label: "Bernoulli Equation Calculator", href: "/calculators/bernoulli-equation-calculator", desc: "Solve Bernoulli differential equations step by step." },
  { label: "Slope Field Calculator", href: "/calculators/slope-field-calculator", desc: "Generate and visualize slope fields for differential equations." },
  { label: "Anti-Derivative Calculator", href: "/calculators/anti-derivative-calculator", desc: "Find antiderivatives and indefinite integrals." },
  { label: "Implicit Differentiation Calculator", href: "/calculators/implicit-differentiation-calculator", desc: "Differentiate implicit functions with step-by-step solutions." },
  { label: "Chain Rule Calculator", href: "/calculators/chain-rule-derivative-calculator", desc: "Apply the chain rule to composite functions." },
  { label: "Quotient Rule Calculator", href: "/calculators/quotient-rule-calculator", desc: "Differentiate quotients of functions using the quotient rule." },
  { label: "Power Series Calculator", href: "/calculators/power-series-calculator", desc: "Find power series representations and radius of convergence." },
  { label: "Inflection Point Calculator", href: "/calculators/inflection-point-calculator", desc: "Find inflection points where concavity changes." },
  { label: "Euler Method Calculator", href: "/calculators/improved-euler-method-calculator", desc: "Approximate ODE solutions using Euler's numerical method." },
  { label: "Polynomial Expansion Calculator", href: "/calculators/polynomial-expansion-calculator", desc: "Expand and simplify polynomial expressions." },
];

const CalculatorsHubPage = () => {
  const dynamicCalcs = getPagesByType("calculator").map(p => ({
    label: p.h1,
    href: getCanonicalPath("calculator", p.slug),
    desc: p.seoDescription.slice(0, 120),
  }));

  const seen = new Set<string>();
  const all = [...staticCalculators, ...dynamicCalcs].filter(c => {
    if (seen.has(c.href)) return false;
    seen.add(c.href);
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Free Math Calculators | Differential Equation Calculator</title>
        <meta name="description" content="Browse our complete collection of free math calculators — discriminant, partial derivative, integrating factor, chain rule, power series, and more." />
        <link rel="canonical" href="https://www.diffcalculator.com/calculators" />
        <meta property="og:title" content="Free Math Calculators | DiffCalc" />
        <meta property="og:description" content="Browse 200+ free math calculators — discriminant, partial derivative, integrating factor, chain rule, power series, and more." />
        <meta property="og:url" content="https://www.diffcalculator.com/calculators" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Free Math Calculators",
          url: "https://www.diffcalculator.com/calculators",
          isPartOf: { "@type": "WebSite", name: "DiffCalc", url: "https://www.diffcalculator.com/" },
          publisher: { "@type": "Organization", name: "DiffCalc", url: "https://www.diffcalculator.com/" },
          description: "Complete collection of free step-by-step math calculators covering algebra, calculus, linear algebra, and differential equations.",
        })}</script>
        {/* ItemList — sitelinks bait. Lists top calculators so Google can surface them as inline sitelinks under our SERP entry. */}
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Free Math Calculators",
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: Math.min(all.length, 25),
          itemListElement: all.slice(0, 25).map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            url: `https://www.diffcalculator.com${c.href}`,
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
                <li className="text-foreground font-medium">Calculators</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                <Calculator className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">All Calculators</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mb-10">
              Free online calculators for differential equations, integrals, derivatives, and more — each with step-by-step solutions.
            </p>

            {/* Educational Content Section */}
            <div className="mb-12 prose prose-lg max-w-none">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">Why Use Mathematical Calculators?</h2>
              <p className="text-muted-foreground mb-4">
                Mathematical calculators serve three essential purposes in learning and professional work: <strong>verification</strong>, <strong>exploration</strong>, and <strong>efficiency</strong>. After solving a problem by hand, use a calculator to verify your answer and catch algebraic errors. When learning new concepts, use calculators to explore patterns — solve five similar integrals and observe the pattern before tackling a sixth on your own. In professional contexts (engineering, data science, research), calculators eliminate tedious arithmetic so you can focus on modeling, analysis, and interpretation.
              </p>
              <p className="text-muted-foreground mb-6">
                The key to effective calculator use is understanding <em>when</em> and <em>how</em> to use them. During initial learning, solve problems by hand first, then check with a calculator. For exams, practice without calculators to build fluency. In real-world work, leverage calculators for complex computations while maintaining conceptual understanding. Step-by-step solutions bridge these modes — they show the manual process while delivering instant results.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground mb-4 mt-8">Calculator Categories</h2>
              
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Derivative Calculators</h3>
              <p className="text-muted-foreground mb-4">
                Differentiation is the cornerstone of calculus, measuring instantaneous rates of change. Our derivative calculators handle every rule: power rule, product rule, quotient rule, chain rule, implicit differentiation, and logarithmic differentiation. The <strong>Chain Rule Calculator</strong> is essential for composite functions like sin(x²) or e^(3x+1). The <strong>Implicit Differentiation Calculator</strong> finds dy/dx when y cannot be isolated, crucial for equations like x² + y² = 25 or xy + y³ = x. Second and higher-order derivative calculators analyze concavity and acceleration. Related rates calculators solve classic problems: "A ladder slides down a wall at 2 ft/s — how fast is the bottom moving?"
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Integration Calculators</h3>
              <p className="text-muted-foreground mb-4">
                Integration is the inverse of differentiation, computing areas, volumes, and accumulation. The <strong>Anti-Derivative Calculator</strong> finds indefinite integrals ∫f(x)dx. The <strong>U-Substitution Calculator</strong> handles integrals like ∫x·cos(x²)dx by recognizing inner functions. <strong>Integration by Parts</strong> (∫u dv = uv - ∫v du) solves products like ∫x·eˣ dx. <strong>Partial Fractions</strong> decomposes rational functions for integration: 1/[(x+1)(x+2)] becomes A/(x+1) + B/(x+2). <strong>Trig Substitution</strong> handles square roots: ∫dx/√(a²-x²) uses x = a·sin(θ). Definite integral calculators evaluate ∫ₐᵇ f(x)dx using the Fundamental Theorem. Improper integral calculators test convergence for infinite limits.
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Differential Equation Calculators</h3>
              <p className="text-muted-foreground mb-4">
                Differential equations relate functions to their derivatives, modeling change across science and engineering. The <strong>Integrating Factor Calculator</strong> solves first-order linear ODEs y' + P(x)y = Q(x) using μ(x) = e^(∫P dx). The <strong>Bernoulli Equation Calculator</strong> handles y' + Py = Qyⁿ via the substitution v = y^(1-n). <strong>Slope Field Calculators</strong> visualize solution families by drawing tangent line segments. The <strong>Euler Method Calculator</strong> approximates solutions numerically when analytical methods fail. <strong>Laplace Transform Calculators</strong> solve ODEs with discontinuous forcing by converting to algebraic equations in the s-domain.
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Algebraic Calculators</h3>
              <p className="text-muted-foreground mb-4">
                Algebra provides the foundation for all higher mathematics. The <strong>Discriminant Calculator</strong> computes b²-4ac to determine whether a quadratic has two real roots, one repeated root, or complex roots. The <strong>Quadratic Formula Calculator</strong> solves ax²+bx+c=0 using x = (-b ± √(b²-4ac))/(2a). <strong>Polynomial Expansion Calculators</strong> expand (x+a)ⁿ and factor expressions. <strong>Domain and Range Calculators</strong> identify where functions are defined and what outputs are possible — essential for avoiding division by zero and negative square roots.
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Series and Transform Calculators</h3>
              <p className="text-muted-foreground mb-4">
                Series represent functions as infinite sums, enabling approximation and analysis. The <strong>Power Series Calculator</strong> finds Taylor and Maclaurin series: eˣ = 1 + x + x²/2! + x³/3! + .... It determines radius of convergence using the ratio test. <strong>Fourier Series Calculators</strong> decompose periodic functions into sums of sines and cosines, essential for signal processing and solving PDEs. Transform calculators (Laplace, Fourier, Z-transform) convert differential and difference equations into algebraic form for easier solution.
              </p>

              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Multivariable Calculators</h3>
              <p className="text-muted-foreground mb-4">
                Real-world phenomena depend on multiple variables. The <strong>Partial Derivative Calculator</strong> computes ∂f/∂x holding other variables constant, crucial for optimization and error propagation. <strong>Gradient Calculators</strong> find ∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z), the direction of steepest ascent. <strong>Double and Triple Integral Calculators</strong> compute volumes and masses over 2D and 3D regions. <strong>Jacobian Calculators</strong> handle coordinate transformations in multiple integrals.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground mb-4 mt-8">How to Use These Calculators Effectively</h2>
              <div className="space-y-4 text-muted-foreground">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-bold text-primary-foreground">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Enter Your Problem Carefully</h4>
                    <p className="text-sm">Use proper notation: x^2 for x², sqrt(x) for √x, sin(x) for trigonometric functions. Check parentheses — (2x)^2 ≠ 2x^2. Preview your input before solving to catch typos.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-bold text-primary-foreground">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Study the Step-by-Step Solution</h4>
                    <p className="text-sm">Don't just copy the final answer. Read each step to understand the technique. Ask: "Why did we use this rule here?" "What would happen if we tried a different approach?" The process is more valuable than the result.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-bold text-primary-foreground">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Verify Your Own Work</h4>
                    <p className="text-sm">After solving a problem by hand, use the calculator to check. If your answer differs, trace through both solutions to find where they diverge. Understanding your mistakes is how you improve.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-bold text-primary-foreground">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Explore Patterns</h4>
                    <p className="text-sm">Solve several related problems: ∫x dx, ∫x² dx, ∫x³ dx. Observe the pattern before proving it generally. Change one parameter and see how the solution changes. This builds intuition that memorization cannot.</p>
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-display font-bold text-foreground mb-4 mt-8">Common Calculator Pitfalls to Avoid</h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong>Over-reliance:</strong> Using calculators as a crutch prevents skill development. For learning, do 70% by hand, 30% with calculators.</li>
                <li><strong>Notation errors:</strong> sin(x)^2 is interpreted as (sin(x))² not sin(x²). Always use parentheses to clarify.</li>
                <li><strong>Skipping steps:</strong> When a calculator shows 10 steps and you understand 2, you're learning 20%, not 100%. Study unfamiliar steps.</li>
                <li><strong>Trusting blindly:</strong> Calculators have limitations. Verify reasonableness: a negative area or imaginary length may indicate input errors.</li>
                <li><strong>Ignoring domain restrictions:</strong> Calculators may not warn about x ≠ 0 or x &gt; 0 constraints. Always consider domain alongside calculation.</li>
              </ul>

              <h2 className="text-2xl font-display font-bold text-foreground mb-4 mt-8">Calculator vs Manual: When to Use Each</h2>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-display font-semibold text-foreground">Situation</th>
                      <th className="text-left py-3 px-4 font-display font-semibold text-foreground">Use Calculator</th>
                      <th className="text-left py-3 px-4 font-display font-semibold text-foreground">Solve Manually</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 text-muted-foreground">Learning new concepts</td>
                      <td className="py-3 px-4 text-muted-foreground">After mastering basics</td>
                      <td className="py-3 px-4 text-success">✓ Primary method</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 text-muted-foreground">Homework verification</td>
                      <td className="py-3 px-4 text-success">✓ Check your work</td>
                      <td className="py-3 px-4 text-success">✓ Do it first</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 text-muted-foreground">Exam preparation</td>
                      <td className="py-3 px-4 text-muted-foreground">Only for final check</td>
                      <td className="py-3 px-4 text-success">✓ Timed practice</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 text-muted-foreground">Professional work</td>
                      <td className="py-3 px-4 text-success">✓ Save time</td>
                      <td className="py-3 px-4 text-muted-foreground">For simple cases</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 text-muted-foreground">Research/exploration</td>
                      <td className="py-3 px-4 text-success">✓ Try many cases</td>
                      <td className="py-3 px-4 text-success">✓ Build intuition</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-2xl font-display font-bold text-foreground mb-4 mt-8">From Calculator to Understanding</h2>
              <p className="text-muted-foreground mb-4">
                The goal isn't to become calculator-dependent — it's to internalize methods so thoroughly that you could be the calculator. Use these tools to: <strong>(1)</strong> Verify your manual work and build confidence; <strong>(2)</strong> Explore mathematical patterns by solving many similar problems quickly; <strong>(3)</strong> Debug your understanding by comparing your approach with the shown steps; <strong>(4)</strong> Save time on routine calculations in professional contexts where speed matters.
              </p>
              <p className="text-muted-foreground">
                Think of calculators as training wheels that you gradually need less. Early in learning, use them heavily to verify and explore. As you develop fluency, use them mainly for complex problems or final verification. Eventually, you'll solve most problems mentally or by hand, reserving calculators for truly tedious arithmetic or exploratory work. That's mastery.
              </p>
            </div>

            <h2 className="text-2xl font-display font-bold text-foreground mb-6">Browse All Calculators</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {all.map((c) => (
                <Link key={c.href} to={c.href} className="card-elevated-hover p-5 flex flex-col group">
                  <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{c.label}</span>
                  <span className="text-sm text-muted-foreground flex-1">{c.desc}</span>
                  <span className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">
                    Open calculator <ArrowRight className="h-3 w-3" />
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

export default CalculatorsHubPage;
