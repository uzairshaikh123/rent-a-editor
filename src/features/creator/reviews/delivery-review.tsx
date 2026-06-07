"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/badge";
import {
  useProjectDealQuery,
  useReleaseFundsMutation,
} from "@/features/contracts/hooks/use-contracts";
import {
  useProjectDeliveryQuery,
  useReviewDeliveryMutation,
} from "@/features/deliveries/hooks/use-deliveries";
import { useProjectsQuery } from "@/features/projects/hooks/use-projects";
import { cn } from "@/lib/utils/cn";
import type { Project } from "@/types";
import { motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ExternalLink,
  Link2,
  Loader2,
  RefreshCw,
  Star,
  Unlock,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import styles from "./delivery-review.module.scss";

export function DeliveryReview() {
  const { data: projects = [], isLoading } = useProjectsQuery({ mine: true });
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState<Record<string, string>>({});

  const pending = useMemo(
    () => projects.filter((p) => p.status === "delivered"),
    [projects]
  );
  const completed = useMemo(
    () => projects.filter((p) => p.status === "completed"),
    [projects]
  );

  return (
    <div>
      <PageHeader
        title="Delivery review"
        description="Open your editor's link, verify the work, and release payment."
      />

      {isLoading ? (
        <Card glass className={styles.emptyCard}>
          Loading deliveries…
        </Card>
      ) : pending.length === 0 ? (
        <Card glass className={styles.emptyCard}>
          <Link2 size={28} className={styles.emptyIcon} />
          <p className={styles.emptyTitle}>Nothing to review yet</p>
          <p className={styles.emptyHint}>
            When an editor submits a delivery link, it will show up here for
            verification and payment release.
          </p>
        </Card>
      ) : (
        <div className={styles.pendingList}>
          {pending.map((project, i) => (
            <ReviewCard
              key={project.id}
              project={project}
              index={i}
              rating={ratings[project.id] ?? 0}
              onRating={(r) => setRatings({ ...ratings, [project.id]: r })}
              feedback={feedback[project.id] ?? ""}
              onFeedback={(f) => setFeedback({ ...feedback, [project.id]: f })}
            />
          ))}
        </div>
      )}

      {completed.length > 0 && (
        <section className={styles.completedSection}>
          <h2 className={styles.completedTitle}>Recently completed</h2>
          <div className={styles.completedList}>
            {completed.map((p) => (
              <Card key={p.id} glass className={styles.completedCard}>
                <div>
                  <p className={styles.completedName}>{p.title}</p>
                  <p className={styles.completedMeta}>Approved · ₹{p.budget}</p>
                </div>
                <StatusBadge label="Completed" variant="success" />
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function ReviewCard({
  project,
  index,
  rating,
  onRating,
  feedback,
  onFeedback,
}: {
  project: Project;
  index: number;
  rating: number;
  onRating: (n: number) => void;
  feedback: string;
  onFeedback: (s: string) => void;
}) {
  const { data: delivery, isLoading: deliveryLoading } = useProjectDeliveryQuery(
    project.id
  );
  const { data: deal } = useProjectDealQuery(project.id);
  const reviewDelivery = useReviewDeliveryMutation(project.id);
  const releaseFunds = useReleaseFundsMutation(project.id);

  const contract = deal?.contract ?? null;
  const canVerify = delivery?.status === "delivered";
  const canRelease =
    delivery?.status === "approved" &&
    contract?.escrowStatus === "held" &&
    project.status === "delivered";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card glass className={styles.reviewCard}>
        <div className={styles.reviewCardHeader}>
          <div>
            <h3 className={styles.reviewTitle}>{project.title}</h3>
            <p className={styles.reviewMeta}>
              {project.niche} · {project.platform} · ₹{project.budget}
            </p>
          </div>
          <StatusBadge
            label={
              delivery?.status === "approved"
                ? "Verified"
                : "Awaiting review"
            }
            variant={delivery?.status === "approved" ? "success" : "warning"}
          />
        </div>

        <div className={styles.deliveryPreview}>
          <p className={styles.previewLabel}>Editor delivery</p>
          {deliveryLoading ? (
            <p className={styles.noDelivery}>
              <Loader2 size={14} className="inline animate-spin" /> Loading
              delivery…
            </p>
          ) : delivery ? (
            <>
              <a
                href={delivery.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.previewLink}
              >
                <div className={styles.previewLinkInner}>
                  <ExternalLink size={20} className={styles.previewLinkIcon} />
                  <div className={styles.previewLinkText}>
                    <span className={styles.previewLinkTitle}>Open final edit</span>
                    <span className={styles.previewLinkUrl}>
                      {delivery.videoUrl.replace(/^https?:\/\//, "")}
                    </span>
                  </div>
                </div>
              </a>
              {delivery.notes && (
                <p className={styles.previewNotes}>
                  <span className={styles.notesLabel}>Editor notes:</span>{" "}
                  {delivery.notes}
                </p>
              )}
              {delivery.deliveredAt && (
                <p className={styles.deliveredTime}>
                  Submitted{" "}
                  {new Date(delivery.deliveredAt).toLocaleString([], {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              )}
            </>
          ) : (
            <p className={styles.noDelivery}>
              Delivery link not found. Ask your editor to resubmit from
              Deliveries.
            </p>
          )}
        </div>

        <div className={styles.ratingSection}>
          <p className={styles.ratingLabel}>Rate this editor</p>
          <div className={styles.stars}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => onRating(n)}
                className={styles.starBtn}
                aria-label={`Rate ${n} stars`}
              >
                <Star
                  size={24}
                  className={cn(
                    n <= rating ? styles.starActive : styles.starInactive
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        <textarea
          placeholder="Optional feedback for the editor…"
          value={feedback}
          onChange={(e) => onFeedback(e.target.value)}
          className={styles.feedback}
        />

        <div className={styles.actions}>
          {canVerify && (
            <>
              <Button
                className={styles.approveBtn}
                onClick={() => reviewDelivery.mutate("approve")}
                disabled={reviewDelivery.isPending}
              >
                {reviewDelivery.isPending ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <>
                    <Check size={16} /> Verify delivery
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                className={styles.revisionBtn}
                onClick={() => reviewDelivery.mutate("revision")}
                disabled={reviewDelivery.isPending}
              >
                <RefreshCw size={16} /> Request revision
              </Button>
            </>
          )}
          {canRelease && (
            <Button
              className={styles.approveBtn}
              onClick={() => releaseFunds.mutate()}
              disabled={releaseFunds.isPending}
            >
              {releaseFunds.isPending ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <>
                  <Unlock size={16} /> Release ₹
                  {contract!.heldAmount.toLocaleString("en-IN")}
                </>
              )}
            </Button>
          )}
          {delivery?.status === "approved" && contract?.escrowStatus === "released" && (
            <p className={styles.releasedInline}>
              <CheckCircle2 size={14} /> Payment released
            </p>
          )}
          <Link href={`/creator/projects/${project.id}`}>
            <Button variant="outline" className={styles.releaseLinkBtn}>
              View project
            </Button>
          </Link>
        </div>
      </Card>
    </motion.div>
  );
}
