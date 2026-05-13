import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "diffcalc_cookie_consent_v1";

type ConsentValue = "accepted" | "rejected";

function readConsent(): ConsentValue | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "accepted" || v === "rejected" ? v : null;
  } catch {
    return null;
  }
}

function writeConsent(v: ConsentValue): void {
  try {
    localStorage.setItem(STORAGE_KEY, v);
    // Notify any listeners (e.g. ad loader, analytics) of consent change
    window.dispatchEvent(new CustomEvent("cookie-consent-changed", { detail: v }));
  } catch {
    /* ignore */
  }
}

const CookieConsentBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Defer mount to avoid blocking first paint / LCP
    const t = window.setTimeout(() => {
      if (!readConsent()) setVisible(true);
    }, 1200);

    const onOpen = () => setVisible(true);
    window.addEventListener("open-cookie-settings", onOpen);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("open-cookie-settings", onOpen);
    };
  }, []);

  if (!visible) return null;

  const handle = (v: ConsentValue) => {
    writeConsent(v);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[100] p-3 sm:p-4"
    >
      <div className="mx-auto max-w-4xl rounded-xl border border-border bg-surface-elevated/95 backdrop-blur shadow-lg p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-foreground/90 leading-relaxed">
            We use cookies for site functionality, analytics, and personalized ads
            (including Google AdSense). You can accept all, reject non-essential
            cookies, or read our{" "}
            <Link to="/privacy-policy" className="underline hover:text-primary">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="flex flex-wrap gap-2 sm:flex-nowrap sm:shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handle("rejected")}
              className="flex-1 sm:flex-none"
            >
              Reject
            </Button>
            <Button
              size="sm"
              onClick={() => handle("accepted")}
              className="flex-1 sm:flex-none"
            >
              Accept all
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsentBanner;
