import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "What types of differential equations can this calculator solve?",
    answer:
      "Our differential equation calculator can solve first-order ODEs (separable, linear, exact, Bernoulli), second-order ODEs (homogeneous, nonhomogeneous with constant coefficients), higher-order linear ODEs, and provides guidance for partial differential equations (PDEs). It supports methods like separation of variables, integrating factors, undetermined coefficients, and variation of parameters.",
  },
  {
    question: "How do I enter a differential equation?",
    answer:
      "Use standard mathematical notation. For derivatives, you can write y', y'', dy/dx, or d²y/dx². For example: \"y'' + 2y' + y = 0\" or \"dy/dx = x² + y\". The calculator understands common notation formats and will parse your equation automatically.",
  },
  {
    question: "Does the calculator show step-by-step solutions?",
    answer:
      "Yes! Every solution includes a detailed step-by-step breakdown. Each step shows the mathematical operation performed, the reasoning behind it, and the intermediate result. This makes it an excellent learning tool for students studying differential equations.",
  },
  {
    question: "What is the difference between an ODE and a PDE?",
    answer:
      "An Ordinary Differential Equation (ODE) involves derivatives of a function with respect to a single independent variable (e.g., dy/dx + y = 0). A Partial Differential Equation (PDE) involves partial derivatives with respect to multiple variables (e.g., ∂u/∂t = k·∂²u/∂x²). ODEs are generally easier to solve analytically.",
  },
  {
    question: "Can I solve initial value problems (IVPs)?",
    answer:
      "Yes. After entering your differential equation, you can specify initial conditions like y(0) = 1 or y'(0) = 0. The calculator will find the particular solution that satisfies both the differential equation and your initial conditions.",
  },
  {
    question: "What solving methods does the calculator use?",
    answer:
      "The calculator automatically selects the best method: Separation of Variables for separable equations, Integrating Factors for first-order linear ODEs, the Characteristic Equation method for constant-coefficient linear ODEs, Undetermined Coefficients and Variation of Parameters for nonhomogeneous equations, and Laplace Transforms for certain equation types.",
  },
  {
    question: "Is this calculator free to use?",
    answer:
      "Yes, our differential equation calculator is completely free. You can solve unlimited equations with full step-by-step solutions. No account or signup is required.",
  },
  {
    question: "How accurate are the solutions?",
    answer:
      "The calculator uses exact symbolic computation methods, so solutions are mathematically precise. For equations that don't have closed-form solutions, the calculator will indicate this and may provide numerical approximation methods like Euler's method or Runge-Kutta.",
  },
];

const FAQSection = () => {
  return (
    <section className="py-16" id="faq">
      <div className="section-container">
        <div className="flex items-center gap-2 mb-2">
          <HelpCircle className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary uppercase tracking-wide">FAQ</span>
        </div>
        <h2 className="text-3xl font-display font-bold text-foreground mb-2">
          Frequently Asked Questions
        </h2>
        <p className="text-muted-foreground mb-10 max-w-2xl">
          Common questions about our differential equation calculator and how to use it effectively.
        </p>

        <div className="card-elevated">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border px-6">
                <AccordionTrigger className="text-left font-display font-medium text-foreground hover:text-primary py-5">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
