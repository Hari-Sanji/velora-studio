import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal";
import { getSettings } from "@/lib/data/public";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms for using the VÉLORA Digital Studio website.", alternates: { canonical: "/terms" } };

export default async function TermsPage() {
  const { general, contact } = await getSettings();
  return (
    <LegalPage title={"Terms &\nConditions"} updated="11 December 2026">
      <div><p>These terms apply to your use of the {general.agency_name} website. By using the site you agree to them. Work we carry out for clients is governed by a separate written agreement for each project.</p></div>
      <div>
        <h2>Use of this website</h2>
        <ul>
          <li>You may browse and share links to this website for personal or business purposes.</li>
          <li>You must not misuse the site, attempt to gain unauthorised access to any part of it, or submit spam or harmful content through its forms.</li>
        </ul>
      </div>
      <div>
        <h2>Inquiries, estimates and proposals</h2>
        <p>Submitting an inquiry does not create a contract. Any budget range you select is only an indication. Pricing, scope, timelines, revisions and payment terms are confirmed in a written proposal or agreement before any work begins.</p>
      </div>
      <div>
        <h2>Portfolio and concept projects</h2>
        <p>Some projects shown on this website are self-initiated design concepts and are labelled as such. Names, figures and products shown in concept projects are fictional.</p>
      </div>
      <div>
        <h2>Intellectual property</h2>
        <p>The design, text, graphics and code of this website belong to VÉLORA unless stated otherwise. Please don&apos;t copy or reuse them without permission. Ownership of work created for clients is set out in each project agreement.</p>
      </div>
      <div>
        <h2>Availability and liability</h2>
        <p>We work to keep this website accurate and available, but we can&apos;t guarantee it will always be error-free or uninterrupted. To the extent permitted by law, we are not liable for any loss arising from use of this website.</p>
      </div>
      <div>
        <h2>Contact</h2>
        <p>Questions about these terms? {contact.email ? <>Email <a href={`mailto:${contact.email}`}>{contact.email}</a>.</> : <>Get in touch through our <a href="/contact">contact page</a>.</>}</p>
      </div>
    </LegalPage>
  );
}
