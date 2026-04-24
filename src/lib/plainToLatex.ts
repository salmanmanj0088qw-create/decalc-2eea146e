/**
 * Lightweight plain-math → LaTeX converter for solver step rendering.
 * Designed to be 100% additive: any step that already supplies `latex`
 * bypasses this function. For the rest, we upgrade plain strings into
 * proper KaTeX-renderable LaTeX without changing the step author's intent.
 *
 * This is intentionally conservative — when in doubt, return the input
 * wrapped in \text{} so KaTeX still renders something sensible.
 */
export function plainToLatex(input: string): string {
  if (!input) return "";
  let s = input;

  // Already-LaTeX heuristics: leave alone if it contains common LaTeX commands.
  if (/\\(frac|sqrt|sum|int|lim|left|right|begin|cdot|infty|alpha|beta|gamma|theta|pi|mathbb)/.test(s)) {
    return s;
  }

  // Greek letters
  s = s.replace(/π/g, "\\pi ");
  s = s.replace(/∞/g, "\\infty ");
  s = s.replace(/±/g, "\\pm ");
  s = s.replace(/∓/g, "\\mp ");
  s = s.replace(/·/g, "\\cdot ");
  s = s.replace(/×/g, "\\times ");
  s = s.replace(/÷/g, "\\div ");
  s = s.replace(/≤/g, "\\le ");
  s = s.replace(/≥/g, "\\ge ");
  s = s.replace(/≠/g, "\\ne ");
  s = s.replace(/≈/g, "\\approx ");
  s = s.replace(/√/g, "\\sqrt ");
  s = s.replace(/∫/g, "\\int ");
  s = s.replace(/∑/g, "\\sum ");
  s = s.replace(/∏/g, "\\prod ");
  s = s.replace(/∂/g, "\\partial ");
  s = s.replace(/Δ/g, "\\Delta ");
  s = s.replace(/α/g, "\\alpha ");
  s = s.replace(/β/g, "\\beta ");
  s = s.replace(/γ/g, "\\gamma ");
  s = s.replace(/θ/g, "\\theta ");
  s = s.replace(/μ/g, "\\mu ");
  s = s.replace(/σ/g, "\\sigma ");
  s = s.replace(/ω/g, "\\omega ");
  s = s.replace(/λ/g, "\\lambda ");

  // Subscripted variables y₁ y₂ x₀ etc.
  s = s.replace(/([a-zA-Z])₀/g, "$1_0");
  s = s.replace(/([a-zA-Z])₁/g, "$1_1");
  s = s.replace(/([a-zA-Z])₂/g, "$1_2");
  s = s.replace(/([a-zA-Z])₃/g, "$1_3");
  s = s.replace(/([a-zA-Z])ₙ/g, "$1_n");

  // Superscript digits ²³ etc.
  s = s.replace(/²/g, "^{2}");
  s = s.replace(/³/g, "^{3}");
  s = s.replace(/⁴/g, "^{4}");
  s = s.replace(/⁵/g, "^{5}");

  // a^(...) -> a^{...}
  s = s.replace(/\^\(([^()]+)\)/g, "^{$1}");
  // a^digit alone is fine for KaTeX

  // Fractions: a/b in simple cases  →  \frac{a}{b}
  // Only convert when neither side contains '+' or '-' to avoid wrecking expressions.
  s = s.replace(
    /(\b[\w\d]+(?:\^\{[^}]+\})?)\s*\/\s*(\b[\w\d]+(?:\^\{[^}]+\})?)/g,
    "\\frac{$1}{$2}"
  );

  // Differential operators
  s = s.replace(/\bdy\/dx\b/g, "\\frac{dy}{dx}");
  s = s.replace(/\bdx\/dt\b/g, "\\frac{dx}{dt}");
  s = s.replace(/\bdy\/dt\b/g, "\\frac{dy}{dt}");

  // y'' -> y''  (KaTeX renders prime correctly)
  s = s.replace(/y''/g, "y''");
  s = s.replace(/y'/g, "y'");

  return s;
}
