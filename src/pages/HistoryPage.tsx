import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Search, Star, Trash2, Tag, ExternalLink, History as HistoryIcon } from "lucide-react";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import {
  getHistory, toggleFavorite, deleteEntry, setEntryTag,
  type HistoryEntry,
} from "@/lib/mathHistory";

const HistoryPage = () => {
  const [entries, setEntries] = useState<HistoryEntry[]>(() => getHistory());
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "favorites">("all");
  const [editingTag, setEditingTag] = useState<string | null>(null);
  const [tagDraft, setTagDraft] = useState("");

  const refresh = () => setEntries(getHistory());

  useEffect(() => {
    const onStorage = () => refresh();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return entries.filter(e => {
      if (filter === "favorites" && !e.favorite) return false;
      if (!needle) return true;
      return (
        e.equation.toLowerCase().includes(needle) ||
        (e.finalAnswer || "").toLowerCase().includes(needle) ||
        (e.equationType || "").toLowerCase().includes(needle) ||
        (e.tag || "").toLowerCase().includes(needle)
      );
    });
  }, [entries, query, filter]);

  const handleFav = (eq: string) => setEntries(toggleFavorite(eq));
  const handleDel = (eq: string) => setEntries(deleteEntry(eq));
  const startTag = (eq: string, current: string | undefined) => { setEditingTag(eq); setTagDraft(current || ""); };
  const saveTag = (eq: string) => { setEntries(setEntryTag(eq, tagDraft.trim())); setEditingTag(null); };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>Your Solve History — Differential Equation Calculator</title>
        <meta name="description" content="Search, favorite, and tag your past solved problems. Stored locally — yours alone." />
        <meta name="robots" content="noindex,follow" />
      </Helmet>
      <SiteHeader />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-8 w-full">
        <div className="flex items-center gap-2 mb-2">
          <HistoryIcon className="h-5 w-5 text-primary" />
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground">Your Solve History</h1>
        </div>
        <p className="text-sm text-muted-foreground mb-6">
          The last {entries.length} problems you solved on this device. Click any entry to re-open it in the solver.
        </p>

        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search equations, answers, tags…"
              className="w-full h-10 pl-9 pr-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => setFilter("all")}
              className={`h-10 px-3 rounded-lg text-sm font-medium border transition-colors ${filter === "all" ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:bg-muted/50"}`}
            >
              All ({entries.length})
            </button>
            <button
              onClick={() => setFilter("favorites")}
              className={`h-10 px-3 rounded-lg text-sm font-medium border transition-colors inline-flex items-center gap-1 ${filter === "favorites" ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:bg-muted/50"}`}
            >
              <Star className="h-3.5 w-3.5" /> Favorites ({entries.filter(e => e.favorite).length})
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/20 p-10 text-center">
            <p className="text-muted-foreground">
              {entries.length === 0
                ? "No history yet — solve some problems and they'll show up here."
                : "No matches for this filter or search."}
            </p>
            <Link to="/" className="inline-block mt-4 text-sm font-semibold text-primary hover:underline">
              Go solve something →
            </Link>
          </div>
        ) : (
          <ul className="space-y-2">
            {filtered.map((e) => (
              <li key={e.equation + e.timestamp} className="rounded-lg border border-border bg-card p-3 hover:border-primary/30 transition-colors">
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => handleFav(e.equation)}
                    title={e.favorite ? "Unfavorite" : "Favorite"}
                    className={`mt-0.5 ${e.favorite ? "text-amber-500" : "text-muted-foreground hover:text-amber-500"} transition-colors`}
                  >
                    <Star className={`h-4 w-4 ${e.favorite ? "fill-current" : ""}`} />
                  </button>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/?eq=${encodeURIComponent(e.equation)}`}
                      className="font-mono text-sm text-foreground hover:text-primary transition-colors block truncate"
                      title={e.equation}
                    >
                      {e.equation}
                    </Link>
                    <div className="text-xs text-muted-foreground mt-0.5 flex flex-wrap items-center gap-2">
                      {e.equationType && <span className="px-1.5 py-0.5 rounded bg-muted/50">{e.equationType}</span>}
                      {e.finalAnswer && (
                        <span className="font-mono truncate max-w-xs" title={e.finalAnswer}>= {e.finalAnswer}</span>
                      )}
                      <span className="text-[10px] opacity-60">{new Date(e.timestamp).toLocaleString()}</span>
                    </div>
                    {editingTag === e.equation ? (
                      <div className="flex gap-1 mt-2">
                        <input
                          autoFocus
                          value={tagDraft}
                          onChange={(ev) => setTagDraft(ev.target.value)}
                          onKeyDown={(ev) => { if (ev.key === "Enter") saveTag(e.equation); if (ev.key === "Escape") setEditingTag(null); }}
                          placeholder="e.g. homework-1"
                          className="h-7 px-2 text-xs rounded border border-input bg-background flex-1 max-w-xs"
                        />
                        <button onClick={() => saveTag(e.equation)} className="h-7 px-2 text-xs rounded bg-primary text-primary-foreground font-medium">Save</button>
                      </div>
                    ) : e.tag ? (
                      <button onClick={() => startTag(e.equation, e.tag)} className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20">
                        <Tag className="h-3 w-3" /> {e.tag}
                      </button>
                    ) : (
                      <button onClick={() => startTag(e.equation, undefined)} className="mt-1 inline-flex items-center gap-1 text-[10px] text-muted-foreground hover:text-primary">
                        <Tag className="h-3 w-3" /> Add tag
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Link
                      to={`/?eq=${encodeURIComponent(e.equation)}`}
                      title="Open in solver"
                      className="p-1.5 rounded hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      onClick={() => handleDel(e.equation)}
                      title="Delete"
                      className="p-1.5 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>

      <SiteFooter />
    </div>
  );
};

export default HistoryPage;
