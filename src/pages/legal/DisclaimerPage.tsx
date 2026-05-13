import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

const DisclaimerPage = () => {
  return (
    <>
      <Helmet>
        <title>Disclaimer — DiffCalc</title>
        <meta name="description" content="DiffCalc disclaimer. Understand the limitations and intended use of our free online math calculators and educational resources." />
        <link rel="canonical" href="https://www.diffcalculator.com/disclaimer" />
        <meta property="og:title" content="Disclaimer — DiffCalc" />
        <meta property="og:description" content="Educational disclaimer for DiffCalc's differential equation calculators and tutorials." />
        <meta property="og:url" content="https://www.diffcalculator.com/disclaimer" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen bg-background text-foreground">
        <SiteHeader />
        <main className="section-container py-16 max-w-3xl mx-auto prose prose-neutral dark:prose-invert">
          <Breadcrumbs items={[{ label: "Disclaimer" }]} className="mb-6 not-prose" />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6 !text-foreground">Disclaimer</h1>
          <p className="text-muted-foreground text-sm mb-8">Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>

          <h2>Educational Purpose Only</h2>
          <p>The information, calculators, solvers, and tutorials provided on DiffCalc are intended for educational and informational purposes only. They are designed to help students, educators, and math enthusiasts learn and practice mathematical concepts.</p>

          <h2>No Professional Advice</h2>
          <p>DiffCalc does not provide professional mathematical, engineering, scientific, or academic advice. The content should not be used as a substitute for professional consultation or as the sole basis for any decisions in academic, professional, or research settings.</p>

          <h2>Accuracy of Calculations</h2>
          <p>While we make every effort to ensure the accuracy of our calculators and solutions, we cannot guarantee that all results are error-free. Mathematical computations may be subject to limitations including rounding errors, simplification assumptions, and algorithmic constraints. Always verify important calculations independently.</p>

          <h2>No Guarantee of Completeness</h2>
          <p>The educational content, step-by-step solutions, and tutorials on this website may not cover every possible scenario or edge case. Mathematics is a vast field and our content represents a focused subset of topics.</p>

          <h2>Use at Your Own Risk</h2>
          <p>Your use of DiffCalc and reliance on any information provided is solely at your own risk. We shall not be held responsible for any losses, damages, or consequences arising from the use of our tools or content.</p>

          <h2>External Links</h2>
          <p>DiffCalc may contain links to external websites. We are not responsible for the accuracy, content, or availability of information on linked external sites.</p>

          <h2>Changes</h2>
          <p>We reserve the right to update or modify this disclaimer at any time without prior notice. Continued use of the website constitutes acceptance of any changes.</p>

          <h2>Contact</h2>
          <p>If you have concerns about the accuracy of any content, please contact us at <a href="mailto:diffcalculator@gmail.com">diffcalculator@gmail.com</a> and we will review it promptly.</p>
        </main>
        <SiteFooter />
      </div>
    </>
  );
};

export default DisclaimerPage;
