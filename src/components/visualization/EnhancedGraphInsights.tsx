import { useMemo } from "react";
import { TrendingUp, TrendingDown, Circle, AlertTriangle, Activity, Infinity as InfinityIcon, ArrowUpRight, ArrowDownRight, Gauge } from "lucide-react";

interface EnhancedGraphInsightsProps {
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
      .replace(/(\d)([x])/g, "$1*$2").replace(/([x])(\d)/g, "$1*$2")
      .replace(/\bx\b/g, `(${x})`);
    const result = Function(`"use strict"; return (${prepared})`)();
    return typeof result === "number" && isFinite(result) ? result : null;
  } catch { return null; }
}

function derivative(expr: string, x: number, order = 1): number | null {
  const h = 1e-6;
  if (order === 1) {
    const fp = safeEval(expr, x + h), fm = safeEval(expr, x - h);
    return fp !== null && fm !== null ? (fp - fm) / (2 * h) : null;
  }
  if (order === 2) {
    const fp = safeEval(expr, x + h), fc = safeEval(expr, x), fm = safeEval(expr, x - h);
    return fp !== null && fc !== null && fm !== null ? (fp - 2 * fc + fm) / (h * h) : null;
  }
  return null;
}

interface InsightItem {
  category: "intercept" | "critical" | "inflection" | "asymptote" | "behavior" | "domain" | "curvature";
  icon: React.ReactNode;
  label: string;
  detail: string;
  importance: number; // 1-10
}

function fullAnalysis(expr: string, xMin: number, xMax: number): InsightItem[] {
  const insights: InsightItem[] = [];
  const step = (xMax - xMin) / 500;
  const xInts: number[] = [];
  const maxima: { x: number; y: number }[] = [];
  const minima: { x: number; y: number }[] = [];
  const inflections: { x: number; y: number }[] = [];
  const asymptotes: number[] = [];

  let prevY: number | null = null;
  let prevDy: number | null = null;
  let prevD2y: number | null = null;
  let globalMin = Infinity, globalMax = -Infinity;
  let globalMinX = 0, globalMaxX = 0;
  let domainGaps = 0;

  for (let x = xMin; x <= xMax; x += step) {
    const y = safeEval(expr, x);
    const dy = derivative(expr, x, 1);
    const d2y = derivative(expr, x, 2);

    if (y === null) { domainGaps++; prevY = null; prevDy = null; prevD2y = null; continue; }

    if (y < globalMin) { globalMin = y; globalMinX = x; }
    if (y > globalMax) { globalMax = y; globalMaxX = x; }

    // X-intercept via sign change
    if (prevY !== null && prevY * y < 0) {
      let lo = x - step, hi = x;
      for (let j = 0; j < 25; j++) {
        const mid = (lo + hi) / 2;
        const fMid = safeEval(expr, mid);
        if (fMid === null) break;
        if (fMid * (safeEval(expr, lo) ?? 0) < 0) hi = mid; else lo = mid;
      }
      const root = (lo + hi) / 2;
      if (!xInts.some(r => Math.abs(r - root) < 0.01)) xInts.push(root);
    }

    // Critical points
    if (dy !== null && prevDy !== null && prevDy * dy < 0) {
      const cx = x - step / 2;
      const cy = safeEval(expr, cx);
      if (cy !== null) {
        if (prevDy > 0) maxima.push({ x: cx, y: cy });
        else minima.push({ x: cx, y: cy });
      }
    }

    // Inflection points (second derivative sign change)
    if (d2y !== null && prevD2y !== null && prevD2y * d2y < 0) {
      const ix = x - step / 2;
      const iy = safeEval(expr, ix);
      if (iy !== null) inflections.push({ x: ix, y: iy });
    }

    // Vertical asymptotes
    if (prevY !== null && Math.abs(y - prevY) > 200) {
      const ax = x - step / 2;
      if (!asymptotes.some(a => Math.abs(a - ax) < 0.1)) asymptotes.push(ax);
    }

    prevY = y; prevDy = dy; prevD2y = d2y;
  }

  // Y-intercept
  const y0 = safeEval(expr, 0);
  if (y0 !== null && Math.abs(y0) < 1e8) {
    insights.push({ category: "intercept", icon: <Circle className="h-3.5 w-3.5 text-accent-foreground" />, label: "Y-Intercept", detail: `(0, ${y0.toFixed(4)})`, importance: 9 });
  }

  // X-intercepts
  xInts.slice(0, 6).forEach(r => {
    insights.push({ category: "intercept", icon: <Circle className="h-3.5 w-3.5 text-primary" />, label: "X-Intercept (Root)", detail: `(${r.toFixed(4)}, 0)`, importance: 8 });
  });

  // Maxima
  maxima.slice(0, 3).forEach(m => {
    insights.push({ category: "critical", icon: <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />, label: "Local Maximum", detail: `at x ≈ ${m.x.toFixed(4)}, y ≈ ${m.y.toFixed(4)}`, importance: 9 });
  });

  // Minima
  minima.slice(0, 3).forEach(m => {
    insights.push({ category: "critical", icon: <TrendingDown className="h-3.5 w-3.5 text-amber-500" />, label: "Local Minimum", detail: `at x ≈ ${m.x.toFixed(4)}, y ≈ ${m.y.toFixed(4)}`, importance: 9 });
  });

  // Inflection points
  inflections.slice(0, 3).forEach(ip => {
    insights.push({ category: "inflection", icon: <Activity className="h-3.5 w-3.5 text-purple-500" />, label: "Inflection Point", detail: `at x ≈ ${ip.x.toFixed(4)}, y ≈ ${ip.y.toFixed(4)} (concavity changes)`, importance: 7 });
  });

  // Asymptotes
  asymptotes.slice(0, 3).forEach(a => {
    insights.push({ category: "asymptote", icon: <AlertTriangle className="h-3.5 w-3.5 text-destructive" />, label: "Vertical Asymptote", detail: `near x ≈ ${a.toFixed(3)}`, importance: 8 });
  });

  // End behavior
  const yStart = safeEval(expr, xMin + 0.01);
  const yEnd = safeEval(expr, xMax - 0.01);
  const dyStart = derivative(expr, xMin + 0.5, 1);
  const dyEnd = derivative(expr, xMax - 0.5, 1);

  if (yStart !== null && yEnd !== null) {
    const trend = yEnd > yStart ? "increasing overall" : yEnd < yStart ? "decreasing overall" : "approximately constant";
    insights.push({
      category: "behavior",
      icon: yEnd > yStart ? <ArrowUpRight className="h-3.5 w-3.5 text-emerald-500" /> : <ArrowDownRight className="h-3.5 w-3.5 text-amber-500" />,
      label: "End Behavior",
      detail: `f(${xMin.toFixed(0)}) ≈ ${yStart.toFixed(3)}, f(${xMax.toFixed(0)}) ≈ ${yEnd.toFixed(3)} — ${trend}`,
      importance: 5,
    });
  }

  // Monotonicity near boundaries
  if (dyStart !== null) {
    insights.push({
      category: "behavior",
      icon: dyStart > 0 ? <TrendingUp className="h-3.5 w-3.5 text-emerald-500" /> : <TrendingDown className="h-3.5 w-3.5 text-amber-500" />,
      label: dyStart > 0 ? "Increasing" : "Decreasing",
      detail: `near x = ${(xMin + 0.5).toFixed(1)} (slope ≈ ${dyStart.toFixed(4)})`,
      importance: 4,
    });
  }
  if (dyEnd !== null && dyEnd !== dyStart) {
    insights.push({
      category: "behavior",
      icon: dyEnd > 0 ? <TrendingUp className="h-3.5 w-3.5 text-emerald-500" /> : <TrendingDown className="h-3.5 w-3.5 text-amber-500" />,
      label: dyEnd > 0 ? "Increasing" : "Decreasing",
      detail: `near x = ${(xMax - 0.5).toFixed(1)} (slope ≈ ${dyEnd.toFixed(4)})`,
      importance: 4,
    });
  }

  // Global range
  if (globalMax > -Infinity && globalMin < Infinity) {
    insights.push({
      category: "domain",
      icon: <Gauge className="h-3.5 w-3.5 text-primary" />,
      label: "Range on Interval",
      detail: `y ∈ [${globalMin.toFixed(3)}, ${globalMax.toFixed(3)}]`,
      importance: 6,
    });
  }

  // Domain gaps
  if (domainGaps > 5) {
    insights.push({
      category: "domain",
      icon: <InfinityIcon className="h-3.5 w-3.5 text-muted-foreground" />,
      label: "Domain Restriction",
      detail: `Function undefined at ~${domainGaps} sample points in [${xMin}, ${xMax}]`,
      importance: 7,
    });
  }

  // Curvature at origin
  const d2y0 = derivative(expr, 0, 2);
  if (d2y0 !== null && Math.abs(d2y0) > 0.01) {
    insights.push({
      category: "curvature",
      icon: <Activity className="h-3.5 w-3.5 text-purple-500" />,
      label: d2y0 > 0 ? "Concave Up at Origin" : "Concave Down at Origin",
      detail: `f''(0) ≈ ${d2y0.toFixed(4)}`,
      importance: 3,
    });
  }

  return insights.sort((a, b) => b.importance - a.importance).slice(0, 10);
}

const categoryColors: Record<string, string> = {
  intercept: "border-primary/20 bg-primary/5",
  critical: "border-emerald-500/20 bg-emerald-500/5",
  inflection: "border-purple-500/20 bg-purple-500/5",
  asymptote: "border-destructive/20 bg-destructive/5",
  behavior: "border-border bg-muted/30",
  domain: "border-border bg-muted/30",
  curvature: "border-purple-500/20 bg-purple-500/5",
};

const EnhancedGraphInsights = ({ expression, xMin = -5, xMax = 5, className = "" }: EnhancedGraphInsightsProps) => {
  const insights = useMemo(() => fullAnalysis(expression, xMin, xMax), [expression, xMin, xMax]);

  if (insights.length === 0) return null;

  return (
    <div className={`p-5 rounded-xl bg-muted/50 border border-border ${className}`}>
      <div className="flex items-center gap-2 mb-3">
        <Activity className="h-4 w-4 text-primary" />
        <h4 className="text-sm font-display font-semibold text-foreground">Graph Analysis</h4>
        <span className="text-[10px] text-muted-foreground">({insights.length} properties detected)</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {insights.map((ins, i) => (
          <div key={i} className={`flex items-start gap-2 p-2.5 rounded-lg border ${categoryColors[ins.category]} transition-colors`}>
            <div className="mt-0.5 flex-shrink-0">{ins.icon}</div>
            <div className="min-w-0">
              <span className="text-xs font-semibold text-foreground block">{ins.label}</span>
              <span className="text-[11px] text-muted-foreground">{ins.detail}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EnhancedGraphInsights;
