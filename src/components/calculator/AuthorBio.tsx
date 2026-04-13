import { Award, BookOpen, Linkedin, ExternalLink } from "lucide-react";
import authorPhoto from "@/assets/author-salman-ali.jpg";
import { Link } from "react-router-dom";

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
          <Link
            to="/author"
            className="flex-shrink-0"
            aria-label="View Salman Ali's author profile"
          >
            <img
              src={authorPhoto}
              alt="Salman Ali – Differential Equations Expert"
              className="w-14 h-14 rounded-full object-cover hover:opacity-90 transition-opacity"
              width={56}
              height={56}
              loading="lazy"
            />
          </Link>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <Link to="/author" className="text-base font-display font-semibold text-foreground hover:text-primary transition-colors">
                Salman Ali
              </Link>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-semibold uppercase tracking-wider">
                <Award className="h-3 w-3" />
                Founder &amp; Author
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-2">
              Salman Ali is the founder of{" "}
              <a href="https://www.diffcalculator.com/" className="text-primary hover:underline" rel="noopener">
                DiffCalc
              </a>
              , a free mathematics platform with 600+ pages of calculators, solvers, tutorials, and worked examples. He specializes in differential equations (ODEs &amp; PDEs) and is committed to making advanced mathematics accessible through clear, step-by-step solutions. Every solution on DiffCalc is designed to help students and professionals truly understand the process — not just the answer.
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1">
                <BookOpen className="h-3 w-3" />
                Reviewed &amp; fact-checked
              </span>
              <span>Last updated: {currentDate}</span>
              <a
                href="https://www.linkedin.com/in/salman-ali-264109401"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-primary hover:underline"
              >
                <Linkedin className="h-3 w-3" />
                LinkedIn
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthorBio;
