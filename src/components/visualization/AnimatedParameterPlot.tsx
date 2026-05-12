import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

interface AnimatedParameterPlotProps {
  /** f(x, p) returning real */
  fn: (x: number, p: number) => number;
  xRange?: [number, number];
  paramRange?: [number, number];
  paramLabel?: string;
  fnLabel?: string;
  /** Samples per curve */
  samples?: number;
  /** Animation speed (param units per second) */
  speed?: number;
}

const AnimatedParameterPlot = ({
  fn,
  xRange = [-5, 5],
  paramRange = [-3, 3],
  paramLabel = "a",
  fnLabel = "f(x; a)",
  samples = 200,
  speed = 1.5,
}: AnimatedParameterPlotProps) => {
  const [param, setParam] = useState((paramRange[0] + paramRange[1]) / 2);
  const [playing, setPlaying] = useState(false);
  const rafRef = useRef<number | null>(null);
  const lastTime = useRef<number>(0);
  const direction = useRef<1 | -1>(1);

  useEffect(() => {
    if (!playing) return;
    const tick = (now: number) => {
      if (!lastTime.current) lastTime.current = now;
      const dt = (now - lastTime.current) / 1000;
      lastTime.current = now;
      setParam((p) => {
        let next = p + direction.current * speed * dt;
        if (next > paramRange[1]) {
          next = paramRange[1];
          direction.current = -1;
        } else if (next < paramRange[0]) {
          next = paramRange[0];
          direction.current = 1;
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTime.current = 0;
    };
  }, [playing, speed, paramRange]);

  const data = useMemo(() => {
    const out: Array<{ x: number; y: number | null }> = [];
    for (let i = 0; i < samples; i++) {
      const x = xRange[0] + ((xRange[1] - xRange[0]) * i) / (samples - 1);
      let y: number | null;
      try {
        const v = fn(x, param);
        y = Number.isFinite(v) ? v : null;
      } catch {
        y = null;
      }
      out.push({ x, y });
    }
    return out;
  }, [fn, xRange, samples, param]);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? "Pause" : "Play"}
        </button>
        <button
          onClick={() => {
            setPlaying(false);
            setParam((paramRange[0] + paramRange[1]) / 2);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-muted text-foreground text-xs font-medium hover:bg-muted/70"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
        <div className="text-xs text-muted-foreground ml-1">
          {paramLabel} = <span className="font-mono text-foreground">{param.toFixed(2)}</span>
        </div>
      </div>

      <input
        type="range"
        min={paramRange[0]}
        max={paramRange[1]}
        step={(paramRange[1] - paramRange[0]) / 200}
        value={param}
        onChange={(e) => {
          setPlaying(false);
          setParam(parseFloat(e.target.value));
        }}
        className="w-full accent-primary"
        aria-label={`${paramLabel} slider`}
      />

      <div className="h-[280px] w-full rounded-lg border border-border bg-card">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 12, right: 16, bottom: 8, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="x"
              type="number"
              domain={xRange}
              tickFormatter={(v: number) => v.toFixed(1)}
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickFormatter={(v: number) => (typeof v === "number" ? v.toFixed(1) : v)}
            />
            <Tooltip
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 8,
                fontSize: 12,
              }}
              formatter={(v: number) => (typeof v === "number" ? v.toFixed(3) : v)}
              labelFormatter={(v: number) => `x = ${typeof v === "number" ? v.toFixed(2) : v}`}
            />
            <Line
              type="monotone"
              dataKey="y"
              stroke="hsl(var(--primary))"
              strokeWidth={2.2}
              dot={false}
              isAnimationActive={false}
              connectNulls={false}
              name={fnLabel}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnimatedParameterPlot;
