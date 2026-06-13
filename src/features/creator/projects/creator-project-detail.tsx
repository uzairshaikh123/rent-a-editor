"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import { BudgetNegotiationPanel } from "@/features/contracts/components/budget-negotiation-panel";
import { CreatorDeliveryPanel } from "@/features/deliveries/components/creator-delivery-panel";
import { useProjectDealQuery } from "@/features/contracts/hooks/use-contracts";
import { ProjectBriefDetails } from "@/features/editor/projects/project-brief-details";
import { MessageEditorButton } from "@/features/chat/components/message-editor-button";
import { ProjectBudgetDisplay } from "@/features/projects/components/project-budget-display";
import {
  useDeleteProjectMutation,
  useProjectQuery,
} from "@/features/projects/hooks/use-projects";
import { contractQueryKeys } from "@/features/contracts/constants/query-keys";
import { projectsQueryKeys } from "@/features/projects/constants/query-keys";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Loader2, ShieldAlert, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./creator-project-detail.module.scss";

export function CreatorProjectDetail({ projectId }: { projectId: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const { data: project, isLoading } = useProjectQuery(projectId);
  const { data: deal } = useProjectDealQuery(projectId);
  const deleteProject = useDeleteProjectMutation();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [paymentBanner, setPaymentBanner] = useState<string | null>(null);

  useEffect(() => {
    const payment = searchParams.get("payment");
    if (payment === "success") {
      setPaymentBanner("Payment secured — funds are held in escrow. Your editor can start work.");
      queryClient.invalidateQueries({ queryKey: contractQueryKeys.deal(projectId) });
      queryClient.invalidateQueries({ queryKey: projectsQueryKeys.detail(projectId) });
      router.replace(`/creator/projects/${projectId}`, { scroll: false });
    } else if (payment === "failed") {
      setPaymentBanner("Payment failed. Please try again.");
      router.replace(`/creator/projects/${projectId}`, { scroll: false });
    } else if (payment === "cancelled") {
      setPaymentBanner("Payment cancelled.");
      router.replace(`/creator/projects/${projectId}`, { scroll: false });
    }
  }, [searchParams, projectId, queryClient, router]);

  const hasContract = !!deal?.contract;
  const canDelete = !hasContract && !deleteProject.isPending;

  const handleDelete = () => {
    if (!canDelete) return;
    deleteProject.mutate(projectId, {
      onSuccess: () => router.push("/creator/projects"),
    });
  };

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <Loader2 size={18} className={styles.spinner} />
        Loading project…
      </div>
    );
  }

  if (!project) {
    return (
      <div className={styles.notFound}>
        Project not found.{" "}
        <Link href="/creator/projects" className={styles.backLink}>
          Back to projects
        </Link>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Link href="/creator/projects" className={styles.backNav}>
        <ArrowLeft size={16} /> Back to projects
      </Link>

      {paymentBanner && (
        <Card glass className={styles.paymentBanner}>
          <CheckCircle2 size={18} />
          <p>{paymentBanner}</p>
        </Card>
      )}

      <div className={styles.grid}>
        <div className={styles.mainCol}>
          <div>
            <div className={styles.badges}>
              <StatusBadge label={project.niche} variant="purple" />
              <StatusBadge label={project.status} variant="default" />
            </div>
            <h1 className={styles.title}>{project.title}</h1>
            <p className={styles.description}>{project.description}</p>
          </div>

          <BudgetNegotiationPanel project={project} role="creator" />

          <CreatorDeliveryPanel project={project} />

          <Card glass>
            <h3 className={styles.briefTitle}>Project brief</h3>
            <ProjectBriefDetails project={project} />
          </Card>
        </div>

        <div className={styles.sidebar}>
          <Card glass>
            <ProjectBudgetDisplay project={project} variant="sidebar" />
            <p className={styles.deadline}>Due {project.deadline}</p>
            <MessageEditorButton
              variant="outline"
              className={styles.messageBtn}
              otherUserId={project.assignedEditorId}
              projectId={project.id}
              label="Messages"
            />
          </Card>

          <Card glass className={styles.dangerCard}>
            <h3 className={styles.dangerTitle}>Delete project</h3>
            {hasContract ? (
              <div className={styles.contractBlock}>
                <ShieldAlert size={18} className={styles.contractBlockIcon} />
                <p>
                  This project has a signed contract and cannot be deleted. Cancel
                  only before both parties sign and funds are held.
                </p>
              </div>
            ) : (
              <>
                <p className={styles.dangerHint}>
                  Permanently remove this brief from the marketplace. This cannot
                  be undone.
                </p>
                {!confirmDelete ? (
                  <Button
                    variant="outline"
                    className={styles.deleteBtn}
                    onClick={() => setConfirmDelete(true)}
                  >
                    <Trash2 size={16} /> Delete project
                  </Button>
                ) : (
                  <div className={styles.confirmDelete}>
                    <p className={styles.confirmText}>
                      Delete &ldquo;{project.title}&rdquo; permanently?
                    </p>
                    <div className={styles.confirmActions}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setConfirmDelete(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        className={styles.confirmDeleteBtn}
                        onClick={handleDelete}
                        disabled={deleteProject.isPending}
                      >
                        {deleteProject.isPending ? (
                          <Loader2 size={14} className={styles.spinner} />
                        ) : (
                          "Yes, delete"
                        )}
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
