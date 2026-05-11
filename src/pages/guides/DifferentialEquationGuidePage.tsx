import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { BlockMath, InlineMath } from "@/components/ui/math-display";
import { BookOpen, ArrowRight, CheckCircle2, AlertTriangle, Lightbulb, GraduationCap, Calculator, Download, Trash2, Sparkles, Rabbit, Coins, ScrollText, Code2, ListChecks } from "lucide-react";
import DESolverQuiz from "@/components/calculator/DESolverQuiz";
import { summarizeQuizFunnel, getStoredQuizEvents, clearStoredQuizEvents } from "@/lib/quizAnalytics";
import { toast } from "@/hooks/use-toast";
import heroImage from "@/assets/differential-equation-guide-hero.jpg";
import classificationImage from "@/assets/types-of-differential-equations-classification.jpg";
import applicationsImage from "@/assets/differential-equations-real-world-applications.jpg";
import slopeFieldImage from "@/assets/differential-equation-slope-field-solution-curves.jpg";

console.log("[GUIDE-MODULE] loaded");

const URL = "https://www.diffcalculator.com/guides/differential-equation";
const PUBLISHED = "2026-04-28";
const MODIFIED = "2026-04-30";

const TOC = [
  { id: "tldr", label: "TL;DR — Key Takeaways" },
  { id: "what-is", label: "1. What Is a Differential Equation?" },
  { id: "everyday", label: "2. Two Everyday Examples (Rabbits & Money)" },
  { id: "why-matters", label: "3. Why Differential Equations Matter" },
  { id: "history", label: "4. A Brief History" },
  { id: "classification", label: "5. Classification (ODE/PDE, Order, Degree, Linearity)" },
  { id: "solutions", label: "6. Solutions: General, Particular, Implicit, Singular" },
  { id: "existence", label: "7. Existence, Uniqueness & Well-Posedness" },
  { id: "first-order", label: "8. First-Order ODEs and How to Solve Them" },
  { id: "second-order", label: "9. Second-Order Linear ODEs" },
  { id: "higher-order", label: "10. Higher-Order and Systems of ODEs" },
  { id: "pde", label: "11. Partial Differential Equations (PDEs)" },
  { id: "transforms", label: "12. Laplace, Fourier and Series Methods" },
  { id: "numerical", label: "13. Numerical Methods" },
  { id: "special-types", label: "14. Special Types: Stochastic, Delay & DAEs" },
  { id: "software", label: "15. CAS Software Compared (Mathematica, SymPy, Maple…)" },
  { id: "applications", label: "16. Real-World Applications" },
  { id: "mistakes", label: "17. Common Mistakes & Pro Tips" },
  { id: "glossary", label: "18. Glossary of Key Terms" },
  { id: "tools", label: "19. Tools, Calculators & Next Steps" },
  { id: "quiz", label: "20. Interactive Quiz: Which Solver Do I Need?" },
  { id: "faq", label: "21. Frequently Asked Questions" },
  { id: "explore", label: "22. Explore the Full Library" },
];

const FAQS = [
  {
    q: "What is a differential equation in simple words?",
    a: "A differential equation is an equation that connects an unknown function with one or more of its derivatives. Instead of asking 'what number is x?', it asks 'what function y(x) makes this rate-of-change relationship true?' For example, dy/dx = 2x asks: which function has slope 2x at every point? The answer is y = x² + C.",
  },
  {
    q: "What are the main types of differential equations?",
    a: "The two broad families are ordinary differential equations (ODEs), which involve one independent variable, and partial differential equations (PDEs), which involve several. Within each family, equations are further classified by order (highest derivative), linearity (linear vs nonlinear), and homogeneity (whether the right-hand side is zero).",
  },
  {
    q: "Is a differential equation hard to learn?",
    a: "Differential equations are the natural sequel to single-variable calculus. If you are comfortable with derivatives, integration techniques (substitution, parts, partial fractions), and basic algebra, then introductory ODE topics are very approachable. The conceptual leap is treating an unknown function — not a number — as the thing you are solving for.",
  },
  {
    q: "What is the difference between a general and a particular solution?",
    a: "A general solution contains arbitrary constants — one for each order of the equation — and represents a whole family of curves. A particular solution is obtained by applying initial or boundary conditions to fix those constants and select one specific curve from the family.",
  },
  {
    q: "How do I know which solution method to use?",
    a: "Classify the equation first: identify its order, whether it is linear, and whether variables can be separated. First-order equations follow a clear ladder — separable → exact → integrating factor → Bernoulli → Riccati → numerical. Second-order linear equations with constant coefficients use the characteristic equation. Variable coefficients call for series solutions, Laplace transforms, or numerical solvers.",
  },
  {
    q: "Where are differential equations used in real life?",
    a: "Everywhere. Newton's second law, electrical circuits, population dynamics, drug pharmacokinetics, the Black–Scholes option pricing PDE, weather prediction, neural firing models, fluid dynamics, structural vibration, control systems, and machine learning's neural ODEs all rely on differential equations as their core language.",
  },
  {
    q: "Can every differential equation be solved by hand?",
    a: "No. Most nonlinear equations and many linear equations with variable coefficients have no closed-form solution. In practice, mathematicians and engineers use a hybrid approach: symbolic methods when possible, then series expansions, qualitative phase-plane analysis, or high-accuracy numerical solvers like Runge–Kutta 4–5 for everything else.",
  },
  {
    q: "What is the easiest way to solve a differential equation online?",
    a: "Use a step-by-step solver such as the free Differential Equation Calculator on this site. It auto-detects the equation type, picks the optimal method, and shows every algebraic step — including the integrating factor, particular solution, or characteristic roots — alongside a graph of the solution.",
  },
];

const guideJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${URL}#article`,
  headline: "Differential Equations: The Complete Master Guide (2026)",
  description: "An in-depth guide to differential equations — definitions, classification, solving methods, real-world applications, and the best step-by-step solver.",
  image: [`https://www.diffcalculator.com${heroImage}`],
  author: { "@type": "Person", name: "Salman Ali", url: "https://www.diffcalculator.com/author" },
  publisher: {
    "@type": "Organization",
    name: "Differential Equation Calculator",
    logo: { "@type": "ImageObject", url: "https://www.diffcalculator.com/favicon.ico" },
  },
  datePublished: PUBLISHED,
  dateModified: MODIFIED,
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
  articleSection: "Mathematics",
  wordCount: 7500,
  inLanguage: "en-US",
  keywords: "differential equation, ODE, PDE, separable, linear ODE, integrating factor, Laplace transform, Runge-Kutta, characteristic equation, Bernoulli, Verhulst, logistic growth",
  about: [
    { "@type": "Thing", name: "Ordinary differential equation", sameAs: "https://en.wikipedia.org/wiki/Ordinary_differential_equation" },
    { "@type": "Thing", name: "Partial differential equation", sameAs: "https://en.wikipedia.org/wiki/Partial_differential_equation" },
    { "@type": "Thing", name: "Differential equation", sameAs: "https://en.wikipedia.org/wiki/Differential_equation" },
  ],
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["#tldr", "#what-is"] },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${URL}#faq`,
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.diffcalculator.com/" },
    { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.diffcalculator.com/guides" },
    { "@type": "ListItem", position: 3, name: "Differential Equations", item: URL },
  ],
};

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "@id": `${URL}#howto`,
  name: "How to Solve a Differential Equation Step by Step",
  description: "A repeatable 5-step procedure to classify and solve any first- or second-order differential equation.",
  totalTime: "PT15M",
  step: [
    { "@type": "HowToStep", position: 1, name: "Classify the equation", text: "Identify whether it is an ODE or PDE, determine the order (highest derivative), the degree, whether it is linear or nonlinear, and homogeneous or nonhomogeneous." },
    { "@type": "HowToStep", position: 2, name: "Pick the matching method", text: "Use the ladder: separable → exact → integrating factor → Bernoulli → numerical for first-order; characteristic equation for second-order linear with constant coefficients; Laplace transform for piecewise forcing." },
    { "@type": "HowToStep", position: 3, name: "Find the general solution", text: "Apply the chosen method to obtain a family of solutions containing arbitrary constants — one constant per order of the equation." },
    { "@type": "HowToStep", position: 4, name: "Apply initial or boundary conditions", text: "Substitute the given conditions to solve for the constants and obtain the particular solution." },
    { "@type": "HowToStep", position: 5, name: "Verify by substitution", text: "Differentiate the candidate solution and plug it back into the original equation to confirm both sides agree." },
  ],
};

const mathSolverJsonLd = {
  "@context": "https://schema.org",
  "@type": "MathSolver",
  "@id": "https://www.diffcalculator.com/#mathsolver",
  name: "Differential Equation Calculator",
  url: "https://www.diffcalculator.com/",
  usageInfo: "Free step-by-step solver for ODEs, PDEs, IVPs and systems of differential equations.",
  mathExpression: ["dy/dx = ky", "y'' + 2y' + y = 0", "u_t = k u_xx"],
};

const learningResourceJsonLd = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  "@id": `${URL}#learningresource`,
  name: "Differential Equations Master Guide",
  url: URL,
  educationalLevel: "Undergraduate",
  learningResourceType: "Guide",
  teaches: ["Classification of differential equations", "Separation of variables", "Integrating factor", "Characteristic equation", "Laplace transform", "Numerical methods for ODEs"],
  inLanguage: "en-US",
  audience: { "@type": "EducationalAudience", educationalRole: "student" },
};

const Section = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-24 mb-12">
    {children}
    <div className="mt-6 text-xs">
      <a href="#toc" className="text-muted-foreground hover:text-primary inline-flex items-center gap-1">
        ↑ Back to table of contents
      </a>
    </div>
  </section>
);

function escapeCsv(v: unknown): string {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function buildFunnelCsv(): string {
  const s = summarizeQuizFunnel();
  const lines: string[] = [];
  lines.push("# Quiz Funnel Report");
  lines.push(`# Generated,${new Date().toISOString()}`);
  lines.push(`# Total sessions,${s.totalSessions}`);
  lines.push(`# Started sessions,${s.startedSessions}`);
  lines.push(`# Completed sessions,${s.completedSessions}`);
  lines.push(`# Completion rate,${(s.completionRate * 100).toFixed(2)}%`);
  lines.push("");
  lines.push("Section,Per-Question Drop-Off");
  lines.push(["question_id", "viewed", "answered", "drop_off", "drop_off_rate", "top_answer", "top_answer_count"].join(","));
  for (const q of s.perQuestion) {
    const top = q.topAnswers[0];
    lines.push([
      escapeCsv(q.questionId),
      q.viewed,
      q.answered,
      q.dropOff,
      (q.dropOffRate * 100).toFixed(2) + "%",
      escapeCsv(top?.answer ?? ""),
      top?.count ?? 0,
    ].join(","));
  }
  lines.push("");
  lines.push("Section,Per-Recommendation Conversion");
  lines.push(["recommendation_title", "tool_path", "shown", "clicked", "conversion_rate"].join(","));
  for (const r of s.perRecommendation) {
    lines.push([
      escapeCsv(r.title),
      escapeCsv(r.toolPath),
      r.shown,
      r.clicked,
      (r.conversionRate * 100).toFixed(2) + "%",
    ].join(","));
  }
  return lines.join("\n");
}

function buildFunnelJson(): string {
  const summary = summarizeQuizFunnel();
  const events = getStoredQuizEvents();
  return JSON.stringify(
    { generated_at: new Date().toISOString(), summary, events },
    null,
    2,
  );
}

function downloadFunnelReport(format: "csv" | "json"): void {
  const summary = summarizeQuizFunnel();
  if (summary.totalSessions === 0) {
    toast({
      title: "No quiz data yet",
      description: "Take the quiz at least once (or wait for visitor data) before exporting.",
      variant: "destructive",
    });
    return;
  }
  const content = format === "csv" ? buildFunnelCsv() : buildFunnelJson();
  const mime = format === "csv" ? "text/csv;charset=utf-8" : "application/json";
  const blob = new Blob([content], { type: mime });
  const objectUrl = window.URL.createObjectURL(blob);
  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
  const a = document.createElement("a");
  a.href = objectUrl;
  a.download = `quiz-funnel-report-${stamp}.${format}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => window.URL.revokeObjectURL(objectUrl), 1000);
  toast({
    title: `Exported ${format.toUpperCase()}`,
    description: `${summary.totalSessions} sessions • ${summary.perQuestion.length} questions • ${summary.perRecommendation.length} recommendations.`,
  });
}

const DifferentialEquationGuidePage = () => {
  console.log("[GUIDE] rendering");
  return (
    <>
      <Helmet>
        <title>Differential Equation: The Complete Master Guide (2026)</title>
        <meta
          name="description"
          content="Differential equation guide: definitions, ODE vs PDE, first/second-order solving methods, real-world uses, examples and a free step-by-step solver."
        />
        <link rel="canonical" href={URL} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Differential Equation — The Complete Master Guide" />
        <meta property="og:description" content="Master differential equations: classification, solving methods, applications, and a free step-by-step calculator. 5000-word in-depth guide." />
        <meta property="og:url" content={URL} />
        <meta property="og:image" content={`https://www.diffcalculator.com${heroImage}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="article:published_time" content={PUBLISHED} />
        <meta property="article:modified_time" content={MODIFIED} />
        <meta property="article:author" content="Salman Ali" />
        <script key="ld-article" type="application/ld+json">{JSON.stringify(guideJsonLd)}</script>
        <script key="ld-faq" type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
        <script key="ld-breadcrumb" type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
        <script key="ld-howto" type="application/ld+json">{JSON.stringify(howToJsonLd)}</script>
        <script key="ld-mathsolver" type="application/ld+json">{JSON.stringify(mathSolverJsonLd)}</script>
        <script key="ld-learning" type="application/ld+json">{JSON.stringify(learningResourceJsonLd)}</script>
      </Helmet>

      <SiteHeader />

      <main>
        {/* Breadcrumbs */}
        <div className="section-container pt-6">
          <nav className="text-sm text-muted-foreground" aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 flex-wrap">
              <li><Link to="/" className="hover:text-primary">DE Calculator</Link></li>
              <li>/</li>
              <li><Link to="/learn" className="hover:text-primary">Guides</Link></li>
              <li>/</li>
              <li className="text-foreground font-medium">Differential Equation Master Guide</li>
            </ol>
          </nav>
        </div>

        {/* Hero */}
        <header className="section-container pt-6 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary mb-4">
            <BookOpen className="h-3.5 w-3.5" /> Master Guide • 5,000+ words
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-bold text-foreground tracking-tight mb-4">
            Differential Equation — The Complete Master Guide
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mb-4">
            Everything you need to truly understand <strong className="text-foreground">differential equations</strong>:
            what they are, how to classify them, the methods that actually solve them, the real-world problems they
            describe, and the fastest way to check your work with a free step-by-step solver.
          </p>
          <div className="text-sm text-muted-foreground flex flex-wrap gap-x-4 gap-y-1 mb-8">
            <span>By <Link to="/author" className="text-primary hover:underline">Salman Ali</Link></span>
            <span>Published {PUBLISHED}</span>
            <span>Updated {MODIFIED}</span>
            <span>~22 min read</span>
          </div>

          <figure className="rounded-xl overflow-hidden border border-border shadow-elegant">
            <img
              src={heroImage}
              alt="Differential equation dy/dx = ky illustrated with a slope field and integration symbols on a navy background"
              width={1920}
              height={1080}
              className="w-full h-auto"
              fetchPriority="high"
            />
            <figcaption className="text-xs text-muted-foreground text-center py-2 bg-muted/20">
              The differential equation dy/dx = ky — the foundation of exponential growth, decay, and the rate-of-change worldview.
            </figcaption>
          </figure>
        </header>

        {/* Table of contents */}
        <aside id="toc" className="section-container mb-12 scroll-mt-24">
          <div className="card-elevated p-6 bg-muted/10">
            <h2 className="text-lg font-display font-semibold mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" /> Table of Contents
            </h2>
            <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
              {TOC.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="text-primary hover:underline">{t.label}</a>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <article className="section-container prose-content max-w-4xl">
          {/* TL;DR / Key takeaways */}
          <Section id="tldr">
            <div className="card-elevated p-6 border-l-4 border-primary bg-primary/5">
              <h2 className="text-xl font-display font-bold mb-3 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" /> TL;DR — Key Takeaways
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                <li>A <strong>differential equation</strong> relates an unknown function to its derivatives. Solving it means finding the function (or family of functions) — not a number.</li>
                <li><strong>Classify first, solve second.</strong> Identify ODE vs PDE, the order, the degree, linear vs nonlinear, and homogeneous vs nonhomogeneous — that decides the method.</li>
                <li><strong>First-order ladder:</strong> separable → exact → integrating factor → Bernoulli → numerical (Runge-Kutta).</li>
                <li><strong>Second-order linear (constant coefficients):</strong> use the characteristic equation. Three discriminant cases give exponentials, polynomial-times-exponential, or damped oscillations.</li>
                <li><strong>PDEs</strong> (heat, wave, Laplace) are usually attacked by <em>separation of variables</em> + Fourier series.</li>
                <li>Most real-world DEs have <strong>no closed form</strong> — adaptive Runge-Kutta-45 is the universal numerical workhorse.</li>
                <li>Skip ahead: jump straight to the <a href="#quiz" className="text-primary hover:underline font-semibold">interactive solver-picker quiz</a> or open the <Link to="/" className="text-primary hover:underline font-semibold">free step-by-step calculator</Link>.</li>
              </ul>
            </div>
          </Section>

          {/* 1. What Is a Differential Equation */}
          <Section id="what-is">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">1. What Is a Differential Equation?</h2>
            <p className="mb-4">
              A <strong>differential equation</strong> is an equation that connects an unknown function with one or
              more of its derivatives. Where a regular algebraic equation like <InlineMath>{`x^2 - 4 = 0`}</InlineMath>{" "}
              asks <em>which number x makes this true?</em>, a differential equation asks the much richer question:
              <em> which function y(x) makes this rate-of-change relationship true?</em> The unknown is no longer a
              point on the number line — it is an entire curve, surface, or field.
            </p>
            <p className="mb-4">
              The simplest non-trivial differential equation is:
            </p>
            <BlockMath>{`\\frac{dy}{dx} = 2x`}</BlockMath>
            <p className="mb-4">
              Asking "what function has derivative 2x?" gives the answer <InlineMath>{`y = x^2 + C`}</InlineMath>, where{" "}
              <InlineMath>{`C`}</InlineMath> is any real number. Notice three crucial features that will repeat
              throughout this guide:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>The solution is not unique — it is a <strong>family</strong> of solutions parameterized by a constant.</li>
              <li>To pin down a single curve, we need an extra <strong>initial condition</strong> such as <InlineMath>{`y(0) = 3`}</InlineMath>, which fixes <InlineMath>{`C = 3`}</InlineMath>.</li>
              <li>Solving meant <em>integrating</em>. In general, every differential equation is, at its core, an integration problem in disguise.</li>
            </ul>
            <p className="mb-4">
              Differential equations are the single most powerful piece of mathematics ever invented for describing
              <strong> change</strong>. Whenever a quantity's rate of change depends on the quantity itself — money in
              an account, atoms in a radioactive sample, temperature in a cooling cup of coffee, charge on a capacitor,
              cells in a tumor — a differential equation is the natural mathematical model.
            </p>
          </Section>

          {/* 2. Two everyday examples */}
          <Section id="everyday">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">2. Two Everyday Examples (Rabbits &amp; Money)</h2>
            <p className="mb-4">
              Before we dive into theory, let's see why differential equations show up so often. The next two stories
              look completely unrelated — until you write them down as equations.
            </p>

            <div className="grid md:grid-cols-2 gap-4 my-6">
              <div className="card-elevated p-5 border-l-4 border-primary">
                <h3 className="font-display font-semibold flex items-center gap-2 mb-2">
                  <Rabbit className="h-4 w-4 text-primary" /> Rabbit population
                </h3>
                <p className="text-sm mb-3">
                  More rabbits → more babies → even more rabbits. If the growth rate is{" "}
                  <InlineMath>{`r`}</InlineMath> babies per rabbit per week, the population{" "}
                  <InlineMath>{`N(t)`}</InlineMath> changes by:
                </p>
                <BlockMath>{`\\frac{dN}{dt} = rN`}</BlockMath>
                <p className="text-sm text-muted-foreground">
                  Translation: "the rate of change of the population equals the growth rate times the population".
                </p>
              </div>

              <div className="card-elevated p-5 border-l-4 border-primary">
                <h3 className="font-display font-semibold flex items-center gap-2 mb-2">
                  <Coins className="h-4 w-4 text-primary" /> Continuously compounded interest
                </h3>
                <p className="text-sm mb-3">
                  Money in a bank earning continuous interest grows in proportion to its current value{" "}
                  <InlineMath>{`V`}</InlineMath> with rate <InlineMath>{`r`}</InlineMath>:
                </p>
                <BlockMath>{`\\frac{dV}{dt} = rV`}</BlockMath>
                <p className="text-sm text-muted-foreground">
                  Identical to the rabbit equation — only the letters changed. Mathematics reveals that two unrelated
                  systems share the same DNA.
                </p>
              </div>
            </div>

            <p className="mb-4">
              Both equations are <strong>separable</strong>. <Link to="/methods/separation-of-variables" className="text-primary hover:underline">Separating variables</Link> and integrating gives the famous exponential law:
            </p>
            <BlockMath>{`y(t) = y_0 \\, e^{rt}`}</BlockMath>
            <p className="mb-4">
              That single template — exponential growth or decay — also describes radioactive isotopes, drug
              elimination, capacitor discharge, and bacteria in a petri dish. <strong>One equation. Dozens of
              real-world systems.</strong> That economy of expression is exactly why differential equations are so
              powerful.
            </p>
            <div className="card-elevated p-6 bg-primary/5 border border-primary/20 mt-6">
              <h3 className="font-display font-semibold text-xl mb-2 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Worked example — the Verhulst (logistic) equation
              </h3>
              <p className="text-sm mb-4">
                Real populations cannot grow forever because food, space, and resources run out. In 1838 the Belgian
                mathematician <strong>Pierre-François Verhulst</strong> refined the exponential model by multiplying it
                by a "braking" factor that switches off growth as the population approaches a carrying capacity{" "}
                <InlineMath>{`K`}</InlineMath>. The result is the <strong>logistic differential equation</strong>:
              </p>
              <BlockMath>{`\\frac{dN}{dt} = rN\\!\\left(1 - \\frac{N}{K}\\right)`}</BlockMath>

              <h4 className="font-semibold mt-5 mb-2">What each parameter means</h4>
              <ul className="text-sm space-y-2 mb-4">
                <li>
                  <InlineMath>{`N(t)`}</InlineMath> — the population (or quantity) at time{" "}
                  <InlineMath>{`t`}</InlineMath>. The unknown function we want to find.
                </li>
                <li>
                  <InlineMath>{`t`}</InlineMath> — time, the independent variable (seconds, days, years…).
                </li>
                <li>
                  <InlineMath>{`r`}</InlineMath> — the <strong>intrinsic growth rate</strong> (units of 1/time). It
                  controls how fast the population grows when it is far below the carrying capacity. Large{" "}
                  <InlineMath>{`r`}</InlineMath> = explosive early growth.
                </li>
                <li>
                  <InlineMath>{`K`}</InlineMath> — the <strong>carrying capacity</strong>, the maximum sustainable
                  population the environment can support. As <InlineMath>{`N \\to K`}</InlineMath> the bracket{" "}
                  <InlineMath>{`(1 - N/K) \\to 0`}</InlineMath> and growth stops.
                </li>
                <li>
                  <InlineMath>{`N_0 = N(0)`}</InlineMath> — the <strong>initial population</strong>, the value we plug
                  in to fix the integration constant.
                </li>
              </ul>

              <h4 className="font-semibold mt-5 mb-2">Step-by-step solution</h4>
              <ol className="text-sm space-y-3 list-decimal pl-5 mb-4">
                <li>
                  <strong>Recognise the type.</strong> First-order, nonlinear, autonomous, and{" "}
                  <Link to="/methods/separation-of-variables" className="text-primary hover:underline">separable</Link>.
                </li>
                <li>
                  <strong>Separate the variables</strong> — move all <InlineMath>{`N`}</InlineMath> terms to one side:
                  <BlockMath>{`\\frac{dN}{N\\!\\left(1 - \\dfrac{N}{K}\\right)} = r\\, dt`}</BlockMath>
                </li>
                <li>
                  <strong>Partial fractions</strong> on the left:
                  <BlockMath>{`\\frac{1}{N(1 - N/K)} = \\frac{1}{N} + \\frac{1}{K - N}`}</BlockMath>
                </li>
                <li>
                  <strong>Integrate both sides</strong>:
                  <BlockMath>{`\\int\\!\\left(\\frac{1}{N} + \\frac{1}{K - N}\\right) dN = \\int r\\, dt`}</BlockMath>
                  <BlockMath>{`\\ln|N| - \\ln|K - N| = rt + C`}</BlockMath>
                </li>
                <li>
                  <strong>Combine the logarithms</strong> and exponentiate:
                  <BlockMath>{`\\ln\\!\\left|\\frac{N}{K - N}\\right| = rt + C \\;\\;\\Longrightarrow\\;\\; \\frac{N}{K - N} = A e^{rt}`}</BlockMath>
                  where <InlineMath>{`A = e^{C}`}</InlineMath> is a new constant.
                </li>
                <li>
                  <strong>Apply the initial condition</strong> <InlineMath>{`N(0) = N_0`}</InlineMath>:
                  <BlockMath>{`A = \\frac{N_0}{K - N_0}`}</BlockMath>
                </li>
                <li>
                  <strong>Solve algebraically for</strong> <InlineMath>{`N(t)`}</InlineMath>:
                </li>
              </ol>

              <p className="text-sm mb-2"><strong>Final solution (logistic / sigmoid curve):</strong></p>
              <BlockMath>{`N(t) = \\frac{K}{1 + \\left(\\dfrac{K - N_0}{N_0}\\right) e^{-rt}}`}</BlockMath>

              <h4 className="font-semibold mt-5 mb-2">How to read the answer</h4>
              <ul className="text-sm space-y-2 mb-4">
                <li>
                  <strong>Early times</strong> (<InlineMath>{`N \\ll K`}</InlineMath>): the bracket{" "}
                  <InlineMath>{`(1 - N/K) \\approx 1`}</InlineMath>, so the equation collapses to{" "}
                  <InlineMath>{`dN/dt \\approx rN`}</InlineMath> — pure exponential growth from the rabbit example
                  above.
                </li>
                <li>
                  <strong>Long times</strong> (<InlineMath>{`t \\to \\infty`}</InlineMath>): the exponential dies and{" "}
                  <InlineMath>{`N(t) \\to K`}</InlineMath>. The population saturates at the carrying capacity.
                </li>
                <li>
                  <strong>Inflection point</strong>: growth is fastest when{" "}
                  <InlineMath>{`N = K/2`}</InlineMath>, producing the characteristic S-shape (sigmoid).
                </li>
              </ul>

              <div className="rounded-md bg-background/60 border border-border p-4 text-sm">
                <strong>Numerical check.</strong> With <InlineMath>{`r = 0.5`}</InlineMath>,{" "}
                <InlineMath>{`K = 1000`}</InlineMath>, <InlineMath>{`N_0 = 10`}</InlineMath>:
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li><InlineMath>{`N(0) = 10`}</InlineMath></li>
                  <li><InlineMath>{`N(10) \\approx 599`}</InlineMath> (steepest growth near here)</li>
                  <li><InlineMath>{`N(20) \\approx 988`}</InlineMath> (approaching <InlineMath>{`K`}</InlineMath>)</li>
                  <li><InlineMath>{`N(\\infty) = 1000 = K`}</InlineMath></li>
                </ul>
              </div>

              <p className="text-sm text-muted-foreground mt-4">
                The same equation models tumour growth, the spread of rumours, technology adoption (Bass diffusion),
                and the early phase of an epidemic. For an interactive plot and more practice problems see our{" "}
                <Link to="/tutorials/logistic-growth-equation" className="text-primary hover:underline">
                  logistic growth equation tutorial
                </Link>{" "}
                or jump straight to the{" "}
                <Link to="/solvers/first-order-ode-solver" className="text-primary hover:underline">
                  first-order ODE solver
                </Link>.
              </p>
            </div>
          </Section>

          {/* 3. Why It Matters */}
          <Section id="why-matters">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">3. Why Differential Equations Matter</h2>
            <p className="mb-4">
              Algebra describes static relationships. Calculus describes instantaneous change. Differential equations
              tie the two together: they take the local rule of change calculus gives you and reconstruct the global
              behavior of the system. This is exactly the leap Newton made when he wrote{" "}
              <InlineMath>{`F = ma`}</InlineMath> — a differential equation in disguise — and used it to predict
              planetary orbits centuries before computers existed.
            </p>
            <p className="mb-4">
              In practice, <strong>differential equations</strong> appear anywhere a scientist or engineer wants to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Predict how a system evolves over time (population, epidemics, climate, stock prices).</li>
              <li>Design something that responds to inputs (control systems, autopilots, suspension, robotics).</li>
              <li>Understand spatial patterns (heat flow, wave propagation, diffusion of pollutants).</li>
              <li>Optimize a process (drug dosing, chemical reactor design, economic policy).</li>
            </ul>
            <p>
              Mastering differential equations is mastering the language in which most of the modern quantitative world
              is written. If you can read this language, the inner workings of physics, engineering, biology, and even
              modern AI become transparent rather than mysterious.
            </p>
          </Section>

          {/* 3. History */}
          <Section id="history">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">4. A Brief History</h2>
            <p className="mb-4">
              The story of differential equations begins in the 1670s with <strong>Isaac Newton</strong> and{" "}
              <strong>Gottfried Wilhelm Leibniz</strong>, who independently invented calculus and immediately used it
              to formulate the laws of motion as differential equations. Newton's <em>Principia</em> (1687) is, in
              modern language, an extended treatise on solving ODEs.
            </p>
            <p className="mb-4">
              In Chapter 2 of his 1671 <em>Method of Fluxions</em>, Newton classified the very first equations he
              tackled into <strong>three families</strong> that we still recognize today:{" "}
              <InlineMath>{`dy/dx = f(x)`}</InlineMath> (pure integration),{" "}
              <InlineMath>{`dy/dx = f(x,y)`}</InlineMath> (general first-order ODE), and the partial form{" "}
              <InlineMath>{`x_1\\,\\partial y/\\partial x_1 + x_2\\,\\partial y/\\partial x_2 = y`}</InlineMath>{" "}
              (the seed of PDEs). <strong>Jacob Bernoulli</strong> introduced his namesake equation in 1695, which
              Leibniz solved by linearization the following year.
            </p>
            <p className="mb-4">
              In the 18th century, the <strong>Bernoulli family</strong>, <strong>Leonhard Euler</strong>, and{" "}
              <strong>Joseph-Louis Lagrange</strong> systematized the subject — Euler alone introduced the
              integrating-factor method, the substitution that solves the equation now bearing Bernoulli's name, and
              the first numerical scheme (Euler's method).
            </p>
            <p className="mb-4">
              The 19th century brought partial differential equations to the foreground.{" "}
              <strong>Joseph Fourier</strong>'s 1822 work on heat conduction introduced the Fourier series; <strong>James
              Clerk Maxwell</strong>'s 1860s equations unified electricity and magnetism into four PDEs that
              still underpin every wireless device today. By the early 20th century, <strong>Henri Poincaré</strong>'s
              qualitative theory of nonlinear systems gave birth to dynamical systems and chaos theory.
            </p>
            <p>
              Today, modern numerical methods (Runge–Kutta, BDF, Radau, finite elements), symbolic computer algebra
              systems, and even neural-network–based solvers continue the same 350-year-old quest: to read the equations
              of nature accurately enough to predict the future.
            </p>
          </Section>

          {/* 4. Classification */}
          <Section id="classification">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">5. Classification of Differential Equations</h2>
            <p className="mb-4">
              Before solving a differential equation, you must classify it. Classification tells you which method will
              work and which will fail. There are four classification axes that matter most.
            </p>

            <figure className="my-6 rounded-xl overflow-hidden border border-border">
              <img
                src={classificationImage}
                alt="Classification chart showing types of differential equations: ODE versus PDE branching into first-order, second-order, linear and nonlinear categories"
                width={1920}
                height={1080}
                loading="lazy"
                className="w-full h-auto"
              />
              <figcaption className="text-xs text-muted-foreground text-center py-2 bg-muted/20">
                Differential equations are classified by independent variables (ODE vs PDE), order, linearity, and homogeneity.
              </figcaption>
            </figure>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">5.1 ODE vs PDE</h3>
            <p className="mb-4">
              An <strong>ordinary differential equation (ODE)</strong> involves derivatives with respect to a single
              independent variable — usually time or one space coordinate. A <strong>partial differential equation
              (PDE)</strong> involves partial derivatives with respect to two or more independent variables.
            </p>
            <BlockMath>{`\\text{ODE: } \\frac{dy}{dt} + 2y = e^{-t} \\quad\\quad \\text{PDE: } \\frac{\\partial u}{\\partial t} = k\\frac{\\partial^2 u}{\\partial x^2}`}</BlockMath>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">5.2 Order</h3>
            <p className="mb-4">
              The <strong>order</strong> of a differential equation is the order of the highest derivative that
              appears. <InlineMath>{`y' + y = 0`}</InlineMath> is first-order;{" "}
              <InlineMath>{`y'' - 3y' + 2y = 0`}</InlineMath> is second-order; the Korteweg–de Vries soliton equation
              is third-order. Most physical laws written from scratch are second-order, because Newton's law involves
              acceleration (the second derivative of position).
            </p>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">5.3 Degree (don't confuse with order!)</h3>
            <p className="mb-4">
              The <strong>degree</strong> of a differential equation is the exponent of its highest-order derivative,
              <em> after</em> the equation has been rationalized (cleared of radicals and fractions involving
              derivatives). Order tells you <em>which</em> derivative is highest; degree tells you{" "}
              <em>to what power</em> it is raised.
            </p>
            <BlockMath>{`\\left(\\frac{dy}{dx}\\right)^2 + y = 5x^2 \\quad\\Rightarrow\\quad \\text{First Order, Second Degree}`}</BlockMath>
            <BlockMath>{`\\frac{d^3y}{dx^3} + \\left(\\frac{dy}{dx}\\right)^2 + y = 5x^2 \\quad\\Rightarrow\\quad \\text{Third Order, First Degree}`}</BlockMath>
            <p className="mb-4">
              In the second example the <InlineMath>{`(y')^2`}</InlineMath> does not affect the degree because it is
              not the <em>highest</em> derivative. A textbook will normally describe an equation as{" "}
              <em>"nth-order, mth-degree, ordinary/partial, linear/nonlinear"</em> — that one sentence usually picks
              the solving method for you.
            </p>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">5.4 Linear vs Nonlinear</h3>
            <p className="mb-4">
              A differential equation is <strong>linear</strong> if the unknown function and its derivatives appear
              only to the first power and never multiplied together. The general nth-order linear ODE looks like:
            </p>
            <BlockMath>{`a_n(x)\\,y^{(n)} + \\dots + a_1(x)\\,y' + a_0(x)\\,y = g(x)`}</BlockMath>
            <p className="mb-4">
              Anything else — terms like <InlineMath>{`y \\cdot y'`}</InlineMath>, <InlineMath>{`(y')^2`}</InlineMath>,{" "}
              <InlineMath>{`\\sin(y)`}</InlineMath>, or <InlineMath>{`y^3`}</InlineMath> — makes the equation
              nonlinear. Linear equations enjoy the <strong>superposition principle</strong>: if{" "}
              <InlineMath>{`y_1`}</InlineMath> and <InlineMath>{`y_2`}</InlineMath> are solutions, so is any linear
              combination. Nonlinear equations rarely behave this nicely and often produce dramatic phenomena like
              chaos, solitons, and finite-time blowup.
            </p>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">5.5 Homogeneous vs Nonhomogeneous</h3>
            <p className="mb-4">
              A linear equation is <strong>homogeneous</strong> when the right-hand side <InlineMath>{`g(x)`}</InlineMath>{" "}
              is zero, and <strong>nonhomogeneous</strong> otherwise. The general solution of a nonhomogeneous linear
              equation has the structure <InlineMath>{`y = y_c + y_p`}</InlineMath>, where{" "}
              <InlineMath>{`y_c`}</InlineMath> is the complementary (homogeneous) solution and{" "}
              <InlineMath>{`y_p`}</InlineMath> is any particular solution. This decomposition is the backbone of nearly
              every closed-form solving technique you will learn.
            </p>

            <div className="card-elevated p-4 mt-6 bg-amber-500/5 border border-amber-500/20">
              <p className="text-sm">
                <AlertTriangle className="inline h-4 w-4 text-amber-500 mr-1" />
                <strong>Don't confuse with a difference equation.</strong> A <em>differential</em> equation involves
                derivatives (continuous change). A <em>difference</em> equation, like{" "}
                <InlineMath>{`a_{n+1} = 2a_n + 1`}</InlineMath>, relates terms of a discrete sequence. They are
                cousins, not the same animal.
              </p>
            </div>
          </Section>

          {/* 6. Solutions: types */}
          <Section id="solutions">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">6. Solutions: General, Particular, Implicit, Singular</h2>
            <p className="mb-4">
              The word "solution" hides several distinct ideas. Knowing the difference saves a lot of confusion.
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>General solution</strong> — contains arbitrary constants (one per order). For{" "}
                <InlineMath>{`y' = 2x`}</InlineMath> the general solution is{" "}
                <InlineMath>{`y = x^2 + C`}</InlineMath>: an entire family of parabolas.
              </li>
              <li>
                <strong>Particular solution</strong> — obtained by applying initial or boundary conditions to fix the
                constants. With <InlineMath>{`y(0) = 3`}</InlineMath> we get the unique curve{" "}
                <InlineMath>{`y = x^2 + 3`}</InlineMath>.
              </li>
              <li>
                <strong>Explicit vs implicit</strong> — an explicit solution gives <InlineMath>{`y`}</InlineMath> as a
                clean function of <InlineMath>{`x`}</InlineMath>. An implicit one ties them together via a relation
                like <InlineMath>{`F(x,y) = C`}</InlineMath> — typical for exact equations.
              </li>
              <li>
                <strong>Singular solution</strong> — an extra solution that cannot be obtained from the general one by
                any choice of constant. Clairaut's equation famously produces these as envelopes of the family.
              </li>
              <li>
                <strong>Trivial solution</strong> — usually <InlineMath>{`y \\equiv 0`}</InlineMath>. Every linear
                homogeneous equation has it; the interesting question is whether non-trivial ones exist.
              </li>
            </ul>
          </Section>

          {/* 7. Existence & uniqueness */}
          <Section id="existence">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">7. Existence, Uniqueness &amp; Well-Posedness</h2>
            <p className="mb-4">
              Before solving, it is worth asking: <em>does a solution even exist? is it unique?</em> The classical
              answer is the <strong>Picard–Lindelöf theorem</strong>:
            </p>
            <div className="card-elevated p-5 my-4 bg-primary/5 border border-primary/20">
              <p className="text-sm">
                <strong>Theorem (Picard–Lindelöf, 1890).</strong> If{" "}
                <InlineMath>{`f(x,y)`}</InlineMath> and its partial derivative{" "}
                <InlineMath>{`\\partial f/\\partial y`}</InlineMath> are continuous in a rectangle around{" "}
                <InlineMath>{`(x_0, y_0)`}</InlineMath>, then the initial value problem{" "}
                <InlineMath>{`y' = f(x,y),\\ y(x_0) = y_0`}</InlineMath> has a <strong>unique</strong> solution on
                some open interval containing <InlineMath>{`x_0`}</InlineMath>.
              </p>
            </div>
            <p className="mb-4">
              For boundary value problems and PDEs the relevant notion is <strong>well-posedness</strong> in the sense
              of <em>Hadamard</em>: a problem is well-posed when (1) a solution exists, (2) it is unique, and (3) it
              depends continuously on the data. The Laplace equation with Dirichlet boundary conditions is well-posed;
              the same equation with Cauchy data is famously <em>ill-posed</em> — small changes in the data can blow
              up the solution.
            </p>
            <p>
              In practice, well-posedness is what lets us trust a numerical solver. If the underlying problem is
              ill-posed, no algorithm — symbolic or numerical — can rescue it without regularization.
            </p>
          </Section>

          {/* 5. First-Order ODEs */}
          <Section id="first-order">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">8. First-Order ODEs and How to Solve Them</h2>
            <p className="mb-4">
              First-order ODEs have the general form <InlineMath>{`\\frac{dy}{dx} = f(x, y)`}</InlineMath>. They form
              the natural starting point because every higher-order equation can be re-expressed as a system of
              first-order equations. There is a clear "ladder" of methods to climb.
            </p>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">5.1 Separable Equations</h3>
            <p className="mb-4">
              An equation is <strong>separable</strong> when it can be rearranged as{" "}
              <InlineMath>{`g(y)\\,dy = h(x)\\,dx`}</InlineMath>. Then you simply integrate both sides. The classic
              example is exponential growth/decay:
            </p>
            <BlockMath>{`\\frac{dy}{dx} = ky \\;\\Rightarrow\\; \\int \\frac{dy}{y} = \\int k\\,dx \\;\\Rightarrow\\; y = Ce^{kx}`}</BlockMath>
            <p className="mb-4">
              <Link to="/methods/separation-of-variables" className="text-primary hover:underline">
                Separation of variables
              </Link>{" "}
              is the first method to try on any first-order ODE — it succeeds far more often than students expect.
            </p>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">5.2 Linear First-Order: The Integrating Factor</h3>
            <p className="mb-4">
              Any first-order linear ODE can be written{" "}
              <InlineMath>{`y' + P(x)y = Q(x)`}</InlineMath>. Multiplying both sides by the{" "}
              <strong>integrating factor</strong> <InlineMath>{`\\mu(x) = e^{\\int P(x)\\,dx}`}</InlineMath> turns the
              left side into the perfect derivative <InlineMath>{`(\\mu y)'`}</InlineMath>, after which a single
              integration finishes the job:
            </p>
            <BlockMath>{`y(x) = \\frac{1}{\\mu(x)}\\left[\\int \\mu(x)Q(x)\\,dx + C\\right]`}</BlockMath>
            <p className="mb-4">
              Try it instantly with our{" "}
              <Link to="/calculators/integrating-factor-calculator" className="text-primary hover:underline">
                integrating factor calculator
              </Link>{" "}
              or the dedicated{" "}
              <Link to="/solvers/first-order-ode-solver" className="text-primary hover:underline">
                first-order ODE solver
              </Link>.
            </p>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">5.3 Exact Equations</h3>
            <p className="mb-4">
              An equation <InlineMath>{`M(x,y)\\,dx + N(x,y)\\,dy = 0`}</InlineMath> is{" "}
              <strong>exact</strong> when <InlineMath>{`\\partial M/\\partial y = \\partial N/\\partial x`}</InlineMath>.
              The solution then comes from constructing a potential function{" "}
              <InlineMath>{`F(x,y)`}</InlineMath> with <InlineMath>{`F_x = M`}</InlineMath> and{" "}
              <InlineMath>{`F_y = N`}</InlineMath>; the implicit solution is{" "}
              <InlineMath>{`F(x,y) = C`}</InlineMath>.
            </p>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">5.4 Bernoulli & Riccati</h3>
            <p className="mb-4">
              The <strong>Bernoulli equation</strong> <InlineMath>{`y' + P(x)y = Q(x)y^n`}</InlineMath> reduces to
              linear form via the substitution <InlineMath>{`v = y^{1-n}`}</InlineMath>. Use our{" "}
              <Link to="/calculators/bernoulli-equation-calculator" className="text-primary hover:underline">
                Bernoulli equation calculator
              </Link>{" "}
              to see the substitution applied step by step. The <strong>Riccati equation</strong>{" "}
              <InlineMath>{`y' = q_0 + q_1 y + q_2 y^2`}</InlineMath> can be linearized to a second-order linear ODE
              once one particular solution is known.
            </p>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">5.5 Worked Example: Newton's Law of Cooling</h3>
            <p className="mb-4">
              Newton's law of cooling states that the rate at which an object's temperature changes is proportional to
              the difference between its temperature and the surrounding ambient temperature. Mathematically:
            </p>
            <BlockMath>{`\\frac{dT}{dt} = -k\\bigl(T - T_a\\bigr)`}</BlockMath>
            <p className="mb-4">
              This is a first-order linear ODE — and also separable. Separating variables and integrating:
            </p>
            <BlockMath>{`\\int \\frac{dT}{T - T_a} = -\\int k\\,dt \\;\\Longrightarrow\\; \\ln|T - T_a| = -kt + C`}</BlockMath>
            <p className="mb-4">
              Exponentiating gives the general solution{" "}
              <InlineMath>{`T(t) = T_a + (T_0 - T_a) e^{-kt}`}</InlineMath>, where{" "}
              <InlineMath>{`T_0 = T(0)`}</InlineMath> is the initial temperature. The temperature decays exponentially
              toward the ambient value <InlineMath>{`T_a`}</InlineMath>. This same template — exponential approach to
              equilibrium — describes RC-circuit charging, drug elimination, mortgage payoff, and dozens of other real
              systems. Mastering one first-order ODE unlocks all of them.
            </p>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">5.6 Initial Value vs Boundary Value Problems</h3>
            <p className="mb-4">
              When you supply the value of <InlineMath>{`y`}</InlineMath> (and possibly its derivatives) at a single
              point, you have an <strong>initial value problem (IVP)</strong>. Under mild continuity assumptions the
              Picard–Lindelöf theorem guarantees a unique solution exists in some neighborhood. When values are given
              at two different points instead — say <InlineMath>{`y(0) = 0`}</InlineMath> and{" "}
              <InlineMath>{`y(L) = 0`}</InlineMath> — you have a <strong>boundary value problem (BVP)</strong>, which
              behaves very differently: solutions may be unique, may not exist at all, or may exist only for special
              "eigenvalues" of a parameter. BVPs are the gateway to Sturm–Liouville theory and quantum mechanics.
            </p>
          </Section>

          {/* 6. Second-order */}
          <Section id="second-order">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">9. Second-Order Linear ODEs</h2>
            <p className="mb-4">
              Second-order linear ODEs are the workhorses of physics — every oscillator, every RLC circuit, every
              vibrating beam ultimately reduces to one. The general form is:
            </p>
            <BlockMath>{`a y'' + b y' + c y = g(x)`}</BlockMath>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">6.1 Homogeneous Case (Characteristic Equation)</h3>
            <p className="mb-4">
              For <InlineMath>{`g(x) = 0`}</InlineMath> with constant coefficients, substitute{" "}
              <InlineMath>{`y = e^{rx}`}</InlineMath> to obtain the <strong>characteristic equation</strong>{" "}
              <InlineMath>{`ar^2 + br + c = 0`}</InlineMath>. The roots determine the solution shape:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li><strong>Two real distinct roots</strong> <InlineMath>{`r_1, r_2`}</InlineMath>: <InlineMath>{`y = C_1 e^{r_1 x} + C_2 e^{r_2 x}`}</InlineMath> — overdamped behavior.</li>
              <li><strong>Repeated real root</strong> <InlineMath>{`r`}</InlineMath>: <InlineMath>{`y = (C_1 + C_2 x)e^{rx}`}</InlineMath> — critically damped.</li>
              <li><strong>Complex roots</strong> <InlineMath>{`\\alpha \\pm \\beta i`}</InlineMath>: <InlineMath>{`y = e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)`}</InlineMath> — oscillatory, possibly damped.</li>
            </ul>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">6.2 Nonhomogeneous Case</h3>
            <p className="mb-4">
              For <InlineMath>{`g(x) \\ne 0`}</InlineMath>, find a particular solution{" "}
              <InlineMath>{`y_p`}</InlineMath> using either{" "}
              <Link to="/tutorials/undetermined-coefficients" className="text-primary hover:underline">
                undetermined coefficients
              </Link>{" "}
              (when <InlineMath>{`g(x)`}</InlineMath> is a polynomial, exponential, sine, cosine, or product thereof)
              or{" "}
              <Link to="/tutorials/variation-of-parameters" className="text-primary hover:underline">
                variation of parameters
              </Link>{" "}
              (universal but more computational). The full solution is{" "}
              <InlineMath>{`y = y_c + y_p`}</InlineMath>.
            </p>

            <p>
              Need this solved instantly? Our{" "}
              <Link to="/solvers/second-order-ode-solver" className="text-primary hover:underline">
                second-order ODE solver
              </Link>{" "}
              handles all three discriminant cases automatically and shows the full derivation.
            </p>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">6.3 Worked Example: The Damped Harmonic Oscillator</h3>
            <p className="mb-4">
              A mass on a spring with damping satisfies{" "}
              <InlineMath>{`m\\ddot x + c\\dot x + kx = 0`}</InlineMath>. The characteristic equation is{" "}
              <InlineMath>{`mr^2 + cr + k = 0`}</InlineMath>, and the discriminant{" "}
              <InlineMath>{`\\Delta = c^2 - 4mk`}</InlineMath> determines the regime: <strong>overdamped</strong>{" "}
              (Δ &gt; 0, two real roots, slow return to equilibrium without oscillation), <strong>critically
              damped</strong> (Δ = 0, fastest non-oscillatory return), or <strong>underdamped</strong> (Δ &lt; 0,
              decaying oscillations). Engineers tune car suspensions and door closers right at the critical-damping
              boundary — fast and smooth, no bounce. The <em>same</em> mathematics governs RLC circuits with{" "}
              <InlineMath>{`L \\leftrightarrow m`}</InlineMath>, <InlineMath>{`R \\leftrightarrow c`}</InlineMath>,{" "}
              <InlineMath>{`1/C \\leftrightarrow k`}</InlineMath>. This kind of cross-domain analogy is exactly why
              learning differential equations pays off across every quantitative field.
            </p>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">6.4 Reduction of Order &amp; Cauchy–Euler Equations</h3>
            <p className="mb-4">
              When one solution <InlineMath>{`y_1`}</InlineMath> of a linear second-order homogeneous ODE is known,{" "}
              <Link to="/solvers/reduction-of-order-solver" className="text-primary hover:underline">reduction of order</Link>{" "}
              produces the second linearly independent solution. The <strong>Cauchy–Euler equation</strong>{" "}
              <InlineMath>{`x^2 y'' + bx y' + cy = 0`}</InlineMath> looks intimidating but yields immediately to the
              substitution <InlineMath>{`y = x^r`}</InlineMath>, reducing it to an algebraic equation for{" "}
              <InlineMath>{`r`}</InlineMath>. Many textbook "tricky" ODEs are actually just disguised members of one of
              these families.
            </p>
          </Section>

          {/* 7. Higher Order & Systems */}
          <Section id="higher-order">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">10. Higher-Order and Systems of ODEs</h2>
            <p className="mb-4">
              An nth-order linear ODE with constant coefficients is solved exactly the same way as the second-order
              case: write the characteristic polynomial, find its n roots, and assemble the general solution from
              exponentials, polynomials-times-exponentials, and damped sines/cosines.
            </p>
            <p className="mb-4">
              A <strong>system</strong> of first-order linear ODEs <InlineMath>{`\\mathbf{x}' = A\\mathbf{x}`}</InlineMath>{" "}
              is solved by finding the eigenvalues and eigenvectors of the matrix{" "}
              <InlineMath>{`A`}</InlineMath>. Each eigenvalue contributes a mode{" "}
              <InlineMath>{`e^{\\lambda t}\\mathbf{v}`}</InlineMath>; complex eigenvalues give rotating spirals; real
              ones give exponential nodes or saddles. Visualize the geometry on our{" "}
              <Link to="/solvers/systems-of-de-solver" className="text-primary hover:underline">
                systems of differential equations solver
              </Link>{" "}
              with built-in phase portraits.
            </p>
            <p>
              Any higher-order ODE can be converted into a first-order system by introducing new variables for each
              derivative — this trick is the foundation of every modern numerical solver.
            </p>
          </Section>

          {/* 8. PDEs */}
          <Section id="pde">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">11. Partial Differential Equations (PDEs)</h2>
            <p className="mb-4">
              Partial differential equations describe quantities that vary in both space and time. The three classical
              "canonical" PDEs cover an enormous range of physics:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li><strong>Heat (parabolic):</strong> <InlineMath>{`u_t = k u_{xx}`}</InlineMath> — diffusion of temperature, concentration, probability.</li>
              <li><strong>Wave (hyperbolic):</strong> <InlineMath>{`u_{tt} = c^2 u_{xx}`}</InlineMath> — sound, light, vibrating strings, water waves.</li>
              <li><strong>Laplace/Poisson (elliptic):</strong> <InlineMath>{`u_{xx} + u_{yy} = 0`}</InlineMath> — steady-state temperature, electric potential, ideal fluid flow.</li>
            </ul>
            <p className="mb-4">
              The dominant solving technique for linear PDEs on simple domains is{" "}
              <strong>separation of variables</strong>: assume{" "}
              <InlineMath>{`u(x,t) = X(x)T(t)`}</InlineMath>, separate, and obtain two ODEs whose solutions are
              recombined as Fourier series matching the boundary conditions. For more general problems,{" "}
              <Link to="/solvers/partial-differential-equation-solver" className="text-primary hover:underline">
                our PDE solver
              </Link>{" "}
              walks through the separation, eigenvalue problem, and series construction step by step.
            </p>
          </Section>

          {/* 9. Transforms */}
          <Section id="transforms">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">12. Laplace, Fourier and Series Methods</h2>
            <p className="mb-4">
              When direct integration fails, transform the problem into a setting where it becomes algebraic.
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong>Laplace transform:</strong> turns linear ODEs with initial conditions into algebraic equations
                in the variable <InlineMath>{`s`}</InlineMath>. Especially powerful for piecewise forcing functions
                like step inputs and impulses. See the{" "}
                <Link to="/tutorials/laplace-transform-tutorial" className="text-primary hover:underline">
                  Laplace transform tutorial
                </Link>.
              </li>
              <li>
                <strong>Fourier series &amp; transform:</strong> express any periodic (or square-integrable) function
                as a sum (or integral) of sines and cosines. Indispensable for PDEs and signal processing.
              </li>
              <li>
                <strong>Power series &amp; Frobenius method:</strong> when coefficients vary, expand{" "}
                <InlineMath>{`y(x) = \\sum a_n x^n`}</InlineMath> and solve recurrence relations. This is how Bessel,
                Legendre, and hypergeometric functions are born — see our{" "}
                <Link to="/tutorials/power-series-method" className="text-primary hover:underline">
                  power series method tutorial
                </Link>.
              </li>
            </ul>
          </Section>

          {/* 10. Numerical */}
          <Section id="numerical">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">13. Numerical Methods</h2>
            <p className="mb-4">
              The brutal truth of differential equations is that <em>most</em> have no closed-form solution. Numerical
              methods turn the equation into a sequence of small algebraic steps a computer can crunch.
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                <strong><Link to="/calculators/euler-method-calculator" className="text-primary hover:underline">Euler's method</Link></strong> — the simplest scheme; great for intuition, weak for accuracy.
              </li>
              <li>
                <strong>Runge–Kutta (RK4 and adaptive RK45):</strong> the workhorse of nearly every modern simulation
                — fourth- and fifth-order accurate per step with automatic step-size control.
              </li>
              <li>
                <strong>Implicit methods (BDF, Radau):</strong> required for <em>stiff</em> equations like chemical
                kinetics where time scales differ by many orders of magnitude.
              </li>
            </ul>
            <p>
              Our calculator's engine ships with adaptive RK45, dense output interpolation, and an automatic stiffness
              detector that switches to BDF2 the moment it sees rejected steps — the same hybrid strategy used by
              Mathematica, MATLAB, and SciPy.
            </p>

            <figure className="my-6 rounded-xl overflow-hidden border border-border">
              <img
                src={slopeFieldImage}
                alt="Slope field of a first-order differential equation with cyan solution curves flowing through a dense grid of blue direction arrows"
                width={1920}
                height={1080}
                loading="lazy"
                className="w-full h-auto"
              />
              <figcaption className="text-xs text-muted-foreground text-center py-2 bg-muted/20">
                A slope field reveals the qualitative behavior of any first-order differential equation — even when no closed form exists.
              </figcaption>
            </figure>
          </Section>

          {/* 14. Special types */}
          <Section id="special-types">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">14. Special Types: Stochastic, Delay &amp; DAEs</h2>
            <p className="mb-4">
              Beyond the standard ODE/PDE division, several specialized families show up in modern modeling. They use
              the same vocabulary but require their own toolkits.
            </p>
            <div className="grid md:grid-cols-3 gap-4 my-4">
              <div className="card-elevated p-4">
                <h3 className="font-display font-semibold mb-2">Stochastic DEs (SDEs)</h3>
                <p className="text-sm text-muted-foreground">
                  Add random noise: <InlineMath>{`dX_t = \\mu\\,dt + \\sigma\\,dW_t`}</InlineMath>. The Black–Scholes
                  option-pricing PDE is derived from one. Solved with Itô calculus and Euler–Maruyama numerics.
                </p>
              </div>
              <div className="card-elevated p-4">
                <h3 className="font-display font-semibold mb-2">Delay DEs (DDEs)</h3>
                <p className="text-sm text-muted-foreground">
                  The derivative depends on the function's <em>past</em>:{" "}
                  <InlineMath>{`y'(t) = f(t, y(t), y(t - \\tau))`}</InlineMath>. Common in epidemiology (incubation
                  period) and control systems with feedback delay.
                </p>
              </div>
              <div className="card-elevated p-4">
                <h3 className="font-display font-semibold mb-2">Differential-Algebraic (DAEs)</h3>
                <p className="text-sm text-muted-foreground">
                  Mix ODEs with algebraic constraints (no derivative). They model circuits, multi-body mechanics, and
                  chemical-process flowsheets. Solved with implicit BDF or Radau methods.
                </p>
              </div>
            </div>
            <p>
              Other specialized cousins: <strong>integro-differential equations</strong> (mix derivatives with
              integrals — used in viscoelasticity), <strong>fractional differential equations</strong> (derivatives of
              non-integer order — anomalous diffusion), and <strong>functional differential equations</strong>{" "}
              generalizing DDEs to arbitrary functionals.
            </p>
          </Section>

          {/* 15. Software comparison */}
          <Section id="software">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">15. CAS Software Compared (Mathematica, SymPy, Maple…)</h2>
            <p className="mb-4">
              When you need a symbolic answer fast, every major Computer Algebra System has a single command for
              differential equations. Here is the cheat sheet:
            </p>
            <div className="overflow-x-auto card-elevated">
              <table className="w-full text-sm">
                <thead className="bg-muted">
                  <tr>
                    <th className="text-left p-3 border-b border-border font-semibold">System</th>
                    <th className="text-left p-3 border-b border-border font-semibold">Command</th>
                    <th className="text-left p-3 border-b border-border font-semibold">Strength</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="p-3 border-b border-border font-medium">Mathematica</td><td className="p-3 border-b border-border"><code>DSolve[]</code></td><td className="p-3 border-b border-border text-muted-foreground">Best symbolic coverage; handles many PDEs.</td></tr>
                  <tr><td className="p-3 border-b border-border font-medium">Maple</td><td className="p-3 border-b border-border"><code>dsolve</code></td><td className="p-3 border-b border-border text-muted-foreground">Strong on ODE classification &amp; integral transforms.</td></tr>
                  <tr><td className="p-3 border-b border-border font-medium">SymPy (Python)</td><td className="p-3 border-b border-border"><code>sympy.solvers.ode.dsolve()</code></td><td className="p-3 border-b border-border text-muted-foreground">Free, open source, scriptable.</td></tr>
                  <tr><td className="p-3 border-b border-border font-medium">Maxima</td><td className="p-3 border-b border-border"><code>ode2(eq, y, x)</code></td><td className="p-3 border-b border-border text-muted-foreground">Free GPL CAS rooted in DOE Macsyma.</td></tr>
                  <tr><td className="p-3 border-b border-border font-medium">SageMath</td><td className="p-3 border-b border-border"><code>desolve()</code></td><td className="p-3 border-b border-border text-muted-foreground">Wraps Maxima/SymPy under one Python API.</td></tr>
                  <tr><td className="p-3 border-b border-border font-medium">MATLAB</td><td className="p-3 border-b border-border"><code>dsolve</code> / <code>ode45</code></td><td className="p-3 border-b border-border text-muted-foreground">Industry standard for engineering numerics.</td></tr>
                  <tr><td className="p-3 font-medium text-primary">DiffCalculator.com</td><td className="p-3"><Link to="/" className="text-primary hover:underline">Web calculator</Link></td><td className="p-3 text-muted-foreground">Free, browser-based, step-by-step output, no install.</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Our in-browser engine combines a CAS-first symbolic core (mathjs + Algebrite) with adaptive RK45 and
              BDF2 numerical fallbacks — the same hybrid strategy these professional systems use under the hood.
            </p>
          </Section>

          {/* 16. Applications */}
          <Section id="applications">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">16. Real-World Applications</h2>

            <figure className="my-6 rounded-xl overflow-hidden border border-border">
              <img
                src={applicationsImage}
                alt="Real-world applications of differential equations: pendulum motion, population growth curve, RLC electrical circuit, and heat diffusion gradient"
                width={1920}
                height={1080}
                loading="lazy"
                className="w-full h-auto"
              />
              <figcaption className="text-xs text-muted-foreground text-center py-2 bg-muted/20">
                Differential equations describe almost every dynamic system in science and engineering.
              </figcaption>
            </figure>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">11.1 Physics &amp; Engineering</h3>
            <p className="mb-4">
              Newton's second law, Maxwell's equations, the Schrödinger equation, the Navier–Stokes equations of fluid
              flow, and the Einstein field equations of general relativity are all differential equations. RLC circuits
              satisfy <InlineMath>{`L\\ddot q + R\\dot q + q/C = E(t)`}</InlineMath>, identical in form to the
              spring-mass-damper system — a beautiful example of mathematics revealing deep structural unity in nature.
            </p>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">11.2 Biology &amp; Medicine</h3>
            <p className="mb-4">
              The <Link to="/tutorials/logistic-growth-equation" className="text-primary hover:underline">logistic
              growth equation</Link>, SIR epidemic models, Hodgkin–Huxley neural firing equations, and pharmacokinetic
              compartment models all use ODEs to describe how populations, infections, neural impulses, and drug
              concentrations evolve.
            </p>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">11.3 Economics &amp; Finance</h3>
            <p className="mb-4">
              The Solow growth model, the Black–Scholes option-pricing PDE, and most continuous-time macroeconomic
              models depend on differential equations. Black–Scholes alone underpins a multi-trillion-dollar derivatives
              industry.
            </p>

            <h3 className="text-xl font-display font-semibold mt-6 mb-2">11.4 Modern Machine Learning</h3>
            <p>
              Even cutting-edge AI loops back to differential equations: <strong>neural ODEs</strong> treat deep
              networks as continuous-depth dynamical systems, and diffusion models — the technology behind modern image
              generators — are literally solving stochastic differential equations to turn noise into pictures.
            </p>
          </Section>

          {/* 12. Mistakes & Tips */}
          <Section id="mistakes">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">17. Common Mistakes &amp; Pro Tips</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="card-elevated p-5 border-l-4 border-destructive">
                <h3 className="font-display font-semibold flex items-center gap-2 mb-3">
                  <AlertTriangle className="h-4 w-4 text-destructive" /> Common mistakes
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Forgetting the constant of integration <InlineMath>{`+C`}</InlineMath> on the general solution.</li>
                  <li>Confusing order with degree — order is the highest derivative; degree is the highest power of that derivative.</li>
                  <li>Calling <InlineMath>{`y \\cdot y'`}</InlineMath> linear because each piece is first-degree — the product makes it nonlinear.</li>
                  <li>Applying superposition to a nonlinear equation — it does not hold.</li>
                  <li>Ignoring the domain of validity: solutions can blow up in finite time (e.g. <InlineMath>{`y' = y^2`}</InlineMath>).</li>
                  <li>Plugging initial conditions into the particular solution before adding the complementary part.</li>
                </ul>
              </div>

              <div className="card-elevated p-5 border-l-4 border-primary">
                <h3 className="font-display font-semibold flex items-center gap-2 mb-3">
                  <Lightbulb className="h-4 w-4 text-primary" /> Pro tips
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Always classify first — order, linearity, and type decide the method.</li>
                  <li>For first-order: try separable → exact → integrating factor → Bernoulli → numerical, in that order.</li>
                  <li>Sketch the slope field early — even nonlinear ODEs reveal their behavior visually.</li>
                  <li>Verify by substitution: differentiate your candidate solution and plug it back in.</li>
                  <li>Use Laplace transforms whenever the forcing is piecewise or impulsive.</li>
                  <li>Check units throughout — dimensional analysis catches algebra slips instantly.</li>
                </ul>
              </div>
            </div>
          </Section>

          {/* 18. Glossary */}
          <Section id="glossary">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">18. Glossary of Key Terms</h2>
            <p className="mb-4 text-muted-foreground">
              Quick definitions for every term that appears in this guide. Bookmark this section as your cheat sheet.
            </p>
            <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {[
                ["ODE", "Ordinary Differential Equation — one independent variable."],
                ["PDE", "Partial Differential Equation — two or more independent variables."],
                ["Order", "The order of the highest derivative in the equation."],
                ["Degree", "Power of the highest-order derivative once rationalized."],
                ["Linear", "Unknown function and its derivatives appear only to the first power, never multiplied."],
                ["Homogeneous", "The right-hand side equals zero (linear case)."],
                ["IVP", "Initial Value Problem — conditions given at one point."],
                ["BVP", "Boundary Value Problem — conditions given at two or more points."],
                ["General solution", "Family of solutions containing arbitrary constants."],
                ["Particular solution", "A specific member selected by initial/boundary data."],
                ["Integrating factor", "Function μ(x) that turns a linear ODE into an exact derivative."],
                ["Characteristic equation", "Algebraic equation obtained by substituting y = e^{rx} into a constant-coefficient linear ODE."],
                ["Wronskian", "Determinant used to test linear independence of solutions."],
                ["Slope field", "Visualization of dy/dx = f(x,y) showing the direction the solution travels at each point."],
                ["Phase portrait", "Plot of trajectories in the state plane for an autonomous system."],
                ["Stiff equation", "Equation whose solution components evolve on widely different time scales."],
                ["Laplace transform", "Integral transform converting linear ODEs into algebraic equations in s."],
                ["Fourier series", "Representation of a periodic function as a sum of sines and cosines."],
                ["Picard–Lindelöf", "Theorem guaranteeing existence and uniqueness of solutions to IVPs under mild smoothness."],
                ["Well-posed problem", "Hadamard's three conditions: existence, uniqueness, and continuous dependence on data."],
                ["Autonomous", "Equation whose right-hand side does not depend explicitly on the independent variable."],
                ["Equilibrium", "A constant solution where dy/dt = 0."],
              ].map(([term, def]) => (
                <div key={term} className="border-l-2 border-primary/30 pl-3">
                  <dt className="font-display font-semibold text-foreground">{term}</dt>
                  <dd className="text-muted-foreground">{def}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-muted-foreground">
              Looking for more? See the full <Link to="/glossary" className="text-primary hover:underline">site glossary</Link> for hundreds of math terms.
            </p>
          </Section>

          {/* 19. Tools */}
          <Section id="tools">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">19. Tools, Calculators &amp; Next Steps</h2>
            <p className="mb-4">
              Reading is one thing — solving is another. Use these free, step-by-step tools to put what you've learned
              into practice immediately:
            </p>

            <div className="grid sm:grid-cols-2 gap-3 my-6">
              {[
                { href: "/", label: "Differential Equation Calculator", desc: "All-in-one solver — first/second order, systems, PDEs." },
                { href: "/solvers/first-order-ode-solver", label: "First-Order ODE Solver", desc: "Separable, linear, exact, Bernoulli — auto-detected." },
                { href: "/solvers/second-order-ode-solver", label: "Second-Order ODE Solver", desc: "Characteristic equation + nonhomogeneous methods." },
                { href: "/solvers/initial-value-problem-solver", label: "Initial Value Problem Solver", desc: "Apply y(x₀) = y₀ and get the particular solution." },
                { href: "/solvers/systems-of-de-solver", label: "Systems of DE Solver", desc: "Eigenvalue solutions + phase portraits." },
                { href: "/solvers/partial-differential-equation-solver", label: "PDE Solver", desc: "Heat, wave, and Laplace equations by separation of variables." },
                { href: "/calculators/euler-method-calculator", label: "Euler Method Calculator", desc: "Numerical step-by-step approximation." },
                { href: "/calculators/integrating-factor-calculator", label: "Integrating Factor Calculator", desc: "Linear first-order equations, fully shown." },
              ].map((t) => (
                <Link
                  key={t.href}
                  to={t.href}
                  className="card-elevated-hover p-4 flex flex-col group"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Calculator className="h-4 w-4 text-primary" />
                    <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">{t.label}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{t.desc}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary">
                    Open tool <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>

            <p className="mb-4">
              Want a deeper conceptual track? Continue with these tutorials:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 mb-4">
              <li><Link to="/tutorials/introduction-to-differential-equations" className="text-primary hover:underline">Introduction to Differential Equations</Link></li>
              <li><Link to="/methods/separation-of-variables" className="text-primary hover:underline">Separation of Variables</Link></li>
              <li><Link to="/tutorials/laplace-transform-tutorial" className="text-primary hover:underline">Laplace Transform Tutorial</Link></li>
              <li><Link to="/tutorials/power-series-method" className="text-primary hover:underline">Power Series Method</Link></li>
              <li><Link to="/tutorials/slope-fields-tutorial" className="text-primary hover:underline">Slope Fields Tutorial</Link></li>
              <li><Link to="/tutorials/logistic-growth-equation" className="text-primary hover:underline">Logistic Growth Equation</Link></li>
            </ul>
          </Section>

          {/* 14. Interactive Self-Check Quiz */}
          <Section id="quiz">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-2">
              20. Interactive Quiz — Which Solver Do You Need?
            </h2>
            <p className="text-muted-foreground mb-5 max-w-2xl">
              Not sure whether your equation is separable, linear, exact, or needs the Laplace transform?
              Take this 60-second self-check and we'll route you to the right method and the exact calculator
              that solves it step-by-step.
            </p>
            <DESolverQuiz />

            {/* GA4 / GTM tracking reference (for site owners / analysts) */}
            <details className="mt-6 card-elevated p-5 group">
              <summary className="cursor-pointer font-display font-semibold text-foreground flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                GA4 / GTM tracking reference for this quiz
                <span className="ml-2 text-xs text-muted-foreground font-normal group-open:hidden">(click to expand)</span>
              </summary>
              <div className="mt-4 space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  Every interaction in the quiz pushes a structured event to <code className="px-1.5 py-0.5 rounded bg-muted text-foreground">window.dataLayer</code>,
                  so it works out-of-the-box with Google Tag Manager and GA4. Each event also carries a stable
                  <code className="px-1.5 py-0.5 mx-1 rounded bg-muted text-foreground">quiz_session_id</code> so you can group a
                  user&apos;s full funnel across questions.
                </p>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Event names (register these in GA4 as custom events)</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><code className="px-1.5 py-0.5 rounded bg-muted text-foreground">quiz_started</code> — fires once when the user opens the quiz.</li>
                    <li><code className="px-1.5 py-0.5 rounded bg-muted text-foreground">quiz_question_viewed</code> — fires each time a question is shown.</li>
                    <li><code className="px-1.5 py-0.5 rounded bg-muted text-foreground">quiz_answer_selected</code> — fires when an answer is chosen.</li>
                    <li><code className="px-1.5 py-0.5 rounded bg-muted text-foreground">quiz_back_clicked</code> — fires when the user goes back a step.</li>
                    <li><code className="px-1.5 py-0.5 rounded bg-muted text-foreground">quiz_completed</code> — fires when all questions are answered.</li>
                    <li><code className="px-1.5 py-0.5 rounded bg-muted text-foreground">quiz_recommendation_shown</code> — fires when the result screen renders.</li>
                    <li><code className="px-1.5 py-0.5 rounded bg-muted text-foreground">quiz_recommendation_clicked</code> — primary CTA click (the recommended calculator).</li>
                    <li><code className="px-1.5 py-0.5 rounded bg-muted text-foreground">quiz_secondary_link_clicked</code> — secondary related link click.</li>
                    <li><code className="px-1.5 py-0.5 rounded bg-muted text-foreground">quiz_reset</code> — user restarts the quiz.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Custom event parameters (register as custom dimensions in GA4)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border border-border">
                      <thead className="bg-muted">
                        <tr>
                          <th className="text-left p-2 border-b border-border">Parameter</th>
                          <th className="text-left p-2 border-b border-border">Type</th>
                          <th className="text-left p-2 border-b border-border">Sent on</th>
                          <th className="text-left p-2 border-b border-border">Example</th>
                        </tr>
                      </thead>
                      <tbody className="text-muted-foreground">
                        <tr><td className="p-2 border-b border-border"><code>quiz_session_id</code></td><td className="p-2 border-b border-border">string</td><td className="p-2 border-b border-border">all events</td><td className="p-2 border-b border-border"><code>q_lz4k2_a9f3p1</code></td></tr>
                        <tr><td className="p-2 border-b border-border"><code>question_id</code></td><td className="p-2 border-b border-border">string</td><td className="p-2 border-b border-border">viewed / answered</td><td className="p-2 border-b border-border"><code>order</code>, <code>linear</code>, <code>separable</code></td></tr>
                        <tr><td className="p-2 border-b border-border"><code>question_index</code></td><td className="p-2 border-b border-border">number (0-based)</td><td className="p-2 border-b border-border">viewed / answered</td><td className="p-2 border-b border-border"><code>0</code> – <code>5</code></td></tr>
                        <tr><td className="p-2 border-b border-border"><code>total_questions</code></td><td className="p-2 border-b border-border">number</td><td className="p-2 border-b border-border">viewed / answered</td><td className="p-2 border-b border-border"><code>6</code></td></tr>
                        <tr><td className="p-2 border-b border-border"><code>answer_key</code></td><td className="p-2 border-b border-border">string</td><td className="p-2 border-b border-border">answer_selected</td><td className="p-2 border-b border-border"><code>order_1</code>, <code>linear_yes</code></td></tr>
                        <tr><td className="p-2 border-b border-border"><code>recommendation_title</code></td><td className="p-2 border-b border-border">string</td><td className="p-2 border-b border-border">rec shown / clicked</td><td className="p-2 border-b border-border"><code>Linear ODE</code></td></tr>
                        <tr><td className="p-2 border-b border-border"><code>recommendation_method</code></td><td className="p-2 border-b border-border">string</td><td className="p-2 border-b border-border">rec shown / clicked</td><td className="p-2 border-b border-border"><code>Integrating Factor</code></td></tr>
                        <tr><td className="p-2 border-b border-border"><code>tool_path</code></td><td className="p-2 border-b border-border">string (URL)</td><td className="p-2 border-b border-border">rec shown / clicked</td><td className="p-2 border-b border-border"><code>/calculators/integrating-factor-calculator</code></td></tr>
                        <tr><td className="p-2 border-b border-border"><code>tool_label</code></td><td className="p-2 border-b border-border">string</td><td className="p-2 border-b border-border">rec clicked</td><td className="p-2 border-b border-border"><code>Open Integrating Factor Calculator</code></td></tr>
                        <tr><td className="p-2 border-b border-border"><code>link_path</code></td><td className="p-2 border-b border-border">string (URL)</td><td className="p-2 border-b border-border">secondary_link_clicked</td><td className="p-2 border-b border-border"><code>/tutorials/separation-of-variables</code></td></tr>
                        <tr><td className="p-2 border-b border-border"><code>link_label</code></td><td className="p-2 border-b border-border">string</td><td className="p-2 border-b border-border">secondary_link_clicked</td><td className="p-2 border-b border-border"><code>Separation of Variables</code></td></tr>
                        <tr><td className="p-2"><code>duration_ms</code></td><td className="p-2">number</td><td className="p-2">all events</td><td className="p-2"><code>12480</code></td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">GTM setup (3 steps)</h4>
                  <ol className="list-decimal pl-5 space-y-1">
                    <li>In GTM, create a <strong>Custom Event</strong> trigger for each event name above (or one trigger using regex <code className="px-1.5 py-0.5 rounded bg-muted text-foreground">^quiz_</code>).</li>
                    <li>Create <strong>Data Layer Variables</strong> for each parameter (e.g. variable name <code>dlv.question_id</code> reading <code>question_id</code>).</li>
                    <li>Add a <strong>GA4 Event tag</strong>, set Event Name to <code>{`{{Event}}`}</code>, and map the data-layer variables as event parameters. Then in GA4 → Admin → Custom definitions, register the parameters as custom dimensions.</li>
                  </ol>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Built-in funnel inspector (no GA needed)</h4>
                  <p>
                    Open the browser console on this page and run:
                  </p>
                  <pre className="mt-2 p-3 rounded bg-muted text-foreground text-xs overflow-x-auto"><code>summarizeQuizFunnel()</code></pre>
                  <p className="mt-2">
                    This prints two tables: per-question drop-off rates and per-recommendation click-through rates,
                    sourced from the local <code>de_quiz_events</code> mirror in <code>localStorage</code>.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => downloadFunnelReport("csv")}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Export CSV
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadFunnelReport("json")}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-secondary text-secondary-foreground text-xs font-semibold hover:bg-secondary/80 transition-colors border border-border"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Export JSON
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        clearStoredQuizEvents();
                        toast({ title: "Quiz events cleared", description: "Local funnel data has been reset." });
                      }}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-muted text-muted-foreground text-xs font-semibold hover:text-foreground transition-colors border border-border"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Clear local data
                    </button>
                  </div>
                  <p className="mt-2 text-xs">
                    CSV contains two stacked sections: <em>per-question</em> drop-off and <em>per-recommendation</em> conversion.
                    JSON includes the full summary plus the raw event log.
                  </p>
                </div>
              </div>
            </details>
          </Section>

          {/* 15. FAQ */}
          <Section id="faq">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">21. Frequently Asked Questions</h2>
            <div className="space-y-4">
              {FAQS.map((f) => (
                <div key={f.q} className="card-elevated p-5">
                  <h3 className="font-display font-semibold text-foreground mb-2 flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                    {f.q}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed pl-6">{f.a}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* 16. Explore the Full Library — hub & key page outbound links */}
          <Section id="explore">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-3">22. Explore the Full Library</h2>
            <p className="text-muted-foreground mb-6 max-w-3xl">
              This master guide is the hub of a much larger learning network. Below are the main category
              pages, the homepage calculator, and the most-used solvers, calculators, and tutorials on the
              site — every link opens a fully worked, step-by-step resource.
            </p>

            {/* Hubs + Home */}
            <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" /> Main Sections
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
              {[
                { href: "/", label: "Differential Equation Calculator (Home)", desc: "The flagship all-in-one solver." },
                { href: "/calculators", label: "All Calculators", desc: "Every calculator on the site, by topic." },
                { href: "/solvers", label: "All Solvers", desc: "ODE, PDE, IVP, systems and more." },
                { href: "/tutorials", label: "All Tutorials", desc: "Concept-first lessons with worked examples." },
                { href: "/learn", label: "Learn Hub", desc: "Structured learning paths and guides." },
                { href: "/examples", label: "Worked Examples", desc: "Hundreds of solved problems." },
                { href: "/solve", label: "Solve Library", desc: "Direct-answer pages for common queries." },
                { href: "/applications", label: "Applications Hub", desc: "Physics, biology, engineering use cases." },
                { href: "/glossary", label: "Math Glossary", desc: "Definitions for every term used here." },
              ].map((t) => (
                <Link key={t.href} to={t.href} className="card-elevated-hover p-4 flex flex-col group">
                  <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{t.label}</span>
                  <span className="text-sm text-muted-foreground">{t.desc}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary">
                    Open <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>

            {/* Top Solvers */}
            <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
              <Calculator className="h-4 w-4 text-primary" /> Most-Used Solvers
            </h3>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 mb-8 list-disc pl-6">
              <li><Link to="/solvers/first-order-ode-solver" className="text-primary hover:underline">First-Order ODE Solver</Link></li>
              <li><Link to="/solvers/second-order-ode-solver" className="text-primary hover:underline">Second-Order ODE Solver</Link></li>
              <li><Link to="/solvers/initial-value-problem-solver" className="text-primary hover:underline">Initial Value Problem Solver</Link></li>
              <li><Link to="/solvers/systems-of-de-solver" className="text-primary hover:underline">Systems of Differential Equations Solver</Link></li>
              <li><Link to="/solvers/partial-differential-equation-solver" className="text-primary hover:underline">Partial Differential Equation Solver</Link></li>
              <li><Link to="/solvers/exact-equation-solver" className="text-primary hover:underline">Exact Equation Solver</Link></li>
              <li><Link to="/solvers/nonhomogeneous-equation-solver" className="text-primary hover:underline">Nonhomogeneous Equation Solver</Link></li>
              <li><Link to="/solvers/reduction-of-order-solver" className="text-primary hover:underline">Reduction of Order Solver</Link></li>
              <li><Link to="/solvers/general-solution-calculator" className="text-primary hover:underline">General Solution Calculator</Link></li>
            </ul>

            {/* Top Calculators */}
            <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
              <Calculator className="h-4 w-4 text-primary" /> Top Calculators
            </h3>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 mb-8 list-disc pl-6">
              <li><Link to="/calculators/integrating-factor-calculator" className="text-primary hover:underline">Integrating Factor Calculator</Link></li>
              <li><Link to="/calculators/bernoulli-equation-calculator" className="text-primary hover:underline">Bernoulli Equation Calculator</Link></li>
              <li><Link to="/calculators/euler-method-calculator" className="text-primary hover:underline">Euler Method Calculator</Link></li>
              <li><Link to="/calculators/slope-field-calculator" className="text-primary hover:underline">Slope Field Calculator</Link></li>
              <li><Link to="/calculators/partial-derivative-calculator" className="text-primary hover:underline">Partial Derivative Calculator</Link></li>
              <li><Link to="/calculators/implicit-differentiation-calculator" className="text-primary hover:underline">Implicit Differentiation Calculator</Link></li>
              <li><Link to="/calculators/anti-derivative-calculator" className="text-primary hover:underline">Antiderivative Calculator</Link></li>
              <li><Link to="/calculators/power-series-calculator" className="text-primary hover:underline">Power Series Calculator</Link></li>
            </ul>

            {/* Tutorials */}
            <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-primary" /> Foundational Tutorials
            </h3>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 mb-8 list-disc pl-6">
              <li><Link to="/tutorials/introduction-to-differential-equations" className="text-primary hover:underline">Introduction to Differential Equations</Link></li>
              <li><Link to="/methods/separation-of-variables" className="text-primary hover:underline">Separation of Variables</Link></li>
              <li><Link to="/tutorials/laplace-transform-tutorial" className="text-primary hover:underline">Laplace Transform Tutorial</Link></li>
              <li><Link to="/tutorials/power-series-method" className="text-primary hover:underline">Power Series Method</Link></li>
              <li><Link to="/tutorials/slope-fields-tutorial" className="text-primary hover:underline">Slope Fields Tutorial</Link></li>
              <li><Link to="/tutorials/variation-of-parameters" className="text-primary hover:underline">Variation of Parameters</Link></li>
              <li><Link to="/tutorials/undetermined-coefficients-tutorial" className="text-primary hover:underline">Undetermined Coefficients</Link></li>
              <li><Link to="/tutorials/exactness-tutorial" className="text-primary hover:underline">Exactness Tutorial</Link></li>
              <li><Link to="/tutorials/orthogonal-trajectories" className="text-primary hover:underline">Orthogonal Trajectories</Link></li>
              <li><Link to="/tutorials/logistic-growth-equation" className="text-primary hover:underline">Logistic Growth Equation</Link></li>
              <li><Link to="/tutorials/population-growth-de" className="text-primary hover:underline">Population Growth Differential Equation</Link></li>
              <li><Link to="/tutorials/partial-derivatives-tutorial" className="text-primary hover:underline">Partial Derivatives Tutorial</Link></li>
            </ul>

            {/* Site essentials */}
            <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-primary" /> About This Project
            </h3>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 list-disc pl-6">
              <li><Link to="/author" className="text-primary hover:underline">About the Author — Salman Ali</Link></li>
              <li><Link to="/about" className="text-primary hover:underline">About DiffCalculator</Link></li>
              <li><Link to="/contact" className="text-primary hover:underline">Contact &amp; Feedback</Link></li>
              <li><Link to="/embed" className="text-primary hover:underline">Embed Our Calculator</Link></li>
            </ul>
          </Section>

          {/* CTA */}
          <Section id="cta">
            <div className="card-elevated p-8 text-center bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
              <GraduationCap className="h-10 w-10 text-primary mx-auto mb-3" />
              <h2 className="text-2xl font-display font-bold mb-2">Ready to solve your own equation?</h2>
              <p className="text-muted-foreground mb-5 max-w-xl mx-auto">
                Drop any differential equation into our free, step-by-step calculator and watch the full derivation,
                graph, and verification appear in seconds.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-6 py-3 font-medium hover:opacity-90 transition"
              >
                Open the Differential Equation Calculator <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Section>
        </article>
      </main>

      <SiteFooter />
    </>
  );
};

export default DifferentialEquationGuidePage;
