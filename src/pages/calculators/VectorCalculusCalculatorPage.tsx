import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  gradient,
  divergence,
  curl,
  laplacian,
  hessian,
  jacobian,
  isConservative,
} from "@/lib/vectorCalculusEngine";

export default function VectorCalculusCalculatorPage() {
  const [scalar, setScalar] = useState("x^2 + y^2 + z^2");
  const [P, setP] = useState("-y");
  const [Q, setQ] = useState("x");
  const [R, setR] = useState("0");

  const grad = useMemo(() => gradient(scalar), [scalar]);
  const lap = useMemo(() => laplacian(scalar), [scalar]);
  const hess = useMemo(() => hessian(scalar), [scalar]);

  const F = { P, Q, R };
  const div = useMemo(() => divergence(F), [P, Q, R]);
  const cur = useMemo(() => curl(F), [P, Q, R]);
  const jac = useMemo(() => jacobian(F), [P, Q, R]);
  const conservative = useMemo(() => isConservative(F), [P, Q, R]);

  return (
    <>
      <Helmet>
        <title>Vector Calculus Calculator — Gradient, Divergence, Curl</title>
        <meta
          name="description"
          content="Compute gradient, divergence, curl, Laplacian, Jacobian, and Hessian symbolically. Free vector calculus calculator with exact answers."
        />
        <link rel="canonical" href="https://www.diffcalculator.com/calculators/vector-calculus-calculator" />
      </Helmet>
      <SiteHeader />
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Vector Calculus Calculator</h1>
        <p className="text-muted-foreground mb-6">
          Symbolically compute ∇f, ∇·F, ∇×F, ∇²f, the Hessian, and the Jacobian — all with exact
          algebraic results in x, y, z.
        </p>

        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Scalar field f(x, y, z)</h2>
          <Label htmlFor="f">f =</Label>
          <Input id="f" value={scalar} onChange={(e) => setScalar(e.target.value)} className="font-mono" />

          <div className="mt-4 space-y-3 text-sm">
            <div>
              <span className="font-semibold">Gradient ∇f:</span>{" "}
              <code>({grad.components.dx}, {grad.components.dy}, {grad.components.dz})</code>
            </div>
            <div>
              <span className="font-semibold">Laplacian ∇²f:</span> <code>{lap.value}</code>
            </div>
            <div>
              <div className="font-semibold mb-1">Hessian H(f):</div>
              <table className="font-mono text-xs border">
                <tbody>
                  {hess.matrix.map((row, i) => (
                    <tr key={i}>
                      {row.map((c, j) => (
                        <td key={j} className="border px-2 py-1">{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Vector field F = (P, Q, R)</h2>
          <div className="grid md:grid-cols-3 gap-3">
            <div>
              <Label htmlFor="P">P (i)</Label>
              <Input id="P" value={P} onChange={(e) => setP(e.target.value)} className="font-mono" />
            </div>
            <div>
              <Label htmlFor="Q">Q (j)</Label>
              <Input id="Q" value={Q} onChange={(e) => setQ(e.target.value)} className="font-mono" />
            </div>
            <div>
              <Label htmlFor="R">R (k)</Label>
              <Input id="R" value={R} onChange={(e) => setR(e.target.value)} className="font-mono" />
            </div>
          </div>

          <div className="mt-4 space-y-3 text-sm">
            <div>
              <span className="font-semibold">Divergence ∇·F:</span> <code>{div.value}</code>
            </div>
            <div>
              <span className="font-semibold">Curl ∇×F:</span>{" "}
              <code>({cur.components.i}, {cur.components.j}, {cur.components.k})</code>
            </div>
            <div>
              <span className="font-semibold">Conservative?</span>{" "}
              <span className={conservative ? "text-primary" : "text-muted-foreground"}>
                {conservative ? "Yes — curl F = 0, so F = ∇φ for some φ" : "No — curl F ≠ 0"}
              </span>
            </div>
            <div>
              <div className="font-semibold mb-1">Jacobian ∂(P,Q,R)/∂(x,y,z):</div>
              <table className="font-mono text-xs border">
                <tbody>
                  {jac.matrix.map((row, i) => (
                    <tr key={i}>
                      {row.map((c, j) => (
                        <td key={j} className="border px-2 py-1">{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        <Card className="p-6 mb-6 prose prose-sm max-w-none dark:prose-invert">
          <h2>About this calculator</h2>
          <p>
            All operations are performed symbolically using a deterministic CAS — no AI, no
            approximation. Inputs accept standard math notation (<code>x^2</code>, <code>sin(x)</code>,
            <code>exp(y*z)</code>). Results are simplified algebraically.
          </p>
          <ul>
            <li><strong>Gradient</strong> ∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z)</li>
            <li><strong>Divergence</strong> ∇·F = ∂P/∂x + ∂Q/∂y + ∂R/∂z</li>
            <li><strong>Curl</strong> ∇×F = (∂R/∂y − ∂Q/∂z, ∂P/∂z − ∂R/∂x, ∂Q/∂x − ∂P/∂y)</li>
            <li><strong>Laplacian</strong> ∇²f = ∂²f/∂x² + ∂²f/∂y² + ∂²f/∂z²</li>
          </ul>
        </Card>
      </main>
      <SiteFooter />
    </>
  );
}
