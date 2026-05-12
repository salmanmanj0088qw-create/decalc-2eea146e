import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

interface SlopeFieldParticlesProps {
  /** dy/dx = f(x, y) */
  fn: (x: number, y: number) => number;
  xRange?: [number, number];
  yRange?: [number, number];
  particleCount?: number;
  label?: string;
}

interface Particle {
  x: number;
  y: number;
  trail: Array<{ x: number; y: number }>;
  life: number;
  hue: number;
}

const SlopeFieldParticles = ({
  fn,
  xRange = [-5, 5],
  yRange = [-5, 5],
  particleCount = 220,
  label,
}: SlopeFieldParticlesProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(true);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  const W = 520;
  const H = 380;

  const reset = () => {
    const ps: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      ps.push({
        x: xRange[0] + Math.random() * (xRange[1] - xRange[0]),
        y: yRange[0] + Math.random() * (yRange[1] - yRange[0]),
        trail: [],
        life: Math.random() * 200,
        hue: 200 + Math.random() * 80,
      });
    }
    particlesRef.current = ps;
  };

  useEffect(() => {
    reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [particleCount, xRange[0], xRange[1], yRange[0], yRange[1]]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    const toPx = (x: number, y: number) => ({
      px: ((x - xRange[0]) / (xRange[1] - xRange[0])) * W,
      py: H - ((y - yRange[0]) / (yRange[1] - yRange[0])) * H,
    });

    // Draw a faint slope field grid once into a background image
    const drawSlopeGrid = () => {
      ctx.save();
      ctx.strokeStyle = "rgba(120,120,140,0.35)";
      ctx.lineWidth = 1;
      const gx = 22;
      const gy = 18;
      const dx = (xRange[1] - xRange[0]) / gx;
      const dy = (yRange[1] - yRange[0]) / gy;
      const len = Math.min(W / gx, H / gy) * 0.4;
      for (let i = 0; i <= gx; i++) {
        for (let j = 0; j <= gy; j++) {
          const x = xRange[0] + i * dx;
          const y = yRange[0] + j * dy;
          let s: number;
          try {
            s = fn(x, y);
            if (!Number.isFinite(s)) continue;
          } catch {
            continue;
          }
          const angle = Math.atan(s);
          const { px, py } = toPx(x, y);
          const cx = Math.cos(angle) * len * 0.5;
          const cy = -Math.sin(angle) * len * 0.5;
          ctx.beginPath();
          ctx.moveTo(px - cx, py - cy);
          ctx.lineTo(px + cx, py + cy);
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    const stepParticle = (p: Particle, dt: number) => {
      let s: number;
      try {
        s = fn(p.x, p.y);
        if (!Number.isFinite(s)) {
          p.life = 999;
          return;
        }
      } catch {
        p.life = 999;
        return;
      }
      // Tangent vector (1, s) normalized — keep arc-length speed roughly constant
      const norm = Math.hypot(1, s) || 1;
      const speed = 1.4; // x-units per second
      p.x += (1 / norm) * speed * dt;
      p.y += (s / norm) * speed * dt;
      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > 30) p.trail.shift();
      p.life += dt * 60;
      if (
        p.x > xRange[1] ||
        p.x < xRange[0] ||
        p.y > yRange[1] ||
        p.y < yRange[0] ||
        p.life > 360
      ) {
        // respawn
        p.x = xRange[0] + Math.random() * (xRange[1] - xRange[0]) * 0.3;
        p.y = yRange[0] + Math.random() * (yRange[1] - yRange[0]);
        p.trail = [];
        p.life = 0;
      }
    };

    let lastTime = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      // Trail fade
      ctx.fillStyle = "rgba(15,18,25,0.18)";
      ctx.fillRect(0, 0, W, H);
      drawSlopeGrid();
      const ps = particlesRef.current;
      for (const p of ps) {
        if (playing) stepParticle(p, dt);
        if (p.trail.length < 2) continue;
        ctx.beginPath();
        for (let i = 0; i < p.trail.length; i++) {
          const { px, py } = toPx(p.trail[i].x, p.trail[i].y);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = `hsla(${p.hue}, 90%, 65%, 0.85)`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        const head = p.trail[p.trail.length - 1];
        const { px, py } = toPx(head.x, head.y);
        ctx.fillStyle = `hsl(${p.hue}, 95%, 75%)`;
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      rafRef.current = requestAnimationFrame(loop);
    };

    // Initial paint
    ctx.fillStyle = "#0f1219";
    ctx.fillRect(0, 0, W, H);
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [fn, xRange, yRange, playing]);

  return (
    <div className="space-y-2">
      {label && <p className="text-xs text-muted-foreground">{label}</p>}
      <div className="rounded-lg overflow-hidden border border-border bg-[#0f1219]">
        <canvas ref={canvasRef} style={{ width: "100%", height: H, display: "block" }} aria-label="Slope field with animated particles" />
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? "Pause flow" : "Play flow"}
        </button>
        <button
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-muted text-foreground text-xs font-medium hover:bg-muted/70"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reseed
        </button>
        <p className="text-[11px] text-muted-foreground ml-auto">
          Particles flow along solution curves of dy/dx = f(x, y).
        </p>
      </div>
    </div>
  );
};

export default SlopeFieldParticles;
