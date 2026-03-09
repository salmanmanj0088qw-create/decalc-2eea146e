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
    detailedTheory="The logistic equation was first proposed by Pierre-François Verhulst in 1838 as an improvement over the Malthusian exponential growth model. The key insight is that growth rate decreases linearly as population approaches the carrying capacity. Writing dP/dt = rP(1 − P/K), the factor (1 − P/K) represents environmental resistance: when P ≪ K, growth is approximately exponential (dP/dt ≈ rP); when P approaches K, growth slows to zero; when P > K (overshoot), the population actually decreases. Solving the logistic equation by separation of variables: dP/[P(1−P/K)] = r dt. Using partial fractions: [1/P + (1/K)/(1−P/K)]dP = r dt. Integrating: ln|P| − ln|1−P/K| = rt + C. This gives P/(K−P) = Ae^(rt), where A = P₀/(K−P₀). Solving for P: P(t) = K/(1 + ((K−P₀)/P₀)e^(−rt)). The inflection point occurs at P = K/2, where d²P/dt² = 0 and growth is fastest: (dP/dt)_max = rK/4. This is important in epidemiology — the inflection point marks peak infection rate. Equilibrium analysis reveals two equilibria: P = 0 (unstable) and P = K (stable). Linearizing around P = K gives the relaxation time τ = 1/r. Phase line analysis confirms that solutions starting below K increase toward it, while solutions above K decrease toward it — K is a global attractor for positive initial conditions. Extensions include the Gompertz model dP/dt = −rP·ln(P/K) (used in tumor growth), the theta-logistic dP/dt = rP(1−(P/K)^θ), and harvesting models dP/dt = rP(1−P/K) − h (where h is the harvest rate), which exhibit bifurcations when h exceeds rK/4."
    commonMistakes={[
      "Confusing K (carrying capacity) with the growth rate r — K is the maximum sustainable population, r is the initial per-capita growth rate",
      "Forgetting that the inflection point is at P = K/2, not at K — maximum growth rate occurs at half the carrying capacity",
      "Not recognizing that P > K leads to population decrease, not continued growth",
      "Using the exponential model dP/dt = rP when the logistic model is more appropriate — exponential growth is unrealistic long-term",
      "Incorrect partial fraction decomposition when solving — 1/[P(1−P/K)] requires careful handling",
      "Assuming the logistic model applies in all situations — it fails for Allee effects, structured populations, and interacting species"
    ]}
    proTips={[
      "The logistic curve is a sigmoid: starts exponential, has maximum slope at P = K/2, then levels off at K",
      "To estimate parameters from data: r is the initial exponential growth rate, K is the eventual plateau value",
      "The time to reach K/2 from P₀ is t* = (1/r)·ln((K−P₀)/P₀) — useful for predictions",
      "For harvesting problems, the maximum sustainable yield is h* = rK/4, achieved when P = K/2",
      "The logistic equation is a Bernoulli equation with n = 2 — it can be solved via the substitution v = 1/P",
      "In epidemiology, the logistic model approximates the cumulative case curve for a simple epidemic"
    ]}
    realWorldApplications="The logistic equation is one of the most widely applied differential equations in science. In ecology, it models population dynamics of species from bacteria to large mammals, with carrying capacity determined by food, space, and habitat quality. In epidemiology, the SIS (susceptible-infected-susceptible) model reduces to a logistic equation for disease prevalence, predicting epidemic curves and herd immunity thresholds. The COVID-19 pandemic saw extensive use of logistic models for early forecasting. In marketing, the adoption of new technologies follows logistic curves (the Bass diffusion model), explaining the S-shaped adoption of smartphones, social media platforms, and electric vehicles. In chemistry, autocatalytic reactions where the product catalyzes its own formation follow logistic kinetics. In machine learning, the logistic function σ(x) = 1/(1+e^(−x)) is the activation function in logistic regression and neural networks — the word 'logistic' in logistic regression comes directly from this differential equation. In fisheries management, the maximum sustainable yield (rK/4) determines optimal fishing quotas. In microbiology, bacterial growth in batch cultures follows the logistic pattern: lag phase, exponential phase, stationary phase."
    additionalExamples={[
      { equation: "dP/dt = 0.1P(1−P/500), P(0)=50", answer: "P(t) = 500/(1 + 9e^(−0.1t))", note: "Population reaches K/2 = 250 at t = ln(9)/0.1 ≈ 22 time units" },
      { equation: "dP/dt = 2P(1−P/1000)−100 (harvesting)", answer: "Equilibria at P = 947.2 (stable) and P = 52.8 (unstable)", note: "Harvesting h = 100 < rK/4 = 500, so sustainable population exists" },
      { equation: "dN/dt = 0.5N(1−N/200), N(0)=400 (overshoot)", answer: "N(t) = 200/(1 − e^(−0.5t))", note: "Starting above K causes population decline toward carrying capacity" },
    ]}
    faqItems={[
      { question: "What is the logistic growth equation?", answer: "dP/dt = rP(1 − P/K), where r is the intrinsic growth rate and K is the carrying capacity. The term (1 − P/K) represents environmental resistance that limits growth." },
      { question: "What is the solution to the logistic equation?", answer: "P(t) = K/(1 + ((K−P₀)/P₀)·e^(−rt)). This produces the characteristic S-shaped (sigmoid) curve." },
      { question: "What is the carrying capacity?", answer: "The maximum population K that the environment can sustain. As P approaches K, the growth rate dP/dt approaches zero." },
      { question: "Where is the inflection point?", answer: "At P = K/2 (half the carrying capacity). This is where the population grows fastest and the growth curve changes from concave up to concave down." },
      { question: "What happens if P₀ > K?", answer: "If the initial population exceeds the carrying capacity, dP/dt < 0 and the population decreases toward K. The logistic model is self-correcting." },
      { question: "How does the logistic equation relate to the Bernoulli equation?", answer: "The logistic equation is a Bernoulli equation with n = 2. The substitution v = 1/P transforms it into a linear first-order ODE." },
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
