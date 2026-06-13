import { LegalPageShell, LegalSection } from "@/components/marketing/legal-page-shell";
import Link from "next/link";

export function PrivacyPage() {
  return (
    <LegalPageShell
      title="Privacy Policy"
      description="How RentaEditor collects, uses, and protects your personal information."
    >
      <LegalSection title="1. Introduction">
        <p>
          RentaEditor (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates the RentaEditor
          marketplace at rentaeditor.app. This Privacy Policy explains what data we
          collect, why we collect it, and your choices. By using our services, you
          agree to this policy.
        </p>
      </LegalSection>

      <LegalSection title="2. Information we collect">
        <ul>
          <li>
            <strong>Account data:</strong> name, email, password (hashed), role
            (creator/editor), profile photo, and optional social links.
          </li>
          <li>
            <strong>Project & marketplace data:</strong> briefs, budgets, proposals,
            contracts, deliveries, messages, reviews, and favorites.
          </li>
          <li>
            <strong>Payment data:</strong> transaction IDs and escrow status via PayU.
            We do not store full card or UPI credentials on our servers.
          </li>
          <li>
            <strong>Editor verification:</strong> portfolio links, skill test
            submissions, and verification status.
          </li>
          <li>
            <strong>Technical data:</strong> IP address, browser type, device
            information, cookies, and usage logs for security and analytics.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. How we use your information">
        <ul>
          <li>Provide, operate, and improve the marketplace</li>
          <li>Process payments and escrow releases</li>
          <li>Verify editors and prevent fraud or abuse</li>
          <li>Send transactional notifications (projects, deliveries, payments)</li>
          <li>Respond to support requests and legal obligations</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Sharing of information">
        <p>We may share data with:</p>
        <ul>
          <li>
            <strong>Other users</strong> — profile and project information needed to
            complete hires (e.g., creator and assigned editor on a project).
          </li>
          <li>
            <strong>Payment partners</strong> — PayU and banking partners to process
            escrow payments and payouts.
          </li>
          <li>
            <strong>Service providers</strong> — hosting, email, analytics, and
            security vendors under confidentiality agreements.
          </li>
          <li>
            <strong>Legal authorities</strong> — when required by law or to protect
            rights, safety, and platform integrity.
          </li>
        </ul>
        <p>We do not sell your personal information.</p>
      </LegalSection>

      <LegalSection title="5. Data retention">
        <p>
          We retain account and transaction records as long as your account is active
          and as required for legal, tax, and dispute-resolution purposes (typically
          up to 7 years for financial records where applicable).
        </p>
      </LegalSection>

      <LegalSection title="6. Security">
        <p>
          We use encryption in transit (HTTPS), secure authentication, httpOnly
          session cookies, and access controls. No method of transmission over the
          internet is 100% secure; please use a strong password and keep credentials
          confidential.
        </p>
      </LegalSection>

      <LegalSection title="7. Your rights">
        <p>
          Depending on applicable law, you may request access, correction, deletion,
          or portability of your personal data. Contact us at{" "}
          <a href="mailto:privacy@rentaeditor.app">privacy@rentaeditor.app</a>. You
          may also withdraw consent for marketing communications at any time.
        </p>
      </LegalSection>

      <LegalSection title="8. Cookies">
        <p>
          We use cookies and similar technologies for authentication and preferences.
          See our <Link href="/cookies">Cookie Policy</Link> for details.
        </p>
      </LegalSection>

      <LegalSection title="9. Children">
        <p>
          RentaEditor is not intended for users under 18. We do not knowingly collect
          data from children.
        </p>
      </LegalSection>

      <LegalSection title="10. Changes & contact">
        <p>
          We may update this policy from time to time. Material changes will be
          posted on this page with an updated date. Questions:{" "}
          <a href="mailto:privacy@rentaeditor.app">privacy@rentaeditor.app</a> or{" "}
          <Link href="/contact">Contact us</Link>.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
