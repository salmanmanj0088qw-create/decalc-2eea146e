/**
 * ReviewedByBadge.tsx
 *
 * Prominent E-E-A-T trust signal: shows that the page is reviewed by an
 * identifiable expert with credentials, plus the last review date.
 * Helps Google associate every page with an authoritative reviewer.
 */

import { Link } from "react-router-dom";
import { ShieldCheck, CalendarCheck } from "lucide-react";

interface ReviewedByBadgeProps {
  /** ISO date string (YYYY-MM-DD) — when the page was last reviewed */
  lastReviewed: string;
  /** Optional reviewer name override */
  reviewer?: string;
  /** Optional credentials override */
  credentials?: string;
  /** Layout variant */
  variant?: "compact" | "full";
}

const ReviewedByBadge = ({
  lastReviewed,
  reviewer = "Salman Ali",
  credentials = "M.Sc. Applied Mathematics",
  variant = "compact",
}: ReviewedByBadgeProps) => {
  const reviewedDate = new Date(lastReviewed).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  if (variant === "full") {
    return (
      <aside
        className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex items-start gap-3"
        aria-label="Reviewer information"
      >
        <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-sm leading-relaxed">
          <p className="text-foreground">
            <span className="text-muted-foreground">Reviewed by</span>{" "}
            <Link to="/author" className="font-semibold text-primary hover:underline">
              {reviewer}
            </Link>
            <span className="text-muted-foreground"> · {credentials}</span>
          </p>
          <p className="text-xs text-muted-foreground mt-0.5 inline-flex items-center gap-1">
            <CalendarCheck className="h-3 w-3" aria-hidden="true" />
            Last reviewed {reviewedDate}
          </p>
        </div>
      </aside>
    );
  }

  return (
    <div
      className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground"
      aria-label="Reviewer information"
    >
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
        Reviewed by{" "}
        <Link to="/author" className="hover:underline font-semibold">
          {reviewer}
        </Link>
      </span>
      <span>· {credentials}</span>
      <span className="inline-flex items-center gap-1">
        <CalendarCheck className="h-3 w-3" aria-hidden="true" />
        {reviewedDate}
      </span>
    </div>
  );
};

export default ReviewedByBadge;
