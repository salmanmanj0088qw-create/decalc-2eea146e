import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Search, Sun, Moon, Home } from "lucide-react";
import logoImg from "/logo.webp";
import { useState, useRef, useEffect, useCallback } from "react";
import { getPagesByType } from "@/data/pageConfigs";
import type { PageConfig } from "@/data/pageTypes";
import { getCanonicalPath } from "@/data/pageTypes";
import LanguagePicker from "@/components/calculator/LanguagePicker";
import { useLang, type DictKey } from "@/lib/i18n";

import { prefetchRoute } from "@/lib/prefetch";

const navLinks: Array<{
  labelKey: DictKey;
  href: string;
  icon?: typeof Home;
  prefetch?: () => Promise<unknown>;
}> = [
  { labelKey: "navHome", href: "/", icon: Home },
  { labelKey: "navCalculators", href: "/calculators", prefetch: () => import("@/pages/hubs/CalculatorsHubPage") },
  { labelKey: "navSolvers", href: "/solvers", prefetch: () => import("@/pages/hubs/SolversHubPage") },
  { labelKey: "navExamples", href: "/examples", prefetch: () => import("@/pages/hubs/ExamplesHubPage") },
  { labelKey: "navTutorials", href: "/tutorials", prefetch: () => import("@/pages/hubs/TutorialsHubPage") },
  { labelKey: "navPractice", href: "/practice", prefetch: () => import("@/pages/PracticePage") },
  { labelKey: "navVisualize", href: "/visualization-lab", prefetch: () => import("@/pages/VisualizationLabPage") },
  { labelKey: "navHistory", href: "/history", prefetch: () => import("@/pages/HistoryPage") },
];

function useTheme() {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return document.documentElement.classList.contains("dark");
  });

  const toggle = useCallback(() => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    } else if (saved === "light") {
      document.documentElement.classList.remove("dark");
      setDark(false);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  return { dark, toggle };
}

const SiteHeader = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PageConfig[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { dark, toggle } = useTheme();
  const { t } = useLang();

  // Close search on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Focus input when opened
  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  // Search logic
  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) { setResults([]); return; }
    const all = [
      ...getPagesByType("calculator"),
      ...getPagesByType("solver"),
      ...getPagesByType("example"),
      ...getPagesByType("tutorial"),
      ...getPagesByType("method"),
      ...getPagesByType("solve"),
    ];
    const filtered = all
      .filter(p => p.h1.toLowerCase().includes(q) || p.keywords.some(k => k.includes(q)) || p.slug.includes(q))
      .slice(0, 8);
    setResults(filtered);
  }, [query]);

  const handleSelect = (page: PageConfig) => {
    navigate(getCanonicalPath(page.type, page.slug));
    setSearchOpen(false);
    setQuery("");
    setMobileOpen(false);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setSearchOpen(false);
    if (e.key === "Enter" && results.length > 0) handleSelect(results[0]);
  };

  const typeBadge = (type: string) => {
    const colors: Record<string, string> = {
      calculator: "bg-primary/10 text-primary",
      solver: "bg-accent/10 text-accent",
      example: "bg-warning/20 text-foreground",
      tutorial: "bg-success/10 text-success",
      method: "bg-secondary text-secondary-foreground",
      solve: "bg-muted text-muted-foreground",
    };
    return colors[type] || "bg-muted text-muted-foreground";
  };

  return (
    <header className="border-b border-border bg-surface-elevated/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="section-container flex items-center justify-between h-16 gap-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
          <img src={logoImg} alt="DiffCalc logo" className="w-8 h-8" width={32} height={32} fetchPriority="high" decoding="async" />
          <span className="font-display font-bold text-foreground text-lg hidden sm:inline">
            DiffCalc
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-5 text-sm" aria-label={t("mainNavigation")}>
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              onMouseEnter={l.prefetch ? () => prefetchRoute(l.prefetch!) : undefined}
              onFocus={l.prefetch ? () => prefetchRoute(l.prefetch!) : undefined}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {t(l.labelKey)}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <div ref={searchRef} className="relative">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>

            {searchOpen && (
              <div className="absolute right-0 top-full mt-2 w-[340px] sm:w-[400px] card-elevated shadow-lg z-50 overflow-hidden">
                <div className="p-3 border-b border-border">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted">
                    <Search className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <input
                      ref={inputRef}
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={handleSearchKeyDown}
                      placeholder="Search calculators, tutorials..."
                      className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 outline-none"
                    />
                    {query && (
                      <button onClick={() => setQuery("")} className="text-muted-foreground hover:text-foreground">
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {results.length > 0 && (
                  <div className="max-h-[320px] overflow-y-auto py-1">
                    {results.map((page) => (
                      <button
                        key={`${page.type}-${page.slug}`}
                        onClick={() => handleSelect(page)}
                        className="w-full text-left px-4 py-2.5 hover:bg-muted transition-colors flex items-start gap-3"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{page.h1}</p>
                          <p className="text-xs text-muted-foreground truncate mt-0.5">{page.seoDescription.slice(0, 80)}…</p>
                        </div>
                        <span className={`text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded ${typeBadge(page.type)} flex-shrink-0`}>
                          {page.type}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {query.length >= 2 && results.length === 0 && (
                  <div className="p-6 text-center text-sm text-muted-foreground">
                    No results for "{query}"
                  </div>
                )}

                {query.length < 2 && (
                  <div className="p-4 text-center text-xs text-muted-foreground">
                    Type at least 2 characters to search
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Language picker — visible on all screen sizes */}
          <div className="block">
            <LanguagePicker compact />
          </div>

          {/* Dark mode toggle */}
          <button
            onClick={toggle}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="lg:hidden border-t border-border bg-surface-elevated" aria-label="Mobile navigation">
          <div className="section-container py-4 space-y-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-colors"
                onTouchStart={l.prefetch ? () => prefetchRoute(l.prefetch!) : undefined}
                onClick={() => setMobileOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default SiteHeader;
