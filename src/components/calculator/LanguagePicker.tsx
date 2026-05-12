/**
 * LanguagePicker — Sprint C.
 *
 * Compact globe dropdown surfacing the 8 supported solver-UI languages.
 * Long-form SEO content stays English (canonical pages); only short
 * solver labels translate.
 */
import { useEffect, useRef, useState } from "react";
import { Globe, Check, ChevronDown } from "lucide-react";
import { LANGUAGES, useLang, type Lang } from "@/lib/i18n";

interface Props {
  compact?: boolean;
}

const LanguagePicker = ({ compact = false }: Props) => {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  return (
    <div ref={ref} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("language")}
        className={[
          "inline-flex items-center gap-1.5 rounded-lg border border-border bg-background hover:bg-muted transition-colors text-muted-foreground",
          compact ? "px-2 py-1 text-xs" : "px-2.5 py-1.5 text-xs sm:text-sm",
        ].join(" ")}
      >
        <Globe className="h-3.5 w-3.5" />
        <span className="font-medium text-foreground">{current.native}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div
          role="listbox"
          aria-label={t("language")}
          className="absolute right-0 mt-2 w-[200px] rounded-lg border border-border bg-popover shadow-lg z-50 py-1"
        >
          {LANGUAGES.map((l) => {
            const active = l.code === lang;
            return (
              <button
                key={l.code}
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLang(l.code as Lang);
                  setOpen(false);
                }}
                className={`w-full text-left px-3 py-2 hover:bg-muted transition-colors flex items-center gap-2 ${active ? "bg-primary/5" : ""}`}
              >
                <Check className={`h-3.5 w-3.5 flex-shrink-0 ${active ? "text-primary" : "opacity-0"}`} />
                <div className="flex-1">
                  <div className="text-sm font-medium text-foreground">{l.native}</div>
                  <div className="text-[10px] text-muted-foreground">{l.label}</div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LanguagePicker;
