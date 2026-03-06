import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const LogisticGrowthEquationPage = () => (
  <TutorialPageTemplate
    seoTitle="Logistic Growth Equation — Model, Solution & Examples"
    seoDescription="Learn the logistic growth differential equation dP/dt = rP(1 − P/K). See the full derivation, solution formula, and real-world applications."
    canonicalPath="/differential-equation-calculator/tutorials/logistic-growth-equation/"
    h1="Logistic Growth Equation"
    subtitle="Understand the logistic differential equation dP/dt = rP(1 − P/K) and its solution."
    exampleEquation="dP/dt = 0.5P(1 − P/100),  P(0) = 10"
    exampleDescription="Solve the logistic equation with r = 0.5, K = 100, and P(0) = 10."
    steps={[
      { number: 1, title: "Identify parameters", content: "Growth rate r = 0.5, carrying capacity K = 100, initial population P₀ = 10.", result: "r = 0.5, K = 100, P₀ = 10" },
      { number: 2, title: "Apply the logistic solution formula", content: "P(t) = K / (1 + ((K − P₀)/P₀)·e^(−rt)).", result: "P(t) = 100 / (1 + 9·e^(−0.5t))" },
      { number: 3, title: "Verify initial condition", content: "P(0) = 100/(1 + 9·1) = 100/10 = 10. ✓", result: "P(0) = 10  ✓" },
      { number: 4, title: "Long-term behavior", content: "As t → ∞, e^(−0.5t) → 0, so P → 100/(1+0) = 100 = K.", result: "P → K = 100 as t → ∞" },
    ]}
    finalAnswer="P(t) = 100/(1 + 9e^(−0.5t))"
    explanationTitle="The Logistic Growth Model"
    explanationContent={
      <div className="space-y-3">
        <p>The <strong className="text-foreground">logistic growth equation</strong> dP/dt = rP(1 − P/K) models population growth with a carrying capacity K. Unlike exponential growth (which assumes unlimited resources), logistic growth slows as the population approaches K.</p>
        <p>The solution is the sigmoid (S-shaped) curve: P(t) = K/(1 + Ae^(−rt)), where A = (K − P₀)/P₀. Growth is fastest at P = K/2 (the inflection point), and the population asymptotically approaches K.</p>
        <p>This equation appears in biology (population ecology), epidemiology (disease spread), chemistry (autocatalytic reactions), and machine learning (logistic regression).</p>
      </div>
    }
    faqItems={[
      { question: "What is the logistic growth equation?", answer: "dP/dt = rP(1 − P/K), where r is the intrinsic growth rate and K is the carrying capacity. The term (1 − P/K) represents environmental resistance that limits growth." },
      { question: "What is the solution to the logistic equation?", answer: "P(t) = K/(1 + ((K−P₀)/P₀)·e^(−rt)). This produces the characteristic S-shaped (sigmoid) curve." },
      { question: "What is the carrying capacity?", answer: "The maximum population K that the environment can sustain. As P approaches K, the growth rate dP/dt approaches zero." },
    ]}
    relatedLinks={[
      { label: "Population Growth DE Tutorial", href: "/differential-equation-calculator/tutorials/population-growth-differential-equation" },
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      { label: "Separation of Variables", href: "/differential-equation-calculator/methods/separation-of-variables" },
      { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
    ]}
  />
);

export default LogisticGrowthEquationPage;
