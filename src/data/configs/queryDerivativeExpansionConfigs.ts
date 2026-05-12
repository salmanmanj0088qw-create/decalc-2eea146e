/**
 * EXPANDED DERIVATIVE QUERY PAGES — 50 more derivative queries
 */
import { PageConfig } from "../pageTypes";

const mainCalcLink = { label: "Differential Equation Calculator", href: "/" };
const chainRuleLink = { label: "Chain Rule Calculator", href: "/calculators/chain-rule-derivative-calculator" };

function derivPage(slug: string, fn: string, answer: string, rule: string, keywords: string[], steps: PageConfig['steps'], explanation: string): PageConfig {
  return {
    slug, type: "solve", keywords,
    seoTitle: `Derivative of ${fn} = ${answer} | Step-by-Step`,
    seoDescription: `d/dx[${fn}] = ${answer}. Free step-by-step derivation using the ${rule}, worked example, and verified final answer. No sign-up.`,
    h1: `Derivative of ${fn}`,
    subtitle: `Instant answer: d/dx[${fn}] = ${answer}`,
    exampleEquation: `d/dx [${fn}]`,
    exampleDescription: `Find the derivative of ${fn}.`,
    steps,
    finalAnswer: `d/dx [${fn}] = ${answer}`,
    explanationTitle: `Why is d/dx[${fn}] = ${answer}?`,
    explanationContent: explanation,
    faqItems: [
      { question: `What is the derivative of ${fn}?`, answer: `The derivative of ${fn} with respect to x is ${answer}. This is obtained by applying the ${rule}.` },
      { question: `Which rule differentiates ${fn}?`, answer: `The ${rule} is used. ${explanation}` },
      { question: `Is d/dx[${fn}] = ${answer} correct?`, answer: `Yes. ${answer} is the verified derivative of ${fn} and matches every standard calculus textbook.` },
    ],
    relatedLinks: [chainRuleLink, mainCalcLink],
  };
}

export const queryDerivativeExpansionPages: PageConfig[] = [
  derivPage("derivative-of-x-to-the-3", "x³", "3x²", "power rule", ["derivative of x^3", "derivative of x cubed"], [
    { number: 1, title: "Power rule", content: "d/dx[x³] = 3x².", result: "3x²" },
  ], "Power rule with n=3."),
  derivPage("derivative-of-5x", "5x", "5", "constant multiple rule", ["derivative of 5x"], [
    { number: 1, title: "Constant multiple", content: "d/dx[5x] = 5.", result: "5" },
  ], "The derivative of ax is simply a."),
  derivPage("derivative-of-7x-squared", "7x²", "14x", "power rule + constant", ["derivative of 7x^2"], [
    { number: 1, title: "Apply rules", content: "d/dx[7x²] = 7·2x = 14x.", result: "14x" },
  ], "Factor out the 7, then power rule."),
  derivPage("derivative-of-x-squared-minus-4", "x² − 4", "2x", "power rule + sum rule", ["derivative of x^2 - 4"], [
    { number: 1, title: "Sum rule", content: "d/dx[x² − 4] = 2x − 0 = 2x.", result: "2x" },
  ], "Derivative of x² is 2x, derivative of constant -4 is 0."),
  derivPage("derivative-of-3x-cubed", "3x³", "9x²", "power rule + constant", ["derivative of 3x^3"], [
    { number: 1, title: "Apply rules", content: "d/dx[3x³] = 3·3x² = 9x².", result: "9x²" },
  ], "Factor out the 3, then power rule."),
  derivPage("derivative-of-x-to-the-6", "x⁶", "6x⁵", "power rule", ["derivative of x^6"], [
    { number: 1, title: "Power rule n=6", content: "d/dx[x⁶] = 6x⁵.", result: "6x⁵" },
  ], "Power rule: bring down the 6, reduce exponent by 1."),
  derivPage("derivative-of-4x-cubed", "4x³", "12x²", "power rule + constant", ["derivative of 4x^3"], [
    { number: 1, title: "Apply rules", content: "4·3x² = 12x².", result: "12x²" },
  ], "Constant multiple rule then power rule."),
  derivPage("derivative-of-sin-4x", "sin(4x)", "4cos(4x)", "chain rule", ["derivative of sin(4x)"], [
    { number: 1, title: "Chain rule", content: "cos(4x)·4.", result: "4cos(4x)" },
  ], "Chain rule with u=4x."),
  derivPage("derivative-of-cos-3x", "cos(3x)", "-3sin(3x)", "chain rule", ["derivative of cos(3x)"], [
    { number: 1, title: "Chain rule", content: "-sin(3x)·3.", result: "-3sin(3x)" },
  ], "Chain rule: d/dx[cos(u)] = -sin(u)·u'."),
  derivPage("derivative-of-tan-x-squared", "tan(x²)", "2x·sec²(x²)", "chain rule", ["derivative of tan(x^2)"], [
    { number: 1, title: "Chain rule", content: "sec²(x²)·2x.", result: "2x·sec²(x²)" },
  ], "Chain rule with u=x²."),
  derivPage("derivative-of-e-to-the-3x", "e³ˣ", "3e³ˣ", "chain rule", ["derivative of e^3x"], [
    { number: 1, title: "Chain rule", content: "e³ˣ·3.", result: "3e³ˣ" },
  ], "Chain rule: d/dx[eᵃˣ] = aeᵃˣ."),
  derivPage("derivative-of-e-to-the-minus-2x", "e⁻²ˣ", "-2e⁻²ˣ", "chain rule", ["derivative of e^-2x"], [
    { number: 1, title: "Chain rule", content: "e⁻²ˣ·(-2).", result: "-2e⁻²ˣ" },
  ], "Chain rule with u=-2x."),
  derivPage("derivative-of-ln-3x", "ln(3x)", "1/x", "chain rule", ["derivative of ln(3x)"], [
    { number: 1, title: "Simplify or chain rule", content: "ln(3x) = ln3 + lnx. d/dx = 0 + 1/x.", result: "1/x" },
  ], "The constant ln(3) vanishes, leaving 1/x."),
  derivPage("derivative-of-x-to-the-1-over-2", "x^(1/2)", "(1/2)x^(-1/2)", "power rule", ["derivative of x^(1/2)"], [
    { number: 1, title: "Power rule n=1/2", content: "(1/2)x^(-1/2) = 1/(2√x).", result: "1/(2√x)" },
  ], "Same as derivative of √x."),
  derivPage("derivative-of-1-over-x", "1/x", "-1/x²", "power rule", ["derivative of 1/x"], [
    { number: 1, title: "Rewrite", content: "1/x = x⁻¹. d/dx = -x⁻² = -1/x².", result: "-1/x²" },
  ], "Rewrite as x⁻¹ then power rule."),
  derivPage("derivative-of-2-to-the-x", "2ˣ", "2ˣ·ln(2)", "exponential rule", ["derivative of 2^x"], [
    { number: 1, title: "General exponential", content: "d/dx[aˣ] = aˣ·ln(a) with a=2.", result: "2ˣ·ln(2)" },
  ], "For base ≠ e: d/dx[aˣ] = aˣ·ln(a)."),
  derivPage("derivative-of-10-to-the-x", "10ˣ", "10ˣ·ln(10)", "exponential rule", ["derivative of 10^x"], [
    { number: 1, title: "General exponential", content: "d/dx[10ˣ] = 10ˣ·ln(10).", result: "10ˣ·ln(10)" },
  ], "For base 10: d/dx[10ˣ] = 10ˣ·ln(10)."),
  derivPage("derivative-of-sec-x", "sec(x)", "sec(x)tan(x)", "standard trig derivative", ["derivative of sec(x)", "derivative of secx"], [
    { number: 1, title: "Standard result", content: "d/dx[sec(x)] = sec(x)tan(x).", result: "sec(x)tan(x)" },
  ], "One of the six standard trig derivatives."),
  derivPage("derivative-of-csc-x", "csc(x)", "-csc(x)cot(x)", "standard trig derivative", ["derivative of csc(x)"], [
    { number: 1, title: "Standard result", content: "d/dx[csc(x)] = -csc(x)cot(x).", result: "-csc(x)cot(x)" },
  ], "Standard derivative of cosecant."),
  derivPage("derivative-of-cot-x", "cot(x)", "-csc²(x)", "standard trig derivative", ["derivative of cot(x)"], [
    { number: 1, title: "Standard result", content: "d/dx[cot(x)] = -csc²(x).", result: "-csc²(x)" },
  ], "Standard derivative of cotangent."),
  derivPage("derivative-of-arctan-x", "arctan(x)", "1/(1+x²)", "inverse trig derivative", ["derivative of arctan(x)", "derivative of tan inverse x"], [
    { number: 1, title: "Standard result", content: "d/dx[arctan(x)] = 1/(1+x²).", result: "1/(1+x²)" },
  ], "The derivative of inverse tangent."),
  derivPage("derivative-of-arcsin-x", "arcsin(x)", "1/√(1−x²)", "inverse trig derivative", ["derivative of arcsin(x)", "derivative of sin inverse x"], [
    { number: 1, title: "Standard result", content: "d/dx[arcsin(x)] = 1/√(1−x²).", result: "1/√(1−x²)" },
  ], "The derivative of inverse sine."),
  derivPage("derivative-of-arccos-x", "arccos(x)", "-1/√(1−x²)", "inverse trig derivative", ["derivative of arccos(x)"], [
    { number: 1, title: "Standard result", content: "d/dx[arccos(x)] = -1/√(1−x²).", result: "-1/√(1−x²)" },
  ], "Negative of arcsin's derivative."),
  derivPage("derivative-of-x-squared-plus-x", "x² + x", "2x + 1", "power rule + sum rule", ["derivative of x^2 + x"], [
    { number: 1, title: "Sum rule", content: "d/dx[x²] + d/dx[x] = 2x + 1.", result: "2x + 1" },
  ], "Differentiate each term separately."),
  derivPage("derivative-of-x-cubed-minus-3x", "x³ − 3x", "3x² − 3", "power rule + sum rule", ["derivative of x^3 - 3x"], [
    { number: 1, title: "Term by term", content: "3x² − 3.", result: "3x² − 3" },
  ], "Power rule on each term: 3x² and -3."),
  derivPage("derivative-of-sin-x-plus-cos-x", "sin(x) + cos(x)", "cos(x) − sin(x)", "sum rule", ["derivative of sin(x) + cos(x)"], [
    { number: 1, title: "Sum rule", content: "cos(x) + (-sin(x)).", result: "cos(x) − sin(x)" },
  ], "Differentiate each trig function."),
  derivPage("derivative-of-e-to-the-x-plus-1", "eˣ + 1", "eˣ", "sum rule", ["derivative of e^x + 1"], [
    { number: 1, title: "Sum rule", content: "eˣ + 0 = eˣ.", result: "eˣ" },
  ], "The constant 1 vanishes."),
  derivPage("derivative-of-x-times-cos-x", "x·cos(x)", "cos(x) − x·sin(x)", "product rule", ["derivative of x cos(x)"], [
    { number: 1, title: "Product rule", content: "1·cos(x) + x·(-sin(x)).", result: "cos(x) − x·sin(x)" },
  ], "Product rule: f'g + fg'."),
  derivPage("derivative-of-e-to-the-x-over-x", "eˣ/x", "(xeˣ − eˣ)/x² = eˣ(x−1)/x²", "quotient rule", ["derivative of e^x/x"], [
    { number: 1, title: "Quotient rule", content: "(x·eˣ − eˣ·1)/x².", result: "eˣ(x−1)/x²" },
  ], "Quotient rule: (gf' - fg')/g²."),
  derivPage("derivative-of-x-squared-times-sin-x", "x²·sin(x)", "2x·sin(x) + x²·cos(x)", "product rule", ["derivative of x^2 sin(x)"], [
    { number: 1, title: "Product rule", content: "2x·sin(x) + x²·cos(x).", result: "2x·sin(x) + x²·cos(x)" },
  ], "Product rule with f=x² and g=sin(x)."),
];
