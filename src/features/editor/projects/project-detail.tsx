"use client";



import { Button } from "@/components/ui/button";

import { Card } from "@/components/ui/card";

import { StatusBadge } from "@/components/ui/badge";

import { BudgetNegotiationPanel } from "@/features/contracts/components/budget-negotiation-panel";

import { useCreateConversationMutation } from "@/features/chat/hooks/use-chat";

import { RaiseDisputePanel } from "@/features/disputes/components/raise-dispute-panel";
import { ProjectBudgetDisplay } from "@/features/projects/components/project-budget-display";
import { useProjectQuery } from "@/features/projects/hooks/use-projects";

import { motion } from "framer-motion";

import { ArrowLeft, Loader2, MessageCircle, User } from "lucide-react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { ProjectBriefDetails } from "./project-brief-details";

import styles from "./project-detail.module.scss";



export function ProjectDetail({ projectId }: { projectId: string }) {

  const router = useRouter();

  const { data: project, isLoading } = useProjectQuery(projectId);

  const createConversation = useCreateConversationMutation();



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

        <Link href="/editor/projects" className={styles.backLink}>

          Back to marketplace

        </Link>

      </div>

    );

  }



  const messageCreator = () => {

    if (!project.creatorId) return;

    createConversation.mutate(

      { otherUserId: project.creatorId, projectId: project.id },

      {

        onSuccess: (data) => {

          router.push(`/editor/chat?conversation=${data.conversationId}`);

        },

      }

    );

  };



  return (

    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

      <Link href="/editor/projects" className={styles.backNav}>

        <ArrowLeft size={16} /> Back to projects

      </Link>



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



          <BudgetNegotiationPanel projectId={project.id} />



          <Card glass>

            <h3 className={styles.briefTitle}>Project brief</h3>

            <ProjectBriefDetails project={project} />

          </Card>

        </div>



        <div className={styles.sidebar}>

          <Card glass>

            <div className={styles.creatorRow}>

              <div className={styles.creatorAvatar}>

                <User size={20} />

              </div>

              <div>

                <p className={styles.creatorName}>{project.creatorName}</p>

                <p className={styles.creatorRole}>Creator</p>

              </div>

            </div>

            <ProjectBudgetDisplay project={project} variant="sidebar" />

            {(project.status === "active" || project.status === "pending") && (

              <Link href="/editor/deliveries" className={styles.deliveryLink}>

                <Button className={styles.deliveryBtn}>Submit delivery</Button>

              </Link>

            )}

            <Button

              variant="outline"

              className={styles.messageBtn}

              onClick={messageCreator}

              disabled={!project.creatorId || createConversation.isPending}

            >

              {createConversation.isPending ? (

                <Loader2 size={16} className={styles.messageSpinner} />

              ) : (

                <MessageCircle size={16} />

              )}

              Message creator

            </Button>

          </Card>

          <RaiseDisputePanel
            projectId={project.id}
            projectTitle={project.title}
            projectStatus={project.status}
            assignedEditorId={project.assignedEditorId}
          />

        </div>

      </div>

    </motion.div>

  );

}


