/**
 * glossaryTerms.ts
 *
 * Comprehensive A–Z math glossary — 400+ definitions covering algebra,
 * calculus, differential equations, linear algebra, series, transforms,
 * numerical methods, applied math, statistics, discrete math, complex
 * analysis, topology, set theory, logic, and number theory.
 *
 * Each term is short enough for a definition list but rich enough to
 * stand alone in JSON-LD DefinedTerm schema. Many entries link to
 * dedicated calculator/tutorial pages on the site for internal-link
 * authority flow.
 */

export interface GlossaryTerm {
  /** Term name (canonical capitalization) */
  term: string;
  /** Plain-language definition, 1–3 sentences */
  definition: string;
  /** Optional canonical site path that explains this term in depth */
  href?: string;
  /** Topic bucket for cluster grouping */
  category:
    | "algebra"
    | "calculus"
    | "ode"
    | "pde"
    | "linear-algebra"
    | "series"
    | "transforms"
    | "numerical"
    | "applied"
    | "geometry"
    | "statistics"
    | "discrete"
    | "complex"
    | "topology"
    | "set-theory"
    | "logic"
    | "number-theory"
    | "general";
}

export const glossaryTerms: GlossaryTerm[] = [
  // ===== A =====
  { term: "Absolute Value", definition: "The non-negative magnitude of a real number, written |x|. Equals x if x ≥ 0 and −x otherwise.", category: "algebra" },
  { term: "Adjoint Matrix", definition: "The transpose of the cofactor matrix. Used to compute the inverse: A⁻¹ = adj(A)/det(A) when det(A) ≠ 0.", category: "linear-algebra" },
  { term: "Algebraic Equation", definition: "An equation built from polynomials, rational expressions, or radicals that contains no derivatives or integrals.", category: "algebra" },
  { term: "Algebraic Multiplicity", definition: "The number of times an eigenvalue appears as a root of the characteristic polynomial of a square matrix.", category: "linear-algebra" },
  { term: "Anti-derivative", definition: "A function F(x) whose derivative equals f(x). Also called an indefinite integral; differs from any other antiderivative by a constant.", href: "/calculators/anti-derivative-calculator", category: "calculus" },
  { term: "Argand Diagram", definition: "A graphical representation of a complex number a + bi as a point (a, b) in the complex plane.", category: "general" },
  { term: "Arithmetic Sequence", definition: "A sequence in which each term differs from the previous by a fixed common difference d.", category: "series" },
  { term: "Asymptote", definition: "A line that a curve approaches but never touches. Asymptotes can be horizontal, vertical, or oblique.", category: "calculus" },
  { term: "Augmented Matrix", definition: "A matrix formed by appending the constant column to the coefficient matrix of a linear system, used in Gaussian elimination.", category: "linear-algebra" },
  { term: "Autonomous Equation", definition: "A differential equation in which the independent variable does not appear explicitly, e.g. dy/dt = f(y).", category: "ode" },

  // ===== B =====
  { term: "Basis", definition: "A linearly independent set of vectors that spans a vector space. Every vector in the space is a unique linear combination of basis vectors.", category: "linear-algebra" },
  { term: "Bernoulli Equation", definition: "A first-order ODE of the form y' + P(x)y = Q(x)yⁿ. Reduced to a linear equation by the substitution v = y^(1−n).", href: "/calculators/bernoulli-equation-calculator", category: "ode" },
  { term: "Bessel Function", definition: "Solutions Jₙ(x) and Yₙ(x) of Bessel's equation x²y'' + xy' + (x² − n²)y = 0, arising in cylindrical-symmetry physics problems.", category: "series" },
  { term: "Big-O Notation", definition: "Describes the asymptotic upper bound on a function's growth rate. f(x) = O(g(x)) means |f| ≤ C·|g| for large x.", category: "general" },
  { term: "Binomial Theorem", definition: "Expands (a + b)ⁿ as the sum of C(n,k)·aⁿ⁻ᵏ·bᵏ for k = 0 to n, where C(n,k) is the binomial coefficient.", category: "algebra" },
  { term: "Boundary Condition", definition: "A constraint specified at the boundary of a domain, used to select a particular solution of a PDE or boundary-value problem.", category: "pde" },
  { term: "Boundary Value Problem (BVP)", definition: "A differential equation together with values of the unknown function specified at two or more points (typically the endpoints).", category: "ode" },

  // ===== C =====
  { term: "Cauchy–Euler Equation", definition: "A linear ODE of the form ax²y'' + bxy' + cy = 0. Solved with the trial solution y = xʳ.", category: "ode" },
  { term: "Chain Rule", definition: "If y = f(g(x)) then dy/dx = f'(g(x))·g'(x). Used to differentiate compositions of functions.", href: "/calculators/chain-rule-calculator", category: "calculus" },
  { term: "Characteristic Equation", definition: "An algebraic equation whose roots determine the form of solutions to a linear ODE or eigenvalue problem.", category: "ode" },
  { term: "Cofactor", definition: "The signed minor (−1)^(i+j)·Mᵢⱼ of a matrix entry. Used in Laplace expansion of determinants.", category: "linear-algebra" },
  { term: "Complementary Solution", definition: "The general solution of the homogeneous part of a linear ODE, denoted yₕ or yc.", category: "ode" },
  { term: "Complex Conjugate", definition: "For z = a + bi, the conjugate is z̄ = a − bi. Multiplying gives z·z̄ = a² + b² (the modulus squared).", category: "algebra" },
  { term: "Conditional Convergence", definition: "A series that converges but whose absolute series ∑|aₙ| diverges. Term reordering can change the sum.", category: "series" },
  { term: "Conservative Vector Field", definition: "A vector field F that equals the gradient of some scalar potential φ. Equivalent to ∮F·dr = 0 around any closed loop.", category: "applied" },
  { term: "Continuity", definition: "A function f is continuous at x = a if lim_{x→a} f(x) = f(a). Continuous functions have no jumps, holes, or vertical asymptotes.", category: "calculus" },
  { term: "Convergence", definition: "A sequence or series converges if it approaches a finite limit. Otherwise it diverges.", category: "series" },
  { term: "Convolution", definition: "An operation (f*g)(t) = ∫₀ᵗ f(τ)g(t−τ)dτ. Crucial for Laplace transforms of products and signal processing.", category: "transforms" },
  { term: "Coupled System", definition: "A system of differential equations in which multiple unknown functions appear in each equation, requiring simultaneous solution.", category: "ode" },
  { term: "Cramer's Rule", definition: "A formula for solving an n×n linear system using ratios of determinants. Practical only for small systems.", category: "linear-algebra" },
  { term: "Critical Point", definition: "A point where the derivative is zero or undefined. Candidate location for a local maximum, minimum, or saddle point.", category: "calculus" },
  { term: "Curl", definition: "The vector ∇×F measuring a field's rotation. Zero curl indicates an irrotational (conservative in simply connected regions) field.", category: "applied" },

  // ===== D =====
  { term: "Definite Integral", definition: "The integral ∫ₐᵇ f(x)dx, equal to the signed area between f(x) and the x-axis from a to b.", category: "calculus" },
  { term: "Degree of an Equation", definition: "The highest power of the unknown after rationalising radicals. For DEs, the highest power of the highest-order derivative.", category: "ode" },
  { term: "Determinant", definition: "A scalar det(A) computed from a square matrix that detects invertibility (det ≠ 0) and measures volume scaling under the linear map.", category: "linear-algebra" },
  { term: "Derivative", definition: "The instantaneous rate of change f'(x) = lim_{h→0} (f(x+h) − f(x))/h. Geometrically the slope of the tangent line.", category: "calculus" },
  { term: "Diagonalization", definition: "Writing a matrix as A = PDP⁻¹ where D is diagonal. Possible iff A has n linearly independent eigenvectors.", category: "linear-algebra" },
  { term: "Differential", definition: "A small change dy = f'(x)dx in y resulting from a small change dx in x; used in the chain rule and substitution.", category: "calculus" },
  { term: "Differential Equation", definition: "An equation containing one or more derivatives of an unknown function. Ordinary (ODE) if one variable, partial (PDE) if several.", href: "/", category: "ode" },
  { term: "Dirac Delta", definition: "A generalised function δ(t) that is zero everywhere except at t = 0 and integrates to 1. Models impulses in physics.", category: "transforms" },
  { term: "Direction Field", definition: "A grid of small slope segments showing dy/dx at each point — gives a qualitative picture of ODE solutions without solving.", href: "/calculators/slope-field-calculator", category: "ode" },
  { term: "Discriminant", definition: "For ax² + bx + c, the quantity Δ = b² − 4ac. Determines the nature of the roots: two real (Δ > 0), one repeated (Δ = 0), two complex (Δ < 0).", href: "/calculators/discriminant-calculator", category: "algebra" },
  { term: "Divergence", definition: "The scalar ∇·F measuring the net outflow of a vector field per unit volume. Appears in conservation laws and the divergence theorem.", category: "applied" },
  { term: "Domain", definition: "The set of all valid input values for a function. Restricted by division by zero, square roots of negatives, log of non-positives, etc.", href: "/calculators/domain-range-calculator", category: "algebra" },
  { term: "Dot Product", definition: "u · v = u₁v₁ + ... + uₙvₙ. Equals |u||v|cos θ. Zero indicates orthogonality.", category: "linear-algebra" },

  // ===== E =====
  { term: "Eigenvalue", definition: "A scalar λ such that Av = λv for some non-zero vector v. Roots of det(A − λI) = 0.", category: "linear-algebra" },
  { term: "Eigenvector", definition: "A non-zero vector v that satisfies Av = λv for some eigenvalue λ. Direction preserved under the linear transformation A.", category: "linear-algebra" },
  { term: "Equilibrium Solution", definition: "A constant solution y = c of an autonomous ODE for which f(c) = 0. Stability is determined by f'(c).", category: "ode" },
  { term: "Euler's Formula", definition: "e^(iθ) = cos θ + i sin θ. Connects exponentials, trig, and complex numbers; foundation of Fourier analysis.", category: "general" },
  { term: "Euler's Method", definition: "A first-order numerical scheme for ODEs: yₙ₊₁ = yₙ + h·f(xₙ, yₙ). Simple but only first-order accurate.", href: "/calculators/euler-method-calculator", category: "numerical" },
  { term: "Exact Equation", definition: "A first-order ODE M(x,y)dx + N(x,y)dy = 0 with ∂M/∂y = ∂N/∂x; solved by finding a potential function ψ.", href: "/solvers/exact-equation-solver", category: "ode" },
  { term: "Existence and Uniqueness Theorem", definition: "Conditions under which a differential equation has exactly one solution through a given initial point. Picard–Lindelöf for ODEs.", category: "ode" },
  { term: "Explicit Solution", definition: "A solution expressed in the form y = f(x) — y is given directly as a function of x.", category: "ode" },
  { term: "Exponential Function", definition: "f(x) = aˣ for a > 0. The natural exponential e^x is the unique exponential equal to its own derivative.", category: "calculus" },
  { term: "Extrema", definition: "Maximum or minimum values of a function, either local (within a neighborhood) or global (over the whole domain).", category: "calculus" },

  // ===== F =====
  { term: "Factorial", definition: "n! = n·(n−1)·...·2·1, with 0! = 1. Counts permutations and appears in series expansions.", category: "general" },
  { term: "FOIL", definition: "Mnemonic for expanding (a + b)(c + d) = ac + ad + bc + bd: First, Outside, Inside, Last.", category: "algebra" },
  { term: "Fourier Series", definition: "Representation of a periodic function as an infinite sum of sines and cosines: f(x) = a₀/2 + ∑(aₙcos nx + bₙsin nx).", category: "transforms" },
  { term: "Fourier Transform", definition: "The integral F(ω) = ∫f(t)e^(−iωt)dt that decomposes a function into its frequency components.", category: "transforms" },
  { term: "Frobenius Method", definition: "A power-series method for ODEs near a regular singular point, using y = ∑aₙx^(n+r) with an indicial exponent r.", category: "series" },
  { term: "Function", definition: "A rule that assigns to each input exactly one output. Notation: f: A → B with f(x) ∈ B.", category: "general" },
  { term: "Fundamental Set of Solutions", definition: "A linearly independent set of n solutions to an n-th order linear ODE; their span equals the entire solution space.", category: "ode" },
  { term: "Fundamental Theorem of Calculus", definition: "Connects differentiation and integration: ∫ₐᵇ f'(x)dx = f(b) − f(a) and d/dx ∫ₐˣ f(t)dt = f(x).", category: "calculus" },

  // ===== G =====
  { term: "Gamma Function", definition: "Γ(n) = ∫₀^∞ t^(n−1)e^(−t)dt. Generalises the factorial: Γ(n+1) = n! for non-negative integers.", category: "general" },
  { term: "Gauss–Jordan Elimination", definition: "Row-reduction algorithm that converts a matrix to reduced row-echelon form, used to solve linear systems and compute inverses.", category: "linear-algebra" },
  { term: "General Solution", definition: "A solution of an ODE containing arbitrary constants representing the entire solution family before initial conditions are applied.", href: "/solvers/general-solution-calculator", category: "ode" },
  { term: "Geometric Series", definition: "A series ∑arⁿ. Converges to a/(1 − r) when |r| < 1.", category: "series" },
  { term: "Gradient", definition: "The vector ∇f = (∂f/∂x, ∂f/∂y, ...) pointing in the direction of steepest ascent of a scalar field f.", category: "applied" },
  { term: "Green's Function", definition: "The impulse response G(x, ξ) of a linear differential operator. Solutions are obtained via convolution with the source term.", category: "pde" },

  // ===== H =====
  { term: "Heaviside Step Function", definition: "u(t) = 0 for t < 0 and 1 for t ≥ 0. Models switching behavior in piecewise sources.", category: "transforms" },
  { term: "Hessian Matrix", definition: "The matrix of second-order partial derivatives. Its definiteness classifies critical points of multivariable functions.", category: "calculus" },
  { term: "Homogeneous Equation", definition: "A linear differential equation whose right-hand side is zero. Solutions form a vector space.", category: "ode" },
  { term: "Hyperbolic Functions", definition: "sinh, cosh, tanh defined via e^x: cosh x = (eˣ + e⁻ˣ)/2 and sinh x = (eˣ − e⁻ˣ)/2.", category: "calculus" },

  // ===== I =====
  { term: "Identity Matrix", definition: "The square matrix Iₙ with 1s on the diagonal and 0s elsewhere; satisfies AI = IA = A.", category: "linear-algebra" },
  { term: "Implicit Differentiation", definition: "Differentiating both sides of an equation in x and y treating y as a function of x to find dy/dx.", href: "/calculators/implicit-differentiation-calculator", category: "calculus" },
  { term: "Implicit Solution", definition: "A solution given as an equation F(x, y) = 0 rather than y solved explicitly in terms of x.", category: "ode" },
  { term: "Improper Integral", definition: "An integral with infinite limits or an integrand with an infinite discontinuity; defined via limits.", category: "calculus" },
  { term: "Indefinite Integral", definition: "The family of antiderivatives ∫f(x)dx = F(x) + C. The constant C reflects the non-uniqueness of antiderivatives.", category: "calculus" },
  { term: "Inflection Point", definition: "A point where the concavity of a function changes (f'' changes sign). Located by solving f''(x) = 0 and verifying.", href: "/calculators/inflection-point-calculator", category: "calculus" },
  { term: "Initial Condition", definition: "A specified value y(x₀) = y₀ (and possibly derivatives) that picks out one particular solution from a family.", category: "ode" },
  { term: "Initial Value Problem (IVP)", definition: "A differential equation paired with initial conditions at a single point. Has a unique solution under mild regularity.", href: "/solvers/initial-value-problem-solver", category: "ode" },
  { term: "Integrating Factor", definition: "A function μ(x) = e^(∫P(x)dx) used to make a first-order linear ODE y' + P(x)y = Q(x) exact and integrable.", href: "/calculators/integrating-factor-calculator", category: "ode" },
  { term: "Integration by Parts", definition: "The formula ∫u dv = uv − ∫v du, derived from the product rule. Used when integrand is a product of mismatched functions.", category: "calculus" },
  { term: "Inverse Function", definition: "A function f⁻¹ that undoes f: f(f⁻¹(y)) = y and f⁻¹(f(x)) = x. Exists iff f is bijective on its domain/range.", category: "algebra" },
  { term: "Inverse Laplace Transform", definition: "The operation L⁻¹{F(s)} = f(t) that recovers a time-domain function from its Laplace transform, often via partial fractions.", category: "transforms" },
  { term: "Inverse Matrix", definition: "A matrix A⁻¹ satisfying AA⁻¹ = I. Exists iff det(A) ≠ 0. For 2×2: swap diagonal, negate off-diagonal, divide by det.", category: "linear-algebra" },
  { term: "Irrational Number", definition: "A real number that cannot be expressed as a ratio of integers, e.g. π, √2, e.", category: "general" },

  // ===== J =====
  { term: "Jacobian", definition: "The matrix of first-order partial derivatives of a vector-valued function. Its determinant scales volumes under coordinate change.", category: "calculus" },
  { term: "Jordan Form", definition: "A block-diagonal canonical form for any square matrix over an algebraically closed field, generalising diagonalization.", category: "linear-algebra" },

  // ===== K =====
  { term: "Kernel", definition: "For a linear map T, the set ker(T) = {v : T(v) = 0}. Equivalently the null space of the associated matrix.", category: "linear-algebra" },
  { term: "Kronecker Delta", definition: "δᵢⱼ = 1 if i = j and 0 otherwise. Used as the components of the identity matrix in index notation.", category: "linear-algebra" },

  // ===== L =====
  { term: "L'Hôpital's Rule", definition: "If lim f/g is 0/0 or ∞/∞, then lim f/g = lim f'/g' provided the latter limit exists.", category: "calculus" },
  { term: "Lagrange Multiplier", definition: "A method for constrained optimisation: solve ∇f = λ∇g subject to g(x) = 0.", category: "applied" },
  { term: "Laplace Equation", definition: "The PDE ∇²u = 0. Models steady-state heat distribution and gravitational/electrostatic potentials.", category: "pde" },
  { term: "Laplace Transform", definition: "F(s) = ∫₀^∞ f(t)e^(−st)dt. Converts linear DEs with initial conditions into algebraic equations in s.", href: "/calculators/laplace-transform-calculator", category: "transforms" },
  { term: "Leibniz Rule", definition: "Generalises the product rule to higher derivatives: (fg)^(n) = ∑ C(n,k) f^(k) g^(n−k).", category: "calculus" },
  { term: "Limit", definition: "lim_{x→a} f(x) = L means f(x) can be made arbitrarily close to L by taking x sufficiently close to a.", category: "calculus" },
  { term: "Linear Combination", definition: "A sum c₁v₁ + c₂v₂ + ... + cₙvₙ of vectors with scalar coefficients cᵢ.", category: "linear-algebra" },
  { term: "Linear Differential Equation", definition: "A DE in which the unknown function and its derivatives appear only to the first power and are not multiplied together.", category: "ode" },
  { term: "Linear Independence", definition: "Vectors are linearly independent iff the only solution to c₁v₁ + ... + cₙvₙ = 0 is all cᵢ = 0.", category: "linear-algebra" },
  { term: "Linearisation", definition: "Approximating a non-linear function near a point by its tangent line: f(x) ≈ f(a) + f'(a)(x − a).", category: "calculus" },
  { term: "Logarithm", definition: "The inverse of exponentiation: log_b(x) = y iff bʸ = x. The natural log uses base e.", category: "algebra" },
  { term: "Logistic Equation", definition: "The autonomous ODE dP/dt = rP(1 − P/K) modelling population growth with carrying capacity K.", href: "/tutorials/logistic-growth-equation", category: "ode" },

  // ===== M =====
  { term: "Maclaurin Series", definition: "The Taylor series of a function expanded about x = 0: f(x) = ∑ f^(n)(0)·xⁿ/n!.", category: "series" },
  { term: "Matrix Exponential", definition: "e^(At) = ∑ (At)ⁿ/n!. Solves linear systems x' = Ax via x(t) = e^(At)x₀.", category: "linear-algebra" },
  { term: "Mean Value Theorem", definition: "If f is continuous on [a,b] and differentiable on (a,b), then f'(c) = (f(b)−f(a))/(b−a) for some c ∈ (a,b).", category: "calculus" },
  { term: "Method of Undetermined Coefficients", definition: "Guesses the form of a particular solution to a linear ODE with a polynomial, exponential, or trig forcing term.", href: "/methods/undetermined-coefficients", category: "ode" },
  { term: "Modulus (complex)", definition: "|a + bi| = √(a² + b²). The distance from the origin in the complex plane.", category: "algebra" },
  { term: "Monotonic Function", definition: "A function that is either entirely non-decreasing or entirely non-increasing on its domain.", category: "calculus" },

  // ===== N =====
  { term: "Newton's Method", definition: "The iteration xₙ₊₁ = xₙ − f(xₙ)/f'(xₙ) for finding roots. Quadratically convergent near a simple root.", category: "numerical" },
  { term: "Non-homogeneous Equation", definition: "A linear differential equation with a non-zero right-hand side. Solution = complementary + particular.", href: "/solvers/nonhomogeneous-equation-solver", category: "ode" },
  { term: "Norm", definition: "A function ||v|| measuring vector size. Standard Euclidean norm: √(v₁² + ... + vₙ²).", category: "linear-algebra" },
  { term: "Normal Distribution", definition: "The bell-curve probability density (1/√(2πσ²))·e^(−(x−μ)²/(2σ²)). Central in statistics via the CLT.", category: "applied" },
  { term: "Null Space", definition: "The set of all vectors x with Ax = 0. A subspace whose dimension is the nullity of A.", category: "linear-algebra" },
  { term: "Numerical Method", definition: "An algorithm producing approximate solutions to mathematical problems, typically via iteration or discretisation.", category: "numerical" },

  // ===== O =====
  { term: "Order of an ODE", definition: "The order of the highest derivative appearing. y'' + y = 0 has order 2.", category: "ode" },
  { term: "Ordinary Differential Equation (ODE)", definition: "A differential equation involving derivatives with respect to a single independent variable.", category: "ode" },
  { term: "Orthogonal", definition: "Two vectors are orthogonal if their dot product is zero. Generalises perpendicularity to higher dimensions.", category: "linear-algebra" },
  { term: "Orthogonal Trajectories", definition: "A family of curves intersecting another family at right angles everywhere. Found by solving dy/dx = −1/m where m is the original slope.", href: "/tutorials/orthogonal-trajectories", category: "ode" },

  // ===== P =====
  { term: "Parametric Equations", definition: "Equations expressing x and y separately in terms of a third parameter t: x = x(t), y = y(t).", category: "geometry" },
  { term: "Partial Derivative", definition: "The derivative of a multivariable function with respect to one variable, treating others as constants. Written ∂f/∂x.", href: "/calculators/partial-derivative-calculator", category: "calculus" },
  { term: "Partial Differential Equation (PDE)", definition: "A differential equation involving partial derivatives of a function of two or more variables.", href: "/solvers/partial-diff-eq-solver", category: "pde" },
  { term: "Partial Fraction Decomposition", definition: "Rewriting a rational function as a sum of simpler fractions, used for inverse Laplace transforms and integration.", category: "algebra" },
  { term: "Particular Solution", definition: "A specific solution of a non-homogeneous DE that satisfies the equation with the actual right-hand side.", category: "ode" },
  { term: "Phase Portrait", definition: "A plot in the (x, y) plane of trajectories of a system of ODEs, revealing equilibria, limit cycles, and stability.", category: "ode" },
  { term: "Picard Iteration", definition: "An iterative method that constructs ODE solutions as a sequence of integrals, used in the existence-uniqueness proof.", category: "numerical" },
  { term: "Polynomial", definition: "A finite expression of the form aₙxⁿ + ... + a₁x + a₀. Degree = highest exponent with nonzero coefficient.", category: "algebra" },
  { term: "Power Rule", definition: "The derivative of xⁿ is n·xⁿ⁻¹. Valid for any real exponent n on appropriate domains.", category: "calculus" },
  { term: "Power Series", definition: "An infinite series ∑ aₙ(x − c)ⁿ. Converges within a radius R determined by the ratio or root test.", href: "/calculators/power-series-calculator", category: "series" },
  { term: "Probability Density Function", definition: "A non-negative function f whose integral over an interval gives the probability that a continuous random variable lies there.", category: "applied" },
  { term: "Product Rule", definition: "The derivative (fg)' = f'g + fg'.", category: "calculus" },

  // ===== Q =====
  { term: "Quadratic Equation", definition: "An equation of the form ax² + bx + c = 0 with a ≠ 0. Solved by factoring, completing the square, or the quadratic formula.", href: "/calculators/quadratic-formula-calculator", category: "algebra" },
  { term: "Quadratic Formula", definition: "x = (−b ± √(b² − 4ac))/(2a). Gives both roots of any quadratic.", category: "algebra" },
  { term: "Quotient Rule", definition: "The derivative (f/g)' = (f'g − fg')/g². Use only when product rule is awkward.", href: "/calculators/quotient-rule-calculator", category: "calculus" },

  // ===== R =====
  { term: "Radius of Convergence", definition: "For ∑aₙ(x − c)ⁿ, the value R such that the series converges for |x − c| < R and diverges for |x − c| > R.", category: "series" },
  { term: "Range", definition: "The set of all output values a function can take. Contrast with domain (inputs).", category: "algebra" },
  { term: "Rational Function", definition: "A ratio P(x)/Q(x) of polynomials. Domain excludes zeros of Q. Has horizontal/oblique asymptotes determined by degrees.", category: "algebra" },
  { term: "Reduction of Order", definition: "A technique that uses one known solution y₁ of a 2nd-order linear ODE to find a second linearly independent solution y₂ = u(x)y₁.", href: "/solvers/reduction-of-order", category: "ode" },
  { term: "Regular Singular Point", definition: "A singular point x₀ of a linear ODE such that (x − x₀)P and (x − x₀)²Q are analytic. Frobenius method applies here.", category: "ode" },
  { term: "Riccati Equation", definition: "A first-order non-linear ODE y' = P(x) + Q(x)y + R(x)y². Reduces to a linear 2nd-order ODE via y = −u'/(R·u).", category: "ode" },
  { term: "Riemann Sum", definition: "A finite sum ∑f(xᵢ*)Δx approximating a definite integral. The integral is the limit as Δx → 0.", category: "calculus" },
  { term: "Runge–Kutta Method", definition: "A family of higher-order numerical schemes for ODEs. RK4 is the workhorse: 4 stage evaluations per step, fourth-order accuracy.", category: "numerical" },

  // ===== S =====
  { term: "Saddle Point", definition: "A critical point that is neither a local max nor a local min — the surface curves up in one direction and down in another.", category: "calculus" },
  { term: "Scalar", definition: "A single real or complex number, as opposed to a vector or matrix.", category: "linear-algebra" },
  { term: "Separable Equation", definition: "A first-order ODE that can be written as g(y)dy = f(x)dx, then integrated termwise.", href: "/methods/separation-of-variables", category: "ode" },
  { term: "Series", definition: "The sum a₁ + a₂ + ... of terms in a sequence. Convergent if the partial sums approach a finite limit.", category: "series" },
  { term: "Singular Matrix", definition: "A square matrix with zero determinant. Has no inverse and its rows/columns are linearly dependent.", category: "linear-algebra" },
  { term: "Slope Field", definition: "A visualisation of a first-order ODE drawn as small line segments showing dy/dx at each grid point.", href: "/calculators/slope-field-calculator", category: "ode" },
  { term: "Span", definition: "The set of all linear combinations of a collection of vectors. Always a subspace of the ambient vector space.", category: "linear-algebra" },
  { term: "Stability", definition: "An equilibrium is stable if nearby trajectories remain nearby; asymptotically stable if they converge to it.", category: "ode" },
  { term: "Stiff Equation", definition: "A differential equation with widely separated time scales that requires implicit numerical methods (e.g. BDF) for stability.", category: "numerical" },
  { term: "Substitution", definition: "Replacing a variable with a new expression to simplify an integral or DE. Common in u-substitution and trig substitution.", href: "/calculators/u-substitution-calculator", category: "calculus" },
  { term: "Symmetric Matrix", definition: "A square matrix equal to its transpose: A = Aᵀ. Has all real eigenvalues and an orthonormal eigenbasis.", category: "linear-algebra" },
  { term: "System of Differential Equations", definition: "Several DEs coupled through shared unknowns. Often expressed in vector form x' = F(x, t).", href: "/solvers/systems-of-de-solver", category: "ode" },

  // ===== T =====
  { term: "Tangent Line", definition: "The line through (a, f(a)) with slope f'(a). Best linear approximation to f near x = a.", category: "calculus" },
  { term: "Taylor Series", definition: "f(x) = ∑ f^(n)(a)·(x − a)ⁿ/n!. Represents f as an infinite polynomial about x = a within its radius of convergence.", category: "series" },
  { term: "Trace", definition: "The sum of diagonal entries of a square matrix. Equals the sum of eigenvalues (with multiplicity).", category: "linear-algebra" },
  { term: "Transpose", definition: "The matrix Aᵀ obtained by swapping rows and columns. (Aᵀ)ᵢⱼ = Aⱼᵢ.", category: "linear-algebra" },
  { term: "Trigonometric Identity", definition: "An equation involving trig functions true for all admissible angles, e.g. sin²θ + cos²θ = 1.", category: "algebra" },

  // ===== U =====
  { term: "U-Substitution", definition: "An integration technique that substitutes u = g(x), du = g'(x)dx to simplify ∫f(g(x))g'(x)dx into ∫f(u)du.", href: "/calculators/u-substitution-calculator", category: "calculus" },
  { term: "Undetermined Coefficients", definition: "A method for finding particular solutions of linear ODEs with polynomial, exponential, sine/cosine, or product forcing.", href: "/methods/undetermined-coefficients", category: "ode" },
  { term: "Uniform Convergence", definition: "A sequence of functions fₙ converges uniformly to f if sup|fₙ − f| → 0. Preserves continuity and allows term-by-term integration.", category: "series" },
  { term: "Unit Vector", definition: "A vector with norm 1. Any non-zero v can be normalised: v̂ = v/||v||.", category: "linear-algebra" },

  // ===== V =====
  { term: "Variable Coefficient ODE", definition: "A linear ODE in which the coefficients depend on the independent variable, e.g. y'' + p(x)y' + q(x)y = 0.", category: "ode" },
  { term: "Variation of Parameters", definition: "A general technique for finding particular solutions of linear ODEs by allowing the constants in the complementary solution to vary.", href: "/methods/variation-of-parameters", category: "ode" },
  { term: "Vector", definition: "An ordered tuple of numbers (or, abstractly, an element of a vector space). Has magnitude and direction in geometric settings.", category: "linear-algebra" },
  { term: "Vector Space", definition: "A set closed under addition and scalar multiplication satisfying the eight axioms (associativity, distributivity, identity, etc.).", category: "linear-algebra" },

  // ===== W =====
  { term: "Wave Equation", definition: "The PDE u_tt = c²u_xx modelling vibrating strings, sound, and light. d'Alembert's solution: u = f(x − ct) + g(x + ct).", category: "pde" },
  { term: "Wronskian", definition: "W(y₁, y₂) = y₁y₂' − y₁'y₂. Non-zero on an interval iff y₁ and y₂ are linearly independent solutions of a linear ODE.", category: "ode" },

  // ===== X =====
  { term: "x-Intercept", definition: "A point where a curve crosses the x-axis. Found by setting y = 0 and solving for x.", category: "algebra" },

  // ===== Y =====
  { term: "y-Intercept", definition: "The point where a curve crosses the y-axis: x = 0 substituted into the equation.", category: "algebra" },

  // ===== Z =====
  { term: "Zero of a Function", definition: "An input x where f(x) = 0. Equivalent to a root of the equation f(x) = 0.", category: "algebra" },
  { term: "Zero Vector", definition: "The vector 0 with all components zero. Identity element for vector addition; in any vector v's null direction.", category: "linear-algebra" },

  // ===== STATISTICS & PROBABILITY =====
  { term: "Arithmetic Mean", definition: "The sum of n values divided by n. The most common measure of central tendency, written x̄ or μ.", category: "statistics" },
  { term: "Bayes' Theorem", definition: "P(A|B) = P(B|A)·P(A)/P(B). Updates the probability of A given new evidence B.", category: "statistics" },
  { term: "Bernoulli Distribution", definition: "Discrete distribution on {0, 1} with P(1) = p. Models a single yes/no trial.", category: "statistics" },
  { term: "Binomial Distribution", definition: "Distribution of the number of successes in n independent Bernoulli(p) trials. Mean np, variance np(1−p).", category: "statistics" },
  { term: "Central Limit Theorem", definition: "The sample mean of n i.i.d. variables with finite variance converges to a normal distribution as n → ∞.", category: "statistics" },
  { term: "Chi-Squared Distribution", definition: "Distribution of the sum of k squared standard normal variables. Used in goodness-of-fit and variance tests.", category: "statistics" },
  { term: "Conditional Probability", definition: "P(A|B) = P(A ∩ B)/P(B), the probability of A given that B has occurred.", category: "statistics" },
  { term: "Confidence Interval", definition: "A range estimated from data that contains the true parameter with a chosen probability (e.g. 95%).", category: "statistics" },
  { term: "Correlation Coefficient", definition: "Pearson's r ∈ [−1, 1] measures the strength and direction of a linear relationship between two variables.", category: "statistics" },
  { term: "Covariance", definition: "Cov(X, Y) = E[(X − μ_X)(Y − μ_Y)]. Measures how two random variables vary together.", category: "statistics" },
  { term: "Cumulative Distribution Function", definition: "F(x) = P(X ≤ x). Non-decreasing, right-continuous, with limits 0 and 1.", category: "statistics" },
  { term: "Expected Value", definition: "E[X] = Σ x·P(X = x) for discrete X, or ∫ x·f(x) dx for continuous X. The long-run average.", category: "statistics" },
  { term: "Exponential Distribution", definition: "Continuous distribution with density λe^(−λx) for x ≥ 0. Models waiting times in a Poisson process.", category: "statistics" },
  { term: "F-Distribution", definition: "Ratio of two scaled chi-squared variables. Used in ANOVA and to compare variances.", category: "statistics" },
  { term: "Geometric Distribution", definition: "Number of Bernoulli(p) trials until the first success. Mean 1/p.", category: "statistics" },
  { term: "Hypothesis Test", definition: "A formal procedure for choosing between a null hypothesis H₀ and an alternative H₁ using sample evidence.", category: "statistics" },
  { term: "Independent Events", definition: "Events A and B with P(A ∩ B) = P(A)·P(B). Knowledge of one does not change the probability of the other.", category: "statistics" },
  { term: "Interquartile Range", definition: "IQR = Q₃ − Q₁, the spread of the middle 50% of a dataset. Used to detect outliers.", category: "statistics" },
  { term: "Joint Distribution", definition: "The probability distribution of two or more random variables considered simultaneously.", category: "statistics" },
  { term: "Kurtosis", definition: "A measure of the 'tailedness' of a distribution. Normal has kurtosis 3; excess kurtosis subtracts 3.", category: "statistics" },
  { term: "Law of Large Numbers", definition: "The sample mean of i.i.d. variables converges to the expected value as the sample size grows.", category: "statistics" },
  { term: "Likelihood Function", definition: "L(θ; x) = P(x | θ) viewed as a function of the parameter θ. Maximised in MLE.", category: "statistics" },
  { term: "Linear Regression", definition: "Modelling a response y as y = β₀ + β₁x + ε. Coefficients are estimated by least squares.", category: "statistics" },
  { term: "Marginal Distribution", definition: "The distribution of a subset of variables obtained by summing or integrating out the others.", category: "statistics" },
  { term: "Markov Chain", definition: "A sequence of random states where the next state depends only on the current state, not the history.", category: "statistics" },
  { term: "Maximum Likelihood Estimator", definition: "The parameter value θ̂ that maximises the likelihood function L(θ; x).", category: "statistics" },
  { term: "Median", definition: "The middle value of a sorted dataset. Robust to outliers, unlike the mean.", category: "statistics" },
  { term: "Mode", definition: "The most frequent value in a dataset, or the peak of a probability density.", category: "statistics" },
  { term: "Moment Generating Function", definition: "M_X(t) = E[e^(tX)]. Generates moments via differentiation: M^(n)(0) = E[X^n].", category: "statistics" },
  { term: "Normal Distribution", definition: "Bell-shaped continuous distribution with density (1/√(2πσ²))·e^(−(x−μ)²/(2σ²)). The Gaussian.", category: "statistics" },
  { term: "Null Hypothesis", definition: "H₀: the default claim being tested, typically of 'no effect' or 'no difference'.", category: "statistics" },
  { term: "p-value", definition: "Probability under H₀ of observing data at least as extreme as the sample. Small p-values reject H₀.", category: "statistics" },
  { term: "Percentile", definition: "The k-th percentile is the value below which k% of the data fall.", category: "statistics" },
  { term: "Poisson Distribution", definition: "Discrete distribution P(X = k) = e^(−λ)λ^k/k!. Models rare events with rate λ.", category: "statistics" },
  { term: "Probability Density Function", definition: "f(x) ≥ 0 with ∫ f = 1. P(a ≤ X ≤ b) = ∫_a^b f(x) dx for a continuous random variable.", category: "statistics" },
  { term: "Probability Mass Function", definition: "p(x) = P(X = x) for a discrete random variable. Non-negative with Σ p(x) = 1.", category: "statistics" },
  { term: "Quartile", definition: "Three values Q₁, Q₂, Q₃ that split a sorted dataset into four equal parts.", category: "statistics" },
  { term: "Random Variable", definition: "A measurable function X: Ω → ℝ assigning a number to each outcome of a random experiment.", category: "statistics" },
  { term: "Regression Coefficient", definition: "The slope β in y = β₀ + βx + ε, estimated to minimise the sum of squared residuals.", category: "statistics" },
  { term: "Sample Space", definition: "The set Ω of all possible outcomes of a random experiment.", category: "statistics" },
  { term: "Skewness", definition: "A measure of asymmetry of a distribution. Positive skew has a long right tail.", category: "statistics" },
  { term: "Standard Deviation", definition: "σ = √Var(X). Measures average distance from the mean in the same units as the data.", category: "statistics" },
  { term: "Standard Error", definition: "The standard deviation of a sampling distribution; for the sample mean, σ/√n.", category: "statistics" },
  { term: "Standard Normal", definition: "Normal distribution with μ = 0 and σ = 1, denoted Z ∼ N(0, 1).", category: "statistics" },
  { term: "Statistical Significance", definition: "An effect is significant at level α if its p-value < α (commonly 0.05).", category: "statistics" },
  { term: "Stochastic Process", definition: "A collection of random variables {X_t} indexed by time or space, e.g. Brownian motion.", category: "statistics" },
  { term: "t-Distribution", definition: "Bell-shaped distribution with heavier tails than the normal. Used for inference with small samples.", category: "statistics" },
  { term: "Type I Error", definition: "Rejecting a true null hypothesis. Probability equals the significance level α.", category: "statistics" },
  { term: "Type II Error", definition: "Failing to reject a false null hypothesis. Probability is denoted β; power equals 1 − β.", category: "statistics" },
  { term: "Uniform Distribution", definition: "Constant density 1/(b − a) on [a, b]. Every subinterval of equal length is equally likely.", category: "statistics" },
  { term: "Variance", definition: "Var(X) = E[(X − μ)²]. Measures the spread of a distribution; non-negative.", category: "statistics" },
  { term: "z-Score", definition: "z = (x − μ)/σ. Number of standard deviations a value lies from the mean.", category: "statistics" },

  // ===== DISCRETE MATHEMATICS =====
  { term: "Adjacency Matrix", definition: "A square matrix A where A_ij = 1 if vertices i and j are connected by an edge in a graph, else 0.", category: "discrete" },
  { term: "Bijection", definition: "A function that is both injective and surjective. Establishes a one-to-one correspondence between sets.", category: "discrete" },
  { term: "Binary Tree", definition: "A rooted tree in which every node has at most two children, called left and right.", category: "discrete" },
  { term: "Bipartite Graph", definition: "A graph whose vertices split into two disjoint sets with edges only between the sets.", category: "discrete" },
  { term: "Boolean Algebra", definition: "The algebra of {0, 1} with operations AND, OR, NOT satisfying axioms like distributivity and De Morgan's laws.", category: "discrete" },
  { term: "Cardinality", definition: "The size |S| of a set. Two sets have equal cardinality iff there is a bijection between them.", category: "discrete" },
  { term: "Cartesian Product", definition: "A × B = {(a, b) : a ∈ A, b ∈ B}. The set of all ordered pairs.", category: "discrete" },
  { term: "Combination", definition: "C(n, k) = n!/(k!(n − k)!). The number of k-element subsets of an n-element set.", category: "discrete" },
  { term: "Complete Graph", definition: "K_n: a simple graph in which every pair of distinct vertices is joined by an edge. Has n(n − 1)/2 edges.", category: "discrete" },
  { term: "Connected Graph", definition: "A graph in which there is a path between every pair of vertices.", category: "discrete" },
  { term: "Cycle (Graph)", definition: "A closed walk in a graph that visits no vertex twice except the start/end.", category: "discrete" },
  { term: "Degree of Vertex", definition: "The number of edges incident to a vertex. Sum of degrees equals twice the number of edges.", category: "discrete" },
  { term: "Dijkstra's Algorithm", definition: "An algorithm that finds shortest paths from a source vertex in a weighted graph with non-negative edges.", category: "discrete" },
  { term: "Directed Graph", definition: "A graph where edges have a direction, represented as ordered pairs (u, v).", category: "discrete" },
  { term: "Equivalence Relation", definition: "A relation that is reflexive, symmetric, and transitive. Partitions a set into equivalence classes.", category: "discrete" },
  { term: "Euler Path", definition: "A walk in a graph that traverses every edge exactly once. Exists iff the graph has 0 or 2 odd-degree vertices.", category: "discrete" },
  { term: "Factorial", definition: "n! = n·(n − 1)·…·1, with 0! = 1. Counts the number of permutations of n distinct objects.", category: "discrete" },
  { term: "Generating Function", definition: "A formal power series Σ a_n x^n encoding a sequence (a_n). Useful for solving recurrences.", category: "discrete" },
  { term: "Graph", definition: "A pair G = (V, E) of vertices V and edges E ⊆ V × V. Models networks and relations.", category: "discrete" },
  { term: "Hamiltonian Cycle", definition: "A cycle in a graph that visits every vertex exactly once. Determining existence is NP-complete.", category: "discrete" },
  { term: "Hash Function", definition: "A deterministic function mapping inputs of arbitrary size to fixed-size outputs, ideally distributed uniformly.", category: "discrete" },
  { term: "Induction", definition: "A proof technique: show a base case and that P(n) ⇒ P(n + 1). Then P holds for all n ≥ base.", category: "discrete" },
  { term: "Injection", definition: "A function f with f(a) = f(b) ⇒ a = b. Distinct inputs map to distinct outputs.", category: "discrete" },
  { term: "Lattice (Order)", definition: "A partially ordered set in which every two elements have a least upper bound and greatest lower bound.", category: "discrete" },
  { term: "Logical Equivalence", definition: "Two propositions P ≡ Q iff they have the same truth value in every interpretation.", category: "discrete" },
  { term: "Multiset", definition: "A set in which elements may appear more than once. Counted with multiplicities.", category: "discrete" },
  { term: "Partial Order", definition: "A relation that is reflexive, antisymmetric, and transitive. Generalises ≤ on numbers.", category: "discrete" },
  { term: "Permutation", definition: "An ordered arrangement of n distinct objects. There are n! permutations.", category: "discrete" },
  { term: "Pigeonhole Principle", definition: "If n + 1 objects are placed in n boxes, some box contains at least two objects.", category: "discrete" },
  { term: "Power Set", definition: "𝒫(S): the set of all subsets of S. Has cardinality 2^|S| for finite S.", category: "discrete" },
  { term: "Recurrence Relation", definition: "An equation defining a_n in terms of earlier terms, e.g. Fibonacci: F_n = F_{n−1} + F_{n−2}.", category: "discrete" },
  { term: "Spanning Tree", definition: "A subgraph that is a tree and includes every vertex of the original connected graph.", category: "discrete" },
  { term: "Surjection", definition: "A function whose image equals its codomain. Every output is achieved by some input.", category: "discrete" },
  { term: "Tree (Graph)", definition: "A connected acyclic graph. A tree on n vertices has exactly n − 1 edges.", category: "discrete" },
  { term: "Truth Table", definition: "A table listing the value of a logical expression for every combination of inputs.", category: "discrete" },

  // ===== COMPLEX ANALYSIS =====
  { term: "Analytic Function", definition: "A complex function differentiable in a neighbourhood of every point of its domain. Equals its Taylor series locally.", category: "complex" },
  { term: "Branch Cut", definition: "A curve in the complex plane removed to make a multi-valued function (like log z) single-valued.", category: "complex" },
  { term: "Cauchy-Riemann Equations", definition: "Conditions u_x = v_y, u_y = −v_x for f = u + iv to be analytic, with u and v real-differentiable.", category: "complex" },
  { term: "Cauchy's Integral Formula", definition: "f(a) = (1/2πi)∮ f(z)/(z − a) dz over a closed contour enclosing a, for f analytic inside.", category: "complex" },
  { term: "Cauchy's Theorem", definition: "If f is analytic inside and on a simple closed contour C, then ∮_C f(z) dz = 0.", category: "complex" },
  { term: "Complex Conjugate", definition: "For z = a + bi, the conjugate z̄ = a − bi. Reflects z across the real axis. |z|² = z·z̄.", category: "complex" },
  { term: "Complex Number", definition: "A number a + bi where a, b ∈ ℝ and i² = −1. Real part a, imaginary part b.", category: "complex" },
  { term: "Conformal Map", definition: "An analytic function with non-zero derivative. Preserves angles and orientation locally.", category: "complex" },
  { term: "Contour Integral", definition: "An integral ∫_C f(z) dz along a curve C in the complex plane, parameterised by z(t).", category: "complex" },
  { term: "Entire Function", definition: "A function analytic on the whole complex plane, e.g. e^z, sin z, polynomials.", category: "complex" },
  { term: "Essential Singularity", definition: "An isolated singularity where the Laurent series has infinitely many negative-power terms. f(z) is wild near it.", category: "complex" },
  { term: "Euler's Formula", definition: "e^(iθ) = cos θ + i sin θ. Connects exponentials to trigonometry; gives e^(iπ) + 1 = 0.", category: "complex" },
  { term: "Holomorphic", definition: "Synonym for complex-differentiable on an open set. Equivalent to analytic in complex analysis.", category: "complex" },
  { term: "Imaginary Unit", definition: "i = √(−1), the basic non-real complex number with i² = −1.", category: "complex" },
  { term: "Laurent Series", definition: "An expansion f(z) = Σ_{−∞}^∞ a_n (z − z₀)^n valid in an annulus around z₀.", category: "complex" },
  { term: "Liouville's Theorem", definition: "A bounded entire function must be constant.", category: "complex" },
  { term: "Maximum Modulus Principle", definition: "A non-constant analytic function attains its maximum modulus only on the boundary of its domain.", category: "complex" },
  { term: "Meromorphic Function", definition: "A function analytic on a domain except for isolated poles.", category: "complex" },
  { term: "Modulus", definition: "|z| = √(a² + b²) for z = a + bi. Distance from the origin in the complex plane.", category: "complex" },
  { term: "Pole", definition: "An isolated singularity z₀ where f(z) → ∞ and (z − z₀)^k f(z) is analytic for some integer k ≥ 1.", category: "complex" },
  { term: "Principal Argument", definition: "Arg(z) ∈ (−π, π], the unique angle of z = re^(iθ) in this range.", category: "complex" },
  { term: "Removable Singularity", definition: "A point where f is undefined but can be redefined to make it analytic, e.g. (sin z)/z at 0.", category: "complex" },
  { term: "Residue", definition: "Res(f, z₀) = a_{−1}, the coefficient of (z − z₀)^(−1) in the Laurent expansion. Used in contour integration.", category: "complex" },
  { term: "Residue Theorem", definition: "∮_C f dz = 2πi · Σ Res(f, z_k) over all poles z_k inside the closed contour C.", category: "complex" },
  { term: "Riemann Surface", definition: "A connected one-dimensional complex manifold on which multi-valued functions become single-valued.", category: "complex" },

  // ===== TOPOLOGY =====
  { term: "Boundary", definition: "∂A = closure(A) ∩ closure(complement of A). Points arbitrarily close to A and its complement.", category: "topology" },
  { term: "Closed Set", definition: "A set whose complement is open. Equivalently, contains all its limit points.", category: "topology" },
  { term: "Closure", definition: "The smallest closed set containing A; equals A together with all its limit points.", category: "topology" },
  { term: "Compact Set", definition: "A set in which every open cover has a finite subcover. In ℝⁿ: closed and bounded (Heine–Borel).", category: "topology" },
  { term: "Connected Set", definition: "A set that cannot be split into two non-empty disjoint open subsets.", category: "topology" },
  { term: "Continuous Function", definition: "f is continuous if the preimage of every open set is open. Generalises the ε-δ definition.", category: "topology" },
  { term: "Dense Set", definition: "A subset A ⊆ X with closure(A) = X. Every non-empty open set meets A. ℚ is dense in ℝ.", category: "topology" },
  { term: "Hausdorff Space", definition: "A topological space in which any two distinct points have disjoint neighbourhoods (T₂ separation).", category: "topology" },
  { term: "Homeomorphism", definition: "A continuous bijection with continuous inverse. Two spaces are 'topologically the same' if homeomorphic.", category: "topology" },
  { term: "Homotopy", definition: "A continuous deformation between two maps f, g: X → Y, given by H: X × [0, 1] → Y with H(·, 0) = f, H(·, 1) = g.", category: "topology" },
  { term: "Interior", definition: "The largest open set contained in A; the union of all open subsets of A.", category: "topology" },
  { term: "Manifold", definition: "A topological space locally homeomorphic to ℝⁿ. Smooth manifolds carry a compatible differential structure.", category: "topology" },
  { term: "Metric Space", definition: "A set with a distance function d satisfying positivity, symmetry, and the triangle inequality.", category: "topology" },
  { term: "Open Set", definition: "A set where every point has a neighbourhood entirely contained in the set. Building block of a topology.", category: "topology" },
  { term: "Path-Connected", definition: "A space in which any two points can be joined by a continuous path. Implies connected.", category: "topology" },
  { term: "Topological Space", definition: "A set X with a collection of subsets (open sets) closed under arbitrary unions and finite intersections.", category: "topology" },

  // ===== SET THEORY & LOGIC =====
  { term: "Axiom of Choice", definition: "From any collection of non-empty sets one can choose one element from each. Equivalent to Zorn's lemma.", category: "set-theory" },
  { term: "Bijective Correspondence", definition: "A pairing between two sets where each element of one matches exactly one of the other.", category: "set-theory" },
  { term: "Cantor's Theorem", definition: "For any set S, |S| < |𝒫(S)|. There is no surjection from S onto its power set.", category: "set-theory" },
  { term: "Complement", definition: "The complement of A in U is U ∖ A: elements of U not in A.", category: "set-theory" },
  { term: "Countable Set", definition: "A set with the same cardinality as ℕ or smaller. Includes all finite sets, ℤ, ℚ.", category: "set-theory" },
  { term: "Empty Set", definition: "∅ = { }, the unique set containing no elements. Subset of every set.", category: "set-theory" },
  { term: "Intersection", definition: "A ∩ B = {x : x ∈ A and x ∈ B}. The set of common elements.", category: "set-theory" },
  { term: "Quantifier", definition: "Symbol binding a variable: ∀ (for all), ∃ (there exists). Used in predicate logic.", category: "logic" },
  { term: "Set", definition: "A well-defined collection of distinct objects, called elements or members.", category: "set-theory" },
  { term: "Subset", definition: "A ⊆ B means every element of A is in B. Equality A = B iff A ⊆ B and B ⊆ A.", category: "set-theory" },
  { term: "Tautology", definition: "A propositional formula that is true under every assignment of truth values.", category: "logic" },
  { term: "Uncountable Set", definition: "A set with cardinality strictly greater than |ℕ|, e.g. ℝ. Cannot be listed as a sequence.", category: "set-theory" },
  { term: "Union", definition: "A ∪ B = {x : x ∈ A or x ∈ B}. The set of all elements in either set.", category: "set-theory" },
  { term: "Venn Diagram", definition: "A pictorial representation of sets as overlapping regions, used to visualise unions, intersections, and complements.", category: "set-theory" },
  { term: "Well-Ordering Principle", definition: "Every non-empty set of positive integers contains a least element. Equivalent to induction over ℕ.", category: "set-theory" },

  // ===== NUMBER THEORY =====
  { term: "Composite Number", definition: "A positive integer with at least one divisor other than 1 and itself, e.g. 4, 6, 9.", category: "number-theory" },
  { term: "Congruence", definition: "a ≡ b (mod n) means n divides a − b. Defines an equivalence relation on the integers.", category: "number-theory" },
  { term: "Diophantine Equation", definition: "A polynomial equation whose solutions are sought in the integers, e.g. x² + y² = z².", category: "number-theory" },
  { term: "Divisibility", definition: "a | b means b = a·k for some integer k. Equivalently, a divides b without remainder.", category: "number-theory" },
  { term: "Euclidean Algorithm", definition: "An efficient method to compute gcd(a, b) by repeated remainder: gcd(a, b) = gcd(b, a mod b).", category: "number-theory" },
  { term: "Euler's Totient", definition: "φ(n): the number of integers in [1, n] coprime to n. φ(p) = p − 1 for prime p.", category: "number-theory" },
  { term: "Fermat's Little Theorem", definition: "If p is prime and gcd(a, p) = 1, then a^(p−1) ≡ 1 (mod p).", category: "number-theory" },
  { term: "Greatest Common Divisor", definition: "gcd(a, b): the largest positive integer dividing both a and b.", category: "number-theory" },
  { term: "Integer", definition: "An element of ℤ = {..., −2, −1, 0, 1, 2, ...}: whole numbers and their negatives.", category: "number-theory" },
  { term: "Least Common Multiple", definition: "lcm(a, b): the smallest positive integer divisible by both a and b. Equals ab/gcd(a, b).", category: "number-theory" },
  { term: "Modular Arithmetic", definition: "Arithmetic on equivalence classes mod n. The set ℤ/nℤ has n elements with addition and multiplication.", category: "number-theory" },
  { term: "Prime Number", definition: "A positive integer p > 1 whose only divisors are 1 and p. Infinitely many; building blocks of integers.", category: "number-theory" },
  { term: "Prime Factorisation", definition: "Writing a positive integer as a product of primes, unique up to order (Fundamental Theorem of Arithmetic).", category: "number-theory" },
  { term: "Rational Number", definition: "A number expressible as p/q with p, q ∈ ℤ and q ≠ 0. Set ℚ. Decimal expansions are eventually periodic.", category: "number-theory" },
  { term: "Real Number", definition: "An element of ℝ: any rational or limit of rationals. Forms a complete ordered field.", category: "number-theory" },

  // ===== EXTRA HIGH-VALUE TERMS =====
  { term: "Absolute Convergence", definition: "Σ a_n converges absolutely if Σ |a_n| converges. Implies convergence and allows rearrangement.", category: "series" },
  { term: "Affine Transformation", definition: "A map x ↦ Ax + b combining a linear transformation with a translation. Preserves lines and ratios.", category: "geometry" },
  { term: "Cauchy Sequence", definition: "A sequence (a_n) where for every ε > 0 there is N with |a_m − a_n| < ε for all m, n ≥ N.", category: "calculus" },
  { term: "Composition of Functions", definition: "(f ∘ g)(x) = f(g(x)). Generally non-commutative; associative when defined.", category: "algebra" },
  { term: "Concavity", definition: "f is concave up where f'' > 0 and concave down where f'' < 0. Inflection points are where concavity changes.", category: "calculus" },
  { term: "Critical Point", definition: "An x₀ in the domain of f where f'(x₀) = 0 or f' is undefined. Candidate for local extrema.", category: "calculus" },
  { term: "Differential Form", definition: "An object like f dx + g dy that can be integrated over curves, surfaces, or higher-dimensional manifolds.", category: "calculus" },
  { term: "Discontinuity", definition: "A point in the domain (or limit) where a function is not continuous. Can be removable, jump, or essential.", category: "calculus" },
  { term: "Empty Function", definition: "The unique function with empty domain. Used in foundational set theory.", category: "general" },
  { term: "Function Composition Identity", definition: "f ∘ id = id ∘ f = f, where id(x) = x is the identity function.", category: "algebra" },
  { term: "Functional Equation", definition: "An equation involving an unknown function, e.g. f(x + y) = f(x) + f(y) (Cauchy's equation).", category: "applied" },
  { term: "Fundamental Theorem of Calculus", definition: "Connects differentiation and integration: d/dx ∫_a^x f(t) dt = f(x) and ∫_a^b f'(x) dx = f(b) − f(a).", category: "calculus" },
  { term: "Improper Integral", definition: "An integral with an infinite limit or unbounded integrand, defined as a limit of proper integrals.", category: "calculus" },
  { term: "Indeterminate Form", definition: "Limits like 0/0, ∞/∞, 0·∞, ∞ − ∞, 0⁰, ∞⁰, 1^∞ that require further analysis (e.g. L'Hôpital).", category: "calculus" },
  { term: "Linear Transformation", definition: "A map T: V → W between vector spaces with T(αu + βv) = αT(u) + βT(v).", category: "linear-algebra" },
  { term: "Logarithm", definition: "log_b(x) is the exponent y with b^y = x. Inverse of exponentiation; turns products into sums.", category: "algebra" },
  { term: "Mean Value Theorem", definition: "If f is continuous on [a, b] and differentiable on (a, b), there exists c with f'(c) = (f(b) − f(a))/(b − a).", category: "calculus" },
  { term: "Monotonic Function", definition: "A function that is entirely non-decreasing or non-increasing on its domain.", category: "calculus" },
  { term: "Parametric Equations", definition: "Equations of the form x = f(t), y = g(t) describing a curve via a parameter t.", category: "geometry" },
  { term: "Piecewise Function", definition: "A function defined by different formulas on different parts of its domain, e.g. |x|.", category: "algebra" },
  { term: "Polar Coordinates", definition: "A 2-D system using radius r and angle θ: x = r cos θ, y = r sin θ.", category: "geometry" },
  { term: "Proof by Contradiction", definition: "Assume the negation of the claim and derive a contradiction. Concludes the original claim is true.", category: "logic" },
  { term: "Recursive Function", definition: "A function defined in terms of itself, with one or more base cases ensuring termination.", category: "discrete" },
  { term: "Riemann Integral", definition: "∫_a^b f(x) dx defined as the limit of Riemann sums. Exists for bounded functions with measure-zero discontinuities.", category: "calculus" },
  { term: "Surface Integral", definition: "∬_S f dS integrates a scalar or vector field over a parameterised surface S in ℝ³.", category: "calculus" },
  { term: "Symmetry", definition: "A property invariant under transformation. Functions can be even (f(−x) = f(x)) or odd (f(−x) = −f(x)).", category: "algebra" },
  { term: "Tangent Plane", definition: "The plane z = f(a, b) + f_x(a, b)(x − a) + f_y(a, b)(y − b) approximating a surface near (a, b).", category: "calculus" },
  { term: "Triple Integral", definition: "∭_E f dV integrates a function over a 3-D region E. Computes mass, volume, and centre of mass.", category: "calculus" },
  { term: "Vector Field", definition: "An assignment of a vector to each point in a region of ℝⁿ, e.g. fluid velocity or force fields.", category: "calculus" },
];

/** Group terms alphabetically into 26 sections (A–Z). Empty letters are still keyed for stable rendering. */
export function groupByLetter(): Record<string, GlossaryTerm[]> {
  const out: Record<string, GlossaryTerm[]> = {};
  for (let c = 65; c <= 90; c++) out[String.fromCharCode(c)] = [];
  for (const t of glossaryTerms) {
    const letter = t.term.charAt(0).toUpperCase();
    if (out[letter]) out[letter].push(t);
  }
  for (const k of Object.keys(out)) {
    out[k].sort((a, b) => a.term.localeCompare(b.term));
  }
  return out;
}
