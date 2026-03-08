import { Link } from "react-router-dom";
import { getPagesByType, getCanonicalPath, PageConfig } from "@/data/pageConfigs";
import {
  Calculator, Wrench, BookOpen, GraduationCap, Search,
  Beaker, Lightbulb, ArrowRight, ChevronDown
} from "lucide-react";
import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";

interface ClusterSection {
  title: string;
  icon: React.ReactNode;
  hubHref: string;
  hubLabel: string;
  pages: { label: string; href: string }[];
}

const TopicClusters = () => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const toggle = (key: string) =>
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  const toLink = (p: PageConfig) => ({
    label: p.h1,
    href: getCanonicalPath(p.type, p.slug),
  });

  const clusters: ClusterSection[] = [
    {
      title: "Calculators",
      icon: <Calculator className="h-5 w-5" />,
      hubHref: "/differential-equation-calculator/calculators",
      hubLabel: "All Calculators →",
      pages: getPagesByType("calculator").map(toLink),
    },
    {
      title: "Solvers",
      icon: <Wrench className="h-5 w-5" />,
      hubHref: "/differential-equation-calculator/solvers",
      hubLabel: "All Solvers →",
      pages: getPagesByType("solver").map(toLink),
    },
    {
      title: "Tutorials & Methods",
      icon: <GraduationCap className="h-5 w-5" />,
      hubHref: "/differential-equation-calculator/tutorials",
      hubLabel: "All Tutorials →",
      pages: [
        ...getPagesByType("tutorial").map(toLink),
        ...getPagesByType("method").map(toLink),
      ],
    },
    {
      title: "Worked Examples",
      icon: <BookOpen className="h-5 w-5" />,
      hubHref: "/differential-equation-calculator/examples",
      hubLabel: "All Examples →",
      pages: getPagesByType("example").map(toLink),
    },
    {
      title: "Quick Solve (Derivatives & Integrals)",
      icon: <Search className="h-5 w-5" />,
      hubHref: "/differential-equation-calculator/solve",
      hubLabel: "All Solve Pages →",
      pages: getPagesByType("solve").map(toLink),
    },
    {
      title: "Real-World Applications",
      icon: <Beaker className="h-5 w-5" />,
      hubHref: "/differential-equation-calculator/applications",
      hubLabel: "All Applications →",
      pages: getPagesByType("tutorial")
        .filter(
          (p) =>
            p.slug.includes("model") ||
            p.slug.includes("cooling") ||
            p.slug.includes("decay") ||
            p.slug.includes("circuit") ||
            p.slug.includes("population") ||
            p.slug.includes("epidemic") ||
            p.slug.includes("heat-conduction") ||
            p.slug.includes("vibrating") ||
            p.slug.includes("fluid") ||
            p.slug.includes("financial") ||
            p.slug.includes("chemical") ||
            p.slug.includes("projectile") ||
            p.slug.includes("harmonic") ||
            p.slug.includes("electric")
        )
        .map(toLink),
    },
    {
      title: "Learn — Concepts & Foundations",
      icon: <Lightbulb className="h-5 w-5" />,
      hubHref: "/differential-equation-calculator/learn",
      hubLabel: "All Learning Pages →",
      pages: getPagesByType("tutorial")
        .filter(
          (p) =>
            p.slug.includes("what-is") ||
            p.slug.includes("types-of") ||
            p.slug.includes("general-vs") ||
            p.slug.includes("direction-fields") ||
            p.slug.includes("strategy") ||
            p.slug.includes("existence") ||
            p.slug.includes("is-differential") ||
            p.slug.includes("ordinary-vs") ||
            p.slug.includes("derivative-of-cos") ||
            p.slug.includes("derivative-of-square") ||
            p.slug.includes("laplace-transform-second") ||
            p.slug.includes("integro") ||
            p.slug.includes("linear-differential") ||
            p.slug.includes("first-order-differential-equation-guide") ||
            p.slug.includes("second-order-differential-equation-guide") ||
            p.slug.includes("order-and-degree") ||
            p.slug.includes("homogeneous-vs") ||
            p.slug.includes("initial-value-vs") ||
            p.slug.includes("superposition") ||
            p.slug.includes("nonlinear-de")
        )
        .map(toLink),
    },
  ];

  // Deduplicate within each cluster
  clusters.forEach((c) => {
    const seen = new Set<string>();
    c.pages = c.pages.filter((p) => {
      if (seen.has(p.href)) return false;
      seen.add(p.href);
      return true;
    });
  });

  // Filter clusters based on search and active filter
  const filteredClusters = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    
    return clusters
      .map((cluster) => {
        // Filter by category first
        if (activeFilter !== "all" && cluster.title.toLowerCase() !== activeFilter.toLowerCase()) {
          return null;
        }

        // Filter pages by search query
        const filteredPages = query
          ? cluster.pages.filter((page) =>
              page.label.toLowerCase().includes(query) ||
              page.href.toLowerCase().includes(query)
            )
          : cluster.pages;

        return filteredPages.length > 0
          ? { ...cluster, pages: filteredPages }
          : null;
      })
      .filter((c) => c !== null) as ClusterSection[];
  }, [searchQuery, activeFilter, clusters]);

  const filterButtons = [
    { key: "all", label: "All Topics" },
    { key: "calculators", label: "Calculators" },
    { key: "solvers", label: "Solvers" },
    { key: "tutorials & methods", label: "Tutorials" },
    { key: "worked examples", label: "Examples" },
    { key: "quick solve (derivatives & integrals)", label: "Quick Solve" },
    { key: "real-world applications", label: "Applications" },
    { key: "learn — concepts & foundations", label: "Learn" },
  ];

  return (
    <section className="py-16 bg-surface-sunken" id="topics">
      <div className="section-container">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-3">
            Explore All Topics
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hundreds of free pages covering every aspect of differential equations — calculators,
            solvers, tutorials, worked examples, and more.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search all 500+ pages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base"
            />
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {filterButtons.map((btn) => (
            <button
              key={btn.key}
              onClick={() => setActiveFilter(btn.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeFilter === btn.key
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-card hover:bg-accent text-foreground border border-border"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Results count */}
        {searchQuery && (
          <div className="text-center mb-6 text-sm text-muted-foreground">
            Found {filteredClusters.reduce((acc, c) => acc + c.pages.length, 0)} pages
          </div>
        )}

        <div className="grid gap-6">
          {filteredClusters.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No pages found matching your search.</p>
            </div>
          ) : (
            filteredClusters.map((cluster) => {
            const isOpen = expanded[cluster.title] ?? false;
            const preview = cluster.pages.slice(0, 6);
            const rest = cluster.pages.slice(6);

            return (
              <div key={cluster.title} className="card-elevated overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-5 sm:p-6 border-b border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg gradient-bg flex items-center justify-center text-primary-foreground">
                      {cluster.icon}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-foreground text-lg">
                        {cluster.title}
                      </h3>
                      <span className="text-xs text-muted-foreground">
                        {cluster.pages.length} pages
                      </span>
                    </div>
                  </div>
                  <Link
                    to={cluster.hubHref}
                    className="text-sm font-medium text-primary hover:underline hidden sm:inline-flex items-center gap-1"
                  >
                    {cluster.hubLabel}
                  </Link>
                </div>

                {/* Links grid */}
                <div className="p-5 sm:p-6">
                  <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                    {preview.map((page) => (
                      <li key={page.href}>
                        <Link
                          to={page.href}
                          className="text-sm text-foreground hover:text-primary transition-colors flex items-start gap-1.5 py-1"
                        >
                          <ArrowRight className="h-3.5 w-3.5 mt-0.5 text-muted-foreground flex-shrink-0" />
                          <span className="line-clamp-1">{page.label}</span>
                        </Link>
                      </li>
                    ))}
                    {isOpen &&
                      rest.map((page) => (
                        <li key={page.href}>
                          <Link
                            to={page.href}
                            className="text-sm text-foreground hover:text-primary transition-colors flex items-start gap-1.5 py-1"
                          >
                            <ArrowRight className="h-3.5 w-3.5 mt-0.5 text-muted-foreground flex-shrink-0" />
                            <span className="line-clamp-1">{page.label}</span>
                          </Link>
                        </li>
                      ))}
                  </ul>

                  {rest.length > 0 && (
                    <button
                      onClick={() => toggle(cluster.title)}
                      className="mt-4 text-sm font-medium text-primary hover:underline flex items-center gap-1"
                    >
                      {isOpen ? "Show less" : `Show all ${cluster.pages.length} pages`}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  )}

                  <Link
                    to={cluster.hubHref}
                    className="mt-3 text-sm font-medium text-primary hover:underline inline-flex items-center gap-1 sm:hidden"
                  >
                    {cluster.hubLabel}
                  </Link>
                </div>
              </div>
            );
          })
          )}
        </div>
      </div>
    </section>
  );
};

export default TopicClusters;
