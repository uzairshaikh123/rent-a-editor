import { CreatorProjectDetail } from "@/features/creator/projects/creator-project-detail";
import { Suspense } from "react";
import styles from "./page.module.scss";

export const metadata = {
  title: "Project | RentaEditor Creator",
};

function ProjectDetailFallback() {
  return <div className={styles.fallback}>Loading project…</div>;
}

export default async function CreatorProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <Suspense fallback={<ProjectDetailFallback />}>
      <CreatorProjectDetail projectId={id} />
    </Suspense>
  );
}
