import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import DynamicPageRenderer from "./components/DynamicPageRenderer";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import DifferentialEquationCalculator from "./pages/DifferentialEquationCalculator";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ui/ScrollToTop";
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

// Standalone calculator pages
import AntiDerivativeCalculatorPage from "./pages/calculators/AntiDerivativeCalculatorPage";
import BernoulliEquationCalculatorPage from "./pages/calculators/BernoulliEquationCalculatorPage";
import ChainRuleCalculatorPage from "./pages/calculators/ChainRuleCalculatorPage";
import DiscriminantCalculatorPage from "./pages/calculators/DiscriminantCalculatorPage";
import DomainRangeCalculatorPage from "./pages/calculators/DomainRangeCalculatorPage";
import EulerMethodCalculatorPage from "./pages/calculators/EulerMethodCalculatorPage";
import ImplicitDifferentiationCalculatorPage from "./pages/calculators/ImplicitDifferentiationCalculatorPage";
import InflectionPointCalculatorPage from "./pages/calculators/InflectionPointCalculatorPage";
import IntegratingFactorCalculatorPage from "./pages/calculators/IntegratingFactorCalculatorPage";
import PartialDerivativeCalculatorPage from "./pages/calculators/PartialDerivativeCalculatorPage";
import PolynomialExpansionCalculatorPage from "./pages/calculators/PolynomialExpansionCalculatorPage";
import PowerSeriesCalculatorPage from "./pages/calculators/PowerSeriesCalculatorPage";
import QuadraticFormulaCalculatorPage from "./pages/calculators/QuadraticFormulaCalculatorPage";
import QuotientRuleCalculatorPage from "./pages/calculators/QuotientRuleCalculatorPage";
import SlopeFieldCalculatorPage from "./pages/calculators/SlopeFieldCalculatorPage";
import USubstitutionCalculatorPage from "./pages/calculators/USubstitutionCalculatorPage";

// Standalone solver pages
import ExactEquationSolverPage from "./pages/solvers/ExactEquationSolverPage";
import FirstOrderODESolverPage from "./pages/solvers/FirstOrderODESolverPage";
import GeneralSolutionCalculatorPage from "./pages/solvers/GeneralSolutionCalculatorPage";
import InitialValueProblemSolverPage from "./pages/solvers/InitialValueProblemSolverPage";
import NonhomogeneousEquationSolverPage from "./pages/solvers/NonhomogeneousEquationSolverPage";
import PartialDiffEqSolverPage from "./pages/solvers/PartialDiffEqSolverPage";
import ReductionOfOrderSolverPage from "./pages/solvers/ReductionOfOrderSolverPage";
import SecondOrderODESolverPage from "./pages/solvers/SecondOrderODESolverPage";
import SystemsOfDESolverPage from "./pages/solvers/SystemsOfDESolverPage";

// Standalone tutorial pages
import ExactnessTutorialPage from "./pages/tutorials/ExactnessTutorialPage";
import HowToFindDiscriminantPage from "./pages/tutorials/HowToFindDiscriminantPage";
import ImplicitDifferentiationTutorialPage from "./pages/tutorials/ImplicitDifferentiationTutorialPage";
import IntroductionToDEPage from "./pages/tutorials/IntroductionToDEPage";
import LaplaceTransformTutorialPage from "./pages/tutorials/LaplaceTransformTutorialPage";
import LogisticGrowthEquationPage from "./pages/tutorials/LogisticGrowthEquationPage";
import OrthogonalTrajectoriesPage from "./pages/tutorials/OrthogonalTrajectoriesPage";
import PartialDerivativesTutorialPage from "./pages/tutorials/PartialDerivativesTutorialPage";
import PopulationGrowthDEPage from "./pages/tutorials/PopulationGrowthDEPage";
import PowerSeriesMethodPage from "./pages/tutorials/PowerSeriesMethodPage";
import SeparationOfVariablesPage from "./pages/tutorials/SeparationOfVariablesPage";
import SlopeFieldsTutorialPage from "./pages/tutorials/SlopeFieldsTutorialPage";
import UndeterminedCoefficientsTutorialPage from "./pages/tutorials/UndeterminedCoefficientsTutorialPage";
import VariationOfParametersPage from "./pages/tutorials/VariationOfParametersPage";

// Standalone example pages
import B24acDiscriminantPage from "./pages/examples/B24acDiscriminantPage";
import FindDiscriminantExamplePage from "./pages/examples/FindDiscriminantExamplePage";
import InterceptFormulaQuadraticPage from "./pages/examples/InterceptFormulaQuadraticPage";
import QuadraticDiscriminantExamplePage from "./pages/examples/QuadraticDiscriminantExamplePage";

// Standalone solve pages
import IntegralDxXPage from "./pages/solve/IntegralDxXPage";
import IntegralOf1X3Page from "./pages/solve/IntegralOf1X3Page";
import IntegralOf5XPage from "./pages/solve/IntegralOf5XPage";
import QuadraticPolynomialPage from "./pages/solve/QuadraticPolynomialPage";
import SecondDegreePolynomialPage from "./pages/solve/SecondDegreePolynomialPage";

const queryClient = new QueryClient();

// Generate all static routes from page configs
const typeToPrefix: Record<PageType, string> = {
  calculator: "/calculators",
  solver: "/solvers",
  example: "/examples",
  tutorial: "/tutorials",
  method: "/methods",
  solve: "/solve",
};

const allTypes: PageType[] = ["calculator", "solver", "example", "tutorial", "method", "solve"];

const staticPageRoutes = allTypes.flatMap((type) =>
  getPagesByType(type).map((page) => ({
    path: `${typeToPrefix[type]}/${page.slug}`,
    type,
    slug: page.slug,
  }))
);

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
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

            {/* Standalone calculator pages */}
            <Route path={`${prefix}/calculators/anti-derivative-calculator`} element={<AntiDerivativeCalculatorPage />} />
            <Route path={`${prefix}/calculators/bernoulli-equation-calculator`} element={<BernoulliEquationCalculatorPage />} />
            <Route path={`${prefix}/calculators/chain-rule-derivative-calculator`} element={<ChainRuleCalculatorPage />} />
            <Route path={`${prefix}/calculators/chain-rule-calculator`} element={<ChainRuleCalculatorPage />} />
            <Route path={`${prefix}/calculators/discriminant-calculator`} element={<DiscriminantCalculatorPage />} />
            <Route path={`${prefix}/calculators/domain-range-calculator`} element={<DomainRangeCalculatorPage />} />
            <Route path={`${prefix}/calculators/euler-method-calculator`} element={<EulerMethodCalculatorPage />} />
            <Route path={`${prefix}/calculators/improved-euler-method-calculator`} element={<EulerMethodCalculatorPage />} />
            <Route path={`${prefix}/calculators/implicit-differentiation-calculator`} element={<ImplicitDifferentiationCalculatorPage />} />
            <Route path={`${prefix}/calculators/inflection-point-calculator`} element={<InflectionPointCalculatorPage />} />
            <Route path={`${prefix}/calculators/integrating-factor-calculator`} element={<IntegratingFactorCalculatorPage />} />
            <Route path={`${prefix}/calculators/partial-derivative-calculator`} element={<PartialDerivativeCalculatorPage />} />
            <Route path={`${prefix}/calculators/polynomial-expansion-calculator`} element={<PolynomialExpansionCalculatorPage />} />
            <Route path={`${prefix}/calculators/power-series-calculator`} element={<PowerSeriesCalculatorPage />} />
            <Route path={`${prefix}/calculators/quadratic-formula-calculator`} element={<QuadraticFormulaCalculatorPage />} />
            <Route path={`${prefix}/calculators/quotient-rule-calculator`} element={<QuotientRuleCalculatorPage />} />
            <Route path={`${prefix}/calculators/slope-field-calculator`} element={<SlopeFieldCalculatorPage />} />
            <Route path={`${prefix}/calculators/u-substitution-calculator`} element={<USubstitutionCalculatorPage />} />

            {/* Standalone solver pages */}
            <Route path={`${prefix}/solvers/exact-equation-solver`} element={<ExactEquationSolverPage />} />
            <Route path={`${prefix}/solvers/first-order-ode-solver`} element={<FirstOrderODESolverPage />} />
            <Route path={`${prefix}/solvers/general-solution-calculator`} element={<GeneralSolutionCalculatorPage />} />
            <Route path={`${prefix}/solvers/initial-value-problem-solver`} element={<InitialValueProblemSolverPage />} />
            <Route path={`${prefix}/solvers/nonhomogeneous-equation-solver`} element={<NonhomogeneousEquationSolverPage />} />
            <Route path={`${prefix}/solvers/partial-differential-equation-solver`} element={<PartialDiffEqSolverPage />} />
            <Route path={`${prefix}/solvers/partial-diff-eq-solver`} element={<PartialDiffEqSolverPage />} />
            <Route path={`${prefix}/solvers/reduction-of-order`} element={<ReductionOfOrderSolverPage />} />
            <Route path={`${prefix}/solvers/second-order-ode-solver`} element={<SecondOrderODESolverPage />} />
            <Route path={`${prefix}/solvers/systems-of-differential-equations`} element={<SystemsOfDESolverPage />} />
            <Route path={`${prefix}/solvers/systems-of-de-solver`} element={<SystemsOfDESolverPage />} />

            {/* Standalone tutorial pages */}
            <Route path={`${prefix}/tutorials/exactness-of-differential-equation`} element={<ExactnessTutorialPage />} />
            <Route path={`${prefix}/tutorials/test-for-exactness`} element={<ExactnessTutorialPage />} />
            <Route path={`${prefix}/tutorials/how-to-find-discriminant`} element={<HowToFindDiscriminantPage />} />
            <Route path={`${prefix}/tutorials/implicit-differentiation-partial-derivatives`} element={<ImplicitDifferentiationTutorialPage />} />
            <Route path={`${prefix}/tutorials/introduction-to-differential-equations`} element={<IntroductionToDEPage />} />
            <Route path={`${prefix}/tutorials/laplace-transform`} element={<LaplaceTransformTutorialPage />} />
            <Route path={`${prefix}/tutorials/logistic-growth-equation`} element={<LogisticGrowthEquationPage />} />
            <Route path={`${prefix}/tutorials/orthogonal-trajectories`} element={<OrthogonalTrajectoriesPage />} />
            <Route path={`${prefix}/tutorials/partial-derivatives-introduction`} element={<PartialDerivativesTutorialPage />} />
            <Route path={`${prefix}/tutorials/population-growth-differential-equation`} element={<PopulationGrowthDEPage />} />
            <Route path={`${prefix}/tutorials/slope-fields`} element={<SlopeFieldsTutorialPage />} />
            <Route path={`${prefix}/tutorials/separation-of-variables`} element={<SeparationOfVariablesPage />} />
            <Route path={`${prefix}/tutorials/phase-portrait-tutorial`} element={<IntroductionToDEPage />} />

            {/* Standalone method pages */}
            <Route path={`${prefix}/methods/power-series-method`} element={<PowerSeriesMethodPage />} />
            <Route path={`${prefix}/methods/separation-of-variables`} element={<SeparationOfVariablesPage />} />
            <Route path={`${prefix}/methods/undetermined-coefficients`} element={<UndeterminedCoefficientsTutorialPage />} />
            <Route path={`${prefix}/methods/variation-of-parameters`} element={<VariationOfParametersPage />} />
            <Route path={`${prefix}/methods/integrating-factor-method-tutorial`} element={<IntegratingFactorCalculatorPage />} />
            <Route path={`${prefix}/methods/runge-kutta-method`} element={<EulerMethodCalculatorPage />} />

            {/* Standalone example pages */}
            <Route path={`${prefix}/examples/b2-4ac-discriminant`} element={<B24acDiscriminantPage />} />
            <Route path={`${prefix}/examples/find-discriminant`} element={<FindDiscriminantExamplePage />} />
            <Route path={`${prefix}/examples/intercept-formula-quadratic`} element={<InterceptFormulaQuadraticPage />} />
            <Route path={`${prefix}/examples/quadratic-discriminant`} element={<QuadraticDiscriminantExamplePage />} />
            <Route path={`${prefix}/examples/rl-circuit-differential-equation`} element={<IntroductionToDEPage />} />

            {/* Standalone solve pages */}
            <Route path={`${prefix}/solve/integral-dx-x`} element={<IntegralDxXPage />} />
            <Route path={`${prefix}/solve/integral-of-1-x-3`} element={<IntegralOf1X3Page />} />
            <Route path={`${prefix}/solve/integral-5-x`} element={<IntegralOf5XPage />} />
            <Route path={`${prefix}/solve/quadratic-polynomial`} element={<QuadraticPolynomialPage />} />
            <Route path={`${prefix}/solve/second-degree-polynomial`} element={<SecondDegreePolynomialPage />} />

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
