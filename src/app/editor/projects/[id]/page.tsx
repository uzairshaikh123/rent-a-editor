import { ProjectDetail } from "@/features/editor/projects/project-detail";
import { VerificationLockGate } from "@/features/editor/verification/verification-lock-gate";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <VerificationLockGate sectionLabel="Projects">
      <ProjectDetail projectId={id} />
    </VerificationLockGate>
  );
}
