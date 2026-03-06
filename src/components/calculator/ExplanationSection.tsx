import { Info, Lightbulb, Target, Zap } from "lucide-react";

const ExplanationSection = () => {
  return (
    <section className="py-16 bg-surface-sunken" id="how-it-works">
      <div className="section-container">
        <div className="flex items-center gap-2 mb-2">
          <Info className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary uppercase tracking-wide">How It Works</span>
        </div>
        <h2 className="text-3xl font-display font-bold text-foreground mb-2">
          How Our Differential Equation Calculator Works
        </h2>
        <p className="text-muted-foreground mb-10 max-w-2xl">
          Our calculator identifies the type of differential equation you enter, selects the optimal solving method, and walks you through every step.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="card-elevated-hover p-6">
            <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mb-4">
              <Target className="h-6 w-6 text-primary-foreground" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2 text-lg">
              1. Classify the Equation
            </h3>
            <p className="text-sm text-muted-foreground">
              The calculator automatically identifies your equation type — whether it's first order, second order, linear, nonlinear, separable, exact, or a partial differential equation.
            </p>
          </div>

          <div className="card-elevated-hover p-6">
            <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mb-4">
              <Lightbulb className="h-6 w-6 text-primary-foreground" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2 text-lg">
              2. Select the Method
            </h3>
            <p className="text-sm text-muted-foreground">
              Based on the classification, the optimal solving method is selected: separation of variables, integrating factors, undetermined coefficients, variation of parameters, Laplace transforms, or numerical methods.
            </p>
          </div>

          <div className="card-elevated-hover p-6">
            <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mb-4">
              <Zap className="h-6 w-6 text-primary-foreground" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2 text-lg">
              3. Solve Step-by-Step
            </h3>
            <p className="text-sm text-muted-foreground">
              Each step of the solution is clearly explained with mathematical reasoning, intermediate results, and the final general or particular solution — helping you learn while you solve.
            </p>
          </div>
        </div>

        <div className="card-elevated p-6 sm:p-8">
          <h3 className="font-display font-semibold text-foreground mb-4 text-lg">
            What is a Differential Equation?
          </h3>
          <div className="prose prose-sm max-w-none text-muted-foreground space-y-3">
            <p>
              A <strong className="text-foreground">differential equation</strong> is a mathematical equation that relates a function to its derivatives. These equations describe how quantities change and are fundamental in physics, engineering, biology, economics, and many other fields.
            </p>
            <p>
              Differential equations come in many forms: <strong className="text-foreground">ordinary differential equations (ODEs)</strong> involve functions of a single variable, while <strong className="text-foreground">partial differential equations (PDEs)</strong> involve functions of multiple variables. They can be classified by order (first-order, second-order, etc.), linearity, and whether they are homogeneous or nonhomogeneous.
            </p>
            <p>
              Our differential equation calculator supports all major types including separable equations, exact equations, linear ODEs with constant coefficients, Bernoulli equations, and systems of differential equations. Whether you're a student learning differential equations for the first time or an engineer solving complex models, this tool provides clear, step-by-step solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExplanationSection;
