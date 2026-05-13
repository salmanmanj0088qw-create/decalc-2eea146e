import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy as reactLazy, Suspense, useEffect, type ComponentType } from "react";

// Wrap React.lazy with retry + reload to recover from stale/failed chunk fetches.
// Backoff: 300ms, 800ms, 1500ms. On terminal failure, force one cache-busting reload.
const lazy = <T extends ComponentType<any>>(factory: () => Promise<{ default: T }>) =>
  reactLazy(() => {
    const delays = [300, 800, 1500];
    const attempt = (i: number): Promise<{ default: T }> =>
      factory()
        .then((mod) => {
          // Successful load — clear stale-reload flag so future deploys can recover.
          try {
            sessionStorage.removeItem("__chunk_reload__");
          } catch {
            /* noop */
          }
          return mod;
        })
        .catch((err) => {
          if (i >= delays.length) {
            if (typeof window !== "undefined" && !sessionStorage.getItem("__chunk_reload__")) {
              try {
                sessionStorage.setItem("__chunk_reload__", "1");
              } catch {
                /* noop */
              }
              window.location.reload();
            }
            throw err;
          }
          return new Promise((r) => setTimeout(r, delays[i])).then(() => attempt(i + 1));
        });
    return attempt(0);
  });
import { initAdTriggers } from "./lib/adLoader";
import { idlePrefetch } from "./lib/prefetch";
import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ScrollToTop from "./components/ui/ScrollToTop";
import RouteLoader from "./components/ui/RouteLoader";
import ErrorBoundary from "./components/ErrorBoundary";
const CookieConsentBanner = reactLazy(() => import("./components/CookieConsentBanner"));
import type { PageType } from "./data/pageTypes";

// Eager: homepage (LCP-critical) + 404 (small) + critical SEO guide page
import DifferentialEquationCalculator from "./pages/DifferentialEquationCalculator";
import NotFound from "./pages/NotFound";
// Guide page is lazy-loaded (heavy KaTeX content). Trailing-slash redirect
// loop that previously kept it blank has been removed.
const DifferentialEquationGuidePage = lazy(() => import("./pages/guides/DifferentialEquationGuidePage"));

const DynamicPageRenderer = lazy(() => import("./components/DynamicPageRenderer"));

// ===== Hub pages — lazy =====
const CalculatorsHubPage = lazy(() => import("./pages/hubs/CalculatorsHubPage"));
const SolversHubPage = lazy(() => import("./pages/hubs/SolversHubPage"));
const ExamplesHubPage = lazy(() => import("./pages/hubs/ExamplesHubPage"));
const TutorialsHubPage = lazy(() => import("./pages/hubs/TutorialsHubPage"));
const SolveHubPage = lazy(() => import("./pages/hubs/SolveHubPage"));
const ApplicationsHubPage = lazy(() => import("./pages/hubs/ApplicationsHubPage"));
const LearnHubPage = lazy(() => import("./pages/hubs/LearnHubPage"));

// ===== Legal & info — lazy =====
const ContactPage = lazy(() => import("./pages/legal/ContactPage"));
const PrivacyPolicyPage = lazy(() => import("./pages/legal/PrivacyPolicyPage"));
const TermsPage = lazy(() => import("./pages/legal/TermsPage"));
const DisclaimerPage = lazy(() => import("./pages/legal/DisclaimerPage"));
const AboutPage = lazy(() => import("./pages/legal/AboutPage"));
const AuthorPage = lazy(() => import("./pages/AuthorPage"));
const GlossaryPage = lazy(() => import("./pages/GlossaryPage"));
const EmbedGeneratorPage = lazy(() => import("./pages/EmbedGeneratorPage"));
const PracticePage = lazy(() => import("./pages/PracticePage"));
const HistoryPage = lazy(() => import("./pages/HistoryPage"));
const VisualizationLabPage = lazy(() => import("./pages/VisualizationLabPage"));
const AdminReportsPage = lazy(() => import("./pages/AdminReportsPage"));
// (DifferentialEquationGuidePage is imported eagerly above)

// ===== Standalone calculator pages — lazy =====
const AntiDerivativeCalculatorPage = lazy(() => import("./pages/calculators/AntiDerivativeCalculatorPage"));
const BernoulliEquationCalculatorPage = lazy(() => import("./pages/calculators/BernoulliEquationCalculatorPage"));
const ChainRuleCalculatorPage = lazy(() => import("./pages/calculators/ChainRuleCalculatorPage"));
const DiscriminantCalculatorPage = lazy(() => import("./pages/calculators/DiscriminantCalculatorPage"));
const DomainRangeCalculatorPage = lazy(() => import("./pages/calculators/DomainRangeCalculatorPage"));
const EulerMethodCalculatorPage = lazy(() => import("./pages/calculators/EulerMethodCalculatorPage"));
const ImplicitDifferentiationCalculatorPage = lazy(() => import("./pages/calculators/ImplicitDifferentiationCalculatorPage"));
const InflectionPointCalculatorPage = lazy(() => import("./pages/calculators/InflectionPointCalculatorPage"));
const IntegratingFactorCalculatorPage = lazy(() => import("./pages/calculators/IntegratingFactorCalculatorPage"));
const PartialDerivativeCalculatorPage = lazy(() => import("./pages/calculators/PartialDerivativeCalculatorPage"));
const PolynomialExpansionCalculatorPage = lazy(() => import("./pages/calculators/PolynomialExpansionCalculatorPage"));
const PowerSeriesCalculatorPage = lazy(() => import("./pages/calculators/PowerSeriesCalculatorPage"));
const QuadraticFormulaCalculatorPage = lazy(() => import("./pages/calculators/QuadraticFormulaCalculatorPage"));
const QuotientRuleCalculatorPage = lazy(() => import("./pages/calculators/QuotientRuleCalculatorPage"));
const SlopeFieldCalculatorPage = lazy(() => import("./pages/calculators/SlopeFieldCalculatorPage"));
const USubstitutionCalculatorPage = lazy(() => import("./pages/calculators/USubstitutionCalculatorPage"));
const StatisticsCalculatorPage = lazy(() => import("./pages/calculators/StatisticsCalculatorPage"));
const CombinatoricsCalculatorPage = lazy(() => import("./pages/calculators/CombinatoricsCalculatorPage"));
const VectorCalculusCalculatorPage = lazy(() => import("./pages/calculators/VectorCalculusCalculatorPage"));
const LinearAlgebraCalculatorPage = lazy(() => import("./pages/calculators/LinearAlgebraCalculatorPage"));
const ComplexAnalysisCalculatorPage = lazy(() => import("./pages/calculators/ComplexAnalysisCalculatorPage"));
const NumericalMethodsCalculatorPage = lazy(() => import("./pages/calculators/NumericalMethodsCalculatorPage"));
const FourierCalculatorPage = lazy(() => import("./pages/calculators/FourierCalculatorPage"));
const ProbabilityCalculatorPage = lazy(() => import("./pages/calculators/ProbabilityCalculatorPage"));
const GeometryCalculatorPage = lazy(() => import("./pages/calculators/GeometryCalculatorPage"));

// ===== Standalone solver pages — lazy =====
const ExactEquationSolverPage = lazy(() => import("./pages/solvers/ExactEquationSolverPage"));
const FirstOrderODESolverPage = lazy(() => import("./pages/solvers/FirstOrderODESolverPage"));
const GeneralSolutionCalculatorPage = lazy(() => import("./pages/solvers/GeneralSolutionCalculatorPage"));
const InitialValueProblemSolverPage = lazy(() => import("./pages/solvers/InitialValueProblemSolverPage"));
const NonhomogeneousEquationSolverPage = lazy(() => import("./pages/solvers/NonhomogeneousEquationSolverPage"));
const PartialDiffEqSolverPage = lazy(() => import("./pages/solvers/PartialDiffEqSolverPage"));
const ReductionOfOrderSolverPage = lazy(() => import("./pages/solvers/ReductionOfOrderSolverPage"));
const SecondOrderODESolverPage = lazy(() => import("./pages/solvers/SecondOrderODESolverPage"));
const SystemsOfDESolverPage = lazy(() => import("./pages/solvers/SystemsOfDESolverPage"));

// ===== Standalone tutorial pages — lazy =====
const ExactnessTutorialPage = lazy(() => import("./pages/tutorials/ExactnessTutorialPage"));
const HowToFindDiscriminantPage = lazy(() => import("./pages/tutorials/HowToFindDiscriminantPage"));
const ImplicitDifferentiationTutorialPage = lazy(() => import("./pages/tutorials/ImplicitDifferentiationTutorialPage"));
const IntroductionToDEPage = lazy(() => import("./pages/tutorials/IntroductionToDEPage"));
const LaplaceTransformTutorialPage = lazy(() => import("./pages/tutorials/LaplaceTransformTutorialPage"));
const LogisticGrowthEquationPage = lazy(() => import("./pages/tutorials/LogisticGrowthEquationPage"));
const OrthogonalTrajectoriesPage = lazy(() => import("./pages/tutorials/OrthogonalTrajectoriesPage"));
const PartialDerivativesTutorialPage = lazy(() => import("./pages/tutorials/PartialDerivativesTutorialPage"));
const PopulationGrowthDEPage = lazy(() => import("./pages/tutorials/PopulationGrowthDEPage"));
const PowerSeriesMethodPage = lazy(() => import("./pages/tutorials/PowerSeriesMethodPage"));
const SeparationOfVariablesPage = lazy(() => import("./pages/tutorials/SeparationOfVariablesPage"));
const SlopeFieldsTutorialPage = lazy(() => import("./pages/tutorials/SlopeFieldsTutorialPage"));
const UndeterminedCoefficientsTutorialPage = lazy(() => import("./pages/tutorials/UndeterminedCoefficientsTutorialPage"));
const VariationOfParametersPage = lazy(() => import("./pages/tutorials/VariationOfParametersPage"));

// ===== Standalone example pages — lazy =====
const B24acDiscriminantPage = lazy(() => import("./pages/examples/B24acDiscriminantPage"));
const FindDiscriminantExamplePage = lazy(() => import("./pages/examples/FindDiscriminantExamplePage"));
const InterceptFormulaQuadraticPage = lazy(() => import("./pages/examples/InterceptFormulaQuadraticPage"));
const QuadraticDiscriminantExamplePage = lazy(() => import("./pages/examples/QuadraticDiscriminantExamplePage"));

// ===== Standalone solve pages — lazy =====
const IntegralDxXPage = lazy(() => import("./pages/solve/IntegralDxXPage"));
const IntegralOf1X3Page = lazy(() => import("./pages/solve/IntegralOf1X3Page"));
const IntegralOf5XPage = lazy(() => import("./pages/solve/IntegralOf5XPage"));
const QuadraticPolynomialPage = lazy(() => import("./pages/solve/QuadraticPolynomialPage"));
const SecondDegreePolynomialPage = lazy(() => import("./pages/solve/SecondDegreePolynomialPage"));

// Helper component for old URL redirects with slug parameter
const OldRedirect = ({ prefix }: { prefix: string }) => {
  const { slug } = useParams();
  return <Navigate to={`${prefix}/${slug}`} replace />;
};

const DynamicRoute = ({ type }: { type: PageType }) => {
  const { slug } = useParams<{ slug: string }>();
  return <DynamicPageRenderer type={type} slug={slug ?? ""} />;
};

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    // Init early so the entry ad can fire ~1–2s after landing,
    // while still yielding to first paint via a small defer.
    // TEMPORARILY DISABLED during Google AdSense review — do not run
    // competing ad networks while under review.
    // const id = window.setTimeout(() => initAdTriggers(), 300);
    const id = -1;
    // Warm only the two most-likely next routes, and only well after first
    // paint, so prefetch never competes with the current page's hydration
    // or the heavy solver chunk on the homepage.
    idlePrefetch(
      [
        () => import("./pages/hubs/CalculatorsHubPage"),
        () => import("./pages/hubs/SolversHubPage"),
      ],
      3500
    );
    return () => window.clearTimeout(id);
  }, []);

  return (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <ErrorBoundary>
            <Suspense fallback={<RouteLoader />}>
              <Routes>
              <Route path="/" element={<DifferentialEquationCalculator />} />

              {/* 301-style client redirects from old /differential-equation-calculator/* paths */}
              <Route path="/differential-equation-calculator" element={<Navigate to="/" replace />} />
              <Route path="/differential-equation-calculator/calculators" element={<Navigate to="/calculators" replace />} />
              <Route path="/differential-equation-calculator/solvers" element={<Navigate to="/solvers" replace />} />
              <Route path="/differential-equation-calculator/examples" element={<Navigate to="/examples" replace />} />
              <Route path="/differential-equation-calculator/tutorials" element={<Navigate to="/tutorials" replace />} />
              <Route path="/differential-equation-calculator/methods/*" element={<Navigate to="/tutorials" replace />} />
              <Route path="/differential-equation-calculator/solve" element={<Navigate to="/solve" replace />} />
              <Route path="/differential-equation-calculator/applications" element={<Navigate to="/applications" replace />} />
              <Route path="/differential-equation-calculator/learn" element={<Navigate to="/learn" replace />} />
              <Route path="/differential-equation-calculator/calculators/:slug" element={<OldRedirect prefix="/calculators" />} />
              <Route path="/differential-equation-calculator/solvers/:slug" element={<OldRedirect prefix="/solvers" />} />
              <Route path="/differential-equation-calculator/examples/:slug" element={<OldRedirect prefix="/examples" />} />
              <Route path="/differential-equation-calculator/tutorials/:slug" element={<OldRedirect prefix="/tutorials" />} />
              <Route path="/differential-equation-calculator/solve/:slug" element={<OldRedirect prefix="/solve" />} />
              <Route path="/differential-equation-calculator/applications/:slug" element={<OldRedirect prefix="/applications" />} />
              <Route path="/differential-equation-calculator/learn/:slug" element={<OldRedirect prefix="/learn" />} />
              <Route path="/differential-equation-calculator/contact" element={<Navigate to="/contact" replace />} />
              <Route path="/differential-equation-calculator/privacy-policy" element={<Navigate to="/privacy-policy" replace />} />
              <Route path="/differential-equation-calculator/terms" element={<Navigate to="/terms" replace />} />
              <Route path="/differential-equation-calculator/disclaimer" element={<Navigate to="/disclaimer" replace />} />
              <Route path="/differential-equation-calculator/about" element={<Navigate to="/about" replace />} />

              {/* Hub pages */}
              <Route path={`/calculators`} element={<CalculatorsHubPage />} />
              <Route path={`/solvers`} element={<SolversHubPage />} />
              <Route path={`/examples`} element={<ExamplesHubPage />} />
              <Route path={`/tutorials`} element={<TutorialsHubPage />} />
              <Route path={`/methods`} element={<Navigate to={`/tutorials`} replace />} />
              <Route path={`/solve`} element={<SolveHubPage />} />
              <Route path={`/applications`} element={<ApplicationsHubPage />} />
              <Route path={`/learn`} element={<LearnHubPage />} />

              {/* Legal & info pages */}
              <Route path={`/contact`} element={<ContactPage />} />
              <Route path={`/privacy-policy`} element={<PrivacyPolicyPage />} />
              <Route path={`/terms`} element={<TermsPage />} />
              <Route path={`/disclaimer`} element={<DisclaimerPage />} />
              <Route path={`/about`} element={<AboutPage />} />
              <Route path={`/author`} element={<AuthorPage />} />
              <Route path={`/glossary`} element={<GlossaryPage />} />
              <Route path={`/embed`} element={<EmbedGeneratorPage />} />
              <Route path={`/practice`} element={<PracticePage />} />
              <Route path={`/history`} element={<HistoryPage />} />
              <Route path={`/visualization-lab`} element={<VisualizationLabPage />} />
              <Route path={`/admin/reports`} element={<AdminReportsPage />} />
              <Route path="/guides/differential-equation" element={<DifferentialEquationGuidePage />} />

              {/* Standalone calculator pages */}
              <Route path={`/calculators/anti-derivative-calculator`} element={<AntiDerivativeCalculatorPage />} />
              <Route path={`/calculators/bernoulli-equation-calculator`} element={<BernoulliEquationCalculatorPage />} />
              <Route path={`/calculators/chain-rule-derivative-calculator`} element={<ChainRuleCalculatorPage />} />
              <Route path={`/calculators/chain-rule-calculator`} element={<ChainRuleCalculatorPage />} />
              <Route path={`/calculators/discriminant-calculator`} element={<DiscriminantCalculatorPage />} />
              <Route path={`/calculators/domain-range-calculator`} element={<DomainRangeCalculatorPage />} />
              <Route path={`/calculators/euler-method-calculator`} element={<EulerMethodCalculatorPage />} />
              <Route path={`/calculators/improved-euler-method-calculator`} element={<EulerMethodCalculatorPage />} />
              <Route path={`/calculators/implicit-differentiation-calculator`} element={<ImplicitDifferentiationCalculatorPage />} />
              <Route path={`/calculators/inflection-point-calculator`} element={<InflectionPointCalculatorPage />} />
              <Route path={`/calculators/integrating-factor-calculator`} element={<IntegratingFactorCalculatorPage />} />
              <Route path={`/calculators/partial-derivative-calculator`} element={<PartialDerivativeCalculatorPage />} />
              <Route path={`/calculators/polynomial-expansion-calculator`} element={<PolynomialExpansionCalculatorPage />} />
              <Route path={`/calculators/power-series-calculator`} element={<PowerSeriesCalculatorPage />} />
              <Route path={`/calculators/quadratic-formula-calculator`} element={<QuadraticFormulaCalculatorPage />} />
              <Route path={`/calculators/quotient-rule-calculator`} element={<QuotientRuleCalculatorPage />} />
              <Route path={`/calculators/slope-field-calculator`} element={<SlopeFieldCalculatorPage />} />
              <Route path={`/calculators/u-substitution-calculator`} element={<USubstitutionCalculatorPage />} />
              <Route path={`/calculators/statistics-calculator`} element={<StatisticsCalculatorPage />} />
              <Route path={`/calculators/combinatorics-calculator`} element={<CombinatoricsCalculatorPage />} />
              <Route path={`/calculators/vector-calculus-calculator`} element={<VectorCalculusCalculatorPage />} />
              <Route path={`/calculators/linear-algebra-calculator`} element={<LinearAlgebraCalculatorPage />} />
              <Route path={`/calculators/complex-analysis-calculator`} element={<ComplexAnalysisCalculatorPage />} />
              <Route path={`/calculators/numerical-methods-calculator`} element={<NumericalMethodsCalculatorPage />} />
              <Route path={`/calculators/fourier-calculator`} element={<FourierCalculatorPage />} />
              <Route path={`/calculators/probability-calculator`} element={<ProbabilityCalculatorPage />} />
              <Route path={`/calculators/geometry-calculator`} element={<GeometryCalculatorPage />} />

              {/* Standalone solver pages */}
              <Route path={`/solvers/exact-equation-solver`} element={<ExactEquationSolverPage />} />
              <Route path={`/solvers/first-order-ode-solver`} element={<FirstOrderODESolverPage />} />
              <Route path={`/solvers/general-solution-calculator`} element={<GeneralSolutionCalculatorPage />} />
              <Route path={`/solvers/initial-value-problem-solver`} element={<InitialValueProblemSolverPage />} />
              <Route path={`/solvers/nonhomogeneous-equation-solver`} element={<NonhomogeneousEquationSolverPage />} />
              <Route path={`/solvers/partial-differential-equation-solver`} element={<PartialDiffEqSolverPage />} />
              <Route path={`/solvers/partial-diff-eq-solver`} element={<PartialDiffEqSolverPage />} />
              <Route path={`/solvers/reduction-of-order`} element={<ReductionOfOrderSolverPage />} />
              <Route path={`/solvers/second-order-ode-solver`} element={<SecondOrderODESolverPage />} />
              <Route path={`/solvers/systems-of-differential-equations`} element={<SystemsOfDESolverPage />} />
              <Route path={`/solvers/systems-of-de-solver`} element={<SystemsOfDESolverPage />} />

              {/* Standalone tutorial pages */}
              <Route path={`/tutorials/exactness-of-differential-equation`} element={<ExactnessTutorialPage />} />
              <Route path={`/tutorials/test-for-exactness`} element={<ExactnessTutorialPage />} />
              <Route path={`/tutorials/how-to-find-discriminant`} element={<HowToFindDiscriminantPage />} />
              <Route path={`/tutorials/implicit-differentiation-partial-derivatives`} element={<ImplicitDifferentiationTutorialPage />} />
              <Route path={`/tutorials/introduction-to-differential-equations`} element={<IntroductionToDEPage />} />
              <Route path={`/tutorials/laplace-transform`} element={<LaplaceTransformTutorialPage />} />
              <Route path={`/tutorials/logistic-growth-equation`} element={<LogisticGrowthEquationPage />} />
              <Route path={`/tutorials/orthogonal-trajectories`} element={<OrthogonalTrajectoriesPage />} />
              <Route path={`/tutorials/partial-derivatives-introduction`} element={<PartialDerivativesTutorialPage />} />
              <Route path={`/tutorials/population-growth-differential-equation`} element={<PopulationGrowthDEPage />} />
              <Route path={`/tutorials/slope-fields`} element={<SlopeFieldsTutorialPage />} />
              <Route path={`/tutorials/separation-of-variables`} element={<SeparationOfVariablesPage />} />
              <Route path={`/tutorials/phase-portrait-tutorial`} element={<IntroductionToDEPage />} />

              {/* Standalone method pages */}
              <Route path={`/methods/power-series-method`} element={<PowerSeriesMethodPage />} />
              <Route path={`/methods/separation-of-variables`} element={<SeparationOfVariablesPage />} />
              <Route path={`/methods/undetermined-coefficients`} element={<UndeterminedCoefficientsTutorialPage />} />
              <Route path={`/methods/variation-of-parameters`} element={<VariationOfParametersPage />} />
              <Route path={`/methods/integrating-factor-method-tutorial`} element={<IntegratingFactorCalculatorPage />} />
              <Route path={`/methods/runge-kutta-method`} element={<EulerMethodCalculatorPage />} />

              {/* Standalone example pages */}
              <Route path={`/examples/b2-4ac-discriminant`} element={<B24acDiscriminantPage />} />
              <Route path={`/examples/find-discriminant`} element={<FindDiscriminantExamplePage />} />
              <Route path={`/examples/intercept-formula-quadratic`} element={<InterceptFormulaQuadraticPage />} />
              <Route path={`/examples/quadratic-discriminant`} element={<QuadraticDiscriminantExamplePage />} />
              <Route path={`/examples/rl-circuit-differential-equation`} element={<IntroductionToDEPage />} />

              {/* Standalone solve pages */}
              <Route path={`/solve/integral-dx-x`} element={<IntegralDxXPage />} />
              <Route path={`/solve/integral-of-1-x-3`} element={<IntegralOf1X3Page />} />
              <Route path={`/solve/integral-5-x`} element={<IntegralOf5XPage />} />
              <Route path={`/solve/quadratic-polynomial`} element={<QuadraticPolynomialPage />} />
              <Route path={`/solve/second-degree-polynomial`} element={<SecondDegreePolynomialPage />} />

              {/* Dynamic content pages */}
              <Route path="/calculators/:slug" element={<DynamicRoute type="calculator" />} />
              <Route path="/solvers/:slug" element={<DynamicRoute type="solver" />} />
              <Route path="/examples/:slug" element={<DynamicRoute type="example" />} />
              <Route path="/tutorials/:slug" element={<DynamicRoute type="tutorial" />} />
              <Route path="/methods/:slug" element={<DynamicRoute type="method" />} />
              <Route path="/solve/:slug" element={<DynamicRoute type="solve" />} />
              <Route path="/learn/:slug" element={<DynamicRoute type="tutorial" />} />
              <Route path="/applications/:slug" element={<DynamicRoute type="tutorial" />} />

              <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            <Suspense fallback={null}>
              <CookieConsentBanner />
            </Suspense>
          </ErrorBoundary>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
  );
};

export default App;
