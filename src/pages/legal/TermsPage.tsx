import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

const TermsPage = () => {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions — DiffCalc</title>
        <meta name="description" content="Terms and conditions for using DiffCalc. Read the rules governing your use of our math calculators, solvers, and educational content." />
        <link rel="canonical" href="https://www.diffcalculator.com/terms" />
        <meta property="og:title" content="Terms of Service — DiffCalc" />
        <meta property="og:description" content="Terms of service governing use of DiffCalc's free differential equation calculators." />
        <meta property="og:url" content="https://www.diffcalculator.com/terms" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen bg-background text-foreground">
        <SiteHeader />
        <main className="section-container py-16 max-w-3xl mx-auto prose prose-neutral dark:prose-invert">
          <Breadcrumbs items={[{ label: "Terms & Conditions" }]} className="mb-6 not-prose" />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6 !text-foreground">Terms & Conditions</h1>
          <p className="text-muted-foreground text-sm mb-8">Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>

          <h2>1. Acceptance of Terms</h2>
          <p>By accessing and using DiffCalc ("the Website"), you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the Website.</p>

          <h2>2. Description of Service</h2>
          <p>DiffCalc provides free online math calculators, equation solvers, step-by-step solutions, and educational tutorials. Our tools are designed to assist with learning and problem-solving in mathematics, particularly differential equations, algebra, calculus, and related fields.</p>

          <h2>3. Use of the Website</h2>
          <p>You agree to use DiffCalc only for lawful purposes. You may not:</p>
          <ul>
            <li>Use the Website in any way that violates applicable laws or regulations</li>
            <li>Attempt to interfere with the proper functioning of the Website</li>
            <li>Scrape, copy, or redistribute our content without written permission</li>
            <li>Use automated systems to access the Website in a manner that exceeds reasonable use</li>
          </ul>

          <h2>4. Accuracy of Results</h2>
          <p>While we strive for accuracy, DiffCalc is an educational tool and should not be used as the sole basis for academic, professional, or critical decisions. We recommend verifying results independently. We are not liable for errors in calculations or content.</p>

          <h2>5. Intellectual Property</h2>
          <p>All content on DiffCalc — including text, calculators, tutorials, graphics, and code — is the intellectual property of DiffCalc unless otherwise stated. You may not reproduce, distribute, or create derivative works without permission.</p>

          <h2>6. Third-Party Links</h2>
          <p>Our Website may contain links to external sites. We are not responsible for the content or practices of any linked third-party sites.</p>

          <h2>7. Disclaimer of Warranties</h2>
          <p>The Website is provided "as is" without warranties of any kind, express or implied. We do not guarantee that the service will be uninterrupted, error-free, or free of viruses or other harmful components.</p>

          <h2>8. Limitation of Liability</h2>
          <p>To the fullest extent permitted by law, DiffCalc shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Website.</p>

          <h2>9. Changes to Terms</h2>
          <p>We reserve the right to modify these Terms at any time. Continued use of the Website after changes constitutes acceptance of the updated Terms.</p>

          <h2>10. Contact</h2>
          <p>For questions about these Terms, email us at <a href="mailto:diffcalculator@gmail.com">diffcalculator@gmail.com</a>.</p>
        </main>
        <SiteFooter />
      </div>
    </>
  );
};

export default TermsPage;
