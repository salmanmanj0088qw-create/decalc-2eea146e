import { Skeleton } from "@/components/ui/skeleton";

/**
 * Loading skeleton displayed while a lazy-loaded route chunk is being fetched.
 * Mirrors the typical PageTemplate layout to minimize CLS.
 */
const RouteLoader = () => (
  <div className="min-h-screen bg-background">
    {/* Header placeholder */}
    <div className="border-b border-border/40 bg-background/80 backdrop-blur sticky top-0 z-40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Skeleton className="h-7 w-32" />
        <div className="hidden md:flex gap-4">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-20" />
        </div>
      </div>
    </div>

    {/* Hero placeholder */}
    <main className="container mx-auto px-4 py-10 max-w-5xl">
      <Skeleton className="h-6 w-32 mb-4 rounded-full" />
      <Skeleton className="h-12 w-full max-w-2xl mb-3" />
      <Skeleton className="h-12 w-3/4 max-w-xl mb-6" />
      <Skeleton className="h-5 w-full max-w-3xl mb-2" />
      <Skeleton className="h-5 w-2/3 max-w-2xl mb-8" />

      {/* Tool placeholder */}
      <div className="rounded-2xl border border-border/40 p-6 mb-8 space-y-4">
        <Skeleton className="h-14 w-full" />
        <div className="flex gap-2">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>

      {/* Content blocks */}
      <div className="space-y-4">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    </main>

    {/* Visually hidden text for assistive tech */}
    <span className="sr-only" role="status" aria-live="polite">
      Loading page…
    </span>
  </div>
);

export default RouteLoader;
