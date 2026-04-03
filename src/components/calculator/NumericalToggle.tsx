/**
 * Exact vs Numerical Solution Toggle
 * Shows symbolic result by default with an option to overlay RK45 numerical approximation.
 */
import { useState, useCallback, useMemo } from 'react';
import { Calculator, TrendingUp } from 'lucide-react';
import { solveRK45 } from '@/lib/adaptiveRK45';
import { parseODEToSlopeFunction } from '@/lib/odeSlopeParser';

interface NumericalToggleProps {
  equation: string;
  symbolicAnswer: string;
  equationType?: string;
}

interface NumericalResult {
  points: { t: number; y: number }[];
  steps: number;
  errorEstimate: number;
  method: string;
}

const NumericalToggle = ({ equation, symbolicAnswer, equationType }: NumericalToggleProps) => {
  const [showNumerical, setShowNumerical] = useState(false);
  const [numericalResult, setNumericalResult] = useState<NumericalResult | null>(null);

  const isODE = useMemo(() => {
    const t = (equationType || '').toLowerCase();
    return t.includes('ode') || t.includes('separable') || t.includes('linear') ||
      t.includes('bernoulli') || t.includes('exact') || t.includes('first-order') ||
      t.includes('second-order') || /y['′]/.test(equation) || /dy\/dx/.test(equation);
  }, [equationType, equation]);

  const computeNumerical = useCallback(() => {
    if (!isODE) return;
    
    const slopeFn = parseODEToSlopeFunction(equation);
    if (!slopeFn) return;

    const result = solveRK45({
      tStart: 0,
      tEnd: 5,
      y0: 1,
      f: (t, y) => {
        const yVal = Array.isArray(y) ? y[0] : y;
        return slopeFn(t, yVal);
      },
      tol: 1e-8,
    });

    setNumericalResult({
      points: result.t.map((t, i) => ({ t, y: result.y[i][0] })),
      steps: result.steps,
      errorEstimate: result.errorEstimate,
      method: result.stiffnessDetected ? 'RK45 (stiffness detected)' : 'Dormand-Prince RK45',
    });
  }, [equation, isODE]);

  const handleToggle = () => {
    if (!showNumerical && !numericalResult) {
      computeNumerical();
    }
    setShowNumerical(!showNumerical);
  };

  if (!isODE) return null;

  return (
    <div className="mt-3 animate-fade-in">
      <button
        onClick={handleToggle}
        className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border transition-colors ${
          showNumerical
            ? 'bg-primary/10 text-primary border-primary/20'
            : 'bg-muted/50 text-muted-foreground border-border hover:bg-muted hover:text-foreground'
        }`}
      >
        {showNumerical ? <Calculator className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />}
        {showNumerical ? 'Show Symbolic' : 'Show Numerical (RK45)'}
      </button>

      {showNumerical && numericalResult && (
        <div className="mt-2 p-4 rounded-lg border border-border bg-muted/20 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4 text-primary" />
              Numerical Solution (RK45)
            </h4>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
              {numericalResult.method}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded-md bg-background border border-border">
              <span className="block text-[10px] font-medium text-muted-foreground uppercase">Steps</span>
              <span className="text-sm font-mono font-semibold text-foreground">{numericalResult.steps}</span>
            </div>
            <div className="p-2 rounded-md bg-background border border-border">
              <span className="block text-[10px] font-medium text-muted-foreground uppercase">Error</span>
              <span className="text-sm font-mono font-semibold text-foreground">{numericalResult.errorEstimate.toExponential(2)}</span>
            </div>
            <div className="p-2 rounded-md bg-background border border-border">
              <span className="block text-[10px] font-medium text-muted-foreground uppercase">y(0)</span>
              <span className="text-sm font-mono font-semibold text-foreground">1.000</span>
            </div>
          </div>

          {/* Sample values table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-1.5 px-2 font-semibold text-muted-foreground">x</th>
                  <th className="text-right py-1.5 px-2 font-semibold text-muted-foreground">y(x) numerical</th>
                </tr>
              </thead>
              <tbody>
                {numericalResult.points
                  .filter((_, i, arr) => {
                    // Show ~10 evenly spaced points
                    const step = Math.max(1, Math.floor(arr.length / 10));
                    return i % step === 0 || i === arr.length - 1;
                  })
                  .slice(0, 12)
                  .map((pt, i) => (
                    <tr key={i} className="border-b border-border/50">
                      <td className="py-1 px-2 font-mono text-foreground">{pt.t.toFixed(3)}</td>
                      <td className="py-1 px-2 font-mono text-foreground text-right">
                        {isFinite(pt.y) ? pt.y.toFixed(6) : '∞'}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <Calculator className="h-3 w-3" />
            <span>Symbolic: <span className="font-mono font-medium text-foreground">{symbolicAnswer}</span></span>
          </div>
        </div>
      )}
    </div>
  );
};

export default NumericalToggle;
