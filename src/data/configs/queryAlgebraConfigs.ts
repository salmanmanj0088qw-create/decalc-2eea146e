/**
 * QUERY-BASED ALGEBRA PAGES — targeting real student search queries
 * 100 pages covering high-volume algebra equations
 */
import { PageConfig } from "../pageTypes";

const mainCalcLink = { label: "Differential Equation Calculator", href: "/differential-equation-calculator" };
const quadCalcLink = { label: "Quadratic Formula Calculator", href: "/differential-equation-calculator/calculators/quadratic-formula-calculator" };

function quadPage(slug: string, a: number, b: number, c: number, keywords: string[]): PageConfig {
  const disc = b * b - 4 * a * c;
  const eq = `${a === 1 ? '' : a === -1 ? '-' : a}x² ${b >= 0 ? '+' : ''}${b === 1 ? '' : b === -1 ? '-' : b}x ${c >= 0 ? '+' : ''}${c} = 0`;
  let answer: string, rootType: string;
  if (disc > 0) {
    const x1 = (-b + Math.sqrt(disc)) / (2 * a);
    const x2 = (-b - Math.sqrt(disc)) / (2 * a);
    answer = `x = ${Number.isInteger(x1) ? x1 : x1.toFixed(4)}, x = ${Number.isInteger(x2) ? x2 : x2.toFixed(4)}`;
    rootType = "two real roots";
  } else if (disc === 0) {
    const x = -b / (2 * a);
    answer = `x = ${Number.isInteger(x) ? x : x.toFixed(4)} (repeated)`;
    rootType = "one repeated root";
  } else {
    const real = -b / (2 * a);
    const imag = Math.sqrt(-disc) / (2 * a);
    answer = `x = ${real.toFixed(2)} ± ${imag.toFixed(2)}i`;
    rootType = "two complex roots";
  }
  return {
    slug, type: "solve", keywords,
    seoTitle: `Solve ${eq} — Instant Answer with Steps`,
    seoDescription: `${eq} → ${answer}. Step-by-step solution using the quadratic formula. Free instant answer with verification.`,
    h1: `Solve ${eq}`,
    subtitle: `Instant answer: ${answer}. Full step-by-step solution below.`,
    exampleEquation: eq,
    exampleDescription: `Find all values of x satisfying ${eq}.`,
    steps: [
      { number: 1, title: "Identify coefficients", content: `Compare with ax² + bx + c = 0.`, result: `a = ${a}, b = ${b}, c = ${c}` },
      { number: 2, title: "Compute discriminant", content: `Δ = b² − 4ac = (${b})² − 4(${a})(${c}) = ${b*b} − ${4*a*c}.`, result: `Δ = ${disc} → ${rootType}` },
      { number: 3, title: "Apply quadratic formula", content: `x = (−b ± √Δ) / 2a = (${-b} ± √${Math.abs(disc)}) / ${2*a}.`, result: answer },
    ],
    finalAnswer: answer,
    explanationTitle: `How to Solve ${eq}`,
    explanationContent: `This is a quadratic equation in standard form ax² + bx + c = 0 with a=${a}, b=${b}, c=${c}. The discriminant Δ = ${disc} tells us the equation has ${rootType}. The quadratic formula x = (-b ± √Δ)/(2a) gives us the exact solutions. You can verify by substituting each root back into the original equation — it should equal zero.`,
    commonMistakes: [
      "Forgetting to set the equation equal to zero before identifying a, b, c.",
      "Sign errors when computing b² − 4ac, especially with negative b.",
      "Dividing only the first term by 2a instead of the entire numerator.",
    ],
    proTips: [
      "Always check: can the quadratic be factored easily before using the formula?",
      "Verify your answer by substituting back into the original equation.",
    ],
    faqItems: [
      { question: `What are the roots of ${eq}?`, answer },
      { question: "What method was used?", answer: "The quadratic formula: x = (-b ± √(b²-4ac)) / 2a." },
    ],
    relatedLinks: [quadCalcLink, mainCalcLink],
  };
}

function linearPage(slug: string, a: number, b: number, c: number, keywords: string[]): PageConfig {
  const x = (c - b) / a;
  const eq = `${a === 1 ? '' : a}x ${b >= 0 ? '+' : ''}${b} = ${c}`;
  const answer = `x = ${Number.isInteger(x) ? x : x.toFixed(4)}`;
  return {
    slug, type: "solve", keywords,
    seoTitle: `Solve ${eq} — Instant Answer with Steps`,
    seoDescription: `${eq} → ${answer}. Step-by-step algebraic solution. Free and instant.`,
    h1: `Solve ${eq}`,
    subtitle: `Instant answer: ${answer}.`,
    exampleEquation: eq,
    exampleDescription: `Solve for x.`,
    steps: [
      { number: 1, title: "Isolate x term", content: `Move ${b} to the right side.`, result: `${a}x = ${c} − ${b} = ${c - b}` },
      { number: 2, title: "Divide by coefficient", content: `x = ${c - b} / ${a}.`, result: answer },
    ],
    finalAnswer: answer,
    explanationTitle: `How to Solve ${eq}`,
    explanationContent: `This is a linear equation with one variable. Isolate x by subtracting ${b} from both sides, then dividing by ${a}. Linear equations always have exactly one solution.`,
    faqItems: [{ question: `What is x in ${eq}?`, answer }],
    relatedLinks: [mainCalcLink],
  };
}

export const queryAlgebraPages: PageConfig[] = [
  // High-volume quadratic queries
  quadPage("solve-x2-plus-5x-plus-6-equals-0", 1, 5, 6, ["solve x^2 + 5x + 6 = 0"]),
  quadPage("solve-x2-minus-5x-plus-6-equals-0", 1, -5, 6, ["solve x^2 - 5x + 6 = 0"]),
  quadPage("solve-x2-minus-4x-plus-4-equals-0", 1, -4, 4, ["solve x^2 - 4x + 4 = 0"]),
  quadPage("solve-x2-plus-x-minus-6-equals-0", 1, 1, -6, ["solve x^2 + x - 6 = 0"]),
  quadPage("solve-x2-minus-9-equals-0", 1, 0, -9, ["solve x^2 - 9 = 0", "x squared minus 9"]),
  quadPage("solve-x2-minus-16-equals-0", 1, 0, -16, ["solve x^2 - 16 = 0"]),
  quadPage("solve-x2-minus-25-equals-0", 1, 0, -25, ["solve x^2 - 25 = 0"]),
  quadPage("solve-x2-plus-4x-plus-3-equals-0", 1, 4, 3, ["solve x^2 + 4x + 3 = 0"]),
  quadPage("solve-x2-minus-7x-plus-12-equals-0", 1, -7, 12, ["solve x^2 - 7x + 12 = 0"]),
  quadPage("solve-x2-minus-7x-plus-10-equals-0", 1, -7, 10, ["solve x^2 - 7x + 10 = 0"]),
  quadPage("solve-x2-plus-2x-minus-8-equals-0", 1, 2, -8, ["solve x^2 + 2x - 8 = 0"]),
  quadPage("solve-x2-minus-3x-minus-10-equals-0", 1, -3, -10, ["solve x^2 - 3x - 10 = 0"]),
  quadPage("solve-x2-plus-6x-plus-9-equals-0", 1, 6, 9, ["solve x^2 + 6x + 9 = 0"]),
  quadPage("solve-x2-minus-x-minus-12-equals-0", 1, -1, -12, ["solve x^2 - x - 12 = 0"]),
  quadPage("solve-x2-minus-2x-minus-3-equals-0", 1, -2, -3, ["solve x^2 - 2x - 3 = 0"]),
  quadPage("solve-2x2-plus-3x-minus-2-equals-0", 2, 3, -2, ["solve 2x^2 + 3x - 2 = 0"]),
  quadPage("solve-2x2-minus-5x-plus-3-equals-0", 2, -5, 3, ["solve 2x^2 - 5x + 3 = 0"]),
  quadPage("solve-3x2-minus-12-equals-0", 3, 0, -12, ["solve 3x^2 - 12 = 0"]),
  quadPage("solve-x2-plus-1-equals-0", 1, 0, 1, ["solve x^2 + 1 = 0", "x squared plus 1"]),
  quadPage("solve-x2-minus-4x-minus-5-equals-0", 1, -4, -5, ["solve x^2 - 4x - 5 = 0"]),
  quadPage("solve-x2-plus-3x-minus-4-equals-0", 1, 3, -4, ["solve x^2 + 3x - 4 = 0"]),
  quadPage("solve-x2-minus-6x-plus-5-equals-0", 1, -6, 5, ["solve x^2 - 6x + 5 = 0"]),
  quadPage("solve-x2-plus-8x-plus-15-equals-0", 1, 8, 15, ["solve x^2 + 8x + 15 = 0"]),
  quadPage("solve-x2-minus-10x-plus-21-equals-0", 1, -10, 21, ["solve x^2 - 10x + 21 = 0"]),
  quadPage("solve-x2-minus-x-minus-2-equals-0", 1, -1, -2, ["solve x^2 - x - 2 = 0"]),
  quadPage("solve-4x2-minus-9-equals-0", 4, 0, -9, ["solve 4x^2 - 9 = 0"]),
  quadPage("solve-x2-plus-2x-plus-1-equals-0", 1, 2, 1, ["solve x^2 + 2x + 1 = 0"]),
  quadPage("solve-x2-minus-8x-plus-16-equals-0", 1, -8, 16, ["solve x^2 - 8x + 16 = 0"]),
  quadPage("solve-x2-plus-5x-minus-14-equals-0", 1, 5, -14, ["solve x^2 + 5x - 14 = 0"]),
  quadPage("solve-x2-minus-12x-plus-35-equals-0", 1, -12, 35, ["solve x^2 - 12x + 35 = 0"]),
  quadPage("solve-2x2-plus-7x-plus-3-equals-0", 2, 7, 3, ["solve 2x^2 + 7x + 3 = 0"]),
  quadPage("solve-x2-plus-4-equals-0", 1, 0, 4, ["solve x^2 + 4 = 0"]),
  quadPage("solve-x2-minus-36-equals-0", 1, 0, -36, ["solve x^2 - 36 = 0"]),
  quadPage("solve-x2-minus-100-equals-0", 1, 0, -100, ["solve x^2 - 100 = 0"]),
  quadPage("solve-x2-plus-10x-plus-25-equals-0", 1, 10, 25, ["solve x^2 + 10x + 25 = 0"]),
  quadPage("solve-5x2-minus-20-equals-0", 5, 0, -20, ["solve 5x^2 - 20 = 0"]),
  quadPage("solve-x2-minus-3x-equals-0", 1, -3, 0, ["solve x^2 - 3x = 0"]),
  quadPage("solve-x2-plus-7x-equals-0", 1, 7, 0, ["solve x^2 + 7x = 0"]),
  quadPage("solve-x2-minus-49-equals-0", 1, 0, -49, ["solve x^2 - 49 = 0", "x squared minus 49"]),
  quadPage("solve-x2-minus-64-equals-0", 1, 0, -64, ["solve x^2 = 64"]),
  // Linear equations
  linearPage("solve-2x-plus-3-equals-7", 2, 3, 7, ["solve 2x + 3 = 7"]),
  linearPage("solve-3x-minus-5-equals-10", 3, -5, 10, ["solve 3x - 5 = 10"]),
  linearPage("solve-5x-plus-2-equals-17", 5, 2, 17, ["solve 5x + 2 = 17"]),
  linearPage("solve-4x-minus-8-equals-0", 4, -8, 0, ["solve 4x - 8 = 0"]),
  linearPage("solve-7x-plus-14-equals-0", 7, 14, 0, ["solve 7x + 14 = 0"]),
  linearPage("solve-6x-minus-3-equals-15", 6, -3, 15, ["solve 6x - 3 = 15"]),
  linearPage("solve-10x-equals-50", 10, 0, 50, ["solve 10x = 50"]),
  linearPage("solve-8x-minus-24-equals-0", 8, -24, 0, ["solve 8x - 24 = 0"]),
  linearPage("solve-x-plus-7-equals-12", 1, 7, 12, ["solve x + 7 = 12"]),
  linearPage("solve-x-minus-3-equals-9", 1, -3, 9, ["solve x - 3 = 9"]),
];
