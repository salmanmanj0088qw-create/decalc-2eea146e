import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import DifferentialEquationCalculator from "./pages/DifferentialEquationCalculator";
import DiscriminantCalculatorPage from "./pages/calculators/DiscriminantCalculatorPage";
import ExactEquationSolverPage from "./pages/solvers/ExactEquationSolverPage";
import QuadraticDiscriminantExamplePage from "./pages/examples/QuadraticDiscriminantExamplePage";
import PartialDerivativesTutorialPage from "./pages/tutorials/PartialDerivativesTutorialPage";
import IntegralOf1X3Page from "./pages/solve/IntegralOf1X3Page";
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
            
            {/* Solver pages */}
            <Route path="/differential-equation-calculator/solvers/exact-equation-solver" element={<ExactEquationSolverPage />} />
            
            {/* Example pages */}
            <Route path="/differential-equation-calculator/examples/quadratic-discriminant" element={<QuadraticDiscriminantExamplePage />} />
            
            {/* Tutorial pages */}
            <Route path="/differential-equation-calculator/tutorials/partial-derivatives-introduction" element={<PartialDerivativesTutorialPage />} />
            
            {/* Programmatic solve pages */}
            <Route path="/differential-equation-calculator/solve/integral-of-1-x-3" element={<IntegralOf1X3Page />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
