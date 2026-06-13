import { LegalPageShell, LegalSection } from "@/components/marketing/legal-page-shell";
import Link from "next/link";

export function RefundPolicyPage() {
  return (
    <LegalPageShell
      title="Refund & Cancellation Policy"
      description="How escrow, refunds, cancellations, and revisions work on RentaEditor."
    >
      <LegalSection title="1. Escrow model">
        <p>
          When a creator funds escrow, payment is held securely via PayU until the
          creator approves the editor&apos;s delivery. Editors are not paid until
          approval and escrow release.
        </p>
      </LegalSection>

      <LegalSection title="2. Before work starts">
        <p>
          If no delivery has been submitted, creators may cancel a project and request
          a full escrow refund, minus any disclosed platform fees. Refunds are
          processed to the original payment method within 5–10 business days, subject
          to payment partner timelines.
        </p>
      </LegalSection>

      <LegalSection title="3. Revisions">
        <p>
          Projects include the number of revisions stated in the brief or proposal.
          Creators may request revisions through the platform while escrow remains
          held. Excessive or out-of-scope revision requests may be escalated as a
          dispute.
        </p>
      </LegalSection>

      <LegalSection title="4. After delivery">
        <ul>
          <li>
            <strong>Approve & release</strong> — escrow is released to the editor.
          </li>
          <li>
            <strong>Request revision</strong> — editor resubmits; escrow stays held.
          </li>
          <li>
            <strong>Dispute</strong> — contact{" "}
            <a href="mailto:disputes@rentaeditor.app">disputes@rentaeditor.app</a>{" "}
            within 7 days of delivery with evidence. We may partially or fully refund
            escrow based on review.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Editor cancellations">
        <p>
          If an editor fails to deliver without agreement, the creator is entitled to a
          full escrow refund. Repeated cancellations may affect editor verification
          status.
        </p>
      </LegalSection>

      <LegalSection title="6. Chargebacks">
        <p>
          Unauthorized chargebacks after work has been approved may result in account
          suspension. Contact support before initiating a chargeback so we can help
          resolve the issue.
        </p>
      </LegalSection>

      <LegalSection title="7. Contact">
        <p>
          Refund questions: <a href="mailto:support@rentaeditor.app">support@rentaeditor.app</a>{" "}
          or <Link href="/contact">Contact us</Link>. See also our{" "}
          <Link href="/terms">Terms of Service</Link>.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
