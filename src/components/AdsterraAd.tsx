import { useEffect, useRef } from "react";

/**
 * Adsterra ad slot.
 *
 * Loads the Adsterra script into its own container. We render a small
 * reserved space (min-height) so the layout never jumps and the ad never
 * overlaps the tool or content on desktop or mobile. If the network/ad
 * fails to load, the space stays empty and visually unobtrusive.
 *
 * Three placements on the home page (top, above tool, below tool) give
 * each visitor ~3 impressions per session without covering UI.
 */
interface AdsterraAdProps {
  /** Unique label only used as React key / aria-label. */
  slot: string;
  /** Tailwind classes for outer wrapper (margins etc.). */
  className?: string;
}

const ADSTERRA_SRC =
  "https://pl29301606.effectivecpmnetwork.com/e1/9a/ec/e19aeccbec7ce5e8848f80d584821767.js";

export default function AdsterraAd({ slot, className = "" }: AdsterraAdProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    // Avoid double-injection on hot-reload / re-mount.
    if (container.dataset.loaded === "1") return;
    container.dataset.loaded = "1";

    const s = document.createElement("script");
    s.src = ADSTERRA_SRC;
    s.async = true;
    s.referrerPolicy = "no-referrer-when-downgrade";
    container.appendChild(s);
  }, []);

  return (
    <div
      className={`w-full flex justify-center my-4 ${className}`}
      aria-label={`advertisement-${slot}`}
    >
      <div
        ref={ref}
        className="w-full max-w-[728px] min-h-[90px] overflow-hidden"
        style={{ contain: "layout paint" }}
      />
    </div>
  );
}
