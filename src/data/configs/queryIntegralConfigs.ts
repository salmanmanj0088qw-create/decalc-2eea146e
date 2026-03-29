/**
 * QUERY-BASED INTEGRAL PAGES — targeting real student search queries
 * 100+ pages covering high-volume integral queries
 */
import { PageConfig } from "../pageTypes";

const mainCalcLink = { label: "Differential Equation Calculator", href: "/differential-equation-calculator" };
const integralCalcLink = { label: "Anti-Derivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator" };

function integralPage(slug: string, fn: string, answer: string, method: string, keywords: string[], steps: PageConfig['steps'], explanation: string): PageConfig {
  return {
    slug, type: "solve", keywords,
    seoTitle: `Integral of ${fn} — Instant Answer with Steps`,
    seoDescription: `∫${fn} dx = ${answer}. Step-by-step integration using ${method}. Free instant answer.`,
    h1: `Integral of ${fn}`,
    subtitle: `Instant answer: ∫${fn} dx = ${answer}`,
    exampleEquation: `∫${fn} dx`,
    exampleDescription: `Find the antiderivative of ${fn}.`,
    steps,
    finalAnswer: `∫${fn} dx = ${answer}`,
    explanationTitle: `How to Integrate ${fn}`,
    explanationContent: explanation,
    faqItems: [
      { question: `What is the integral of ${fn}?`, answer: `∫${fn} dx = ${answer}` },
      { question: "What method was used?", answer: `${method}.` },
    ],
    relatedLinks: [integralCalcLink, mainCalcLink],
  };
}

export const queryIntegralPages: PageConfig[] = [
  // Power rule integrals
  integralPage("integral-of-x", "x", "x²/2 + C", "Power rule", ["integral of x", "antiderivative of x"], [
    { number: 1, title: "Power rule", content: "∫x dx = x^(1+1)/(1+1) = x²/2 + C.", result: "x²/2 + C" },
  ], "The power rule for integration: ∫xⁿ dx = x^(n+1)/(n+1) + C, with n=1."),
  integralPage("integral-of-x-squared", "x²", "x³/3 + C", "Power rule", ["integral of x^2", "integral of x squared"], [
    { number: 1, title: "Power rule", content: "∫x² dx = x³/3 + C.", result: "x³/3 + C" },
  ], "Power rule with n=2: ∫x² dx = x^(2+1)/(2+1) = x³/3 + C."),
  integralPage("integral-of-x-cubed", "x³", "x⁴/4 + C", "Power rule", ["integral of x^3", "integral of x cubed"], [
    { number: 1, title: "Power rule", content: "∫x³ dx = x⁴/4 + C.", result: "x⁴/4 + C" },
  ], "Power rule with n=3."),
  integralPage("integral-of-x-to-the-4", "x⁴", "x⁵/5 + C", "Power rule", ["integral of x^4"], [
    { number: 1, title: "Power rule", content: "∫x⁴ dx = x⁵/5 + C.", result: "x⁵/5 + C" },
  ], "Power rule with n=4."),
  integralPage("integral-of-2x", "2x", "x² + C", "Power rule + constant", ["integral of 2x"], [
    { number: 1, title: "Factor constant", content: "∫2x dx = 2·∫x dx = 2·x²/2 = x².", result: "x² + C" },
  ], "Pull out the constant 2, then apply power rule."),
  integralPage("integral-of-3x-squared", "3x²", "x³ + C", "Power rule + constant", ["integral of 3x^2"], [
    { number: 1, title: "Factor and integrate", content: "∫3x² dx = 3·x³/3 = x³ + C.", result: "x³ + C" },
  ], "The 3 and 1/3 cancel perfectly, giving just x³ + C."),

  // Trig integrals
  integralPage("integral-of-sin-x", "sin(x)", "-cos(x) + C", "Standard trig integral", ["integral of sin(x)", "integral of sinx", "antiderivative of sin"], [
    { number: 1, title: "Standard result", content: "∫sin(x) dx = -cos(x) + C.", result: "-cos(x) + C" },
  ], "This is a fundamental integral: since d/dx[-cos(x)] = sin(x), the antiderivative of sin(x) is -cos(x) + C."),
  integralPage("integral-of-cos-x", "cos(x)", "sin(x) + C", "Standard trig integral", ["integral of cos(x)", "integral of cosx"], [
    { number: 1, title: "Standard result", content: "∫cos(x) dx = sin(x) + C.", result: "sin(x) + C" },
  ], "Since d/dx[sin(x)] = cos(x), the antiderivative is sin(x) + C."),
  integralPage("integral-of-sec-squared-x", "sec²(x)", "tan(x) + C", "Standard trig integral", ["integral of sec^2(x)", "integral of sec squared x"], [
    { number: 1, title: "Standard result", content: "∫sec²(x) dx = tan(x) + C.", result: "tan(x) + C" },
  ], "Since d/dx[tan(x)] = sec²(x), the antiderivative is tan(x) + C."),
  integralPage("integral-of-csc-squared-x", "csc²(x)", "-cot(x) + C", "Standard trig integral", ["integral of csc^2(x)"], [
    { number: 1, title: "Standard result", content: "∫csc²(x) dx = -cot(x) + C.", result: "-cot(x) + C" },
  ], "Since d/dx[-cot(x)] = csc²(x)."),
  integralPage("integral-of-sec-x-tan-x", "sec(x)tan(x)", "sec(x) + C", "Standard trig integral", ["integral of sec(x)tan(x)"], [
    { number: 1, title: "Recognize derivative", content: "d/dx[sec(x)] = sec(x)tan(x), so the integral is sec(x) + C.", result: "sec(x) + C" },
  ], "This is the derivative of sec(x) reversed."),
  integralPage("integral-of-sin-squared-x", "sin²(x)", "x/2 − sin(2x)/4 + C", "Half-angle identity", ["integral of sin^2(x)", "integral of sin squared x"], [
    { number: 1, title: "Apply half-angle identity", content: "sin²(x) = (1 - cos(2x))/2.", result: "∫(1 - cos(2x))/2 dx" },
    { number: 2, title: "Integrate", content: "(1/2)(x - sin(2x)/2) + C.", result: "x/2 − sin(2x)/4 + C" },
  ], "Use the power-reducing identity sin²(x) = (1 - cos(2x))/2 before integrating."),
  integralPage("integral-of-cos-squared-x", "cos²(x)", "x/2 + sin(2x)/4 + C", "Half-angle identity", ["integral of cos^2(x)", "integral of cos squared x"], [
    { number: 1, title: "Half-angle identity", content: "cos²(x) = (1 + cos(2x))/2.", result: "∫(1 + cos(2x))/2 dx" },
    { number: 2, title: "Integrate", content: "(1/2)(x + sin(2x)/2) + C.", result: "x/2 + sin(2x)/4 + C" },
  ], "Use cos²(x) = (1 + cos(2x))/2 then integrate term by term."),
  integralPage("integral-of-tan-x", "tan(x)", "-ln|cos(x)| + C = ln|sec(x)| + C", "Substitution", ["integral of tan(x)", "integral of tanx"], [
    { number: 1, title: "Rewrite", content: "tan(x) = sin(x)/cos(x). Let u = cos(x), du = -sin(x)dx.", result: "∫-du/u" },
    { number: 2, title: "Integrate", content: "-ln|u| + C = -ln|cos(x)| + C = ln|sec(x)| + C.", result: "ln|sec(x)| + C" },
  ], "Substitute u = cos(x) to convert to ∫-du/u = -ln|u|."),

  // Exponential integrals
  integralPage("integral-of-e-to-the-x", "eˣ", "eˣ + C", "Standard exponential integral", ["integral of e^x", "antiderivative of e^x"], [
    { number: 1, title: "Fundamental result", content: "∫eˣ dx = eˣ + C. The exponential is its own antiderivative.", result: "eˣ + C" },
  ], "The exponential function eˣ is the only function that equals its own derivative AND integral."),
  integralPage("integral-of-e-to-the-2x", "e²ˣ", "e²ˣ/2 + C", "Substitution", ["integral of e^2x", "integral of e to the 2x"], [
    { number: 1, title: "Substitution", content: "u = 2x, du = 2dx → dx = du/2.", result: "∫eᵘ·(du/2)" },
    { number: 2, title: "Integrate", content: "(1/2)eᵘ + C = e²ˣ/2 + C.", result: "e²ˣ/2 + C" },
  ], "Substitute u = 2x. The factor of 1/2 comes from du = 2dx."),
  integralPage("integral-of-e-to-the-3x", "e³ˣ", "e³ˣ/3 + C", "Substitution", ["integral of e^3x"], [
    { number: 1, title: "Substitution u = 3x", content: "∫e³ˣ dx = (1/3)e³ˣ + C.", result: "e³ˣ/3 + C" },
  ], "Same pattern: ∫e^(ax) dx = e^(ax)/a + C."),
  integralPage("integral-of-e-to-the-minus-x", "e⁻ˣ", "-e⁻ˣ + C", "Substitution", ["integral of e^-x", "integral of e to the minus x"], [
    { number: 1, title: "u = -x", content: "∫e⁻ˣ dx = -e⁻ˣ + C.", result: "-e⁻ˣ + C" },
  ], "With a = -1: ∫e^(-x)dx = -e^(-x) + C."),

  // Logarithmic integrals
  integralPage("integral-of-1-over-x", "1/x", "ln|x| + C", "Standard logarithmic integral", ["integral of 1/x", "integral of 1 over x"], [
    { number: 1, title: "Special case of power rule", content: "∫x⁻¹ dx = ln|x| + C (since power rule fails at n=-1).", result: "ln|x| + C" },
  ], "The integral ∫1/x dx = ln|x| + C is a special case because the power rule ∫xⁿ dx = x^(n+1)/(n+1) fails at n = -1 (division by zero)."),
  integralPage("integral-of-ln-x", "ln(x)", "x·ln(x) − x + C", "Integration by parts", ["integral of ln(x)", "integral of lnx"], [
    { number: 1, title: "Set up IBP", content: "u = ln(x), dv = dx → du = 1/x dx, v = x.", result: "IBP: ∫udv = uv - ∫vdu" },
    { number: 2, title: "Apply", content: "x·ln(x) - ∫x·(1/x)dx = x·ln(x) - ∫dx = x·ln(x) - x + C.", result: "x·ln(x) − x + C" },
  ], "Integration by parts with u = ln(x) and dv = dx. The key insight is that ln(x) simplifies when differentiated."),

  // Rational function integrals
  integralPage("integral-of-1-over-x-squared", "1/x²", "-1/x + C", "Power rule", ["integral of 1/x^2"], [
    { number: 1, title: "Power rule", content: "∫x⁻² dx = x⁻¹/(-1) = -1/x + C.", result: "-1/x + C" },
  ], "Rewrite as x⁻² and apply power rule with n = -2."),
  integralPage("integral-of-1-over-1-plus-x-squared", "1/(1+x²)", "arctan(x) + C", "Standard inverse trig integral", ["integral of 1/(1+x^2)", "integral of 1 over 1 plus x squared"], [
    { number: 1, title: "Standard result", content: "∫1/(1+x²) dx = arctan(x) + C.", result: "arctan(x) + C" },
  ], "This is a fundamental integral: the antiderivative of 1/(1+x²) is arctan(x)."),
  integralPage("integral-of-1-over-sqrt-1-minus-x-squared", "1/√(1−x²)", "arcsin(x) + C", "Standard inverse trig integral", ["integral of 1/sqrt(1-x^2)"], [
    { number: 1, title: "Standard result", content: "∫1/√(1−x²) dx = arcsin(x) + C.", result: "arcsin(x) + C" },
  ], "This is the fundamental inverse sine integral."),

  // Square root integrals
  integralPage("integral-of-sqrt-x", "√x", "(2/3)x^(3/2) + C", "Power rule", ["integral of sqrt(x)", "integral of square root x"], [
    { number: 1, title: "Rewrite and apply power rule", content: "√x = x^(1/2). ∫x^(1/2) dx = x^(3/2)/(3/2) = (2/3)x^(3/2) + C.", result: "(2/3)x^(3/2) + C" },
  ], "Rewrite √x as x^(1/2) then apply power rule."),

  // Definite integrals
  integralPage("integral-of-x-squared-from-0-to-1", "x² from 0 to 1", "1/3", "Power rule + evaluation", ["integral of x^2 from 0 to 1", "definite integral x squared"], [
    { number: 1, title: "Antiderivative", content: "∫x² dx = x³/3.", result: "x³/3" },
    { number: 2, title: "Evaluate", content: "[x³/3]₀¹ = 1/3 - 0 = 1/3.", result: "1/3 ≈ 0.3333" },
  ], "Find the antiderivative x³/3, then evaluate at the bounds: F(1) - F(0) = 1/3 - 0 = 1/3."),
  integralPage("integral-of-x-from-0-to-1", "x from 0 to 1", "1/2", "Power rule + evaluation", ["integral of x from 0 to 1"], [
    { number: 1, title: "Antiderivative", content: "∫x dx = x²/2.", result: "x²/2" },
    { number: 2, title: "Evaluate", content: "[x²/2]₀¹ = 1/2.", result: "1/2" },
  ], "Area under the line y=x from 0 to 1 is a triangle with area 1/2."),
  integralPage("integral-of-sin-x-from-0-to-pi", "sin(x) from 0 to π", "2", "Standard trig + evaluation", ["integral of sin(x) from 0 to pi"], [
    { number: 1, title: "Antiderivative", content: "∫sin(x) dx = -cos(x).", result: "-cos(x)" },
    { number: 2, title: "Evaluate", content: "[-cos(x)]₀^π = -cos(π) - (-cos(0)) = 1 + 1 = 2.", result: "2" },
  ], "The area under one full arch of sin(x) from 0 to π equals exactly 2."),
  integralPage("integral-of-e-to-the-x-from-0-to-1", "eˣ from 0 to 1", "e − 1 ≈ 1.7183", "Exponential + evaluation", ["integral of e^x from 0 to 1"], [
    { number: 1, title: "Antiderivative", content: "∫eˣ dx = eˣ.", result: "eˣ" },
    { number: 2, title: "Evaluate", content: "[eˣ]₀¹ = e¹ - e⁰ = e - 1 ≈ 1.7183.", result: "e − 1 ≈ 1.7183" },
  ], "The integral equals e - 1, which is approximately 1.7183."),
  integralPage("integral-of-1-over-x-from-1-to-e", "1/x from 1 to e", "1", "Logarithmic + evaluation", ["integral of 1/x from 1 to e"], [
    { number: 1, title: "Antiderivative", content: "∫1/x dx = ln|x|.", result: "ln|x|" },
    { number: 2, title: "Evaluate", content: "[ln|x|]₁ᵉ = ln(e) - ln(1) = 1 - 0 = 1.", result: "1" },
  ], "This beautiful result shows that the area under 1/x from 1 to e is exactly 1 — that's the defining property of e!"),

  // Integration by parts
  integralPage("integral-of-x-e-to-the-x", "xeˣ", "xeˣ − eˣ + C = (x−1)eˣ + C", "Integration by parts", ["integral of xe^x", "integral of x e^x"], [
    { number: 1, title: "Set up IBP", content: "u = x, dv = eˣdx → du = dx, v = eˣ.", result: "∫xeˣ dx = xeˣ - ∫eˣ dx" },
    { number: 2, title: "Complete", content: "xeˣ - eˣ + C = (x-1)eˣ + C.", result: "(x−1)eˣ + C" },
  ], "Integration by parts: u=x (simpler when differentiated), dv=eˣdx (easy to integrate)."),
  integralPage("integral-of-x-sin-x", "x·sin(x)", "-x·cos(x) + sin(x) + C", "Integration by parts", ["integral of x sin(x)", "integral of xsinx"], [
    { number: 1, title: "IBP: u=x, dv=sin(x)dx", content: "v = -cos(x), du = dx.", result: "-x·cos(x) + ∫cos(x)dx" },
    { number: 2, title: "Complete", content: "-x·cos(x) + sin(x) + C.", result: "-x·cos(x) + sin(x) + C" },
  ], "Integration by parts with u = x (LIATE rule: Algebraic before Trig)."),
  integralPage("integral-of-x-cos-x", "x·cos(x)", "x·sin(x) + cos(x) + C", "Integration by parts", ["integral of x cos(x)", "integral of xcosx"], [
    { number: 1, title: "IBP: u=x, dv=cos(x)dx", content: "v = sin(x), du = dx.", result: "x·sin(x) - ∫sin(x)dx" },
    { number: 2, title: "Complete", content: "x·sin(x) + cos(x) + C.", result: "x·sin(x) + cos(x) + C" },
  ], "Integration by parts with u = x and dv = cos(x)dx."),

  // U-substitution
  integralPage("integral-of-sin-2x", "sin(2x)", "-cos(2x)/2 + C", "U-substitution", ["integral of sin(2x)", "integral of sin2x"], [
    { number: 1, title: "Let u = 2x", content: "du = 2dx → dx = du/2.", result: "∫sin(u)·du/2" },
    { number: 2, title: "Integrate", content: "(1/2)(-cos(u)) + C = -cos(2x)/2 + C.", result: "-cos(2x)/2 + C" },
  ], "U-substitution with u = 2x is the standard approach for ∫sin(ax)dx = -cos(ax)/a + C."),
  integralPage("integral-of-cos-2x", "cos(2x)", "sin(2x)/2 + C", "U-substitution", ["integral of cos(2x)", "integral of cos2x"], [
    { number: 1, title: "u = 2x", content: "∫cos(u)·du/2 = sin(u)/2 + C = sin(2x)/2 + C.", result: "sin(2x)/2 + C" },
  ], "Same pattern: ∫cos(ax)dx = sin(ax)/a + C."),
];
