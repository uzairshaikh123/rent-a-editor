import { CreatorProjectDetail } from "@/features/creator/projects/creator-project-detail";

export const metadata = {
  title: "Project | RentaEditor Creator",
};

export default async function CreatorProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <CreatorProjectDetail projectId={id} />;
}
