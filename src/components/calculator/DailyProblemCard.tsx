import { useEffect, useState } from "react";
import { Sparkles, Flame, CheckCircle2, ArrowRight, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import { getDailyProblem, getStreakState, isSolvedToday, markPOTDSolved } from "@/lib/dailyProblem";

const DailyProblemCard = () => {
  const problem = getDailyProblem();
  const [streak, setStreak] = useState(getStreakState());
  const [solved, setSolved] = useState(isSolvedToday());

  useEffect(() => {
    const onStorage = () => { setStreak(getStreakState()); setSolved(isSolvedToday()); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const url = `/?eq=${encodeURIComponent(problem.equation)}`;

  const handleMark = () => {
    const next = markPOTDSolved();
    setStreak(next);
    setSolved(true);
  };

  const diffColor =
    problem.difficulty === "easy" ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/30" :
    problem.difficulty === "medium" ? "bg-amber-500/10 text-amber-600 border-amber-500/30" :
    "bg-destructive/10 text-destructive border-destructive/30";

  return (
    <section className="mt-8 rounded-xl border border-border bg-gradient-to-br from-primary/5 via-background to-accent/5 p-5 sm:p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-primary">Problem of the Day</div>
            <div className="text-xs text-muted-foreground">{problem.topic}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full border ${diffColor}`}>{problem.difficulty}</span>
          {streak.streak > 0 && (
            <span className="flex items-center gap-1 text-xs font-semibold text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">
              <Flame className="h-3 w-3" /> {streak.streak}-day streak
            </span>
          )}
        </div>
      </div>

      <div className="rounded-lg bg-background border border-border px-4 py-3 font-mono text-base sm:text-lg text-foreground mb-3 break-all">
        {problem.equation}
      </div>

      <p className="text-xs text-muted-foreground italic mb-4">💡 {problem.hint}</p>

      <div className="flex flex-col sm:flex-row gap-2">
        <Link
          to={url}
          className="flex-1 inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
        >
          Solve it now <ArrowRight className="h-4 w-4" />
        </Link>
        {!solved ? (
          <button
            onClick={handleMark}
            className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg border border-border bg-background hover:bg-primary/5 hover:border-primary/30 font-medium text-sm transition-colors"
          >
            <CheckCircle2 className="h-4 w-4" /> Mark solved
          </button>
        ) : (
          <span className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-emerald-500/10 text-emerald-600 border border-emerald-500/30 font-medium text-sm">
            <CheckCircle2 className="h-4 w-4" /> Done — come back tomorrow
          </span>
        )}
        <Link
          to="/practice"
          className="inline-flex items-center justify-center gap-2 h-10 px-3 rounded-lg border border-border bg-background hover:bg-accent/10 font-medium text-sm transition-colors"
          title="Adaptive practice"
        >
          <Trophy className="h-4 w-4" /> Practice
        </Link>
      </div>
    </section>
  );
};

export default DailyProblemCard;
