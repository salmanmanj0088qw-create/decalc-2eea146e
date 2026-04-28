import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { GraduationCap, ArrowRight } from "lucide-react";
import { getCanonicalPath } from "@/data/pageConfigs";
import { learnPages } from "@/data/configs/learnConfigs";

const LearnHubPage = () => {
  const items = learnPages.map(p => ({
    label: p.h1,
    href: getCanonicalPath(p.type, p.slug),
    desc: p.seoDescription.slice(0, 120) + "...",
  }));

  return (
    <>
      <Helmet>
        <title>Learn Differential Equations | Concepts & Foundations</title>
        <meta name="description" content="Learn differential equations from the ground up. Understand concepts, solution types, classification, and solving strategies." />
        <link rel="canonical" href="https://www.diffcalculator.com/learn" />
      </Helmet>
      <SiteHeader />
      <main>
        <section className="py-12 sm:py-16">
          <div className="section-container">
            <nav className="text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5">
                <li><Link to="/" className="hover:text-primary transition-colors">DE Calculator</Link></li>
                <li>/</li>
                <li className="text-foreground font-medium">Learn</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Learn Differential Equations</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mb-6">
              Build a solid foundation — from "What is a DE?" to solving strategies and existence theorems.
            </p>
            <Link
              to="/guides/differential-equation"
              className="card-elevated-hover p-6 mb-10 flex items-center gap-4 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 group"
            >
              <div className="flex-1">
                <div className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">★ Featured master guide</div>
                <div className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors">Differential Equation — The Complete Master Guide</div>
                <div className="text-sm text-muted-foreground mt-1">A 5,000-word in-depth pillar covering classification, solving methods, applications, and tools.</div>
              </div>
              <ArrowRight className="h-5 w-5 text-primary" />
            </Link>
            <div className="grid sm:grid-cols-2 gap-4">
              {items.map((e) => (
                <Link key={e.href} to={e.href} className="card-elevated-hover p-5 flex flex-col group">
                  <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{e.label}</span>
                  <span className="text-sm text-muted-foreground flex-1">{e.desc}</span>
                  <span className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">
                    Learn <ArrowRight className="h-3 w-3" />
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

export default LearnHubPage;
