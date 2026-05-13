import { useState } from "react";
import { Flag, Loader2, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface ReportIncorrectAnswerProps {
  equation: string;
  finalAnswer: string;
}

/**
 * Lets any visitor flag a wrong/suspicious solver answer.
 * Stores into Lovable Cloud table `incorrect_answer_reports` (insert-only RLS)
 * so the team can review reports weekly and patch the long tail of edge cases
 * that automated verification misses.
 */
const ReportIncorrectAnswer = ({ equation, finalAnswer }: ReportIncorrectAnswerProps) => {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  const submit = async () => {
    if (status === "submitting") return;
    setStatus("submitting");
    const { error } = await supabase.from("incorrect_answer_reports").insert({
      equation: equation.slice(0, 3900),
      final_answer: finalAnswer?.slice(0, 3900) ?? null,
      page_path: typeof window !== "undefined" ? window.location.pathname : null,
      note: note.trim().slice(0, 3900) || null,
      user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 500) : null,
    });
    if (error) {
      setStatus("error");
    } else {
      setStatus("done");
      setNote("");
    }
  };

  if (status === "done") {
    return (
      <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Thanks — your report was received. We review every flag and patch the engine.
      </div>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
      >
        <Flag className="h-3.5 w-3.5" />
        Spot something wrong with this answer?
      </button>
    );
  }

  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold text-foreground block">
        Tell us what's wrong (optional)
      </label>
      <textarea
        value={note}
        onChange={e => setNote(e.target.value)}
        rows={3}
        placeholder="e.g. The sign on the second term should be negative."
        className="w-full px-3 py-2 rounded-lg border border-border bg-background text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
      />
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={submit}
          disabled={status === "submitting"}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 disabled:opacity-50"
        >
          {status === "submitting" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Flag className="h-3.5 w-3.5" />}
          Submit report
        </button>
        <button
          type="button"
          onClick={() => { setOpen(false); setNote(""); setStatus("idle"); }}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          Cancel
        </button>
        {status === "error" && (
          <span className="text-xs text-destructive">Could not submit — please try again.</span>
        )}
      </div>
    </div>
  );
};

export default ReportIncorrectAnswer;
