/**
 * Production-grade behavior-based Adsterra Social Bar loader.
 *
 * Triggers (in order of priority):
 *  1. Delayed engagement      — random 5–10s after init
 *  2. Scroll 50%              — with 15s fallback if user never scrolls
 *  3. Solve interaction       — fires on solve #1 and solve #3 only
 *  4. Exit / idle             — desktop: mouseleave top edge; mobile: 35–45s inactivity
 *
 * Caps:
 *  - Desktop: max 4 impressions / session, min gap 9s
 *  - Mobile : max 3 impressions / session, min gap 12s
 *
 * Persistence:
 *  - sessionStorage["adCount"] survives reloads within the session.
 *
 * Safety:
 *  - Never injected on initial render (caller defers via setTimeout).
 *  - Per-trigger fire-once flags + DOM-level dedupe by data-trigger + data-index.
 *  - All DOM/storage ops wrapped in try/catch — ad failures never break the app.
 */

const AD_SRC =
  "https://pl29301606.profitablecpmratenetwork.com/e1/9a/ec/e19aeccbec7ce5e8848f80d584821767.js";

const STORAGE_KEY = "adCount";

type TriggerName = "entry" | "delay" | "scroll" | "solve" | "exit";

const FIRED_FLAGS: Record<TriggerName, boolean> = {
  entry: false,
  delay: false,
  scroll: false,
  solve: false,
  exit: false,
};

let lastInjectionAt = 0;
let solveCount = 0;
let initialized = false;
let adNetworkUnavailable = false;

// ───────────────────────── helpers ─────────────────────────

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

function isMobile(): boolean {
  return isBrowser() && window.innerWidth < 768;
}

function adsAllowedOnCurrentHost(): boolean {
  if (!isBrowser()) return false;

  const host = window.location.hostname.toLowerCase();

  // Keep Lovable preview/dev/Vercel preview stable. The Adsterra script can
  // return 403 on unapproved preview hosts and may interfere with rendering.
  if (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host.endsWith(".lovable.app") ||
    host.endsWith(".lovableproject.com") ||
    host.endsWith(".vercel.app")
  ) {
    return false;
  }

  return host === "diffcalculator.com" || host === "www.diffcalculator.com";
}

function maxImpressions(): number {
  return isMobile() ? 3 : 4;
}

function minGapMs(): number {
  return isMobile() ? 12_000 : 9_000;
}

function getCount(): number {
  if (!isBrowser()) return 0;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    const n = raw ? parseInt(raw, 10) : 0;
    return Number.isFinite(n) && n >= 0 ? n : 0;
  } catch {
    return 0;
  }
}

function setCount(n: number): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, String(n));
  } catch {
    /* storage may be blocked — ignore */
  }
}

// ─────────────────────── core loader ───────────────────────

/**
 * Core ad-script loader. Behavior-driven, idempotent per trigger.
 * Returns true if the script was injected on this call.
 */
export function loadAdScript(trigger: TriggerName): boolean {
  if (!isBrowser()) return false;
  if (!adsAllowedOnCurrentHost() || adNetworkUnavailable) return false;

  // 1. Per-trigger fire-once flag
  if (FIRED_FLAGS[trigger]) return false;

  // 2. Session cap (persisted across reloads)
  const count = getCount();
  if (count >= maxImpressions()) return false;

  // 3. Minimum gap between ads
  const now = Date.now();
  if (lastInjectionAt && now - lastInjectionAt < minGapMs()) return false;

  // 4. DOM-level dedupe — never inject the same script twice
  try {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-ad-trigger="${trigger}"]`
    );
    if (existing) {
      FIRED_FLAGS[trigger] = true;
      return false;
    }
  } catch {
    /* querySelector failure is non-fatal */
  }

  // ── commit ──
  FIRED_FLAGS[trigger] = true;
  const nextIndex = count + 1;
  setCount(nextIndex);
  lastInjectionAt = now;

  try {
    const s = document.createElement("script");
    s.src = AD_SRC;
    s.async = true;
    s.defer = true;
    s.dataset.adTrigger = trigger;
    s.dataset.adIndex = String(nextIndex);
    s.onerror = () => {
      adNetworkUnavailable = true;
      FIRED_FLAGS[trigger] = false;
      setCount(count);
      try {
        s.remove();
      } catch {
        /* noop */
      }
    };
    document.body.appendChild(s);
    return true;
  } catch {
    // Roll back the count if injection itself blew up
    setCount(count);
    return false;
  }
}

// ─────────────────── public trigger helpers ───────────────────

/**
 * Solve interaction trigger. Fires on solve #1 and solve #3 only,
 * matching the "highest priority but not spammy" requirement.
 */
export function triggerSolveAd(): void {
  solveCount += 1;
  if (solveCount !== 1 && solveCount !== 3) return;

  // Reset the per-trigger flag so a 2nd qualifying solve can re-fire,
  // while loadAdScript() still enforces the session cap + min gap.
  FIRED_FLAGS.solve = false;
  loadAdScript("solve");
}

// ───────────────── initialization (call once) ─────────────────

let cleanupFns: Array<() => void> = [];

/**
 * Initialize behavior listeners. Safe to call multiple times.
 * Call this from a deferred useEffect (e.g. setTimeout 1500ms) so
 * it never competes with first paint / LCP.
 */
export function initAdTriggers(): void {
  if (initialized || !isBrowser()) return;
  initialized = true;
  if (!adsAllowedOnCurrentHost()) return;

  const mobile = isMobile();

  // ── #0: Entry impression (1–2s after landing, once per session) ──
  // Guaranteed single early impression so every visitor sees the bar.
  // Subsequent triggers still respect the session cap + min gap.
  if (getCount() === 0) {
    const entryMs = 1_000 + Math.floor(Math.random() * 1_000);
    const entryTimer = window.setTimeout(() => loadAdScript("entry"), entryMs);
    cleanupFns.push(() => window.clearTimeout(entryTimer));
  } else {
    FIRED_FLAGS.entry = true;
  }

  // ── #1: Delayed engagement (5–10s) ─────────────────────────
  const delayMs = 5_000 + Math.floor(Math.random() * 5_000);
  const delayTimer = window.setTimeout(() => loadAdScript("delay"), delayMs);
  cleanupFns.push(() => window.clearTimeout(delayTimer));

  // ── #2: Scroll 50% with 15s fallback ───────────────────────
  const onScroll = () => {
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return;
    if (window.scrollY / scrollable >= 0.5) {
      loadAdScript("scroll");
      window.removeEventListener("scroll", onScroll);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  cleanupFns.push(() => window.removeEventListener("scroll", onScroll));

  const scrollFallbackTimer = window.setTimeout(() => {
    if (!FIRED_FLAGS.scroll) loadAdScript("scroll");
  }, 15_000);
  cleanupFns.push(() => window.clearTimeout(scrollFallbackTimer));

  // ── #4: Exit intent (desktop) / inactivity (mobile) ───────
  const exitDelayMs = 35_000 + Math.floor(Math.random() * 10_000); // 35–45s

  if (!mobile) {
    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        loadAdScript("exit");
        document.removeEventListener("mouseleave", onMouseLeave);
      }
    };
    document.addEventListener("mouseleave", onMouseLeave);
    cleanupFns.push(() =>
      document.removeEventListener("mouseleave", onMouseLeave)
    );

    // Desktop fallback idle timer too
    const idleTimer = window.setTimeout(() => loadAdScript("exit"), exitDelayMs);
    cleanupFns.push(() => window.clearTimeout(idleTimer));
  } else {
    let idleTimer = window.setTimeout(() => loadAdScript("exit"), exitDelayMs);
    const resetIdle = () => {
      window.clearTimeout(idleTimer);
      if (FIRED_FLAGS.exit) return;
      idleTimer = window.setTimeout(() => loadAdScript("exit"), exitDelayMs);
    };
    window.addEventListener("touchstart", resetIdle, { passive: true });
    window.addEventListener("scroll", resetIdle, { passive: true });
    cleanupFns.push(() => {
      window.clearTimeout(idleTimer);
      window.removeEventListener("touchstart", resetIdle);
      window.removeEventListener("scroll", resetIdle);
    });
  }
}

/** Optional teardown — useful for HMR / tests. */
export function destroyAdTriggers(): void {
  cleanupFns.forEach((fn) => {
    try {
      fn();
    } catch {
      /* noop */
    }
  });
  cleanupFns = [];
  initialized = false;
}
