import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const PopulationGrowthDEPage = () => (
  <TutorialPageTemplate
    seoTitle="Population Growth Differential Equation — Exponential & Logistic Models"
    seoDescription="Learn how differential equations model population growth. Compare exponential and logistic models with worked examples and real-world applications."
    canonicalPath="/differential-equation-calculator/tutorials/population-growth-differential-equation/"
    h1="Population Growth Differential Equation"
    subtitle="Model population dynamics using exponential and logistic differential equations."
    exampleEquation="dP/dt = 0.03P,  P(0) = 1000"
    exampleDescription="Solve the exponential growth model dP/dt = 0.03P with P(0) = 1000."
    steps={[
      { number: 1, title: "Identify as separable", content: "dP/P = 0.03 dt.", result: "dP/P = 0.03 dt" },
      { number: 2, title: "Integrate", content: "ln|P| = 0.03t + C₁.", result: "ln P = 0.03t + C₁" },
      { number: 3, title: "Solve for P", content: "P = Ce^(0.03t).", result: "P = Ce^(0.03t)" },
      { number: 4, title: "Apply initial condition", content: "P(0) = 1000 → C = 1000.", result: "P(t) = 1000e^(0.03t)" },
    ]}
    finalAnswer="P(t) = 1000e^(0.03t)"
    explanationTitle="Modeling Population Growth with Differential Equations"
    explanationContent={
      <div className="space-y-3">
        <p>The simplest population model is <strong className="text-foreground">exponential growth</strong>: dP/dt = rP, which gives P(t) = P₀e^(rt). This assumes unlimited resources and predicts unbounded growth.</p>
        <p>The <strong className="text-foreground">logistic model</strong> dP/dt = rP(1 − P/K) adds a carrying capacity K, producing realistic S-shaped growth. More sophisticated models include predator-prey (Lotka-Volterra) systems and SIR epidemic models.</p>
      </div>
    }
    faqItems={[
      { question: "What is the differential equation for population growth?", answer: "The basic model is dP/dt = rP (exponential growth). The more realistic model is dP/dt = rP(1 − P/K) (logistic growth) which includes a carrying capacity." },
      { question: "What is the doubling time formula?", answer: "For exponential growth P = P₀e^(rt), the doubling time is t_d = ln(2)/r ≈ 0.693/r." },
      { question: "What are Lotka-Volterra equations?", answer: "A system of coupled DEs modeling predator-prey dynamics: dx/dt = αx − βxy (prey), dy/dt = δxy − γy (predator). They produce cyclic population oscillations." },
    ]}
    relatedLinks={[
      { label: "Logistic Growth Equation", href: "/differential-equation-calculator/tutorials/logistic-growth-equation" },
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      { label: "Systems of Differential Equations", href: "/differential-equation-calculator/solvers/systems-of-differential-equations" },
      { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
    ]}
  />
);

export default PopulationGrowthDEPage;
