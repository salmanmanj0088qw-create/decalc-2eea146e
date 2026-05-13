import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  parse,
  determinant,
  inverse,
  transpose,
  rank,
  trace,
  eigenvalues,
  characteristicPolynomial,
  solveLinearSystem,
  type Matrix,
} from "@/lib/linearAlgebraEngine";

const fmt = (x: number) => (Math.abs(x) < 1e-10 ? "0" : Number(x.toFixed(6)).toString());

const MatrixDisplay = ({ M }: { M: Matrix }) => (
  <div className="font-mono text-sm overflow-auto">
    <table>
      <tbody>
        {M.map((row, i) => (
          <tr key={i}>
            {row.map((v, j) => (
              <td key={j} className="px-3 py-1 text-right">{fmt(v)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Safe = ({ render }: { render: () => React.ReactNode }) => {
  try {
    return <>{render()}</>;
  } catch (e) {
    return <span className="text-destructive text-sm">{(e as Error).message}</span>;
  }
};

export default function LinearAlgebraCalculatorPage() {
  const [matrixInput, setMatrixInput] = useState("4,7;2,6");
  const [bInput, setBInput] = useState("5,10");
  const [systemA, setSystemA] = useState("2,1;1,3");

  const A = useMemo<Matrix | null>(() => {
    try { return parse(matrixInput); } catch { return null; }
  }, [matrixInput]);

  const SA = useMemo<Matrix | null>(() => {
    try { return parse(systemA); } catch { return null; }
  }, [systemA]);

  const b = useMemo<number[] | null>(() => {
    try {
      return bInput.split(/[,\s]+/).filter(Boolean).map(Number);
    } catch { return null; }
  }, [bInput]);

  const isSquare = A && A.length === A[0]?.length;

  return (
    <>
      <Helmet>
        <title>Linear Algebra Calculator — Determinant, Inverse, Eigenvalues</title>
        <meta name="description" content="Free linear algebra calculator: determinant, inverse, transpose, rank, trace, eigenvalues, characteristic polynomial, and linear system solver. Exact step-ready results." />
        <link rel="canonical" href="https://www.diffcalculator.com/calculators/linear-algebra-calculator" />
      </Helmet>
      <SiteHeader />
      <main className="container mx-auto max-w-5xl px-4 py-8 space-y-8">
        <header>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Linear Algebra Calculator</h1>
          <p className="text-muted-foreground">
            Determinant, inverse, transpose, rank, trace, eigenvalues, and linear systems —
            all computed deterministically with exact numeric routines.
          </p>
        </header>

        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Matrix Operations</h2>
          <div>
            <Label htmlFor="matrix">Matrix A (rows separated by <code>;</code>, entries by <code>,</code>)</Label>
            <Textarea
              id="matrix"
              value={matrixInput}
              onChange={(e) => setMatrixInput(e.target.value)}
              rows={4}
              className="font-mono"
            />
          </div>

          {A && (
            <div className="grid md:grid-cols-2 gap-4">
              <Card className="p-4">
                <h3 className="font-semibold mb-2">A</h3>
                <MatrixDisplay M={A} />
              </Card>
              <Card className="p-4">
                <h3 className="font-semibold mb-2">Aᵀ (Transpose)</h3>
                <Safe render={() => <MatrixDisplay M={transpose(A)} />} />
              </Card>
              <Card className="p-4">
                <h3 className="font-semibold mb-2">Rank</h3>
                <p className="font-mono">{rank(A)}</p>
              </Card>
              {isSquare && (
                <>
                  <Card className="p-4">
                    <h3 className="font-semibold mb-2">Determinant</h3>
                    <Safe render={() => <p className="font-mono">{fmt(determinant(A))}</p>} />
                  </Card>
                  <Card className="p-4">
                    <h3 className="font-semibold mb-2">Trace</h3>
                    <p className="font-mono">{fmt(trace(A))}</p>
                  </Card>
                  <Card className="p-4">
                    <h3 className="font-semibold mb-2">Inverse A⁻¹</h3>
                    <Safe render={() => <MatrixDisplay M={inverse(A)} />} />
                  </Card>
                  <Card className="p-4">
                    <h3 className="font-semibold mb-2">Eigenvalues</h3>
                    <Safe render={() => (
                      <p className="font-mono">{eigenvalues(A).map(fmt).join(", ")}</p>
                    )} />
                  </Card>
                  <Card className="p-4 md:col-span-2">
                    <h3 className="font-semibold mb-2">Characteristic Polynomial</h3>
                    <Safe render={() => <p className="font-mono">{characteristicPolynomial(A)} = 0</p>} />
                  </Card>
                </>
              )}
            </div>
          )}
        </Card>

        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Linear System Solver (Ax = b)</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="sysA">Coefficient Matrix A</Label>
              <Textarea
                id="sysA"
                value={systemA}
                onChange={(e) => setSystemA(e.target.value)}
                rows={3}
                className="font-mono"
              />
            </div>
            <div>
              <Label htmlFor="bvec">Vector b (comma-separated)</Label>
              <Input
                id="bvec"
                value={bInput}
                onChange={(e) => setBInput(e.target.value)}
                className="font-mono"
              />
            </div>
          </div>
          {SA && b && (
            <Card className="p-4">
              <h3 className="font-semibold mb-2">Solution x</h3>
              <Safe render={() => (
                <p className="font-mono">
                  {solveLinearSystem(SA, b).map((v, i) => `x${i + 1} = ${fmt(v)}`).join(",  ")}
                </p>
              )} />
            </Card>
          )}
        </Card>

        <Card className="p-6 prose prose-sm max-w-none">
          <h2>About This Calculator</h2>
          <p>
            This linear algebra calculator computes the standard suite of matrix invariants
            (determinant, trace, rank), structural transformations (transpose, inverse), and
            spectral data (eigenvalues, characteristic polynomial) using deterministic numeric
            routines — no AI approximation. Eigenvalues are computed via the QR algorithm
            (mathjs <code>eigs</code>), the determinant via LU decomposition, and the linear
            system via LU solve.
          </p>
        </Card>
      </main>
      <SiteFooter />
    </>
  );
}
