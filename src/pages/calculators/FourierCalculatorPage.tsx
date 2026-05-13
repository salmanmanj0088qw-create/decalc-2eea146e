import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { dft, idft, convolve, amplitudeSpectrum, phaseSpectrum } from "@/lib/fourierSignalEngine";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
} from "recharts";

export default function FourierCalculatorPage() {
  const [sampleInput, setSampleInput] = useState("1, 0, 1, 0, 1, 0, 1, 0");
  const [nTerms, setNTerms] = useState("3");

  const samples = useMemo(() => {
    try { return sampleInput.split(/[,;\s]+/).filter(Boolean).map(Number).filter(x => Number.isFinite(x)); }
    catch { return []; }
  }, [sampleInput]);

  const spectrum = useMemo(() => {
    if (!samples.length) return [];
    const amp = amplitudeSpectrum(samples);
    const phase = phaseSpectrum(samples);
    return amp.map((a, i) => ({ bin: i, amplitude: a, phase: phase[i] }));
  }, [samples]);

  const dftRes = useMemo(() => {
    if (!samples.length) return [];
    return dft(samples.map(v => ({ re: v, im: 0 })));
  }, [samples]);

  const idftRes = useMemo(() => {
    if (!dftRes.length) return [];
    return idft(dftRes);
  }, [dftRes]);

  const convInput = useMemo(() => "0.2,0.5,0.3,0,0,0,0,0", []);
  const [convInputState, setConvInputState] = useState(convInput);
  const convSamples = useMemo(() => {
    try { return convInputState.split(/[,;\s]+/).filter(Boolean).map(Number).filter(x => Number.isFinite(x)); }
    catch { return []; }
  }, [convInputState]);
  const convResult = useMemo(() => {
    if (!samples.length || !convSamples.length || samples.length !== convSamples.length) return [];
    return convolve(samples, convSamples);
  }, [samples, convSamples]);

  return (
    <>
      <Helmet>
        <title>Fourier Transform Calculator — DFT, Spectrum, Convolution</title>
        <meta name="description" content="Free Fourier analysis calculator: DFT/IDFT, amplitude & phase spectrum, discrete convolution, and Fourier-series partial sums. Deterministic exact computation." />
        <link rel="canonical" href="https://www.diffcalculator.com/calculators/fourier-calculator" />
      </Helmet>
      <SiteHeader />
      <main className="container mx-auto max-w-5xl px-4 py-8 space-y-8">
        <header>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Fourier & Signal Calculator</h1>
          <p className="text-muted-foreground">
            Discrete Fourier Transform, amplitude/phase spectrum, inverse DFT, circular convolution,
            and Fourier-series reconstruction — all computed deterministically in the browser.
          </p>
        </header>

        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Signal Samples</h2>
          <div>
            <Label htmlFor="samples">Comma-separated samples</Label>
            <Input id="samples" value={sampleInput} onChange={(e)=>setSampleInput(e.target.value)} className="font-mono" />
          </div>
          <p className="text-sm text-muted-foreground">Length: {samples.length} {samples.length > 0 && ((samples.length & (samples.length - 1)) === 0 ? "(power of 2 → Cooley-Tukey)" : "(DFT fallback)")}</p>
        </Card>

        <Tabs defaultValue="dft">
          <TabsList>
            <TabsTrigger value="dft">DFT / IDFT</TabsTrigger>
            <TabsTrigger value="spectrum">Amplitude & Phase</TabsTrigger>
            <TabsTrigger value="conv">Convolution</TabsTrigger>
          </TabsList>

          <TabsContent value="dft">
            <Card className="p-6 space-y-4">
              <h3 className="font-semibold">DFT Coefficients X[k]</h3>
              <div className="overflow-auto max-h-64 font-mono text-sm">
                {dftRes.map((z, k) => (
                  <div key={k} className="flex justify-between border-b py-1">
                    <span className="text-muted-foreground w-12">k={k}</span>
                    <span>{z.re.toPrecision(6)} {z.im >= 0 ? "+" : "-"} {Math.abs(z.im).toPrecision(6)}i</span>
                  </div>
                ))}
              </div>
              <h3 className="font-semibold mt-4">Inverse DFT (reconstruction)</h3>
              <div className="overflow-auto max-h-64 font-mono text-sm">
                {idftRes.map((z, n) => (
                  <div key={n} className="flex justify-between border-b py-1">
                    <span className="text-muted-foreground w-12">n={n}</span>
                    <span>{z.re.toPrecision(8)}</span>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="spectrum">
            <Card className="p-6 space-y-4">
              <h3 className="font-semibold">Amplitude Spectrum |X[k]|</h3>
              {spectrum.length > 0 && (
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={spectrum}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="bin" />
                    <YAxis />
                    <RechartsTooltip />
                    <Line type="monotone" dataKey="amplitude" stroke="hsl(var(--primary))" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              )}
              <h3 className="font-semibold mt-4">Phase Spectrum ∠X[k]</h3>
              {spectrum.length > 0 && (
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={spectrum}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="bin" />
                    <YAxis />
                    <RechartsTooltip />
                    <Line type="monotone" dataKey="phase" stroke="hsl(var(--accent))" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </Card>
          </TabsContent>

          <TabsContent value="conv">
            <Card className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-3">
                <div>
                  <Label>First signal (above)</Label>
                  <p className="font-mono text-sm text-muted-foreground">{samples.join(", ")}</p>
                </div>
                <div>
                  <Label>Second signal (filter/kernel)</Label>
                  <Input value={convInputState} onChange={(e)=>setConvInputState(e.target.value)} className="font-mono" />
                </div>
              </div>
              {convResult.length > 0 ? (
                <div>
                  <h3 className="font-semibold">Circular Convolution</h3>
                  <div className="font-mono text-sm">{convResult.map(v => v.toPrecision(6)).join(", ")}</div>
                </div>
              ) : (
                <p className="text-muted-foreground text-sm">Convolution requires equal-length sequences.</p>
              )}
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Fourier-Series Partial Sum</h2>
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <Label>Number of terms</Label>
              <Input value={nTerms} onChange={(e)=>setNTerps(e.target.value)} className="font-mono" />
            </div>
          </div>
          <p className="text-muted-foreground text-sm">
            Partial sum reconstruction is shown via the Inverse DFT above; truncate the DFT coefficients
            to the first <strong>{nTerms}</strong> terms to see Gibbs / approximation behaviour.
          </p>
        </Card>

        <Card className="p-6 prose prose-sm max-w-none">
          <h2>About</h2>
          <p>
            The DFT uses the Cooley-Tukey radix-2 FFT for power-of-2 sample counts, falling back to
            the direct O(N²) definition otherwise. Inverse DFT scales by 1/N. Convolution is
            performed via frequency-domain multiplication (DFT, multiply, IDFT) and is circular
            for equal-length inputs.
          </p>
        </Card>
      </main>
      <SiteFooter />
    </>
  );
}
