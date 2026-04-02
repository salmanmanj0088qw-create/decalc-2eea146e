/**
 * Solver Cache — LRU cache for equation solver results.
 * Prevents recomputing identical equations.
 */
import type { SolverResult } from './equationSolver';

interface CacheEntry {
  result: SolverResult;
  timestamp: number;
}

const MAX_CACHE_SIZE = 200;
const CACHE_TTL = 30 * 60 * 1000; // 30 minutes

const cache = new Map<string, CacheEntry>();

function normalizeKey(input: string): string {
  return input.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function getCachedResult(input: string): SolverResult | null {
  const key = normalizeKey(input);
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL) {
    cache.delete(key);
    return null;
  }
  // Move to end (LRU)
  cache.delete(key);
  cache.set(key, entry);
  return entry.result;
}

export function setCachedResult(input: string, result: SolverResult): void {
  const key = normalizeKey(input);
  // Evict oldest if full
  if (cache.size >= MAX_CACHE_SIZE) {
    const firstKey = cache.keys().next().value;
    if (firstKey) cache.delete(firstKey);
  }
  cache.set(key, { result, timestamp: Date.now() });
}

export function clearCache(): void {
  cache.clear();
}

export function getCacheStats(): { size: number; maxSize: number } {
  return { size: cache.size, maxSize: MAX_CACHE_SIZE };
}
