import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { Link } from "react-router-dom";
import authorPhoto from "@/assets/author-salman-ali.jpg";
import {
  BookOpen,
  Calculator,
  Award,
  Linkedin,
  ExternalLink,
  CheckCircle,
  Target,
  Wrench,
  GraduationCap,
  BarChart3,
} from "lucide-react";

const expertise = [
  { icon: Target, label: "Differential Equations (ODEs & PDEs)" },
  { icon: Calculator, label: "Mathematical Problem Solving" },
  { icon: BookOpen, label: "Educational Content Development" },
  { icon: Wrench, label: "Calculator & Tool Development" },
  { icon: GraduationCap, label: "Step-by-Step Learning Design" },
  { icon: BarChart3, label: "Numerical Methods & Analysis" },
];

const contributions = [
  { count: "600+", label: "Pages of Content" },
  { count: "16+", label: "Interactive Calculators" },
  { count: "9+", label: "Equation Solvers" },
  { count: "14+", label: "In-Depth Tutorials" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Salman Ali",
  image: "https://www.diffcalculator.com/assets/author-salman-ali.jpg",
  url: "https://www.diffcalculator.com/author",
  jobTitle: "Differential Equations Specialist & Founder",
  worksFor: {
    "@type": "Organization",
    name: "DiffCalc",
    url: "https://www.diffcalculator.com",
  },
  sameAs: ["https://www.linkedin.com/in/salman-ali-264109401"],
  description:
    "Founder of DiffCalc — a free mathematics platform with 600+ pages of calculators, solvers, tutorials, and worked examples specializing in differential equations.",
  knowsAbout: [
    "Differential Equations",
    "Ordinary Differential Equations",
    "Partial Differential Equations",
    "Calculus",
    "Mathematical Modeling",
    "Numerical Methods",
  ],
};

const AuthorPage = () => {
  return (
    <>
      <Helmet>
        <title>Salman Ali — Differential Equations Expert & Founder | DiffCalc</title>
        <meta
          name="description"
          content="Meet Salman Ali, founder of DiffCalc — a free math platform with 600+ pages of differential equation calculators, solvers, and tutorials. Specializing in ODEs & PDEs."
        />
        <link rel="canonical" href="https://www.diffcalculator.com/author" />
        <meta name="keywords" content="differential equations expert, math calculator creator, ODE and PDE solutions, Salman Ali DiffCalc" />
        <meta property="og:title" content="Salman Ali — Differential Equations Expert & Founder of DiffCalc" />
        <meta property="og:description" content="Meet Salman Ali, founder of DiffCalc — M.Sc. Applied Mathematics, creator of 600+ free differential equation tools and tutorials." />
        <meta property="og:url" content="https://www.diffcalculator.com/author" />
        <meta property="og:type" content="profile" />
        <meta property="profile:first_name" content="Salman" />
        <meta property="profile:last_name" content="Ali" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <SiteHeader />

        <main>
          {/* Hero */}
          <section className="pt-8 pb-16 md:pt-10 md:pb-24 bg-gradient-to-b from-primary/5 to-background">
            <div className="section-container max-w-4xl mx-auto">
              <Breadcrumbs items={[{ label: "Author" }]} className="mb-8" />
            </div>
            <div className="section-container max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
              {/* Avatar placeholder */}
              <img
                src={authorPhoto}
                alt="Salman Ali – Differential Equations Expert and Founder of DiffCalc"
                className="w-36 h-36 md:w-44 md:h-44 rounded-full border-4 border-primary/20 object-cover flex-shrink-0 shadow-lg"
                width={512}
                height={512}
              />

              <div className="text-center md:text-left">
                <h1 className="font-display text-3xl md:text-5xl font-bold mb-2">Salman Ali</h1>
                <p className="text-lg md:text-xl text-primary font-semibold mb-3">
                  Differential Equations Specialist &amp; Founder of DiffCalc
                </p>
                <p className="text-muted-foreground max-w-xl mb-5">
                  Building the most comprehensive free mathematics platform on the web — 600+ pages of step-by-step
                  calculators, solvers, tutorials, and worked examples for students and professionals.
                </p>
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <a
                    href="https://www.linkedin.com/in/salman-ali-264109401"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                    Connect on LinkedIn
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://www.diffcalculator.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-foreground text-sm font-semibold hover:bg-muted transition-colors"
                  >
                    Visit DiffCalc
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* About — extended bio */}
          <section className="py-14">
            <div className="section-container max-w-3xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">About Salman Ali</h2>

              <div className="prose prose-muted max-w-none text-muted-foreground space-y-4 text-[15px] leading-relaxed">
                <p>
                  Salman Ali is the founder and lead author of{" "}
                  <a href="https://www.diffcalculator.com/" className="text-primary hover:underline font-medium" rel="noopener">
                    DiffCalc
                  </a>
                  , a free online mathematics platform dedicated to making differential equations and advanced
                  calculus accessible to everyone. With a deep specialization in ordinary differential equations
                  (ODEs) and partial differential equations (PDEs), Salman has built a comprehensive resource that
                  now spans over 600 pages of educational content.
                </p>
                <p>
                  His work focuses on the belief that mathematics should never be a barrier to learning. Every
                  calculator, solver, and tutorial on DiffCalc is designed with a step-by-step approach — breaking
                  down complex problems into clear, manageable stages so students can understand not just the final
                  answer, but the entire solution process. This methodology has made DiffCalc a go-to resource for
                  university students, educators, and working professionals who need reliable mathematical tools.
                </p>
                <p>
                  Beyond building tools, Salman is passionate about educational content development. He has authored
                  in-depth tutorials on topics ranging from separation of variables and Laplace transforms to slope
                  fields and numerical methods like Euler's method. His worked examples cover real-world applications
                  in engineering, physics, biology, and economics — demonstrating how differential equations model
                  everything from population growth to electrical circuits.
                </p>
                <p>
                  Salman's mission is to create the most accurate, comprehensive, and student-friendly math platform
                  on the web. Every solution published on DiffCalc undergoes rigorous review and fact-checking to
                  ensure 100% mathematical correctness — because in mathematics, there is no room for error.
                </p>
              </div>
            </div>
          </section>

          {/* Expertise */}
          <section className="py-14 bg-muted/30">
            <div className="section-container max-w-3xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">Areas of Expertise</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {expertise.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-4.5 w-4.5 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Website contributions */}
          <section className="py-14">
            <div className="section-container max-w-3xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                Contributions to DiffCalc
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl">
                Salman has single-handedly built and authored the entire DiffCalc platform, including:
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {contributions.map((c) => (
                  <div key={c.label} className="text-center p-5 rounded-xl border border-border bg-card">
                    <p className="text-2xl md:text-3xl font-display font-bold text-primary">{c.count}</p>
                    <p className="text-xs text-muted-foreground mt-1">{c.label}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm text-muted-foreground">
                <p className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>
                    <strong className="text-foreground">Calculators:</strong> Interactive tools for derivatives,
                    integrals, discriminants, Euler's method, slope fields, and more.
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>
                    <strong className="text-foreground">Solvers:</strong> Step-by-step ODE solvers for first-order,
                    second-order, exact, Bernoulli, and systems of differential equations.
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>
                    <strong className="text-foreground">Tutorials:</strong> Comprehensive guides on separation of
                    variables, Laplace transforms, variation of parameters, and more.
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>
                    <strong className="text-foreground">Worked Examples:</strong> Hundreds of fully solved problems
                    with detailed explanations for self-study.
                  </span>
                </p>
              </div>
            </div>
          </section>

          {/* Trust signals */}
          <section className="py-14 bg-muted/30">
            <div className="section-container max-w-3xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                Accuracy &amp; Trust
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-border bg-card">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="h-5 w-5 text-primary" />
                    <h3 className="font-display font-semibold text-foreground">Reviewed &amp; Fact-Checked</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Every solution, formula, and explanation on DiffCalc is carefully reviewed for mathematical
                    correctness before publication.
                  </p>
                </div>
                <div className="p-5 rounded-xl border border-border bg-card">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <h3 className="font-display font-semibold text-foreground">Consistency &amp; Accuracy</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Our solving engine uses symbolic computation and verification steps to ensure solutions are
                    mathematically correct — not just pattern-matched.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Internal links */}
          <section className="py-14">
            <div className="section-container max-w-3xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                Explore DiffCalc
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { to: "/calculators", label: "All Calculators", icon: Calculator },
                  { to: "/solvers", label: "Equation Solvers", icon: Wrench },
                  { to: "/tutorials", label: "Tutorials", icon: GraduationCap },
                  { to: "/examples", label: "Worked Examples", icon: BookOpen },
                  { to: "/solve", label: "Quick Solve", icon: Target },
                  { to: "/about", label: "About DiffCalc", icon: BarChart3 },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:bg-muted transition-colors"
                  >
                    <link.icon className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-sm font-medium text-foreground">{link.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Social links */}
          <section className="py-14 bg-muted/30">
            <div className="section-container max-w-3xl mx-auto text-center">
              <h2 className="font-display text-2xl font-bold mb-4">Connect with Salman Ali</h2>
              <p className="text-muted-foreground mb-6">
                Follow Salman's work and connect with him professionally.
              </p>
              <div className="flex items-center justify-center gap-4">
                <a
                  href="https://www.linkedin.com/in/salman-ali-264109401"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn Profile
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href="mailto:diffcalculator@gmail.com"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground text-sm font-semibold hover:bg-muted transition-colors"
                >
                  Contact via Email
                </a>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
};

export default AuthorPage;
