import { useMemo, useState, useCallback } from "react";
import { Slider } from "@/components/ui/slider";

interface EquilibriumPoint {
  x: number;
  y: number;
  type: 'stable-node' | 'unstable-node' | 'saddle' | 'stable-spiral' | 'unstable-spiral' | 'center' | 'degenerate';
  eigenvalues: [string, string];
}

interface ParametricPhasePortraitProps {
  /** System: dx/dt = f(x, y, params), dy/dt = g(x, y, params) */
  f: (x: number, y: number, params: Record<string, number>) => number;
  g: (x: number, y: number, params: Record<string, number>) => number;
  paramDefs: { name: string; label: string; min: number; max: number; default: number; step?: number }[];
  xRange?: [number, number];
  yRange?: [number, number];
  trajectories?: number;
  label?: string;
}

function classifyEquilibrium(
  f: (x: number, y: number) => number,
  g: (x: number, y: number) => number,
  x0: number, y0: number
): EquilibriumPoint {
  const h = 1e-6;
  // Jacobian
  const fx_x = (f(x0 + h, y0) - f(x0 - h, y0)) / (2 * h);
  const fx_y = (f(x0, y0 + h) - f(x0, y0 - h)) / (2 * h);
  const fy_x = (g(x0 + h, y0) - g(x0 - h, y0)) / (2 * h);
  const fy_y = (g(x0, y0 + h) - g(x0, y0 - h)) / (2 * h);

  const trace = fx_x + fy_y;
  const det = fx_x * fy_y - fx_y * fy_x;
  const disc = trace * trace - 4 * det;

  let type: EquilibriumPoint['type'] = 'degenerate';
  let eigenvalues: [string, string] = ['0', '0'];

  if (det < 0) {
    type = 'saddle';
    const l1 = (trace + Math.sqrt(disc)) / 2;
    const l2 = (trace - Math.sqrt(disc)) / 2;
    eigenvalues = [l1.toFixed(3), l2.toFixed(3)];
  } else if (det > 0) {
    if (disc > 0) {
      const l1 = (trace + Math.sqrt(disc)) / 2;
      const l2 = (trace - Math.sqrt(disc)) / 2;
      eigenvalues = [l1.toFixed(3), l2.toFixed(3)];
      type = trace < 0 ? 'stable-node' : 'unstable-node';
    } else if (disc < 0) {
      const real = trace / 2;
      const imag = Math.sqrt(-disc) / 2;
      eigenvalues = [`${real.toFixed(3)} ± ${imag.toFixed(3)}i`, ''];
      if (Math.abs(trace) < 1e-6) type = 'center';
      else type = trace < 0 ? 'stable-spiral' : 'unstable-spiral';
    } else {
      const l = trace / 2;
      eigenvalues = [l.toFixed(3), l.toFixed(3)];
      type = trace < 0 ? 'stable-node' : 'unstable-node';
    }
  }

  return { x: x0, y: y0, type, eigenvalues };
}

function findEquilibria(
  f: (x: number, y: number) => number,
  g: (x: number, y: number) => number,
  xRange: [number, number],
  yRange: [number, number]
): EquilibriumPoint[] {
  const points: EquilibriumPoint[] = [];
  const seen = new Set<string>();
  const gridN = 10;
  const xStep = (xRange[1] - xRange[0]) / gridN;
  const yStep = (yRange[1] - yRange[0]) / gridN;

  for (let i = 0; i <= gridN; i++) {
    for (let j = 0; j <= gridN; j++) {
      let x = xRange[0] + i * xStep;
      let y = yRange[0] + j * yStep;

      // Newton's method to find equilibrium
      for (let iter = 0; iter < 30; iter++) {
        const fv = f(x, y);
        const gv = g(x, y);
        if (Math.abs(fv) < 1e-8 && Math.abs(gv) < 1e-8) break;

        const h = 1e-6;
        const J11 = (f(x + h, y) - f(x - h, y)) / (2 * h);
        const J12 = (f(x, y + h) - f(x, y - h)) / (2 * h);
        const J21 = (g(x + h, y) - g(x - h, y)) / (2 * h);
        const J22 = (g(x, y + h) - g(x, y - h)) / (2 * h);

        const det = J11 * J22 - J12 * J21;
        if (Math.abs(det) < 1e-12) break;

        x -= (J22 * fv - J12 * gv) / det;
        y -= (-J21 * fv + J11 * gv) / det;
      }

      if (x >= xRange[0] - 0.1 && x <= xRange[1] + 0.1 &&
          y >= yRange[0] - 0.1 && y <= yRange[1] + 0.1) {
        const key = `${Math.round(x * 100)},${Math.round(y * 100)}`;
        if (!seen.has(key) && Math.abs(f(x, y)) < 1e-6 && Math.abs(g(x, y)) < 1e-6) {
          seen.add(key);
          points.push(classifyEquilibrium(f, g, x, y));
        }
      }
    }
  }

  return points;
}

const typeLabels: Record<EquilibriumPoint['type'], { label: string; color: string }> = {
  'stable-node': { label: 'Stable Node', color: '#22c55e' },
  'unstable-node': { label: 'Unstable Node', color: '#ef4444' },
  'saddle': { label: 'Saddle', color: '#f59e0b' },
  'stable-spiral': { label: 'Stable Spiral', color: '#06b6d4' },
  'unstable-spiral': { label: 'Unstable Spiral', color: '#ec4899' },
  'center': { label: 'Center', color: '#8b5cf6' },
  'degenerate': { label: 'Degenerate', color: '#6b7280' },
};

const ParametricPhasePortrait = ({
  f, g, paramDefs,
  xRange = [-3, 3],
  yRange = [-3, 3],
  trajectories: trajCount = 12,
  label,
}: ParametricPhasePortraitProps) => {
  const [params, setParams] = useState<Record<string, number>>(() => {
    const p: Record<string, number> = {};
    for (const d of paramDefs) p[d.name] = d.default;
    return p;
  });

  const size = 360;
  const padding = 35;

  const toX = useCallback((x: number) => padding + ((x - xRange[0]) / (xRange[1] - xRange[0])) * (size - 2 * padding), [xRange]);
  const toY = useCallback((y: number) => size - padding - ((y - yRange[0]) / (yRange[1] - yRange[0])) * (size - 2 * padding), [yRange]);

  const fBound = useCallback((x: number, y: number) => f(x, y, params), [f, params]);
  const gBound = useCallback((x: number, y: number) => g(x, y, params), [g, params]);

  const { arrows, paths, equilibria } = useMemo(() => {
    const arrowData: { x: number; y: number; dx: number; dy: number }[] = [];
    const gridN = 14;
    const xStep = (xRange[1] - xRange[0]) / gridN;
    const yStep = (yRange[1] - yRange[0]) / gridN;
    const len = Math.min(xStep, yStep) * 0.35;

    for (let i = 0; i <= gridN; i++) {
      for (let j = 0; j <= gridN; j++) {
        const x = xRange[0] + i * xStep;
        const y = yRange[0] + j * yStep;
        const dx = fBound(x, y);
        const dy = gBound(x, y);
        const mag = Math.sqrt(dx * dx + dy * dy);
        if (mag < 1e-10 || !isFinite(mag)) continue;
        arrowData.push({ x, y, dx: (dx / mag) * len, dy: (dy / mag) * len });
      }
    }

    // RK4 trajectories
    const trajPaths: string[] = [];
    const dt = 0.02;
    const steps = 300;
    for (let i = 0; i < trajCount; i++) {
      const angle = (2 * Math.PI * i) / trajCount;
      const r = (xRange[1] - xRange[0]) * 0.3;
      let x = r * Math.cos(angle), y = r * Math.sin(angle);
      const pts: string[] = [`M${toX(x)},${toY(y)}`];
      for (let s = 0; s < steps; s++) {
        const k1x = dt * fBound(x, y);
        const k1y = dt * gBound(x, y);
        const k2x = dt * fBound(x + k1x/2, y + k1y/2);
        const k2y = dt * gBound(x + k1x/2, y + k1y/2);
        const k3x = dt * fBound(x + k2x/2, y + k2y/2);
        const k3y = dt * gBound(x + k2x/2, y + k2y/2);
        const k4x = dt * fBound(x + k3x, y + k3y);
        const k4y = dt * gBound(x + k3x, y + k3y);
        x += (k1x + 2*k2x + 2*k3x + k4x) / 6;
        y += (k1y + 2*k2y + 2*k3y + k4y) / 6;
        if (x < xRange[0]-1 || x > xRange[1]+1 || y < yRange[0]-1 || y > yRange[1]+1) break;
        if (!isFinite(x) || !isFinite(y)) break;
        pts.push(`L${toX(x)},${toY(y)}`);
      }
      if (pts.length > 2) trajPaths.push(pts.join(' '));
    }

    const eq = findEquilibria(fBound, gBound, xRange, yRange);

    return { arrows: arrowData, paths: trajPaths, equilibria: eq };
  }, [fBound, gBound, xRange, yRange, trajCount, toX, toY]);

  return (
    <div className="mt-4">
      {label && <p className="text-sm font-semibold text-foreground mb-2">{label}</p>}
      <div className="bg-card border border-border rounded-xl p-3 overflow-hidden">
        {/* Parameter Sliders */}
        {paramDefs.length > 0 && (
          <div className="mb-3 space-y-2">
            {paramDefs.map(pd => (
              <div key={pd.name} className="flex items-center gap-3">
                <label className="text-xs font-semibold text-muted-foreground w-16">{pd.label}</label>
                <Slider
                  value={[params[pd.name]]}
                  onValueChange={([v]) => setParams(p => ({ ...p, [pd.name]: v }))}
                  min={pd.min}
                  max={pd.max}
                  step={pd.step || 0.1}
                  className="flex-1"
                />
                <span className="text-xs font-mono text-foreground w-10 text-right">{params[pd.name].toFixed(1)}</span>
              </div>
            ))}
          </div>
        )}

        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="w-full h-auto">
          {/* Axes */}
          <line x1={padding} y1={toY(0)} x2={size-padding} y2={toY(0)} stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" opacity="0.3" />
          <line x1={toX(0)} y1={padding} x2={toX(0)} y2={size-padding} stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" opacity="0.3" />

          {/* Direction field */}
          {arrows.map((a, i) => (
            <line key={`a${i}`}
              x1={toX(a.x - a.dx/2)} y1={toY(a.y - a.dy/2)}
              x2={toX(a.x + a.dx/2)} y2={toY(a.y + a.dy/2)}
              stroke="hsl(var(--muted-foreground))" strokeWidth="0.7" opacity="0.25" />
          ))}

          {/* Trajectories */}
          {paths.map((d, i) => (
            <path key={`t${i}`} d={d} fill="none" stroke="hsl(var(--primary))" strokeWidth="1.2" opacity="0.7" />
          ))}

          {/* Equilibrium points */}
          {equilibria.map((eq, i) => {
            const info = typeLabels[eq.type];
            return (
              <g key={`eq${i}`}>
                <circle cx={toX(eq.x)} cy={toY(eq.y)} r="5" fill={info.color} stroke="white" strokeWidth="1.5" />
                <text x={toX(eq.x) + 8} y={toY(eq.y) - 8} fontSize="8" fill={info.color} fontWeight="600">
                  {info.label}
                </text>
              </g>
            );
          })}

          {/* Axis labels */}
          <text x={size-padding+5} y={toY(0)+4} fontSize="10" fill="hsl(var(--muted-foreground))">x</text>
          <text x={toX(0)-10} y={padding-5} fontSize="10" fill="hsl(var(--muted-foreground))">y</text>
        </svg>

        {/* Equilibrium info */}
        {equilibria.length > 0 && (
          <div className="mt-2 space-y-1">
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Equilibrium Points</p>
            {equilibria.map((eq, i) => {
              const info = typeLabels[eq.type];
              return (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: info.color }} />
                  <span className="text-foreground font-mono">({eq.x.toFixed(2)}, {eq.y.toFixed(2)})</span>
                  <span className="text-muted-foreground">— {info.label}</span>
                  <span className="text-muted-foreground font-mono text-[10px]">λ = {eq.eigenvalues[0]}{eq.eigenvalues[1] ? `, ${eq.eigenvalues[1]}` : ''}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ParametricPhasePortrait;
