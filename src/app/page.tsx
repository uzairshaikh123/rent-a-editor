import { AuthenticatedHomeGate } from "@/features/marketing/home/authenticated-home-gate";
import { LandingPage } from "@/features/marketing/home/landing-page";

export default function Page() {
  return (
    <AuthenticatedHomeGate>
      <LandingPage />
    </AuthenticatedHomeGate>
  );
}
