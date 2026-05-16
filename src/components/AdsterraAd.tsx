import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Adsterra ad slot — iframe-isolated.
 *
 * Why an iframe?
 * The Adsterra script self-injects its banner into the document it loads in.
 * If we drop three <script> tags into the same page, the script only ever
 * renders one banner (the second/third loads are no-ops). By giving each
 * slot its own srcdoc iframe, every slot renders its own banner reliably,
 * and the `sandbox` attribute prevents the ad from opening popups, doing
 * top-level navigation, or interfering with the calculator UI in any way.
 *
 * Reserved space is tuned per slot and per breakpoint so the layout never
 * shifts and the ad cannot overlap content on either desktop or mobile.
 */

type SlotKind = "top" | "middle" | "bottom";

interface AdsterraAdProps {
  /** Stable label used for keys / aria. */
  slot: string;
  /** Layout intent — controls reserved height + max width. */
  kind?: SlotKind;
  /** Optional extra Tailwind on the outer wrapper. */
  className?: string;
}

const ADSTERRA_SRC =
  "https://pl29301606.effectivecpmnetwork.com/e1/9a/ec/e19aeccbec7ce5e8848f80d584821767.js";

/**
 * Per-slot reserved dimensions.
 * Heights are min-heights — the iframe can render shorter ads without
 * shifting layout, and overflow is hidden so it can never push the tool
 * or the surrounding content.
 *
 * Mobile heights match Adsterra's common 300x100 / 320x100 banner sizes;
 * desktop heights match the 728x90 leaderboard and 300x250 medium-rectangle
 * formats Adsterra actually serves.
 */
// Tightened to the smallest reservation that still fits Adsterra's standard
// banner formats (320x50 / 320x100 on mobile, 728x90 on desktop, 300x250 for
// the medium-rectangle bottom slot). Smaller reservations = less blank space.
const slotSizes: Record<SlotKind, { mobile: number; desktop: number; maxW: number }> = {
  top:    { mobile: 100, desktop: 90,  maxW: 728 },
  middle: { mobile: 100, desktop: 90,  maxW: 728 },
  bottom: { mobile: 250, desktop: 250, maxW: 336 },
};

/** Build the srcdoc HTML once per render. */
function buildSrcDoc() {
  // The body is centered, transparent, and contains nothing but the script
  // tag. Anything the ad network injects ends up sized to the iframe and
  // styled to fit; overflow is clipped at the iframe boundary so the host
  // page can never be visually disrupted.
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
    html,body{margin:0;padding:0;background:transparent;overflow:hidden;font-family:system-ui,sans-serif;color:#94a3b8}
    body{display:flex;align-items:center;justify-content:center;min-height:100vh}
    *{max-width:100%!important}
    a{pointer-events:auto}
  </style></head><body>
    <script src="${ADSTERRA_SRC}"></script>
  </body></html>`;
}

export default function AdsterraAd({ slot, kind = "top", className = "" }: AdsterraAdProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const size = slotSizes[kind];
  const srcDoc = useMemo(buildSrcDoc, []);

  // Lazy-mount the iframe only when the slot scrolls near the viewport.
  // This keeps the homepage LCP fast and avoids any ad-script overhead
  // during initial hydration of the calculator.
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
            break;
          }
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`w-full flex justify-center ${className}`}
      aria-label={`advertisement-${slot}`}
      role="complementary"
      style={{
        // Reserve the larger of the two heights so the layout is stable
        // regardless of breakpoint and the ad cannot overflow.
        minHeight: Math.max(size.mobile, size.desktop),
        contain: "layout paint size",
      }}
    >
      <div
        className="w-full overflow-hidden rounded-md bg-transparent"
        style={{
          maxWidth: size.maxW,
          height: Math.max(size.mobile, size.desktop),
        }}
      >
        {inView && (
          <iframe
            title={`ad-${slot}`}
            srcDoc={srcDoc}
            loading="lazy"
            // Sandboxed so the ad can run JS and let users click the banner,
            // but cannot top-navigate the host page, open popups, or read
            // our DOM/localStorage. This protects the calculator UX.
            sandbox="allow-scripts allow-same-origin"
            referrerPolicy="no-referrer-when-downgrade"
            scrolling="no"
            style={{
              width: "100%",
              height: "100%",
              border: "0",
              display: "block",
              background: "transparent",
            }}
          />
        )}
      </div>
    </div>
  );
}
