import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

const PrivacyPolicyPage = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy — DiffCalc</title>
        <meta name="description" content="DiffCalc privacy policy. Learn how we collect, use, and protect your information when you use our math calculators and solvers." />
        <link rel="canonical" href="https://diffcalc.com/privacy-policy" />
      </Helmet>
      <div className="min-h-screen bg-background text-foreground">
        <SiteHeader />
        <main className="section-container py-16 max-w-3xl mx-auto prose prose-neutral dark:prose-invert">
          <Breadcrumbs items={[{ label: "Privacy Policy" }]} className="mb-6 not-prose" />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6 !text-foreground">Privacy Policy</h1>
          <p className="text-muted-foreground text-sm mb-8">Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>

          <h2>1. Introduction</h2>
          <p>Welcome to DiffCalc ("we," "us," or "our"). This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website and use our online math calculators, solvers, and educational resources.</p>

          <h2>2. Information We Collect</h2>
          <p><strong>Automatically Collected Information:</strong> When you visit DiffCalc, we may automatically collect certain information including your IP address, browser type, operating system, referring URLs, pages viewed, and the dates and times of your visits.</p>
          <p><strong>Equations and Inputs:</strong> Equations or mathematical expressions you enter into our calculators are processed locally in your browser. We do not store or transmit your specific math inputs to our servers.</p>
          <p><strong>Cookies:</strong> We may use cookies and similar tracking technologies to enhance your experience, analyze site traffic, and serve relevant content. You can control cookies through your browser settings.</p>

          <h2>3. How We Use Your Information</h2>
          <ul>
            <li>To operate and maintain the website</li>
            <li>To improve our calculators and educational content</li>
            <li>To analyze usage patterns and optimize user experience</li>
            <li>To respond to your inquiries or feedback</li>
          </ul>

          <h2>4. Third-Party Services</h2>
          <p>We may use third-party analytics services (such as Google Analytics) that collect, monitor, and analyze usage data. These third parties have their own privacy policies governing how they use such information.</p>

          <h2>5. Advertising</h2>
          <p>We may display third-party advertisements on our website. These ad networks may use cookies and similar technologies to serve ads based on your prior visits to this or other websites. You can opt out of personalized advertising through your browser or through services like the Digital Advertising Alliance.</p>

          <h2>6. Data Security</h2>
          <p>We implement reasonable technical and organizational measures to protect your information. However, no method of transmission over the Internet or electronic storage is completely secure.</p>

          <h2>7. Children's Privacy</h2>
          <p>DiffCalc is designed as an educational resource and does not knowingly collect personal information from children under 13. If you believe a child under 13 has provided us with personal data, please contact us so we can delete it.</p>

          <h2>8. Your Rights</h2>
          <p>Depending on your jurisdiction, you may have the right to access, correct, or delete your personal information. To exercise these rights, contact us at <a href="mailto:diffcalculator@gmail.com">diffcalculator@gmail.com</a>.</p>

          <h2>9. Changes to This Policy</h2>
          <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date.</p>

          <h2>10. Contact Us</h2>
          <p>If you have questions about this Privacy Policy, please email us at <a href="mailto:diffcalculator@gmail.com">diffcalculator@gmail.com</a>.</p>
        </main>
        <SiteFooter />
      </div>
    </>
  );
};

export default PrivacyPolicyPage;
