import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Waves } from "lucide-react";

/**
 * PDE u(x,t) time-evolution viewer for the canonical second-order PDEs:
 *   • Heat:  u_t = k u_xx  on [0, L], u(0,t)=u(L,t)=0
 *   • Wave:  u_tt = c² u_xx on [0, L], u(0,t)=u(L,t)=0, u_t(x,0)=0
 *
 * Solution by Fourier sine series with eigenfunctions sin(nπx/L) and
 * an initial profile u(x,0) = sin(πx/L) (default — matches the
 * worked example on PartialDiffEqSolverPage).
 *
 * Pure client-side, no extra deps. Renders on a <canvas>.
 */
type Equation = "heat" | "wave";

interface Props {
  defaultEquation?: Equation;
}

const N_TERMS = 6;          // first 6 modes is plenty for a clean sin profile
const N_POINTS = 240;       // x-resolution
const FPS = 30;

const heatProfile = (x: number, t: number, k: number, L: number) => {
  // u(x,0) = sin(πx/L)  →  only n=1 survives.
  let u = 0;
  for (let n = 1; n <= N_TERMS; n++) {
    const bn = n === 1 ? 1 : 0;
    if (bn === 0) continue;
    const lam = (n * Math.PI / L) ** 2;
    u += bn * Math.exp(-k * lam * t) * Math.sin(n * Math.PI * x / L);
  }
  return u;
};

const waveProfile = (x: number, t: number, c: number, L: number) => {
  let u = 0;
  for (let n = 1; n <= N_TERMS; n++) {
    const bn = n === 1 ? 1 : 0; // u(x,0)=sin(πx/L), u_t(x,0)=0
    if (bn === 0) continue;
    u += bn * Math.cos(n * Math.PI * c * t / L) * Math.sin(n * Math.PI * x / L);
  }
  return u;
};

const PDETimeEvolution = ({ defaultEquation = "heat" }: Props) => {
  const [equation, setEquation] = useState<Equation>(defaultEquation);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [k, setK] = useState(0.1);  // heat diffusivity
  const [c, setC] = useState(1);    // wave speed
  const L = 1;
  const tMax = equation === "heat" ? 5 : 2 * L;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef<number>(0);

  // Animation loop
  useEffect(() => {
    if (!playing) return;
    const tick = (now: number) => {
      if (now - lastTickRef.current >= 1000 / FPS) {
        lastTickRef.current = now;
        setT((prev) => {
          const next = prev + tMax / (FPS * 4); // ~4 sec full sweep
          if (next > tMax) {
            setPlaying(false);
            return tMax;
          }
          return next;
        });
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [playing, tMax]);

  // Sampled u(x,t) at current t
  const samples = useMemo(() => {
    const arr: { x: number; u: number }[] = [];
    for (let i = 0; i <= N_POINTS; i++) {
      const x = (i / N_POINTS) * L;
      const u = equation === "heat" ? heatProfile(x, t, k, L) : waveProfile(x, t, c, L);
      arr.push({ x, u });
    }
    return arr;
  }, [equation, t, k, c]);

  // Canvas draw
  useEffect(() => {
    const cnv = canvasRef.current;
    if (!cnv) return;
    const ctx = cnv.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const W = cnv.clientWidth, H = cnv.clientHeight;
    cnv.width = W * dpr; cnv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const padX = 28, padY = 18;
    const plotW = W - 2 * padX, plotH = H - 2 * padY;

    // Grid + axes
    const cssVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    ctx.strokeStyle = `hsl(${cssVar("--border")})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i <= 10; i++) {
      const x = padX + (i / 10) * plotW;
      ctx.moveTo(x, padY); ctx.lineTo(x, padY + plotH);
    }
    for (let j = 0; j <= 4; j++) {
      const y = padY + (j / 4) * plotH;
      ctx.moveTo(padX, y); ctx.lineTo(padX + plotW, y);
    }
    ctx.stroke();

    // Zero line
    const yMid = padY + plotH / 2;
    ctx.strokeStyle = `hsl(${cssVar("--muted-foreground")})`;
    ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(padX, yMid); ctx.lineTo(padX + plotW, yMid); ctx.stroke();

    // Initial profile (faded)
    ctx.strokeStyle = `hsl(${cssVar("--muted-foreground")} / 0.45)`;
    ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5;
    ctx.beginPath();
    samples.forEach((s, i) => {
      const u0 = Math.sin(Math.PI * s.x / L);
      const X = padX + (s.x / L) * plotW;
      const Y = yMid - u0 * (plotH / 2) * 0.9;
      if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
    });
    ctx.stroke(); ctx.setLineDash([]);

    // Current u(x,t)
    const grad = ctx.createLinearGradient(padX, 0, padX + plotW, 0);
    grad.addColorStop(0, `hsl(${cssVar("--primary")})`);
    grad.addColorStop(1, `hsl(${cssVar("--accent")})`);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    samples.forEach((s, i) => {
      const X = padX + (s.x / L) * plotW;
      const Y = yMid - s.u * (plotH / 2) * 0.9;
      if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
    });
    ctx.stroke();

    // Labels
    ctx.fillStyle = `hsl(${cssVar("--muted-foreground")})`;
    ctx.font = "11px ui-sans-serif, system-ui";
    ctx.fillText("x = 0", padX - 4, padY + plotH + 12);
    ctx.fillText(`x = L`, padX + plotW - 18, padY + plotH + 12);
    ctx.fillText("u", 4, padY + 10);
  }, [samples]);

  const formula = equation === "heat"
    ? "u(x,t) = e^(−k(π/L)²t)·sin(πx/L)"
    : "u(x,t) = cos(πct/L)·sin(πx/L)";

  return (
    <section className="mt-6 rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
        <div className="flex items-center gap-2">
          <span className="h-7 w-7 rounded-md bg-primary/10 text-primary flex items-center justify-center">
            <Waves className="h-4 w-4" />
          </span>
          <div>
            <h3 className="font-display font-semibold text-foreground text-sm sm:text-base">
              Interactive u(x, t) Time Evolution
            </h3>
            <p className="text-xs text-muted-foreground font-mono">{formula}</p>
          </div>
        </div>
        <div className="inline-flex rounded-md border border-border bg-background p-0.5 text-xs">
          {(["heat", "wave"] as Equation[]).map((eq) => (
            <button
              key={eq}
              type="button"
              onClick={() => { setEquation(eq); setT(0); setPlaying(false); }}
              className={`px-3 py-1 rounded font-medium transition-colors ${equation === eq ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {eq === "heat" ? "Heat" : "Wave"}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-lg bg-background border border-border overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-[240px] block" />
      </div>

      {/* Time slider + controls */}
      <div className="mt-3 flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="h-9 px-3 rounded-md border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 transition-colors flex items-center gap-1.5 text-xs font-semibold"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? "Pause" : "Play"}
        </button>
        <button
          type="button"
          onClick={() => { setT(0); setPlaying(false); }}
          className="h-9 px-3 rounded-md border border-border bg-background hover:bg-muted transition-colors flex items-center gap-1.5 text-xs font-medium"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
        <label className="flex items-center gap-2 flex-1 min-w-[200px]">
          <span className="text-xs text-muted-foreground font-mono whitespace-nowrap">t = {t.toFixed(2)}</span>
          <input
            type="range"
            min={0} max={tMax} step={tMax / 200}
            value={t}
            onChange={(e) => { setT(parseFloat(e.target.value)); setPlaying(false); }}
            className="flex-1 h-2 accent-primary"
            aria-label="Time slider"
          />
        </label>
      </div>

      {/* Parameter sliders */}
      <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        {equation === "heat" ? (
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground font-mono whitespace-nowrap">k = {k.toFixed(2)}</span>
            <input type="range" min={0.01} max={1} step={0.01} value={k} onChange={(e) => setK(parseFloat(e.target.value))} className="flex-1 h-1.5 accent-primary" />
          </label>
        ) : (
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground font-mono whitespace-nowrap">c = {c.toFixed(2)}</span>
            <input type="range" min={0.1} max={3} step={0.05} value={c} onChange={(e) => setC(parseFloat(e.target.value))} className="flex-1 h-1.5 accent-primary" />
          </label>
        )}
        <p className="text-muted-foreground italic">
          Dashed = initial profile <span className="font-mono">u(x,0) = sin(πx/L)</span>; solid = current <span className="font-mono">u(x, t)</span>.
        </p>
      </div>
    </section>
  );
};

export default PDETimeEvolution;
