/**
 * KaTeX Math Display Component
 * Renders LaTeX math expressions with proper typesetting.
 */
import { useEffect, useRef, memo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathDisplayProps {
  /** LaTeX expression to render */
  tex?: string;
  /** Plain math text to auto-convert */
  math?: string;
  /** Display mode (block) vs inline */
  display?: boolean;
  /** Additional CSS class */
  className?: string;
}

/**
 * Convert common math notation to LaTeX
 */
function mathToLatex(text: string): string {
  return text
    // Fractions: a/b → \frac{a}{b}
    .replace(/(\d+)\/(\d+)/g, '\\frac{$1}{$2}')
    // Powers: x^2 → x^{2}, x^(2x) → x^{2x}
    .replace(/\^(\d+)/g, '^{$1}')
    .replace(/\^\(([^)]+)\)/g, '^{$1}')
    // Square root
    .replace(/√\(([^)]+)\)/g, '\\sqrt{$1}')
    .replace(/√(\w+)/g, '\\sqrt{$1}')
    .replace(/sqrt\(([^)]+)\)/g, '\\sqrt{$1}')
    // Greek letters
    .replace(/\bpi\b/g, '\\pi')
    .replace(/\balpha\b/g, '\\alpha')
    .replace(/\bbeta\b/g, '\\beta')
    // Operators
    .replace(/\*/g, '\\cdot ')
    .replace(/±/g, '\\pm ')
    .replace(/∞/g, '\\infty')
    .replace(/≥/g, '\\geq ')
    .replace(/≤/g, '\\leq ')
    .replace(/≠/g, '\\neq ')
    // Integrals and derivatives
    .replace(/∫/g, '\\int ')
    .replace(/∂/g, '\\partial ')
    // Functions
    .replace(/\bsin\b/g, '\\sin')
    .replace(/\bcos\b/g, '\\cos')
    .replace(/\btan\b/g, '\\tan')
    .replace(/\bln\b/g, '\\ln')
    .replace(/\blog\b/g, '\\log')
    .replace(/\bsec\b/g, '\\sec')
    .replace(/\bcsc\b/g, '\\csc')
    .replace(/\bcot\b/g, '\\cot')
    .replace(/\barctan\b/g, '\\arctan')
    .replace(/\barcsin\b/g, '\\arcsin')
    .replace(/\barccos\b/g, '\\arccos')
    // Subscripts
    .replace(/([a-zA-Z])_(\d)/g, '$1_{$2}')
    // Clean up double backslashes from repeated processing
    .replace(/\\\\/g, '\\');
}

const MathDisplay = memo(({ tex, math: mathText, display = false, className = '' }: MathDisplayProps) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const latex = tex || (mathText ? mathToLatex(mathText) : '');
    if (!latex) return;

    try {
      katex.render(latex, containerRef.current, {
        displayMode: display,
        throwOnError: false,
        errorColor: 'hsl(var(--destructive))',
        strict: false,
        trust: true,
      });
    } catch {
      // Fallback: just show the text
      containerRef.current.textContent = tex || mathText || '';
    }
  }, [tex, mathText, display]);

  return (
    <span
      ref={containerRef}
      className={`math-display ${display ? 'block text-center my-2' : 'inline'} ${className}`}
    />
  );
});

MathDisplay.displayName = 'MathDisplay';

export default MathDisplay;

/**
 * Inline math component for use in text
 */
export const InlineMath = memo(({ children, className }: { children: string; className?: string }) => (
  <MathDisplay math={children} className={className} />
));

InlineMath.displayName = 'InlineMath';

/**
 * Block/display math component
 */
export const BlockMath = memo(({ children, className }: { children: string; className?: string }) => (
  <MathDisplay math={children} display className={className} />
));

BlockMath.displayName = 'BlockMath';
