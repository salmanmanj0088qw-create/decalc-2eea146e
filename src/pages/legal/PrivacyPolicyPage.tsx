import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

const PrivacyPolicyPage = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy — DiffCalc</title>
        <meta name="description" content="DiffCalc privacy policy. How we collect, use, and protect your information, including Google AdSense, cookies, GDPR, and CCPA disclosures." />
        <link rel="canonical" href="https://www.diffcalculator.com/privacy-policy" />
      </Helmet>
      <div className="min-h-screen bg-background text-foreground">
        <SiteHeader />
        <main className="section-container py-16 max-w-3xl mx-auto prose prose-neutral dark:prose-invert">
          <Breadcrumbs items={[{ label: "Privacy Policy" }]} className="mb-6 not-prose" />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6 !text-foreground">Privacy Policy</h1>
          <p className="text-muted-foreground text-sm mb-8">Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>

          <h2>1. Introduction</h2>
          <p>Welcome to DiffCalc ("we," "us," or "our"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit <a href="https://www.diffcalculator.com">www.diffcalculator.com</a> (the "Website") and use our online math calculators, solvers, and educational resources. By using the Website, you consent to the practices described below.</p>

          <h2>2. Information We Collect</h2>
          <p><strong>Automatically Collected Information:</strong> IP address, browser type and version, operating system, device identifiers, referring/exit URLs, pages viewed, time spent on pages, and dates/times of visits.</p>
          <p><strong>Equations and Inputs:</strong> Mathematical expressions you enter into our calculators are processed locally in your browser. We do not store or transmit your specific math inputs to our servers.</p>
          <p><strong>Cookies and Similar Technologies:</strong> We and our third-party partners use cookies, web beacons, pixels, and local storage to operate the site, analyze traffic, and serve advertising. See Section 5 for details.</p>

          <h2>3. How We Use Your Information</h2>
          <ul>
            <li>To operate, maintain, and improve the Website</li>
            <li>To analyze usage patterns and optimize user experience</li>
            <li>To deliver, measure, and personalize advertising</li>
            <li>To detect and prevent fraud, abuse, and security incidents</li>
            <li>To comply with legal obligations</li>
          </ul>

          <h2>4. Third-Party Vendors and Analytics</h2>
          <p>We use trusted third-party services that may collect information used to identify you. These include:</p>
          <ul>
            <li><strong>Google Analytics</strong> — usage analytics. Google's Privacy Policy: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">https://policies.google.com/privacy</a>.</li>
            <li><strong>Google AdSense</strong> — advertising (see Section 5).</li>
            <li><strong>Hosting and CDN providers</strong> — to deliver the Website.</li>
          </ul>

          <h2>5. Advertising, Cookies, and Google AdSense</h2>
          <p><strong>Google, as a third-party vendor, uses cookies to serve ads on our Website.</strong> Google's use of advertising cookies enables it and its partners to serve ads to our users based on their visits to our site and/or other sites on the Internet.</p>
          <p>Google uses the <strong>DART cookie</strong> and similar identifiers to deliver ads based on user interests and prior visits. You may opt out of personalized advertising by visiting:</p>
          <ul>
            <li><strong>Google Ads Settings:</strong> <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">https://adssettings.google.com</a></li>
            <li><strong>aboutads.info (DAA):</strong> <a href="https://optout.aboutads.info" target="_blank" rel="noopener noreferrer">https://optout.aboutads.info</a></li>
            <li><strong>youronlinechoices.eu (EDAA):</strong> <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener noreferrer">https://www.youronlinechoices.eu</a></li>
          </ul>
          <p><strong>Cookie categories used on this site:</strong></p>
          <ul>
            <li><strong>Strictly necessary</strong> — required for the site to function.</li>
            <li><strong>Analytics</strong> — help us understand how visitors interact with the site (e.g., Google Analytics).</li>
            <li><strong>Advertising / Personalization</strong> — used by Google and other partners to serve and measure ads.</li>
            <li><strong>Functional</strong> — remember preferences such as theme and history.</li>
          </ul>
          <p>You can control cookies through your browser settings, our cookie consent banner, and the opt-out links above.</p>

          <h2>6. GDPR — Rights of Users in the European Economic Area (EEA), UK, and Switzerland</h2>
          <p>If you are located in the EEA, UK, or Switzerland, our lawful basis for processing personal data is your <strong>consent</strong> (collected via our cookie consent banner) and our <strong>legitimate interests</strong> in operating and securing the Website. We comply with Google's <a href="https://www.google.com/about/company/user-consent-policy/" target="_blank" rel="noopener noreferrer">EU User Consent Policy</a>.</p>
          <p>You have the right to:</p>
          <ul>
            <li>Access the personal data we hold about you</li>
            <li>Request rectification or erasure of your data</li>
            <li>Restrict or object to processing</li>
            <li>Request data portability</li>
            <li>Withdraw consent at any time</li>
            <li>Lodge a complaint with your local data protection authority</li>
          </ul>
          <p>To exercise these rights, email <a href="mailto:diffcalculator@gmail.com">diffcalculator@gmail.com</a>.</p>

          <h2>7. CCPA / CPRA — California Residents</h2>
          <p>California residents have the right to know what personal information is collected, to request deletion, to correct inaccurate information, and to opt out of the "sale" or "sharing" of personal information.</p>
          <p><strong>"Do Not Sell or Share My Personal Information":</strong> We do not sell personal information for monetary value. However, the use of advertising cookies (such as those used by Google AdSense) may qualify as "sharing" under CPRA. To opt out, use our cookie consent banner, adjust your browser's Global Privacy Control (GPC) signal, or visit the opt-out links in Section 5. You may also email <a href="mailto:diffcalculator@gmail.com">diffcalculator@gmail.com</a>.</p>

          <h2>8. International Data Transfers</h2>
          <p>The Website is operated globally, and your information (including IP address and ad-related identifiers) may be transferred to, stored, and processed in the United States and other countries by our service providers (including Google). Where required, these transfers are protected by appropriate safeguards such as Standard Contractual Clauses.</p>

          <h2>9. Data Retention</h2>
          <p>We retain automatically collected log data for up to 26 months. Analytics and advertising partners (such as Google) retain data according to their own retention policies — typically up to 26 months for Google Analytics and as set by Google for AdSense. Cookies expire based on the durations defined by each cookie (session, 30 days, 13 months, or as configured).</p>

          <h2>10. Data Security</h2>
          <p>We implement reasonable technical and organizational measures to protect your information. However, no method of transmission over the Internet or electronic storage is completely secure.</p>

          <h2>11. Children's Privacy</h2>
          <p>DiffCalc is an educational resource for general audiences and is <strong>not directed to children under 13</strong> (or under 16 in the EEA/UK). We do not knowingly collect personal information from children. We instruct our advertising partners (including Google) not to serve personalized advertising to users known to be under the applicable age. If you believe a child has provided us with personal data, please contact us so we can delete it.</p>

          <h2>12. Your Choices</h2>
          <ul>
            <li>Manage cookies via our consent banner (click "Cookie Settings" at any time)</li>
            <li>Configure your browser to block or delete cookies</li>
            <li>Opt out of personalized ads via the links in Section 5</li>
            <li>Enable Global Privacy Control (GPC) in your browser</li>
          </ul>

          <h2>13. Changes to This Policy</h2>
          <p>We may update this Privacy Policy from time to time. Material changes will be posted on this page with an updated revision date. Your continued use of the Website after changes constitutes acceptance.</p>

          <h2>14. Contact Us</h2>
          <p>If you have questions about this Privacy Policy or our data practices, email us at <a href="mailto:diffcalculator@gmail.com">diffcalculator@gmail.com</a>.</p>
        </main>
        <SiteFooter />
      </div>
    </>
  );
};

export default PrivacyPolicyPage;
