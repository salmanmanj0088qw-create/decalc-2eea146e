export interface HistoryEntry {
  equation: string;
  finalAnswer: string;
  equationType?: string;
  timestamp: number;
  favorite?: boolean;
  tag?: string;
}

const STORAGE_KEY = "diffcalc_history";
const MAX_ENTRIES = 100;

export function getHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addToHistory(entry: Omit<HistoryEntry, "timestamp" | "favorite" | "tag">): void {
  try {
    const history = getHistory();
    // Preserve favorite flag if already saved.
    const existing = history.find(h => h.equation === entry.equation);
    const filtered = history.filter(h => h.equation !== entry.equation);
    filtered.unshift({
      ...entry,
      timestamp: Date.now(),
      favorite: existing?.favorite,
      tag: existing?.tag,
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered.slice(0, MAX_ENTRIES)));
  } catch { /* localStorage may be unavailable */ }
}

export function clearHistory(): void {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
}

export function toggleFavorite(equation: string): HistoryEntry[] {
  const list = getHistory();
  const next = list.map(h => h.equation === equation ? { ...h, favorite: !h.favorite } : h);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  return next;
}

export function setEntryTag(equation: string, tag: string): HistoryEntry[] {
  const list = getHistory();
  const next = list.map(h => h.equation === equation ? { ...h, tag } : h);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  return next;
}

export function deleteEntry(equation: string): HistoryEntry[] {
  const next = getHistory().filter(h => h.equation !== equation);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  return next;
}

export function searchHistory(q: string): HistoryEntry[] {
  const needle = q.trim().toLowerCase();
  if (!needle) return getHistory();
  return getHistory().filter(h =>
    h.equation.toLowerCase().includes(needle) ||
    (h.finalAnswer || "").toLowerCase().includes(needle) ||
    (h.equationType || "").toLowerCase().includes(needle) ||
    (h.tag || "").toLowerCase().includes(needle)
  );
}

export function getFavorites(): HistoryEntry[] {
  return getHistory().filter(h => h.favorite);
}
