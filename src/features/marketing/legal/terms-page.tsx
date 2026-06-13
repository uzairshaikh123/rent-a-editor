import { LegalPageShell, LegalSection } from "@/components/marketing/legal-page-shell";
import Link from "next/link";

export function TermsPage() {
  return (
    <LegalPageShell
      title="Terms of Service"
      description="The rules and agreements that govern your use of RentaEditor."
    >
      <LegalSection title="1. Agreement">
        <p>
          These Terms of Service (&quot;Terms&quot;) govern access to RentaEditor&apos;s
          website and marketplace. By creating an account or using our services, you
          agree to these Terms and our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </LegalSection>

      <LegalSection title="2. Eligibility">
        <p>
          You must be at least 18 years old and able to enter a binding contract. You
          are responsible for the accuracy of registration information and for
          maintaining account security.
        </p>
      </LegalSection>

      <LegalSection title="3. Platform role">
        <p>
          RentaEditor is a marketplace connecting creators and editors. We are not a
          party to editing contracts between users except for payment facilitation
          through escrow. We do not guarantee project outcomes, delivery timelines, or
          editor availability.
        </p>
      </LegalSection>

      <LegalSection title="4. Creator responsibilities">
        <ul>
          <li>Provide accurate project briefs, assets, and deadlines</li>
          <li>Fund escrow before work begins when required</li>
          <li>Review deliveries promptly and request revisions in good faith</li>
          <li>Release payment only after satisfactory delivery or per dispute resolution</li>
          <li>Respect editor intellectual property until full payment is released</li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Editor responsibilities">
        <ul>
          <li>Submit accurate proposals and deliver work matching the agreed brief</li>
          <li>Meet agreed deadlines or communicate delays proactively</li>
          <li>Only use licensed music, footage, and assets or creator-provided materials</li>
          <li>Maintain verified profile information and portfolio accuracy</li>
          <li>Not solicit off-platform payments that circumvent escrow</li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Payments & escrow">
        <p>
          Payments are processed through PayU escrow. Funds are held until the creator
          approves delivery, subject to our{" "}
          <Link href="/refunds">Refund & Cancellation Policy</Link>. RentaEditor may
          charge platform fees as disclosed at checkout or in project agreements.
        </p>
      </LegalSection>

      <LegalSection title="7. Prohibited conduct">
        <ul>
          <li>Fraud, impersonation, or misrepresentation</li>
          <li>Harassment, hate speech, or illegal content</li>
          <li>Scraping, reverse engineering, or disrupting the platform</li>
          <li>Circumventing fees, verification, or escrow</li>
          <li>Infringement of third-party intellectual property</li>
        </ul>
      </LegalSection>

      <LegalSection title="8. Intellectual property">
        <p>
          Upon full payment release, creators receive rights to final deliverables as
          agreed in the project contract, unless otherwise specified. Editors retain
          portfolio display rights for work samples unless creators opt out in writing.
          RentaEditor retains all rights in its brand, software, and platform content.
        </p>
      </LegalSection>

      <LegalSection title="9. Disputes">
        <p>
          Users should attempt to resolve disputes through platform messaging first.
          RentaEditor may mediate at its discretion but is not obligated to do so.
          Unresolved disputes may be subject to escrow hold until resolution. Governing
          law: India. Courts in Bengaluru, Karnataka shall have exclusive jurisdiction,
          subject to applicable consumer protection laws.
        </p>
      </LegalSection>

      <LegalSection title="10. Limitation of liability">
        <p>
          To the maximum extent permitted by law, RentaEditor is not liable for
          indirect, incidental, or consequential damages. Our total liability for any
          claim shall not exceed the fees paid to RentaEditor in the twelve months
          preceding the claim.
        </p>
      </LegalSection>

      <LegalSection title="11. Termination">
        <p>
          We may suspend or terminate accounts for violations of these Terms. You may
          close your account at any time via profile settings or by contacting support.
        </p>
      </LegalSection>

      <LegalSection title="12. Contact">
        <p>
          Questions about these Terms:{" "}
          <a href="mailto:legal@rentaeditor.app">legal@rentaeditor.app</a> or{" "}
          <Link href="/contact">Contact us</Link>.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
