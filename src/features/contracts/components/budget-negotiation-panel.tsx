"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/input";
import { DigitalContractCard } from "@/features/contracts/components/digital-contract-card";
import {
  useConfirmBudgetMutation,
  useCounterBudgetMutation,
  useProposeBudgetMutation,
  useProjectDealQuery,
} from "@/features/contracts/hooks/use-contracts";
import { useInitiatePaymentMutation } from "@/features/payments/hooks/use-payments";
import type { Project } from "@/types";
import { cn } from "@/lib/utils/cn";
import {
  CheckCircle2,
  HandCoins,
  IndianRupee,
  Loader2,
  Lock,
  Send,
} from "lucide-react";
import { useState } from "react";
import styles from "./budget-negotiation-panel.module.scss";

interface BudgetNegotiationPanelProps {
  project: Project;
  role: "creator" | "editor";
}

export function BudgetNegotiationPanel({
  project,
  role,
}: BudgetNegotiationPanelProps) {
  const { data: deal, isLoading } = useProjectDealQuery(project.id);
  const propose = useProposeBudgetMutation(project.id);
  const counter = useCounterBudgetMutation(project.id);
  const confirm = useConfirmBudgetMutation(project.id);
  const initiatePayment = useInitiatePaymentMutation(project.id);

  const [proposedBudget, setProposedBudget] = useState(String(project.budget));
  const [message, setMessage] = useState("");
  const [counterBudget, setCounterBudget] = useState("");

  const proposal = deal?.proposal ?? null;
  const contract = deal?.contract ?? null;

  if (isLoading) {
    return (
      <Card glass className={styles.loading}>
        <Loader2 size={16} className={styles.spinner} />
        Loading agreement…
      </Card>
    );
  }

  if (contract) {
    return (
      <div className={styles.stack}>
        <DigitalContractCard contract={contract} />

        {role === "creator" && contract.escrowStatus === "awaiting_hold" && (
          <Card glass className={styles.actionCard}>
            <div className={styles.actionHeader}>
              <Lock size={20} className={styles.actionIcon} />
              <div>
                <h4 className={styles.actionTitle}>Pay & hold in escrow</h4>
                <p className={styles.actionHint}>
                  Pay ₹{contract.agreedBudget.toLocaleString("en-IN")} via PayU
                  (test mode). Funds are held until you approve the delivery.
                  The editor can start work once payment is secured.
                </p>
              </div>
            </div>
            <Button
              className={styles.actionBtn}
              onClick={() => initiatePayment.mutate()}
              disabled={initiatePayment.isPending}
            >
              {initiatePayment.isPending ? (
                <Loader2 size={16} className={styles.spinner} />
              ) : (
                <>
                  <HandCoins size={16} /> Pay ₹
                  {contract.agreedBudget.toLocaleString("en-IN")} via PayU
                </>
              )}
            </Button>
          </Card>
        )}

        {contract.escrowStatus === "held" && project.status !== "delivered" && (
          <p className={styles.heldNote}>
            <Lock size={14} /> ₹{contract.heldAmount.toLocaleString("en-IN")} is
            held in escrow until delivery is approved.
          </p>
        )}

        {contract.escrowStatus === "released" && (
          <p className={styles.releasedNote}>
            <CheckCircle2 size={14} /> Payment released on{" "}
            {contract.fundsReleasedAt
              ? new Date(contract.fundsReleasedAt).toLocaleString()
              : "—"}
          </p>
        )}
      </div>
    );
  }

  if (role === "editor" && project.status === "available") {
    return (
      <Card glass className={styles.proposeCard}>
        <h3 className={styles.sectionTitle}>Propose your rate</h3>
        <p className={styles.sectionHint}>
          Creator posted ₹{project.budget.toLocaleString("en-IN")}. Propose your
          price — they can accept or counter before work begins.
        </p>
        <div className={styles.form}>
          <Input
            label="Your proposed budget (₹)"
            type="number"
            min={100}
            value={proposedBudget}
            onChange={(e) => setProposedBudget(e.target.value)}
          />
          <Textarea
            label="Message to creator (optional)"
            placeholder="Why this rate, timeline, what's included…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <Button
            className={styles.submitBtn}
            onClick={() =>
              propose.mutate({
                proposedBudget: Number(proposedBudget),
                message: message.trim() || undefined,
              })
            }
            disabled={propose.isPending || !proposedBudget || Number(proposedBudget) < 100}
          >
            {propose.isPending ? (
              <Loader2 size={16} className={styles.spinner} />
            ) : (
              <>
                <Send size={16} /> Send budget proposal
              </>
            )}
          </Button>
        </div>
      </Card>
    );
  }

  if (proposal) {
    const needsCreator =
      role === "creator" &&
      proposal.status === "pending_creator" &&
      !proposal.creatorConfirmed;
    const needsEditor =
      role === "editor" &&
      proposal.status === "pending_editor" &&
      !proposal.editorConfirmed;

    return (
      <Card glass className={styles.negotiationCard}>
        <h3 className={styles.sectionTitle}>Budget negotiation</h3>
        <div className={styles.budgetCompare}>
          <div className={styles.budgetBox}>
            <p className={styles.budgetBoxLabel}>Posted budget</p>
            <p className={styles.budgetBoxValue}>
              ₹{proposal.originalBudget.toLocaleString("en-IN")}
            </p>
          </div>
          <div className={cn(styles.budgetBox, styles.budgetBoxHighlight)}>
            <p className={styles.budgetBoxLabel}>Proposed rate</p>
            <p className={styles.budgetBoxValue}>
              ₹{proposal.proposedBudget.toLocaleString("en-IN")}
            </p>
          </div>
        </div>
        {proposal.message && (
          <p className={styles.proposalMessage}>{proposal.message}</p>
        )}

        <div className={styles.confirmRow}>
          <span
            className={cn(
              styles.confirmPill,
              proposal.editorConfirmed && styles.confirmPillDone
            )}
          >
            Editor {proposal.editorConfirmed ? "confirmed" : "pending"}
          </span>
          <span
            className={cn(
              styles.confirmPill,
              proposal.creatorConfirmed && styles.confirmPillDone
            )}
          >
            Creator {proposal.creatorConfirmed ? "confirmed" : "pending"}
          </span>
        </div>

        {role === "creator" && needsCreator && (
          <div className={styles.form}>
            <p className={styles.orDivider}>Accept proposed rate or counter</p>
            <Button
              onClick={() => confirm.mutate()}
              disabled={confirm.isPending}
              className={styles.acceptBtn}
            >
              {confirm.isPending ? (
                <Loader2 size={16} className={styles.spinner} />
              ) : (
                <>
                  <CheckCircle2 size={16} /> Accept ₹
                  {proposal.proposedBudget.toLocaleString("en-IN")}
                </>
              )}
            </Button>
            <Input
              label="Counter offer (₹)"
              type="number"
              min={100}
              placeholder={String(proposal.proposedBudget)}
              value={counterBudget}
              onChange={(e) => setCounterBudget(e.target.value)}
            />
            <Button
              variant="outline"
              onClick={() =>
                counter.mutate({
                  proposedBudget: Number(counterBudget || proposal.proposedBudget),
                  message: message.trim() || undefined,
                })
              }
              disabled={counter.isPending || Number(counterBudget) < 100}
            >
              Send counter offer
            </Button>
          </div>
        )}

        {role === "editor" && needsEditor && (
          <div className={styles.form}>
            <p className={styles.orDivider}>
              Creator countered at ₹{proposal.proposedBudget.toLocaleString("en-IN")}
            </p>
            <Button
              onClick={() => confirm.mutate()}
              disabled={confirm.isPending}
              className={styles.acceptBtn}
            >
              {confirm.isPending ? (
                <Loader2 size={16} className={styles.spinner} />
              ) : (
                <>
                  <CheckCircle2 size={16} /> Confirm ₹
                  {proposal.proposedBudget.toLocaleString("en-IN")}
                </>
              )}
            </Button>
          </div>
        )}

        {!needsCreator && !needsEditor && proposal.status !== "agreed" && (
          <p className={styles.waiting}>
            Waiting for the other party to confirm the agreed rate.
          </p>
        )}
      </Card>
    );
  }

  if (role === "editor" && project.status === "pending") {
    return (
      <Card glass className={styles.waitingCard}>
        <IndianRupee size={20} />
        <p>Your proposal was sent. Waiting for the creator to respond.</p>
      </Card>
    );
  }

  return null;
}
