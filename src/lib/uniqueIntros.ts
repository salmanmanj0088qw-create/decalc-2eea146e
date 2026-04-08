/**
 * Generates a unique, human-written introduction paragraph based on the page's
 * h1, type, and content context. This avoids templated/repetitive openings
 * that Google's Helpful Content system penalizes.
 */
export function generateUniqueIntro(
  h1: string,
  type: string,
  exampleEquation?: string,
  slug?: string
): string {
  const h1Lower = h1.toLowerCase();

  // Category-specific intro banks with varied openings
  if (type === "calculator" || type === "solver") {
    if (h1Lower.includes("laplace")) {
      return "The Laplace transform bridges the gap between differential equations and algebra — turning complex time-domain problems into straightforward algebraic ones. Whether you're analyzing circuit transients or modeling mechanical vibrations, this calculator walks you through every step of the transformation process.";
    }
    if (h1Lower.includes("euler method")) {
      return "When exact solutions elude us, Euler's method offers a reliable numerical path forward. This simple yet powerful algorithm approximates solutions by marching forward in small steps — and understanding its mechanics is essential for any aspiring engineer or scientist.";
    }
    if (h1Lower.includes("slope field")) {
      return "Before solving a differential equation analytically, visualizing its slope field reveals the qualitative behavior of all possible solutions at a glance. This tool generates the direction field for your ODE, helping you build geometric intuition that complements algebraic techniques.";
    }
    if (h1Lower.includes("integrating factor")) {
      return "Not every first-order ODE separates neatly. When you encounter a linear equation that resists simple methods, the integrating factor technique transforms it into an exact derivative — making the solution fall out through a single integration.";
    }
    if (h1Lower.includes("exact equation")) {
      return "Exact differential equations hide a beautiful structure: the left-hand side is secretly a total differential of some potential function F(x,y). Recognizing and exploiting this structure yields elegant solutions without the need for guesswork.";
    }
    if (h1Lower.includes("bernoulli")) {
      return "Bernoulli equations look nonlinear at first glance, but a clever substitution reduces them to standard linear form. This transformation — discovered by Jacob Bernoulli in 1695 — remains one of the most elegant tricks in the ODE toolkit.";
    }
    if (h1Lower.includes("chain rule")) {
      return "The chain rule is the workhorse of differentiation — it handles composite functions by peeling back layers one at a time. Mastering it unlocks implicit differentiation, related rates, and most real-world derivative calculations.";
    }
    if (h1Lower.includes("partial derivative")) {
      return "In multivariable calculus, partial derivatives measure how a function changes when you nudge just one variable while holding the others fixed. They're the building blocks of gradient vectors, tangent planes, and optimization in higher dimensions.";
    }
    if (h1Lower.includes("discriminant")) {
      return "The discriminant Δ = b² − 4ac is a single number that reveals the nature of a quadratic's roots before you even solve the equation. It tells you whether to expect two real roots, a repeated root, or complex conjugates — critical information in both algebra and differential equations.";
    }
    if (h1Lower.includes("power series")) {
      return "When standard solution methods hit a wall, power series step in to express solutions as infinite polynomials. This approach works for variable-coefficient ODEs near ordinary points and is the foundation for understanding Bessel functions, Legendre polynomials, and other special functions.";
    }
    if (h1Lower.includes("anti-derivative") || h1Lower.includes("antiderivative")) {
      return "Finding an antiderivative reverses the process of differentiation — you're searching for the function whose derivative matches your integrand. It's the core skill behind evaluating definite integrals and solving separable differential equations.";
    }
    if (h1Lower.includes("quotient rule")) {
      return "When you need the derivative of one function divided by another, the quotient rule provides the formula. While it can be derived from the product rule and chain rule, having it as a standalone tool saves time on exam problems and engineering calculations.";
    }
    if (h1Lower.includes("inflection point")) {
      return "Inflection points mark where a curve switches from concaving upward to downward (or vice versa). Finding them requires the second derivative — and understanding them deepens your grasp of function behavior beyond simple maxima and minima.";
    }
    if (h1Lower.includes("implicit differentiation")) {
      return "Not every relationship between x and y can be written as y = f(x). Implicit differentiation handles equations like x² + y² = 1 by differentiating both sides with respect to x and solving for dy/dx — a technique essential for curves, surfaces, and related rates problems.";
    }
    if (h1Lower.includes("u-substitution")) {
      return "U-substitution is the integration counterpart of the chain rule. By recognizing the inner function and substituting u for it, you transform a complicated integral into a simpler one — often reducing it to a basic formula you already know.";
    }
    if (h1Lower.includes("equilibrium")) {
      return "Equilibrium solutions are the steady states of a dynamical system — the values where change stops. Finding and classifying them as stable or unstable reveals the long-term fate of solutions without solving the equation explicitly.";
    }
    if (h1Lower.includes("autonomous")) {
      return "Autonomous equations depend only on the state variable, not on time. This time-invariance gives them special geometric properties: their phase lines and equilibrium structure tell the complete qualitative story of every solution.";
    }
    if (h1Lower.includes("polynomial expansion")) {
      return "Expanding polynomials transforms factored form into standard form, revealing individual coefficients that are essential for analysis, graphing, and connecting to the coefficients of differential equations.";
    }
    if (h1Lower.includes("domain") && h1Lower.includes("range")) {
      return "Understanding a function's domain and range is the first step in any analysis — it tells you which inputs are valid and which outputs are possible. This foundational concept prevents errors in calculus, differential equations, and applied modeling.";
    }
    // Generic calculator/solver intro
    return `Understanding ${h1.replace(/Calculator|Solver/gi, "").trim()} is a key mathematical skill that connects theory to practice. This tool provides step-by-step solutions so you can verify your work, learn the method, and build confidence for exams and real-world applications.`;
  }

  if (type === "tutorial" || type === "method") {
    if (h1Lower.includes("separation of variables")) {
      return "Separation of variables is often the first technique students learn for solving differential equations — and for good reason. When applicable, it reduces an ODE to two independent integrals, one in x and one in y, making the solution process mechanical and transparent.";
    }
    if (h1Lower.includes("laplace transform")) {
      return "The Laplace transform isn't just a computational trick — it's a fundamentally different way of thinking about differential equations. By shifting from the time domain to the frequency domain, it converts calculus into algebra and naturally incorporates initial conditions.";
    }
    if (h1Lower.includes("introduction to differential equations")) {
      return "Differential equations are the mathematical language of change. From Newton's laws of motion to the spread of diseases, any phenomenon that evolves over time or space can be modeled by a differential equation. This tutorial builds your foundation from the ground up.";
    }
    if (h1Lower.includes("slope field")) {
      return "Slope fields provide a visual roadmap for differential equations. By plotting tiny line segments whose slopes match dy/dx at each point, you can sketch solution curves without solving anything — building the geometric intuition that underpins analytical methods.";
    }
    if (h1Lower.includes("logistic growth")) {
      return "The logistic equation captures a fundamental reality: unlimited growth can't last forever. By introducing a carrying capacity, it models populations, tumor growth, market saturation, and technology adoption with surprising accuracy.";
    }
    if (h1Lower.includes("exactness")) {
      return "The concept of exactness connects differential equations to multivariable calculus in a deep way. An exact equation is a total differential in disguise — and recognizing this structure is the key to unlocking its solution.";
    }
    if (h1Lower.includes("undetermined coefficients")) {
      return "The method of undetermined coefficients is a systematic guessing strategy: you propose a solution form, substitute it into the equation, and determine the unknown constants by matching terms. It's fast, elegant, and works for a wide class of nonhomogeneous linear ODEs.";
    }
    if (h1Lower.includes("variation of parameters")) {
      return "When undetermined coefficients can't handle the forcing function, variation of parameters steps up as a universal method. It works for any nonhomogeneous linear ODE — at the cost of requiring an integral that may be harder to evaluate.";
    }
    if (h1Lower.includes("partial derivative")) {
      return "Partial derivatives extend the concept of slope to functions of multiple variables. By holding all variables constant except one, you isolate the effect of each input — a technique fundamental to optimization, physics, and machine learning.";
    }
    if (h1Lower.includes("implicit differentiation")) {
      return "Implicit differentiation liberates you from the constraint y = f(x). Many important curves — circles, ellipses, folium of Descartes — are defined implicitly, and differentiating them requires treating y as a function of x throughout.";
    }
    if (h1Lower.includes("power series")) {
      return "Power series solutions extend the reach of differential equations far beyond what elementary methods can handle. By representing solutions as infinite sums, this technique handles variable-coefficient ODEs and produces the special functions that pervade mathematical physics.";
    }
    if (h1Lower.includes("population growth")) {
      return "Population modeling with differential equations connects mathematics to ecology, epidemiology, and resource management. From exponential growth to logistic saturation, these models reveal how simple assumptions about birth and death rates shape population dynamics.";
    }
    if (h1Lower.includes("orthogonal trajectories")) {
      return "Orthogonal trajectories are curves that intersect a given family of curves at right angles. Finding them is a beautiful application of differential equations with practical significance in electric field lines, heat flow, and fluid dynamics.";
    }
    // Generic tutorial intro
    return `This tutorial provides a thorough treatment of ${h1.replace(/Tutorial|Guide|Method/gi, "").trim()}, building from fundamental concepts to advanced applications. Each section includes worked examples and practical insights drawn from real mathematical practice.`;
  }

  if (type === "example") {
    if (h1Lower.includes("discriminant")) {
      return "Working through discriminant problems step-by-step builds the pattern recognition you need for quick identification on exams. This example shows the complete process, from extracting coefficients to interpreting the result geometrically.";
    }
    if (h1Lower.includes("intercept")) {
      return "Finding intercepts of a quadratic involves setting x or y to zero and solving — but understanding what those intercepts mean graphically and in context separates mechanical computation from genuine mathematical comprehension.";
    }
    // Generic example intro
    return `This worked example demonstrates the complete solution process from start to finish. Follow each step carefully, then try similar problems on your own to solidify your understanding of ${h1.replace(/Example|Worked/gi, "").trim()}.`;
  }

  if (type === "solve") {
    if (exampleEquation) {
      return `Here's the complete step-by-step solution for ${exampleEquation}. We break down every algebraic manipulation and explain the reasoning behind each step, so you can apply the same technique to similar problems confidently.`;
    }
    return "This quick-solve page delivers the answer immediately, with full justification below. Each step is annotated with the mathematical rule being applied, so you learn the method while getting the result.";
  }

  return `Explore this comprehensive resource on ${h1}, with step-by-step solutions, expert tips, and practice problems designed to deepen your mathematical understanding.`;
}
