import { ProjectsMarketplace } from "@/features/editor/projects/projects-marketplace";
import { VerificationLockGate } from "@/features/editor/verification/verification-lock-gate";

export const metadata = {
  title: "Projects | RentaEditor Editor",
};

export default function ProjectsPage() {
  return (
    <VerificationLockGate sectionLabel="Projects">
      <ProjectsMarketplace />
    </VerificationLockGate>
  );
}
