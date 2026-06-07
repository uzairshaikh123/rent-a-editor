"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import {
  useProjectDealQuery,
  useReleaseFundsMutation,
} from "@/features/contracts/hooks/use-contracts";
import {
  useProjectDeliveryQuery,
  useReviewDeliveryMutation,
} from "@/features/deliveries/hooks/use-deliveries";
import type { Project } from "@/types";
import {
  Check,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Package,
  RefreshCw,
  Unlock,
} from "lucide-react";
import styles from "./creator-delivery-panel.module.scss";

interface CreatorDeliveryPanelProps {
  project: Project;
}

export function CreatorDeliveryPanel({ project }: CreatorDeliveryPanelProps) {
  const { data: delivery, isLoading } = useProjectDeliveryQuery(
    project.id,
    project.status === "delivered" || project.status === "completed"
  );
  const { data: deal } = useProjectDealQuery(project.id);
  const reviewDelivery = useReviewDeliveryMutation(project.id);
  const releaseFunds = useReleaseFundsMutation(project.id);

  const contract = deal?.contract ?? null;
  const canReview =
    project.status === "delivered" && delivery?.status === "delivered";
  const isVerified = delivery?.status === "approved";
  const canRelease =
    isVerified &&
    contract?.escrowStatus === "held" &&
    project.status === "delivered";
  const isReleased = contract?.escrowStatus === "released";

  if (project.status !== "delivered" && project.status !== "completed") {
    return null;
  }

  if (isLoading) {
    return (
      <Card glass className={styles.card}>
        <div className={styles.loading}>
          <Loader2 size={16} className={styles.spinner} />
          Loading delivery…
        </div>
      </Card>
    );
  }

  if (!delivery) {
    return (
      <Card glass className={styles.card}>
        <div className={styles.header}>
          <div>
            <h3 className={styles.title}>Awaiting delivery</h3>
            <p className={styles.hint}>
              Your editor has not submitted a delivery link yet.
            </p>
          </div>
          <Package size={20} className="text-zinc-500" />
        </div>
      </Card>
    );
  }

  return (
    <Card glass className={styles.card}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>Editor delivery</h3>
          <p className={styles.hint}>
            Open the final edit, verify the work, then release escrow payment.
          </p>
        </div>
        <StatusBadge
          label={
            delivery.status === "approved"
              ? "Verified"
              : delivery.status === "revision_requested"
                ? "Revision requested"
                : "Awaiting review"
          }
          variant={
            delivery.status === "approved"
              ? "success"
              : delivery.status === "revision_requested"
                ? "warning"
                : "purple"
          }
        />
      </div>

      <div className={styles.preview}>
        <p className={styles.previewLabel}>Delivery link</p>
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
      </div>

      {isVerified && (
        <p className={styles.verifiedNote}>
          <CheckCircle2 size={16} /> Delivery verified — you can release payment
          to the editor.
        </p>
      )}

      {isReleased && (
        <p className={styles.releasedNote}>
          <CheckCircle2 size={16} />
          Payment released
          {contract?.fundsReleasedAt
            ? ` on ${new Date(contract.fundsReleasedAt).toLocaleString()}`
            : ""}
        </p>
      )}

      {(canReview || canRelease || delivery.status === "delivered") && !isReleased && (
        <div className={styles.actions}>
          {canReview && (
            <>
              <Button
                className={styles.verifyBtn}
                onClick={() => reviewDelivery.mutate("approve")}
                disabled={reviewDelivery.isPending}
              >
                {reviewDelivery.isPending ? (
                  <Loader2 size={16} className={styles.spinner} />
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
              className={styles.releaseBtn}
              onClick={() => releaseFunds.mutate()}
              disabled={releaseFunds.isPending}
            >
              {releaseFunds.isPending ? (
                <Loader2 size={16} className={styles.spinner} />
              ) : (
                <>
                  <Unlock size={16} /> Release ₹
                  {contract!.heldAmount.toLocaleString("en-IN")} to editor
                </>
              )}
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
