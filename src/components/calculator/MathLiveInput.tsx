import { useEffect, useRef } from "react";
import "mathlive";
import { convertLatexToAsciiMath } from "mathlive";

// Tell TS about the <math-field> custom element
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "math-field": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & { [key: string]: any },
        HTMLElement
      >;
    }
  }
}

interface Props {
  value: string;
  onChange: (plain: string) => void;
  onEnter?: () => void;
  placeholder?: string;
  hasError?: boolean;
}

/**
 * WYSIWYG math editor backed by MathLive. Internally stores LaTeX,
 * but emits a plain-text ASCII expression to keep parity with the
 * existing solver pipeline. Renders fractions, integrals, primes,
 * subscripts as the user types.
 */
const MathLiveInput = ({ value, onChange, onEnter, placeholder, hasError }: Props) => {
  const ref = useRef<any>(null);
  const lastEmitted = useRef<string>("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Configure the field after upgrade
    const configure = () => {
      try {
        el.smartMode = true;
        el.smartFence = true;
        el.mathVirtualKeyboardPolicy = "manual";
      } catch {}
    };
    if (customElements.get("math-field")) configure();
    else customElements.whenDefined("math-field").then(configure);

    const handleInput = () => {
      const latex: string = el.getValue?.("latex") ?? "";
      let plain = "";
      try {
        plain = convertLatexToAsciiMath(latex) || "";
      } catch {
        plain = latex;
      }
      // Light cleanup so the existing parser is happy
      plain = plain
        .replace(/\*\*/g, "^")
        .replace(/\s+/g, " ")
        .trim();
      lastEmitted.current = plain;
      onChange(plain);
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" && onEnter) {
        e.preventDefault();
        onEnter();
      }
    };

    el.addEventListener("input", handleInput);
    el.addEventListener("keydown", handleKey);
    return () => {
      el.removeEventListener("input", handleInput);
      el.removeEventListener("keydown", handleKey);
    };
  }, [onChange, onEnter]);

  // Sync external value -> field (e.g. example button, history)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (value === lastEmitted.current) return;
    const apply = () => {
      try {
        el.setValue?.(value ?? "", { format: "ascii-math", suppressChangeNotifications: true });
      } catch {
        try { el.value = value ?? ""; } catch {}
      }
    };
    if (customElements.get("math-field")) apply();
    else customElements.whenDefined("math-field").then(apply);
  }, [value]);

  return (
    <math-field
      ref={ref}
      style={{
        flex: 1,
        minHeight: "3.5rem",
        padding: "0.5rem 1rem",
        borderRadius: "0.5rem",
        border: `1px solid hsl(var(--${hasError ? "destructive" : "input"}))`,
        background: "hsl(var(--background))",
        fontSize: "1.125rem",
        outline: "none",
      }}
      aria-label="Visual math editor"
      placeholder={placeholder}
    />
  );
};

export default MathLiveInput;
