export interface HistoryEntry {
  equation: string;
  finalAnswer: string;
  equationType?: string;
  timestamp: number;
}

const STORAGE_KEY = "diffcalc_history";
const MAX_ENTRIES = 50;

export function getHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addToHistory(entry: Omit<HistoryEntry, "timestamp">): void {
  try {
    const history = getHistory();
    // Avoid duplicates of same equation
    const filtered = history.filter(h => h.equation !== entry.equation);
    filtered.unshift({ ...entry, timestamp: Date.now() });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered.slice(0, MAX_ENTRIES)));
  } catch { /* localStorage may be unavailable */ }
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch { /* ignore */ }
}
