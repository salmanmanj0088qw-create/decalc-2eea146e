/**
 * CiteThisCalculator.tsx
 *
 * Academic citation widget — generates APA, MLA, Chicago, and BibTeX
 * formatted references so students and researchers can cite a DiffCalc
 * page in coursework or papers. Strong E-E-A-T signal for academic
 * authority and naturally earns backlinks from .edu / .ac domains.
 */

import { useMemo, useState } from "react";
import { Quote, Copy, Check } from "lucide-react";
import { toast } from "sonner";

interface CiteThisCalculatorProps {
  pageTitle: string;
  canonicalPath: string;
  lastUpdated: string; // ISO date
  author?: string;
}

type Format = "apa" | "mla" | "chicago" | "bibtex";

const FORMAT_LABEL: Record<Format, string> = {
  apa: "APA",
  mla: "MLA",
  chicago: "Chicago",
  bibtex: "BibTeX",
};

const CiteThisCalculator = ({
  pageTitle,
  canonicalPath,
  lastUpdated,
  author = "Ali, S.",
}: CiteThisCalculatorProps) => {
  const [format, setFormat] = useState<Format>("apa");
  const [copied, setCopied] = useState(false);

  const url = `https://www.diffcalculator.com${canonicalPath}`;
  const year = new Date(lastUpdated).getFullYear();
  const accessDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const monthDayYear = new Date(lastUpdated).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const citation = useMemo(() => {
    switch (format) {
      case "apa":
        return `${author} (${year}). ${pageTitle}. DiffCalc. Retrieved ${accessDate}, from ${url}`;
      case "mla":
        return `${author} "${pageTitle}." DiffCalc, ${monthDayYear}, ${url}. Accessed ${accessDate}.`;
      case "chicago":
        return `${author} "${pageTitle}." DiffCalc. Last modified ${monthDayYear}. ${url}.`;
      case "bibtex":
        return `@misc{diffcalc_${canonicalPath.replace(/[^a-z0-9]/gi, "_")},
  author = {Salman Ali},
  title  = {${pageTitle}},
  year   = {${year}},
  url    = {${url}},
  note   = {DiffCalc. Accessed: ${accessDate}}
}`;
    }
  }, [format, author, year, pageTitle, accessDate, monthDayYear, url, canonicalPath]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      toast.success(`${FORMAT_LABEL[format]} citation copied`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy citation");
    }
  };

  return (
    <section
      className="card-elevated p-5 sm:p-6 border-l-4 border-l-primary/60"
      aria-labelledby="cite-this-heading"
    >
      <div className="flex items-center gap-2 mb-3">
        <Quote className="h-5 w-5 text-primary" aria-hidden="true" />
        <h2 id="cite-this-heading" className="text-lg font-display font-semibold text-foreground">
          Cite this Calculator
        </h2>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Use one of the standard academic formats below to reference this page in your coursework, thesis, or research paper.
      </p>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {(Object.keys(FORMAT_LABEL) as Format[]).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFormat(f)}
            className={`px-3 py-1 text-xs font-medium rounded-full border transition-colors ${
              format === f
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-transparent text-muted-foreground border-border hover:text-foreground hover:border-foreground/40"
            }`}
            aria-pressed={format === f}
          >
            {FORMAT_LABEL[f]}
          </button>
        ))}
      </div>

      <div className="relative">
        <pre className="text-xs sm:text-sm bg-muted/40 border border-border rounded-lg p-3 pr-12 whitespace-pre-wrap break-words font-mono text-foreground">
          {citation}
        </pre>
        <button
          type="button"
          onClick={handleCopy}
          className="absolute top-2 right-2 p-1.5 rounded-md bg-background border border-border hover:bg-accent transition-colors"
          aria-label="Copy citation"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-primary" />
          ) : (
            <Copy className="h-3.5 w-3.5 text-muted-foreground" />
          )}
        </button>
      </div>
    </section>
  );
};

export default CiteThisCalculator;
