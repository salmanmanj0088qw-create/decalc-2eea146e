export interface ValidationResult {
  valid: boolean;
  error?: string;
  suggestion?: string;
}

export function validateMathInput(input: string): ValidationResult {
  const trimmed = input.trim();
  if (!trimmed) return { valid: false, error: "Please enter an equation or expression." };
  if (trimmed.length > 500) return { valid: false, error: "Input too long. Please simplify your expression." };

  // Check for unmatched parentheses
  let depth = 0;
  for (const ch of trimmed) {
    if (ch === '(' || ch === '[') depth++;
    if (ch === ')' || ch === ']') depth--;
    if (depth < 0) return { valid: false, error: "Unmatched closing parenthesis.", suggestion: "Check your parentheses." };
  }
  if (depth > 0) return { valid: false, error: `Missing ${depth} closing parenthes${depth > 1 ? 'es' : 'is'}.`, suggestion: `Add ${depth} closing ')' to your expression.` };

  // Check for empty parentheses
  if (/\(\s*\)/.test(trimmed)) return { valid: false, error: "Empty parentheses detected.", suggestion: "Put an expression inside the parentheses." };

  // Check for consecutive operators
  if (/[+\-*/^]{3,}/.test(trimmed.replace(/\s/g, ''))) return { valid: false, error: "Too many consecutive operators.", suggestion: "Check for typos in your expression." };

  // Check for invalid characters
  const invalidChars = trimmed.match(/[^a-zA-Z0-9+\-*/^().=,;|!%\s∫∂∑∏→∞²³⁴⁵⁶⁷⁸⁹⁰¹αβγσμφψτληεδρν_'{}\[\]≤≥≠÷×·−–]/g);
  if (invalidChars) {
    const unique = [...new Set(invalidChars)].join(', ');
    return { valid: false, error: `Unsupported character(s): ${unique}`, suggestion: "Use standard math notation." };
  }

  // Check for division by zero patterns
  if (/\/\s*0(?!\d)/.test(trimmed)) return { valid: false, error: "Division by zero detected.", suggestion: "Check your denominator." };

  return { valid: true };
}
