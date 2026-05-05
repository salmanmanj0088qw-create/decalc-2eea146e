# Stabilize Site Loading & Fix Cross-Site Errors

## Root causes identified

1. **`React.lazy` components receive refs from parent** — `MethodExplanation`, `VerificationBlock`, `CheckMyAnswer`, etc. are `lazy()`-loaded inside `PageTemplate.tsx`. React's dev warning "Function components cannot be given refs" fires because some Radix/lucide wrapper passes a ref through. Non-fatal in prod but pollutes logs and can cascade in strict mode.
2. **Stale chunk recovery is fragile** — current `lazy()` wrapper in `App.tsx` reloads only once per session via `sessionStorage`. If a chunk fails on first load (cold cache + redeploy), the user sees a blank screen with the `Suspense` fallback frozen.
3. **No error boundary around `<Suspense>`** — a single failed chunk fetch (e.g. `SolversHubPage.tsx` `Failed to fetch`) takes down the entire route tree and produces a blank page instead of a graceful fallback.
4. **Guide page (`/guides/differential-equation`) renders but is heavy (1594 lines, 4 large hero JPGs)** — first paint is slow; combined with #2/#3 it can appear "broken."

## Plan

### 1. Wrap each lazy component in `forwardRef` shim
In `PageTemplate.tsx`, change the inline `lazy(() => import(...))` calls to a small helper:
```ts
const lazyNoRef = <P,>(f: () => Promise<{ default: ComponentType<P> }>) => lazy(f);
```
and ensure the JSX call sites do not pass `ref`. Verify no parent (Accordion/Suspense) injects refs — fix root warning by wrapping `MethodExplanation` and `VerificationBlock` exports with `forwardRef((props, _ref) => <Comp {...props} />)` so React stops warning. This silences both warnings cleanly.

### 2. Add a top-level `ErrorBoundary` around `<Routes>` in `App.tsx`
- Catches lazy-import failures, render errors, anything thrown in any page.
- Fallback UI: friendly "Reloading…" card with a button that clears the `__chunk_reload__` flag and calls `window.location.reload()`.
- This guarantees no blank screen anywhere on the site.

### 3. Improve `lazy()` retry logic in `App.tsx`
- Increase retries from 2 → 3 with exponential backoff (300ms / 800ms / 1500ms).
- Detect `Failed to fetch dynamically imported module` specifically and force one cache-busting reload (append `?v=ts` once) before giving up.
- Reset the `__chunk_reload__` flag on successful load so future stale deploys can recover again.

### 4. Verify all key routes load
After the fixes, manually navigate via the browser tool to confirm rendering:
- `/` (homepage)
- `/guides/differential-equation` (the heavy guide)
- `/calculators`, `/solvers`, `/examples`, `/tutorials`, `/solve` (hubs)
- One dynamic page each: `/calculators/anti-derivative-calculator`, `/solvers/first-order-ode-solver`, `/tutorials/separation-of-variables`
- A 404: `/this-does-not-exist`

Capture console + network for each; fix any new errors that surface.

### 5. Guide page perf (only if still slow)
- Add `loading="lazy"` + `decoding="async"` to the 4 hero `<img>` tags in `DifferentialEquationGuidePage.tsx` (only the first stays eager).
- No content changes.

## Files to edit
- `src/App.tsx` — improved retry, ErrorBoundary
- `src/components/templates/PageTemplate.tsx` — defensive lazy wrappers
- `src/components/calculator/MethodExplanation.tsx` — wrap export in `forwardRef`
- `src/components/calculator/VerificationBlock.tsx` — wrap export in `forwardRef`
- `src/components/ErrorBoundary.tsx` — new file
- `src/pages/guides/DifferentialEquationGuidePage.tsx` — image loading attrs (if needed)

## Out of scope
- Vercel deployment protection (must be disabled in Vercel dashboard — code can't fix that).
- Adsterra production behavior (already host-gated correctly).
