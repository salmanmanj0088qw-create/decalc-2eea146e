import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const SeparationOfVariablesPage = () => (
  <TutorialPageTemplate
    seoTitle="Separation of Variables — Method, Steps & Examples"
    seoDescription="Learn the separation of variables method for solving differential equations. Step-by-step tutorial with examples showing how to separate, integrate, and solve."
    canonicalPath="/differential-equation-calculator/methods/separation-of-variables/"
    h1="Separation of Variables"
    subtitle="Master the separation of variables technique for solving first-order ODEs and PDEs."
    exampleEquation="dy/dx = y·sin(x)"
    exampleDescription="Solve dy/dx = y·sin(x) by separating variables."
    steps={[
      { number: 1, title: "Separate variables", content: "Move all y terms to one side and x terms to the other.", result: "dy/y = sin(x) dx" },
      { number: 2, title: "Integrate both sides", content: "∫(1/y) dy = ∫sin(x) dx.", result: "ln|y| = −cos(x) + C₁" },
      { number: 3, title: "Solve for y", content: "Exponentiate both sides.", result: "y = Ce^(−cos(x))" },
    ]}
    finalAnswer="y = Ce^(−cos(x))"
    explanationTitle="The Method of Separation of Variables"
    explanationContent={
      <div className="space-y-3">
        <p><strong className="text-foreground">Separation of variables</strong> works when a first-order ODE can be written as g(y)dy = f(x)dx. You integrate both sides independently and solve for y.</p>
        <p>This is usually the first method taught in a differential equations course because it's the most intuitive. It also extends to PDEs, where assuming u(x,t) = X(x)T(t) separates a PDE into ordinary differential equations.</p>
      </div>
    }
    detailedTheory="Separation of variables is the most fundamental technique for solving first-order ordinary differential equations. A first-order ODE dy/dx = F(x,y) is called separable if F(x,y) can be written as a product f(x)·g(y). In this case, the equation becomes dy/g(y) = f(x)dx, and both sides can be integrated independently. The method relies on the fact that if two integrals are equal (plus a constant), their antiderivatives must also be related by a constant: ∫dy/g(y) = ∫f(x)dx + C. After integration, you obtain an implicit relationship between x and y that defines the solution. Sometimes this can be solved explicitly for y; other times, the implicit form is the best you can do. The existence and uniqueness of solutions is guaranteed by the Picard-Lindelöf theorem whenever f and g are continuous and g(y) ≠ 0. Values where g(y₀) = 0 give constant (equilibrium) solutions y = y₀ that must be checked separately — they can be singular solutions lost during the division by g(y). For partial differential equations, separation of variables takes a different but related form. Given a PDE like the heat equation ∂u/∂t = k·∂²u/∂x², we assume the solution has the product form u(x,t) = X(x)T(t). Substituting into the PDE and dividing by X·T yields T'/（kT) = X''/X. Since the left side depends only on t and the right only on x, both must equal a constant −λ (the separation constant). This produces two ODEs: X'' + λX = 0 and T' + kλT = 0, each solvable by standard methods. Boundary conditions determine the eigenvalues λₙ, and the general solution is a Fourier series superposition Σ BₙXₙ(x)Tₙ(t). This technique works for the wave equation, Laplace's equation, and Schrödinger's equation, making it one of the most powerful tools in mathematical physics."
    commonMistakes={[
      "Dividing by g(y) without checking if g(y) = 0 — this can lose equilibrium solutions",
      "Forgetting the absolute value in ln|y| when integrating 1/y",
      "Not including the constant of integration on one side (you only need C on one side, not both)",
      "Trying to separate equations that aren't separable — dy/dx = x + y cannot be separated",
      "Confusing ODE separation with PDE separation — the techniques are related but different",
      "Not verifying the solution by substituting back into the original equation"
    ]}
    proTips={[
      "Always check for equilibrium (constant) solutions first by setting g(y) = 0",
      "Place the constant of integration on whichever side makes the algebra simpler",
      "If the implicit solution H(y) = G(x) + C can't be solved for y, leave it in implicit form — that's perfectly valid",
      "For PDE separation, the separation constant λ is determined by boundary conditions and produces eigenvalues",
      "When solving separable equations in exams, verify your answer by differentiating implicitly",
      "Recognize common separable patterns: dy/dx = f(x)/g(y), dy/dx = f(x)·g(y), and autonomous equations dy/dx = g(y)"
    ]}
    realWorldApplications="Separation of variables is the gateway technique for modeling real-world phenomena. In radioactive decay, dN/dt = −λN separates to give N(t) = N₀e^(−λt), predicting the exponential decrease of radioactive atoms. In population biology, the logistic equation dP/dt = rP(1−P/K) is separable and yields the sigmoid growth curve used in ecology, epidemiology, and market analysis. Newton's law of cooling dT/dt = −k(T−Tₐ) is separable and gives T(t) = Tₐ + (T₀−Tₐ)e^(−kt), essential for forensic science (time of death estimation) and food safety (cooling requirements). In chemistry, first-order reaction kinetics d[A]/dt = −k[A] are separable, giving the fundamental exponential decay law. For PDEs, separation of variables solves the heat equation (thermal engineering), wave equation (acoustics, electromagnetic theory), and Laplace's equation (electrostatics, fluid flow). The Fourier series solutions obtained this way are the mathematical foundation of signal processing, spectral analysis, and quantum mechanics."
    additionalExamples={[
      { equation: "dy/dx = xy", answer: "y = Ce^(x²/2)", note: "Separate: dy/y = x dx → ln|y| = x²/2 + C" },
      { equation: "dy/dx = (1+y²)/(1+x²)", answer: "arctan(y) = arctan(x) + C", note: "Both sides integrate to inverse tangent" },
      { equation: "x dy = y ln(y) dx", answer: "ln(ln(y)) = ln(x) + C → ln(y) = Ax", note: "Requires careful substitution: dy/(y·ln(y)) = dx/x" },
    ]}
    faqItems={[
      { question: "What is separation of variables?", answer: "A method for solving DEs by rewriting them so all x terms (including dx) are on one side and all y terms (including dy) are on the other, then integrating both sides." },
      { question: "When can you use separation of variables?", answer: "When the ODE can be written as dy/dx = f(x)·g(y). If the right side is a product of a function of x alone and a function of y alone, the equation is separable." },
      { question: "Can you use separation of variables for PDEs?", answer: "Yes! For PDEs, assume u(x,t) = X(x)T(t), substitute, and separate into ODEs. This works for the heat, wave, and Laplace equations with appropriate boundary conditions." },
      { question: "What are equilibrium solutions?", answer: "Constant solutions y = y₀ where g(y₀) = 0. These are found by setting the right-hand side equal to zero and are often lost when dividing by g(y) during separation." },
      { question: "How do you know if an equation is separable?", answer: "Try to factor the right side as f(x)·g(y). If you can't isolate x-terms from y-terms as a product, the equation is not separable. For example, dy/dx = x + y is NOT separable." },
      { question: "What is the difference between general and particular solutions?", answer: "The general solution contains an arbitrary constant C and represents a family of curves. A particular solution uses an initial condition to determine C, giving one specific curve." },
    ]}
    relatedLinks={[
      { label: "First Order ODE Solver", href: "/differential-equation-calculator/solvers/first-order-ode-solver" },
      { label: "Integrating Factor Calculator", href: "/differential-equation-calculator/calculators/integrating-factor-calculator" },
      { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
      { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
    ]}
  />
);

export default SeparationOfVariablesPage;
