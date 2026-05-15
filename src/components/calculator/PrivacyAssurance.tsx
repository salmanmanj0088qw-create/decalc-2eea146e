/**
 * PrivacyAssurance.tsx
 *
 * Inline trust microcopy shown next to the math input. Communicates
 * the client-side CAS architecture honestly: equations are processed
 * locally in the browser and never sent to or stored on our servers.
 * Strengthens Trustworthiness signal for E-E-A-T.
 */

import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const PrivacyAssurance = () => (
  <div
    className="flex items-start gap-1.5 text-[11px] text-muted-foreground mt-1.5"
    aria-label="Privacy assurance"
  >
    <ShieldCheck className="h-3 w-3 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
    <p className="leading-snug">
      Your equation is solved <strong className="text-foreground font-medium">in your browser</strong> — nothing is sent to or stored on our servers.{" "}
      <Link to="/methodology" className="text-primary hover:underline">
        How it works
      </Link>
      .
    </p>
  </div>
);

export default PrivacyAssurance;
