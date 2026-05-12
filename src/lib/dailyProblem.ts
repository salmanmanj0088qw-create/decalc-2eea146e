// Phase 3: Daily Problem of the Day. Deterministic, no backend.
// Same problem for every visitor on the same UTC day; rotates daily.

export interface DailyProblem {
  equation: string;
  topic: string;
  difficulty: "easy" | "medium" | "hard";
  hint: string;
}

const POTD_BANK: DailyProblem[] = [
  { equation: "dy/dx = 2x", topic: "Separable ODE", difficulty: "easy", hint: "Integrate both sides directly." },
  { equation: "y' + y = e^x", topic: "Linear 1st-order", difficulty: "medium", hint: "Use integrating factor μ(x) = e^x." },
  { equation: "y'' + 4y = 0", topic: "Constant-coefficient ODE", difficulty: "easy", hint: "Characteristic roots are imaginary." },
  { equation: "y'' - 5y' + 6y = 0", topic: "Constant-coefficient ODE", difficulty: "easy", hint: "Characteristic equation: r² - 5r + 6 = 0." },
  { equation: "dy/dx = y/x", topic: "Separable / Homogeneous", difficulty: "easy", hint: "Separate or substitute y = vx." },
  { equation: "y' + 2xy = x", topic: "Linear 1st-order", difficulty: "medium", hint: "Integrating factor μ = e^(x²)." },
  { equation: "x*y' + y = x^2", topic: "Linear 1st-order", difficulty: "medium", hint: "Divide by x first, then μ = x." },
  { equation: "y' = y - y^2", topic: "Logistic / Bernoulli", difficulty: "medium", hint: "Bernoulli with n=2 — substitute v = 1/y." },
  { equation: "y'' + 2y' + y = 0", topic: "Repeated roots", difficulty: "easy", hint: "Repeated root r = -1." },
  { equation: "y'' - y = e^x", topic: "Undetermined coefficients", difficulty: "hard", hint: "Trial: y_p = A·x·e^x (resonance)." },
  { equation: "y'' + y = sin(x)", topic: "Resonance", difficulty: "hard", hint: "Trial: y_p = x(A·cos x + B·sin x)." },
  { equation: "d/dx(x^2 * sin(x))", topic: "Product rule", difficulty: "easy", hint: "(uv)' = u'v + uv'." },
  { equation: "integral of x*e^x dx", topic: "Integration by parts", difficulty: "medium", hint: "u = x, dv = e^x dx." },
  { equation: "integral of 1/(x^2+1) dx", topic: "Standard integral", difficulty: "easy", hint: "Recognize arctan(x)." },
  { equation: "integral of sin^2(x) dx", topic: "Power-reduction", difficulty: "medium", hint: "Use sin²x = (1 - cos 2x)/2." },
  { equation: "lim x->0 sin(x)/x", topic: "Standard limit", difficulty: "easy", hint: "Equals 1 (foundational)." },
  { equation: "d/dx(ln(sin(x)))", topic: "Chain rule", difficulty: "medium", hint: "= cos(x)/sin(x) = cot(x)." },
  { equation: "y' = x + y", topic: "Linear 1st-order", difficulty: "medium", hint: "μ = e^(-x); answer involves -x - 1." },
  { equation: "y'' + 9y = 0, y(0)=1, y'(0)=0", topic: "IVP", difficulty: "medium", hint: "Pure cosine: y = cos(3x)." },
  { equation: "x^2*y'' - 2*x*y' + 2*y = 0", topic: "Cauchy-Euler", difficulty: "hard", hint: "Trial y = x^r; characteristic in r." },
  { equation: "y' - y = 2*x*e^x", topic: "Linear forced", difficulty: "hard", hint: "μ = e^(-x); resonance gives x²." },
  { equation: "d^2/dx^2(x^4 - 3x^2)", topic: "Higher derivative", difficulty: "easy", hint: "Differentiate twice: 12x² - 6." },
  { equation: "integral of x*sqrt(1+x^2) dx", topic: "u-substitution", difficulty: "medium", hint: "u = 1 + x²." },
  { equation: "y' + y*tan(x) = sin(2x)", topic: "Linear 1st-order", difficulty: "hard", hint: "μ = sec(x); use sin(2x)=2 sin x cos x." },
  { equation: "d/dx(arctan(x^2))", topic: "Chain rule", difficulty: "medium", hint: "= 2x/(1 + x⁴)." },
  { equation: "y' = sqrt(y)", topic: "Separable", difficulty: "medium", hint: "Solution: y = (x/2 + C)²." },
  { equation: "integral of e^(-x^2) dx from 0 to inf", topic: "Improper integral", difficulty: "hard", hint: "Famous Gaussian: √π / 2." },
  { equation: "d/dx(x^x)", topic: "Logarithmic differentiation", difficulty: "hard", hint: "ln y = x ln x; result: x^x (1 + ln x)." },
  { equation: "y'' - 4y' + 4y = e^(2x)", topic: "Resonance double", difficulty: "hard", hint: "Trial: y_p = A·x²·e^(2x)." },
  { equation: "d/dx(sin(x)*cos(x))", topic: "Product rule", difficulty: "easy", hint: "= cos(2x)." },
];

// Days since 2024-01-01 UTC (deterministic across timezones).
function daysSinceEpoch(): number {
  const epoch = Date.UTC(2024, 0, 1);
  return Math.floor((Date.now() - epoch) / 86_400_000);
}

export function getDailyProblem(): DailyProblem {
  const idx = daysSinceEpoch() % POTD_BANK.length;
  return POTD_BANK[idx];
}

const STREAK_KEY = "diffcalc_potd_streak";
interface StreakState { lastSolvedDay: number; streak: number; totalSolved: number; }

export function getStreakState(): StreakState {
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    return raw ? JSON.parse(raw) : { lastSolvedDay: -1, streak: 0, totalSolved: 0 };
  } catch { return { lastSolvedDay: -1, streak: 0, totalSolved: 0 }; }
}

export function markPOTDSolved(): StreakState {
  const today = daysSinceEpoch();
  const cur = getStreakState();
  if (cur.lastSolvedDay === today) return cur;
  const isConsecutive = cur.lastSolvedDay === today - 1;
  const next: StreakState = {
    lastSolvedDay: today,
    streak: isConsecutive ? cur.streak + 1 : 1,
    totalSolved: cur.totalSolved + 1,
  };
  try { localStorage.setItem(STREAK_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  return next;
}

export function isSolvedToday(): boolean {
  return getStreakState().lastSolvedDay === daysSinceEpoch();
}
