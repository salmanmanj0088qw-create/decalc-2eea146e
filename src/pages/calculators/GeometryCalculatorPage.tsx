import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  solveTriangle, distance2D, distance3D, angleBetweenVectors,
  polygonArea, circle, sphere, cone, cylinder, rectPrism,
} from "@/lib/geometryEngine";

const f = (x: number) => Number(x.toFixed(6)).toString();
const safe = <T,>(fn: () => T): { ok: true; v: T } | { ok: false; e: string } => {
  try { return { ok: true, v: fn() }; } catch (e) { return { ok: false, e: (e as Error).message }; }
};

export default function GeometryCalculatorPage() {
  // Triangle
  const [tri, setTri] = useState({ a: "3", b: "4", c: "5", A: "", B: "", C: "" });
  const triRes = useMemo(() => safe(() => solveTriangle({
    a: tri.a ? +tri.a : undefined, b: tri.b ? +tri.b : undefined, c: tri.c ? +tri.c : undefined,
    A: tri.A ? +tri.A : undefined, B: tri.B ? +tri.B : undefined, C: tri.C ? +tri.C : undefined,
  })), [tri]);

  // Distance
  const [p1, setP1] = useState("0,0");
  const [p2, setP2] = useState("3,4");
  const dist = useMemo(() => safe(() => {
    const a = p1.split(",").map(Number); const b = p2.split(",").map(Number);
    if (a.length !== b.length) throw new Error("Points must have same dimension.");
    if (a.length === 2) return distance2D(a as [number, number], b as [number, number]);
    if (a.length === 3) return distance3D(a as [number, number, number], b as [number, number, number]);
    throw new Error("Only 2D or 3D supported.");
  }), [p1, p2]);

  // Angle between vectors
  const [vu, setVu] = useState("1,0");
  const [vv, setVv] = useState("0,1");
  const ang = useMemo(() => safe(() => angleBetweenVectors(vu.split(",").map(Number), vv.split(",").map(Number))), [vu, vv]);

  // Polygon area
  const [poly, setPoly] = useState("0,0; 4,0; 4,3; 0,3");
  const polyRes = useMemo(() => safe(() => {
    const pts = poly.split(";").map(s => s.split(",").map(Number) as [number, number]);
    return polygonArea(pts);
  }), [poly]);

  // Shapes
  const [r, setR] = useState("3");
  const [h, setH] = useState("4");
  const [w, setW] = useState("2");
  const [l, setL] = useState("5");

  return (
    <>
      <Helmet>
        <title>Geometry & Trigonometry Calculator — Triangle Solver, Area, Volume</title>
        <meta name="description" content="Free geometry calculator: triangle solver (SSS/SAS/ASA/AAS/SSA), distance, angles, polygon area, circle/sphere/cone/cylinder/prism. Deterministic exact results." />
        <link rel="canonical" href="https://www.diffcalculator.com/calculators/geometry-calculator" />
      </Helmet>
      <SiteHeader />
      <main className="container mx-auto max-w-5xl px-4 py-8 space-y-8">
        <header>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Geometry & Trigonometry Calculator</h1>
          <p className="text-muted-foreground">
            Triangle solver, distance & angle calculations, polygon area, and area/volume/surface
            area for the most common 2D and 3D shapes — all computed deterministically.
          </p>
        </header>

        <Tabs defaultValue="triangle">
          <TabsList className="flex-wrap h-auto">
            <TabsTrigger value="triangle">Triangle</TabsTrigger>
            <TabsTrigger value="distance">Distance</TabsTrigger>
            <TabsTrigger value="angle">Angle</TabsTrigger>
            <TabsTrigger value="polygon">Polygon</TabsTrigger>
            <TabsTrigger value="shapes">Shapes</TabsTrigger>
          </TabsList>

          <TabsContent value="triangle">
            <Card className="p-6 space-y-4">
              <p className="text-sm text-muted-foreground">Fill in any 3 of 6 values (sides a, b, c and angles A, B, C in degrees). At least one side required.</p>
              <div className="grid grid-cols-3 gap-3">
                {(["a","b","c","A","B","C"] as const).map(k => (
                  <div key={k}>
                    <Label>{k}</Label>
                    <Input value={tri[k]} onChange={(e)=>setTri({...tri,[k]:e.target.value})} className="font-mono" />
                  </div>
                ))}
              </div>
              {triRes.ok ? (
                <div className="font-mono text-sm space-y-1 p-3 bg-muted rounded">
                  <div>Type: {triRes.v.type}</div>
                  <div>a = {f(triRes.v.a)}, b = {f(triRes.v.b)}, c = {f(triRes.v.c)}</div>
                  <div>A = {f(triRes.v.A)}°, B = {f(triRes.v.B)}°, C = {f(triRes.v.C)}°</div>
                  <div>Area = {f(triRes.v.area)}, Perimeter = {f(triRes.v.perimeter)}</div>
                </div>
              ) : <div className="text-destructive text-sm">{(triRes as { e: string }).e}</div>}
            </Card>
          </TabsContent>

          <TabsContent value="distance">
            <Card className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-3">
                <div><Label>P1 (comma-separated 2D or 3D)</Label><Input value={p1} onChange={(e)=>setP1(e.target.value)} className="font-mono" /></div>
                <div><Label>P2</Label><Input value={p2} onChange={(e)=>setP2(e.target.value)} className="font-mono" /></div>
              </div>
              {dist.ok ? <div className="font-mono p-3 bg-muted rounded">Distance = {f(dist.v)}</div> : <div className="text-destructive text-sm">{(dist as { e: string }).e}</div>}
            </Card>
          </TabsContent>

          <TabsContent value="angle">
            <Card className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-3">
                <div><Label>Vector u</Label><Input value={vu} onChange={(e)=>setVu(e.target.value)} className="font-mono" /></div>
                <div><Label>Vector v</Label><Input value={vv} onChange={(e)=>setVv(e.target.value)} className="font-mono" /></div>
              </div>
              {ang.ok ? <div className="font-mono p-3 bg-muted rounded">Angle = {f(ang.v)}°</div> : <div className="text-destructive text-sm">{(ang as { e: string }).e}</div>}
            </Card>
          </TabsContent>

          <TabsContent value="polygon">
            <Card className="p-6 space-y-4">
              <Label>Vertices (semicolon-separated, comma-separated coords)</Label>
              <Input value={poly} onChange={(e)=>setPoly(e.target.value)} className="font-mono" />
              {polyRes.ok ? <div className="font-mono p-3 bg-muted rounded">Area = {f(polyRes.v)}</div> : <div className="text-destructive text-sm">{(polyRes as { e: string }).e}</div>}
            </Card>
          </TabsContent>

          <TabsContent value="shapes">
            <Card className="p-6 space-y-4">
              <div className="grid grid-cols-4 gap-3">
                <div><Label>r</Label><Input value={r} onChange={(e)=>setR(e.target.value)} className="font-mono" /></div>
                <div><Label>h</Label><Input value={h} onChange={(e)=>setH(e.target.value)} className="font-mono" /></div>
                <div><Label>w</Label><Input value={w} onChange={(e)=>setW(e.target.value)} className="font-mono" /></div>
                <div><Label>l</Label><Input value={l} onChange={(e)=>setL(e.target.value)} className="font-mono" /></div>
              </div>
              <div className="grid md:grid-cols-2 gap-3 font-mono text-sm">
                <Card className="p-3"><strong>Circle (r)</strong><br/>Area = {f(circle(+r).area)}<br/>Circumference = {f(circle(+r).circumference)}</Card>
                <Card className="p-3"><strong>Sphere (r)</strong><br/>Volume = {f(sphere(+r).volume)}<br/>Surface = {f(sphere(+r).surfaceArea)}</Card>
                <Card className="p-3"><strong>Cone (r, h)</strong><br/>Volume = {f(cone(+r,+h).volume)}<br/>Slant = {f(cone(+r,+h).slant)}<br/>Surface = {f(cone(+r,+h).surfaceArea)}</Card>
                <Card className="p-3"><strong>Cylinder (r, h)</strong><br/>Volume = {f(cylinder(+r,+h).volume)}<br/>Surface = {f(cylinder(+r,+h).surfaceArea)}</Card>
                <Card className="p-3 md:col-span-2"><strong>Rect. Prism (l, w, h)</strong><br/>Volume = {f(rectPrism(+l,+w,+h).volume)}<br/>Surface = {f(rectPrism(+l,+w,+h).surfaceArea)}<br/>Diagonal = {f(rectPrism(+l,+w,+h).diagonal)}</Card>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="p-6 prose prose-sm max-w-none">
          <h2>About</h2>
          <p>
            The triangle solver supports SSS (law of cosines), SAS (law of cosines + law of sines),
            ASA/AAS (law of sines), and SSA (with single-solution detection). Polygon areas use
            the shoelace formula. All shape formulas are exact in terms of π.
          </p>
        </Card>
      </main>
      <SiteFooter />
    </>
  );
}
