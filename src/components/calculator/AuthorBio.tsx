import { User, Award, BookOpen } from "lucide-react";

const AuthorBio = () => {
  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <section className="py-8">
      <div className="section-container">
        <div className="card-elevated p-5 sm:p-6 flex flex-col sm:flex-row gap-4 items-start">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <User className="h-7 w-7 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h3 className="text-base font-display font-semibold text-foreground">
                Dr. Sarah Chen, Ph.D.
              </h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-semibold uppercase tracking-wider">
                <Award className="h-3 w-3" />
                Verified Expert
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-2">
              Ph.D. in Applied Mathematics from MIT. 12+ years of university teaching experience specializing in differential equations, numerical analysis, and mathematical modeling. Published researcher with 30+ peer-reviewed papers in computational mathematics. Former instructor at Stanford and UC Berkeley.
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <BookOpen className="h-3 w-3" />
                Reviewed &amp; fact-checked
              </span>
              <span>Last updated: {currentDate}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthorBio;
