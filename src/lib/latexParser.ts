/**
 * LaTeX Input Parser
 * Converts pasted LaTeX expressions into plain math notation the solver understands.
 * Handles \frac, \sqrt, \int, \sum, \partial, trig, Greek, and more.
 */

/**
 * Detect if input contains LaTeX commands
 */
export function containsLatex(input: string): boolean {
  return /\\(frac|sqrt|int|sum|partial|sin|cos|tan|ln|log|exp|alpha|beta|gamma|pi|infty|cdot|times|left|right|begin|end|mathrm|operatorname|dfrac|tfrac|text|over|displaystyle|lim)/.test(input);
}

/**
 * Parse LaTeX input to plain math notation
 */
export function parseLatexToMath(input: string): { result: string; wasLatex: boolean; transformations: string[] } {
  if (!containsLatex(input)) {
    return { result: input, wasLatex: false, transformations: [] };
  }

  const transformations: string[] = [];
  let s = input;

  // Remove display wrappers: $...$, $$...$$, \[...\], \(...\)
  s = s.replace(/^\$\$(.*)\$\$$/s, '$1');
  s = s.replace(/^\$(.*)\$$/s, '$1');
  s = s.replace(/^\\\[(.*)\\\]$/s, '$1');
  s = s.replace(/^\\\((.*)\\\)$/s, '$1');

  // \displaystyle, \textstyle
  s = s.replace(/\\displaystyle\s*/g, '');
  s = s.replace(/\\textstyle\s*/g, '');

  // Spacing commands
  s = s.replace(/\\[,;:!]\s?/g, ' ');
  s = s.replace(/\\quad\s?/g, ' ');
  s = s.replace(/\\qquad\s?/g, ' ');
  s = s.replace(/\\hspace\{[^}]*\}/g, ' ');

  // \left, \right delimiters
  s = s.replace(/\\left\s*/g, '');
  s = s.replace(/\\right\s*/g, '');
  s = s.replace(/\\bigg?\s*/g, '');
  s = s.replace(/\\Bigg?\s*/g, '');

  // Nested \frac — handle deepest first (up to 5 levels)
  for (let i = 0; i < 5; i++) {
    const before = s;
    s = s.replace(/\\(?:d|t)?frac\{([^{}]*)}\{([^{}]*)}/g, '($1)/($2)');
    if (s !== before) transformations.push('Converted \\frac to division');
    else break;
  }

  // \over (TeX fraction): {a \over b} → (a)/(b)
  s = s.replace(/\{([^{}]+)\\over\s*([^{}]+)\}/g, '($1)/($2)');

  // \sqrt[n]{x} → (x)^(1/n)
  const sqrtNBefore = s;
  s = s.replace(/\\sqrt\[([^\]]*)\]\{([^{}]*)}/g, '($2)^(1/$1)');
  if (s !== sqrtNBefore) transformations.push('Converted nth root');

  // Nested \sqrt{...}
  for (let i = 0; i < 3; i++) {
    const before = s;
    s = s.replace(/\\sqrt\{([^{}]*)}/g, 'sqrt($1)');
    if (s !== before) transformations.push('Converted \\sqrt');
    else break;
  }

  // Derivatives: \frac{dy}{dx}, \frac{d^2y}{dx^2}, \frac{\partial f}{\partial x}
  s = s.replace(/\(d\^?(\d?)y\)\/\(dx\^?(\d?)\)/g, (_m, n1) => {
    const order = parseInt(n1) || 1;
    return "y" + "'".repeat(order);
  });
  s = s.replace(/\(∂([a-zA-Z]?)\)\/\(∂([a-zA-Z])\)/g, '∂/∂$2');

  // Integrals: \int, \int_{a}^{b}
  s = s.replace(/\\int_\{([^}]*)}\^\{([^}]*)}\s*/g, '∫[$1,$2] ');
  s = s.replace(/\\int\s*/g, '∫');
  if (/∫/.test(s) && !transformations.includes('Converted integral')) {
    transformations.push('Converted integral notation');
  }

  // Summation: \sum_{i=a}^{b}
  s = s.replace(/\\sum_\{([^}]*)}\^\{([^}]*)}\s*/g, 'Σ[$1,$2] ');
  s = s.replace(/\\sum\s*/g, 'Σ');

  // Limits: \lim_{x \to a}
  s = s.replace(/\\lim_\{([a-zA-Z])\s*\\to\s*([^}]*)}\s*/g, 'limit $1→$2 ');
  s = s.replace(/\\lim\s*/g, 'limit ');

  // Partial derivative
  s = s.replace(/\\partial\s*/g, '∂');

  // Trig and common functions
  const fnNames = ['sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'arcsin', 'arccos', 'arctan',
    'sinh', 'cosh', 'tanh', 'coth', 'sech', 'csch', 'ln', 'log', 'exp', 'det', 'lim'];
  for (const fn of fnNames) {
    const re = new RegExp(`\\\\${fn}\\b`, 'g');
    s = s.replace(re, fn);
  }
  // \operatorname{...}
  s = s.replace(/\\operatorname\{([^}]*)}/g, '$1');
  s = s.replace(/\\mathrm\{([^}]*)}/g, '$1');
  s = s.replace(/\\text\{([^}]*)}/g, '$1');

  // Operators
  s = s.replace(/\\cdot\s*/g, '*');
  s = s.replace(/\\times\s*/g, '*');
  s = s.replace(/\\div\s*/g, '/');
  s = s.replace(/\\pm\s*/g, '±');
  s = s.replace(/\\mp\s*/g, '∓');
  s = s.replace(/\\leq?\s*/g, '≤');
  s = s.replace(/\\geq?\s*/g, '≥');
  s = s.replace(/\\neq\s*/g, '≠');
  s = s.replace(/\\to\s*/g, '→');
  s = s.replace(/\\rightarrow\s*/g, '→');
  s = s.replace(/\\infty/g, '∞');

  // Greek letters
  const greekMap: Record<string, string> = {
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
    zeta: 'ζ', eta: 'η', theta: 'θ', iota: 'ι', kappa: 'κ',
    lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π',
    rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ', phi: 'φ',
    chi: 'χ', psi: 'ψ', omega: 'ω',
  };
  for (const [name, sym] of Object.entries(greekMap)) {
    s = s.replace(new RegExp(`\\\\${name}\\b`, 'g'), sym);
  }

  // Exponents: ^{...} → ^(...)
  for (let i = 0; i < 5; i++) {
    const before = s;
    s = s.replace(/\^\{([^{}]*)}/g, '^($1)');
    if (s === before) break;
  }

  // Subscripts: _{...} → _...
  for (let i = 0; i < 3; i++) {
    const before = s;
    s = s.replace(/_\{([^{}]*)}/g, '_$1');
    if (s === before) break;
  }

  // Remove remaining braces (LaTeX grouping)
  if (!/[LZ]\s*\{/.test(s)) {
    s = s.replace(/[{}]/g, '');
  }

  // Remove stray backslashes
  s = s.replace(/\\/g, '');

  // Collapse whitespace
  s = s.replace(/\s+/g, ' ').trim();

  if (transformations.length === 0 && s !== input) {
    transformations.push('Cleaned LaTeX formatting');
  }

  return { result: s, wasLatex: true, transformations };
}
