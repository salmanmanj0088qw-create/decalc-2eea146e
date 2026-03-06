import TutorialPageTemplate from "@/components/templates/TutorialPageTemplate";

const ImplicitDifferentiationTutorialPage = () => (
  <TutorialPageTemplate
    seoTitle="Implicit Differentiation with Partial Derivatives — Tutorial"
    seoDescription="Learn implicit differentiation using partial derivatives. Step-by-step tutorial with examples showing how to find dy/dx from implicit equations."
    canonicalPath="/differential-equation-calculator/tutorials/implicit-differentiation-partial-derivatives/"
    h1="Implicit Differentiation with Partial Derivatives"
    subtitle="Learn how to use partial derivatives to differentiate implicitly defined functions."
    exampleEquation="x² + y² = 25"
    exampleDescription="Find dy/dx for the circle x² + y² = 25 using implicit differentiation."
    steps={[
      { number: 1, title: "Define F(x,y) = 0", content: "Rearrange: F(x,y) = x² + y² − 25 = 0.", result: "F(x,y) = x² + y² − 25" },
      { number: 2, title: "Find partial derivatives", content: "Compute ∂F/∂x and ∂F/∂y.", result: "∂F/∂x = 2x,  ∂F/∂y = 2y" },
      { number: 3, title: "Apply the implicit differentiation formula", content: "dy/dx = −(∂F/∂x) / (∂F/∂y).", result: "dy/dx = −2x / 2y = −x/y" },
    ]}
    finalAnswer="dy/dx = −x/y"
    explanationTitle="What Is Implicit Differentiation?"
    explanationContent={
      <div className="space-y-3">
        <p><strong className="text-foreground">Implicit differentiation</strong> is used when a function is defined implicitly by an equation F(x,y) = 0, rather than explicitly as y = f(x).</p>
        <p>Using partial derivatives, the formula is elegantly simple: <strong className="text-foreground">dy/dx = −(∂F/∂x) / (∂F/∂y)</strong>, provided ∂F/∂y ≠ 0.</p>
        <p>This technique is essential in differential equations — many ODEs arise from implicitly defined relationships, and understanding implicit differentiation helps verify solutions and derive new equations from geometric or physical constraints.</p>
      </div>
    }
    faqItems={[
      { question: "When do you use implicit differentiation?", answer: "Use it when you can't easily solve for y explicitly in terms of x, such as with circles (x² + y² = r²), ellipses, or complex algebraic relationships." },
      { question: "How is implicit differentiation related to partial derivatives?", answer: "Implicit differentiation can be expressed using partial derivatives: dy/dx = −Fx/Fy, where Fx and Fy are partial derivatives of F(x,y). This connects single-variable calculus to multivariable calculus." },
      { question: "Can you use implicit differentiation to find higher derivatives?", answer: "Yes. After finding dy/dx implicitly, differentiate again (using the chain and product rules) to find d²y/dx². Remember to substitute your expression for dy/dx." },
    ]}
    relatedLinks={[
      { label: "Partial Derivatives Tutorial", href: "/differential-equation-calculator/tutorials/partial-derivatives-introduction" },
      { label: "Partial Derivative Calculator", href: "/differential-equation-calculator/calculators/partial-derivative-calculator" },
      { label: "Exact Equation Solver", href: "/differential-equation-calculator/solvers/exact-equation-solver" },
      { label: "Domain and Range Calculator", href: "/differential-equation-calculator/calculators/domain-range-calculator" },
    ]}
  />
);

export default ImplicitDifferentiationTutorialPage;
