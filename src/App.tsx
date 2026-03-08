import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import DynamicPageRenderer from "./components/DynamicPageRenderer";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import DifferentialEquationCalculator from "./pages/DifferentialEquationCalculator";
import NotFound from "./pages/NotFound";

// Hub pages
import CalculatorsHubPage from "./pages/hubs/CalculatorsHubPage";
import SolversHubPage from "./pages/hubs/SolversHubPage";
import ExamplesHubPage from "./pages/hubs/ExamplesHubPage";
import TutorialsHubPage from "./pages/hubs/TutorialsHubPage";
import SolveHubPage from "./pages/hubs/SolveHubPage";
import ApplicationsHubPage from "./pages/hubs/ApplicationsHubPage";
import LearnHubPage from "./pages/hubs/LearnHubPage";

// Static calculator pages (legacy)
import DiscriminantCalculatorPage from "./pages/calculators/DiscriminantCalculatorPage";
import PartialDerivativeCalculatorPage from "./pages/calculators/PartialDerivativeCalculatorPage";
import IntegratingFactorCalculatorPage from "./pages/calculators/IntegratingFactorCalculatorPage";
import USubstitutionCalculatorPage from "./pages/calculators/USubstitutionCalculatorPage";
import QuadraticFormulaCalculatorPage from "./pages/calculators/QuadraticFormulaCalculatorPage";
import DomainRangeCalculatorPage from "./pages/calculators/DomainRangeCalculatorPage";
import BernoulliEquationCalculatorPage from "./pages/calculators/BernoulliEquationCalculatorPage";
import SlopeFieldCalculatorPage from "./pages/calculators/SlopeFieldCalculatorPage";
import AntiDerivativeCalculatorPage from "./pages/calculators/AntiDerivativeCalculatorPage";
import ImplicitDifferentiationCalculatorPage from "./pages/calculators/ImplicitDifferentiationCalculatorPage";
import ChainRuleCalculatorPage from "./pages/calculators/ChainRuleCalculatorPage";
import QuotientRuleCalculatorPage from "./pages/calculators/QuotientRuleCalculatorPage";
import PowerSeriesCalculatorPage from "./pages/calculators/PowerSeriesCalculatorPage";
import InflectionPointCalculatorPage from "./pages/calculators/InflectionPointCalculatorPage";
import EulerMethodCalculatorPage from "./pages/calculators/EulerMethodCalculatorPage";
import PolynomialExpansionCalculatorPage from "./pages/calculators/PolynomialExpansionCalculatorPage";

// Static solver pages (legacy)
import ExactEquationSolverPage from "./pages/solvers/ExactEquationSolverPage";
import SecondOrderODESolverPage from "./pages/solvers/SecondOrderODESolverPage";
import NonhomogeneousEquationSolverPage from "./pages/solvers/NonhomogeneousEquationSolverPage";
import GeneralSolutionCalculatorPage from "./pages/solvers/GeneralSolutionCalculatorPage";
import FirstOrderODESolverPage from "./pages/solvers/FirstOrderODESolverPage";
import ReductionOfOrderSolverPage from "./pages/solvers/ReductionOfOrderSolverPage";
import SystemsOfDESolverPage from "./pages/solvers/SystemsOfDESolverPage";
import PartialDiffEqSolverPage from "./pages/solvers/PartialDiffEqSolverPage";
import InitialValueProblemSolverPage from "./pages/solvers/InitialValueProblemSolverPage";

// Static example pages (legacy)
import QuadraticDiscriminantExamplePage from "./pages/examples/QuadraticDiscriminantExamplePage";
import FindDiscriminantExamplePage from "./pages/examples/FindDiscriminantExamplePage";
import B24acDiscriminantPage from "./pages/examples/B24acDiscriminantPage";
import InterceptFormulaQuadraticPage from "./pages/examples/InterceptFormulaQuadraticPage";

// Static tutorial pages (legacy)
import PartialDerivativesTutorialPage from "./pages/tutorials/PartialDerivativesTutorialPage";
import HowToFindDiscriminantPage from "./pages/tutorials/HowToFindDiscriminantPage";
import ImplicitDifferentiationTutorialPage from "./pages/tutorials/ImplicitDifferentiationTutorialPage";
import UndeterminedCoefficientsTutorialPage from "./pages/tutorials/UndeterminedCoefficientsTutorialPage";
import SlopeFieldsTutorialPage from "./pages/tutorials/SlopeFieldsTutorialPage";
import OrthogonalTrajectoriesPage from "./pages/tutorials/OrthogonalTrajectoriesPage";
import VariationOfParametersPage from "./pages/tutorials/VariationOfParametersPage";
import ExactnessTutorialPage from "./pages/tutorials/ExactnessTutorialPage";
import LogisticGrowthEquationPage from "./pages/tutorials/LogisticGrowthEquationPage";
import PopulationGrowthDEPage from "./pages/tutorials/PopulationGrowthDEPage";
import SeparationOfVariablesPage from "./pages/tutorials/SeparationOfVariablesPage";
import PowerSeriesMethodPage from "./pages/tutorials/PowerSeriesMethodPage";
import LaplaceTransformTutorialPage from "./pages/tutorials/LaplaceTransformTutorialPage";
import IntroductionToDEPage from "./pages/tutorials/IntroductionToDEPage";

// Static solve pages (legacy)
import IntegralOf1X3Page from "./pages/solve/IntegralOf1X3Page";
import QuadraticPolynomialPage from "./pages/solve/QuadraticPolynomialPage";
import SecondDegreePolynomialPage from "./pages/solve/SecondDegreePolynomialPage";
import IntegralOf5XPage from "./pages/solve/IntegralOf5XPage";
import IntegralDxXPage from "./pages/solve/IntegralDxXPage";

// Legal & info pages
import ContactPage from "./pages/legal/ContactPage";
import PrivacyPolicyPage from "./pages/legal/PrivacyPolicyPage";
import TermsPage from "./pages/legal/TermsPage";
import DisclaimerPage from "./pages/legal/DisclaimerPage";
import AboutPage from "./pages/legal/AboutPage";

const queryClient = new QueryClient();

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
            <Route path="/differential-equation-calculator/calculators" element={<CalculatorsHubPage />} />
            <Route path="/differential-equation-calculator/solvers" element={<SolversHubPage />} />
            <Route path="/differential-equation-calculator/examples" element={<ExamplesHubPage />} />
            <Route path="/differential-equation-calculator/tutorials" element={<TutorialsHubPage />} />
            <Route path="/differential-equation-calculator/methods" element={<Navigate to="/differential-equation-calculator/tutorials" replace />} />
            <Route path="/differential-equation-calculator/solve" element={<SolveHubPage />} />
            <Route path="/differential-equation-calculator/applications" element={<ApplicationsHubPage />} />
            <Route path="/differential-equation-calculator/learn" element={<LearnHubPage />} />

            {/* Legal & info pages */}
            <Route path="/differential-equation-calculator/contact" element={<ContactPage />} />
            <Route path="/differential-equation-calculator/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/differential-equation-calculator/terms" element={<TermsPage />} />
            <Route path="/differential-equation-calculator/disclaimer" element={<DisclaimerPage />} />
            <Route path="/differential-equation-calculator/about" element={<AboutPage />} />

            {/* Static calculator pages */}
            <Route path="/differential-equation-calculator/calculators/discriminant-calculator" element={<DiscriminantCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/partial-derivative-calculator" element={<PartialDerivativeCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/integrating-factor-calculator" element={<IntegratingFactorCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/u-substitution-calculator" element={<USubstitutionCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/quadratic-formula-calculator" element={<QuadraticFormulaCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/domain-range-calculator" element={<DomainRangeCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/bernoulli-equation-calculator" element={<BernoulliEquationCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/slope-field-calculator" element={<SlopeFieldCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/anti-derivative-calculator" element={<AntiDerivativeCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/implicit-differentiation-calculator" element={<ImplicitDifferentiationCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/chain-rule-derivative-calculator" element={<ChainRuleCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/quotient-rule-calculator" element={<QuotientRuleCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/power-series-calculator" element={<PowerSeriesCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/inflection-point-calculator" element={<InflectionPointCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/improved-euler-method-calculator" element={<EulerMethodCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/polynomial-expansion-calculator" element={<PolynomialExpansionCalculatorPage />} />

            {/* Static solver pages */}
            <Route path="/differential-equation-calculator/solvers/exact-equation-solver" element={<ExactEquationSolverPage />} />
            <Route path="/differential-equation-calculator/solvers/second-order-ode-solver" element={<SecondOrderODESolverPage />} />
            <Route path="/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" element={<NonhomogeneousEquationSolverPage />} />
            <Route path="/differential-equation-calculator/solvers/general-solution-calculator" element={<GeneralSolutionCalculatorPage />} />
            <Route path="/differential-equation-calculator/solvers/first-order-ode-solver" element={<FirstOrderODESolverPage />} />
            <Route path="/differential-equation-calculator/solvers/reduction-of-order" element={<ReductionOfOrderSolverPage />} />
            <Route path="/differential-equation-calculator/solvers/systems-of-differential-equations" element={<SystemsOfDESolverPage />} />
            <Route path="/differential-equation-calculator/solvers/partial-differential-equation-solver" element={<PartialDiffEqSolverPage />} />
            <Route path="/differential-equation-calculator/solvers/initial-value-problem-solver" element={<InitialValueProblemSolverPage />} />

            {/* Static example pages */}
            <Route path="/differential-equation-calculator/examples/quadratic-discriminant" element={<QuadraticDiscriminantExamplePage />} />
            <Route path="/differential-equation-calculator/examples/find-discriminant" element={<FindDiscriminantExamplePage />} />
            <Route path="/differential-equation-calculator/examples/b2-4ac-discriminant" element={<B24acDiscriminantPage />} />
            <Route path="/differential-equation-calculator/examples/intercept-formula-quadratic" element={<InterceptFormulaQuadraticPage />} />

            {/* Static tutorial pages */}
            <Route path="/differential-equation-calculator/tutorials/partial-derivatives-introduction" element={<PartialDerivativesTutorialPage />} />
            <Route path="/differential-equation-calculator/tutorials/how-to-find-discriminant" element={<HowToFindDiscriminantPage />} />
            <Route path="/differential-equation-calculator/tutorials/implicit-differentiation-partial-derivatives" element={<ImplicitDifferentiationTutorialPage />} />
            <Route path="/differential-equation-calculator/methods/undetermined-coefficients" element={<UndeterminedCoefficientsTutorialPage />} />
            <Route path="/differential-equation-calculator/tutorials/slope-fields" element={<SlopeFieldsTutorialPage />} />
            <Route path="/differential-equation-calculator/tutorials/orthogonal-trajectories" element={<OrthogonalTrajectoriesPage />} />
            <Route path="/differential-equation-calculator/methods/variation-of-parameters" element={<VariationOfParametersPage />} />
            <Route path="/differential-equation-calculator/tutorials/exactness-of-differential-equation" element={<ExactnessTutorialPage />} />
            <Route path="/differential-equation-calculator/tutorials/logistic-growth-equation" element={<LogisticGrowthEquationPage />} />
            <Route path="/differential-equation-calculator/tutorials/population-growth-differential-equation" element={<PopulationGrowthDEPage />} />
            <Route path="/differential-equation-calculator/methods/separation-of-variables" element={<SeparationOfVariablesPage />} />
            <Route path="/differential-equation-calculator/methods/power-series-method" element={<PowerSeriesMethodPage />} />
            <Route path="/differential-equation-calculator/tutorials/laplace-transform" element={<LaplaceTransformTutorialPage />} />
            <Route path="/differential-equation-calculator/tutorials/introduction-to-differential-equations" element={<IntroductionToDEPage />} />

            {/* Static solve pages */}
            <Route path="/differential-equation-calculator/solve/integral-of-1-x-3" element={<IntegralOf1X3Page />} />
            <Route path="/differential-equation-calculator/solve/quadratic-polynomial" element={<QuadraticPolynomialPage />} />
            <Route path="/differential-equation-calculator/solve/second-degree-polynomial" element={<SecondDegreePolynomialPage />} />
            <Route path="/differential-equation-calculator/solve/integral-5-x" element={<IntegralOf5XPage />} />
            <Route path="/differential-equation-calculator/solve/integral-dx-x" element={<IntegralDxXPage />} />

            {/* Dynamic pages from pageConfigs — catch-all for each type */}
            <Route path="/differential-equation-calculator/calculators/:slug" element={<DynamicPageRenderer type="calculator" />} />
            <Route path="/differential-equation-calculator/solvers/:slug" element={<DynamicPageRenderer type="solver" />} />
            <Route path="/differential-equation-calculator/examples/:slug" element={<DynamicPageRenderer type="example" />} />
            <Route path="/differential-equation-calculator/tutorials/:slug" element={<DynamicPageRenderer type="tutorial" />} />
            <Route path="/differential-equation-calculator/methods/:slug" element={<DynamicPageRenderer type="method" />} />
            <Route path="/differential-equation-calculator/solve/:slug" element={<DynamicPageRenderer type="solve" />} />
            <Route path="/differential-equation-calculator/learn/:slug" element={<DynamicPageRenderer type="tutorial" />} />
            <Route path="/differential-equation-calculator/applications/:slug" element={<DynamicPageRenderer type="tutorial" />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
