import { DeliveriesPanel } from "@/features/editor/deliveries/deliveries-panel";
import { VerificationLockGate } from "@/features/editor/verification/verification-lock-gate";

export const metadata = {
  title: "Deliveries | RentaEditor Editor",
};

export default function DeliveriesPage() {
  return (
    <VerificationLockGate sectionLabel="Deliveries">
      <DeliveriesPanel />
    </VerificationLockGate>
  );
}
