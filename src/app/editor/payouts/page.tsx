import { PayoutsPanel } from "@/features/editor/payouts/payouts-panel";
import { VerificationLockGate } from "@/features/editor/verification/verification-lock-gate";

export const metadata = {
  title: "Earnings & Payouts | RentaEditor Editor",
};

export default function EditorPayoutsPage() {
  return (
    <VerificationLockGate sectionLabel="Earnings">
      <PayoutsPanel />
    </VerificationLockGate>
  );
}
