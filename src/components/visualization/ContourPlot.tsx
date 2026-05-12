import { useEffect, useRef } from "react";

interface ContourPlotProps {
  /** f(x, y) returning a real number */
  fn: (x: number, y: number) => number;
  xRange?: [number, number];
  yRange?: [number, number];
  /** Pixel resolution per side */
  resolution?: number;
  /** Number of contour levels */
  levels?: number;
  label?: string;
}

// Viridis-ish gradient (5 stops) — interpolate in linear RGB
const PALETTE: Array<[number, number, number]> = [
  [68, 1, 84],
  [59, 82, 139],
  [33, 145, 140],
  [94, 201, 98],
  [253, 231, 37],
];

function colorFor(t: number): [number, number, number] {
  const x = Math.max(0, Math.min(0.9999, t)) * (PALETTE.length - 1);
  const i = Math.floor(x);
  const f = x - i;
  const a = PALETTE[i];
  const b = PALETTE[i + 1] ?? a;
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}

const ContourPlot = ({
  fn,
  xRange = [-5, 5],
  yRange = [-5, 5],
  resolution = 280,
  levels = 12,
  label,
}: ContourPlotProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = resolution;
    const H = resolution;
    canvas.width = W;
    canvas.height = H;

    // Sample grid
    const grid = new Float32Array(W * H);
    let min = Infinity;
    let max = -Infinity;
    for (let j = 0; j < H; j++) {
      const y = yRange[1] - ((yRange[1] - yRange[0]) * j) / (H - 1);
      for (let i = 0; i < W; i++) {
        const x = xRange[0] + ((xRange[1] - xRange[0]) * i) / (W - 1);
        let v: number;
        try {
          v = fn(x, y);
          if (!Number.isFinite(v)) v = NaN;
        } catch {
          v = NaN;
        }
        grid[j * W + i] = v;
        if (Number.isFinite(v)) {
          if (v < min) min = v;
          if (v > max) max = v;
        }
      }
    }
    if (!Number.isFinite(min) || !Number.isFinite(max) || min === max) {
      ctx.fillStyle = "#1f2937";
      ctx.fillRect(0, 0, W, H);
      return;
    }

    const img = ctx.createImageData(W, H);
    const range = max - min;
    const step = range / levels;

    for (let p = 0; p < grid.length; p++) {
      const v = grid[p];
      const idx = p * 4;
      if (!Number.isFinite(v)) {
        img.data[idx] = 30;
        img.data[idx + 1] = 30;
        img.data[idx + 2] = 30;
        img.data[idx + 3] = 255;
        continue;
      }
      const t = (v - min) / range;
      const [r, g, b] = colorFor(t);
      // Quantize to bands for contour effect
      const band = Math.floor((v - min) / step);
      const bandT = band / levels;
      const [br, bg, bb] = colorFor(bandT);
      img.data[idx] = (r + br) / 2;
      img.data[idx + 1] = (g + bg) / 2;
      img.data[idx + 2] = (b + bb) / 2;
      img.data[idx + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);

    // Draw contour lines via marching-squares (simple)
    ctx.strokeStyle = "rgba(0,0,0,0.35)";
    ctx.lineWidth = 0.6;
    for (let k = 1; k < levels; k++) {
      const level = min + step * k;
      ctx.beginPath();
      for (let j = 0; j < H - 1; j++) {
        for (let i = 0; i < W - 1; i++) {
          const a = grid[j * W + i];
          const b = grid[j * W + i + 1];
          const c = grid[(j + 1) * W + i + 1];
          const d = grid[(j + 1) * W + i];
          if (![a, b, c, d].every(Number.isFinite)) continue;
          const code =
            (a > level ? 1 : 0) |
            (b > level ? 2 : 0) |
            (c > level ? 4 : 0) |
            (d > level ? 8 : 0);
          if (code === 0 || code === 15) continue;
          const lerp = (v1: number, v2: number) => (level - v1) / (v2 - v1);
          const top = { x: i + lerp(a, b), y: j };
          const right = { x: i + 1, y: j + lerp(b, c) };
          const bottom = { x: i + lerp(d, c), y: j + 1 };
          const left = { x: i, y: j + lerp(a, d) };
          const seg = (p1: { x: number; y: number }, p2: { x: number; y: number }) => {
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
          };
          switch (code) {
            case 1:
            case 14:
              seg(left, top);
              break;
            case 2:
            case 13:
              seg(top, right);
              break;
            case 3:
            case 12:
              seg(left, right);
              break;
            case 4:
            case 11:
              seg(right, bottom);
              break;
            case 5:
              seg(left, top);
              seg(right, bottom);
              break;
            case 6:
            case 9:
              seg(top, bottom);
              break;
            case 7:
            case 8:
              seg(left, bottom);
              break;
            case 10:
              seg(left, bottom);
              seg(top, right);
              break;
          }
        }
      }
      ctx.stroke();
    }
  }, [fn, xRange, yRange, resolution, levels]);

  return (
    <div className="space-y-2">
      {label && <p className="text-xs text-muted-foreground">{label}</p>}
      <div className="rounded-lg overflow-hidden border border-border bg-muted/30">
        <canvas ref={canvasRef} className="w-full h-auto block" aria-label="Contour plot" />
      </div>
      <p className="text-[11px] text-muted-foreground">
        Contour map of f(x, y). Color encodes value; bands mark equal-value contours.
      </p>
    </div>
  );
};

export default ContourPlot;
