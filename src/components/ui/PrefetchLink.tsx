/**
 * PrefetchLink.tsx
 *
 * Wraps react-router's <Link> and triggers a low-priority prefetch of the
 * destination route's lazy chunk on hover/focus. Because every route in
 * App.tsx is `React.lazy(() => import("..."))`, simply touching the import
 * function early causes Vite to fetch the JS chunk in the background —
 * making the next navigation feel instant.
 *
 * We import the route map lazily on first hover to avoid bloating the
 * initial bundle, and de-duplicate prefetch attempts via an in-memory set.
 */

import { forwardRef, useCallback, ComponentProps } from "react";
import { Link } from "react-router-dom";

const prefetched = new Set<string>();

/**
 * Map of canonical path prefixes → dynamic-import functions for the
 * page chunks. Keep in sync with App.tsx's lazy() calls.
 */
const ROUTE_PREFETCHERS: { match: (href: string) => boolean; load: () => Promise<unknown> }[] = [
  { match: (h) => h.startsWith("/calculators/"), load: () => import("@/components/DynamicPageRenderer") },
  { match: (h) => h.startsWith("/solvers/"), load: () => import("@/components/DynamicPageRenderer") },
  { match: (h) => h.startsWith("/examples/"), load: () => import("@/components/DynamicPageRenderer") },
  { match: (h) => h.startsWith("/tutorials/"), load: () => import("@/components/DynamicPageRenderer") },
  { match: (h) => h.startsWith("/methods/"), load: () => import("@/components/DynamicPageRenderer") },
  { match: (h) => h.startsWith("/solve/"), load: () => import("@/components/DynamicPageRenderer") },
  { match: (h) => h === "/calculators" || h === "/solvers" || h === "/examples" || h === "/tutorials" || h === "/solve", load: () => import("@/components/DynamicPageRenderer") },
  { match: (h) => h === "/author", load: () => import("@/pages/AuthorPage") },
];

function prefetch(href: string) {
  if (prefetched.has(href)) return;
  prefetched.add(href);
  const hit = ROUTE_PREFETCHERS.find((r) => r.match(href));
  if (!hit) return;
  // Fire and forget — never block UI on prefetch errors.
  hit.load().catch(() => {
    prefetched.delete(href);
  });
}

type PrefetchLinkProps = ComponentProps<typeof Link>;

const PrefetchLink = forwardRef<HTMLAnchorElement, PrefetchLinkProps>(
  ({ to, onMouseEnter, onFocus, ...props }, ref) => {
    const handleEnter = useCallback(
      (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (typeof to === "string") prefetch(to);
        onMouseEnter?.(e);
      },
      [to, onMouseEnter]
    );
    const handleFocus = useCallback(
      (e: React.FocusEvent<HTMLAnchorElement>) => {
        if (typeof to === "string") prefetch(to);
        onFocus?.(e);
      },
      [to, onFocus]
    );
    return <Link ref={ref} to={to} onMouseEnter={handleEnter} onFocus={handleFocus} {...props} />;
  }
);

PrefetchLink.displayName = "PrefetchLink";

export default PrefetchLink;
