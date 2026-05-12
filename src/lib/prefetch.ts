/**
 * Route prefetch utilities.
 *
 * - `prefetchRoute(loader)` warms a lazy chunk (e.g. on hover/focus).
 * - `idlePrefetch(loaders)` warms a list when the browser is idle.
 *
 * Each loader is the same dynamic import factory used in App.tsx, so the
 * resulting module is cached by the bundler runtime and the subsequent
 * <Suspense> render resolves synchronously.
 */

type Loader = () => Promise<unknown>;

const inflight = new WeakSet<Loader>();

export function prefetchRoute(loader: Loader) {
  if (inflight.has(loader)) return;
  inflight.add(loader);
  // Fire and forget; swallow errors (lazy() retry handles real failures).
  loader().catch(() => {
    /* noop */
  });
}

export function idlePrefetch(loaders: Loader[], delayMs = 1500) {
  if (typeof window === "undefined") return;
  const run = () => loaders.forEach(prefetchRoute);
  const ric: ((cb: () => void, opts?: { timeout: number }) => number) | undefined =
    (window as unknown as { requestIdleCallback?: typeof window.requestAnimationFrame })
      .requestIdleCallback as never;
  if (typeof ric === "function") {
    setTimeout(() => ric(run, { timeout: 4000 }), delayMs);
  } else {
    setTimeout(run, delayMs + 800);
  }
}
