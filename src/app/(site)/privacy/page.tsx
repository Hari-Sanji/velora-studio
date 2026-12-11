import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal";
import { getSettings } from "@/lib/data/public";

export const metadata: Metadata = { title: "Privacy Policy", description: "How VÉLORA Digital Studio collects, uses and protects your information.", alternates: { canonical: "/privacy" } };

export default async function PrivacyPage() {
  const { general, contact } = await getSettings();
  const reach = contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : "the contact form on our website";
  return (
    <LegalPage title="Privacy Policy" updated="11 December 2026">
      <div><p>This policy explains how {general.agency_name} (&ldquo;VÉLORA&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal information when you visit our website or contact us. We keep it short and plain.</p></div>
      <div>
        <h2>Information we collect</h2>
        <ul>
          <li><strong>Information you give us</strong> — when you submit a project inquiry we collect your name, email address, company name (optional), project details, budget and timeline preferences, any reference website and additional notes.</li>
          <li><strong>Technical information</strong> — for security and to prevent spam we store a one-way hashed version of your IP address with your inquiry. We do not store your raw IP address.</li>
          <li><strong>Essential cookies</strong> — our public pages do not use advertising or tracking cookies. Our private admin area uses essential cookies to keep administrators signed in.</li>
        </ul>
      </div>
      <div>
        <h2>How we use it</h2>
        <ul>
          <li>To reply to your inquiry and discuss a potential project.</li>
          <li>To prepare proposals and manage our working relationship if we work together.</li>
          <li>To keep our website secure and protect it from abuse.</li>
        </ul>
        <p className="mt-3">We do not sell your personal information or use it for unrelated marketing.</p>
      </div>
      <div>
        <h2>Who we share it with</h2>
        <p>We use trusted service providers to run this website: a database and authentication provider to store inquiries securely, an email delivery provider to send notifications, and a hosting provider to serve the site. They process data only to provide these services to us.</p>
      </div>
      <div>
        <h2>How long we keep it</h2>
        <p>We keep inquiry information for as long as needed to respond and, if we work together, for the duration of our relationship and any period required for legal or accounting purposes. You can ask us to delete your inquiry at any time.</p>
      </div>
      <div>
        <h2>Your choices</h2>
        <p>You can ask us to access, correct or delete the personal information we hold about you. Contact us via {reach}.</p>
      </div>
      <div>
        <h2>Changes</h2>
        <p>We may update this policy from time to time. The latest version will always be on this page with the date it was last updated.</p>
      </div>
    </LegalPage>
  );
}
