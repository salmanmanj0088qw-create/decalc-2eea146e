import { Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Curated library of classic regular-singular-point ODEs that the
 * Frobenius series solver handles. Each card deep-links into the
 * calculator with the [method:frobenius] prefix so the dispatcher
 * routes to the dedicated solver immediately.
 */

type FrobExample = {
  equation: string;
  display: string;
  name: string;
  note: string;
  difficulty: "Classic" | "Advanced" | "Special";
};

const examples: FrobExample[] = [
  {
    equation: "x^2*y'' + x*y' + (x^2 - 0)*y = 0",
    display: "x²y'' + xy' + x²y = 0",
    name: "Bessel (order 0)",
    note: "Indicial roots r = 0 (double) → log term in y₂",
    difficulty: "Classic",
  },
  {
    equation: "x^2*y'' + x*y' + (x^2 - 1/4)*y = 0",
    display: "x²y'' + xy' + (x² − ¼)y = 0",
    name: "Bessel (order ½)",
    note: "Roots ±½ differ by integer → clean elementary form",
    difficulty: "Classic",
  },
  {
    equation: "2*x^2*y'' + x*y' + (x^2 - 1)*y = 0",
    display: "2x²y'' + xy' + (x² − 1)y = 0",
    name: "Generalized Bessel-like",
    note: "Distinct non-integer-spaced roots → two clean series",
    difficulty: "Advanced",
  },
  {
    equation: "x*y'' + (1 - x)*y' + 1*y = 0",
    display: "xy'' + (1 − x)y' + y = 0",
    name: "Laguerre (n = 1)",
    note: "Regular singular point at x = 0, polynomial solution",
    difficulty: "Classic",
  },
  {
    equation: "x*y'' + (1/2 - x)*y' + 1*y = 0",
    display: "xy'' + (½ − x)y' + y = 0",
    name: "Confluent hypergeometric",
    note: "Kummer-type, indicial roots 0 and ½",
    difficulty: "Advanced",
  },
  {
    equation: "4*x^2*y'' + 4*x*y' + (4*x^2 - 1)*y = 0",
    display: "4x²y'' + 4xy' + (4x² − 1)y = 0",
    name: "Half-integer Bessel",
    note: "Indicial roots ±½, recurrence terminates nicely",
    difficulty: "Special",
  },
];

const difficultyColor: Record<FrobExample["difficulty"], string> = {
  Classic: "bg-primary/10 text-primary",
  Advanced: "bg-warning/10 text-warning",
  Special: "bg-accent/10 text-accent-foreground",
};

const FrobeniusExamples = () => {
  return (
    <section className="py-16" id="frobenius-examples">
      <div className="section-container">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary uppercase tracking-wide">
            Frobenius Method
          </span>
        </div>
        <h2 className="text-3xl font-display font-bold text-foreground mb-2">
          Frobenius Series at Regular Singular Points
        </h2>
        <p className="text-muted-foreground mb-10 max-w-2xl">
          The Frobenius method handles ODEs whose coefficients blow up at
          x = 0 in a controlled way — Bessel, Laguerre, Kummer and friends.
          Pick any classic equation below to load it into the calculator
          with the indicial equation, recurrence, and case classification.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {examples.map((ex) => {
            const url = `/?eq=${encodeURIComponent(`[method:frobenius] ${ex.equation}`)}`;
            return (
              <Link
                key={ex.name}
                to={url}
                className="card-elevated p-5 group block hover:border-primary/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-display font-semibold text-foreground">
                    {ex.name}
                  </h3>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${difficultyColor[ex.difficulty]}`}
                  >
                    {ex.difficulty}
                  </span>
                </div>
                <div className="font-mono text-sm text-foreground mb-2 break-words">
                  {ex.display}
                </div>
                <p className="text-xs text-muted-foreground mb-3">{ex.note}</p>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary group-hover:underline">
                  Solve with Frobenius{" "}
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-muted-foreground max-w-2xl">
          Behind the scenes: the solver detects regular singular points by
          fitting Taylor series to xB(x)/A(x) and x²C(x)/A(x), solves the
          indicial equation r² + (p₀ − 1)r + q₀ = 0, then iterates the
          recurrence to produce two linearly independent series — adding
          a logarithmic term automatically when roots coincide or differ
          by an integer.
        </p>
      </div>
    </section>
  );
};

export default FrobeniusExamples;
