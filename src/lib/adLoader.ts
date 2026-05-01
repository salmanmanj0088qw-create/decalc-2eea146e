/**
 * Behavior-driven Adsterra Social Bar loader.
 *
 * Goals:
 *  - Never block first interaction (no load on initial page render)
 *  - Trigger on engagement: time delay, scroll depth, Solve click, exit/idle
 *  - Cap impressions per session (3-4 desktop, 2-3 mobile)
 *  - Enforce minimum gap between triggers
 *  - Async/non-blocking; protect Core Web Vitals
 */

const AD_SRC = "https://pl29301606.profitablecpmratenetwork.com/e1/9a/ec/e19aeccbec7ce5e8848f80d584821767.js";
const MIN_GAP_MS = 9_000; // 8-10s minimum gap
const FIRED_FLAGS = {
  delay: false,
  scroll: false,
  solve: false,
  exit: false,
};

let injectionCount = 0;
let lastInjectionAt = 0;
let initialized = false;

function isMobile(): boolean {
  return typeof window !== "undefined" && window.innerWidth < 768;
}

function maxImpressions(): number {
  return isMobile() ? 3 : 4;
}

/** Reusable ad script loader. Async, idempotent per "trigger". */
export function loadAdScript(trigger: keyof typeof FIRED_FLAGS): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  // Per-trigger fire-once flag
  if (FIRED_FLAGS[trigger]) return;

  // Session caps
  if (injectionCount >= maxImpressions()) return;

  // Minimum gap enforcement
  const now = Date.now();
  if (now - lastInjectionAt < MIN_GAP_MS) return;

  FIRED_FLAGS[trigger] = true;
  injectionCount += 1;
  lastInjectionAt = now;

  try {
    const s = document.createElement("script");
    s.src = AD_SRC;
    s.async = true;
    s.defer = true;
    // Mark for debugging / dedupe inspection
    s.dataset.adTrigger = trigger;
    s.dataset.adIndex = String(injectionCount);
    document.body.appendChild(s);
  } catch {
    // Swallow — never let ad failures impact the app
  }
}

/** Public: trigger the Solve interaction impression (highest priority). */
export function triggerSolveAd(): void {
  loadAdScript("solve");
}

/** Initialize behavior listeners once per session. Safe to call multiple times. */
export function initAdTriggers(): void {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  const mobile = isMobile();

  // ── Impression 1: Engagement delay (6-8s) ──────────────────────────
  const delayMs = 6_000 + Math.floor(Math.random() * 2_000);
  window.setTimeout(() => loadAdScript("delay"), delayMs);

  // ── Impression 2: Scroll 50% ───────────────────────────────────────
  const onScroll = () => {
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const pct = window.scrollY / scrollable;
    if (pct >= 0.5) {
      loadAdScript("scroll");
      window.removeEventListener("scroll", onScroll);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  // ── Impression 4: Exit intent (desktop) / inactivity (mobile) ──────
  const exitDelayMs = 35_000 + Math.floor(Math.random() * 10_000); // 35-45s
  let idleTimer = window.setTimeout(() => loadAdScript("exit"), exitDelayMs);

  if (!mobile) {
    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        loadAdScript("exit");
        document.removeEventListener("mouseleave", onMouseLeave);
      }
    };
    document.addEventListener("mouseleave", onMouseLeave);
  } else {
    // Mobile inactivity reset on touch/scroll
    const resetIdle = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => loadAdScript("exit"), exitDelayMs);
    };
    window.addEventListener("touchstart", resetIdle, { passive: true });
    window.addEventListener("scroll", resetIdle, { passive: true });
  }
}
