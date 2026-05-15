import { useMemo } from "react";
import { Link } from "react-router-dom";
import { HelpCircle, ArrowRight } from "lucide-react";
import { getAllPages, getCanonicalPath } from "@/data/pageConfigs";
import type { PageType } from "@/data/pageTypes";

interface RelatedAnswersProps {
  currentSlug: string;
  currentType: PageType;
  h1: string;
}

interface AnswerCard {
  question: string;
  answer: string;
  url: string;
  pageTitle: string;
}

/**
 * Surface 6 deeply-related FAQ answers from sibling pages.
 * Boosts session depth, internal link equity, and crawl coverage —
 * each card sends crawlers to a *different* page than RelatedProblems.
 */
export default function RelatedAnswers({ currentSlug, currentType, h1 }: RelatedAnswersProps) {
  const cards = useMemo<AnswerCard[]>(() => {
    const all = getAllPages();
    // Tokenize current title for cheap relevance scoring
    const tokens = new Set(
      h1
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, " ")
        .split(/\s+/)
        .filter((w) => w.length > 3),
    );

    const candidates: { card: AnswerCard; score: number }[] = [];

    for (const page of all) {
      if (page.slug === currentSlug) continue;
      const items = (page as any).faqItems as Array<{ question: string; answer: string }> | undefined;
      if (!items?.length) continue;

      const url = getCanonicalPath(page.type, page.slug);
      const pageTitle = page.h1 || page.seoTitle || page.slug;
      const titleTokens = pageTitle.toLowerCase();

      // Relevance: same type bonus + token overlap
      let baseScore = page.type === currentType ? 2 : 0;
      for (const t of tokens) if (titleTokens.includes(t)) baseScore += 3;

      for (const it of items) {
        if (!it?.question || !it?.answer) continue;
        if (it.answer.length < 30) continue; // skip stub answers
        candidates.push({
          card: { question: it.question, answer: it.answer, url, pageTitle },
          score: baseScore,
        });
      }
    }

    // Sort by score, then deduplicate by URL so we surface 6 distinct pages
    candidates.sort((a, b) => b.score - a.score);
    const seen = new Set<string>();
    const out: AnswerCard[] = [];
    for (const { card } of candidates) {
      if (seen.has(card.url)) continue;
      seen.add(card.url);
      out.push(card);
      if (out.length >= 6) break;
    }
    return out;
  }, [currentSlug, currentType, h1]);

  if (cards.length === 0) return null;

  return (
    <section className="py-10" aria-labelledby="related-answers-heading">
      <div className="flex items-center gap-2 mb-2">
        <HelpCircle className="h-5 w-5 text-primary" />
        <span className="text-sm font-medium text-primary uppercase tracking-wide">
          Related Answers
        </span>
      </div>
      <h2
        id="related-answers-heading"
        className="text-2xl font-display font-bold text-foreground mb-2"
      >
        More verified answers from DiffCalc
      </h2>
      <p className="text-sm text-muted-foreground mb-6 max-w-3xl">
        Hand-picked Q&amp;A from related pages — each links to the full step-by-step
        worked solution.
      </p>
      <div className="grid md:grid-cols-2 gap-4">
        {cards.map((c, i) => (
          <Link
            key={i}
            to={c.url}
            className="group block card-elevated p-5 hover:border-primary/40 transition-colors"
          >
            <h3 className="font-display font-semibold text-foreground mb-2 leading-snug group-hover:text-primary">
              {c.question}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-3 mb-3 leading-relaxed">
              {c.answer}
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-mono text-primary">
              Read full solution: {c.pageTitle}
              <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
