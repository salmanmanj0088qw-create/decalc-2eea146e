import { useEffect, useRef } from "react";

export interface Complex {
  re: number;
  im: number;
}

interface ComplexDomainColoringProps {
  /** f(z) where z = re + i*im, returns a Complex */
  fn: (z: Complex) => Complex;
  reRange?: [number, number];
  imRange?: [number, number];
  resolution?: number;
  label?: string;
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = (h % 1) * 6;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r = 0, g = 0, b = 0;
  if (hp < 1) [r, g, b] = [c, x, 0];
  else if (hp < 2) [r, g, b] = [x, c, 0];
  else if (hp < 3) [r, g, b] = [0, c, x];
  else if (hp < 4) [r, g, b] = [0, x, c];
  else if (hp < 5) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const m = l - c / 2;
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

const ComplexDomainColoring = ({
  fn,
  reRange = [-3, 3],
  imRange = [-3, 3],
  resolution = 320,
  label,
}: ComplexDomainColoringProps) => {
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

    const img = ctx.createImageData(W, H);
    for (let j = 0; j < H; j++) {
      const im = imRange[1] - ((imRange[1] - imRange[0]) * j) / (H - 1);
      for (let i = 0; i < W; i++) {
        const re = reRange[0] + ((reRange[1] - reRange[0]) * i) / (W - 1);
        let w: Complex;
        try {
          w = fn({ re, im });
        } catch {
          w = { re: NaN, im: NaN };
        }
        const idx = (j * W + i) * 4;
        if (!Number.isFinite(w.re) || !Number.isFinite(w.im)) {
          img.data[idx] = 24;
          img.data[idx + 1] = 24;
          img.data[idx + 2] = 24;
          img.data[idx + 3] = 255;
          continue;
        }
        const arg = Math.atan2(w.im, w.re); // -π..π
        const mag = Math.hypot(w.re, w.im);
        const hue = (arg / (2 * Math.PI) + 1) % 1;
        // Brightness encodes log-magnitude with periodic banding for contour effect
        const logMag = Math.log2(mag + 1e-12);
        const fract = logMag - Math.floor(logMag);
        const lightness = 0.35 + 0.45 * fract;
        const [r, g, b] = hslToRgb(hue, 0.9, lightness);
        img.data[idx] = r;
        img.data[idx + 1] = g;
        img.data[idx + 2] = b;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [fn, reRange, imRange, resolution]);

  return (
    <div className="space-y-2">
      {label && <p className="text-xs text-muted-foreground">{label}</p>}
      <div className="rounded-lg overflow-hidden border border-border bg-muted/30">
        <canvas ref={canvasRef} className="w-full h-auto block" aria-label="Complex domain coloring" />
      </div>
      <p className="text-[11px] text-muted-foreground">
        Hue = arg f(z), brightness bands = |f(z)| (log scale). Black spots are zeros; bright spikes are poles.
      </p>
    </div>
  );
};

export default ComplexDomainColoring;
