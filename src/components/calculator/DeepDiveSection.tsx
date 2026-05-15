import { useMemo } from "react";
import { generateDeepDiveContent } from "@/lib/deepDiveContentEngine";
import { BookOpen } from "lucide-react";

interface DeepDiveSectionProps {
  slug: string;
  h1: string;
}

/**
 * Renders ~600–900 words of unique, topic-aware long-form content per page.
 * Lifts the average page over the 2,500-word threshold Google rewards
 * for math/STEM educational queries.
 */
export default function DeepDiveSection({ slug, h1 }: DeepDiveSectionProps) {
  const content = useMemo(() => generateDeepDiveContent(slug, h1), [slug, h1]);

  return (
    <section className="py-12 bg-surface-sunken" id="deep-dive" aria-labelledby="deep-dive-heading">
      <div className="section-container max-w-4xl">
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary uppercase tracking-wide">
            Deep Dive
          </span>
        </div>
        <h2
          id="deep-dive-heading"
          className="text-3xl font-display font-bold text-foreground mb-8"
        >
          Beyond the calculation
        </h2>

        <div className="space-y-10">
          {[content.whyItMatters, content.conceptualRoots, content.connections].map(
            (section, i) => (
              <article key={i}>
                <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                  {section.heading}
                </h3>
                <div className="space-y-4">
                  {section.paragraphs.map((p, j) => (
                    <p key={j} className="text-muted-foreground leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
