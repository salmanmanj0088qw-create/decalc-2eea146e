// Phase 3: ELO-tuned adaptive practice.
// Each problem has a rating; user has a rating; expected score = 1/(1 + 10^((R_p - R_u)/400)).
// On correct/skip, both ratings update. Persists in localStorage.

export interface PracticeProblem {
  id: string;
  equation: string;
  topic: string;
  expected: string;
  rating: number;
  hint?: string;
}

export const PROBLEM_BANK: PracticeProblem[] = [
  // Easy (~1000)
  { id: "p001", equation: "dy/dx = 3x^2", topic: "Antiderivative", expected: "y = x^3 + C", rating: 950, hint: "Integrate 3x²." },
  { id: "p002", equation: "d/dx(x^4)", topic: "Power rule", expected: "4x^3", rating: 900, hint: "Bring exponent down." },
  { id: "p003", equation: "d/dx(sin(x))", topic: "Standard derivative", expected: "cos(x)", rating: 900 },
  { id: "p004", equation: "integral of x dx", topic: "Antiderivative", expected: "x^2/2 + C", rating: 950 },
  { id: "p005", equation: "y'' = 0", topic: "Trivial 2nd-order", expected: "y = C1*x + C2", rating: 1000 },
  { id: "p006", equation: "dy/dx = y", topic: "Exponential growth", expected: "y = C*e^x", rating: 1050 },
  // Medium (~1300)
  { id: "p101", equation: "y' + y = 0", topic: "Linear homog.", expected: "y = C*e^(-x)", rating: 1250 },
  { id: "p102", equation: "y'' + y = 0", topic: "Oscillator", expected: "y = C1 cos x + C2 sin x", rating: 1300 },
  { id: "p103", equation: "y' = x*y", topic: "Separable", expected: "y = C*e^(x^2/2)", rating: 1350 },
  { id: "p104", equation: "y' + 2y = e^x", topic: "Linear forced", expected: "y = e^x/3 + C*e^(-2x)", rating: 1400 },
  { id: "p105", equation: "d/dx(x^2 * e^x)", topic: "Product rule", expected: "e^x*(x^2 + 2x)", rating: 1300 },
  { id: "p106", equation: "integral of x*cos(x) dx", topic: "By parts", expected: "x*sin(x) + cos(x) + C", rating: 1450 },
  // Hard (~1600)
  { id: "p201", equation: "y'' - 4y' + 4y = 0", topic: "Repeated roots", expected: "y = (C1 + C2*x)*e^(2x)", rating: 1550 },
  { id: "p202", equation: "y'' + y = sec(x)", topic: "Variation of parameters", expected: "y = C1 cos x + C2 sin x + cos x ln|cos x| + x sin x", rating: 1750 },
  { id: "p203", equation: "x^2*y'' + x*y' - y = 0", topic: "Cauchy-Euler", expected: "y = C1*x + C2/x", rating: 1650 },
  { id: "p204", equation: "y' = (y^2 - 1)/x", topic: "Separable", expected: "y = (1 + C*x^2)/(1 - C*x^2)", rating: 1700 },
  { id: "p205", equation: "integral of 1/(x^2 - 1) dx", topic: "Partial fractions", expected: "(1/2) ln|(x-1)/(x+1)| + C", rating: 1600 },
  { id: "p206", equation: "y' = y^2 - x", topic: "Riccati (numerical)", expected: "No elementary closed form", rating: 1900, hint: "Riccati without obvious particular solution." },
];

const STATE_KEY = "diffcalc_practice_elo";
export interface PracticeState {
  rating: number;
  solved: string[];
  attempts: number;
  correct: number;
  xp: number;
}

const DEFAULT: PracticeState = { rating: 1200, solved: [], attempts: 0, correct: 0, xp: 0 };

export function loadState(): PracticeState {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    return raw ? { ...DEFAULT, ...JSON.parse(raw) } : { ...DEFAULT };
  } catch { return { ...DEFAULT }; }
}

export function saveState(s: PracticeState) {
  try { localStorage.setItem(STATE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
}

export function resetState() {
  try { localStorage.removeItem(STATE_KEY); } catch { /* ignore */ }
}

// ELO update with K=32. score: 1 = correct, 0 = wrong/skip.
export function applyResult(state: PracticeState, problem: PracticeProblem, score: 0 | 1): PracticeState {
  const expected = 1 / (1 + Math.pow(10, (problem.rating - state.rating) / 400));
  const K = 32;
  const newUserRating = state.rating + K * (score - expected);
  const xpGain = score === 1 ? Math.max(5, Math.round(problem.rating / 50)) : 0;
  const next: PracticeState = {
    rating: Math.round(newUserRating),
    solved: score === 1 && !state.solved.includes(problem.id) ? [...state.solved, problem.id] : state.solved,
    attempts: state.attempts + 1,
    correct: state.correct + (score === 1 ? 1 : 0),
    xp: state.xp + xpGain,
  };
  saveState(next);
  return next;
}

// Pick a problem within ±150 ELO points of user; prefer unseen.
export function pickNextProblem(state: PracticeState): PracticeProblem {
  const target = state.rating;
  const window = 200;
  const eligible = PROBLEM_BANK.filter(p => Math.abs(p.rating - target) <= window);
  const pool = eligible.length ? eligible : PROBLEM_BANK;
  const unseen = pool.filter(p => !state.solved.includes(p.id));
  const finalPool = unseen.length ? unseen : pool;
  // Closest-rating-first with mild randomness.
  const sorted = [...finalPool].sort((a, b) => Math.abs(a.rating - target) - Math.abs(b.rating - target));
  const top = sorted.slice(0, Math.min(4, sorted.length));
  return top[Math.floor(Math.random() * top.length)];
}

export function rankLabel(rating: number): { label: string; color: string } {
  if (rating < 1000) return { label: "Novice", color: "text-muted-foreground" };
  if (rating < 1300) return { label: "Apprentice", color: "text-blue-500" };
  if (rating < 1600) return { label: "Practitioner", color: "text-emerald-500" };
  if (rating < 1900) return { label: "Expert", color: "text-amber-500" };
  return { label: "Master", color: "text-primary" };
}
