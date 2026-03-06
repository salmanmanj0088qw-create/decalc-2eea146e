import { BookOpen, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const examples = [
  {
    category: "First Order ODEs",
    items: [
      { equation: "dy/dx + 2y = 0", type: "Separable", difficulty: "Easy" },
      { equation: "dy/dx = x² + y", type: "Linear", difficulty: "Medium" },
      { equation: "(2xy + 3)dx + (x² - 1)dy = 0", type: "Exact", difficulty: "Medium" },
    ],
  },
  {
    category: "Second Order ODEs",
    items: [
      { equation: "y'' - 3y' + 2y = 0", type: "Homogeneous", difficulty: "Easy" },
      { equation: "y'' + 4y = sin(x)", type: "Nonhomogeneous", difficulty: "Medium" },
      { equation: "y'' + 2y' + y = eˣ", type: "Repeated Roots", difficulty: "Hard" },
    ],
  },
  {
    category: "Special Types",
    items: [
      { equation: "y' = y(1 - y)", type: "Logistic", difficulty: "Medium" },
      { equation: "x²y'' + xy' + (x² - n²)y = 0", type: "Bessel", difficulty: "Hard" },
      { equation: "∂u/∂t = k·∂²u/∂x²", type: "Heat Equation (PDE)", difficulty: "Hard" },
    ],
  },
];

const difficultyColor: Record<string, string> = {
  Easy: "bg-success/10 text-success",
  Medium: "bg-warning/10 text-warning",
  Hard: "bg-destructive/10 text-destructive",
};

const ExampleEquations = () => {
  return (
    <section className="py-16" id="examples">
      <div className="section-container">
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary uppercase tracking-wide">Examples</span>
        </div>
        <h2 className="text-3xl font-display font-bold text-foreground mb-2">
          Differential Equation Examples
        </h2>
        <p className="text-muted-foreground mb-10 max-w-2xl">
          Explore solved differential equation examples across different types and difficulty levels. Each example includes a full step-by-step solution.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {examples.map((group) => (
            <div key={group.category} className="card-elevated p-6">
              <h3 className="font-display font-semibold text-foreground mb-4 text-lg">
                {group.category}
              </h3>
              <div className="space-y-3">
                {group.items.map((item) => (
                  <div
                    key={item.equation}
                    className="group flex items-start gap-3 p-3 rounded-md hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div className="flex-1">
                      <div className="font-mono text-sm text-foreground mb-1">{item.equation}</div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{item.type}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyColor[item.difficulty]}`}>
                          {item.difficulty}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors mt-1" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/differential-equation-calculator/examples"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            View all examples <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExampleEquations;
