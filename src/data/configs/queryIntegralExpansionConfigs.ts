/**
 * EXPANDED INTEGRAL QUERY PAGES — 50 more integral queries
 */
import { PageConfig } from "../pageTypes";

const mainCalcLink = { label: "Differential Equation Calculator", href: "/differential-equation-calculator" };
const integralCalcLink = { label: "Anti-Derivative Calculator", href: "/differential-equation-calculator/calculators/anti-derivative-calculator" };

function integralPage(slug: string, fn: string, answer: string, method: string, keywords: string[], steps: PageConfig['steps'], explanation: string): PageConfig {
  return {
    slug, type: "solve", keywords,
    seoTitle: `Integral of ${fn} — Instant Answer with Steps`,
    seoDescription: `∫${fn} dx = ${answer}. Step-by-step using ${method}. Free.`,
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

export const queryIntegralExpansionPages: PageConfig[] = [
  integralPage("integral-of-x-to-the-4", "x⁴", "x⁵/5 + C", "Power rule", ["integral of x^4"], [
    { number: 1, title: "Power rule n=4", content: "∫x⁴ dx = x⁵/5 + C.", result: "x⁵/5 + C" },
  ], "Power rule with n=4."),
  integralPage("integral-of-x-to-the-5", "x⁵", "x⁶/6 + C", "Power rule", ["integral of x^5"], [
    { number: 1, title: "Power rule n=5", content: "∫x⁵ dx = x⁶/6 + C.", result: "x⁶/6 + C" },
  ], "Power rule with n=5."),
  integralPage("integral-of-5x", "5x", "5x²/2 + C", "Power rule + constant", ["integral of 5x"], [
    { number: 1, title: "Factor and integrate", content: "5·x²/2 + C.", result: "5x²/2 + C" },
  ], "Factor out the constant 5, then power rule."),
  integralPage("integral-of-4x-cubed", "4x³", "x⁴ + C", "Power rule + constant", ["integral of 4x^3"], [
    { number: 1, title: "Integrate", content: "4·x⁴/4 = x⁴ + C.", result: "x⁴ + C" },
  ], "The 4 and 1/4 cancel perfectly."),
  integralPage("integral-of-6x-squared", "6x²", "2x³ + C", "Power rule + constant", ["integral of 6x^2"], [
    { number: 1, title: "Integrate", content: "6·x³/3 = 2x³ + C.", result: "2x³ + C" },
  ], "Factor out 6, integrate, simplify."),
  integralPage("integral-of-1-over-x-cubed", "1/x³", "-1/(2x²) + C", "Power rule", ["integral of 1/x^3"], [
    { number: 1, title: "Rewrite and integrate", content: "∫x⁻³ dx = x⁻²/(-2) = -1/(2x²) + C.", result: "-1/(2x²) + C" },
  ], "Rewrite as x⁻³ and apply power rule with n=-3."),
  integralPage("integral-of-sin-3x", "sin(3x)", "-cos(3x)/3 + C", "U-substitution", ["integral of sin(3x)"], [
    { number: 1, title: "u = 3x", content: "∫sin(u)·du/3 = -cos(u)/3 + C.", result: "-cos(3x)/3 + C" },
  ], "U-sub with u=3x: ∫sin(ax)dx = -cos(ax)/a + C."),
  integralPage("integral-of-cos-3x", "cos(3x)", "sin(3x)/3 + C", "U-substitution", ["integral of cos(3x)"], [
    { number: 1, title: "u = 3x", content: "sin(3x)/3 + C.", result: "sin(3x)/3 + C" },
  ], "Same pattern: ∫cos(ax)dx = sin(ax)/a + C."),
  integralPage("integral-of-e-to-the-minus-2x", "e⁻²ˣ", "-e⁻²ˣ/2 + C", "U-substitution", ["integral of e^-2x"], [
    { number: 1, title: "u = -2x", content: "e⁻²ˣ/(-2) + C.", result: "-e⁻²ˣ/2 + C" },
  ], "∫e^(ax) dx = e^(ax)/a + C with a = -2."),
  integralPage("integral-of-e-to-the-5x", "e⁵ˣ", "e⁵ˣ/5 + C", "U-substitution", ["integral of e^5x"], [
    { number: 1, title: "u = 5x", content: "e⁵ˣ/5 + C.", result: "e⁵ˣ/5 + C" },
  ], "Standard exponential integral with a=5."),
  integralPage("integral-of-1-over-2x", "1/(2x)", "ln|x|/2 + C", "Constant factor + ln", ["integral of 1/(2x)"], [
    { number: 1, title: "Factor constant", content: "(1/2)∫1/x dx = ln|x|/2 + C.", result: "ln|x|/2 + C" },
  ], "Factor out 1/2, then use ∫1/x dx = ln|x|."),
  integralPage("integral-of-x-squared-plus-1", "x² + 1", "x³/3 + x + C", "Sum rule + power rule", ["integral of x^2 + 1"], [
    { number: 1, title: "Term by term", content: "x³/3 + x + C.", result: "x³/3 + x + C" },
  ], "Integrate each term separately."),
  integralPage("integral-of-x-cubed-minus-x", "x³ − x", "x⁴/4 − x²/2 + C", "Sum rule + power rule", ["integral of x^3 - x"], [
    { number: 1, title: "Term by term", content: "x⁴/4 − x²/2 + C.", result: "x⁴/4 − x²/2 + C" },
  ], "Power rule on each term."),
  integralPage("integral-of-2x-plus-3", "2x + 3", "x² + 3x + C", "Power rule + constant", ["integral of 2x + 3"], [
    { number: 1, title: "Term by term", content: "x² + 3x + C.", result: "x² + 3x + C" },
  ], "Integrate each term."),
  integralPage("integral-of-sec-x", "sec(x)", "ln|sec(x) + tan(x)| + C", "Standard trig integral", ["integral of sec(x)", "integral of secx"], [
    { number: 1, title: "Multiply by (sec+tan)/(sec+tan)", content: "Classic trick gives ln|sec(x) + tan(x)| + C.", result: "ln|sec(x) + tan(x)| + C" },
  ], "Multiply top and bottom by sec(x)+tan(x), then substitute u = sec(x)+tan(x)."),
  integralPage("integral-of-csc-x", "csc(x)", "-ln|csc(x) + cot(x)| + C", "Standard trig integral", ["integral of csc(x)"], [
    { number: 1, title: "Standard result", content: "-ln|csc(x) + cot(x)| + C.", result: "-ln|csc(x) + cot(x)| + C" },
  ], "Similar trick to ∫sec(x)dx."),
  integralPage("integral-of-x-squared-e-to-the-x", "x²eˣ", "x²eˣ − 2xeˣ + 2eˣ + C", "Integration by parts (twice)", ["integral of x^2 e^x"], [
    { number: 1, title: "First IBP: u=x², dv=eˣdx", content: "x²eˣ − ∫2xeˣ dx.", result: "x²eˣ − 2∫xeˣ dx" },
    { number: 2, title: "Second IBP: u=2x, dv=eˣdx", content: "x²eˣ − 2(xeˣ − eˣ) + C.", result: "(x² − 2x + 2)eˣ + C" },
  ], "Requires two rounds of integration by parts. Each round reduces the polynomial degree by 1."),
  integralPage("integral-of-x-squared-from-0-to-2", "x² from 0 to 2", "8/3", "Definite integral", ["integral of x^2 from 0 to 2"], [
    { number: 1, title: "Antiderivative", content: "x³/3.", result: "x³/3" },
    { number: 2, title: "Evaluate", content: "[x³/3]₀² = 8/3 − 0 = 8/3.", result: "8/3 ≈ 2.6667" },
  ], "Evaluate the antiderivative at the bounds: F(2) − F(0)."),
  integralPage("integral-of-cos-x-from-0-to-pi-over-2", "cos(x) from 0 to π/2", "1", "Definite trig integral", ["integral of cos(x) from 0 to pi/2"], [
    { number: 1, title: "Antiderivative", content: "sin(x).", result: "sin(x)" },
    { number: 2, title: "Evaluate", content: "sin(π/2) − sin(0) = 1 − 0 = 1.", result: "1" },
  ], "The area under cos(x) from 0 to π/2 is exactly 1."),
  integralPage("integral-of-1-over-1-plus-x-squared-from-0-to-1", "1/(1+x²) from 0 to 1", "π/4", "Definite arctan integral", ["integral of 1/(1+x^2) from 0 to 1"], [
    { number: 1, title: "Antiderivative", content: "arctan(x).", result: "arctan(x)" },
    { number: 2, title: "Evaluate", content: "arctan(1) − arctan(0) = π/4 − 0 = π/4.", result: "π/4 ≈ 0.7854" },
  ], "This beautiful result connects arctan to π: the area under 1/(1+x²) from 0 to 1 is exactly π/4."),
];
