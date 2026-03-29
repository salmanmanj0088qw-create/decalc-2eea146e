/**
 * EXPANDED ALGEBRA QUERY PAGES — 60 more quadratic + linear + special form equations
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
    seoDescription: `${eq} → ${answer}. Step-by-step solution using the quadratic formula.`,
    h1: `Solve ${eq}`,
    subtitle: `Instant answer: ${answer}. Full step-by-step solution below.`,
    exampleEquation: eq,
    exampleDescription: `Find all values of x satisfying ${eq}.`,
    steps: [
      { number: 1, title: "Identify coefficients", content: `a = ${a}, b = ${b}, c = ${c}.`, result: `a = ${a}, b = ${b}, c = ${c}` },
      { number: 2, title: "Compute discriminant", content: `Δ = b² − 4ac = ${disc}.`, result: `Δ = ${disc} → ${rootType}` },
      { number: 3, title: "Apply quadratic formula", content: `x = (−b ± √Δ) / 2a.`, result: answer },
    ],
    finalAnswer: answer,
    explanationTitle: `How to Solve ${eq}`,
    explanationContent: `This quadratic has a=${a}, b=${b}, c=${c} and discriminant Δ = ${disc}, giving ${rootType}.`,
    commonMistakes: [
      "Sign errors when computing b² − 4ac.",
      "Dividing only the first term by 2a instead of the entire numerator.",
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
    seoDescription: `${eq} → ${answer}. Step-by-step algebraic solution.`,
    h1: `Solve ${eq}`,
    subtitle: `Instant answer: ${answer}.`,
    exampleEquation: eq,
    exampleDescription: `Solve for x.`,
    steps: [
      { number: 1, title: "Isolate x term", content: `Move ${b} to the right side.`, result: `${a}x = ${c - b}` },
      { number: 2, title: "Divide by coefficient", content: `x = ${c - b} / ${a}.`, result: answer },
    ],
    finalAnswer: answer,
    explanationTitle: `How to Solve ${eq}`,
    explanationContent: `Linear equation: isolate x by subtracting ${b} from both sides, then dividing by ${a}.`,
    faqItems: [{ question: `What is x in ${eq}?`, answer }],
    relatedLinks: [mainCalcLink],
  };
}

export const queryAlgebraExpansionPages: PageConfig[] = [
  // More quadratics
  quadPage("solve-x2-minus-2x-plus-1-equals-0", 1, -2, 1, ["solve x^2 - 2x + 1 = 0"]),
  quadPage("solve-x2-plus-3x-plus-2-equals-0", 1, 3, 2, ["solve x^2 + 3x + 2 = 0"]),
  quadPage("solve-x2-minus-6x-plus-8-equals-0", 1, -6, 8, ["solve x^2 - 6x + 8 = 0"]),
  quadPage("solve-x2-plus-4x-minus-5-equals-0", 1, 4, -5, ["solve x^2 + 4x - 5 = 0"]),
  quadPage("solve-x2-minus-8x-plus-15-equals-0", 1, -8, 15, ["solve x^2 - 8x + 15 = 0"]),
  quadPage("solve-x2-plus-6x-minus-7-equals-0", 1, 6, -7, ["solve x^2 + 6x - 7 = 0"]),
  quadPage("solve-x2-minus-10x-plus-24-equals-0", 1, -10, 24, ["solve x^2 - 10x + 24 = 0"]),
  quadPage("solve-x2-minus-11x-plus-30-equals-0", 1, -11, 30, ["solve x^2 - 11x + 30 = 0"]),
  quadPage("solve-x2-plus-9x-plus-20-equals-0", 1, 9, 20, ["solve x^2 + 9x + 20 = 0"]),
  quadPage("solve-x2-minus-5x-minus-6-equals-0", 1, -5, -6, ["solve x^2 - 5x - 6 = 0"]),
  quadPage("solve-x2-plus-7x-plus-12-equals-0", 1, 7, 12, ["solve x^2 + 7x + 12 = 0"]),
  quadPage("solve-x2-minus-9x-plus-20-equals-0", 1, -9, 20, ["solve x^2 - 9x + 20 = 0"]),
  quadPage("solve-x2-plus-x-minus-12-equals-0", 1, 1, -12, ["solve x^2 + x - 12 = 0"]),
  quadPage("solve-x2-minus-4x-minus-12-equals-0", 1, -4, -12, ["solve x^2 - 4x - 12 = 0"]),
  quadPage("solve-x2-plus-2x-minus-15-equals-0", 1, 2, -15, ["solve x^2 + 2x - 15 = 0"]),
  quadPage("solve-x2-minus-6x-minus-7-equals-0", 1, -6, -7, ["solve x^2 - 6x - 7 = 0"]),
  quadPage("solve-x2-plus-5x-plus-4-equals-0", 1, 5, 4, ["solve x^2 + 5x + 4 = 0"]),
  quadPage("solve-x2-minus-8x-plus-12-equals-0", 1, -8, 12, ["solve x^2 - 8x + 12 = 0"]),
  quadPage("solve-x2-plus-3x-minus-10-equals-0", 1, 3, -10, ["solve x^2 + 3x - 10 = 0"]),
  quadPage("solve-x2-minus-x-minus-20-equals-0", 1, -1, -20, ["solve x^2 - x - 20 = 0"]),
  quadPage("solve-2x2-plus-x-minus-6-equals-0", 2, 1, -6, ["solve 2x^2 + x - 6 = 0"]),
  quadPage("solve-2x2-minus-7x-plus-5-equals-0", 2, -7, 5, ["solve 2x^2 - 7x + 5 = 0"]),
  quadPage("solve-3x2-plus-5x-minus-2-equals-0", 3, 5, -2, ["solve 3x^2 + 5x - 2 = 0"]),
  quadPage("solve-3x2-minus-10x-plus-3-equals-0", 3, -10, 3, ["solve 3x^2 - 10x + 3 = 0"]),
  quadPage("solve-4x2-plus-4x-plus-1-equals-0", 4, 4, 1, ["solve 4x^2 + 4x + 1 = 0"]),
  quadPage("solve-x2-minus-1-equals-0", 1, 0, -1, ["solve x^2 - 1 = 0", "x squared minus 1"]),
  quadPage("solve-x2-minus-4-equals-0", 1, 0, -4, ["solve x^2 - 4 = 0", "x squared minus 4"]),
  quadPage("solve-x2-minus-121-equals-0", 1, 0, -121, ["solve x^2 - 121 = 0"]),
  quadPage("solve-x2-minus-144-equals-0", 1, 0, -144, ["solve x^2 - 144 = 0"]),
  quadPage("solve-x2-minus-169-equals-0", 1, 0, -169, ["solve x^2 - 169 = 0"]),
  quadPage("solve-x2-plus-x-plus-1-equals-0", 1, 1, 1, ["solve x^2 + x + 1 = 0"]),
  quadPage("solve-x2-plus-2x-plus-5-equals-0", 1, 2, 5, ["solve x^2 + 2x + 5 = 0"]),
  quadPage("solve-x2-minus-2x-plus-5-equals-0", 1, -2, 5, ["solve x^2 - 2x + 5 = 0"]),
  quadPage("solve-x2-plus-4x-plus-8-equals-0", 1, 4, 8, ["solve x^2 + 4x + 8 = 0"]),
  quadPage("solve-x2-minus-6x-plus-10-equals-0", 1, -6, 10, ["solve x^2 - 6x + 10 = 0"]),
  // More linear
  linearPage("solve-2x-equals-10", 2, 0, 10, ["solve 2x = 10"]),
  linearPage("solve-3x-equals-21", 3, 0, 21, ["solve 3x = 21"]),
  linearPage("solve-5x-minus-10-equals-0", 5, -10, 0, ["solve 5x - 10 = 0"]),
  linearPage("solve-4x-plus-3-equals-19", 4, 3, 19, ["solve 4x + 3 = 19"]),
  linearPage("solve-7x-minus-7-equals-42", 7, -7, 42, ["solve 7x - 7 = 42"]),
  linearPage("solve-9x-plus-1-equals-28", 9, 1, 28, ["solve 9x + 1 = 28"]),
  linearPage("solve-6x-equals-42", 6, 0, 42, ["solve 6x = 42"]),
  linearPage("solve-x-plus-15-equals-20", 1, 15, 20, ["solve x + 15 = 20"]),
  linearPage("solve-x-minus-8-equals-4", 1, -8, 4, ["solve x - 8 = 4"]),
  linearPage("solve-2x-plus-7-equals-15", 2, 7, 15, ["solve 2x + 7 = 15"]),
  linearPage("solve-3x-minus-9-equals-0", 3, -9, 0, ["solve 3x - 9 = 0"]),
  linearPage("solve-12x-equals-60", 12, 0, 60, ["solve 12x = 60"]),
  linearPage("solve-x-plus-1-equals-10", 1, 1, 10, ["solve x + 1 = 10"]),
  linearPage("solve-x-minus-5-equals-0", 1, -5, 0, ["solve x - 5 = 0"]),
  linearPage("solve-4x-equals-100", 4, 0, 100, ["solve 4x = 100"]),
];
