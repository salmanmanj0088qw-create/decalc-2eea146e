import { useMemo } from "react";
import { TrendingUp, TrendingDown, Circle, AlertTriangle } from "lucide-react";

interface GraphInsightsProps {
  expression: string;
  xMin?: number;
  xMax?: number;
  className?: string;
}

function safeEval(expr: string, x: number): number | null {
  try {
    const prepared = expr
      .replace(/\bsin\b/g, "Math.sin").replace(/\bcos\b/g, "Math.cos")
      .replace(/\btan\b/g, "Math.tan").replace(/\bln\b/g, "Math.log")
      .replace(/\blog\b/g, "Math.log10").replace(/\bsqrt\b/g, "Math.sqrt")
      .replace(/\babs\b/g, "Math.abs").replace(/\bexp\b/g, "Math.exp")
      .replace(/\bpi\b/gi, "Math.PI").replace(/(?<![a-zA-Z])\be\b(?![a-zA-Z])/g, "Math.E")
      .replace(/\^/g, "**")
      .replace(/(\d)([x])/g, "$1*$2")
      .replace(/([x])(\d)/g, "$1*$2")
      .replace(/\bx\b/g, `(${x})`);
    const result = Function(`"use strict"; return (${prepared})`)();
    return typeof result === "number" && isFinite(result) ? result : null;
  } catch { return null; }
}

function computeDerivative(expr: string, x: number): number | null {
  const h = 1e-7;
  const fh = safeEval(expr, x + h);
  const fmh = safeEval(expr, x - h);
  if (fh === null || fmh === null) return null;
  return (fh - fmh) / (2 * h);
}

interface Insight {
  type: "intercept" | "critical" | "asymptote" | "interval";
  icon: "x-int" | "y-int" | "max" | "min" | "asymptote" | "increasing" | "decreasing";
  text: string;
}

function analyzeFunction(expr: string, xMin: number, xMax: number): Insight[] {
  const insights: Insight[] = [];
  const step = (xMax - xMin) / 500;

  // Y-intercept
  const y0 = safeEval(expr, 0);
  if (y0 !== null && Math.abs(y0) < 1e6) {
    insights.push({ type: "intercept", icon: "y-int", text: `Y-intercept at (0, ${y0.toFixed(3)})` });
  }

  // Scan for x-intercepts, critical points, asymptotes
  let prevY: number | null = null;
  let prevDy: number | null = null;
  const xIntercepts: number[] = [];
  const criticals: { x: number; type: "max" | "min" }[] = [];

  for (let x = xMin; x <= xMax; x += step) {
    const y = safeEval(expr, x);
    const dy = computeDerivative(expr, x);

    // X-intercept via sign change
    if (y !== null && prevY !== null && prevY * y < 0) {
      // Bisect
      let lo = x - step, hi = x;
      for (let j = 0; j < 20; j++) {
        const mid = (lo + hi) / 2;
        const fMid = safeEval(expr, mid);
        if (fMid === null) break;
        if (fMid * (safeEval(expr, lo) ?? 0) < 0) hi = mid; else lo = mid;
      }
      const root = (lo + hi) / 2;
      if (!xIntercepts.some(r => Math.abs(r - root) < 0.05)) {
        xIntercepts.push(root);
      }
    }

    // Critical point via derivative sign change
    if (dy !== null && prevDy !== null && prevDy * dy < 0) {
      const cx = x - step / 2;
      const cy = safeEval(expr, cx);
      if (cy !== null) {
        criticals.push({ x: cx, type: prevDy > 0 ? "max" : "min" });
      }
    }

    // Asymptote detection (large jumps)
    if (y !== null && prevY !== null && Math.abs(y - prevY) > 100) {
      const ax = x - step / 2;
      if (!insights.some(i => i.icon === "asymptote" && i.text.includes(ax.toFixed(1)))) {
        insights.push({ type: "asymptote", icon: "asymptote", text: `Possible vertical asymptote near x ≈ ${ax.toFixed(2)}` });
      }
    }

    prevY = y;
    prevDy = dy;
  }

  xIntercepts.slice(0, 5).forEach(r => {
    insights.push({ type: "intercept", icon: "x-int", text: `X-intercept at (${r.toFixed(3)}, 0)` });
  });

  criticals.slice(0, 4).forEach(c => {
    const cy = safeEval(expr, c.x);
    insights.push({
      type: "critical",
      icon: c.type,
      text: `Local ${c.type === "max" ? "maximum" : "minimum"} at x ≈ ${c.x.toFixed(3)}${cy !== null ? `, y ≈ ${cy.toFixed(3)}` : ""}`,
    });
  });

  // Increasing/decreasing on endpoints
  const dyStart = computeDerivative(expr, xMin + 0.1);
  const dyEnd = computeDerivative(expr, xMax - 0.1);
  if (dyStart !== null) {
    insights.push({
      type: "interval",
      icon: dyStart > 0 ? "increasing" : "decreasing",
      text: `Function is ${dyStart > 0 ? "increasing" : "decreasing"} near x = ${(xMin + 0.1).toFixed(1)}`,
    });
  }
  if (dyEnd !== null && dyEnd !== dyStart) {
    insights.push({
      type: "interval",
      icon: dyEnd > 0 ? "increasing" : "decreasing",
      text: `Function is ${dyEnd > 0 ? "increasing" : "decreasing"} near x = ${(xMax - 0.1).toFixed(1)}`,
    });
  }

  return insights.slice(0, 8);
}

const iconMap = {
  "x-int": <Circle className="h-3.5 w-3.5 text-primary" />,
  "y-int": <Circle className="h-3.5 w-3.5 text-accent-foreground" />,
  "max": <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />,
  "min": <TrendingDown className="h-3.5 w-3.5 text-amber-500" />,
  "asymptote": <AlertTriangle className="h-3.5 w-3.5 text-destructive" />,
  "increasing": <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />,
  "decreasing": <TrendingDown className="h-3.5 w-3.5 text-amber-500" />,
};

const GraphInsights = ({ expression, xMin = -5, xMax = 5, className = "" }: GraphInsightsProps) => {
  const insights = useMemo(() => analyzeFunction(expression, xMin, xMax), [expression, xMin, xMax]);

  if (insights.length === 0) return null;

  return (
    <div className={`p-4 rounded-xl bg-muted/50 border border-border ${className}`}>
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        Graph Insights
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {insights.map((insight, i) => (
          <div key={i} className="flex items-center gap-2 text-xs text-foreground">
            {iconMap[insight.icon]}
            <span>{insight.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GraphInsights;
