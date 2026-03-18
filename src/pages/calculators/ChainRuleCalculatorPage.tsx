import CalculatorPageTemplate from "@/components/templates/CalculatorPageTemplate";
import DynamicEquationInput from "@/components/calculator/DynamicEquationInput";

const ChainRuleCalculatorPage = () => {
  return (
    <CalculatorPageTemplate
      seoTitle="Chain Rule Derivative Calculator — Step-by-Step Solutions"
      seoDescription="Free chain rule calculator. Differentiate composite functions step by step using the chain rule. Enter f(g(x)) and get the derivative instantly."
      canonicalPath="/differential-equation-calculator/calculators/chain-rule-derivative-calculator/"
      h1="Chain Rule Derivative Calculator"
      subtitle="Differentiate composite functions using the chain rule: d/dx[f(g(x))] = f'(g(x))·g'(x)."
      exampleEquation="d/dx [sin(x²)]"
      exampleDescription="Find the derivative of sin(x²) using the chain rule."
      steps={[
        { number: 1, title: "Identify outer and inner functions", content: "Outer: f(u) = sin(u). Inner: g(x) = x².", result: "f(u) = sin(u),  g(x) = x²" },
        { number: 2, title: "Differentiate each", content: "f'(u) = cos(u), g'(x) = 2x.", result: "f'(u) = cos(u),  g'(x) = 2x" },
        { number: 3, title: "Apply the chain rule", content: "d/dx[f(g(x))] = f'(g(x))·g'(x) = cos(x²)·2x.", result: "= 2x·cos(x²)" },
      ]}
      finalAnswer="d/dx [sin(x²)] = 2x·cos(x²)"
      explanationTitle="What Is the Chain Rule?"
      explanationContent={
        <div className="space-y-3">
          <p>The <strong className="text-foreground">chain rule</strong> is the fundamental rule for differentiating composite functions. If y = f(g(x)), then dy/dx = f'(g(x))·g'(x). In Leibniz notation: dy/dx = (dy/du)·(du/dx).</p>
          <p>The chain rule is absolutely essential in differential equations. When solving ODEs using substitution methods, separation of variables, or verifying solutions, the chain rule is used at nearly every step.</p>
          <p>The chain rule was first formulated by Gottfried Wilhelm Leibniz in the late 17th century as part of his systematic development of calculus notation. The Leibniz notation dy/dx = (dy/du)·(du/dx) makes the chain rule appear almost self-evident — the du terms "cancel" — though this cancellation is a mnemonic rather than a rigorous algebraic operation. The rigorous proof uses the limit definition of the derivative and requires careful handling of the case where g(x+h) − g(x) might equal zero.</p>
        </div>
      }
      detailedTheory="The chain rule extends naturally to compositions of three or more functions. For y = f(g(h(x))), the derivative is f'(g(h(x)))·g'(h(x))·h'(x) — you differentiate from the outside in, multiplying by each inner derivative. This multi-layer chain rule appears frequently when differentiating expressions like sin(e^(x²)) or ln(cos(√x)). In differential equations, the chain rule is indispensable: when verifying that y = e^(−x²/2) solves y' = −xy, you must correctly apply the chain rule to compute d/dx[e^(−x²/2)] = e^(−x²/2)·(−x) = −xe^(−x²/2). The implicit differentiation technique — differentiating F(x,y) = 0 where y is a function of x — relies entirely on the chain rule applied to y-terms: d/dx[f(y)] = f'(y)·dy/dx. Related rates problems in physics and engineering similarly require the chain rule to connect rates of change of different but related quantities. The multivariable chain rule ∂z/∂t = (∂z/∂x)(dx/dt) + (∂z/∂y)(dy/dt) generalizes to functions of multiple variables and is the foundation of gradient-based optimization, backpropagation in neural networks, and sensitivity analysis in engineering design."
      commonMistakes={[
        "Forgetting to multiply by the derivative of the inner function — the most common chain rule error is writing d/dx[sin(x²)] = cos(x²) instead of 2x·cos(x²)",
        "Applying the chain rule in the wrong order — always differentiate the outermost function first, keeping the inner function unchanged",
        "Confusing the chain rule with the product rule — d/dx[f(g(x))] ≠ f'(x)·g'(x); the chain rule requires f'(g(x))·g'(x)",
        "Not recognizing when a function is composite — expressions like e^(3x), sin(2x+1), and (x²+1)⁵ all require the chain rule",
        "Stopping too early with nested compositions — for sin(e^(x²)), you need three chain rule applications, not just one or two",
        "Forgetting the chain rule when implicitly differentiating — every y-term requires multiplication by dy/dx"
      ]}
      proTips={[
        "Use 'outside-in' thinking: identify the outermost operation, differentiate it, keep everything inside unchanged, then multiply by the derivative of the next layer",
        "In Leibniz notation, the chain rule looks like fraction cancellation: dy/dx = (dy/du)·(du/dx). This helps set up the computation correctly",
        "For deeply nested functions, label intermediate variables: if y = sin(e^(x²)), let u = x², v = e^u, y = sin(v), then dy/dx = cos(v)·e^u·2x",
        "Practice recognizing 'templates': d/dx[f(ax+b)] = a·f'(ax+b) covers a huge number of problems",
        "When verifying ODE solutions, the chain rule is the tool you'll use most — make it automatic",
        "The chain rule extends to partial derivatives: ∂f/∂t = (∂f/∂x)(∂x/∂t) + (∂f/∂y)(∂y/∂t)"
      ]}
      realWorldApplications="The chain rule is fundamental in physics for relating rates of change: if position depends on time and temperature depends on position, then temperature change rate depends on velocity via the chain rule. In machine learning, backpropagation — the algorithm that trains neural networks — is essentially the chain rule applied repeatedly through layers of composed functions. Engineers use the chain rule in control systems to compute how output sensitivity depends on parameter changes through cascaded subsystems. In economics, marginal analysis uses the chain rule to relate profit changes to production changes through intermediate cost and revenue functions. Climate models apply the chain rule when computing how atmospheric temperature changes propagate through coupled ocean-atmosphere systems. Medical imaging reconstruction algorithms use chain rule computations to transform sensor data into spatial images."
      additionalExamples={[
        { equation: "d/dx[e^(3x)]", answer: "3e^(3x)", note: "Outer: e^u, inner: 3x. Chain rule gives e^(3x)·3" },
        { equation: "d/dx[ln(cos(x))]", answer: "−tan(x)", note: "Outer: ln(u), inner: cos(x). Result: (1/cos(x))·(−sin(x)) = −tan(x)" },
        { equation: "d/dx[(2x+1)⁵]", answer: "10(2x+1)⁴", note: "Power rule + chain rule: 5(2x+1)⁴·2 = 10(2x+1)⁴" },
        { equation: "d/dx[sin²(x)]", answer: "2sin(x)cos(x) = sin(2x)", note: "Rewrite as [sin(x)]², then apply chain rule with power rule" }
      ]}
      faqItems={[
        { question: "What is the chain rule?", answer: "The chain rule states that the derivative of a composite function f(g(x)) equals f'(g(x))·g'(x). It tells you to differentiate the outer function, keep the inner function, then multiply by the derivative of the inner function." },
        { question: "When do you use the chain rule?", answer: "Use the chain rule whenever you differentiate a composite function — a function inside another function. Examples: sin(x²), e^(3x), (2x+1)⁵, ln(cos(x))." },
        { question: "Can you apply the chain rule multiple times?", answer: "Yes. For deeply nested functions like sin(e^(x²)), apply the chain rule layer by layer: cos(e^(x²))·e^(x²)·2x." },
        { question: "How is the chain rule related to backpropagation in AI?", answer: "Backpropagation is the chain rule applied systematically through the layers of a neural network to compute how each weight affects the output loss, enabling gradient-based learning." },
        { question: "What is the multivariable chain rule?", answer: "For z = f(x(t), y(t)), dz/dt = (∂f/∂x)(dx/dt) + (∂f/∂y)(dy/dt). It extends the single-variable chain rule to functions of multiple intermediate variables." },
      ]}
      relatedLinks={[
        { label: "Implicit Differentiation Calculator", href: "/differential-equation-calculator/calculators/implicit-differentiation-calculator" },
        { label: "Quotient Rule Calculator", href: "/differential-equation-calculator/calculators/quotient-rule-calculator" },
        { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
        { label: "Differential Equation Calculator", href: "/differential-equation-calculator" },
      ]}
      calculatorInput={
        <DynamicEquationInput placeholder="e.g., d/dx sin(x²) or chain rule e^(3x)" buttonLabel="Differentiate" solverContext="derivative" />
      }
    />
  );
};

export default ChainRuleCalculatorPage;
