import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { Calculator, BookOpen, Zap, Users } from "lucide-react";

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About Us — DiffCalc</title>
        <meta name="description" content="Learn about DiffCalc — a free online platform offering 500+ math calculators, equation solvers, and step-by-step tutorials for students and educators." />
        <link rel="canonical" href="https://www.diffcalculator.com/about" />
        <meta property="og:title" content="About DiffCalc — Free Differential Equation Calculator" />
        <meta property="og:description" content="Learn about DiffCalc, a free educational platform with 600+ math calculators, solvers, and tutorials." />
        <meta property="og:url" content="https://www.diffcalculator.com/about" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen bg-background text-foreground">
        <SiteHeader />
        <main className="section-container py-16 max-w-3xl mx-auto">
          <Breadcrumbs items={[{ label: "About" }]} className="mb-6" />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">About DiffCalc</h1>
          <p className="text-lg text-muted-foreground mb-10">
            DiffCalc is a free, comprehensive online platform dedicated to making mathematics accessible to everyone — from high school students tackling their first equations to university students solving complex differential equations.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            {[
              { icon: Calculator, title: "500+ Calculators & Solvers", desc: "From basic algebra to advanced differential equations, our tools provide instant step-by-step solutions." },
              { icon: BookOpen, title: "In-Depth Tutorials", desc: "Comprehensive educational content written to help you understand the why, not just the how." },
              { icon: Zap, title: "Instant Results", desc: "No signup required. Enter your equation, click solve, and get detailed step-by-step solutions immediately." },
              { icon: Users, title: "Built for Students", desc: "Every feature is designed with students and educators in mind — clear, accurate, and free." },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-xl border border-border bg-card">
                <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center mb-3">
                  <item.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="font-display font-semibold text-lg mb-1">{item.title}</h2>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="font-display text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-muted-foreground mb-6">
            We believe that quality math education should be free and accessible. DiffCalc was created to bridge the gap between expensive tutoring services and free but incomplete online resources. Our platform covers 20 topic clusters spanning differential equations, algebra, calculus, linear algebra, and more — providing the depth and breadth students need to succeed.
          </p>

          <h2 className="font-display text-2xl font-bold mb-4">What We Offer</h2>
          <ul className="text-muted-foreground space-y-2 list-disc list-inside mb-6">
            <li>Differential equation calculators for first-order, second-order, and systems of ODEs</li>
            <li>Step-by-step solvers for algebra, calculus, and linear algebra</li>
            <li>Interactive tutorials on methods like separation of variables, Laplace transforms, and more</li>
            <li>Worked examples with detailed explanations</li>
            <li>Real-world application guides connecting math to engineering, physics, and economics</li>
          </ul>

          <h2 className="font-display text-2xl font-bold mb-4">Contact Us</h2>
          <p className="text-muted-foreground">
            Have questions, suggestions, or feedback? We'd love to hear from you at{" "}
            <a href="mailto:diffcalculator@gmail.com" className="text-primary hover:underline font-medium">
              diffcalculator@gmail.com
            </a>
          </p>
        </main>
        <SiteFooter />
      </div>
    </>
  );
};

export default AboutPage;
