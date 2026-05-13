/**
 * Linear Algebra Engine — deterministic, no AI.
 * Uses mathjs for exact/numeric matrix operations.
 */
import { create, all } from "mathjs";

const math = create(all, {});

export type Matrix = number[][];

function parseMatrix(input: string): Matrix {
  // Accept rows separated by ; or newline, entries by , or whitespace
  const rows = input
    .trim()
    .split(/[;\n]+/)
    .map((r) => r.trim())
    .filter(Boolean);
  const m = rows.map((r) =>
    r
      .replace(/[\[\]]/g, "")
      .split(/[,\s]+/)
      .filter(Boolean)
      .map((x) => Number(x)),
  );
  const cols = m[0]?.length ?? 0;
  if (!m.every((r) => r.length === cols)) {
    throw new Error("All rows must have the same number of columns.");
  }
  if (m.flat().some((x) => !Number.isFinite(x))) {
    throw new Error("Matrix contains non-numeric entries.");
  }
  return m;
}

export const parse = parseMatrix;

export function determinant(A: Matrix): number {
  return Number(math.det(A));
}

export function inverse(A: Matrix): Matrix {
  const inv = math.inv(A) as unknown as number[][];
  return inv.map((r) => r.map((v) => Number(v)));
}

export function transpose(A: Matrix): Matrix {
  return (math.transpose(A) as unknown as number[][]).map((r) =>
    r.map((v) => Number(v)),
  );
}

export function multiply(A: Matrix, B: Matrix): Matrix {
  return (math.multiply(A, B) as unknown as number[][]).map((r) =>
    r.map((v) => Number(v)),
  );
}

export function rank(A: Matrix): number {
  // Gaussian elimination, count nonzero pivots.
  const m = A.map((r) => r.slice());
  const rows = m.length;
  const cols = m[0]?.length ?? 0;
  let r = 0;
  const eps = 1e-10;
  for (let c = 0; c < cols && r < rows; c++) {
    let pivot = r;
    for (let i = r + 1; i < rows; i++) {
      if (Math.abs(m[i][c]) > Math.abs(m[pivot][c])) pivot = i;
    }
    if (Math.abs(m[pivot][c]) < eps) continue;
    [m[r], m[pivot]] = [m[pivot], m[r]];
    for (let i = r + 1; i < rows; i++) {
      const f = m[i][c] / m[r][c];
      for (let j = c; j < cols; j++) m[i][j] -= f * m[r][j];
    }
    r++;
  }
  return r;
}

export function trace(A: Matrix): number {
  if (A.length !== (A[0]?.length ?? 0)) throw new Error("Matrix must be square.");
  return A.reduce((s, row, i) => s + row[i], 0);
}

export function eigenvalues(A: Matrix): number[] {
  // mathjs eigs returns { values, vectors }
  const result = math.eigs(A) as { values: number[] | { toArray: () => number[] } };
  const vals = Array.isArray(result.values)
    ? result.values
    : (result.values as { toArray: () => number[] }).toArray();
  return vals.map((v) => Number(v));
}

export function characteristicPolynomial(A: Matrix): string {
  // For 2x2 / 3x3, return symbolic characteristic polynomial coefficients
  const n = A.length;
  if (n !== A[0]?.length) throw new Error("Matrix must be square.");
  if (n === 2) {
    const tr = trace(A);
    const det = determinant(A);
    return `λ² - ${tr.toFixed(4)}λ + ${det.toFixed(4)}`;
  }
  if (n === 3) {
    const tr = trace(A);
    const det = determinant(A);
    // sum of 2x2 principal minors
    const m00 = A[1][1] * A[2][2] - A[1][2] * A[2][1];
    const m11 = A[0][0] * A[2][2] - A[0][2] * A[2][0];
    const m22 = A[0][0] * A[1][1] - A[0][1] * A[1][0];
    const c1 = m00 + m11 + m22;
    return `-λ³ + ${tr.toFixed(4)}λ² - ${c1.toFixed(4)}λ + ${det.toFixed(4)}`;
  }
  return `(use eigenvalues directly for n > 3)`;
}

export function solveLinearSystem(A: Matrix, b: number[]): number[] {
  const x = math.lusolve(A, b) as unknown as number[][];
  return x.map((r) => Number(r[0]));
}
