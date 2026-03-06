import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import DifferentialEquationCalculator from "./pages/DifferentialEquationCalculator";
import DiscriminantCalculatorPage from "./pages/calculators/DiscriminantCalculatorPage";
import PartialDerivativeCalculatorPage from "./pages/calculators/PartialDerivativeCalculatorPage";
import IntegratingFactorCalculatorPage from "./pages/calculators/IntegratingFactorCalculatorPage";
import USubstitutionCalculatorPage from "./pages/calculators/USubstitutionCalculatorPage";
import QuadraticFormulaCalculatorPage from "./pages/calculators/QuadraticFormulaCalculatorPage";
import DomainRangeCalculatorPage from "./pages/calculators/DomainRangeCalculatorPage";
import ExactEquationSolverPage from "./pages/solvers/ExactEquationSolverPage";
import SecondOrderODESolverPage from "./pages/solvers/SecondOrderODESolverPage";
import NonhomogeneousEquationSolverPage from "./pages/solvers/NonhomogeneousEquationSolverPage";
import GeneralSolutionCalculatorPage from "./pages/solvers/GeneralSolutionCalculatorPage";
import QuadraticDiscriminantExamplePage from "./pages/examples/QuadraticDiscriminantExamplePage";
import FindDiscriminantExamplePage from "./pages/examples/FindDiscriminantExamplePage";
import B24acDiscriminantPage from "./pages/examples/B24acDiscriminantPage";
import InterceptFormulaQuadraticPage from "./pages/examples/InterceptFormulaQuadraticPage";
import PartialDerivativesTutorialPage from "./pages/tutorials/PartialDerivativesTutorialPage";
import HowToFindDiscriminantPage from "./pages/tutorials/HowToFindDiscriminantPage";
import ImplicitDifferentiationTutorialPage from "./pages/tutorials/ImplicitDifferentiationTutorialPage";
import UndeterminedCoefficientsTutorialPage from "./pages/tutorials/UndeterminedCoefficientsTutorialPage";
import IntegralOf1X3Page from "./pages/solve/IntegralOf1X3Page";
import QuadraticPolynomialPage from "./pages/solve/QuadraticPolynomialPage";
import SecondDegreePolynomialPage from "./pages/solve/SecondDegreePolynomialPage";
import IntegralOf5XPage from "./pages/solve/IntegralOf5XPage";
import IntegralDxXPage from "./pages/solve/IntegralDxXPage";
import NotFound from "./pages/NotFound";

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

            {/* Calculator pages */}
            <Route path="/differential-equation-calculator/calculators/discriminant-calculator" element={<DiscriminantCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/partial-derivative-calculator" element={<PartialDerivativeCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/integrating-factor-calculator" element={<IntegratingFactorCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/u-substitution-calculator" element={<USubstitutionCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/quadratic-formula-calculator" element={<QuadraticFormulaCalculatorPage />} />
            <Route path="/differential-equation-calculator/calculators/domain-range-calculator" element={<DomainRangeCalculatorPage />} />

            {/* Solver pages */}
            <Route path="/differential-equation-calculator/solvers/exact-equation-solver" element={<ExactEquationSolverPage />} />
            <Route path="/differential-equation-calculator/solvers/second-order-ode-solver" element={<SecondOrderODESolverPage />} />
            <Route path="/differential-equation-calculator/solvers/nonhomogeneous-equation-solver" element={<NonhomogeneousEquationSolverPage />} />
            <Route path="/differential-equation-calculator/solvers/general-solution-calculator" element={<GeneralSolutionCalculatorPage />} />

            {/* Example pages */}
            <Route path="/differential-equation-calculator/examples/quadratic-discriminant" element={<QuadraticDiscriminantExamplePage />} />
            <Route path="/differential-equation-calculator/examples/find-discriminant" element={<FindDiscriminantExamplePage />} />
            <Route path="/differential-equation-calculator/examples/b2-4ac-discriminant" element={<B24acDiscriminantPage />} />
            <Route path="/differential-equation-calculator/examples/intercept-formula-quadratic" element={<InterceptFormulaQuadraticPage />} />

            {/* Tutorial / Method pages */}
            <Route path="/differential-equation-calculator/tutorials/partial-derivatives-introduction" element={<PartialDerivativesTutorialPage />} />
            <Route path="/differential-equation-calculator/tutorials/how-to-find-discriminant" element={<HowToFindDiscriminantPage />} />
            <Route path="/differential-equation-calculator/tutorials/implicit-differentiation-partial-derivatives" element={<ImplicitDifferentiationTutorialPage />} />
            <Route path="/differential-equation-calculator/methods/undetermined-coefficients" element={<UndeterminedCoefficientsTutorialPage />} />

            {/* Programmatic long-tail solve pages */}
            <Route path="/differential-equation-calculator/solve/integral-of-1-x-3" element={<IntegralOf1X3Page />} />
            <Route path="/differential-equation-calculator/solve/quadratic-polynomial" element={<QuadraticPolynomialPage />} />
            <Route path="/differential-equation-calculator/solve/second-degree-polynomial" element={<SecondDegreePolynomialPage />} />
            <Route path="/differential-equation-calculator/solve/integral-5-x" element={<IntegralOf5XPage />} />
            <Route path="/differential-equation-calculator/solve/integral-dx-x" element={<IntegralDxXPage />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
