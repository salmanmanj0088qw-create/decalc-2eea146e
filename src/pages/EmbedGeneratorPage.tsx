import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Copy, Check, Code2, ExternalLink } from "lucide-react";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { getPagesByType } from "@/data/pageConfigs";
import { toast } from "@/hooks/use-toast";

const CANONICAL = "https://www.diffcalculator.com/embed";

interface EmbeddableTool {
  slug: string;
  title: string;
  href: string;
  category: string;
}

const EmbedGeneratorPage = () => {
  const tools: EmbeddableTool[] = useMemo(() => {
    const calcs = getPagesByType("calculator").map((p) => ({
      slug: p.slug,
      title: p.h1,
      href: `/calculators/${p.slug}`,
      category: "Calculator",
    }));
    const solvers = getPagesByType("solver").map((p) => ({
      slug: p.slug,
      title: p.h1,
      href: `/solvers/${p.slug}`,
      category: "Solver",
    }));
    return [...calcs, ...solvers].sort((a, b) => a.title.localeCompare(b.title));
  }, []);

  const [selectedHref, setSelectedHref] = useState<string>(tools[0]?.href ?? "/");
  const [width, setWidth] = useState<string>("100%");
  const [height, setHeight] = useState<number>(720);
  const [theme, setTheme] = useState<"light" | "dark" | "auto">("auto");
  const [copied, setCopied] = useState(false);

  const selectedTool = tools.find((t) => t.href === selectedHref);
  const embedUrl = `https://www.diffcalculator.com${selectedHref}?embed=1&theme=${theme}`;

  const iframeCode = `<iframe
  src="${embedUrl}"
  width="${width}"
  height="${height}"
  style="border:1px solid #e5e7eb;border-radius:12px;max-width:100%;"
  title="${selectedTool?.title ?? "DiffCalc Tool"} — Powered by DiffCalc"
  loading="lazy"
  allow="clipboard-write"
  referrerpolicy="no-referrer-when-downgrade"
></iframe>
<p style="font-size:12px;margin-top:6px;color:#64748b;">
  Powered by <a href="https://www.diffcalculator.com${selectedHref}" target="_blank" rel="noopener">DiffCalc — ${selectedTool?.title ?? "Math Tool"}</a>
</p>`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(iframeCode);
    setCopied(true);
    toast({ title: "Copied!", description: "Embed code copied to clipboard." });
    setTimeout(() => setCopied(false), 2000);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Embed DiffCalc Calculators on Your Website",
    description: "Free embed code generator. Add interactive math calculators and equation solvers to your blog, classroom, or LMS in seconds.",
    url: CANONICAL,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.diffcalculator.com/" },
        { "@type": "ListItem", position: 2, name: "Embed", item: CANONICAL },
      ],
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>Embed Math Calculators on Your Site — Free Iframe Generator | DiffCalc</title>
        <meta
          name="description"
          content="Free embed code generator: add DiffCalc's calculators and equation solvers to your blog, school site, or LMS in seconds. Copy the iframe code, paste, done."
        />
        <link rel="canonical" href={CANONICAL} />
        <meta property="og:title" content="Embed Math Calculators on Your Site — Free Iframe Generator" />
        <meta property="og:description" content="Add interactive math tools to your website with one line of HTML." />
        <meta property="og:url" content={CANONICAL} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <SiteHeader />

      <main className="flex-1 section-container py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link> / <span className="text-foreground">Embed</span>
        </nav>

        <header className="mb-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
            <Code2 className="h-3.5 w-3.5" />
            For Teachers, Bloggers & EdTech
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Embed DiffCalc on Your Website — Free
          </h1>
          <p className="text-lg text-muted-foreground">
            Add any of our 600+ math calculators and equation solvers to your blog, classroom site, or learning platform. Pick a tool, customize the size, copy the iframe code. No account required, no fees, ever.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Configurator */}
          <Card className="p-6 space-y-5">
            <h2 className="font-display text-xl font-semibold text-foreground">1. Configure your embed</h2>

            <div className="space-y-2">
              <Label htmlFor="tool-select">Choose a tool ({tools.length} available)</Label>
              <Select value={selectedHref} onValueChange={setSelectedHref}>
                <SelectTrigger id="tool-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  {tools.map((t) => (
                    <SelectItem key={t.href} value={t.href}>
                      [{t.category}] {t.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="width">Width</Label>
                <Input id="width" value={width} onChange={(e) => setWidth(e.target.value)} placeholder="100% or 800" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Height: {height}px</Label>
                <Slider
                  id="height"
                  min={400}
                  max={1400}
                  step={20}
                  value={[height]}
                  onValueChange={(v) => setHeight(v[0])}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="theme">Theme</Label>
              <Select value={theme} onValueChange={(v) => setTheme(v as typeof theme)}>
                <SelectTrigger id="theme">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">Auto (match visitor's system)</SelectItem>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {selectedTool && (
              <div className="pt-2">
                <a
                  href={selectedTool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                >
                  Preview tool live
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </Card>

          {/* Code output */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-foreground">2. Copy the code</h2>
              <Button onClick={handleCopy} size="sm" variant={copied ? "secondary" : "default"}>
                {copied ? <Check className="h-4 w-4 mr-1.5" /> : <Copy className="h-4 w-4 mr-1.5" />}
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>

            <pre className="bg-muted/50 border border-border rounded-lg p-4 text-xs font-mono overflow-x-auto whitespace-pre-wrap break-all text-foreground">
              {iframeCode}
            </pre>

            <p className="text-xs text-muted-foreground">
              Paste this into any HTML page, WordPress block, Notion embed, Canvas/Moodle module, or Squarespace code block.
            </p>
          </Card>
        </div>

        {/* Live preview */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-foreground mb-4">3. Live preview</h2>
          <div className="border border-border rounded-xl overflow-hidden bg-surface-elevated">
            <iframe
              key={embedUrl}
              src={selectedHref}
              width={width}
              height={height}
              className="w-full border-0"
              title={`${selectedTool?.title ?? "DiffCalc"} preview`}
              loading="lazy"
            />
          </div>
        </section>

        {/* FAQ / Why */}
        <section className="mt-16 grid md:grid-cols-3 gap-6">
          <Card className="p-5">
            <h3 className="font-display font-semibold text-foreground mb-2">100% free, forever</h3>
            <p className="text-sm text-muted-foreground">
              No account, no API key, no rate limit. Embed as many tools as you like on as many sites as you like.
            </p>
          </Card>
          <Card className="p-5">
            <h3 className="font-display font-semibold text-foreground mb-2">Always up to date</h3>
            <p className="text-sm text-muted-foreground">
              Iframes pull the latest version automatically. New features, bug fixes, and improvements appear instantly.
            </p>
          </Card>
          <Card className="p-5">
            <h3 className="font-display font-semibold text-foreground mb-2">Built for educators</h3>
            <p className="text-sm text-muted-foreground">
              Step-by-step solutions, LaTeX rendering, and gamified practice — perfect for homework help and lecture demos.
            </p>
          </Card>
        </section>

        <section className="mt-12 max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-foreground mb-4">Attribution & license</h2>
          <p className="text-muted-foreground mb-3">
            All DiffCalc embeds are free for personal, educational, and commercial use. We kindly ask that you keep the small "Powered by DiffCalc" attribution link below the iframe — it helps other teachers and students discover these tools.
          </p>
          <p className="text-muted-foreground">
            Need a white-label version, a custom calculator, or bulk integration for your school district or EdTech platform? <Link to="/contact" className="text-primary hover:underline">Get in touch</Link> — we're happy to help.
          </p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default EmbedGeneratorPage;
