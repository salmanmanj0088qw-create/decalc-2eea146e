/**
 * SimilarProblems — Tier-1 Pedagogy Polish.
 *
 * After a result is shown, surface 3–5 *contextual* "try this next"
 * problems matched to the detected equation type. One click pre-fills
 * the input via the `?eq=` deep-link parameter so the page reloads with
 * the new problem queued.
 *
 * Pure presentation: no engine changes. Picks problems from a curated
 * per-type bank.
 */
import React from "react";
import { Sparkles } from "lucide-react";

const BANK: { match: RegExp; label: string; problems: string[] }[] = [
  {
    match: /quadratic|polynomial.*degree.*2/i,
    label: "More quadratics",
    problems: [
      "x^2 - 4x + 3 = 0",
      "2x^2 + 5x - 3 = 0",
      "x^2 + 6x + 9 = 0",
      "3x^2 - 12 = 0",
      "x^2 - 7x + 12 = 0",
    ],
  },
  {
    match: /derivative|differentiat/i,
    label: "More derivatives",
    problems: [
      "derivative of x^3 * sin(x)",
      "derivative of e^(2x) * cos(x)",
      "derivative of ln(x^2 + 1)",
      "derivative of (x^2 + 1) / (x - 1)",
      "derivative of sqrt(1 + x^2)",
    ],
  },
  {
    match: /integral|antider|integrat/i,
    label: "More integrals",
    problems: [
      "∫ x^2 * e^x dx",
      "∫ sin(x)^2 dx",
      "∫ 1/(x^2 + 1) dx",
      "∫ ln(x) dx",
      "∫ x/(x^2 + 4) dx",
    ],
  },
  {
    match: /separable/i,
    label: "More separable ODEs",
    problems: [
      "dy/dx = x*y",
      "dy/dx = y^2",
      "dy/dx = (x+1)/(y+1)",
      "dy/dx = e^x * y",
      "dy/dx = sin(x) * y",
    ],
  },
  {
    match: /linear.*first|integrating\s*factor/i,
    label: "More linear first-order ODEs",
    problems: [
      "y' + 2y = e^x",
      "y' + y/x = x^2",
      "y' - 3y = sin(x)",
      "y' + y = cos(x)",
      "y' + 2x*y = x",
    ],
  },
  {
    match: /bernoulli/i,
    label: "More Bernoulli equations",
    problems: [
      "y' + y = y^2",
      "y' - 2y/x = -x^2 * y^2",
      "y' + y = x*y^3",
      "y' + y/x = y^2 * ln(x)",
    ],
  },
  {
    match: /second[\s-]?order|y''/i,
    label: "More second-order ODEs",
    problems: [
      "y'' - 5y' + 6y = 0",
      "y'' + 4y = sin(x)",
      "y'' - 4y' + 4y = e^(2x)",
      "y'' + y = sec(x)",
      "y'' - y = x*e^x",
    ],
  },
  {
    match: /laplace/i,
    label: "More Laplace transforms",
    problems: [
      "L{e^(2t) * sin(3t)}",
      "L{t^2 * e^(-t)}",
      "L{cos(2t)}",
      "L{t * cos(t)}",
      "L{e^(-3t) * cos(t)}",
    ],
  },
  {
    match: /system|phase/i,
    label: "More systems of ODEs",
    problems: [
      "x' = -y, y' = x",
      "x' = 2x + y, y' = x + 2y",
      "x' = x - y, y' = x + y",
      "x' = -x + 2y, y' = -2x - y",
    ],
  },
  {
    match: /partial|∂/i,
    label: "More partial derivatives",
    problems: [
      "∂/∂x (x^2*y + y^3)",
      "∂/∂y (sin(x*y) + x^2)",
      "∂²/∂x² (x^3*y^2)",
      "∂/∂x (e^(x*y) + x*y)",
    ],
  },
  {
    match: /limit/i,
    label: "More limits",
    problems: [
      "limit x→0 (1 - cos(x))/x^2",
      "limit x→∞ (1 + 1/x)^x",
      "limit x→0 (e^x - 1 - x)/x^2",
      "limit x→0 sin(3x)/x",
    ],
  },
];

const FALLBACK = [
  "y'' + 4y = sin(x)",
  "derivative of x^3 * cos(x)",
  "∫ x^2 * e^x dx",
  "x^2 - 5x + 6 = 0",
  "dy/dx = x*y",
];

interface SimilarProblemsProps {
  equationType?: string;
  onPick: (eq: string) => void;
}

export const SimilarProblems: React.FC<SimilarProblemsProps> = ({ equationType, onPick }) => {
  const type = equationType ?? "";
  const hit = BANK.find((b) => b.match.test(type));
  const items = (hit?.problems ?? FALLBACK).slice(0, 5);
  const heading = hit?.label ?? "Try a similar problem";

  return (
    <div className="mt-5 p-4 rounded-lg border border-border bg-muted/30">
      <div className="flex items-center gap-1.5 mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5 text-primary" />
        {heading}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((p) => (
          <button
            key={p}
            onClick={() => onPick(p)}
            className="px-2.5 py-1 text-xs font-mono rounded-full border border-border bg-background hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-colors"
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SimilarProblems;
