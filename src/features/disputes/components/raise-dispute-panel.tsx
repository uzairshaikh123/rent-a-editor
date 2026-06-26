"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  useCreateDisputeMutation,
  useProjectDisputeQuery,
} from "@/features/disputes/hooks/use-disputes";
import { ApiError } from "@/lib/api/client";
import { AlertTriangle, Loader2 } from "lucide-react";
import { useState } from "react";
import styles from "./raise-dispute-panel.module.scss";

const DISPUTABLE = new Set(["pending", "active", "delivered", "completed"]);

interface RaiseDisputePanelProps {
  projectId: string;
  projectTitle: string;
  projectStatus: string;
  assignedEditorId?: string | null;
}

export function RaiseDisputePanel({
  projectId,
  projectTitle,
  projectStatus,
  assignedEditorId,
}: RaiseDisputePanelProps) {
  const eligible =
    !!assignedEditorId && DISPUTABLE.has(projectStatus.toLowerCase());

  const { data: openDispute, isLoading } = useProjectDisputeQuery(
    projectId,
    eligible
  );
  const createDispute = useCreateDisputeMutation();
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [showForm, setShowForm] = useState(false);

  if (!eligible) return null;

  const errorMessage =
    createDispute.error instanceof ApiError
      ? createDispute.error.message
      : createDispute.error
        ? "Could not file dispute"
        : null;

  const handleSubmit = () => {
    createDispute.mutate(
      { projectId, reason: reason.trim(), details: details.trim() || undefined },
      {
        onSuccess: () => {
          setShowForm(false);
          setReason("");
          setDetails("");
        },
      }
    );
  };

  if (isLoading) {
    return (
      <Card glass className={styles.panel}>
        <Loader2 size={18} className="animate-spin text-zinc-500" />
      </Card>
    );
  }

  if (openDispute) {
    return (
      <Card glass className={styles.panel}>
        <p className={styles.title}>
          <AlertTriangle size={16} />
          Dispute in progress
        </p>
        <p className={styles.openBadge}>
          Status: <strong>{openDispute.status}</strong> · Filed by{" "}
          {openDispute.raisedByName}
        </p>
        <p className={styles.hint}>{openDispute.reason}</p>
      </Card>
    );
  }

  if (!showForm) {
    return (
      <Card glass className={styles.panel}>
        <p className={styles.title}>
          <AlertTriangle size={16} />
          Need help with this project?
        </p>
        <p className={styles.hint}>
          If you cannot resolve an issue with &ldquo;{projectTitle}&rdquo;,
          raise a dispute. Funds stay in escrow until an admin reviews the case.
        </p>
        <Button variant="outline" size="sm" onClick={() => setShowForm(true)}>
          Raise a dispute
        </Button>
      </Card>
    );
  }

  return (
    <Card glass className={styles.panel}>
      <p className={styles.title}>
        <AlertTriangle size={16} />
        Raise a dispute
      </p>
      <p className={styles.hint}>
        Describe the issue clearly. Our team will review escrow and messages on
        this project.
      </p>

      <div>
        <label className={styles.label}>What went wrong? *</label>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className={styles.textarea}
          placeholder="e.g. Delivery does not match the brief, missed deadline without communication…"
          minLength={10}
          required
        />
      </div>

      <div>
        <label className={styles.label}>Additional details (optional)</label>
        <input
          type="text"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className={styles.detailsInput}
          placeholder="Links, revision count, etc."
        />
      </div>

      {errorMessage && <p className={styles.error}>{errorMessage}</p>}

      <div className={styles.actions}>
        <Button variant="outline" size="sm" onClick={() => setShowForm(false)}>
          Cancel
        </Button>
        <Button
          size="sm"
          onClick={handleSubmit}
          disabled={reason.trim().length < 10 || createDispute.isPending}
        >
          {createDispute.isPending ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            "Submit dispute"
          )}
        </Button>
      </div>
    </Card>
  );
}
