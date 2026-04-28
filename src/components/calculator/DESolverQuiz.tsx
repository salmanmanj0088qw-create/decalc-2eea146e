import { useState, useMemo, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ClipboardList, RotateCcw, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { trackQuizEvent } from "@/lib/quizAnalytics";

type AnswerKey =
  | "order_1" | "order_2" | "order_higher" | "order_pde"
  | "linear_yes" | "linear_no" | "linear_unsure"
  | "sep_yes" | "sep_no" | "sep_unsure"
  | "coef_const" | "coef_var" | "coef_na"
  | "rhs_zero" | "rhs_nonzero" | "rhs_na"
  | "ivp_yes" | "ivp_no";

interface QuizQuestion {
  id: string;
  question: string;
  options: { key: AnswerKey; label: string; hint?: string }[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: "order",
    question: "What is the highest derivative that appears in your equation?",
    options: [
      { key: "order_1", label: "First derivative only (y′)", hint: "e.g. dy/dx = f(x,y)" },
      { key: "order_2", label: "Second derivative (y″)", hint: "e.g. y″ + py′ + qy = g(x)" },
      { key: "order_higher", label: "Third or higher", hint: "y‴, y⁽⁴⁾, …" },
      { key: "order_pde", label: "Partial derivatives (∂u/∂x, ∂u/∂t)", hint: "PDE — heat / wave / Laplace" },
    ],
  },
  {
    id: "linear",
    question: "Is the equation linear in y and its derivatives?",
    options: [
      { key: "linear_yes", label: "Yes — no y², sin(y), y·y′ etc." },
      { key: "linear_no", label: "No — contains y² , y·y′, eʸ, …" },
      { key: "linear_unsure", label: "I'm not sure" },
    ],
  },
  {
    id: "separable",
    question: "Can you write it as dy/dx = f(x)·g(y)?",
    options: [
      { key: "sep_yes", label: "Yes — variables separate cleanly" },
      { key: "sep_no", label: "No — x and y are mixed" },
      { key: "sep_unsure", label: "Skip / not applicable" },
    ],
  },
  {
    id: "coefficients",
    question: "If it's 2nd order or higher, are the coefficients constant?",
    options: [
      { key: "coef_const", label: "Constant coefficients (e.g. y″ + 4y′ + 3y = …)" },
      { key: "coef_var", label: "Variable coefficients (e.g. x²y″ + xy′ + y = …)" },
      { key: "coef_na", label: "Not applicable / 1st order" },
    ],
  },
  {
    id: "rhs",
    question: "Is the right-hand side zero (homogeneous) or non-zero (forced)?",
    options: [
      { key: "rhs_zero", label: "Zero — homogeneous" },
      { key: "rhs_nonzero", label: "Non-zero — has a forcing term g(x)" },
      { key: "rhs_na", label: "Not applicable" },
    ],
  },
  {
    id: "ivp",
    question: "Do you have initial conditions like y(0)=…?",
    options: [
      { key: "ivp_yes", label: "Yes — it's an Initial Value Problem" },
      { key: "ivp_no", label: "No — just need the general solution" },
    ],
  },
];

interface Recommendation {
  title: string;
  method: string;
  reason: string;
  toolPath: string;
  toolLabel: string;
  secondary?: { label: string; path: string }[];
}

function recommend(answers: Record<string, AnswerKey>): Recommendation {
  const order = answers.order;
  const linear = answers.linear;
  const sep = answers.separable;
  const coef = answers.coefficients;
  const rhs = answers.rhs;
  const ivp = answers.ivp;

  // PDE branch
  if (order === "order_pde") {
    return {
      title: "Partial Differential Equation",
      method: "Separation of Variables / Fourier Series / Transform Methods",
      reason:
        "Your equation involves partial derivatives, so it's a PDE. Most classic PDEs (heat, wave, Laplace) are solved by separation of variables and Fourier expansions; for unbounded domains, use Fourier or Laplace transforms.",
      toolPath: "/solvers/partial-differential-equation-solver",
      toolLabel: "Open PDE Solver",
      secondary: [
        { label: "Laplace Transform Tutorial", path: "/tutorials/laplace-transform" },
        { label: "Separation of Variables", path: "/tutorials/separation-of-variables" },
      ],
    };
  }

  // First-order branch
  if (order === "order_1") {
    if (sep === "sep_yes") {
      return {
        title: "First-Order Separable ODE",
        method: "Separation of Variables",
        reason: "You can split the equation as dy/g(y) = f(x) dx and integrate both sides directly.",
        toolPath: ivp === "ivp_yes" ? "/solvers/initial-value-problem-solver" : "/solvers/first-order-ode-solver",
        toolLabel: ivp === "ivp_yes" ? "Solve as IVP" : "Solve First-Order ODE",
        secondary: [{ label: "Separation of Variables tutorial", path: "/tutorials/separation-of-variables" }],
      };
    }
    if (linear === "linear_yes") {
      return {
        title: "First-Order Linear ODE",
        method: "Integrating Factor μ(x) = e^∫P(x)dx",
        reason: "The equation has the form y′ + P(x)y = Q(x). Multiply by the integrating factor to make the left side an exact derivative.",
        toolPath: "/calculators/integrating-factor-calculator",
        toolLabel: "Open Integrating Factor Calculator",
        secondary: [
          { label: "First-Order ODE Solver", path: "/solvers/first-order-ode-solver" },
          ivp === "ivp_yes" ? { label: "IVP Solver", path: "/solvers/initial-value-problem-solver" } : { label: "Exact Equation Tutorial", path: "/tutorials/exactness" },
        ],
      };
    }
    if (linear === "linear_no") {
      return {
        title: "First-Order Nonlinear ODE",
        method: "Bernoulli / Exact / Substitution",
        reason: "Nonlinear first-order equations often reduce to a linear form via Bernoulli substitution (y′ + P(x)y = Q(x)yⁿ) or are exact (M dx + N dy = 0 with ∂M/∂y = ∂N/∂x).",
        toolPath: "/calculators/bernoulli-equation-calculator",
        toolLabel: "Try Bernoulli Calculator",
        secondary: [
          { label: "Exact Equation Solver", path: "/solvers/exact-equation-solver" },
          { label: "Exactness tutorial", path: "/tutorials/exactness" },
        ],
      };
    }
    return {
      title: "First-Order ODE",
      method: "Auto-classify with the general solver",
      reason: "Let the solver detect whether your equation is separable, linear, exact, or Bernoulli and apply the right method automatically.",
      toolPath: "/solvers/first-order-ode-solver",
      toolLabel: "Open First-Order ODE Solver",
    };
  }

  // Second-order branch
  if (order === "order_2") {
    if (coef === "coef_const" && rhs === "rhs_zero") {
      return {
        title: "2nd-Order Linear Homogeneous (Constant Coefficients)",
        method: "Characteristic Equation",
        reason: "Solve ar² + br + c = 0. Real distinct roots → C₁eʳ¹ˣ + C₂eʳ²ˣ; repeated root → (C₁ + C₂x)eʳˣ; complex → e^(αx)(C₁cos βx + C₂sin βx).",
        toolPath: "/solvers/second-order-ode-solver",
        toolLabel: "Open 2nd-Order ODE Solver",
        secondary: ivp === "ivp_yes" ? [{ label: "IVP Solver", path: "/solvers/initial-value-problem-solver" }] : undefined,
      };
    }
    if (coef === "coef_const" && rhs === "rhs_nonzero") {
      return {
        title: "2nd-Order Linear Non-homogeneous (Constant Coefficients)",
        method: "Undetermined Coefficients or Variation of Parameters",
        reason: "Find the homogeneous solution from the characteristic equation, then add a particular solution. Use undetermined coefficients for polynomial / exponential / sin / cos forcing; otherwise variation of parameters.",
        toolPath: "/solvers/nonhomogeneous-equation-solver",
        toolLabel: "Open Non-homogeneous Solver",
        secondary: [
          { label: "Undetermined Coefficients tutorial", path: "/tutorials/undetermined-coefficients" },
          { label: "Variation of Parameters", path: "/tutorials/variation-of-parameters" },
        ],
      };
    }
    if (coef === "coef_var") {
      return {
        title: "2nd-Order ODE with Variable Coefficients",
        method: "Cauchy-Euler / Power Series / Reduction of Order",
        reason: "Equations like x²y″ + bxy′ + cy = 0 are Cauchy-Euler — try y = xʳ. For more general variable coefficients, use a power series around an ordinary point or reduce the order if one solution is known.",
        toolPath: "/solvers/reduction-of-order-solver",
        toolLabel: "Try Reduction of Order",
        secondary: [
          { label: "Power Series Calculator", path: "/calculators/power-series-calculator" },
          { label: "Power Series Method", path: "/tutorials/power-series-method" },
        ],
      };
    }
    return {
      title: "2nd-Order ODE",
      method: "General 2nd-order solver",
      reason: "We'll classify your equation (homogeneous vs forced, constant vs variable coefficients) and select the right technique automatically.",
      toolPath: "/solvers/second-order-ode-solver",
      toolLabel: "Open 2nd-Order ODE Solver",
    };
  }

  // Higher order
  if (order === "order_higher") {
    return {
      title: "Higher-Order Linear ODE",
      method: "Characteristic Polynomial / Systems Reduction",
      reason: "For constant-coefficient nth-order equations, factor the characteristic polynomial of degree n. Otherwise, rewrite as a first-order system y′ = Ay and use eigenvalue methods or numerical integration.",
      toolPath: "/solvers/systems-of-de-solver",
      toolLabel: "Open Systems Solver",
      secondary: [{ label: "General Solution Calculator", path: "/solvers/general-solution-calculator" }],
    };
  }

  return {
    title: "Differential Equation",
    method: "Use the universal solver",
    reason: "Paste your equation into the main calculator and we'll classify it and pick the optimal method.",
    toolPath: "/",
    toolLabel: "Open Differential Equation Calculator",
  };
}

const DESolverQuiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerKey>>({});
  const [done, setDone] = useState(false);
  const startedRef = useRef(false);
  const lastViewedRef = useRef<string | null>(null);
  const recShownRef = useRef<string | null>(null);

  const recommendation = useMemo(() => (done ? recommend(answers) : null), [done, answers]);
  const current = QUESTIONS[step];
  const progress = ((step + (done ? 1 : 0)) / QUESTIONS.length) * 100;

  // Fire quiz_started once and quiz_question_viewed on every step change
  useEffect(() => {
    if (done || !current) return;
    if (!startedRef.current) {
      startedRef.current = true;
      trackQuizEvent("quiz_started", { total_questions: QUESTIONS.length });
    }
    const viewedKey = `${current.id}@${step}`;
    if (lastViewedRef.current !== viewedKey) {
      lastViewedRef.current = viewedKey;
      trackQuizEvent("quiz_question_viewed", {
        question_id: current.id,
        question_index: step,
        total_questions: QUESTIONS.length,
      });
    }
  }, [step, done, current]);

  // Fire quiz_completed + quiz_recommendation_shown when result appears
  useEffect(() => {
    if (!done || !recommendation) return;
    if (recShownRef.current === recommendation.title) return;
    recShownRef.current = recommendation.title;
    trackQuizEvent("quiz_completed", { total_questions: QUESTIONS.length });
    trackQuizEvent("quiz_recommendation_shown", {
      recommendation_title: recommendation.title,
      recommendation_method: recommendation.method,
      tool_path: recommendation.toolPath,
      tool_label: recommendation.toolLabel,
    });
  }, [done, recommendation]);

  const choose = (key: AnswerKey) => {
    trackQuizEvent("quiz_answer_selected", {
      question_id: current.id,
      question_index: step,
      total_questions: QUESTIONS.length,
      answer_key: key,
    });
    const next = { ...answers, [current.id]: key };
    setAnswers(next);
    if (step + 1 >= QUESTIONS.length) {
      setDone(true);
    } else {
      setStep(step + 1);
    }
  };

  const goBack = () => {
    trackQuizEvent("quiz_back_clicked", { question_id: current?.id, question_index: step });
    setStep(Math.max(0, step - 1));
  };

  const reset = () => {
    trackQuizEvent("quiz_reset", {});
    recShownRef.current = null;
    lastViewedRef.current = null;
    setStep(0);
    setAnswers({});
    setDone(false);
  };

  const handleRecommendationClick = () => {
    if (!recommendation) return;
    trackQuizEvent("quiz_recommendation_clicked", {
      recommendation_title: recommendation.title,
      recommendation_method: recommendation.method,
      tool_path: recommendation.toolPath,
      tool_label: recommendation.toolLabel,
    });
  };

  const handleSecondaryClick = (label: string, path: string) => {
    trackQuizEvent("quiz_secondary_link_clicked", {
      recommendation_title: recommendation?.title,
      link_label: label,
      link_path: path,
    });
  };

  return (
    <div className="card-elevated p-6 md:p-8 border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="flex items-center gap-3 mb-2">
        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <ClipboardList className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="text-xl md:text-2xl font-display font-bold text-foreground">
            Which Solver Do You Need? — Interactive Quiz
          </h3>
          <p className="text-sm text-muted-foreground">
            Answer {QUESTIONS.length} quick questions and we'll recommend the perfect method and tool for your equation.
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden mt-4 mb-6">
        <div
          className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      {!done && current && (
        <div className="animate-fade-in">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-bold text-primary uppercase tracking-wider">
              Question {step + 1} of {QUESTIONS.length}
            </span>
          </div>
          <p className="text-base md:text-lg font-semibold text-foreground mb-4">
            {current.question}
          </p>
          <div className="grid gap-2">
            {current.options.map((opt) => (
              <button
                key={opt.key}
                onClick={() => choose(opt.key)}
                className="text-left p-4 rounded-lg border-2 border-border bg-background hover:border-primary hover:bg-primary/5 transition-all group"
              >
                <div className="flex items-start gap-3">
                  <div className="h-5 w-5 rounded-full border-2 border-border group-hover:border-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-foreground">{opt.label}</div>
                    {opt.hint && (
                      <div className="text-xs text-muted-foreground mt-0.5 font-mono">{opt.hint}</div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
          {step > 0 && (
            <button
              onClick={goBack}
              className="text-xs text-muted-foreground hover:text-foreground mt-4 underline"
            >
              ← Back to previous question
            </button>
          )}
        </div>
      )}

      {done && recommendation && (
        <div className="animate-fade-in space-y-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Recommendation Ready
            </span>
          </div>

          <div className="p-5 rounded-xl bg-background border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-xs font-bold text-primary uppercase tracking-wider">
                Detected Type
              </span>
            </div>
            <h4 className="text-xl font-display font-bold text-foreground mb-1">
              {recommendation.title}
            </h4>
            <p className="text-sm font-semibold text-primary mb-3">
              Recommended method: {recommendation.method}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {recommendation.reason}
            </p>

            <Link to={recommendation.toolPath} onClick={handleRecommendationClick}>
              <Button size="lg" className="w-full sm:w-auto">
                {recommendation.toolLabel}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>

            {recommendation.secondary && recommendation.secondary.length > 0 && (
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                  Also helpful
                </p>
                <div className="flex flex-wrap gap-2">
                  {recommendation.secondary.filter(Boolean).map((s) => (
                    <Link
                      key={s.path}
                      to={s.path}
                      onClick={() => handleSecondaryClick(s.label, s.path)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-full border border-border bg-background hover:border-primary hover:text-primary transition-colors"
                    >
                      {s.label} →
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Button variant="outline" onClick={reset} className="w-full sm:w-auto">
            <RotateCcw className="h-4 w-4 mr-2" />
            Retake Quiz
          </Button>
        </div>
      )}
    </div>
  );
};

export default DESolverQuiz;
