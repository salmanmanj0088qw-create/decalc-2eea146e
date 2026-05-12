import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, X, Trophy, Flame, RotateCcw, Lightbulb, Zap } from "lucide-react";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import {
  loadState, saveState, applyResult, pickNextProblem, resetState, rankLabel,
  type PracticeState, type PracticeProblem,
} from "@/lib/eloPractice";

const PracticePage = () => {
  const [state, setState] = useState<PracticeState>(() => loadState());
  const [current, setCurrent] = useState<PracticeProblem>(() => pickNextProblem(loadState()));
  const [revealed, setRevealed] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => { saveState(state); }, [state]);

  const handleResult = (correct: boolean) => {
    const next = applyResult(state, current, correct ? 1 : 0);
    setState(next);
    setRevealed(false);
    setShowHint(false);
    setCurrent(pickNextProblem(next));
  };

  const reset = () => {
    resetState();
    const fresh = loadState();
    setState(fresh);
    setCurrent(pickNextProblem(fresh));
    setRevealed(false);
    setShowHint(false);
  };

  const rank = useMemo(() => rankLabel(state.rating), [state.rating]);
  const accuracy = state.attempts ? Math.round((state.correct / state.attempts) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>Adaptive Practice — Differential Equation Calculator</title>
        <meta name="description" content="Sharpen your math skills with ELO-tuned adaptive practice. Problems get harder as you improve." />
        <meta name="robots" content="noindex,follow" />
      </Helmet>
      <SiteHeader />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-8 w-full">
        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Adaptive Practice</h1>
          <p className="text-muted-foreground mt-2">Each problem is tuned to your current skill. Get it right and the next one gets harder.</p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="rounded-lg border border-border bg-card p-3">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Rating</div>
            <div className={`text-2xl font-bold ${rank.color}`}>{state.rating}</div>
            <div className={`text-xs font-medium ${rank.color}`}>{rank.label}</div>
          </div>
          <div className="rounded-lg border border-border bg-card p-3">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">XP</div>
            <div className="text-2xl font-bold text-primary flex items-center gap-1"><Zap className="h-5 w-5" />{state.xp}</div>
            <div className="text-xs text-muted-foreground">{state.solved.length} unique solved</div>
          </div>
          <div className="rounded-lg border border-border bg-card p-3">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Accuracy</div>
            <div className="text-2xl font-bold text-foreground">{accuracy}%</div>
            <div className="text-xs text-muted-foreground">{state.correct}/{state.attempts} correct</div>
          </div>
          <div className="rounded-lg border border-border bg-card p-3">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Topic</div>
            <div className="text-base font-semibold text-foreground truncate">{current.topic}</div>
            <div className="text-xs text-muted-foreground">Difficulty {current.rating}</div>
          </div>
        </div>

        {/* Problem card */}
        <section className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="h-4 w-4 text-primary" />
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Solve this</span>
          </div>
          <div className="rounded-lg bg-background border border-border px-4 py-4 font-mono text-lg sm:text-xl text-foreground mb-4 break-all">
            {current.equation}
          </div>

          {!revealed ? (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Work it out on paper, then check your answer.
              </p>
              {current.hint && (
                <div>
                  {!showHint ? (
                    <button
                      onClick={() => setShowHint(true)}
                      className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
                    >
                      <Lightbulb className="h-3.5 w-3.5" /> Show hint
                    </button>
                  ) : (
                    <div className="text-xs text-muted-foreground italic bg-muted/40 px-3 py-2 rounded-md border border-border">
                      💡 {current.hint}
                    </div>
                  )}
                </div>
              )}
              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <button
                  onClick={() => setRevealed(true)}
                  className="flex-1 h-11 px-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
                >
                  Reveal answer
                </button>
                <Link
                  to={`/?eq=${encodeURIComponent(current.equation)}`}
                  target="_blank"
                  rel="noopener"
                  className="h-11 px-4 inline-flex items-center justify-center rounded-lg border border-border bg-background hover:bg-accent/10 font-medium transition-colors"
                >
                  Open in solver
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 px-4 py-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 mb-1">Answer</div>
                <div className="font-mono text-base text-foreground">{current.expected}</div>
              </div>
              <p className="text-sm text-muted-foreground">Did you get it right?</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleResult(true)}
                  className="h-11 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
                >
                  <CheckCircle2 className="h-4 w-4" /> I got it
                </button>
                <button
                  onClick={() => handleResult(false)}
                  className="h-11 inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background hover:bg-destructive/5 hover:border-destructive/40 font-medium transition-colors"
                >
                  <X className="h-4 w-4" /> Missed it
                </button>
              </div>
              <button
                onClick={() => { setRevealed(false); setShowHint(false); setCurrent(pickNextProblem(state)); }}
                className="w-full text-xs text-muted-foreground hover:text-foreground inline-flex items-center justify-center gap-1 pt-1"
              >
                Skip <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          )}
        </section>

        <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Flame className="h-3.5 w-3.5 text-amber-500" />
            ELO updates every answer — your rating drives difficulty.
          </span>
          <button onClick={reset} className="inline-flex items-center gap-1 hover:text-destructive transition-colors">
            <RotateCcw className="h-3 w-3" /> Reset progress
          </button>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
};

export default PracticePage;
