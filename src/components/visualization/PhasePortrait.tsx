import { useMemo } from "react";

export interface EquilibriumMarker {
  point: [number, number];
  /** e.g. "Stable spiral", "Saddle (unstable)" */
  type: string;
}

interface PhasePortraitProps {
  /** System: dx/dt = f(x,y), dy/dt = g(x,y) */
  f: (x: number, y: number) => number;
  g: (x: number, y: number) => number;
  xRange?: [number, number];
  yRange?: [number, number];
  trajectories?: number;
  label?: string;
  /** Optional equilibrium overlays — colored dots with classification labels. */
  equilibria?: EquilibriumMarker[];
}

const PhasePortrait = ({
  f, g,
  xRange = [-3, 3],
  yRange = [-3, 3],
  trajectories = 12,
  label,
  equilibria,
}: PhasePortraitProps) => {
  const size = 320;
  const padding = 30;

  const toX = (x: number) => padding + ((x - xRange[0]) / (xRange[1] - xRange[0])) * (size - 2 * padding);
  const toY = (y: number) => size - padding - ((y - yRange[0]) / (yRange[1] - yRange[0])) * (size - 2 * padding);

  const { arrows, paths } = useMemo(() => {
    const arrowData: { x: number; y: number; dx: number; dy: number }[] = [];
    const gridN = 15;
    const xStep = (xRange[1] - xRange[0]) / gridN;
    const yStep = (yRange[1] - yRange[0]) / gridN;
    const len = Math.min(xStep, yStep) * 0.35;

    for (let i = 0; i <= gridN; i++) {
      for (let j = 0; j <= gridN; j++) {
        const x = xRange[0] + i * xStep;
        const y = yRange[0] + j * yStep;
        const dx = f(x, y);
        const dy = g(x, y);
        const mag = Math.sqrt(dx * dx + dy * dy);
        if (mag < 1e-10 || !isFinite(mag)) continue;
        arrowData.push({ x, y, dx: (dx / mag) * len, dy: (dy / mag) * len });
      }
    }

    // Compute trajectories via RK4
    const trajPaths: string[] = [];
    const dt = 0.02;
    const steps = 300;
    const initials: [number, number][] = [];
    
    for (let i = 0; i < trajectories; i++) {
      const angle = (2 * Math.PI * i) / trajectories;
      const r = (xRange[1] - xRange[0]) * 0.3;
      initials.push([r * Math.cos(angle), r * Math.sin(angle)]);
    }

    for (const [x0, y0] of initials) {
      let x = x0, y = y0;
      const pts: string[] = [`M${toX(x)},${toY(y)}`];
      for (let s = 0; s < steps; s++) {
        const k1x = dt * f(x, y);
        const k1y = dt * g(x, y);
        const k2x = dt * f(x + k1x / 2, y + k1y / 2);
        const k2y = dt * g(x + k1x / 2, y + k1y / 2);
        const k3x = dt * f(x + k2x / 2, y + k2y / 2);
        const k3y = dt * g(x + k2x / 2, y + k2y / 2);
        const k4x = dt * f(x + k3x, y + k3y);
        const k4y = dt * g(x + k3x, y + k3y);
        x += (k1x + 2 * k2x + 2 * k3x + k4x) / 6;
        y += (k1y + 2 * k2y + 2 * k3y + k4y) / 6;
        if (x < xRange[0] - 1 || x > xRange[1] + 1 || y < yRange[0] - 1 || y > yRange[1] + 1) break;
        if (!isFinite(x) || !isFinite(y)) break;
        pts.push(`L${toX(x)},${toY(y)}`);
      }
      if (pts.length > 2) trajPaths.push(pts.join(' '));
    }

    return { arrows: arrowData, paths: trajPaths };
  }, [f, g, xRange, yRange, trajectories]);

  return (
    <div className="mt-4">
      {label && <p className="text-xs font-medium text-muted-foreground mb-2">{label}</p>}
      <div className="bg-card border border-border rounded-xl p-2 overflow-hidden">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="w-full h-auto">
          {/* Axes */}
          <line x1={padding} y1={toY(0)} x2={size - padding} y2={toY(0)} stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" opacity="0.3" />
          <line x1={toX(0)} y1={padding} x2={toX(0)} y2={size - padding} stroke="hsl(var(--muted-foreground))" strokeWidth="0.5" opacity="0.3" />
          
          {/* Direction field arrows */}
          {arrows.map((a, i) => (
            <line key={`a${i}`}
              x1={toX(a.x - a.dx / 2)} y1={toY(a.y - a.dy / 2)}
              x2={toX(a.x + a.dx / 2)} y2={toY(a.y + a.dy / 2)}
              stroke="hsl(var(--muted-foreground))" strokeWidth="0.7" opacity="0.25" />
          ))}
          
          {/* Trajectories */}
          {paths.map((d, i) => (
            <path key={`t${i}`} d={d} fill="none" stroke="hsl(var(--primary))" strokeWidth="1.2" opacity="0.7" />
          ))}
          
          {/* Origin marker */}
          <circle cx={toX(0)} cy={toY(0)} r="3" fill="hsl(var(--destructive))" />
          
          {/* Axis labels */}
          <text x={size - padding + 5} y={toY(0) + 4} fontSize="10" fill="hsl(var(--muted-foreground))">x</text>
          <text x={toX(0) - 10} y={padding - 5} fontSize="10" fill="hsl(var(--muted-foreground))">y</text>
        </svg>
      </div>
    </div>
  );
};

export default PhasePortrait;
