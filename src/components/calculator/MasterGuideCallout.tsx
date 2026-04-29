import { Link, useLocation } from "react-router-dom";
import { BookOpen, ArrowRight } from "lucide-react";

/**
 * Sitewide contextual link back to the Master Differential Equation Guide.
 * Mounted in every shared page template (Calculator, Solver, Tutorial,
 * Example, Programmatic, Dynamic) so the pillar guide receives a
 * keyword-rich inbound link from every content page on the site.
 *
 * Hides itself on the guide page to avoid self-linking.
 */
const GUIDE_PATH = "/guides/differential-equation";

const MasterGuideCallout = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith(GUIDE_PATH)) return null;

  return (
    <aside
      aria-label="Master Differential Equation Guide"
      className="my-8 card-elevated p-5 sm:p-6 border-l-4 border-l-primary bg-gradient-to-br from-primary/5 to-accent/5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-shrink-0 hidden sm:flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <BookOpen className="h-6 w-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-display font-semibold text-foreground text-base sm:text-lg mb-1">
            New to differential equations? Read the complete master guide
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Our 5,000-word{" "}
            <Link
              to={GUIDE_PATH}
              className="text-primary font-medium hover:underline"
            >
              Differential Equation Master Guide
            </Link>{" "}
            covers classification, first- and second-order methods, Laplace
            transforms, numerical schemes, and real-world applications — with a
            built-in self-check quiz that routes you to the right calculator.
          </p>
        </div>
        <Link
          to={GUIDE_PATH}
          className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors whitespace-nowrap"
        >
          Open Guide <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </aside>
  );
};

export default MasterGuideCallout;
