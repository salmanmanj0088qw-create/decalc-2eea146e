import { useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";

interface Plot2DProps {
  expression: string;
  xMin?: number;
  xMax?: number;
  points?: number;
  label?: string;
  type?: "function" | "slope-field" | "solution-curve";
  /** For slope fields: dy/dx = f(x,y) */
  slopeFunction?: (x: number, y: number) => number;
  /** For solution curves: array of {x, y} */
  solutionData?: { x: number; y: number }[];
}

function safeEval(expr: string, x: number, y = 0): number | null {
  try {
    const prepared = expr
      .replace(/\bsin\b/g, "Math.sin").replace(/\bcos\b/g, "Math.cos")
      .replace(/\btan\b/g, "Math.tan").replace(/\bln\b/g, "Math.log")
      .replace(/\blog\b/g, "Math.log10").replace(/\bsqrt\b/g, "Math.sqrt")
      .replace(/\babs\b/g, "Math.abs").replace(/\bexp\b/g, "Math.exp")
      .replace(/\bpi\b/gi, "Math.PI").replace(/\be\b/g, "Math.E")
      .replace(/\^/g, "**")
      .replace(/(\d)([xy])/g, "$1*$2")
      .replace(/([xy])(\d)/g, "$1*$2")
      .replace(/\bx\b/g, `(${x})`)
      .replace(/\by\b/g, `(${y})`);
    const result = Function(`"use strict"; return (${prepared})`)();
    return typeof result === "number" && isFinite(result) && Math.abs(result) < 1e6 ? result : null;
  } catch {
    return null;
  }
}

const Plot2D = ({
  expression,
  xMin = -5,
  xMax = 5,
  points = 200,
  label,
  type = "function",
  slopeFunction,
  solutionData,
}: Plot2DProps) => {
  const data = useMemo(() => {
    if (type === "solution-curve" && solutionData) {
      return solutionData.map(p => ({ x: +p.x.toFixed(4), y: +p.y.toFixed(6) }));
    }

    const step = (xMax - xMin) / points;
    const result: { x: number; y: number | null }[] = [];
    for (let i = 0; i <= points; i++) {
      const x = xMin + i * step;
      const y = safeEval(expression, x);
      result.push({ x: +x.toFixed(4), y });
    }
    return result;
  }, [expression, xMin, xMax, points, type, solutionData]);

  const slopeFieldData = useMemo(() => {
    if (type !== "slope-field" || !slopeFunction) return null;
    const arrows: { x1: number; y1: number; x2: number; y2: number }[] = [];
    const gridSize = 20;
    const xStep = (xMax - xMin) / gridSize;
    const yStep = (xMax - xMin) / gridSize;
    const yMin = xMin, yMaxField = xMax;
    const len = xStep * 0.35;

    for (let i = 0; i <= gridSize; i++) {
      for (let j = 0; j <= gridSize; j++) {
        const x = xMin + i * xStep;
        const y = yMin + j * yStep;
        const slope = slopeFunction(x, y);
        if (!isFinite(slope)) continue;
        const angle = Math.atan(slope);
        const dx = len * Math.cos(angle);
        const dy = len * Math.sin(angle);
        arrows.push({ x1: x - dx, y1: y - dy, x2: x + dx, y2: y + dy });
      }
    }
    return arrows;
  }, [type, slopeFunction, xMin, xMax]);

  if (type === "slope-field" && slopeFieldData) {
    const canvasSize = 300;
    const padding = 30;
    const range = xMax - xMin;
    const scale = (canvasSize - 2 * padding) / range;
    const toPixelX = (x: number) => padding + (x - xMin) * scale;
    const toPixelY = (y: number) => canvasSize - padding - (y - xMin) * scale;

    return (
      <div className="mt-4">
        {label && <p className="text-xs font-medium text-muted-foreground mb-2">{label}</p>}
        <div className="bg-card border border-border rounded-xl p-2 overflow-hidden">
          <svg width={canvasSize} height={canvasSize} viewBox={`0 0 ${canvasSize} ${canvasSize}`} className="w-full h-auto">
            {/* Grid */}
            <line x1={padding} y1={toPixelY(0)} x2={canvasSize - padding} y2={toPixelY(0)} stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" opacity="0.3" />
            <line x1={toPixelX(0)} y1={padding} x2={toPixelX(0)} y2={canvasSize - padding} stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" opacity="0.3" />
            {/* Arrows */}
            {slopeFieldData.map((a, i) => (
              <line key={i} x1={toPixelX(a.x1)} y1={toPixelY(a.y1)} x2={toPixelX(a.x2)} y2={toPixelY(a.y2)}
                stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.6" />
            ))}
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4">
      {label && <p className="text-xs font-medium text-muted-foreground mb-2">{label}</p>}
      <div className="bg-card border border-border rounded-xl p-4 h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="x" type="number" domain={[xMin, xMax]} tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
            <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
            <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }}
              formatter={(val: number) => [val?.toFixed(4), "y"]} />
            <ReferenceLine x={0} stroke="hsl(var(--muted-foreground))" strokeWidth={0.5} />
            <ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" strokeWidth={0.5} />
            <Line type="monotone" dataKey="y" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} connectNulls={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Plot2D;
