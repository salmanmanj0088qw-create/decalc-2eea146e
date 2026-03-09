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
    detailedTheory="Population modeling through differential equations has a rich history beginning with Thomas Malthus (1798), who proposed that population grows exponentially: dP/dt = rP, giving P(t) = P₀e^(rt). While mathematically elegant, this model is unrealistic for long-term predictions because no population can grow indefinitely. The parameter r (intrinsic growth rate) is the difference between birth rate b and death rate d: r = b − d. When r > 0, the population grows; r < 0, it declines; r = 0, it remains constant. The doubling time for exponential growth is t_d = ln(2)/r ≈ 0.693/r. Pierre-François Verhulst (1838) introduced the logistic model dP/dt = rP(1 − P/K), which includes density-dependent growth limitation through the carrying capacity K. This model has become the foundation of mathematical ecology. More complex models address the limitations of simple exponential and logistic growth. The Gompertz model dP/dt = −rP·ln(P/K) is used extensively in tumor growth modeling because it better captures the deceleration of growth in biological systems. The Allee effect model dP/dt = rP(P/A − 1)(1 − P/K) introduces a minimum viable population A — below this threshold, the population declines to extinction due to difficulty finding mates, inbreeding, or loss of cooperative behaviors. Predator-prey dynamics are modeled by the Lotka-Volterra system: dx/dt = αx − βxy (prey) and dy/dt = δxy − γy (predator). These coupled nonlinear ODEs produce cyclic oscillations in both populations, famously validated by the Hudson's Bay Company fur trade records showing lynx-hare cycles. The SIR model for disease spread (dS/dt = −βSI, dI/dt = βSI − γI, dR/dt = γI) determines the basic reproduction number R₀ = β/γ — if R₀ > 1, an epidemic occurs. Stochastic extensions and spatial models (reaction-diffusion equations) further refine these deterministic frameworks."
    commonMistakes={[
      "Using exponential growth for long-term predictions — all real populations have resource limits",
      "Confusing growth rate r with doubling time — they're related by t_d = ln(2)/r, not t_d = 1/r",
      "Forgetting that the logistic model assumes instantaneous response to population density — time delays can cause oscillations",
      "Applying single-species models to interacting populations — predator-prey and competition require coupled systems",
      "Not distinguishing between continuous and discrete models — for organisms with distinct generations, use difference equations",
      "Assuming carrying capacity K is constant — in reality, K changes with environmental conditions"
    ]}
    proTips={[
      "Start with the exponential model for short-term estimates, switch to logistic for long-term predictions",
      "The half-life formula t₁/₂ = ln(2)/|r| works for decay (r < 0) — it's the same formula as doubling time",
      "For fitting data to the logistic model: estimate K from the plateau, r from the initial growth rate, and check the inflection at K/2",
      "Phase line analysis quickly shows stability without solving: mark equilibria on a vertical line and arrows showing dP/dt direction",
      "The logistic equation is a Bernoulli equation — use v = 1/P substitution for an elegant algebraic solution",
      "For predator-prey systems, look for conserved quantities — the Lotka-Volterra system has a conserved function along orbits"
    ]}
    realWorldApplications="Population differential equations are used across biology, ecology, epidemiology, and social science. In wildlife management, logistic models determine maximum sustainable harvest rates — the optimal harvest is rK/4 when the population is at K/2. In fisheries, the Schaefer model combines logistic growth with harvest: dP/dt = rP(1−P/K) − qEP, where E is fishing effort and q is catchability. In epidemiology, the SIR model and its variants (SEIR, SEIRS) predicted COVID-19 spread, informed lockdown policies, and guided vaccination strategies. The basic reproduction number R₀ determines whether an infection becomes epidemic: R₀ > 1 means the disease spreads, R₀ < 1 means it dies out. In conservation biology, minimum viable population analysis uses stochastic versions of these DEs to estimate extinction risk. In microbiology, bacterial growth in bioreactors follows logistic dynamics with controllable parameters (temperature, nutrients), enabling optimization of antibiotic production and fermentation processes. In ecology, the competitive exclusion principle (Gause's law) emerges from Lotka-Volterra competition models. In demography, age-structured population models (the McKendrick-von Foerster equation) use PDEs to track population dynamics across age classes."
    additionalExamples={[
      { equation: "dP/dt = −0.05P, P(0) = 500 (decay)", answer: "P(t) = 500e^(−0.05t)", note: "Half-life = ln(2)/0.05 ≈ 13.9 time units — models radioactive decay or population decline" },
      { equation: "dx/dt = 2x−0.01xy, dy/dt = 0.005xy−0.5y", answer: "Periodic oscillations around (100, 200)", note: "Lotka-Volterra predator-prey: equilibrium at x*=γ/δ, y*=α/β" },
      { equation: "dP/dt = 0.1P(P/50 − 1)(1 − P/200)", answer: "Allee effect: P=50 unstable, P=200 stable", note: "Below P=50, population goes extinct; above 50, it grows toward 200" },
    ]}
    faqItems={[
      { question: "What is the differential equation for population growth?", answer: "The basic model is dP/dt = rP (exponential growth). The more realistic model is dP/dt = rP(1 − P/K) (logistic growth) which includes a carrying capacity." },
      { question: "What is the doubling time formula?", answer: "For exponential growth P = P₀e^(rt), the doubling time is t_d = ln(2)/r ≈ 0.693/r." },
      { question: "What are Lotka-Volterra equations?", answer: "A system of coupled DEs modeling predator-prey dynamics: dx/dt = αx − βxy (prey), dy/dt = δxy − γy (predator). They produce cyclic population oscillations." },
      { question: "What is the basic reproduction number R₀?", answer: "R₀ = β/γ in the SIR model, representing the average number of secondary infections from one infected individual. If R₀ > 1, an epidemic occurs." },
      { question: "What is the Allee effect?", answer: "A phenomenon where populations below a critical threshold decline to extinction due to difficulty finding mates, reduced cooperative defense, or inbreeding depression." },
      { question: "Can population models predict the future accurately?", answer: "Models provide qualitative insight and short-term forecasts, but long-term predictions depend heavily on parameter estimates and model assumptions. Stochastic models capture uncertainty." },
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
