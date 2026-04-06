import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Beaker, ArrowRight } from "lucide-react";
import { getPagesByType, getCanonicalPath } from "@/data/pageConfigs";
import { applicationPages } from "@/data/configs/applicationConfigs";

const ApplicationsHubPage = () => {
  const apps = applicationPages.map(p => ({
    label: p.h1,
    href: getCanonicalPath(p.type, p.slug),
    desc: p.seoDescription.slice(0, 120) + "...",
  }));

  return (
    <>
      <Helmet>
        <title>Differential Equation Applications | Physics, Biology, Engineering</title>
        <meta name="description" content="Explore real-world applications of differential equations in physics, biology, engineering, chemistry, and finance." />
        <link rel="canonical" href="https://www.diffcalculator.com/differential-equation-calculator/applications" />
      </Helmet>
      <SiteHeader />
      <main>
        <section className="py-12 sm:py-16">
          <div className="section-container">
            <nav className="text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5">
                <li><Link to="/differential-equation-calculator" className="hover:text-primary transition-colors">DE Calculator</Link></li>
                <li>/</li>
                <li className="text-foreground font-medium">Applications</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                <Beaker className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">DE Applications</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mb-10">
              See how differential equations model real-world phenomena across science and engineering.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {apps.map((e) => (
                <Link key={e.href} to={e.href} className="card-elevated-hover p-5 flex flex-col group">
                  <span className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{e.label}</span>
                  <span className="text-sm text-muted-foreground flex-1">{e.desc}</span>
                  <span className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">
                    Explore <ArrowRight className="h-3 w-3" />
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

export default ApplicationsHubPage;
