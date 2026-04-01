import { useState, useCallback, useRef, useMemo } from "react";
import { solveRK45 } from "@/lib/adaptiveRK45";

interface InteractiveSlopeFieldProps {
  /** dy/dx = f(x, y) */
  slopeFunction: (x: number, y: number) => number;
  xRange?: [number, number];
  yRange?: [number, number];
  gridDensity?: number;
  label?: string;
}

interface Trajectory {
  id: number;
  x0: number;
  y0: number;
  points: { x: number; y: number }[];
}

const InteractiveSlopeField = ({
  slopeFunction,
  xRange = [-5, 5],
  yRange = [-5, 5],
  gridDensity = 20,
  label,
}: InteractiveSlopeFieldProps) => {
  const [trajectories, setTrajectories] = useState<Trajectory[]>([]);
  const [dragging, setDragging] = useState<number | null>(null);
  const [hoverPoint, setHoverPoint] = useState<{ x: number; y: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const nextId = useRef(0);

  const width = 480;
  const height = 400;
  const padding = 40;
  const plotW = width - 2 * padding;
  const plotH = height - 2 * padding;

  const toSvgX = useCallback((x: number) => padding + ((x - xRange[0]) / (xRange[1] - xRange[0])) * plotW, [xRange, plotW]);
  const toSvgY = useCallback((y: number) => height - padding - ((y - yRange[0]) / (yRange[1] - yRange[0])) * plotH, [yRange, plotH]);
  const toMathX = useCallback((sx: number) => xRange[0] + ((sx - padding) / plotW) * (xRange[1] - xRange[0]), [xRange, plotW]);
  const toMathY = useCallback((sy: number) => yRange[0] + ((height - padding - sy) / plotH) * (yRange[1] - yRange[0]), [yRange, plotH]);

  // Compute slope field arrows
  const arrows = useMemo(() => {
    const result: { x: number; y: number; dx: number; dy: number; mag: number }[] = [];
    const xStep = (xRange[1] - xRange[0]) / gridDensity;
    const yStep = (yRange[1] - yRange[0]) / gridDensity;
    const len = Math.min(xStep, yStep) * 0.35;

    for (let i = 0; i <= gridDensity; i++) {
      for (let j = 0; j <= gridDensity; j++) {
        const x = xRange[0] + i * xStep;
        const y = yRange[0] + j * yStep;
        try {
          const slope = slopeFunction(x, y);
          if (!isFinite(slope)) continue;
          const angle = Math.atan(slope);
          const dx = len * Math.cos(angle);
          const dy = len * Math.sin(angle);
          result.push({ x, y, dx, dy, mag: Math.abs(slope) });
        } catch { continue; }
      }
    }
    return result;
  }, [slopeFunction, xRange, yRange, gridDensity]);

  // Compute trajectory through a point
  const computeTrajectory = useCallback((x0: number, y0: number): { x: number; y: number }[] => {
    const points: { x: number; y: number }[] = [];
    
    // Forward integration
    try {
      const fwd = solveRK45({
        tStart: x0,
        tEnd: xRange[1] + 1,
        y0: y0,
        f: (t, y) => slopeFunction(t, y as number),
        tol: 1e-6,
        maxSteps: 2000,
      });
      for (let i = 0; i < fwd.t.length; i++) {
        const yVal = fwd.y[i][0];
        if (fwd.t[i] >= xRange[0] - 0.5 && fwd.t[i] <= xRange[1] + 0.5 && 
            yVal >= yRange[0] - 1 && yVal <= yRange[1] + 1 && isFinite(yVal)) {
          points.push({ x: fwd.t[i], y: yVal });
        }
      }
    } catch { /* ignore */ }

    // Backward integration
    try {
      const bwd = solveRK45({
        tStart: x0,
        tEnd: xRange[0] - 1,
        y0: y0,
        f: (t, y) => slopeFunction(t, y as number),
        tol: 1e-6,
        maxSteps: 2000,
      });
      const bwdPoints: { x: number; y: number }[] = [];
      for (let i = 0; i < bwd.t.length; i++) {
        const yVal = bwd.y[i][0];
        if (bwd.t[i] >= xRange[0] - 0.5 && bwd.t[i] <= xRange[1] + 0.5 &&
            yVal >= yRange[0] - 1 && yVal <= yRange[1] + 1 && isFinite(yVal)) {
          bwdPoints.push({ x: bwd.t[i], y: yVal });
        }
      }
      bwdPoints.reverse();
      points.unshift(...bwdPoints);
    } catch { /* ignore */ }

    return points;
  }, [slopeFunction, xRange, yRange]);

  const getSvgCoords = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    const sx = (e.clientX - rect.left) * (width / rect.width);
    const sy = (e.clientY - rect.top) * (height / rect.height);
    return { sx, sy, mx: toMathX(sx), my: toMathY(sy) };
  }, [toMathX, toMathY]);

  const handleClick = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    const coords = getSvgCoords(e);
    if (!coords) return;
    const { mx, my } = coords;
    if (mx < xRange[0] || mx > xRange[1] || my < yRange[0] || my > yRange[1]) return;

    const points = computeTrajectory(mx, my);
    if (points.length > 1) {
      const id = nextId.current++;
      setTrajectories(prev => [...prev, { id, x0: mx, y0: my, points }]);
    }
  }, [getSvgCoords, computeTrajectory, xRange, yRange]);

  const handleMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    const coords = getSvgCoords(e);
    if (!coords) return;
    const { mx, my } = coords;
    
    if (dragging !== null) {
      // Update dragged trajectory
      const points = computeTrajectory(mx, my);
      setTrajectories(prev => prev.map(t => 
        t.id === dragging ? { ...t, x0: mx, y0: my, points } : t
      ));
    }
    
    if (mx >= xRange[0] && mx <= xRange[1] && my >= yRange[0] && my <= yRange[1]) {
      setHoverPoint({ x: mx, y: my });
    } else {
      setHoverPoint(null);
    }
  }, [getSvgCoords, dragging, computeTrajectory, xRange, yRange]);

  const handleMouseDown = useCallback((id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setDragging(id);
  }, []);

  const handleMouseUp = useCallback(() => setDragging(null), []);

  const clearAll = useCallback(() => setTrajectories([]), []);

  // Trajectory colors
  const colors = ['hsl(var(--primary))', '#ef4444', '#22c55e', '#f59e0b', '#8b5cf6', '#06b6d4', '#ec4899', '#14b8a6'];

  // Axis ticks
  const xTicks = useMemo(() => {
    const ticks: number[] = [];
    const step = (xRange[1] - xRange[0]) / 5;
    for (let i = 0; i <= 5; i++) ticks.push(Math.round((xRange[0] + i * step) * 10) / 10);
    return ticks;
  }, [xRange]);

  const yTicks = useMemo(() => {
    const ticks: number[] = [];
    const step = (yRange[1] - yRange[0]) / 5;
    for (let i = 0; i <= 5; i++) ticks.push(Math.round((yRange[0] + i * step) * 10) / 10);
    return ticks;
  }, [yRange]);

  return (
    <div className="mt-4">
      {label && <p className="text-sm font-semibold text-foreground mb-2">{label}</p>}
      <div className="bg-card border border-border rounded-xl p-3 overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-primary">Click</span> anywhere to draw solution curves · <span className="font-medium text-primary">Drag</span> initial points to explore
          </p>
          {trajectories.length > 0 && (
            <button onClick={clearAll} className="text-xs px-2 py-1 rounded bg-muted hover:bg-muted/80 text-muted-foreground transition-colors">
              Clear all
            </button>
          )}
        </div>

        <svg
          ref={svgRef}
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto cursor-crosshair select-none"
          onClick={handleClick}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={() => { setDragging(null); setHoverPoint(null); }}
        >
          {/* Background */}
          <rect x={padding} y={padding} width={plotW} height={plotH} fill="hsl(var(--muted))" opacity="0.3" rx="4" />

          {/* Grid lines */}
          {xTicks.map(tick => (
            <line key={`gx${tick}`} x1={toSvgX(tick)} y1={padding} x2={toSvgX(tick)} y2={height - padding}
              stroke="hsl(var(--border))" strokeWidth="0.5" />
          ))}
          {yTicks.map(tick => (
            <line key={`gy${tick}`} x1={padding} y1={toSvgY(tick)} x2={width - padding} y2={toSvgY(tick)}
              stroke="hsl(var(--border))" strokeWidth="0.5" />
          ))}

          {/* Axes */}
          {yRange[0] <= 0 && yRange[1] >= 0 && (
            <line x1={padding} y1={toSvgY(0)} x2={width - padding} y2={toSvgY(0)}
              stroke="hsl(var(--foreground))" strokeWidth="1" opacity="0.4" />
          )}
          {xRange[0] <= 0 && xRange[1] >= 0 && (
            <line x1={toSvgX(0)} y1={padding} x2={toSvgX(0)} y2={height - padding}
              stroke="hsl(var(--foreground))" strokeWidth="1" opacity="0.4" />
          )}

          {/* Axis labels */}
          {xTicks.map(tick => (
            <text key={`lx${tick}`} x={toSvgX(tick)} y={height - padding + 15} textAnchor="middle"
              fontSize="9" fill="hsl(var(--muted-foreground))">{tick}</text>
          ))}
          {yTicks.map(tick => (
            <text key={`ly${tick}`} x={padding - 8} y={toSvgY(tick) + 3} textAnchor="end"
              fontSize="9" fill="hsl(var(--muted-foreground))">{tick}</text>
          ))}

          {/* Slope field arrows */}
          {arrows.map((a, i) => {
            const x1 = toSvgX(a.x - a.dx / 2);
            const y1 = toSvgY(a.y - a.dy / 2);
            const x2 = toSvgX(a.x + a.dx / 2);
            const y2 = toSvgY(a.y + a.dy / 2);
            return (
              <line key={`a${i}`} x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="hsl(var(--muted-foreground))" strokeWidth="0.8" opacity="0.35"
                strokeLinecap="round" />
            );
          })}

          {/* Trajectories */}
          {trajectories.map((traj, idx) => {
            const color = colors[idx % colors.length];
            const pathData = traj.points.map((p, i) => 
              `${i === 0 ? 'M' : 'L'}${toSvgX(p.x).toFixed(1)},${toSvgY(p.y).toFixed(1)}`
            ).join(' ');
            return (
              <g key={traj.id}>
                <path d={pathData} fill="none" stroke={color} strokeWidth="2" opacity="0.85" />
                {/* Draggable initial condition point */}
                <circle
                  cx={toSvgX(traj.x0)} cy={toSvgY(traj.y0)} r="5"
                  fill={color} stroke="white" strokeWidth="1.5"
                  className="cursor-grab active:cursor-grabbing"
                  onMouseDown={(e) => handleMouseDown(traj.id, e)}
                />
                {/* Label */}
                <text x={toSvgX(traj.x0) + 8} y={toSvgY(traj.y0) - 8}
                  fontSize="9" fill={color} fontWeight="600">
                  ({traj.x0.toFixed(1)}, {traj.y0.toFixed(1)})
                </text>
              </g>
            );
          })}

          {/* Hover crosshair */}
          {hoverPoint && !dragging && (
            <g opacity="0.5">
              <line x1={toSvgX(hoverPoint.x)} y1={padding} x2={toSvgX(hoverPoint.x)} y2={height - padding}
                stroke="hsl(var(--primary))" strokeWidth="0.5" strokeDasharray="3,3" />
              <line x1={padding} y1={toSvgY(hoverPoint.y)} x2={width - padding} y2={toSvgY(hoverPoint.y)}
                stroke="hsl(var(--primary))" strokeWidth="0.5" strokeDasharray="3,3" />
              <circle cx={toSvgX(hoverPoint.x)} cy={toSvgY(hoverPoint.y)} r="3"
                fill="hsl(var(--primary))" opacity="0.7" />
            </g>
          )}

          {/* Axis titles */}
          <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="hsl(var(--foreground))" fontWeight="500">x</text>
          <text x={12} y={height / 2} textAnchor="middle" fontSize="11" fill="hsl(var(--foreground))" fontWeight="500"
            transform={`rotate(-90, 12, ${height / 2})`}>y</text>
        </svg>

        {/* Info bar */}
        <div className="flex items-center justify-between mt-2 text-[10px] text-muted-foreground">
          <span>{trajectories.length} solution curve{trajectories.length !== 1 ? 's' : ''} drawn</span>
          {hoverPoint && (
            <span className="font-mono">
              ({hoverPoint.x.toFixed(2)}, {hoverPoint.y.toFixed(2)}) — slope: {(() => {
                try { const s = slopeFunction(hoverPoint.x, hoverPoint.y); return isFinite(s) ? s.toFixed(3) : '∞'; } catch { return '—'; }
              })()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default InteractiveSlopeField;
