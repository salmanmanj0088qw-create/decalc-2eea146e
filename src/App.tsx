import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import DynamicPageRenderer from "./components/DynamicPageRenderer";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import DifferentialEquationCalculator from "./pages/DifferentialEquationCalculator";
import NotFound from "./pages/NotFound";
import { getPagesByType, getCanonicalPath } from "./data/pageConfigs";
import type { PageType } from "./data/pageTypes";

// Hub pages
import CalculatorsHubPage from "./pages/hubs/CalculatorsHubPage";
import SolversHubPage from "./pages/hubs/SolversHubPage";
import ExamplesHubPage from "./pages/hubs/ExamplesHubPage";
import TutorialsHubPage from "./pages/hubs/TutorialsHubPage";
import SolveHubPage from "./pages/hubs/SolveHubPage";
import ApplicationsHubPage from "./pages/hubs/ApplicationsHubPage";
import LearnHubPage from "./pages/hubs/LearnHubPage";

// Legal & info pages
import ContactPage from "./pages/legal/ContactPage";
import PrivacyPolicyPage from "./pages/legal/PrivacyPolicyPage";
import TermsPage from "./pages/legal/TermsPage";
import DisclaimerPage from "./pages/legal/DisclaimerPage";
import AboutPage from "./pages/legal/AboutPage";

const queryClient = new QueryClient();

// Generate all static routes from page configs
const prefix = "/differential-equation-calculator";
const typeToPrefix: Record<PageType, string> = {
  calculator: `${prefix}/calculators`,
  solver: `${prefix}/solvers`,
  example: `${prefix}/examples`,
  tutorial: `${prefix}/tutorials`,
  method: `${prefix}/methods`,
  solve: `${prefix}/solve`,
};

const allTypes: PageType[] = ["calculator", "solver", "example", "tutorial", "method", "solve"];

const staticPageRoutes = allTypes.flatMap((type) =>
  getPagesByType(type).map((page) => ({
    path: `${typeToPrefix[type]}/${page.slug}`,
    type,
    slug: page.slug,
  }))
);

// Also include learn and applications pages (rendered as tutorial type)
const learnRoutes = getPagesByType("tutorial")
  .filter((p) => {
    // Pages that also appear under /learn/
    const learnSlugs = getPagesByType("tutorial").map((pg) => pg.slug);
    return learnSlugs.includes(p.slug);
  });

const applicationRoutes = getPagesByType("tutorial")
  .filter((p) => {
    const appSlugs = getPagesByType("tutorial").map((pg) => pg.slug);
    return appSlugs.includes(p.slug);
  });

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/differential-equation-calculator" replace />} />
            <Route path="/differential-equation-calculator" element={<DifferentialEquationCalculator />} />

            {/* Hub pages */}
            <Route path={`${prefix}/calculators`} element={<CalculatorsHubPage />} />
            <Route path={`${prefix}/solvers`} element={<SolversHubPage />} />
            <Route path={`${prefix}/examples`} element={<ExamplesHubPage />} />
            <Route path={`${prefix}/tutorials`} element={<TutorialsHubPage />} />
            <Route path={`${prefix}/methods`} element={<Navigate to={`${prefix}/tutorials`} replace />} />
            <Route path={`${prefix}/solve`} element={<SolveHubPage />} />
            <Route path={`${prefix}/applications`} element={<ApplicationsHubPage />} />
            <Route path={`${prefix}/learn`} element={<LearnHubPage />} />

            {/* Legal & info pages */}
            <Route path={`${prefix}/contact`} element={<ContactPage />} />
            <Route path={`${prefix}/privacy-policy`} element={<PrivacyPolicyPage />} />
            <Route path={`${prefix}/terms`} element={<TermsPage />} />
            <Route path={`${prefix}/disclaimer`} element={<DisclaimerPage />} />
            <Route path={`${prefix}/about`} element={<AboutPage />} />

            {/* All content pages — statically generated from configs */}
            {staticPageRoutes.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={<DynamicPageRenderer type={route.type} slug={route.slug} />}
              />
            ))}

            {/* Learn & application slug aliases (rendered as tutorials) */}
            {getPagesByType("tutorial").map((page) => (
              <Route
                key={`learn-${page.slug}`}
                path={`${prefix}/learn/${page.slug}`}
                element={<DynamicPageRenderer type="tutorial" slug={page.slug} />}
              />
            ))}
            {getPagesByType("tutorial").map((page) => (
              <Route
                key={`app-${page.slug}`}
                path={`${prefix}/applications/${page.slug}`}
                element={<DynamicPageRenderer type="tutorial" slug={page.slug} />}
              />
            ))}

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
