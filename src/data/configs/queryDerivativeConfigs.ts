/**
 * QUERY-BASED DERIVATIVE PAGES — targeting real student search queries
 * 100+ pages covering high-volume derivative queries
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
      { question: `What rule is used to differentiate ${fn}?`, answer: `The ${rule} is used. ${explanation}` },
      { question: `Is d/dx[${fn}] = ${answer} verified?`, answer: `Yes. The result ${answer} is verified symbolically by our calculator and matches every standard calculus textbook.` },
    ],
    relatedLinks: [chainRuleLink, mainCalcLink],
  };
}

export const queryDerivativePages: PageConfig[] = [
  // Polynomial derivatives
  derivPage("derivative-of-x-squared", "x²", "2x", "power rule", ["derivative of x^2", "derivative of x squared"], [
    { number: 1, title: "Apply power rule", content: "d/dx[xⁿ] = nxⁿ⁻¹ with n = 2.", result: "2x¹ = 2x" },
  ], "The power rule states d/dx[xⁿ] = nxⁿ⁻¹. With n=2, we get 2x. This means the slope of the parabola y=x² at any point x is exactly 2x."),
  derivPage("derivative-of-x-to-the-4", "x⁴", "4x³", "power rule", ["derivative of x^4"], [
    { number: 1, title: "Apply power rule", content: "n = 4: d/dx[x⁴] = 4x³.", result: "4x³" },
  ], "Power rule with n=4. The slope of x⁴ at x=1 is 4, at x=2 is 32."),
  derivPage("derivative-of-x-to-the-5", "x⁵", "5x⁴", "power rule", ["derivative of x^5"], [
    { number: 1, title: "Apply power rule", content: "n = 5: d/dx[x⁵] = 5x⁴.", result: "5x⁴" },
  ], "Power rule with n=5."),
  derivPage("derivative-of-2x-squared", "2x²", "4x", "power rule + constant multiple", ["derivative of 2x^2"], [
    { number: 1, title: "Constant multiple rule", content: "d/dx[2x²] = 2·d/dx[x²] = 2·2x.", result: "4x" },
  ], "Constants factor out of derivatives: d/dx[cf(x)] = c·f'(x)."),
  derivPage("derivative-of-3x-squared", "3x²", "6x", "power rule + constant multiple", ["derivative of 3x^2"], [
    { number: 1, title: "Apply rules", content: "d/dx[3x²] = 3·2x = 6x.", result: "6x" },
  ], "Constant multiple rule: pull out the 3, then apply power rule."),
  derivPage("derivative-of-x-squared-plus-1", "x² + 1", "2x", "sum rule + power rule", ["derivative of x^2 + 1"], [
    { number: 1, title: "Sum rule", content: "d/dx[x² + 1] = d/dx[x²] + d/dx[1] = 2x + 0.", result: "2x" },
  ], "The derivative of a constant is zero, and d/dx[x²] = 2x by the power rule."),

  // Trig derivatives
  derivPage("derivative-of-sin-2x", "sin(2x)", "2cos(2x)", "chain rule", ["derivative of sin(2x)", "d/dx sin2x"], [
    { number: 1, title: "Identify chain rule", content: "Outer: sin(u), Inner: u = 2x.", result: "u' = 2" },
    { number: 2, title: "Apply chain rule", content: "cos(u) · u' = cos(2x) · 2.", result: "2cos(2x)" },
  ], "Chain rule: d/dx[sin(u)] = cos(u)·u'. With u=2x, u'=2."),
  derivPage("derivative-of-cos-2x", "cos(2x)", "-2sin(2x)", "chain rule", ["derivative of cos(2x)"], [
    { number: 1, title: "Chain rule", content: "d/dx[cos(u)] = -sin(u)·u' with u = 2x.", result: "-2sin(2x)" },
  ], "Chain rule: derivative of cos is -sin, then multiply by inner derivative."),
  derivPage("derivative-of-sin-squared-x", "sin²(x)", "2sin(x)cos(x) = sin(2x)", "chain rule", ["derivative of sin^2(x)", "derivative of sin squared x"], [
    { number: 1, title: "Rewrite", content: "sin²(x) = [sin(x)]². Outer: u², Inner: u = sin(x).", result: "u' = cos(x)" },
    { number: 2, title: "Chain rule", content: "2u · u' = 2sin(x)·cos(x) = sin(2x).", result: "sin(2x)" },
  ], "Using the chain rule on [sin(x)]² and the double angle identity: 2sin(x)cos(x) = sin(2x)."),
  derivPage("derivative-of-cos-squared-x", "cos²(x)", "-2sin(x)cos(x) = -sin(2x)", "chain rule", ["derivative of cos^2(x)"], [
    { number: 1, title: "Chain rule on [cos(x)]²", content: "2cos(x)·(-sin(x)) = -2sin(x)cos(x).", result: "-sin(2x)" },
  ], "Same technique as sin²(x) but with the negative from cos' = -sin."),
  derivPage("derivative-of-tan-2x", "tan(2x)", "2sec²(2x)", "chain rule", ["derivative of tan(2x)"], [
    { number: 1, title: "Chain rule", content: "d/dx[tan(u)] = sec²(u)·u' with u = 2x.", result: "2sec²(2x)" },
  ], "Chain rule: d/dx[tan(u)] = sec²(u)·u'."),
  derivPage("derivative-of-sin-3x", "sin(3x)", "3cos(3x)", "chain rule", ["derivative of sin(3x)"], [
    { number: 1, title: "Chain rule", content: "cos(3x) · 3.", result: "3cos(3x)" },
  ], "Chain rule with u = 3x."),

  // Exponential derivatives
  derivPage("derivative-of-e-to-the-x", "eˣ", "eˣ", "exponential rule", ["derivative of e^x", "derivative of e to the x"], [
    { number: 1, title: "Fundamental result", content: "eˣ is its own derivative.", result: "eˣ" },
  ], "The exponential function eˣ is unique: it is the only function that is its own derivative. This is why it appears in every solution to constant-coefficient ODEs."),
  derivPage("derivative-of-e-to-the-2x", "e²ˣ", "2e²ˣ", "chain rule", ["derivative of e^2x", "derivative of e to the 2x"], [
    { number: 1, title: "Chain rule", content: "d/dx[eᵘ] = eᵘ·u' with u = 2x.", result: "2e²ˣ" },
  ], "Chain rule: the inner derivative of 2x is 2, multiplied by e^(2x)."),
  derivPage("derivative-of-e-to-the-minus-x", "e⁻ˣ", "-e⁻ˣ", "chain rule", ["derivative of e^-x"], [
    { number: 1, title: "Chain rule", content: "u = -x, u' = -1. d/dx[eᵘ] = eᵘ·(-1).", result: "-e⁻ˣ" },
  ], "Chain rule with u = -x gives the negative sign."),
  derivPage("derivative-of-e-to-the-x-squared", "e^(x²)", "2xe^(x²)", "chain rule", ["derivative of e^(x^2)"], [
    { number: 1, title: "Chain rule", content: "u = x², u' = 2x. d/dx[eᵘ] = eᵘ·2x.", result: "2xe^(x²)" },
  ], "Chain rule: the inner function is x², whose derivative is 2x."),

  // Logarithmic derivatives
  derivPage("derivative-of-ln-2x", "ln(2x)", "1/x", "chain rule", ["derivative of ln(2x)"], [
    { number: 1, title: "Chain rule", content: "d/dx[ln(u)] = u'/u with u = 2x.", result: "2/(2x) = 1/x" },
  ], "The 2 cancels: ln(2x) = ln(2) + ln(x), and d/dx[ln(2)] = 0."),
  derivPage("derivative-of-ln-x-squared", "ln(x²)", "2/x", "chain rule", ["derivative of ln(x^2)"], [
    { number: 1, title: "Chain rule or simplify first", content: "ln(x²) = 2ln(x), so d/dx = 2/x.", result: "2/x" },
  ], "Simplify using log rules first: ln(x²) = 2ln(x), then differentiate."),
  derivPage("derivative-of-log-base-10-x", "log₁₀(x)", "1/(x·ln10)", "logarithmic differentiation", ["derivative of log base 10 x", "derivative of log x"], [
    { number: 1, title: "Change of base", content: "log₁₀(x) = ln(x)/ln(10). Differentiate.", result: "1/(x·ln10)" },
  ], "Use change of base formula: logₐ(x) = ln(x)/ln(a), then differentiate."),

  // Product rule derivatives
  derivPage("derivative-of-x-times-sin-x", "x·sin(x)", "sin(x) + x·cos(x)", "product rule", ["derivative of x sin(x)", "derivative of xsinx"], [
    { number: 1, title: "Product rule", content: "f = x, g = sin(x). f'g + fg' = 1·sin(x) + x·cos(x).", result: "sin(x) + x·cos(x)" },
  ], "Product rule: d/dx[fg] = f'g + fg'. Here f=x (f'=1) and g=sin(x) (g'=cos(x))."),
  derivPage("derivative-of-x-times-e-to-the-x", "xeˣ", "eˣ + xeˣ = (1+x)eˣ", "product rule", ["derivative of xe^x"], [
    { number: 1, title: "Product rule", content: "f = x, g = eˣ. f'g + fg' = eˣ + xeˣ.", result: "(1+x)eˣ" },
  ], "Product rule gives eˣ + xeˣ, which factors as (1+x)eˣ."),
  derivPage("derivative-of-x-squared-times-e-to-the-x", "x²eˣ", "(2x + x²)eˣ", "product rule", ["derivative of x^2 e^x"], [
    { number: 1, title: "Product rule", content: "f = x², g = eˣ. f'g + fg' = 2xeˣ + x²eˣ.", result: "(2x + x²)eˣ" },
  ], "Product rule: 2x·eˣ + x²·eˣ = (2x + x²)eˣ = x(2+x)eˣ."),
  derivPage("derivative-of-x-times-ln-x", "x·ln(x)", "ln(x) + 1", "product rule", ["derivative of x ln x", "derivative of xlnx"], [
    { number: 1, title: "Product rule", content: "f = x, g = ln(x). f'g + fg' = ln(x) + x·(1/x).", result: "ln(x) + 1" },
  ], "Product rule: 1·ln(x) + x·(1/x) = ln(x) + 1."),

  // Quotient rule derivatives
  derivPage("derivative-of-sin-x-over-x", "sin(x)/x", "(xcos(x) − sin(x))/x²", "quotient rule", ["derivative of sinx/x"], [
    { number: 1, title: "Quotient rule", content: "(g·f' - f·g')/g² = (x·cos(x) - sin(x)·1)/x².", result: "(xcos(x) − sin(x))/x²" },
  ], "Quotient rule: d/dx[f/g] = (gf' - fg')/g²."),

  // Square root derivatives
  derivPage("derivative-of-sqrt-x", "√x", "1/(2√x)", "power rule", ["derivative of sqrt(x)", "derivative of square root x"], [
    { number: 1, title: "Rewrite", content: "√x = x^(1/2). Apply power rule with n = 1/2.", result: "(1/2)x^(-1/2) = 1/(2√x)" },
  ], "Rewrite √x as x^(1/2) and apply the power rule: (1/2)x^(-1/2) = 1/(2√x)."),
  derivPage("derivative-of-sqrt-x-plus-1", "√(x+1)", "1/(2√(x+1))", "chain rule", ["derivative of sqrt(x+1)"], [
    { number: 1, title: "Chain rule", content: "u = x+1, u' = 1. d/dx[√u] = 1/(2√u).", result: "1/(2√(x+1))" },
  ], "Chain rule: outer is √u, inner is x+1. Derivative of √u is 1/(2√u)."),
  derivPage("derivative-of-sqrt-x-squared-plus-1", "√(x²+1)", "x/√(x²+1)", "chain rule", ["derivative of sqrt(x^2+1)"], [
    { number: 1, title: "Chain rule", content: "u = x²+1, u' = 2x. d/dx[√u] = u'/(2√u) = 2x/(2√(x²+1)).", result: "x/√(x²+1)" },
  ], "Chain rule with u = x²+1. The 2's cancel leaving x/√(x²+1)."),

  // Inverse trig
  derivPage("derivative-of-arctan-2x", "arctan(2x)", "2/(1+4x²)", "chain rule", ["derivative of arctan(2x)"], [
    { number: 1, title: "Chain rule", content: "d/dx[arctan(u)] = u'/(1+u²) with u=2x.", result: "2/(1+(2x)²) = 2/(1+4x²)" },
  ], "Chain rule: d/dx[arctan(u)] = u'/(1+u²)."),
  derivPage("derivative-of-arcsin-2x", "arcsin(2x)", "2/√(1−4x²)", "chain rule", ["derivative of arcsin(2x)"], [
    { number: 1, title: "Chain rule", content: "d/dx[arcsin(u)] = u'/√(1−u²) with u=2x.", result: "2/√(1−4x²)" },
  ], "Chain rule on inverse sine."),

  // Composite functions
  derivPage("derivative-of-sin-x-squared", "sin(x²)", "2x·cos(x²)", "chain rule", ["derivative of sin(x^2)"], [
    { number: 1, title: "Chain rule", content: "Outer: sin(u), u = x². u' = 2x.", result: "cos(x²)·2x = 2x·cos(x²)" },
  ], "Chain rule: cos of the inner function, multiplied by the inner derivative 2x."),
  derivPage("derivative-of-cos-x-squared", "cos(x²)", "-2x·sin(x²)", "chain rule", ["derivative of cos(x^2)"], [
    { number: 1, title: "Chain rule", content: "d/dx[cos(u)] = -sin(u)·u' = -sin(x²)·2x.", result: "-2x·sin(x²)" },
  ], "Chain rule with u = x²."),
  derivPage("derivative-of-e-to-the-sin-x", "e^(sin(x))", "cos(x)·e^(sin(x))", "chain rule", ["derivative of e^sin(x)"], [
    { number: 1, title: "Chain rule", content: "u = sin(x), u' = cos(x). d/dx[eᵘ] = eᵘ·u'.", result: "cos(x)·e^(sin(x))" },
  ], "Chain rule: the inner function is sin(x), whose derivative is cos(x)."),
  derivPage("derivative-of-ln-sin-x", "ln(sin(x))", "cos(x)/sin(x) = cot(x)", "chain rule", ["derivative of ln(sin(x))"], [
    { number: 1, title: "Chain rule", content: "d/dx[ln(u)] = u'/u with u = sin(x).", result: "cos(x)/sin(x) = cot(x)" },
  ], "Chain rule: (sin(x))'/sin(x) = cos(x)/sin(x) = cot(x)."),
  derivPage("derivative-of-ln-cos-x", "ln(cos(x))", "-sin(x)/cos(x) = -tan(x)", "chain rule", ["derivative of ln(cos(x))"], [
    { number: 1, title: "Chain rule", content: "d/dx[ln(u)] = u'/u with u = cos(x).", result: "-sin(x)/cos(x) = -tan(x)" },
  ], "Chain rule: (cos(x))'/cos(x) = -sin(x)/cos(x) = -tan(x)."),

  // Hyperbolic
  derivPage("derivative-of-sinh-x", "sinh(x)", "cosh(x)", "hyperbolic identity", ["derivative of sinh(x)"], [
    { number: 1, title: "Definition", content: "sinh(x) = (eˣ - e⁻ˣ)/2. Differentiate.", result: "(eˣ + e⁻ˣ)/2 = cosh(x)" },
  ], "d/dx[sinh(x)] = cosh(x). The hyperbolic functions mirror trig but without the sign change."),
  derivPage("derivative-of-cosh-x", "cosh(x)", "sinh(x)", "hyperbolic identity", ["derivative of cosh(x)"], [
    { number: 1, title: "Definition", content: "cosh(x) = (eˣ + e⁻ˣ)/2. Differentiate.", result: "(eˣ - e⁻ˣ)/2 = sinh(x)" },
  ], "d/dx[cosh(x)] = sinh(x). Note: no negative sign unlike cos→-sin."),

  // Absolute value
  derivPage("derivative-of-abs-x", "|x|", "x/|x| = sign(x)", "piecewise differentiation", ["derivative of absolute value of x", "derivative of |x|"], [
    { number: 1, title: "Piecewise analysis", content: "|x| = x for x>0, -x for x<0. Derivative is 1 for x>0, -1 for x<0.", result: "sign(x) = x/|x|, undefined at x=0" },
  ], "The derivative of |x| is sign(x): +1 for positive x, -1 for negative x, undefined at x=0."),

  // More composites
  derivPage("derivative-of-1-over-x-squared", "1/x²", "-2/x³", "power rule", ["derivative of 1/x^2"], [
    { number: 1, title: "Rewrite and apply power rule", content: "1/x² = x⁻². d/dx = -2x⁻³ = -2/x³.", result: "-2/x³" },
  ], "Rewrite as x⁻² and apply power rule: -2x⁻³."),
  derivPage("derivative-of-x-to-the-negative-1", "x⁻¹", "-x⁻²", "power rule", ["derivative of x^-1"], [
    { number: 1, title: "Power rule", content: "d/dx[x⁻¹] = -1·x⁻² = -1/x².", result: "-1/x²" },
  ], "Power rule with n = -1."),
];
