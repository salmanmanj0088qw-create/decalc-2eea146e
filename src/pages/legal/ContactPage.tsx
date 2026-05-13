import { Helmet } from "react-helmet-async";
import SiteHeader from "@/components/calculator/SiteHeader";
import SiteFooter from "@/components/calculator/SiteFooter";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { Mail, Clock, MessageSquare } from "lucide-react";

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us — DiffCalc</title>
        <meta name="description" content="Get in touch with DiffCalc. Questions about our differential equation calculators, math solvers, or tutorials? Email us anytime." />
        <link rel="canonical" href="https://www.diffcalculator.com/contact" />
        <meta property="og:title" content="Contact DiffCalc" />
        <meta property="og:description" content="Get in touch with the DiffCalc team for feedback, partnerships, or support." />
        <meta property="og:url" content="https://www.diffcalculator.com/contact" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen bg-background text-foreground">
        <SiteHeader />
        <main className="section-container py-16 max-w-3xl mx-auto">
          <Breadcrumbs items={[{ label: "Contact" }]} className="mb-6" />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-lg text-muted-foreground mb-10">
            Have a question, suggestion, or found a bug? We'd love to hear from you. Reach out and we'll get back to you as soon as possible.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4 p-6 rounded-xl border border-border bg-card">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center shrink-0">
                <Mail className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-display font-semibold text-lg mb-1">Email Us</h2>
                <p className="text-muted-foreground mb-2">For general inquiries, feedback, or support:</p>
                <a href="mailto:diffcalculator@gmail.com" className="text-primary hover:underline font-medium">
                  diffcalculator@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-xl border border-border bg-card">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-display font-semibold text-lg mb-1">Response Time</h2>
                <p className="text-muted-foreground">We typically respond within 24–48 hours during business days.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-xl border border-border bg-card">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center shrink-0">
                <MessageSquare className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-display font-semibold text-lg mb-1">What You Can Contact Us About</h2>
                <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Bug reports or calculator issues</li>
                  <li>Suggestions for new calculators or tutorials</li>
                  <li>Content corrections</li>
                  <li>Partnership or collaboration inquiries</li>
                  <li>General feedback about the site</li>
                </ul>
              </div>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    </>
  );
};

export default ContactPage;
