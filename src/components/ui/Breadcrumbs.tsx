import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string; // omit on the current/last item
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

const SITE = "https://www.diffcalculator.com";

/**
 * Visible breadcrumb navigation with built-in JSON-LD BreadcrumbList schema.
 * Always prepends "Home" — pass only the trail beyond it.
 *
 * Example:
 *   <Breadcrumbs items={[{ label: "About", href: "/about" }]} />
 */
const Breadcrumbs = ({ items, className }: BreadcrumbsProps) => {
  const trail: BreadcrumbItem[] = [{ label: "Home", href: "/" }, ...items];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      item: item.href ? `${SITE}${item.href}` : undefined,
    })),
  };

  return (
    <>
      <Helmet>
        <script key={`ld-breadcrumb-${trail.map((item) => item.href ?? item.label).join("-")}`} type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <nav
        aria-label="Breadcrumb"
        className={`text-sm text-muted-foreground ${className ?? ""}`}
      >
        <ol className="flex items-center gap-1.5 flex-wrap">
          {trail.map((item, idx) => {
            const isLast = idx === trail.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden />}
                {isLast || !item.href ? (
                  <span className="text-foreground font-medium" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    to={item.href}
                    className="hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
};

export default Breadcrumbs;
